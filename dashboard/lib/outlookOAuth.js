/**
 * Per-cabinet Outlook / Microsoft 365 OAuth (Microsoft Graph).
 * Scopes: Mail.Send + Mail.Read + User.Read. Tokens: outlook_oauth.json under cabinet root.
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { APP_ROOT, readEnvFile } from './env.js';
import { tenantPaths, ensureTenantRuntime } from './tenantRuntime.js';
import { waffiWorkspaceId } from './tenants.js';

const SCOPES = ['openid', 'offline_access', 'User.Read', 'Mail.Send', 'Mail.Read'].join(' ');

const STATE_TTL_MS = 15 * 60 * 1000;
const pendingStates = new Map();

function oauthConfig(env = readEnvFile()) {
  const clientId = String(env.MS_OAUTH_CLIENT_ID || env.MICROSOFT_OAUTH_CLIENT_ID || '').trim();
  const clientSecret = String(
    env.MS_OAUTH_CLIENT_SECRET || env.MICROSOFT_OAUTH_CLIENT_SECRET || ''
  ).trim();
  // "common" = any Entra tenant + personal Microsoft accounts
  const tenant = String(env.MS_OAUTH_TENANT || env.MICROSOFT_OAUTH_TENANT || 'common').trim() || 'common';
  const redirectUri = String(
    env.MS_OAUTH_REDIRECT_URI ||
      env.MICROSOFT_OAUTH_REDIRECT_URI ||
      `${String(env.PUBLIC_DASHBOARD_URL || env.DASHBOARD_PUBLIC_URL || '')
        .trim()
        .replace(/\/$/, '')}/api/email/microsoft/callback`
  ).trim();
  return { clientId, clientSecret, tenant, redirectUri };
}

export function outlookOAuthConfigured(env = readEnvFile()) {
  const { clientId, clientSecret, redirectUri } = oauthConfig(env);
  return Boolean(clientId && clientSecret && redirectUri.startsWith('http'));
}

function tokenPath(workspaceId) {
  const paths = tenantPaths(workspaceId);
  return path.join(paths.root, 'outlook_oauth.json');
}

export function readOutlookOAuth(workspaceId = waffiWorkspaceId()) {
  try {
    const p = tokenPath(workspaceId);
    if (!fs.existsSync(p)) return null;
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
}

function writeOutlookOAuth(workspaceId, data) {
  ensureTenantRuntime(workspaceId);
  const p = tokenPath(workspaceId);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2));
  return data;
}

export function clearOutlookOAuth(workspaceId = waffiWorkspaceId()) {
  try {
    const p = tokenPath(workspaceId);
    if (fs.existsSync(p)) fs.unlinkSync(p);
  } catch {
    /* ignore */
  }
}

export function outlookConnectionStatus(workspaceId = waffiWorkspaceId(), env = readEnvFile()) {
  const configured = outlookOAuthConfigured(env);
  const tok = readOutlookOAuth(workspaceId);
  return {
    oauthConfigured: configured,
    connected: Boolean(tok?.refresh_token || tok?.access_token),
    email: tok?.email || '',
    connectedAt: tok?.connectedAt || null,
    scopes: tok?.scope || '',
  };
}

function pruneStates() {
  const now = Date.now();
  for (const [k, v] of pendingStates) {
    if (!v?.exp || v.exp < now) pendingStates.delete(k);
  }
}

export function beginOutlookOAuth(workspaceId, env = readEnvFile()) {
  const { clientId, clientSecret, tenant, redirectUri } = oauthConfig(env);
  if (!clientId || !clientSecret || !redirectUri) {
    throw new Error(
      'Microsoft OAuth is not configured — set MS_OAUTH_CLIENT_ID, MS_OAUTH_CLIENT_SECRET, and PUBLIC_DASHBOARD_URL (or MS_OAUTH_REDIRECT_URI)'
    );
  }
  pruneStates();
  const state = crypto.randomBytes(24).toString('hex');
  pendingStates.set(state, {
    workspaceId: String(workspaceId || waffiWorkspaceId()),
    exp: Date.now() + STATE_TTL_MS,
  });
  const url = new URL(`https://login.microsoftonline.com/${encodeURIComponent(tenant)}/oauth2/v2.0/authorize`);
  url.searchParams.set('client_id', clientId);
  url.searchParams.set('redirect_uri', redirectUri);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('response_mode', 'query');
  url.searchParams.set('scope', SCOPES);
  url.searchParams.set('prompt', 'select_account');
  url.searchParams.set('state', state);
  return { url: url.toString(), state, redirectUri };
}

export async function finishOutlookOAuth(code, state, env = readEnvFile()) {
  pruneStates();
  const pending = pendingStates.get(String(state || ''));
  if (!pending) throw new Error('OAuth state expired — start Connect Outlook again');
  pendingStates.delete(String(state || ''));
  const { clientId, clientSecret, tenant, redirectUri } = oauthConfig(env);
  const body = new URLSearchParams({
    code: String(code || ''),
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: redirectUri,
    grant_type: 'authorization_code',
    scope: SCOPES,
  });
  const tokenRes = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenant)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(30000),
    }
  );
  const tokenJson = await tokenRes.json().catch(() => ({}));
  if (!tokenRes.ok) {
    throw new Error(tokenJson.error_description || tokenJson.error || `token exchange ${tokenRes.status}`);
  }
  if (!tokenJson.refresh_token && !tokenJson.access_token) {
    throw new Error('Microsoft did not return tokens — try Connect Outlook again');
  }

  let email = '';
  if (tokenJson.access_token) {
    try {
      const meRes = await fetch('https://graph.microsoft.com/v1.0/me?$select=mail,userPrincipalName,displayName', {
        headers: { Authorization: `Bearer ${tokenJson.access_token}` },
        signal: AbortSignal.timeout(15000),
      });
      const me = await meRes.json().catch(() => ({}));
      email = String(me.mail || me.userPrincipalName || '').trim();
    } catch {
      /* optional */
    }
  }

  const prev = readOutlookOAuth(pending.workspaceId) || {};
  const saved = writeOutlookOAuth(pending.workspaceId, {
    ...prev,
    access_token: tokenJson.access_token || prev.access_token || '',
    refresh_token: tokenJson.refresh_token || prev.refresh_token || '',
    expiry_date: tokenJson.expires_in
      ? Date.now() + Number(tokenJson.expires_in) * 1000
      : prev.expiry_date || null,
    scope: tokenJson.scope || SCOPES,
    token_type: tokenJson.token_type || 'Bearer',
    email,
    connectedAt: new Date().toISOString(),
    workspaceId: pending.workspaceId,
  });
  return {
    workspaceId: pending.workspaceId,
    email: saved.email,
    connected: true,
  };
}

export async function getValidOutlookAccessToken(workspaceId = waffiWorkspaceId(), env = readEnvFile()) {
  const tok = readOutlookOAuth(workspaceId);
  if (!tok?.refresh_token && !tok?.access_token) throw new Error('Outlook not connected');
  if (tok.access_token && tok.expiry_date && Date.now() < Number(tok.expiry_date) - 60000) {
    return tok.access_token;
  }
  if (!tok.refresh_token) return tok.access_token;
  const { clientId, clientSecret, tenant } = oauthConfig(env);
  const body = new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: tok.refresh_token,
    grant_type: 'refresh_token',
    scope: SCOPES,
  });
  const res = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(tenant)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(30000),
    }
  );
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error_description || json.error || 'refresh failed');
  writeOutlookOAuth(workspaceId, {
    ...tok,
    access_token: json.access_token,
    refresh_token: json.refresh_token || tok.refresh_token,
    expiry_date: json.expires_in ? Date.now() + Number(json.expires_in) * 1000 : null,
    scope: json.scope || tok.scope,
  });
  return json.access_token;
}

void APP_ROOT;
