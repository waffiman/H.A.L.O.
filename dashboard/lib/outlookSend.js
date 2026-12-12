/**
 * Send / read Outlook mail via Microsoft Graph (cabinet OAuth).
 */
import {
  getValidOutlookAccessToken,
  readOutlookOAuth,
  outlookConnectionStatus,
} from './outlookOAuth.js';
import { readEnvFile } from './env.js';
import { waffiWorkspaceId } from './tenants.js';

function extractAddr(raw) {
  const s = String(raw || '').trim().toLowerCase();
  const m = s.match(/([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i);
  return m ? m[1].toLowerCase() : '';
}

function htmlToText(html) {
  return String(html || '')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function graphFetch(workspaceId, path, { method = 'GET', body, env = readEnvFile() } = {}) {
  const accessToken = await getValidOutlookAccessToken(workspaceId, env);
  const res = await fetch(`https://graph.microsoft.com/v1.0${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(45000),
  });
  if (res.status === 204) return {};
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.error?.message || json.error?.code || `Graph ${method} ${path} (${res.status})`);
  }
  return json;
}

/**
 * Recent inbound inbox messages. Needs Mail.Read.
 */
export async function listRecentOutlookInbound(
  { workspaceId: wsIn, max = 12 } = {},
  env = readEnvFile()
) {
  const workspaceId = String(wsIn || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const st = outlookConnectionStatus(workspaceId, env);
  if (!st.oauthConfigured) throw new Error('Microsoft OAuth is not configured on the server');
  if (!st.connected) throw new Error('Connect Outlook on the Email channel first');

  const self = extractAddr(readOutlookOAuth(workspaceId)?.email);
  const top = Math.min(Math.max(Number(max) || 12, 1), 25);
  const select =
    'id,subject,from,body,bodyPreview,receivedDateTime,conversationId,internetMessageId,isRead';
  const list = await graphFetch(
    workspaceId,
    `/me/mailFolders/Inbox/messages?$top=${top}&$orderby=receivedDateTime%20desc&$select=${select}`,
    { env }
  );

  const out = [];
  for (const m of list.value || []) {
    const fromObj = m.from?.emailAddress || {};
    const fromEmail = extractAddr(fromObj.address);
    if (self && fromEmail && fromEmail === self) continue;
    const bodyType = String(m.body?.contentType || '').toLowerCase();
    let text = '';
    if (bodyType === 'text') text = String(m.body?.content || '').trim();
    else text = htmlToText(m.body?.content || '');
    if (!text) text = String(m.bodyPreview || '').trim();
    out.push({
      id: `outlook:${m.id}`,
      provider: 'outlook',
      providerId: m.id,
      threadId: m.conversationId || '',
      from: fromObj.name ? `${fromObj.name} <${fromObj.address || ''}>` : fromObj.address || '',
      fromEmail,
      subject: String(m.subject || '').trim(),
      messageIdHeader: String(m.internetMessageId || '').trim(),
      snippet: String(m.bodyPreview || '').trim(),
      text: text.slice(0, 8000),
      internalDate: m.receivedDateTime ? Date.parse(m.receivedDateTime) || 0 : 0,
    });
  }
  return out;
}

export async function markOutlookMessageRead({ workspaceId: wsIn, id }, env = readEnvFile()) {
  const workspaceId = String(wsIn || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const rawId = String(id || '').replace(/^outlook:/, '');
  if (!rawId) return { ok: false };
  try {
    await graphFetch(workspaceId, `/me/messages/${encodeURIComponent(rawId)}`, {
      method: 'PATCH',
      body: { isRead: true },
      env,
    });
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

/**
 * @param {{ workspaceId?: string, to: string, subject?: string, text: string }} opts
 */
export async function sendOutlookPlainText(opts, env = readEnvFile()) {
  const workspaceId = String(opts.workspaceId || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const to = String(opts.to || '').trim();
  const text = String(opts.text || '').trim();
  const subject = String(opts.subject || 'Message').trim() || 'Message';
  if (!to || !to.includes('@')) throw new Error('Lead has no email address');
  if (!text) throw new Error('Empty message');

  const st = outlookConnectionStatus(workspaceId, env);
  if (!st.oauthConfigured) throw new Error('Microsoft OAuth is not configured on the server');
  if (!st.connected) throw new Error('Connect Outlook on the Email channel first');

  const from = readOutlookOAuth(workspaceId)?.email || '';
  await graphFetch(workspaceId, '/me/sendMail', {
    method: 'POST',
    body: {
      message: {
        subject,
        body: { contentType: 'Text', content: text },
        toRecipients: [{ emailAddress: { address: to } }],
      },
      saveToSentItems: true,
    },
    env,
  });
  return { ok: true, id: '', threadId: '', from, to, provider: 'outlook' };
}
