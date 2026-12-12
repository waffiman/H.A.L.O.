/**
 * Route outbound/inbound email through the connected provider (Gmail and/or Outlook).
 */
import { gmailConnectionStatus, readGmailOAuth } from './gmailOAuth.js';
import { outlookConnectionStatus, readOutlookOAuth } from './outlookOAuth.js';
import {
  listRecentInboundMessages as listGmailInbound,
  markGmailMessageRead,
  sendGmailPlainText,
} from './gmailSend.js';
import {
  listRecentOutlookInbound,
  markOutlookMessageRead,
  sendOutlookPlainText,
} from './outlookSend.js';
import { readEnvFile } from './env.js';
import { waffiWorkspaceId } from './tenants.js';

function extractAddr(raw) {
  const s = String(raw || '').trim().toLowerCase();
  const m = s.match(/([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i);
  return m ? m[1].toLowerCase() : '';
}

function looksOutlook(addr) {
  return /@(outlook|hotmail|live|msn)\./i.test(String(addr || ''));
}

/**
 * Prefer matching mailbox by recipient domain; else first connected provider.
 * @returns {'gmail'|'outlook'}
 */
export function pickEmailProvider(workspaceId, toAddr, env = readEnvFile()) {
  const ws = String(workspaceId || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const g = gmailConnectionStatus(ws, env);
  const o = outlookConnectionStatus(ws, env);
  const to = extractAddr(toAddr);
  if (looksOutlook(to) && o.connected) return 'outlook';
  if (to && !looksOutlook(to) && g.connected) return 'gmail';
  if (g.connected && o.connected) {
    // Prefer the mailbox whose address domain matches the lead, else Gmail.
    const gSelf = extractAddr(readGmailOAuth(ws)?.email);
    const oSelf = extractAddr(readOutlookOAuth(ws)?.email);
    if (to && gSelf && to.split('@')[1] === gSelf.split('@')[1]) return 'gmail';
    if (to && oSelf && to.split('@')[1] === oSelf.split('@')[1]) return 'outlook';
    return 'gmail';
  }
  if (o.connected) return 'outlook';
  if (g.connected) return 'gmail';
  throw new Error('Connect Gmail or Outlook on the Email channel first');
}

export async function sendEmailPlainText(opts, env = readEnvFile()) {
  const workspaceId = String(opts.workspaceId || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const provider = pickEmailProvider(workspaceId, opts.to, env);
  if (provider === 'outlook') {
    return sendOutlookPlainText(opts, env);
  }
  return sendGmailPlainText(opts, env);
}

export async function listRecentEmailInbound(
  { workspaceId: wsIn, max = 12 } = {},
  env = readEnvFile()
) {
  const workspaceId = String(wsIn || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const g = gmailConnectionStatus(workspaceId, env);
  const o = outlookConnectionStatus(workspaceId, env);
  const out = [];
  const errors = [];

  if (g.connected) {
    try {
      const rows = await listGmailInbound({ workspaceId, max }, env);
      for (const m of rows) {
        out.push({
          ...m,
          id: String(m.id || '').startsWith('gmail:') ? m.id : `gmail:${m.id}`,
          provider: 'gmail',
          providerId: String(m.id || '').replace(/^gmail:/, ''),
        });
      }
    } catch (e) {
      errors.push(`gmail: ${e.message || e}`);
    }
  }

  if (o.connected) {
    try {
      const rows = await listRecentOutlookInbound({ workspaceId, max }, env);
      out.push(...rows);
    } catch (e) {
      errors.push(`outlook: ${e.message || e}`);
    }
  }

  if (!g.connected && !o.connected) {
    throw new Error('Connect Gmail or Outlook on the Email channel first');
  }
  if (!out.length && errors.length) {
    throw new Error(errors.join('; '));
  }

  out.sort((a, b) => Number(b.internalDate || 0) - Number(a.internalDate || 0));
  return out.slice(0, Math.min(Math.max(Number(max) || 12, 1), 40));
}

export async function markEmailMessageRead({ workspaceId: wsIn, id, provider }, env = readEnvFile()) {
  const workspaceId = String(wsIn || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const raw = String(id || '');
  const prov =
    String(provider || '').toLowerCase() ||
    (raw.startsWith('outlook:') ? 'outlook' : raw.startsWith('gmail:') ? 'gmail' : 'gmail');
  if (prov === 'outlook') {
    return markOutlookMessageRead({ workspaceId, id: raw }, env);
  }
  return markGmailMessageRead({ workspaceId, id: raw.replace(/^gmail:/, '') }, env);
}

export function emailAnyConnected(workspaceId, env = readEnvFile()) {
  const ws = String(workspaceId || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  return (
    Boolean(gmailConnectionStatus(ws, env).connected) ||
    Boolean(outlookConnectionStatus(ws, env).connected)
  );
}
