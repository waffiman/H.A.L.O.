/**
 * Send / read Gmail via the cabinet's connected OAuth.
 */
import { getValidGmailAccessToken, readGmailOAuth, gmailConnectionStatus } from './gmailOAuth.js';
import { readEnvFile } from './env.js';
import { waffiWorkspaceId } from './tenants.js';

function toBase64Url(raw) {
  return Buffer.from(raw, 'utf8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function fromBase64Url(raw) {
  const s = String(raw || '')
    .replace(/-/g, '+')
    .replace(/_/g, '/');
  return Buffer.from(s, 'base64').toString('utf8');
}

function headerValue(headers, name) {
  const want = String(name || '').toLowerCase();
  const hit = (headers || []).find((h) => String(h.name || '').toLowerCase() === want);
  return String(hit?.value || '').trim();
}

function extractPlainText(payload) {
  if (!payload) return '';
  const mime = String(payload.mimeType || '');
  if (mime === 'text/plain' && payload.body?.data) {
    return fromBase64Url(payload.body.data);
  }
  for (const part of payload.parts || []) {
    const t = extractPlainText(part);
    if (t) return t;
  }
  if (mime === 'text/html' && payload.body?.data) {
    return fromBase64Url(payload.body.data)
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  return '';
}

async function gmailFetch(workspaceId, path, { method = 'GET', body, env = readEnvFile() } = {}) {
  const accessToken = await getValidGmailAccessToken(workspaceId, env);
  const res = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(45000),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.error?.message || json.error || `Gmail ${method} ${path} (${res.status})`);
  }
  return json;
}

/**
 * Recent inbound inbox messages (excludes our Sent). Needs gmail.readonly.
 */
export async function listRecentInboundMessages(
  { workspaceId: wsIn, max = 12 } = {},
  env = readEnvFile()
) {
  const workspaceId = String(wsIn || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const st = gmailConnectionStatus(workspaceId, env);
  if (!st.oauthConfigured) throw new Error('Gmail OAuth is not configured on the server');
  if (!st.connected) throw new Error('Connect Gmail on the Email channel first');

  const self = normSelf(readGmailOAuth(workspaceId)?.email);
  const q = encodeURIComponent('in:inbox -in:chats newer_than:3d');
  const list = await gmailFetch(
    workspaceId,
    `/messages?maxResults=${Math.min(Math.max(Number(max) || 12, 1), 25)}&q=${q}`,
    { env }
  );
  const ids = (list.messages || []).map((m) => m.id).filter(Boolean);
  const out = [];
  for (const id of ids) {
    const full = await gmailFetch(
      workspaceId,
      `/messages/${id}?format=full`,
      { env }
    );
    const headers = full.payload?.headers || [];
    const from = headerValue(headers, 'From');
    const fromEmail = extractAddr(from);
    if (self && fromEmail && fromEmail === self) continue;
    const labelIds = full.labelIds || [];
    if (labelIds.includes('SENT') && !labelIds.includes('INBOX')) continue;
    out.push({
      id: full.id,
      threadId: full.threadId || '',
      from,
      fromEmail,
      subject: headerValue(headers, 'Subject'),
      messageIdHeader: headerValue(headers, 'Message-ID'),
      snippet: String(full.snippet || '').trim(),
      text: extractPlainText(full.payload).slice(0, 8000),
      internalDate: Number(full.internalDate || 0),
    });
  }
  return out;
}

function normSelf(raw) {
  return extractAddr(raw);
}

function extractAddr(raw) {
  const s = String(raw || '').trim().toLowerCase();
  const m = s.match(/([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i);
  return m ? m[1].toLowerCase() : '';
}

export async function markGmailMessageRead({ workspaceId: wsIn, id }, env = readEnvFile()) {
  const workspaceId = String(wsIn || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  if (!id) return { ok: false };
  try {
    await gmailFetch(workspaceId, `/messages/${id}/modify`, {
      method: 'POST',
      body: { removeLabelIds: ['UNREAD'] },
      env,
    });
    return { ok: true };
  } catch {
    // readonly scope cannot modify — ignore
    return { ok: false };
  }
}

/** Register Gmail push watch (requires GMAIL_PUBSUB_TOPIC = projects/…/topics/…). */
export async function startGmailWatch(
  { workspaceId: wsIn, topicName },
  env = readEnvFile()
) {
  const workspaceId = String(wsIn || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const topic = String(topicName || '').trim();
  if (!topic) throw new Error('GMAIL_PUBSUB_TOPIC required');
  const json = await gmailFetch(workspaceId, '/watch', {
    method: 'POST',
    body: { topicName: topic, labelIds: ['INBOX'] },
    env,
  });
  return {
    historyId: String(json.historyId || ''),
    expiration: json.expiration ? Number(json.expiration) : null,
  };
}

/**
 * @param {{ workspaceId?: string, to: string, subject?: string, text: string, threadId?: string, inReplyTo?: string }} opts
 */
export async function sendGmailPlainText(opts, env = readEnvFile()) {
  const workspaceId = String(opts.workspaceId || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const to = String(opts.to || '').trim();
  const text = String(opts.text || '').trim();
  const subject = String(opts.subject || 'Message').trim() || 'Message';
  if (!to || !to.includes('@')) throw new Error('Lead has no email address');
  if (!text) throw new Error('Empty message');

  const st = gmailConnectionStatus(workspaceId, env);
  if (!st.oauthConfigured) throw new Error('Gmail OAuth is not configured on the server');
  if (!st.connected) throw new Error('Connect Gmail on the Email channel first');

  const accessToken = await getValidGmailAccessToken(workspaceId, env);
  const from = readGmailOAuth(workspaceId)?.email || '';
  const headers = [
    from ? `From: ${from}` : '',
    `To: ${to}`,
    `Subject: ${subject}`,
    opts.inReplyTo ? `In-Reply-To: ${opts.inReplyTo}` : '',
    opts.inReplyTo ? `References: ${opts.inReplyTo}` : '',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
  ]
    .filter(Boolean)
    .join('\r\n');
  const raw = toBase64Url(`${headers}\r\n\r\n${text}`);

  const body = { raw };
  if (opts.threadId) body.threadId = String(opts.threadId);

  const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(45000),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.error?.message || json.error || `Gmail send failed (${res.status})`);
  }
  return { ok: true, id: json.id || '', threadId: json.threadId || '', from, to };
}
