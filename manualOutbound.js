/**
 * Drain manual_send_queue.json (LI / X / IG) across every HALO cabinet.
 * Caller must hold cycleLock('M').
 *
 * Default + halo-tenants/* compete equally (oldest queued job wins).
 * hooks.onSelectJob switches TENANT_DATA_ROOT / cookies before Chromium opens.
 */
import * as crm from './crmStore.js';
import {
  listCabinetQueueRoots,
  peekManualSend,
  peekManualSendGlobal,
  markManualSend,
  pruneAllManualSendQueues,
  requeueStuckManualSends,
  pendingManualSendCountGlobal,
} from './manualSendQueue.js';
import { channelFromUrl } from './leadChannel.js';

function xHandleFromUrl(url) {
  try {
    const u = new URL(String(url || ''));
    const host = u.hostname.replace(/^www\./i, '').toLowerCase();
    if (host !== 'x.com' && host !== 'twitter.com') return '';
    const part = u.pathname.split('/').filter(Boolean)[0] || '';
    if (!part || /^(i|home|explore|search|settings|messages)$/i.test(part)) return '';
    return decodeURIComponent(part).replace(/^@/, '');
  } catch {
    return '';
  }
}

/** Oldest queued job whose cabinet is not in `skip`. */
function peekManualSendGlobalExcluding(skip) {
  let best = null;
  for (const cab of listCabinetQueueRoots()) {
    if (skip.has(cab.workspaceId)) continue;
    const job = peekManualSend({ root: cab.root });
    if (!job) continue;
    const t = Date.parse(job.createdAt || '') || 0;
    if (!best || t < best.t) {
      best = {
        job,
        root: cab.root,
        workspaceId: String(job.workspaceId || cab.workspaceId).trim() || cab.workspaceId,
        t,
      };
    }
  }
  return best
    ? { job: best.job, root: best.root, workspaceId: best.workspaceId }
    : null;
}

/**
 * @param {{
 *   sendLinkedInDm?: (lead: object, text: string) => Promise<boolean|object>,
 *   onSelectJob?: (ctx: { job: object, root: string, workspaceId: string }) => Promise<void>|void,
 *   skipWorkspaceIds?: Set<string>|string[],
 * }} hooks
 */
export async function drainManualSendQueue(hooks = {}) {
  pruneAllManualSendQueues();
  requeueStuckManualSends();

  const skip = new Set(
    [...(hooks.skipWorkspaceIds || [])].map((s) => String(s || '').trim()).filter(Boolean)
  );

  const picked = skip.size ? peekManualSendGlobalExcluding(skip) : peekManualSendGlobal();
  if (!picked) {
    if (!pendingManualSendCountGlobal()) console.log('Manual send queue empty.');
    else console.log('Manual send: remaining jobs are in skipped cabinets this tick.');
    return { ok: true, processed: 0 };
  }

  const { job, root, workspaceId } = picked;
  if (typeof hooks.onSelectJob === 'function') {
    const gate = await hooks.onSelectJob({ job, root, workspaceId });
    if (gate && gate.skip) {
      return {
        ok: false,
        processed: 0,
        error: `session_skip:${gate.reason || 'session_dead'}`,
        workspaceId,
        root,
      };
    }
  }

  markManualSend(job.id, { status: 'sending', attempts: (job.attempts || 0) + 1 }, { root });
  console.log(
    `Manual send ${job.id}: cabinet=${workspaceId} channel=${job.channel} lead=${job.leadName || job.leadId}`
  );

  let lead = null;
  try {
    lead = await crm.getLead(job.leadId);
  } catch (e) {
    markManualSend(
      job.id,
      { status: 'failed', lastError: e.message || 'lead fetch failed' },
      { root }
    );
    return { ok: false, processed: 1, error: e.message, workspaceId, root };
  }
  if (!lead?.id) {
    markManualSend(job.id, { status: 'failed', lastError: 'lead not found' }, { root });
    return { ok: false, processed: 1, error: 'lead not found', workspaceId, root };
  }

  const text = String(job.text || '').trim();
  const channel = String(job.channel || '').toLowerCase();
  const url = job.leadUrl || lead.url || '';

  try {
    let ok = false;
    let reason = '';

    if (channel === 'linkedin') {
      if (typeof hooks.sendLinkedInDm !== 'function') {
        throw new Error('LinkedIn send hook missing');
      }
      const sent = await hooks.sendLinkedInDm(
        { ...lead, url: url || lead.url, name: job.leadName || lead.name },
        text
      );
      if (sent && typeof sent === 'object') {
        ok = Boolean(sent.ok);
        reason = String(sent.reason || sent.error || '').trim();
      } else {
        ok = Boolean(sent);
      }
      if (!ok) reason = reason || 'linkedin_send_failed';
    } else if (channel === 'x') {
      const { sendXDm } = await import('./xSend.js');
      const handle = xHandleFromUrl(url) || xHandleFromUrl(lead.url);
      const sent = await sendXDm(handle, text);
      ok = Boolean(sent?.ok);
      reason = sent?.reason || '';
    } else if (channel === 'instagram') {
      const { sendIgIceBreaker } = await import('./igSend.js');
      const sent = await sendIgIceBreaker(url || lead.url, text);
      ok = Boolean(sent?.ok);
      reason = sent?.status || sent?.error || '';
    } else {
      throw new Error(`unsupported manual channel: ${channel}`);
    }

    if (!ok) {
      const err = reason || 'send failed';
      markManualSend(job.id, { status: 'failed', lastError: err }, { root });
      // Keep outbound full so Conversation still shows the bubble after reopen.
      await crm
        .appendNote(
          lead.id,
          `channel=${channel} | mode=manual | delivery=failed | reason=${err} | queueId=${job.id} | outbound full:\n${text}`
        )
        .catch(() => {});
      console.error(`Manual send FAILED ${job.id} (${workspaceId}): ${err}`);
      return { ok: false, processed: 1, error: err, workspaceId, root, channel };
    }

    markManualSend(job.id, { status: 'sent', lastError: '' }, { root });
    await crm
      .appendNote(
        lead.id,
        `channel=${channel} | mode=manual | delivery=sent | queueId=${job.id} | outbound full:\n${text}`
      )
      .catch(() => {});
    try {
      await crm.patchLead(lead.id, { processingAt: new Date().toISOString() });
    } catch {
      /* optional */
    }
    console.log(`Manual send OK ${job.id} (${workspaceId}/${channel})`);
    return { ok: true, processed: 1, channel, workspaceId, root };
  } catch (e) {
    markManualSend(
      job.id,
      { status: 'failed', lastError: e.message || 'error' },
      { root }
    );
    await crm
      .appendNote(
        lead.id,
        `channel=${channel || channelFromUrl(url) || 'unknown'} | mode=manual | delivery=failed | reason=${e.message || 'error'} | queueId=${job.id} | outbound full:\n${text}`
      )
      .catch(() => {});
    console.error(`Manual send ERROR ${job.id} (${workspaceId}):`, e.message);
    return { ok: false, processed: 1, error: e.message, workspaceId, root };
  }
}
