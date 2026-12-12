/**
 * Manual Conversation send from the CRM drawer / Messages.
 * Email → Gmail API immediately. LI / X / IG → optimistic note + queue (agent drains).
 * Channel may be chosen by the user; does NOT overwrite sticky contact_channel.
 * First successful outbound on Lead😴 → Conversation 💬; sets contact_channel only if empty.
 */
import path from 'path';
import { readEnvFile } from './env.js';
import { tenantPaths } from './tenantRuntime.js';
import { waffiWorkspaceId } from './tenants.js';
import { getLead, appendLeadNote, patchLead } from './crmApi.js';
import { sendEmailPlainText } from './emailSend.js';
import { enqueueManualSend } from '../manualSendQueue.js';
import { channelFromUrl } from '../leadChannel.js';
import {
  resolveOutboundChannel,
  listLeadContactChannels,
  normalizeContactChannel,
  leadNotesHaveOutbound,
} from '../contactPriority.js';
import { STATUS_LEAD, STATUS_CONVERSATION, normalizeCrmStatus } from '../crm/constants.js';

const HEADLESS_CHANNELS = new Set(['linkedin', 'x', 'instagram']);
const MAX_CHARS = 4000;

function normalizeChannel(raw) {
  const s = String(raw || '')
    .trim()
    .toLowerCase();
  if (s === 'twitter') return 'x';
  if (s === 'gmail' || s === 'outlook') return 'email';
  return normalizeContactChannel(s) || s;
}

function collectUrls(lead) {
  const out = [];
  const push = (u) => {
    const s = String(u || '').trim();
    if (s && !out.includes(s)) out.push(s);
  };
  push(lead?.url || lead?.link);
  for (const item of lead?.extraLinks || lead?.extra_links || []) {
    push(typeof item === 'string' ? item : item?.url);
  }
  return out;
}

function profileUrlForChannel(lead, channel) {
  const urls = collectUrls(lead);
  for (const u of urls) {
    if (channelFromUrl(u) === channel) return u;
  }
  return '';
}

function noteBody({ channel, text, delivery, queueId = '' }) {
  const bits = [
    `channel=${channel}`,
    'mode=manual',
    `delivery=${delivery}`,
    queueId ? `queueId=${queueId}` : '',
    `outbound full:\n${text}`,
  ].filter(Boolean);
  return bits.join(' | ');
}

async function afterSuccessfulOutbound(lead, channel, env, workspaceId) {
  const patch = {};
  const status = normalizeCrmStatus(lead.status);
  if (status === STATUS_LEAD || status === 'Lead😴') {
    patch.status = STATUS_CONVERSATION;
  }
  if (!normalizeContactChannel(lead.contactChannel || lead.contact_channel)) {
    patch.contactChannel = channel;
  }
  if (!Object.keys(patch).length) return getLead(lead.id, env, workspaceId);
  await patchLead(lead.id, patch, env, workspaceId);
  return getLead(lead.id, env, workspaceId);
}

/**
 * @param {{ leadId: string, text: string, workspaceId: string, channel?: string }} opts
 */
export async function sendManualLeadMessage(opts, env = readEnvFile()) {
  const workspaceId = String(opts.workspaceId || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const leadId = String(opts.leadId || '').trim();
  const text = String(opts.text || '').trim();
  if (!leadId) throw new Error('leadId required');
  if (!text) throw new Error('Message is empty');
  if (text.length > MAX_CHARS) throw new Error(`Message too long (max ${MAX_CHARS})`);

  const lead = await getLead(leadId, env, workspaceId);
  if (!lead?.id) throw new Error('Lead not found');

  const available = listLeadContactChannels(lead);
  const requested = normalizeChannel(opts.channel);
  let channel = requested;
  if (!channel || !available.includes(channel)) {
    channel = normalizeChannel(resolveOutboundChannel(lead) || available[0] || '');
  }
  if (!channel || !available.includes(channel)) {
    throw new Error('No contact channel on this lead — add LinkedIn, X, Instagram, email, or a messenger on Contact');
  }

  if (channel === 'telegram' || channel === 'whatsapp' || channel === 'phone') {
    const err = new Error(
      `Manual send for ${channel} is not available yet — use Email, LinkedIn, X, or Instagram`
    );
    err.code = 'CHANNEL_UNSUPPORTED';
    throw err;
  }

  if (channel === 'email') {
    const to = String(lead.email || '').trim();
    await sendEmailPlainText(
      {
        workspaceId,
        to,
        subject: lead.name ? `Message for ${lead.name}` : 'Message from H.A.L.O.',
        text,
      },
      env
    );
    await appendLeadNote(
      leadId,
      noteBody({ channel: 'email', text, delivery: 'sent' }),
      env,
      workspaceId
    );
    const fresh = await afterSuccessfulOutbound(lead, 'email', env, workspaceId);
    return {
      ok: true,
      channel: 'email',
      delivery: 'sent',
      lead: fresh,
    };
  }

  if (!HEADLESS_CHANNELS.has(channel)) {
    throw new Error(`Unsupported channel: ${channel}`);
  }

  const leadUrl = profileUrlForChannel(lead, channel);
  if (!leadUrl) throw new Error(`No ${channel} profile URL on this lead`);

  const paths = tenantPaths(workspaceId);
  const job = enqueueManualSend(
    {
      leadId,
      workspaceId,
      channel,
      text,
      leadUrl,
      leadName: lead.name || '',
    },
    { root: paths.root }
  );

  await appendLeadNote(
    leadId,
    noteBody({ channel, text, delivery: 'queued', queueId: job.id }),
    env,
    workspaceId
  );

  // Promote on queue accept (optimistic) — failed delivery keeps fail marker on the bubble later.
  const fresh = await afterSuccessfulOutbound(lead, channel, env, workspaceId);
  return {
    ok: true,
    channel,
    delivery: 'queued',
    queueId: job.id,
    lead: fresh,
    alreadyHadOutbound: leadNotesHaveOutbound(lead),
    message:
      'Message added to the chat. Delivery runs when the headless browser is free (lowest priority vs Stage A/B).',
  };
}

/** Absolute queue file path for ops / debugging. */
export function manualQueueFileFor(workspaceId) {
  return path.join(tenantPaths(workspaceId).root, 'manual_send_queue.json');
}
