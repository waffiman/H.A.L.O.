import { chromium } from 'playwright';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { splitMessageForDm, sanitizeIceBreaker } from './messageQuality.js';
import * as crm from './crmStore.js';
import { cookiesFile, sessionDataDir, stateJsonFile } from './dataRoot.js';
import { linkedInContextOptions, linkedInCredentialsInitScript } from './linkedinFingerprint.js';
import { STATUS_LEAD, STATUS_CONVERSATION, isLeadReadyForIcePipeline } from './crm/constants.js';
import { channelFromUrl } from './leadChannel.js';

dotenv.config({ override: true });
// Tenant one-shots: load cabinet overrides after root .env (WORKSPACE_ID, stage flags, …)
if (process.env.TENANT_DATA_ROOT) {
  dotenv.config({ path: path.join(process.env.TENANT_DATA_ROOT, 'tenant.env'), override: true });
}

/** Re-read .env so dashboard Save is visible without relying on a stale Docker env snapshot.
 *  STAGE_A_ONESHOT=1 preserves CLI/docker overrides across reload (one-shot scripts). */
function reloadEnv() {
  const preserve = {};
  if (
    process.env.STAGE_A_ONESHOT === '1' ||
    process.env.STAGE_B_ONESHOT === '1' ||
    process.env.X_SEARCH_ONESHOT === '1'
  ) {
    for (const k of [
      'OUTREACH_PAUSED',
      'SKIP_STAGE_A',
      'SKIP_STAGE_B',
      'SKIP_CONVERSATION',
      'FORCE_STAGE_A',
      'STAGE_A_ONLY',
      'STAGE_B_ONLY',
      'SKIP_SYNC',
      'SKIP_ENRICH',
      'SYNC_MAX_NEW',
      'STAGE_A_SEND_MAX',
      'ALLOW_AUTO_LOGIN',
      'ENABLE_INBOX_REPLIES',
      'SILENCE_BUSINESS_DAYS',
      'SILENCE_SKIP_WEEKENDS',
      'CONV_MAX_PER_RUN',
      'LOST_INBOX_MAX',
      'LOST_REVIVE_ENABLED',
      'TARGET_LINKEDIN_URL',
      'STAGE_A_OUTBOUND_CONNECT',
      'STAGE_A_ACCEPTANCE',
      'STAGE_A_LEGACY_SYNC',
      'CONNECT_MAX_PER_RUN',
      'CONNECT_DRY_RUN',
      'CONNECT_ACCEPT_WAIT_DAYS',
      'CHANNEL_X_ENABLED',
      'X_LEADS_PER_RUN',
      'X_SEARCH_ONESHOT',
      'CHANNEL_INSTAGRAM_ENABLED',
      'IG_LEADS_PER_RUN',
      'IG_ACCEPT_EXPIRE',
      'IG_ACCEPT_WAIT_DAYS',
      'IG_TARGET_HANDLES',
      'CONNECT_ACCEPT_EXPIRE',
      'GEMINI_API_KEY',
      'GEMINI_MODEL',
      'TENANT_DATA_ROOT',
      'WORKSPACE_ID',
      'STAGE_A_ONESHOT',
      'STAGE_B_ONESHOT',
    ]) {
      if (process.env[k] != null) preserve[k] = process.env[k];
    }
  }
  dotenv.config({ override: true });
  if (process.env.TENANT_DATA_ROOT) {
    dotenv.config({ path: path.join(process.env.TENANT_DATA_ROOT, 'tenant.env'), override: true });
  }
  Object.assign(process.env, preserve);
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function humanRandomDelay(min = 2000, max = 5000) {
  const delay = Math.floor(Math.random() * (max - min + 1) + min);
  await new Promise(resolve => setTimeout(resolve, delay));
}

function isWeekday(date = new Date()) {
  const d = date.getDay();
  return d >= 1 && d <= 5;
}

// Counts elapsed business days strictly between `from` and `to` (Sat/Sun excluded).
function businessDaysBetween(from, to) {
  if (!from || !to) return 0;
  let count = 0;
  const cursor = new Date(from);
  cursor.setHours(0, 0, 0, 0);
  const end = new Date(to);
  end.setHours(0, 0, 0, 0);
  while (cursor < end) {
    cursor.setDate(cursor.getDate() + 1);
    if (isWeekday(cursor)) count++;
  }
  return count;
}

function normalizeCookieForPlaywright(raw) {
  if (!raw || !raw.name || raw.value == null) return null;
  let sameSite = raw.sameSite;
  if (sameSite === 'no_restriction' || sameSite === 'None') sameSite = 'None';
  else if (sameSite === 'strict' || sameSite === 'Strict') sameSite = 'Strict';
  else if (sameSite === 'lax' || sameSite === 'Lax') sameSite = 'Lax';
  else sameSite = 'Lax';

  const expiresRaw = raw.expires ?? raw.expirationDate;
  const out = {
    name: String(raw.name),
    value: String(raw.value),
    domain: raw.domain || '.linkedin.com',
    path: raw.path || '/',
    httpOnly: !!raw.httpOnly,
    secure: raw.secure !== false,
    sameSite,
  };
  if (expiresRaw != null && Number(expiresRaw) > 0) {
    out.expires = Math.floor(Number(expiresRaw));
  }
  return out;
}

async function loadCookies(context) {
    try {
        const fs = await import('fs');
        const cookiesPath = cookiesFile();
        if (fs.existsSync(cookiesPath)) {
            console.log(`Loading cookies from ${cookiesPath}...`);
            const raw = JSON.parse(fs.readFileSync(cookiesPath, 'utf8'));
            const cookies = (Array.isArray(raw) ? raw : [])
              .map(normalizeCookieForPlaywright)
              .filter(Boolean);
            if (!cookies.length) {
              console.log('cookies.json empty after normalize — skip');
              return;
            }
            await context.addCookies(cookies);
            const hasAt = cookies.some((c) => c.name === 'li_at' && c.value);
            console.log(`Cookies loaded: ${cookies.length} (li_at=${hasAt})`);
        }
    } catch (e) {
        console.error('Error loading cookies:', e.message);
    }
}

/**
 * Password/checkpoint auto-login from VPS IP rotates LinkedIn session tokens and
 * kicks the user's real browser. Default OFF — rely on cookies.json + session_data.
 * Set ALLOW_AUTO_LOGIN=1 only when deliberately re-authing (and expect browser logout).
 */
function autoLoginAllowed() {
  return process.env.ALLOW_AUTO_LOGIN === '1';
}

/** Write live Playwright cookies back to cookies.json so the VPS session stays self-refreshing. */
async function persistSessionCookies(context) {
  try {
    const cookies = await context.cookies();
    const linkedIn = cookies.filter((c) => String(c.domain || '').includes('linkedin.com'));
    if (!linkedIn.length) return;
    const hasAt = linkedIn.some((c) => c.name === 'li_at' && c.value);
    if (!hasAt) {
      console.log('Skip cookie persist — live context has no li_at (keep last good cookies.json).');
      return;
    }
    const outPath = cookiesFile();
    fs.writeFileSync(outPath, JSON.stringify(linkedIn, null, 2));
    console.log(`Persisted ${linkedIn.length} LinkedIn cookies → ${outPath} (li_at=true)`);
  } catch (e) {
    console.error('persistSessionCookies:', e.message);
  }
}

async function getLeads(statusName) {
  try {
    const leads = await crm.listByStatus(statusName);
    console.log(`CRM query for "${statusName}" returned ${leads.length} results.`);
    return leads;
  } catch (e) {
    console.error('getLeads CRM error:', e.message || e);
    return [];
  }
}

/**
 * Find CRM leads in a Status by sender display name (title contains + fuzzy match).
 */
async function findLeadsByName(statusName, senderName) {
  const { normalizePersonName, namesMatch } = await import('./conversationAgent.js');
  const needle = normalizePersonName(senderName);
  if (!needle) return [];
  const tokens = needle.split(' ').filter((t) => t.length > 1);
  const searchToken = tokens[0] || needle;
  try {
    const hits = await crm.findLeadsByName(statusName, searchToken);
    return hits.filter((l) => namesMatch(l.name, senderName));
  } catch (e) {
    console.error(`findLeadsByName(${statusName}, ${senderName}):`, e.message || e);
    return [];
  }
}

/** Any-status CRM lookup by sender name. */
async function findCrmBySenderName(senderName) {
  const { normalizePersonName, namesMatch } = await import('./conversationAgent.js');
  const needle = normalizePersonName(senderName);
  if (!needle) return null;
  const tokens = needle.split(' ').filter((t) => t.length > 1);
  const searchToken = tokens[0] || needle;
  try {
    const hits = await crm.findCrmBySenderName(searchToken);
    const matched = hits.filter((l) => namesMatch(l.name, senderName));
    return matched[0] || null;
  } catch (e) {
    console.error(`findCrmBySenderName(${senderName}):`, e.message || e);
    return null;
  }
}

/** Tokens that identify the logged-in LinkedIn account (outbound previews / mis-scraped self rows). */
function linkedInSelfNameTokens() {
  const fromEnv = String(process.env.LINKEDIN_SELF_NAMES || process.env.LINKEDIN_DISPLAY_NAME || '')
    .split(/[,;|]/)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  // Default covers WAFFi operator; cabinets should set LINKEDIN_SELF_NAMES.
  const defaults = ['mykhailo', 'misha', 'byshliaha', 'waffi'];
  const out = new Set();
  for (const chunk of [...defaults, ...fromEnv]) {
    for (const t of chunk.split(/\s+/).filter((x) => x.length > 1)) out.add(t);
  }
  return [...out];
}

function nameLooksLikeSelf(name) {
  const n = String(name || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  if (!n) return false;
  const tokens = linkedInSelfNameTokens();
  const parts = n.split(/\s+/).filter(Boolean);
  // "You" / single strong token match / first+last both in self set
  if (/^(you|me|ich|vous)$/i.test(n)) return true;
  if (parts.some((p) => tokens.includes(p) && p.length >= 4)) return true;
  if (parts.length >= 2 && parts.every((p) => tokens.includes(p) || p.length <= 2)) return true;
  return false;
}

/** LinkedIn list preview "You: …" / "Mykhailo: …" = last message was ours — not inbound. */
function inboxPreviewLooksOutbound(row) {
  const preview = String(row?.preview || '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!preview) return false;
  if (/^(you|me|ich|vous|eu|yo)\s*:/i.test(preview)) return true;
  const m = preview.match(/^([^:]{1,48})\s*:\s+\S/);
  if (!m) return false;
  return nameLooksLikeSelf(m[1]);
}

/**
 * LinkedIn unread badge for notify / Lost revive.
 * Skip rows whose preview (or title) is our own outbound — LinkedIn sometimes leaves
 * an unread badge after we send, which must not fire "Unread message from …".
 */
function inboxRowLooksInbound(row) {
  if (!row?.unread) return false;
  if (inboxPreviewLooksOutbound(row)) return false;
  if (nameLooksLikeSelf(row?.name)) return false;
  return true;
}

/** LinkedIn ads / Recruiter InMail requests / system rows — never notify or reply. */
function isSponsoredInboxRow(row) {
  const name = String(row?.name || '').replace(/\s+/g, ' ').trim();
  const preview = String(row?.preview || '').replace(/\s+/g, ' ').trim();
  const blob = `${name} ${preview}`;
  if (/sponsored|promoted|\bad\b|advertisement|gesponsert|werbung|anzeige/i.test(blob)) return true;
  if (/recruiter\s+inmail|inmail\s+anfrage|linkedin\s+recruiter/i.test(blob)) return true;
  // DE/EN LinkedIn labels a Recruiter InMail *request* as the participant name.
  if (/^(anfrage|request|inmail|linkedin)$/i.test(name)) return true;
  return false;
}

function inboxNotifyKey(row) {
  const name = String(row?.name || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  const preview = String(row?.preview || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 48);
  return `inbox-inbound:${name}:${preview}`;
}

/**
 * Scrape LinkedIn messaging conversation list (names + thread href + unread hint).
 * Prefer desktop messaging (Unread filter works); mwlite as fallback.
 */
async function scrapeInboxConversations(page) {
  const urls = [
    'https://www.linkedin.com/messaging/',
    'https://www.linkedin.com/mwlite/messaging/',
  ];
  for (const url of urls) {
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 90000 });
      await humanRandomDelay(3000, 5000);
      if (await pageLooksLikeAuthWall(page)) {
        console.log('Inbox list auth wall — abort scrape');
        const { markSessionDead } = await import('./sessionHealth.js');
        markSessionDead('auth_wall_on_inbox', { url: page.url() });
        return [];
      }
      // Do not click Unread — Conversation 💬 last-sender checks need already-read threads too.
      const rows = await page.evaluate(() => {
        const out = [];
        const seen = new Set();
        const push = (name, href, unread, preview) => {
          const n = (name || '').replace(/\s+/g, ' ').trim();
          if (!n || n.length < 2) return;
          // Skip group chats / noise
          if (/^linkedin\b/i.test(n)) return;
          if (/,/.test(n) && n.split(',').length > 2) return;
          const key = n.toLowerCase();
          if (seen.has(key)) return;
          seen.add(key);
          let fullHref = href || '';
          if (fullHref && fullHref.startsWith('/')) fullHref = `https://www.linkedin.com${fullHref}`;
          out.push({
            name: n,
            href: fullHref,
            unread: Boolean(unread),
            preview: (preview || '').replace(/\s+/g, ' ').trim().slice(0, 180),
          });
        };

        const looksUnread = (el, aria = '') => {
          if (/unread/i.test(aria)) return true;
          if (
            el.querySelector(
              '.msg-conversation-card__unread-count, .notification-badge, [class*="unread"], .msg-conversation-listitem__unread-count, .badge'
            )
          ) {
            return true;
          }
          // mwlite: unread threads often bold the participant name
          const bold = el.querySelector(
            '.body-medium-bold-open, .body-medium-bold, [class*="bold-open"], [class*="unread"]'
          );
          if (bold) return true;
          return false;
        };

        // Desktop conversation rows
        for (const item of Array.from(
          document.querySelectorAll(
            '.msg-conversation-listitem, li.msg-conversation-listitem, .msg-conversation-card, [data-control-name="view_message"]'
          )
        )) {
          const a =
            item.closest('a[href*="/messaging/thread/"]') ||
            item.querySelector('a[href*="/messaging/thread/"]') ||
            (item.tagName === 'A' ? item : null);
          const href = a?.getAttribute('href') || item.getAttribute('href') || '';
          const nameEl = item.querySelector(
            'h3, .msg-conversation-listitem__participant-names, .msg-conversation-card__participant-names, .msg-conversation-listitem__participant-names span'
          );
          let name = (nameEl?.textContent || '').trim();
          const aria = item.getAttribute('aria-label') || a?.getAttribute('aria-label') || '';
          if (!name && aria) {
            const m = aria.match(/conversation with ([^.]+)/i) || aria.match(/^([^.,]+)/);
            if (m) name = m[1].trim();
          }
          const unread = looksUnread(item, aria) || (a ? looksUnread(a, aria) : false);
          const previewEl = item.querySelector(
            '.msg-conversation-card__message-snippet, .msg-conversation-listitem__message-snippet, p'
          );
          push(name, href, unread, previewEl?.textContent || '');
        }

        // Generic thread links (mwlite / fallback)
        for (const a of Array.from(document.querySelectorAll('a[href*="/messaging/thread/"]'))) {
          const href = a.getAttribute('href') || '';
          let name = '';
          const h = a.querySelector('h2, h3, h4, strong, .participant, [class*="name"], p.body-medium-bold-open, p.body-medium-bold');
          if (h) name = (h.textContent || '').trim();
          if (!name) {
            const aria = a.getAttribute('aria-label') || '';
            const m = aria.match(/with ([^.]+)/i) || aria.match(/^([^.,]+)/);
            if (m) name = m[1].trim();
          }
          if (!name) {
            const lines = (a.innerText || '')
              .split('\n')
              .map((l) => l.trim())
              .filter(Boolean);
            name = lines[0] || '';
          }
          const aria = a.getAttribute('aria-label') || '';
          const unread = looksUnread(a, aria);
          const preview = (a.innerText || '').split('\n').map((l) => l.trim()).filter(Boolean)[1] || '';
          push(name, href, unread, preview);
        }
        return out.slice(0, 40);
      });

      const unreadCount = rows.filter((r) => r.unread).length;
      console.log(`Inbox scrape (${url}): ${rows.length} conversations, unread=${unreadCount}`);

      if (rows.length) return rows;
    } catch (e) {
      console.error(`Inbox scrape failed ${url}:`, e.message);
    }
  }
  return [];
}

async function updateNotionStatus(id, statusName = STATUS_CONVERSATION, extraProps = {}) {
  await crm.updateStatus(id, statusName, extraProps);
}

/** Always write Processing at (UTC). Used as last-outbound clock for silence. */
async function setProcessingAt(pageIdOrLead, iso = new Date().toISOString()) {
  const pageId = typeof pageIdOrLead === 'string' ? pageIdOrLead : pageIdOrLead.id;
  const label =
    typeof pageIdOrLead === 'string' ? pageIdOrLead : pageIdOrLead.name || pageIdOrLead.id;
  try {
    await crm.setProcessingAt(pageId, iso);
    if (typeof pageIdOrLead === 'object' && pageIdOrLead) {
      pageIdOrLead.processingAt = new Date(iso);
    }
    console.log(`Processing at refreshed (UTC) for ${label}: ${iso}`);
  } catch (e) {
    console.error('setProcessingAt:', e.message);
  }
}

/** Safety net: set Processing at only if missing. */
async function ensureProcessingAt(lead) {
  if (lead.processingAt) return;
  await setProcessingAt(lead);
}

/**
 * Scrape LinkedIn thread with sender direction.
 * Returns [{ text, from, direction: 'inbound'|'outbound'|'unknown' }]
 *
 * mwlite: .member-message + .message-body; class token "self" = outbound, else inbound.
 * Desktop fallback: sender name vs lead name.
 */
async function scrapeThreadMessages(page, leadName = '') {
  try {
    return await page.evaluate((leadName) => {
      const norm = (s) => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
      const leadN = norm(leadName);
      const leadFirst = leadN.split(/\s+/).filter(Boolean)[0] || '';
      const myNames = ['mykhailo', 'misha', 'waffi'];
      const out = [];

      const pushMsg = (text, from, direction) => {
        const t = (text || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length < 2 || t.length > 4000) return;
        if (/^\d{1,2}:\d{2}\s*(am|pm)?$/i.test(t)) return;
        if (/^(today|yesterday|sun|mon|tue|wed|thu|fri|sat)\b/i.test(t) && t.length < 24) return;
        const prev = out[out.length - 1];
        if (prev && prev.text === t && prev.direction === direction) return;
        out.push({ text: t, from: (from || '').trim(), direction: direction || 'unknown' });
      };

      // --- mwlite / mobile (primary for this agent) ---
      for (const el of Array.from(
        document.querySelectorAll(
          '.member-message, .msg-s-event-listitem--other, .msg-s-event-listitem--self, li.msg-s-message-list__event'
        )
      )) {
        const body =
          el.querySelector('.message-body') ||
          el.querySelector('.msg-s-event-listitem__body') ||
          el.querySelector('.msg-s-message-listitem__message-bubble') ||
          el.querySelector('[data-event-urn] p') ||
          el.querySelector('p');
        if (!body) continue;
        const tokens = String(el.className || '').split(/\s+/).filter(Boolean);
        const isSelf =
          tokens.includes('self') ||
          tokens.some((t) => /--self\b/i.test(t)) ||
          el.getAttribute('data-message-nudge') === 'self';
        const isOther =
          tokens.includes('other') ||
          tokens.some((t) => /--other\b/i.test(t)) ||
          el.getAttribute('data-message-nudge') === 'other';
        // 1:1 thread: any non-self bubble is from the lead (LinkedIn often omits --other).
        let direction = 'unknown';
        if (isSelf) direction = 'outbound';
        else if (isOther || leadName) direction = 'inbound';
        pushMsg(body.innerText || body.textContent, isSelf ? 'Me' : leadName || 'Lead', direction);
      }
      if (out.length) return out.slice(-40);

      // --- Desktop fallback ---
      const looksLikeLead = (fromN) => {
        if (!fromN || !leadFirst) return false;
        const f0 = fromN.split(/\s+/)[0];
        return (f0 && f0 === leadFirst) || (fromN.includes(leadFirst) && leadFirst.length > 2);
      };
      const looksLikeMe = (fromN) => fromN && myNames.some((n) => fromN.includes(n));
      let currentFrom = '';
      for (const ev of Array.from(
        document.querySelectorAll(
          '.msg-s-message-list__event, li.msg-s-message-list__event, .msg-s-event-listitem, [data-event-urn]'
        )
      )) {
        const nameEl = ev.querySelector(
          '.msg-s-message-group__name, .msg-s-message-group__profile-link, a[data-control-name="view_profile"]'
        );
        if (nameEl) {
          const n = (nameEl.textContent || '').trim();
          if (n) currentFrom = n;
        }
        const fromN = norm(currentFrom);
        const cls = String(ev.className || '');
        let direction = 'unknown';
        if (/--self\b/i.test(cls)) direction = 'outbound';
        else if (/--other\b/i.test(cls)) direction = 'inbound';
        else if (looksLikeLead(fromN)) direction = 'inbound';
        else if (looksLikeMe(fromN)) direction = 'outbound';
        else if (leadName && currentFrom && !looksLikeMe(fromN)) direction = 'inbound';
        const bubbles = ev.querySelectorAll(
          '.msg-s-event-listitem__body, .msg-s-message-listitem__message-bubble, [data-event-urn] p, .msg-s-event__content p, .message-body, p'
        );
        if (bubbles.length) {
          bubbles.forEach((b) => pushMsg(b.innerText || b.textContent, currentFrom, direction));
        }
      }
      return out.slice(-40);
    }, leadName);
  } catch (e) {
    console.error('scrapeThreadMessages:', e.message);
    return [];
  }
}

/** @deprecated use scrapeThreadMessages */
async function scrapeVisibleMessages(page) {
  const rows = await scrapeThreadMessages(page, '');
  return rows.map((r) => r.text);
}

async function pageLooksLikeAuthWall(page) {
  const url = page.url().toLowerCase();
  if (url.includes('authwall')) return true;
  if (/linkedin\.com\/uas\/login|linkedin\.com\/login\b|\/checkpoint\//.test(url)) return true;
  if (/\/guest\//i.test(url) || /guest_home/i.test(url)) return true;
  // Do NOT scan full HTML for bare "auth_wall" / "session_redirect" — LinkedIn's
  // logged-in SPA bundles those strings and false-positives kill manual DMs.
  const html = await page.content().catch(() => '');
  if (/pagekey[^"]*auth_wall/i.test(html)) return true;
  if (/<title>\s*sign in \| linkedin\s*<\/title>/i.test(html)) return true;
  // Guest/public soft walls (URL stays on /in/... or /feed/)
  const bodyText = await page.locator('body').innerText().catch(() => '');
  if (/sign in to connect/i.test(bodyText)) return true;
  if (/browse anonymously/i.test(bodyText)) return true;
  if (/sign in to view/i.test(bodyText)) return true;
  if (/continue with google/i.test(bodyText) && /sign in with email/i.test(bodyText)) return true;
  if (/join now/i.test(bodyText) && /sign in/i.test(bodyText) && !/start a post/i.test(bodyText)) {
    const hasMessageCta = await page.getByRole('button', { name: /^\s*Message\s*$/i }).count().catch(() => 0);
    const hasMsgLink = await page.locator('a[href*="messaging"]').count().catch(() => 0);
    if (hasMessageCta < 1 && hasMsgLink < 1) return true;
  }
  return false;
}

async function loginDebugArtifacts(page, tag) {
  try {
    const base = path.join(process.cwd(), `login_debug_${tag}`);
    fs.writeFileSync(`${base}.html`, await page.content());
    await page.screenshot({ path: `${base}.png` });
    console.log(`Login debug dumped: ${base}.html (+ .png)`);
  } catch (_) {}
}

async function dismissLinkedInFullScreenLoader(page) {
  const loader = page.locator('.loader.loader--full-screen, .loader--full-screen').first();
  try {
    await loader.waitFor({ state: 'visible', timeout: 3500 });
  } catch (_) {
    return;
  }
  await loader.waitFor({ state: 'hidden', timeout: 60000 }).catch(() => {});
}

/** Auth-wall pages bundle "Join" + "Sign In"; signup fields can steal generic #password matchers. */
async function revealLinkedInSignInCredentials(page) {
  await dismissLinkedInFullScreenLoader(page);
  const signInForm = page.locator('form[data-id="sign-in-form"]');
  const userInForm = signInForm.locator('input[name="session_key"], input[id$="_session_key"]').first();
  try {
    await userInForm.waitFor({ state: 'visible', timeout: 6000 });
    return true;
  } catch (_) {
    /* continue */
  }
  const fromJoinToggle = page
    .locator('.join-form button.form-toggle, button.authwall-join-form__form-toggle--bottom')
    .filter({ hasText: /^\s*Sign in\s*$/i })
    .first();
  if ((await fromJoinToggle.count()) > 0 && (await fromJoinToggle.isVisible().catch(() => false))) {
    await fromJoinToggle.click({ timeout: 10000 }).catch(() => {});
    await humanRandomDelay(700, 1600);
  }
  await dismissLinkedInFullScreenLoader(page);
  try {
    await userInForm.waitFor({ state: 'visible', timeout: 28000 });
    return true;
  } catch (_) {
    return false;
  }
}

/**
 * Checkpoint "Floe" after /login redirect: LinkedIn binds the session server-side and only shows
 * a password field (#password[name="session_password"]); email/session_key stay hidden.
 */
async function tryLinkedInCheckpointPasswordOnly(page, browser, statePath) {
  if (!process.env.LINKEDIN_PASSWORD) return false;
  const floeForm = page.locator('form.login__form[action*="floe-profile-submit"]');
  const pwd = floeForm.locator('input#password[name="session_password"]').first();
  try {
    await pwd.waitFor({ state: 'visible', timeout: 14000 });
  } catch (_) {
    return false;
  }
  if ((await floeForm.locator('input[name="session_key"][type="hidden"]').count()) < 1) return false;

  console.log('LinkedIn checkpoint: password-only Floe screen — submitting password.');
  await pwd.click({ timeout: 5000 }).catch(() => {});
  await humanRandomDelay(250, 600);
  await pwd.fill(process.env.LINKEDIN_PASSWORD).catch(async () => {
    await page.keyboard.type(process.env.LINKEDIN_PASSWORD || '', { delay: 35 });
  });

  const submit = floeForm.locator('button[data-litms-control-urn="login-submit"]').first();
  if ((await submit.count()) > 0 && (await submit.isVisible().catch(() => false))) {
    await submit.click({ timeout: 12000 }).catch(() => {});
  } else {
    await pwd.press('Enter');
  }

  console.log('Checkpoint password sent. Complete any in-app or email verification if LinkedIn asks.');
  await page.waitForTimeout(15000);
  try {
    await page.waitForURL('**/feed/**', { timeout: 180000 });
    console.log('Reached feed after checkpoint password.');
  } catch (_) {
    await page.waitForTimeout(25000);
  }
  await browser.storageState({ path: statePath }).catch(() => {});

  if (page.url().includes('/feed/')) return true;
  if (!(await pageLooksLikeAuthWall(page))) return true;
  return false;
}

/** Try several login URLs / input variants (LinkedIn VPS vs desktop markup differs). */
async function tryAutoLoginLinkedIn(page, browser, statePath) {
  if (!process.env.LINKEDIN_EMAIL || !process.env.LINKEDIN_PASSWORD) return false;

  const loginUrls = [
    'https://www.linkedin.com/login',
    'https://www.linkedin.com/uas/login?session_redirect=/feed/&fromSignIn=true',
  ];

  const userSelectors = [
    'form[data-id="sign-in-form"] input[name="session_key"]',
    'form[data-id="sign-in-form"] input[id$="_session_key"]',
    'input#session_key',
    'input[id$="_session_key"]',
    'input[name="session_key"]',
    'input#username',
    'input[data-tracking-control-name="login_username_field"]',
    'input[autocomplete="username"]',
    'input[type="email"]',
    'input[type="tel"]',
    'form[action*="login-submit"] input[name="session_key"]',
    'form[action*="login"] input[type="text"]',
    'main input[type="text"]',
    'article input[type="text"]',
  ];
  const passSelectors = [
    'form[data-id="sign-in-form"] input[name="session_password"]',
    'input[name="session_password"]',
    'input[id="session_password"]',
    'input[autocomplete="current-password"]',
    'input#password',
    'input[type="password"]',
    'main input[type="password"]',
    'form[action*="login"] input[type="password"]',
  ];

  async function firstVisible(selectorList, label) {
    for (const s of selectorList) {
      const loc = page.locator(s).first();
      try {
        await loc.waitFor({ state: 'visible', timeout: 8000 });
        const t = await loc.getAttribute('type');
        const name = await loc.getAttribute('name').catch(() => '');
        if (t === 'hidden' || String(name || '').startsWith('_')) continue;
        if (label === 'user' && t === 'password') continue;
        /* Auth-wall "Join" form uses id=password/name=password; prefer real Sign in form when both exist */
        if (label === 'pass' && String(name || '') === 'password') {
          const inSignInForm = await loc.evaluate((el) =>
            !!(el.closest && el.closest('form[data-id="sign-in-form"]'))
          ).catch(() => false);
          const hasSignInForm = (await page.locator('form[data-id="sign-in-form"]').count().catch(() => 0)) > 0;
          if (hasSignInForm && !inSignInForm) continue;
        }
        return loc;
      } catch (_) {
        /* try next */
      }
    }
    return null;
  }

  for (let ui = 0; ui < loginUrls.length; ui++) {
    const loginUrl = loginUrls[ui];
    await page.goto(loginUrl, { waitUntil: 'load', timeout: 90000 }).catch(() => {});
    await humanRandomDelay(1200, 2200);

    await page.evaluate(() => {
      ['.credentials-picker', '#credential_picker_container', '.is-shown', '[id^="google-one-tap"]', '.google-one-tap__module'].forEach((sel) => {
        document.querySelectorAll(sel).forEach((el) => el.remove());
      });
    });
    await humanRandomDelay(500, 1200);
    if (await tryLinkedInCheckpointPasswordOnly(page, browser, statePath)) return true;
    await revealLinkedInSignInCredentials(page).catch(() => false);

    let userField = null;
    let passField = null;
    const scopedForm = page.locator('form[data-id="sign-in-form"]');
    if ((await scopedForm.count()) > 0) {
      const u = scopedForm.locator('input[name="session_key"], input[id*="_session_key"]').first();
      const p = scopedForm.locator('input[name="session_password"]').first();
      try {
        await u.waitFor({ state: 'visible', timeout: 28000 });
        await p.waitFor({ state: 'visible', timeout: 15000 });
        userField = u;
        passField = p;
      } catch (_) {
        userField = null;
        passField = null;
      }
    }

    if (!userField || !passField) {
      userField = await firstVisible(userSelectors, 'user');
      passField = userField ? await firstVisible(passSelectors, 'pass') : null;
    }

    if (!userField || !passField) {
      console.log(`Login form fields not resolved (try ${ui + 1}/${loginUrls.length})`);
      continue;
    }

    await userField.click({ timeout: 5000 }).catch(() => {});
    await humanRandomDelay(200, 500);
    await userField.fill(process.env.LINKEDIN_EMAIL).catch(async () => {
      await userField.click({ timeout: 2000 }).catch(() => {});
      await page.keyboard.type(process.env.LINKEDIN_EMAIL || '', { delay: 35 });
    });
    await humanRandomDelay(350, 800);
    await passField.click({ timeout: 5000 }).catch(() => {});
    await passField.fill(process.env.LINKEDIN_PASSWORD).catch(async () => {
      await page.keyboard.type(process.env.LINKEDIN_PASSWORD || '', { delay: 35 });
    });

    let submitted = false;
    const submitCandidates = [
      page.locator('form[data-id="sign-in-form"] button[data-id="sign-in-form__submit-btn"]').first(),
      page.locator('form[data-id="sign-in-form"] button[type="submit"]').first(),
      page.locator('button[data-id="sign-in-form__submit-btn"]').first(),
      page.locator('form[action*="login-submit"]:not(.join-form) button[type="submit"]').first(),
      page.locator('button[type="submit"]').first(),
      page.locator('.btn-primary, button.artdeco-button--primary').first(),
      page.locator('input[type="submit"]').first(),
    ];
    for (const b of submitCandidates) {
      try {
        if ((await b.count()) > 0 && (await b.isVisible())) {
          await b.click({ timeout: 8000 }).catch(() => {});
          submitted = true;
          break;
        }
      } catch (_) { /* next */ }
    }
    if (!submitted) await passField.press('Enter');

    console.log('Login submitted. PLEASE CONFIRM ON YOUR PHONE NOW (2FA)...');
    await page.waitForTimeout(15000);
    try {
      await page.waitForURL('**/feed/**', { timeout: 180000 });
      console.log('Login successful!');
    } catch (_) {
      await page.waitForTimeout(20000);
    }
    await browser.storageState({ path: statePath }).catch(() => {});

    const stillWall = await pageLooksLikeAuthWall(page);
    if (!stillWall) return true;
    await loginDebugArtifacts(page, `post_try_${ui}`);
  }

  await loginDebugArtifacts(page, 'login_failed_all_attempts');
  return false;
}

async function absoluteLinkedInHref(href) {
  if (!href || href.startsWith('javascript')) return null;
  if (href.startsWith('http')) return href;
  return `https://www.linkedin.com${href.startsWith('/') ? href : '/' + href}`;
}

async function extractProfileRecipientId(page) {
  return page
    .evaluate(() => {
      const html = document.documentElement.innerHTML;
      const patterns = [
        /"profileUrn":"(urn:li:fsd_profile:[^"]+)"/,
        /"entityUrn":"(urn:li:fsd_profile:[^"]+)"/,
        /(urn:li:fsd_profile:[A-Za-z0-9_-]+)/,
        /(urn:li:member:\d+)/,
      ];
      for (const re of patterns) {
        const m = html.match(re);
        if (m) return m[1];
      }
      const a = document.querySelector('a[href*="messaging/compose"][href*="recipient="]');
      if (a) {
        try {
          return new URL(a.href, location.origin).searchParams.get('recipient');
        } catch {
          return null;
        }
      }
      return null;
    })
    .catch(() => null);
}

/** Open DM composer from profile (mobile CTA + compose URL + mwlite fallbacks). */
async function openMessageComposerFromProfile(page, lead = {}) {
  // Message CTA is often below the fold on mobile profiles
  await page.mouse.wheel(0, 700).catch(() => {});
  await page.waitForTimeout(900);

  const locators = [
    () => page.locator('a[href*="messaging/compose"]').first(),
    () => page.locator('a[href*="/mailbox/compose"]').first(),
    () => page.locator('a[href*="messaging/thread/"]').first(),
    () => page.getByRole('link', { name: /^\s*Message\s*$/i }).first(),
    () => page.getByRole('button', { name: /^\s*Message\s*$/i }).first(),
    () => page.getByRole('button', { name: /send message/i }).first(),
    () => page.locator('[data-test-icon="send-privately"]').first(),
    () => page.locator('[data-control-name*="message"]').first(),
    () => page.locator('button:has-text("Message")').first(),
    () => page.locator('a:has-text("Message")').first(),
    () => page.locator('span:has-text("Message")').first(),
  ];
  for (const getLoc of locators) {
    const loc = getLoc();
    if ((await loc.count().catch(() => 0)) < 1) continue;
    if (!(await loc.isVisible().catch(() => false))) {
      await loc.scrollIntoViewIfNeeded().catch(() => {});
      if (!(await loc.isVisible().catch(() => false))) continue;
    }
    const href = await loc.getAttribute('href').catch(() => null);
    const target = await absoluteLinkedInHref(href);
    if (target && /messaging|mailbox/i.test(target)) {
      console.log('Navigating to:', target);
      await page.goto(target, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
      await page.waitForTimeout(2500);
      return { ok: true, composeHref: target };
    }
    await loc.click({ force: true }).catch(() => {});
    await page.waitForTimeout(2500);
    return { ok: true, composeHref: page.url() };
  }

  const recipient = await extractProfileRecipientId(page);
  const slug =
    (lead.url || page.url() || '')
      .replace(/\/+$/, '')
      .split('/in/')
      .pop()
      ?.split(/[/?#]/)[0] || '';

  const fallbacks = [];
  if (recipient) {
    const enc = encodeURIComponent(recipient);
    fallbacks.push(`https://www.linkedin.com/messaging/compose/?recipient=${enc}`);
    fallbacks.push(`https://www.linkedin.com/mwlite/message/compose/?profileUrn=${enc}`);
  }
  if (slug) {
    fallbacks.push(`https://www.linkedin.com/mwlite/profile/in/${encodeURIComponent(slug)}`);
  }

  for (const url of fallbacks) {
    console.log('Compose fallback:', url);
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
    await page.waitForTimeout(3000);
    if (/messaging|message\/compose|mailbox/i.test(page.url())) {
      return { ok: true, composeHref: page.url() };
    }
    if (/mwlite\/profile/i.test(url)) {
      const msg = page.getByRole('link', { name: /^\s*Message\s*$/i }).first();
      if (await msg.isVisible().catch(() => false)) {
        const href = await msg.getAttribute('href').catch(() => null);
        const target = await absoluteLinkedInHref(href);
        if (target) {
          await page.goto(target, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
          await page.waitForTimeout(2500);
          return { ok: true, composeHref: target };
        }
        await msg.click({ force: true }).catch(() => {});
        await page.waitForTimeout(2500);
        return { ok: true, composeHref: page.url() };
      }
    }
  }

  return { ok: false, composeHref: null };
}

function composeUrlHasRecipient(url = '') {
  return /[?&](recipient|profileUrn)=/i.test(url);
}

async function pageLooksLikeLinkedInError(page) {
  const t = ((await page.locator('body').innerText().catch(() => '')) || '').slice(0, 1500);
  return /something went wrong|give it another try|it.?s not you\.? it.?s us/i.test(t);
}

/** Send DM via Voyager (mobile compose?recipient= often shows "Something went wrong"). */
async function sendVoyagerDirectMessage(page, recipientUrn, text) {
  const urn = String(recipientUrn || '').trim();
  const bodyText = String(text || '').trim();
  if (!urn || !bodyText) return { ok: false, reason: 'missing_urn_or_text' };

  const result = await page
    .evaluate(async ({ urn, bodyText }) => {
      const csrfMatch = document.cookie.match(/(?:^|;\s*)JSESSIONID=([^;]+)/);
      const csrf = csrfMatch
        ? decodeURIComponent(csrfMatch[1]).replace(/^"|"$/g, '')
        : '';
      if (!csrf) return { ok: false, reason: 'no_csrf' };

      const headers = {
        accept: 'application/vnd.linkedin.normalized+json+2.1',
        'content-type': 'application/json; charset=UTF-8',
        'csrf-token': csrf,
        'x-restli-protocol-version': '2.0.0',
        'x-li-lang': 'en_US',
      };

      const attempts = [];
      const payloads = [
        {
          label: 'messaging_conversations_create',
          url: '/voyager/api/messaging/conversations?action=create',
          body: {
            keyVersion: 'LEGACY_INBOX',
            conversationCreate: {
              eventCreate: {
                value: {
                  'com.linkedin.voyager.messaging.create.MessageCreate': {
                    attributedBody: { text: bodyText, attributes: [] },
                    attachments: [],
                  },
                },
              },
              recipients: [urn],
              subtype: 'MEMBER_TO_MEMBER',
            },
          },
        },
        {
          label: 'dash_createMessage',
          url: '/voyager/api/voyagerMessagingDashMessengerMessages?action=createMessage',
          body: {
            mailboxUrn: 'urn:li:fsd_profile:me',
            messageCreate: {
              conversationCreateFromParticipants: {
                participants: [urn],
              },
              body: {
                text: bodyText,
                attributes: [],
              },
            },
          },
        },
        {
          label: 'dash_create_conversation',
          url: '/voyager/api/voyagerMessagingDashCreateNewChat?action=createNewChat',
          body: {
            conversationCreateFromParticipants: {
              participants: [urn],
            },
            message: {
              body: { text: bodyText, attributes: [] },
            },
          },
        },
      ];

      for (const p of payloads) {
        try {
          const res = await fetch(p.url, {
            method: 'POST',
            credentials: 'include',
            headers,
            body: JSON.stringify(p.body),
          });
          const raw = await res.text();
          attempts.push({
            label: p.label,
            status: res.status,
            raw: raw.slice(0, 220),
          });
          if (res.status >= 200 && res.status < 300) {
            return { ok: true, label: p.label, status: res.status, attempts };
          }
        } catch (e) {
          attempts.push({ label: p.label, error: String(e && e.message ? e.message : e) });
        }
      }
      return { ok: false, reason: 'all_endpoints_failed', attempts };
    }, { urn, bodyText })
    .catch((e) => ({ ok: false, reason: String(e.message || e) }));

  if (result?.ok) {
    console.log(`Voyager DM OK via ${result.label} (${bodyText.length} chars)`);
  } else {
    console.log(
      `Voyager DM failed: ${result?.reason || 'unknown'} ${JSON.stringify(result?.attempts || result).slice(0, 500)}`
    );
  }
  return result;
}

async function findMessageBox(page) {
  const selectors = [
    'textarea#messaging-reply',
    '.msg-form__contenteditable',
    'div.msg-form__contenteditable[contenteditable="true"]',
    '.msg-form__msg-content-container [contenteditable="true"]',
    '.msg-form [contenteditable="true"]',
    'form.msg-form [contenteditable="true"]',
    '[role="textbox"][contenteditable="true"]',
    'div[contenteditable="true"][aria-label*="message" i]',
    'div[contenteditable="true"][aria-label*="Write" i]',
    'div[contenteditable="true"]',
    'textarea[name="message"]',
    'textarea[placeholder*="message" i]',
    'textarea[placeholder*="Write" i]',
    '.compose-form__message-field',
    '[data-artdeco-is-focused="true"][contenteditable="true"]',
  ];
  for (const sel of selectors) {
    const loc = page.locator(sel).first();
    if ((await loc.count().catch(() => 0)) < 1) continue;
    await loc.waitFor({ state: 'visible', timeout: 8000 }).catch(() => {});
    if (await loc.isVisible().catch(() => false)) return loc;
  }
  return null;
}

/** After Send, LinkedIn briefly rebuilds the composer — retry instead of failing mid-split. */
async function findMessageBoxWithRetry(page, { attempts = 10, gapMs = 700 } = {}) {
  for (let i = 0; i < attempts; i++) {
    // Nudge mobile/desktop composer into focus if recipient chip is already set
    if (i === 2 || i === 6) {
      const nudge = page
        .locator(
          '.msg-form__contenteditable, .msg-form, [aria-label*="Write a message" i], [placeholder*="Write a message" i], [data-placeholder*="message" i]'
        )
        .first();
      if (await nudge.isVisible().catch(() => false)) {
        await nudge.click({ force: true }).catch(() => {});
      }
      await page.keyboard.press('Tab').catch(() => {});
    }
    const box = await findMessageBox(page);
    if (box) return box;
    await page.waitForTimeout(gapMs);
  }
  return null;
}

/** Read display name from profile page (full name beats truncated Notion "Riley A."). */
async function scrapeProfileDisplayName(page) {
  const selectors = [
    'h1.text-heading-xlarge',
    'h1.inline.t-24',
    '.pv-text-details__left-panel h1',
    'main h1',
    '[data-anonymize="person-name"]',
  ];
  for (const sel of selectors) {
    const loc = page.locator(sel).first();
    try {
      await loc.waitFor({ state: 'visible', timeout: 3000 });
      const text = (await loc.textContent()).replace(/\s+/g, ' ').trim();
      if (text.length > 2) return text;
    } catch (_) { /* next */ }
  }
  return null;
}

async function composeAlreadyHasRecipient(page) {
  const chip = page.locator(
    '.msg-connections-typeahead__added-recipients li, .msg-form__recipients .presence-entity, .msg-form__recipients img, .compose-recipient__name'
  ).first();
  return chip.isVisible().catch(() => false);
}

function profileSlugFromUrl(url) {
  const m = String(url || '').match(/linkedin\.com\/in\/([^/?#]+)/i);
  return m ? decodeURIComponent(m[1]).replace(/\/$/, '').toLowerCase() : '';
}

function isAbbreviatedLastName(token) {
  return /^[a-z]\.?$/i.test(String(token || '').trim());
}

/** Name tokens for matching — keep single-letter initials like "M." */
function nameMatchParts(displayName) {
  return String(displayName || '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
}

/** Typeahead rows are "Name 1st Headline…" — cut before connection degree. */
function optionNameTokens(blob) {
  const raw = String(blob || '').toLowerCase().replace(/\s+/g, ' ').trim();
  if (!raw) return [];
  const cut = raw.search(/\b(?:1st|2nd|3rd)\b/);
  const namePart = (cut >= 0 ? raw.slice(0, cut) : raw).trim();
  return namePart.split(/\s+/).filter(Boolean);
}

function typeaheadSearchQuery(displayName) {
  const parts = nameMatchParts(displayName);
  if (!parts.length) return '';
  // "Kevin M." → type "Kevin M" (initial helps LinkedIn filter; period often hurts)
  if (parts.length >= 2 && isAbbreviatedLastName(parts[parts.length - 1])) {
    return `${parts[0]} ${parts[parts.length - 1].replace(/\./g, '')}`;
  }
  const significant = parts.filter((p) => p.length > 1 || isAbbreviatedLastName(p));
  if (significant.length >= 2) return `${significant[0]} ${significant[significant.length - 1]}`;
  return parts.slice(0, 2).join(' ');
}

/** Watch typeahead XHR/JSON for publicIdentifier === profile slug (DOM often has no /in/ href). */
function installTypeaheadSlugWatcher(page, slug) {
  const want = String(slug || '').toLowerCase().replace(/\/$/, '');
  const found = [];
  if (!want) {
    return { found, dispose() {}, best() { return null; } };
  }

  const onResponse = async (res) => {
    try {
      const u = res.url();
      if (!/linkedin\.com\/(voyager\/api|flagship-web)/i.test(u) && !/typeahead|Typeahead/i.test(u)) return;
      if (res.status() !== 200) return;
      const ct = String(res.headers()['content-type'] || '');
      if (ct && !/json|javascript/i.test(ct)) return;
      const data = await res.json().catch(() => null);
      if (!data) return;
      const raw = JSON.stringify(data);
      if (!raw.toLowerCase().includes(want)) return;
      console.log(`Typeahead network: slug sighted in ${u.slice(0, 120)}`);
      const visit = (node) => {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node)) {
          for (const x of node) visit(x);
          return;
        }
        const pid = node.publicIdentifier || node.vanityName || node.public_id;
        if (pid && String(pid).toLowerCase().replace(/\/$/, '') === want) {
          const title =
            (typeof node.title === 'object' && node.title?.text) ||
            (typeof node.title === 'string' && node.title) ||
            node.name ||
            [node.firstName, node.lastName].filter(Boolean).join(' ') ||
            '';
          const secondary =
            (typeof node.subtitle === 'object' && node.subtitle?.text) ||
            node.subtitle ||
            node.headline ||
            node.secondaryText ||
            '';
          const urn =
            node.entityUrn ||
            node.objectUrn ||
            node.profileUrn ||
            (typeof node['*profile'] === 'string' ? node['*profile'] : '') ||
            '';
          found.push({
            publicIdentifier: String(pid),
            title: String(title || '').replace(/\s+/g, ' ').trim(),
            secondary: String(secondary || '').replace(/\s+/g, ' ').trim(),
            urn: String(urn || '').trim(),
          });
        }
        for (const v of Object.values(node)) visit(v);
      };
      visit(data);
    } catch (_) {
      /* ignore non-json / aborted */
    }
  };
  page.on('response', onResponse);
  return {
    found,
    dispose() {
      page.off('response', onResponse);
    },
    best() {
      return found.find((h) => h.urn) || found[0] || null;
    },
  };
}

function companyMatchWords(company) {
  return String(company || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .filter((w) => w.length > 3 && !/^(llc|inc|ltd|the|and|with|from|company|group)$/i.test(w));
}

/** Pick typeahead row that matches first + last name — never blind ArrowDown+Enter (wrong person). */
async function pickTypeaheadRecipient(
  page,
  displayName,
  { profileUrl = '', company = '', preferredTitle = '', preferredSecondary = '' } = {}
) {
  const parts = nameMatchParts(displayName);
  if (parts.length === 0) return false;
  const first = parts[0].toLowerCase();
  const last = parts[parts.length - 1].toLowerCase();
  const lastCore = last.replace(/\./g, '');
  const abbrevLast = parts.length >= 2 && isAbbreviatedLastName(parts[parts.length - 1]);
  const slug = profileSlugFromUrl(profileUrl);
  const companyWords = companyMatchWords(company);
  const prefTitle = String(preferredTitle || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  const prefSecondary = String(preferredSecondary || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();

  await page.waitForTimeout(2500);
  const options = page.locator(
    '.msg-connections-typeahead__search-result, .basic-typeahead__selectable, [role="option"], .msg-connections-typeahead__search-results li'
  );
  const count = await options.count().catch(() => 0);

  async function optionHref(i) {
    const opt = options.nth(i);
    const fromA = await opt.locator('a[href*="/in/"]').first().getAttribute('href').catch(() => '');
    if (fromA) return String(fromA);
    const own = await opt.getAttribute('href').catch(() => '');
    if (own) return String(own);
    const html = (await opt.innerHTML().catch(() => '')) || '';
    const m = html.match(/linkedin\.com\/in\/([^"'/?#\s]+)/i) || html.match(/\/in\/([^"'/?#\s]+)/i);
    return m ? `/in/${decodeURIComponent(m[1])}` : '';
  }

  async function optionBlob(i) {
    const text = ((await options.nth(i).textContent()) || '').replace(/\s+/g, ' ').trim();
    const aria = (await options.nth(i).getAttribute('aria-label').catch(() => '')) || '';
    return { text, aria, blob: `${text} ${aria}`.toLowerCase().replace(/\s+/g, ' ').trim() };
  }

  async function clickOption(i, reason) {
    const { text, aria } = await optionBlob(i);
    console.log(`Typeahead ${reason}: "${(text || aria).slice(0, 100)}" for "${displayName}"`);
    await options.nth(i).click({ timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(2000);
    return true;
  }

  if (count >= 1) {
    const raw0 = ((await options.nth(0).textContent()) || '').replace(/\s+/g, ' ').trim();
    const aria0 = (await options.nth(0).getAttribute('aria-label').catch(() => '')) || '';
    const href0 = (await optionHref(0)).slice(0, 80);
    console.log(
      `Typeahead options=${count} first="${raw0.slice(0, 80)}" aria="${aria0.slice(0, 80)}" href0="${href0}"${slug ? ` slug=${slug}` : ''}${prefTitle ? ` net="${prefTitle.slice(0, 40)}"` : ''}`
    );
  }

  // 1) Exact LinkedIn slug in option link/markup
  if (slug) {
    for (let i = 0; i < count; i++) {
      const href = (await optionHref(i)).toLowerCase();
      if (href.includes(`/in/${slug}`) || href.includes(`/in/${encodeURIComponent(slug)}`)) {
        return clickOption(i, `slug match ${slug}`);
      }
    }
  }

  // 2) Network typeahead hit — match displayed name / headline to a row
  if (prefTitle) {
    const prefTokens = optionNameTokens(prefTitle);
    for (let i = 0; i < count; i++) {
      const { blob } = await optionBlob(i);
      const nameTokens = optionNameTokens(blob);
      if (!nameTokens.length) continue;
      const nameJoined = nameTokens.join(' ');
      if (prefTitle.includes(nameJoined) || nameJoined.includes(prefTokens.slice(0, 2).join(' '))) {
        if (prefTokens[0] && nameTokens[0] === prefTokens[0]) {
          return clickOption(i, `network title match`);
        }
      }
      // Same first token + shared secondary (company/headline) from API
      if (prefSecondary && nameTokens[0] === first) {
        const secWords = companyMatchWords(prefSecondary);
        if (secWords.some((w) => blob.includes(w))) {
          return clickOption(i, `network secondary match`);
        }
      }
    }
  }

  // Sole result after typing
  if (count === 1) {
    const { text, aria, blob } = await optionBlob(0);
    const looksEmpty = blob.length < 2 || /no result|nobody|try again/i.test(blob);
    if (!looksEmpty) {
      return clickOption(0, 'sole match');
    }
  }

  // Company from CRM/enrich when name is abbreviated / ambiguous
  if (companyWords.length && first) {
    const companyHits = [];
    for (let i = 0; i < count; i++) {
      const { blob } = await optionBlob(i);
      const nameTokens = optionNameTokens(blob);
      if (nameTokens[0] !== first) continue;
      const hits = companyWords.filter((w) => blob.includes(w)).length;
      if (hits > 0) companyHits.push({ i, hits });
    }
    companyHits.sort((a, b) => b.hits - a.hits);
    if (companyHits.length === 1 || (companyHits.length > 1 && companyHits[0].hits > companyHits[1].hits)) {
      return clickOption(companyHits[0].i, `company match (${companyWords.slice(0, 3).join(',')})`);
    }
  }

  const strongAbbrev = []; // last name starts with initial
  const weakAbbrev = []; // middle initial only
  for (let i = 0; i < count; i++) {
    const { blob } = await optionBlob(i);
    if (!blob) continue;
    const nameTokens = optionNameTokens(blob);
    if (!nameTokens.length) continue;
    const hasFirst = nameTokens[0] === first || nameTokens.includes(first);
    if (!hasFirst) continue;

    if (parts.length === 1) {
      return clickOption(i, 'match');
    }

    const nameLast = (nameTokens[nameTokens.length - 1] || '').replace(/[^a-z]/gi, '');

    if (!abbrevLast && (nameTokens.includes(last) || nameLast === last.replace(/[^a-z]/gi, ''))) {
      return clickOption(i, 'match');
    }

    if (abbrevLast && lastCore) {
      const hasMiddleInitial = nameTokens.slice(1, -1).some((t) => t.replace(/\./g, '') === lastCore);
      if (nameLast.startsWith(lastCore)) strongAbbrev.push(i);
      else if (hasMiddleInitial) weakAbbrev.push(i);
    }
  }
  if (strongAbbrev.length === 1) {
    return clickOption(strongAbbrev[0], 'abbrev-last match');
  }
  if (strongAbbrev.length === 0 && weakAbbrev.length === 1) {
    return clickOption(weakAbbrev[0], 'abbrev-middle match');
  }
  if (strongAbbrev.length > 1 || weakAbbrev.length > 1) {
    console.log(
      `Typeahead: ambiguous abbrev for "${displayName}" strong=${strongAbbrev.length} weak=${weakAbbrev.length} — need slug/network`
    );
  }

  if (parts.length >= 2 && !abbrevLast) {
    const second = parts[1].toLowerCase();
    for (let i = 0; i < count; i++) {
      const { blob } = await optionBlob(i);
      const nameTokens = optionNameTokens(blob);
      if (nameTokens.includes(first) && nameTokens.includes(second)) {
        return clickOption(i, 'partial match');
      }
    }
  }

  if (abbrevLast && first) {
    const firstHits = [];
    for (let i = 0; i < count; i++) {
      const { blob } = await optionBlob(i);
      const nameTokens = optionNameTokens(blob);
      if (nameTokens[0] === first) firstHits.push(i);
    }
    if (firstHits.length === 1) {
      return clickOption(firstHits[0], 'sole first-name');
    }
  }

  for (let i = 0; i < Math.min(count, 6); i++) {
    const { blob } = await optionBlob(i);
    console.log(`  opt[${i}] name="${optionNameTokens(blob).join(' ')}" blob="${blob.slice(0, 70)}"`);
  }
  console.log(`Typeahead: no confident match for "${displayName}" (${count} options)${slug ? ` slug=${slug}` : ''} — aborting send`);
  return false;
}

/** Resolve profile slug → messaging recipient URN via Voyager (no /in/ navigation). */
async function resolveRecipientUrnForSlug(page, { slug, query = '' } = {}) {
  const want = String(slug || '')
    .toLowerCase()
    .replace(/\/$/, '');
  if (!want) return null;

  const result = await page
    .evaluate(async ({ wantSlug, queryText }) => {
      const csrfMatch = document.cookie.match(/(?:^|;\s*)JSESSIONID=([^;]+)/);
      const csrf = csrfMatch
        ? decodeURIComponent(csrfMatch[1]).replace(/^"|"$/g, '')
        : '';
      if (!csrf) return { ok: false, reason: 'no_csrf' };

      const headers = {
        accept: 'application/vnd.linkedin.normalized+json+2.1',
        'csrf-token': csrf,
        'x-restli-protocol-version': '2.0.0',
        'x-li-lang': 'en_US',
      };

      async function getJson(url) {
        try {
          const r = await fetch(url, { headers, credentials: 'include' });
          const text = await r.text();
          let json = null;
          try {
            json = JSON.parse(text);
          } catch {
            return { status: r.status, raw: text.slice(0, 180) };
          }
          return { status: r.status, json };
        } catch (e) {
          return { status: 0, error: String(e && e.message ? e.message : e) };
        }
      }

      function walk(node, out) {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node)) {
          for (const x of node) walk(x, out);
          return;
        }
        const pid = node.publicIdentifier || node.vanityName || node.public_id;
        const urn =
          node.entityUrn ||
          node.objectUrn ||
          node.profileUrn ||
          (typeof node['*profile'] === 'string' ? node['*profile'] : '') ||
          '';
        if (
          pid &&
          String(pid).toLowerCase().replace(/\/$/, '') === wantSlug
        ) {
          const firstName = String(node.firstName || node.localizedFirstName || '').trim();
          const lastName = String(node.lastName || node.localizedLastName || '').trim();
          const title =
            (typeof node.title === 'object' && node.title?.text) ||
            node.title ||
            [firstName, lastName].filter(Boolean).join(' ') ||
            '';
          out.push({
            publicIdentifier: String(pid),
            urn: urn && /urn:li:(fsd_profile|member):/i.test(String(urn)) ? String(urn) : '',
            firstName,
            lastName,
            title: String(title || '').replace(/\s+/g, ' ').trim(),
          });
        }
        for (const v of Object.values(node)) walk(v, out);
      }

      const hits = [];
      const urls = [
        `/voyager/api/identity/dash/profiles?q=memberIdentity&memberIdentity=${encodeURIComponent(wantSlug)}&decorationId=com.linkedin.voyager.dash.deco.identity.profile.TopCardSupplementary-128`,
        `/voyager/api/identity/profiles/${encodeURIComponent(wantSlug)}`,
        `/voyager/api/identity/profiles/${encodeURIComponent(wantSlug)}/profileContactInfo`,
      ];
      if (queryText) {
        urls.push(
          `/voyager/api/voyagerMessagingTypeaheadHits?q=typeaheadHits&typeaheadKeyword=${encodeURIComponent(queryText)}&count=12`
        );
        urls.push(
          `/voyager/api/search/dash/clusters?q=all&query=(keywords:${encodeURIComponent(queryText)})&origin=GLOBAL_SEARCH_HEADER&start=0&count=10`
        );
      }

      const attempts = [];
      for (const url of urls) {
        const res = await getJson(url);
        attempts.push({ url: url.slice(0, 100), status: res.status });
        if (res.json) walk(res.json, hits);
        // Prefer a hit that has lastName or urn
        if (hits.some((h) => h.lastName || h.urn)) break;
      }
      return { ok: hits.length > 0, hits, attempts };
    }, { wantSlug: want, queryText: String(query || '').trim() })
    .catch((e) => ({ ok: false, reason: String(e.message || e) }));

  if (!result?.ok) {
    console.log(
      `Voyager identity miss for ${want}: ${result?.reason || 'no hit'} attempts=${JSON.stringify(result?.attempts || []).slice(0, 300)}`
    );
    return null;
  }
  const hit =
    result.hits.find((h) => h.lastName && h.lastName.length > 1) ||
    result.hits.find((h) => h.urn) ||
    result.hits[0];
  const fullName = [hit.firstName, hit.lastName].filter(Boolean).join(' ').trim() || hit.title || '';
  console.log(
    `Voyager identity: ${want} name="${fullName}" urn=${(hit.urn || '').slice(0, 60)}`
  );
  return {
    urn: hit.urn || '',
    firstName: hit.firstName || '',
    lastName: hit.lastName || '',
    fullName,
    title: hit.title || '',
  };
}

function isAbbreviatedPersonName(name) {
  const parts = String(name || '')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);
  if (parts.length < 2) return false;
  return /^[a-z]\.?$/i.test(parts[parts.length - 1]);
}

/** Open compose via Messaging (avoids /in/ public profile which often kills VPS sessions). */
async function openComposeByRecipientName(page, displayName, { profileUrl = '', company = '' } = {}) {
  const slug = profileSlugFromUrl(profileUrl);
  let workingName = String(displayName || '').trim();
  let recipientUrn = '';
  const urls = [
    'https://www.linkedin.com/messaging/compose/',
    'https://www.linkedin.com/messaging/',
  ];
  for (const url of urls) {
    console.log('Compose-by-name:', url);
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
    await humanRandomDelay(2500, 4000);
    if (await pageLooksLikeAuthWall(page)) {
      console.log('Auth wall on messaging — abort compose-by-name');
      const { markSessionDead } = await import('./sessionHealth.js');
      markSessionDead('auth_wall_on_messaging', { url: page.url() });
      return { ok: false, composeHref: null };
    }

    // Expand "Kevin M." → full name via Voyager (Apify sometimes truncates last names)
    if (slug && isAbbreviatedPersonName(workingName)) {
      const identity = await resolveRecipientUrnForSlug(page, {
        slug,
        query: typeaheadSearchQuery(workingName) || workingName,
      });
      if (identity?.fullName && !isAbbreviatedPersonName(identity.fullName)) {
        console.log(`Expanded abbreviated name: "${workingName}" → "${identity.fullName}"`);
        workingName = identity.fullName;
      } else if (identity?.lastName && identity.lastName.length > 1) {
        const expanded = `${identity.firstName || workingName.split(/\s+/)[0]} ${identity.lastName}`.trim();
        console.log(`Expanded abbreviated name: "${workingName}" → "${expanded}"`);
        workingName = expanded;
      }
      if (identity?.urn) recipientUrn = identity.urn;
    } else if (slug) {
      const identity = await resolveRecipientUrnForSlug(page, {
        slug,
        query: typeaheadSearchQuery(workingName) || workingName,
      });
      if (identity?.urn) recipientUrn = identity.urn;
    }

    const newBtns = [
      page.getByRole('button', { name: /new message|compose|start a (new )?conversation/i }).first(),
      page.locator('a[href*="messaging/compose"], button.msg-conversations-container__compose-btn').first(),
    ];
    for (const b of newBtns) {
      if (await b.isVisible().catch(() => false)) {
        await b.click({ force: true }).catch(() => {});
        await page.waitForTimeout(1500);
        break;
      }
    }

    const toField = page
      .locator(
        'input[placeholder*="name" i], input#message-to, .msg-connections-typeahead__search-field input, input[aria-label*="name" i]'
      )
      .first();
    if (!(await toField.isVisible().catch(() => false))) continue;

    const watcher = installTypeaheadSlugWatcher(page, slug);
    try {
      await toField.click({ timeout: 5000 }).catch(() => {});
      await toField.fill('');
      const shortName = typeaheadSearchQuery(workingName) || workingName;
      console.log(`Compose typeahead query: "${shortName}" (from "${workingName}")`);
      await toField.type(shortName, { delay: 70 + Math.floor(Math.random() * 40) });
      await page.waitForTimeout(2800);
      const net = watcher.best();
      if (net) {
        console.log(
          `Typeahead network hit: id=${net.publicIdentifier} title="${(net.title || '').slice(0, 60)}" secondary="${(net.secondary || '').slice(0, 60)}" urn=${(net.urn || '').slice(0, 80)}`
        );
        if (net.urn) recipientUrn = net.urn;
      } else if (slug) {
        console.log(`Typeahead network: no publicIdentifier=${slug} in responses yet`);
      }

      const pickOpts = {
        profileUrl,
        company,
        preferredTitle: net?.title || workingName,
        preferredSecondary: net?.secondary || '',
      };
      if (!(await pickTypeaheadRecipient(page, workingName, pickOpts))) {
        await page.keyboard.press('ArrowDown').catch(() => {});
        await page.waitForTimeout(400);
        await page.keyboard.press('Enter').catch(() => {});
        await page.waitForTimeout(1500);
        if (await composeAlreadyHasRecipient(page)) {
          console.log('Compose recipient set via keyboard fallback');
          return {
            ok: true,
            composeHref: page.url(),
            profileName: workingName,
            recipientUrn,
          };
        }
        const parts = nameMatchParts(workingName).filter((p) => p.length > 1);
        if (parts.length >= 2 && shortName !== `${parts[0]} ${parts[1]}`) {
          await toField.fill('');
          await toField.type(`${parts[0]} ${parts[1]}`, { delay: 70 });
          await page.waitForTimeout(2800);
          const net2 = watcher.best();
          if (
            await pickTypeaheadRecipient(page, workingName, {
              ...pickOpts,
              preferredTitle: net2?.title || pickOpts.preferredTitle,
              preferredSecondary: net2?.secondary || pickOpts.preferredSecondary,
            })
          ) {
            return {
              ok: true,
              composeHref: page.url(),
              profileName: workingName,
              recipientUrn: net2?.urn || recipientUrn,
            };
          }
        }
        // Last resort: Voyager API DM (often 403 when messaging is restricted)
        if (recipientUrn) {
          console.log('Typeahead miss — will try Voyager DM fallback with resolved URN');
          return {
            ok: true,
            composeHref: page.url(),
            profileName: workingName,
            recipientUrn,
            preferVoyagerDm: true,
          };
        }
        console.log(`Compose-by-name: typeahead miss for "${workingName}"`);
        return { ok: false, composeHref: null };
      }
      return {
        ok: true,
        composeHref: page.url(),
        profileName: workingName,
        recipientUrn,
      };
    } finally {
      watcher.dispose();
    }
  }
  return { ok: false, composeHref: null };
}

async function reinjectCookiesIfNeeded(browser, page) {
  const hasAt = (await browser.cookies()).some((c) => c.name === 'li_at' && c.value);
  if (hasAt) return true;
  console.log('li_at missing in live jar — reinjecting cookies.json before DM...');
  await loadCookies(browser);
  await page.goto('https://www.linkedin.com/feed/', { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
  await humanRandomDelay(3000, 5000);
  const ok =
    (await browser.cookies()).some((c) => c.name === 'li_at' && c.value) &&
    !(await pageLooksLikeAuthWall(page));
  console.log(`Cookie reinject ${ok ? 'OK' : 'FAILED'}`);
  return ok;
}

/** Last failure reason from sendMessageToLead (for manual-send diagnostics). */
let lastDmSendFailure = '';

/**
 * Open an existing /messaging/thread for this person (Conversation leads).
 * Avoids flaky /messaging/compose typeahead when a thread already exists.
 */
async function tryOpenExistingMessagingThread(page, displayName) {
  const want = String(displayName || '').trim();
  if (!want) return { ok: false, reason: 'empty_name' };
  const { namesMatch } = await import('./conversationAgent.js');
  const rows = await scrapeInboxConversations(page);
  if (await pageLooksLikeAuthWall(page)) {
    return { ok: false, reason: 'auth_wall_on_inbox' };
  }
  const hit = rows.find((r) => namesMatch(r.name, want));
  if (!hit?.href) {
    console.log(`No existing messaging thread for "${want}" in inbox (${rows.length} rows)`);
    return { ok: false, reason: 'thread_not_in_inbox' };
  }
  let href = String(hit.href || '').trim();
  href = href
    .replace('://www.linkedin.com/mwlite/messaging/', '://www.linkedin.com/messaging/')
    .replace('://linkedin.com/mwlite/messaging/', '://www.linkedin.com/messaging/');
  if (!/\/messaging\/thread\//i.test(href)) {
    return { ok: false, reason: 'inbox_row_not_thread' };
  }
  // Strip tracking junk; full page.goto(thread) on VPS often lands on login even when
  // the inbox list itself is fine — prefer clicking the already-rendered SPA row.
  let cleanHref = href.split('#')[0].split('?')[0];
  const threadMatch = cleanHref.match(/\/messaging\/thread\/[^/?#]+/i);
  const threadKey = threadMatch ? threadMatch[0] : '';
  console.log(`Opening existing thread for ${want}: ${cleanHref}`);
  let openedViaClick = false;
  if (threadKey) {
    const rowLink = page.locator(`a[href*="${threadKey}"]`).first();
    if ((await rowLink.count().catch(() => 0)) > 0 && (await rowLink.isVisible().catch(() => false))) {
      await rowLink.click({ timeout: 8000 }).catch(() => {});
      await humanRandomDelay(2000, 3500);
      openedViaClick = /\/messaging\/thread\//i.test(page.url());
      if (openedViaClick) console.log('Opened thread via inbox SPA click');
    }
  }
  if (!openedViaClick) {
    await page.goto(cleanHref, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch((e) => {
      console.log('Thread goto failed:', e.message);
    });
    await humanRandomDelay(2500, 4000);
  }
  if (await pageLooksLikeAuthWall(page)) {
    console.log(`Auth wall after thread open url=${page.url()}`);
    return { ok: false, reason: 'auth_wall_on_thread' };
  }
  const box = await findMessageBoxWithRetry(page, { attempts: 12, gapMs: 700 });
  if (!box) return { ok: false, reason: 'thread_open_no_composer' };
  return { ok: true, href: cleanHref || page.url(), profileName: hit.name || want };
}

// Sends a single LinkedIn DM to a lead. Returns true on success, false otherwise.
async function sendMessageToLead(page, browser, statePath, lead) {
    console.log(`Target: ${lead.name} (${lead.url})`);
    lastDmSendFailure = '';
    try {
        await reinjectCookiesIfNeeded(browser, page);

        const dmKind = lead.dmKind || lead.messageKind || 'ice_breaker';
        const preferThread =
          lead.preferExistingThread === true ||
          dmKind === 'reply' ||
          dmKind === 'manual' ||
          dmKind === 'closing_followup';

        let composeMeta = { ok: false, composeHref: null };
        if (preferThread) {
          // Back-to-back manuals to the same lead: stay on the open thread (re-opening
          // inbox/feed every ~30s was burning li_at / auth_wall every 2nd–3rd send).
          if (
            lead.reuseOpenThread === true &&
            /\/messaging\/thread\//i.test(page.url()) &&
            !(await pageLooksLikeAuthWall(page))
          ) {
            const stayBox = await findMessageBoxWithRetry(page, { attempts: 6, gapMs: 450 });
            if (stayBox) {
              console.log(`Reusing open messaging thread for ${lead.name}`);
              composeMeta = {
                ok: true,
                composeHref: page.url(),
                profileName: lead.name,
                recipientUrn: '',
                fromExistingThread: true,
              };
            }
          }
          if (!composeMeta.ok) {
            const existing = await tryOpenExistingMessagingThread(page, lead.name);
            if (existing.ok) {
              composeMeta = {
                ok: true,
                composeHref: existing.href || page.url(),
                profileName: existing.profileName || lead.name,
                recipientUrn: '',
                fromExistingThread: true,
              };
            } else if (existing.reason === 'auth_wall_on_inbox') {
              lastDmSendFailure = existing.reason;
              try {
                const { markSessionDead } = await import('./sessionHealth.js');
                markSessionDead(existing.reason, { url: page.url() });
              } catch {
                /* ignore */
              }
              console.log(`Existing-thread open blocked: ${existing.reason}`);
              return false;
            } else {
              console.log(`Existing-thread miss (${existing.reason}) — falling back to compose-by-name`);
            }
          }
        }

        // Prefer messaging compose by name — /in/ public profiles kill li_at on this VPS.
        if (!composeMeta.ok) {
          composeMeta = await openComposeByRecipientName(page, lead.name, {
            profileUrl: lead.url || '',
            company: lead.company || lead.headline || '',
          });
        }
        if (!composeMeta.ok) {
          if (process.env.ALLOW_PROFILE_DM_FALLBACK === '1') {
            console.log('Compose-by-name failed — falling back to profile Message CTA...');
          } else {
            console.log('Compose-by-name failed — skip profile fallback (set ALLOW_PROFILE_DM_FALLBACK=1 to enable).');
            lastDmSendFailure = 'compose_by_name_failed';
            return false;
          }
          const loadProfileAndCompose = async () => {
            console.log(`Navigating to profile: ${lead.url}`);
            await page.goto(lead.url, { waitUntil: 'load', timeout: 90000 });
            await humanRandomDelay(5000, 7000);
            await page.screenshot({ path: `debug_profile_${lead.name.replace(/\s+/g, '_')}.png` });
            fs.writeFileSync(`debug_profile_${lead.name.replace(/\s+/g, '_')}.html`, await page.content());

            // Never click app-promo "Continue"
            const dismiss = page.locator('[aria-label="Dismiss"], [aria-label="Close"], .promo__dismiss, button[data-action="dismiss"]').first();
            if (await dismiss.isVisible().catch(() => false)) {
              await dismiss.click({ force: true }).catch(() => {});
              await page.waitForTimeout(1500);
            }

            if (await pageLooksLikeAuthWall(page)) {
                if (!autoLoginAllowed()) {
                  console.log('Auth wall on profile — skipping password login (ALLOW_AUTO_LOGIN!=1).');
                  throw new Error('Auth wall on profile and auto-login disabled');
                }
                console.log('Auth wall detected on profile — re-logging...');
                await tryAutoLoginLinkedIn(page, browser, statePath);
                await page.goto(lead.url, { waitUntil: 'load', timeout: 90000 });
                await humanRandomDelay(4000, 6000);
                if (await pageLooksLikeAuthWall(page)) return false;
            }

            const profileName = await scrapeProfileDisplayName(page);
            if (profileName) console.log(`Profile display name: ${profileName}`);

            console.log('Searching for Message entry...');
            const opened = await openMessageComposerFromProfile(page, lead);
            if (!opened.ok) {
                console.log('Message entry not found. Skipping...');
                return false;
            }
            return { profileName, composeHref: opened.composeHref };
          };

          composeMeta = await loadProfileAndCompose();
          if (!composeMeta) {
            lastDmSendFailure = 'profile_message_cta_failed';
            return false;
          }
        }

        const displayName = composeMeta.profileName || lead.name;

        if (!composeMeta.fromExistingThread) {
          await humanRandomDelay(2000, 4000);
        }

        const dismissMsg = page.locator('[aria-label="Dismiss"], [aria-label="Close"], button[data-action="dismiss"]').first();
        if (await dismissMsg.isVisible().catch(() => false)) {
            await dismissMsg.click({ force: true }).catch(() => {});
            await page.waitForTimeout(1500);
        }

        const composeUrl = page.url();
        const recipientPreset =
          composeMeta.fromExistingThread ||
          (await composeAlreadyHasRecipient(page)) ||
          (!!(await findMessageBox(page)) &&
            (composeUrlHasRecipient(composeMeta.composeHref || '') || composeUrlHasRecipient(composeUrl)));

        const toField = page.locator('input[placeholder*="name"], input#message-to, .msg-connections-typeahead__search-field input').first();
        if (composeMeta.fromExistingThread) {
            console.log('Existing thread open — skipping To field');
        } else if (composeMeta.preferVoyagerDm && composeMeta.recipientUrn) {
            console.log('Prefer Voyager DM (UI composer unavailable for this recipient)');
        } else if (recipientPreset) {
            console.log('Recipient already set via compose URL/chip — skipping To field');
        } else if (await toField.isVisible().catch(() => false)) {
            console.log(`To: field detected. Filling recipient: ${displayName}`);
            await toField.click({ timeout: 5000 }).catch(() => {});
            await toField.fill('');
            await toField.fill(typeaheadSearchQuery(displayName) || displayName);
            await page.waitForTimeout(1500);
            if (!(await pickTypeaheadRecipient(page, displayName, {
              profileUrl: lead.url || '',
              company: lead.company || lead.headline || '',
            }))) {
              console.log(`Message NOT sent — could not confirm recipient for ${lead.name}`);
              lastDmSendFailure = 'recipient_typeahead_unconfirmed';
              return false;
            }
        }

        const bubbles = splitMessageForDm(sanitizeIceBreaker(String(lead.msg || '')), { kind: dmKind });
        if (!bubbles.length || !String(bubbles[0] || '').trim()) {
          lastDmSendFailure = 'empty_message_after_sanitize';
          console.log(`Message NOT sent — empty text for ${lead.name}`);
          return false;
        }
        if (bubbles.length > 1) {
          console.log(
            `DM bubbles: ${bubbles.length} kind=${dmKind} (${bubbles.map((b) => b.length).join('+')} chars, threshold=${process.env.DM_SPLIT_THRESHOLD || 220})`
          );
        }

        // Mobile compose?recipient= often errors — send by URN when UI box is missing
        if (composeMeta.preferVoyagerDm && composeMeta.recipientUrn) {
          for (let i = 0; i < bubbles.length; i++) {
            const r = await sendVoyagerDirectMessage(page, composeMeta.recipientUrn, bubbles[i]);
            if (!r?.ok) {
              console.log(`Message NOT sent — Voyager DM failed for ${lead.name} bubble ${i + 1}/${bubbles.length}`);
              await page.screenshot({ path: `debug_no_box_${lead.name.replace(/\s+/g, '_')}.png` }).catch(() => {});
              lastDmSendFailure = 'voyager_dm_failed';
              return false;
            }
            if (i < bubbles.length - 1) await humanRandomDelay(2500, 4500);
          }
          console.log(`Message Sent — ${lead.name}${bubbles.length > 1 ? ` (${bubbles.length} bubbles, Voyager)` : ' (Voyager)'}`);
          return true;
        }

        const box = await findMessageBoxWithRetry(page, { attempts: 18, gapMs: 900 });
        if (!box) {
            if (composeMeta.recipientUrn) {
              console.log('UI box missing — falling back to Voyager DM');
              for (let i = 0; i < bubbles.length; i++) {
                const r = await sendVoyagerDirectMessage(page, composeMeta.recipientUrn, bubbles[i]);
                if (!r?.ok) {
                  console.log(`FAILED: Box not found and Voyager DM failed for ${lead.name}`);
                  await page.screenshot({ path: `debug_no_box_${lead.name.replace(/\s+/g, '_')}.png` }).catch(() => {});
                  lastDmSendFailure = 'box_missing_voyager_failed';
                  return false;
                }
                if (i < bubbles.length - 1) await humanRandomDelay(2500, 4500);
              }
              console.log(`Message Sent — ${lead.name}${bubbles.length > 1 ? ` (${bubbles.length} bubbles, Voyager)` : ' (Voyager)'}`);
              return true;
            }
            console.log(`FAILED: Box not found for ${lead.name} (url=${page.url().slice(0, 140)})`);
            await page.screenshot({ path: `debug_no_box_${lead.name.replace(/\s+/g, '_')}.png` }).catch(() => {});
            lastDmSendFailure = 'message_box_not_found';
            return false;
        }

        const bubbleGapMs = Math.max(
          0,
          Number(process.env.DM_BUBBLE_GAP_MS || 60_000)
        );

        async function clickSendButton() {
            console.log('Activating and clicking .message-send button...');
            await page.evaluate(() => {
                const btn = document.querySelector('button.message-send, button.msg-form__send-button');
                const container = document.querySelector('.send-btn-container');
                if (container) container.classList.remove('hidden');
                if (btn) {
                    btn.disabled = false;
                    btn.removeAttribute('disabled');
                    btn.style.display = 'block';
                    btn.style.visibility = 'visible';
                }
            });
            const sendBtn = page.locator('button.message-send, button.msg-form__send-button, button[type="submit"]:has-text("Send"), button:has-text("Send")').last();
            await sendBtn.waitFor({ state: 'visible', timeout: 45000 }).catch(() => {});
            const btnBox = await sendBtn.boundingBox().catch(() => null);
            if (btnBox) {
                await page.mouse.click(btnBox.x + btnBox.width / 2, btnBox.y + btnBox.height / 2);
            } else {
                await sendBtn.click({ force: true }).catch(() => {});
                await page.keyboard.press('Enter').catch(() => {});
            }
        }

        async function clearAndType(activeBox, text) {
            await activeBox.click({ force: true }).catch(() => {});
            await activeBox.focus().catch(() => {});
            await page.keyboard.down(process.platform === 'darwin' ? 'Meta' : 'Control');
            await page.keyboard.press('A');
            await page.keyboard.up(process.platform === 'darwin' ? 'Meta' : 'Control');
            await page.keyboard.press('Backspace');
            await page.keyboard.type(text, { delay: 12 });
        }

        let activeBox = box;
        for (let i = 0; i < bubbles.length; i++) {
            if (i > 0) {
              // Composer often remounts after Send — wait for it to come back
              const stillOk = await activeBox.isVisible().catch(() => false);
              if (!stillOk) {
                activeBox = await findMessageBoxWithRetry(page);
              } else {
                // Brief settle even if same node still visible
                await page.waitForTimeout(400);
              }
            }
            if (!activeBox) {
              console.log(`FAILED: Box not found for bubble ${i + 1}/${bubbles.length} — ${lead.name}`);
              await page.screenshot({ path: `debug_no_box_bubble${i + 1}_${lead.name.replace(/\s+/g, '_')}.png` }).catch(() => {});
              lastDmSendFailure = `message_box_lost_bubble_${i + 1}`;
              return false;
            }
            if (i === 0) console.log('Typing message to trigger LinkedIn UI...');
            else console.log(`Typing bubble ${i + 1}/${bubbles.length}...`);
            await clearAndType(activeBox, bubbles[i]);
            await page.waitForTimeout(i < bubbles.length - 1 ? 400 : 1200);
            await clickSendButton();
            if (i < bubbles.length - 1) {
              console.log(
                `Waiting ${Math.round(bubbleGapMs / 1000)}s before bubble ${i + 2}/${bubbles.length}...`
              );
              await page.waitForTimeout(bubbleGapMs);
            }
        }

        await page.waitForTimeout(2500);
        await page.screenshot({ path: `AFTER_CLICK_${lead.name.replace(/\s+/g, '_')}.png` });
        if (await pageLooksLikeAuthWall(page)) {
          lastDmSendFailure = 'auth_wall_after_send';
          try {
            const { markSessionDead } = await import('./sessionHealth.js');
            markSessionDead('auth_wall_after_send', { url: page.url() });
          } catch {
            /* ignore */
          }
          console.log(`Message NOT confirmed — auth wall after send for ${lead.name}`);
          return false;
        }
        // Require visible outbound text. Soft-ok on cleared composer caused false "sent"
        // (TEST7/TEST9 on dashboard while LinkedIn never got them).
        const wantTexts = bubbles
          .map((b) => String(b || '').replace(/\s+/g, ' ').trim().toLowerCase())
          .filter(Boolean);
        const matchWant = (raw) => {
          const t = String(raw || '')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase();
          if (!t) return false;
          return wantTexts.every(
            (want) => t.includes(want) || (want.length > 8 && want.includes(t) && t.length >= 4)
          );
        };
        let confirmed = false;
        let confirmHow = '';
        for (let attempt = 0; attempt < 10 && !confirmed; attempt++) {
          if (attempt) await page.waitForTimeout(1200);
          await page
            .evaluate(() => {
              const list = document.querySelector(
                '.msg-s-message-list, .msg-s-message-list-content, .scaffold-finite-scroll__content, .conversation-view, .message-list'
              );
              if (list) list.scrollTop = list.scrollHeight;
              window.scrollTo(0, document.body.scrollHeight);
            })
            .catch(() => {});
          const thread = await scrapeThreadMessages(page, lead.name);
          const recent = thread.slice(-40);
          confirmed = wantTexts.every((want) =>
            recent.some((m) => {
              const t = String(m.text || '')
                .replace(/\s+/g, ' ')
                .trim()
                .toLowerCase();
              if (!t) return false;
              if (m.direction === 'inbound') return false;
              return t === want || t.includes(want) || (want.length > 8 && want.includes(t));
            })
          );
          if (confirmed) {
            confirmHow = 'bubble';
            break;
          }
          const hay = await page
            .evaluate(() => {
              const roots = Array.from(
                document.querySelectorAll(
                  '.msg-s-message-list, .msg-s-message-list-content, .scaffold-finite-scroll__content, .conversation-view, .message-list, .member-message, [class*="message-list"], main, [role="main"]'
                )
              );
              return roots.map((r) => r.innerText || r.textContent || '').join('\n');
            })
            .catch(() => '');
          if (matchWant(hay)) {
            confirmed = true;
            confirmHow = 'thread_text';
            break;
          }
        }
        if (!confirmed) {
          const leftover = await page
            .evaluate(() => {
              const box = document.querySelector(
                '.msg-form__contenteditable, .msg-form__msg-content-container [contenteditable="true"], div[role="textbox"], textarea, .message-body-input'
              );
              return (box?.innerText || box?.textContent || box?.value || '')
                .replace(/\s+/g, ' ')
                .trim();
            })
            .catch(() => '');
          const leftoverLow = leftover.toLowerCase();
          const draftRemains = wantTexts.some(
            (w) => leftoverLow && (leftoverLow === w || leftoverLow.includes(w))
          );
          lastDmSendFailure = draftRemains
            ? 'send_unconfirmed_draft_remains'
            : 'send_unconfirmed_no_bubble';
          console.log(
            `Message NOT confirmed in thread for ${lead.name} (${lastDmSendFailure})` +
              (leftover ? ` leftover="${leftover.slice(0, 80)}"` : '')
          );
          return false;
        }
        console.log(
          `Message Sent — ${lead.name}${bubbles.length > 1 ? ` (${bubbles.length} bubbles)` : ''}${
            composeMeta.fromExistingThread ? ' (existing thread)' : ''
          }${confirmHow ? ` via ${confirmHow}` : ''}`
        );
        return true;
    } catch (e) {
        console.error(`Err processing ${lead.name}: ${e.message}`);
        lastDmSendFailure = e.message || 'send_exception';
        return false;
    }
}

async function ensureLoggedInBrowser() {
  const sessionPath = sessionDataDir();
  const statePath = stateJsonFile();

  // Same fingerprint as sessionRepairWorker / Connect (agent|repair) — Linki lesson.
  const contextOptions = linkedInContextOptions({ mode: 'mobile', headless: true });
  if (fs.existsSync(statePath)) {
    contextOptions.storageState = statePath;
  }

  console.log('Launching browser with persistent context (shared LinkedIn fingerprint)...');
  const browser = await chromium.launchPersistentContext(sessionPath, contextOptions);
  await browser.addInitScript(linkedInCredentialsInitScript()).catch(() => {});

  // Inject cookies before any LinkedIn navigation (guest hit first can poison the jar).
  await loadCookies(browser);
  const page = browser.pages()[0] || (await browser.newPage());
  await page.route('**/*.{woff,woff2,ttf}', (route) => route.abort());

  console.log('Navigating to feed to check session...');
  await page.goto('https://www.linkedin.com/feed/', { waitUntil: 'load', timeout: 90000 }).catch((e) =>
    console.log('Feed goto failed:', e.message)
  );
  await humanRandomDelay(5000, 8000);

  // Dismiss app-promo / softups — never click "Continue" on "Use the LinkedIn app" (that leaves web session).
  const dismissors = [
    page.locator('[aria-label="Dismiss"], [aria-label="Close"], button.artdeco-modal__dismiss').first(),
    page.locator('.promo__dismiss, button[data-action="dismiss"]').first(),
    page.locator('button:has-text("Not now"), button:has-text("No thanks"), button:has-text("Dismiss")').first(),
  ];
  for (const loc of dismissors) {
    if (await loc.isVisible().catch(() => false)) {
      console.log('Dismissing mobile promo/interstitial...');
      await loc.click({ force: true }).catch(() => {});
      await page.waitForTimeout(1500);
      break;
    }
  }

  const { markSessionOk, markSessionDead } = await import('./sessionHealth.js');

  if ((await pageLooksLikeAuthWall(page)) && process.env.LINKEDIN_EMAIL) {
    if (!autoLoginAllowed()) {
      console.log('Auth wall on feed — NOT signing in (ALLOW_AUTO_LOGIN!=1). Using cookies/session only.');
      markSessionDead('auth_wall_on_feed');
    } else {
      console.log('Auth wall on feed — signing in (ALLOW_AUTO_LOGIN=1)...');
      try {
        await tryAutoLoginLinkedIn(page, browser, statePath);
      } catch (e) {
        console.error('Feed sign-in:', e.message);
      }
    }
  }

  const feedElement = page
    .locator('.feed-shared-update-v2, [data-test-global-nav-link="home"], button:has-text("Start a post"), a[href*="/messaging/"]')
    .first();
  const loginBtn = page.locator('form[action*="login-submit"], a[href*="login"], button:has-text("Sign in")').first();
  const isFeedVisible = await feedElement.isVisible().catch(() => false);
  const url = page.url();
  const isAtFeed = url.includes('/feed/');
  const looksLikeLoggedIn = url.includes('/mwlite') || url.includes('/messaging');
  const onCheckpoint = url.includes('checkpoint');
  const isLoginPage =
    ((await loginBtn.isVisible().catch(() => false)) && !isFeedVisible) ||
    (/login|oauth/.test(url) && !isAtFeed && !isFeedVisible);

  if (onCheckpoint && !isAtFeed) {
    console.log('LinkedIn checkpoint/security page — approve in the mobile LinkedIn app if you see a prompt. Waiting 60s...');
    await page.waitForTimeout(60000);
  }

  if (isLoginPage && !looksLikeLoggedIn && !isAtFeed) {
    if (!autoLoginAllowed()) {
      console.log('Login required — skipping password auto-login (ALLOW_AUTO_LOGIN!=1).');
      markSessionDead('login_required');
    } else {
      console.log('Login required. Attempting auto-login...');
      try {
        await tryAutoLoginLinkedIn(page, browser, statePath);
      } catch (loginErr) {
        console.error('Auto-login failed (continuing to DM attempts):', loginErr.message);
      }
    }
  }

  // If we are logged in, refresh cookies.json so VPS session stays current without password re-auth.
  const stillAuth = await pageLooksLikeAuthWall(page);
  const liveHasLiAt = (await browser.cookies()).some((c) => c.name === 'li_at' && c.value);
  const onFeedUrl = isAtFeed && !/\/uas\/login|\/login\b|authwall/i.test(url);
  // Mobile feed often hides "Start a post" behind app promo — li_at + /feed/ + no auth wall is enough.
  const positiveLogin = !stillAuth && liveHasLiAt && (isFeedVisible || looksLikeLoggedIn || onFeedUrl);
  if (positiveLogin) {
    await persistSessionCookies(browser);
    markSessionOk({ url, source: 'ensureLoggedInBrowser', feedVisible: isFeedVisible });
    if (!isFeedVisible) console.log('Session OK via li_at+/feed/ (feed chrome not visible yet).');
  } else if (stillAuth || isLoginPage || !liveHasLiAt) {
    const reason = stillAuth ? 'auth_wall' : !liveHasLiAt ? 'missing_li_at' : 'login_page';
    markSessionDead(reason, { url });
    console.log(`Session NOT confirmed logged-in (${reason}). url=${url} feedVisible=${isFeedVisible} li_at=${liveHasLiAt}`);
    const hardDead = stillAuth || !liveHasLiAt || /\/uas\/login|\/login|authwall|checkpoint/i.test(url);
    if (process.env.REQUIRE_SESSION === '1' && hardDead) {
      throw new Error('LinkedIn session dead — push fresh cookies (session_status.json)');
    }
  } else {
    console.log(`Session weak/unconfirmed on ${url} (feedVisible=${isFeedVisible}) — keeping cookies.json as-is`);
    markSessionDead('unconfirmed_feed', { url });
  }

  return { browser, page, statePath };
}

async function closeBrowser(browser) {
  if (!browser) return;
  try {
    const { readSessionStatus } = await import('./sessionHealth.js');
    const st = readSessionStatus();
    // Never overwrite good cookies with a logged-out browser context
    if (st?.ok !== false) {
      await persistSessionCookies(browser).catch(() => {});
      await browser.storageState({ path: stateJsonFile() }).catch(() => {});
    } else {
      console.log('Skipping cookie/state persist — session marked dead (keep last good cookies.json).');
    }
  } catch (_) {
    await persistSessionCookies(browser).catch(() => {});
    await browser.storageState({ path: stateJsonFile() }).catch(() => {});
  }
  await browser.close().catch((e) => console.error('Browser close:', e.message));
}

/**
 * Stage A — Acquisition: per-lead pipeline
 *   (backlog messageable Lead😴 drain) then for each new connection up to sync cap:
 *   CRM create → enrich → send ice → Conversation 💬 → advance cursor
 * Stops early if LinkedIn session dies so partial progress is kept.
 */
async function runStageA() {
  reloadEnv();
  if (process.env.OUTREACH_PAUSED === '1' || process.env.SKIP_STAGE_A === '1') {
    console.log('Stage A skipped (OUTREACH_PAUSED / SKIP_STAGE_A).');
    return;
  }
  const xChannelOn = process.env.CHANNEL_X_ENABLED === '1';
  const igChannelOn = process.env.CHANNEL_INSTAGRAM_ENABLED === '1';
  if (process.env.CHANNEL_LINKEDIN_ENABLED === '0') {
    console.log('Stage A LinkedIn skipped (CHANNEL_LINKEDIN_ENABLED=0).');
    if (xChannelOn) await runXLeadSearchFromStageA();
    if (igChannelOn) await runIgOutboundFromStageA();
    return;
  }
  console.log('=== STAGE A: Acquisition only (find → Lead😴; enrich/ice moved to Stage B) ===');
  const syncCap = Number(process.env.SYNC_MAX_NEW || process.env.SYNC_FIRST_RUN_LIMIT || 20);
  const cycleCap = syncCap;
  console.log(`H.A.L.O. env: SYNC_MAX_NEW=${syncCap} cycleCap=${cycleCap}`);

  let browser;
  let imported = 0;
  let syncPipelineAttempted = false;
  const enrichOnlyMode = process.env.ENRICH_ONLY === '1';

  try {
    if (enrichOnlyMode) {
      console.log(
        'ENRICH_ONLY=1 — enrich/ice now run in Stage B. Use Stage B one-shot / normal Stage B tick instead.'
      );
      return;
    }

    // Legacy bulk sync only (no enrich/send)
    if (process.env.SYNC_CONNECTIONS_ONLY === '1') {
      const ctx = await ensureLoggedInBrowser();
      browser = ctx.browser;
      const { syncNewConnections } = await import('./connectionsSync.js');
      await syncNewConnections(ctx.page, { dryRun: process.env.SYNC_DRY_RUN === '1' });
      console.log('SYNC_CONNECTIONS_ONLY=1 — done.');
      return;
    }

    const { readSessionStatus } = await import('./sessionHealth.js');
    const sessionAlive = () => {
      const s = readSessionStatus();
      return !(s && s.ok === false);
    };
    if (!sessionAlive()) {
      console.log(
        `Stage A aborted — LinkedIn session inactive (${readSessionStatus()?.reason || 'unknown'}). Paste fresh li_at in H.A.L.O. LinkedIn section.`
      );
      return;
    }

    const ctx = await ensureLoggedInBrowser();
    browser = ctx.browser;
    let page = ctx.page;
    if (!sessionAlive()) {
      console.log(
        `Stage A aborted — LinkedIn session inactive (${readSessionStatus()?.reason || 'unknown'}). Paste fresh li_at in H.A.L.O. LinkedIn section.`
      );
      return;
    }

    const {
      scrapeNewConnectionUrls,
      createNotionLead,
      advanceCursorForImport,
      loadSyncState,
      saveSyncState,
      maxNewPerRun,
      profileSlugFromUrl,
    } = await import('./connectionsSync.js');

    const targetUrl = (process.env.TARGET_LINKEDIN_URL || '').trim().toLowerCase();
    const targetSlug = targetUrl
      ? targetUrl.replace(/\/+$/, '').split('/in/').pop()?.split(/[/?#]/)[0] || ''
      : '';
    if (targetSlug) console.log(`TARGET_LINKEDIN_URL filter: ${targetSlug}`);

    const prospectingEnabled = process.env.STAGE_A_OUTBOUND_CONNECT === '1';
    const legacySyncEnabled = process.env.STAGE_A_LEGACY_SYNC !== '0';
    const connectMaxThisRun = Math.max(0, Number(process.env.CONNECT_MAX_PER_RUN || 15));

    // --- 1) Portrait prospecting: send N connection invites → Lead😴 only ---
    if (prospectingEnabled) {
      if (connectMaxThisRun < 1) {
        console.log('Skip connect phase — CONNECT_MAX_PER_RUN=0.');
      } else if (!sessionAlive()) {
        console.log('Skip connect phase — session inactive.');
      } else {
        try {
          const { runStageAConnectPhase } = await import('./stageAConnect.js');
          const cr = await runStageAConnectPhase(page);
          console.log(
            `[Connect phase] sent=${cr.sent ?? 0} skipped=${cr.skipped ?? 0} dryRun=${cr.dryRun ? 1 : 0}`
          );
        } catch (e) {
          console.error('Connect phase error:', e.message);
        }
        if (!sessionAlive()) {
          console.log('Session dead after connect phase — stopping Stage A.');
        }
      }
    }

    // --- 2) Legacy My Network → Lead😴 only (enrich/ice = Stage B) ---
    if (process.env.SKIP_SYNC === '1') {
      console.log('Stage A sync skipped (SKIP_SYNC=1).');
    } else if (prospectingEnabled) {
      console.log('Legacy My Network sync skipped — portrait prospecting is enabled.');
    } else if (!legacySyncEnabled) {
      console.log('Legacy My Network → Lead sync skipped (STAGE_A_LEGACY_SYNC=0).');
    } else if (!sessionAlive()) {
      console.log('Skip new-connection pipeline — session inactive.');
    } else {
      syncPipelineAttempted = true;
      const remaining = cycleCap;
      const state = loadSyncState();
      const cursorSlug = state.lastSyncedProfileSlug;
      console.log(
        `--- Stage A import only → Lead😴 (up to ${remaining}, softCursor=${cursorSlug}) ---`
      );

      let knownSlugs = new Set();
      try {
        const { fetchKnownProfileSlugs } = await import('./connectionsSync.js');
        knownSlugs = await fetchKnownProfileSlugs();
      } catch (e) {
        console.error('fetchKnownProfileSlugs:', e.message);
      }

      const scraped = await scrapeNewConnectionUrls(page, {
        cursorSlug,
        recentSlugs: state.recentSlugs,
        excludeSlugs: state.excludeSlugs,
        knownSlugs,
        maxNew: Math.min(remaining, maxNewPerRun()),
      });

      if (scraped.sessionDead || !sessionAlive()) {
        console.log('Session dead during connections scrape — stopping Stage A.');
      } else if (!scraped.urls.length) {
        console.log(
          `No CRM-unknown connections to import (intake=${scraped.intakeMode}, scanned=${scraped.scannedCount}, softCursorMissing=${scraped.cursorMissing}).`
        );
        saveSyncState({ ...state, lastRunAt: new Date().toISOString() });
      } else {
        console.log(
          `Intake ${scraped.intakeMode}: unknownVisible=${scraped.unknownCount || scraped.allAboveCount}; import this run: ${scraped.urls.length}`
        );
        for (const url of scraped.urls) {
          if (imported >= remaining) break;
          try {
            if (process.env.SYNC_DRY_RUN === '1') {
              console.log(`[dry-run] Would create Lead😴: ${url}`);
              continue;
            }
            const pageResult = await createNotionLead({ url });
            console.log(`CRM Lead😴 created: ${pageResult.url} (${pageResult.id})`);
            imported++;
            advanceCursorForImport(pageResult);
            try {
              const { archiveLeadSleepDuplicates } = await import('./connectLeads.js');
              await archiveLeadSleepDuplicates([pageResult.url]);
            } catch (e) {
              console.error('Lead😴 dedupe error:', e.message);
            }
          } catch (e) {
            console.error(`CRM create failed for ${url}:`, e.message);
          }
        }
        try {
          const { notify } = await import('./notify.js');
          if (imported > 0) {
            await notify({
              key: `sync_imported_${new Date().toISOString().slice(0, 13)}`,
              type: 'leads',
              severity: 'info',
              title: 'New leads imported to CRM',
              message: `Stage A imported ${imported} connection(s) as Lead😴 — Stage B will enrich + ice.`,
            });
          }
        } catch (e) {
          console.error('sync notify:', e.message);
        }
      }
    }

    console.log(`[Stage A SUMMARY] imported/connected → Lead😴: ${imported}, cycleCap: ${cycleCap}`);

    if (!sessionAlive() || (syncPipelineAttempted && imported === 0 && !prospectingEnabled)) {
      console.log(
        'Stage A incomplete — not advancing Stage A interval (session or sync found 0 CRM-unknown).'
      );
    } else {
      const { markStageARan } = await import('./stageAState.js');
      markStageARan();
    }
  } finally {
    await closeBrowser(browser);
  }
  if (process.env.CHANNEL_X_ENABLED === '1') await runXLeadSearchFromStageA();
  if (process.env.CHANNEL_INSTAGRAM_ENABLED === '1') await runIgOutboundFromStageA();
}

/** X Stage A: People search → Lead😴 only (enrich/ice = Stage B). */
async function runXLeadSearchFromStageA() {
  try {
    const { runXLeadSearchPhase } = await import('./xLeadSearch.js');
    await runXLeadSearchPhase();
  } catch (e) {
    console.error('X lead search:', e?.message || e);
  }
}

/** X Stage B: enrich ready Lead😴 → ice DM → Conversation. */
async function runXOutboundFromStageB() {
  try {
    const { enrichReadyXLeads } = await import('./xEnrich.js');
    await enrichReadyXLeads();
  } catch (e) {
    console.error('X enrich:', e?.message || e);
  }
  try {
    const { runXOutboundPhase } = await import('./xOutbound.js');
    await runXOutboundPhase();
  } catch (e) {
    console.error('X outbound:', e?.message || e);
  }
}

/** Instagram Stage A: find handles → Lead😴 stubs only. */
async function runIgOutboundFromStageA() {
  try {
    const { runIgFindPhase } = await import('./igOutbound.js');
    await runIgFindPhase();
  } catch (e) {
    console.error('Instagram find:', e?.message || e);
  }
}

/** Instagram Stage B: expire/accept + enrich/ice for queued Lead😴. */
async function runIgOutboundFromStageB() {
  try {
    const { runIgProcessPhase } = await import('./igOutbound.js');
    await runIgProcessPhase();
  } catch (e) {
    console.error('Instagram process:', e?.message || e);
  }
}

/**
 * Stage B — Conversation: Notion preflight → open LinkedIn only if work exists.
 * Tick cadence = dashboard STAGE_B_INTERVAL_MS (Notion-only when browser not due).
 * Chromium gap = STAGE_B_INTERVAL_MS (optional STAGE_B_BROWSER_MIN_MS floor if set >0).
 * so shorter dashboard intervals open the browser more often — use with care.
 * 15m/30m/1h settings never open the browser more often than the safety floor.
 */
async function runStageB() {
  reloadEnv();
  // Activate/Pause sets OUTREACH_PAUSED + SKIP_STAGE_B together. Chat CRM must still
  // scrape LinkedIn inbox while paused (no auto-reply / silence / ice). Explicit Stage B
  // off while outreach is running (OUTREACH_PAUSED=0, SKIP_STAGE_B=1) still fully skips.
  const inboxSyncOnly =
    process.env.STAGE_B_INBOX_SYNC_ONLY === '1' || process.env.OUTREACH_PAUSED === '1';
  if (
    !inboxSyncOnly &&
    (process.env.SKIP_STAGE_B === '1' || process.env.SKIP_CONVERSATION === '1')
  ) {
    console.log('Stage B skipped (SKIP_STAGE_B / SKIP_CONVERSATION).');
    return;
  }
  if (inboxSyncOnly) {
    console.log('Stage B inbox-sync only (outreach paused / STAGE_B_INBOX_SYNC_ONLY) — no auto-replies.');
  }

  const linkedinOn = process.env.CHANNEL_LINKEDIN_ENABLED !== '0';
  const xOn = !inboxSyncOnly && process.env.CHANNEL_X_ENABLED === '1';
  const igOn = !inboxSyncOnly && process.env.CHANNEL_INSTAGRAM_ENABLED === '1';

  // Non-LinkedIn channels: enrich/ice without LinkedIn Chromium.
  if (xOn) await runXOutboundFromStageB();
  if (igOn) await runIgOutboundFromStageB();
  if (!inboxSyncOnly && process.env.CHANNEL_EMAIL_ENABLED === '1') {
    try {
      const { runEmailLeadIcePhase } = await import('./emailOutbound.js');
      const er = await runEmailLeadIcePhase({});
      if (er.sent || er.errors) {
        console.log(`[email-ice] sent=${er.sent} errors=${er.errors} skipped=${er.skipped}`);
      }
    } catch (e) {
      console.warn('[email-ice]', e.message || e);
    }
  }

  if (!linkedinOn) {
    console.log('Stage B LinkedIn skipped (CHANNEL_LINKEDIN_ENABLED=0).');
    return;
  }

  const { readSessionStatus } = await import('./sessionHealth.js');
  if (readSessionStatus()?.ok === false) {
    console.log(
      `Stage B aborted — LinkedIn session inactive (${readSessionStatus()?.reason || 'unknown'}). Paste fresh li_at in H.A.L.O. LinkedIn section.`
    );
    return;
  }

  const targetUrl = (process.env.TARGET_LINKEDIN_URL || '').trim().toLowerCase();
  const targetSlug = targetUrl
    ? targetUrl.replace(/\/+$/, '').split('/in/').pop()?.split(/[/?#]/)[0] || ''
    : '';
  const matchesTarget = (l) => {
    if (!targetSlug) return true;
    const slug = (l.url || '').replace(/\/+$/, '').split('/in/').pop()?.split(/[/?#]/)[0] || '';
    return slug.toLowerCase() === targetSlug;
  };
  if (targetSlug) console.log(`TARGET_LINKEDIN_URL filter: ${targetSlug}`);

  const { linkedInLeadIceWorkPending } = await import('./stageBLeadPipeline.js');
  const leadIceDue = inboxSyncOnly ? false : await linkedInLeadIceWorkPending(matchesTarget);

  // --- Notion-only preflight (no browser) ---
  // Inbox/silence are LinkedIn-only — X/IG Conversation rows must not open /messaging.
  let pending = (await getLeads('Conversation 💬'))
    .filter(matchesTarget)
    .filter((l) => channelFromUrl(l.url) === 'linkedin');
  console.log(`Conversation 💬 (LinkedIn): ${pending.length}; Lead ice due: ${leadIceDue}`);
  if (pending.length === 0 && targetSlug && !leadIceDue && !inboxSyncOnly) {
    console.log('No Conversation 💬 / Lead ice for TARGET — Stage B LinkedIn done.');
    return;
  }

  const silenceDays = Number(process.env.SILENCE_BUSINESS_DAYS || 2);
  const skipWeekends = process.env.SILENCE_SKIP_WEEKENDS !== '0';
  const silenceMax = Math.max(1, Number(process.env.STAGE_B_SILENCE_MAX || 2));
  const now = new Date();
  const weekendBlock = skipWeekends && !isWeekday(now);
  const silenceDue =
    inboxSyncOnly || weekendBlock
      ? []
      : pending.filter(
          (l) => l.processingAt && businessDaysBetween(l.processingAt, now) >= silenceDays
        );
  if (weekendBlock) {
    console.log('Weekend — silence closings deferred until Monday.');
  } else {
    console.log(`Silence due (Notion preflight): ${silenceDue.length} (≥${silenceDays} business days)`);
  }

  const {
    isInboxScanDue,
    canOpenBrowser,
    effectiveBrowserGapMs,
    markInboxScanned,
    markStageBBrowserRan,
    loadStageBState,
  } = await import('./stageBState.js');
  const browserGapMs = effectiveBrowserGapMs();
  const tickMs = Number(process.env.STAGE_B_INTERVAL_MS || 600000);
  const inboxDue = !targetSlug && isInboxScanDue();
  // Lead ice / silence must not wait on sponsored-inbox backoff
  const browserOk = canOpenBrowser() || silenceDue.length > 0 || leadIceDue;
  console.log(
    `Stage B cadence: tick=${tickMs}ms, ChromiumGap=${browserGapMs}ms (follows Stage B interval), inbox=${inboxDue ? 'DUE' : 'not due'}, leadIce=${leadIceDue ? 'DUE' : 'no'}, browserOk=${browserOk}`
  );

  if (!inboxDue && silenceDue.length === 0 && !leadIceDue) {
    console.log(
      'Stage B idle — no Lead ice, unread-scan, or silence. Skipping Chromium (protects li_at).'
    );
    return;
  }

  if (!browserOk) {
    const st = loadStageBState();
    console.log(
      `Stage B work pending (inbox=${inboxDue}, silence=${silenceDue.length}, leadIce=${leadIceDue}) but Chromium cooldown until ~${browserGapMs}ms after ${st.lastBrowserAt}. Notion tick only.`
    );
    return;
  }

  console.log(
    `=== STAGE B: open browser (leadIce=${leadIceDue}, inboxScan=${inboxDue}, silenceDue=${silenceDue.length}, silenceCap=${silenceMax}) ===`
  );
  let browser;
  let page;
  let statePath;
  try {
    const ctx = await ensureLoggedInBrowser();
    browser = ctx.browser;
    page = ctx.page;
    statePath = ctx.statePath;

    {
      const session = readSessionStatus();
      if (session && session.ok === false) {
        console.log(
          `Stage B aborted — LinkedIn session inactive (${session.reason || 'unknown'}). Paste fresh li_at in H.A.L.O. LinkedIn section.`
        );
        return;
      }
    }
    markStageBBrowserRan();

    async function pauseBrowserForEnrich() {
      try {
        if (browser) await persistSessionCookies(browser);
      } catch {
        /* ignore */
      }
      await closeBrowser(browser);
      browser = null;
      page = null;
      try {
        const sessionPath = sessionDataDir();
        fs.rmSync(sessionPath, { recursive: true, force: true });
        fs.mkdirSync(sessionPath, { recursive: true });
      } catch {
        /* ignore */
      }
      console.log('Browser closed for enrich (cookies.json preserved, profile wiped).');
    }

    async function resumeBrowserForSend() {
      const ctx2 = await ensureLoggedInBrowser();
      browser = ctx2.browser;
      page = ctx2.page;
      statePath = ctx2.statePath;
      if (readSessionStatus()?.ok === false) {
        throw new Error('Session dead after reopen for DM — need fresh cookies');
      }
      console.log('Browser reopened for DM send.');
      return ctx2;
    }

    if (leadIceDue && !inboxSyncOnly) {
      const { runLinkedInLeadIcePipeline } = await import('./stageBLeadPipeline.js');
      await runLinkedInLeadIcePipeline({
        pauseBrowserForEnrich,
        resumeBrowserForSend,
        sendMessageToLead,
        sessionAlive: () => !(readSessionStatus()?.ok === false),
        matchesTarget,
        pageLooksLikeAuthWall,
        getBrowser: () => browser,
        setBrowser: (b) => {
          browser = b;
        },
        getPage: () => page,
        setPage: (p) => {
          page = p;
        },
        getStatePath: () => statePath,
        setStatePath: (s) => {
          statePath = s;
        },
      });
      // Refresh Conversation list after ice promotions
      pending = (await getLeads('Conversation 💬'))
        .filter(matchesTarget)
        .filter((l) => channelFromUrl(l.url) === 'linkedin');
      if (!(browser && page)) {
        try {
          await resumeBrowserForSend();
        } catch (e) {
          console.error('Stage B reopen after ice:', e.message);
          return;
        }
      }
    }

    if (!inboxDue && silenceDue.length === 0) {
      console.log('Stage B Lead ice done — no inbox/silence this tick. Closing browser.');
      await persistSessionCookies(page.context()).catch(() => {});
      return;
    }

    const {
      threadHasInbound,
      decideReplyForLead,
      craftClosingFollowup,
      noteAfterSend,
      formatThreadForPrompt,
      namesMatch,
    } = await import('./conversationAgent.js');
    const { appendPageNote } = await import('./notionNotes.js');
    const { notify } = await import('./notify.js');

    let inboxHandled = 0;
    let silenceSent = 0;
    let revivedCount = 0;
    let unknownNotified = 0;
    const inboundIds = new Set();
    const revivedIds = new Set();

    const scanAllP2 = process.env.STAGE_B_SCAN_ALL_P2 === '1';
    let dumpedThreadDom = false;
    let stageBAbort = false;
    let inboxScanned = false;
    /** @type {Map<string, string>} leadId -> desktop messaging thread href */
    const unreadP2ThreadById = new Map();
    /** @type {Map<string, string>} lower name -> href */
    const unreadP2ThreadByName = new Map();
    /** Already-read Conversation 💬 threads (last-sender check, no notify). */
    const readP2ThreadById = new Map();
    const readP2ThreadByName = new Map();

    function toDesktopMessagingHref(href) {
      const h = String(href || '').trim();
      if (!h) return '';
      return h
        .replace('://www.linkedin.com/mwlite/messaging/', '://www.linkedin.com/messaging/')
        .replace('://linkedin.com/mwlite/messaging/', '://www.linkedin.com/messaging/');
    }

    async function openThreadForLead(lead, threadHref = '') {
      if (stageBAbort) return null;

      const desktopHref = toDesktopMessagingHref(threadHref);
      if (/\/messaging\/thread\//i.test(desktopHref)) {
        console.log(`Opening desktop thread: ${desktopHref}`);
        await page.goto(desktopHref, { waitUntil: 'load', timeout: 90000 }).catch(() => {});
        await humanRandomDelay(3000, 5000);
        if (await pageLooksLikeAuthWall(page)) {
          console.log('Auth wall on messaging thread — aborting Stage B to protect li_at');
          const { markSessionDead } = await import('./sessionHealth.js');
          markSessionDead('auth_wall_on_messaging_thread', { url: page.url() });
          stageBAbort = true;
          return null;
        }
        return await scrapeThreadMessages(page, lead.name);
      }

      console.log(`Thread via compose-by-name (no /in/ profile): ${lead.name}`);
      const opened = await openComposeByRecipientName(page, lead.name, {
        profileUrl: lead.url || '',
        company: lead.company || lead.headline || '',
      });
      if (await pageLooksLikeAuthWall(page)) {
        console.log('Auth wall on compose-by-name — aborting Stage B to protect li_at');
        stageBAbort = true;
        return null;
      }
      if (!opened.ok) return null;
      await humanRandomDelay(3000, 5000);
      return await scrapeThreadMessages(page, lead.name);
    }

    if (inboxDue) {
      console.log('--- Stage B inbox scan (Lost revive by name) ---');
      try {
        const inboxRows = await scrapeInboxConversations(page);
        inboxScanned = true;
        if (await pageLooksLikeAuthWall(page)) {
          const { markSessionDead } = await import('./sessionHealth.js');
          markSessionDead('auth_wall_on_inbox', { url: page.url() });
          stageBAbort = true;
        }
        const inboundRows = inboxRows.filter(
          (r) => r.name && inboxRowLooksInbound(r) && !isSponsoredInboxRow(r)
        );
        const conversationRows = inboxRows.filter((r) => r.name && !r.unread && !isSponsoredInboxRow(r));
        const outboundUnreadSkipped = inboxRows.filter(
          (r) => r.name && r.unread && !isSponsoredInboxRow(r) && !inboxRowLooksInbound(r)
        ).length;
        const sponsoredUnread = inboxRows.filter(
          (r) => r.name && r.unread && isSponsoredInboxRow(r)
        ).length;
        const sponsoredOnly = inboundRows.length === 0 && sponsoredUnread > 0;
        markInboxScanned();
        if (sponsoredUnread > 0) {
          console.log(`Inbox sponsored/ad unread ignored: ${sponsoredUnread} (not CRM leads).`);
        }
        if (outboundUnreadSkipped > 0) {
          console.log(
            `Inbox own-outbound unread ignored: ${outboundUnreadSkipped} (You:/self preview — no notify).`
          );
        }
        if (sponsoredOnly && silenceDue.length === 0) {
          console.log(
            'Inbox check complete — sponsored-only noise, no silence work. Closing browser; next inbox tick on normal Stage B interval.'
          );
          await persistSessionCookies(page.context()).catch(() => {});
          return;
        }
        console.log(
          `Inbox unread to notify/resolve: ${inboundRows.length}/${inboxRows.length}` +
            (sponsoredUnread ? ` (${sponsoredUnread} sponsored filtered)` : '')
        );

        await persistSessionCookies(page.context()).catch(() => {});

        for (const row of inboundRows) {
          if (stageBAbort) break;
          try {
            console.log(
              `Inbox unread: ${row.name}${row.preview ? ` | ${row.preview.slice(0, 60)}…` : ''}`
            );
            const crm = await findCrmBySenderName(row.name);
            const status = crm?.status || '';
            const inCrm = Boolean(crm);
            const isP2 = status === 'Conversation 💬' || (crm && pending.some((l) => l.id === crm.id));
            const isLost = status === 'Lost❌';

            await notify({
              type: inCrm ? 'inbox_inbound' : 'inbox_unknown',
              severity: inCrm ? 'info' : 'warn',
              key: inboxNotifyKey(row),
              once: true,
              title: `LinkedIn unread — ${row.name}`,
              message: [
                `Unread message from "${row.name}".`,
                inCrm ? `CRM: ${status || 'unknown status'}.` : 'Not in CRM — no auto-reply.',
                isP2 ? 'Stage B may reply if this lead is in Conversation 💬.' : '',
                isLost
                  ? process.env.LOST_REVIVE_ENABLED !== '0'
                    ? 'Lost lead — reviving to Conversation 💬 (reply next cycle).'
                    : 'Lost lead — revive disabled; staying Lost❌.'
                  : '',
                row.preview ? `Preview: ${row.preview}` : '',
                row.href ? `Thread: ${row.href}` : '',
              ]
                .filter(Boolean)
                .join('\n'),
            });
            unknownNotified++;
            console.log(
              `  Unread notified — ${row.name} (${inCrm ? status || 'CRM' : 'not in CRM'})`
            );

            if (isP2) {
              const href = toDesktopMessagingHref(row.href);
              if (crm?.id) unreadP2ThreadById.set(crm.id, href);
              unreadP2ThreadByName.set(String(row.name || '').toLowerCase(), href);
              const match = pending.find((l) => namesMatch(l.name, row.name));
              if (match) unreadP2ThreadById.set(match.id, href);
              console.log(`  Conversation 💬 — reply handled in P2 loop`);
              continue;
            }

            if (isLost && crm) {
              const reviveOn = process.env.LOST_REVIVE_ENABLED !== '0';
              if (!reviveOn) {
                console.log(
                  `  Lost stay Lost (LOST_REVIVE_ENABLED=0) — ${crm.name}`
                );
                continue;
              }
              await updateNotionStatus(crm.id, 'Conversation 💬');
              await setProcessingAt(crm);
              await appendPageNote(
                crm.id,
                `revived from Lost via unread inbox ("${row.name}") — reply this Stage B cycle`
              ).catch((e) => console.error('page note:', e.message));
              revivedIds.add(crm.id);
              revivedCount++;
              const href = toDesktopMessagingHref(row.href);
              if (href) {
                unreadP2ThreadById.set(crm.id, href);
                unreadP2ThreadByName.set(String(row.name || '').toLowerCase(), href);
              }
              console.log(`  Lost revive → Conversation 💬 — ${crm.name}`);
              await humanRandomDelay(2000, 4000);
              continue;
            }

            console.log(`  No auto-reply (${inCrm ? status : 'unknown sender'})`);
          } catch (e) {
            console.error(`Inbox resolve error ${row.name}:`, e.message);
          }
        }

        for (const row of conversationRows) {
          if (stageBAbort) break;
          try {
            const crm = await findCrmBySenderName(row.name);
            const status = crm?.status || '';
            const isP2 = status === 'Conversation 💬' || (crm && pending.some((l) => l.id === crm.id));
            const isLost = status === 'Lost❌';
            // While paused, also last-sender-check Lost threads so inbound still lands in CRM.
            if (!isP2 && !(inboxSyncOnly && isLost && crm)) continue;
            const href = toDesktopMessagingHref(row.href);
            if (crm?.id) readP2ThreadById.set(crm.id, href);
            readP2ThreadByName.set(String(row.name || '').toLowerCase(), href);
            const match = pending.find((l) => namesMatch(l.name, row.name));
            if (match) readP2ThreadById.set(match.id, href);
            console.log(
              `  ${isP2 ? 'Conversation 💬' : 'Lost❌'} already-read — last-sender check (${row.name})`
            );
          } catch (e) {
            console.error(`Inbox read-row error ${row.name}:`, e.message);
          }
        }
      } catch (e) {
        console.error('Inbox Lost-revive scan error:', e.message);
      }
    } else {
      console.log('--- Stage B inbox scan skipped (not due this tick) ---');
    }

    if (revivedCount > 0) {
      pending = (await getLeads('Conversation 💬'))
        .filter(matchesTarget)
        .filter((l) => channelFromUrl(l.url) === 'linkedin');
      console.log(`Conversation 💬 after revive (LinkedIn): ${pending.length}`);
    }

    function collectUnreadP2Leads(leadList) {
      const readMax = Math.max(0, Number(process.env.STAGE_B_READ_INBOUND_MAX ?? 12));
      const out = [];
      const seen = new Set();
      for (const lead of leadList) {
        const unreadHref =
          unreadP2ThreadById.get(lead.id) ||
          unreadP2ThreadByName.get(String(lead.name || '').toLowerCase()) ||
          '';
        if (!unreadHref) continue;
        if (seen.has(lead.id)) continue;
        seen.add(lead.id);
        out.push({ lead, threadHref: unreadHref });
      }
      let extra = 0;
      for (const lead of leadList) {
        if (seen.has(lead.id)) continue;
        const readHref =
          readP2ThreadById.get(lead.id) ||
          readP2ThreadByName.get(String(lead.name || '').toLowerCase()) ||
          '';
        if (readHref) {
          if (extra >= readMax) continue;
          extra += 1;
        } else if (!scanAllP2) {
          continue;
        }
        seen.add(lead.id);
        out.push({ lead, threadHref: readHref });
      }
      return out;
    }

    let replySource = pending;
    if (inboxSyncOnly && inboxScanned) {
      try {
        const lostLi = (await getLeads('Lost❌'))
          .filter(matchesTarget)
          .filter((l) => channelFromUrl(l.url) === 'linkedin')
          .filter(
            (l) =>
              unreadP2ThreadById.has(l.id) ||
              readP2ThreadById.has(l.id) ||
              unreadP2ThreadByName.has(String(l.name || '').toLowerCase()) ||
              readP2ThreadByName.has(String(l.name || '').toLowerCase())
          );
        if (lostLi.length) {
          replySource = [...pending, ...lostLi];
          console.log(`Inbox-sync: including ${lostLi.length} Lost❌ thread(s) for inbound CRM notes`);
        }
      } catch (e) {
        console.error('Lost inbox-sync list:', e.message);
      }
    }
    const replyQueue =
      inboxScanned || scanAllP2 ? collectUnreadP2Leads(replySource) : [];

    console.log(
      `--- Stage B Conversation inbox --- (${replyQueue.length} thread(s); unread first, then already-read last-sender checks) ---`
    );
    if (!inboxScanned && !scanAllP2) {
      console.log('No inbox scrape this tick — skipping P2 reply loop (nothing unread known).');
    } else if (!replyQueue.length) {
      console.log('Inbox scanned — no Conversation 💬 threads to last-sender check.');
    } else {
      for (const { lead, threadHref } of replyQueue) {
        if (stageBAbort) {
          console.log('Stage B abort — skipping remaining P2 checks');
          break;
        }
        try {
          console.log(`Inbox check: ${lead.name}`);
          const messages = await openThreadForLead(lead, threadHref);
          if (!messages) {
            console.log(`  No composer for ${lead.name} — skip inbox`);
            continue;
          }
          const last = messages[messages.length - 1];
          const inbound = threadHasInbound(messages, [lead.msg]);
          console.log(
            `  messages=${messages.length} inbound=${inbound}` +
              (last
                ? ` last[dir=${last.direction} from=${JSON.stringify(last.from || '')} len=${last.text.length}]`
                : ' last=none')
          );
          if (messages.length === 0 && !dumpedThreadDom) {
            dumpedThreadDom = true;
            try {
              const hint = await page.evaluate(() => {
                const classes = {};
                document.querySelectorAll('*').forEach((el) => {
                  const c = el.className && String(el.className);
                  if (!c || typeof c !== 'string' || c.length > 100) return;
                  if (!/msg|message|bubble|thread|chat|conversation|event|list/i.test(c)) return;
                  classes[c] = (classes[c] || 0) + 1;
                });
                const top = Object.entries(classes)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 25);
                const aria = Array.from(document.querySelectorAll('[aria-label]'))
                  .map((el) => el.getAttribute('aria-label'))
                  .filter((a) => a && /message|sent|received|chat/i.test(a))
                  .slice(0, 15);
                return { url: location.href, top, aria, textLen: (document.body?.innerText || '').length };
              });
              console.log('  DOM hint:', JSON.stringify(hint));
              const safe = String(lead.name || 'lead').replace(/\s+/g, '_').slice(0, 40);
              await page.screenshot({ path: `debug_thread_${safe}.png` }).catch(() => {});
              fs.writeFileSync(`debug_thread_${safe}.html`, await page.content());
              console.log(`  dumped debug_thread_${safe}.html`);
            } catch (e) {
              console.log('  DOM hint failed:', e.message);
            }
          }
          if (!inbound) continue;

          inboundIds.add(lead.id);
          // Sticky: continue conversation on the channel where the lead wrote.
          if (lead.contactChannel !== 'linkedin') {
            await crm
              .patchLead(lead.id, { contactChannel: 'linkedin' })
              .catch(() => {});
            lead.contactChannel = 'linkedin';
          }
          const inboundMsgs = messages.filter((m) => {
            if (typeof m !== 'object' || !String(m.text || '').trim()) return false;
            if (m.direction === 'inbound') return true;
            if (m.direction === 'outbound') return false;
            const fromN = String(m.from || '')
              .toLowerCase()
              .replace(/\s+/g, ' ')
              .trim();
            return Boolean(fromN && !/^(me|you|mykhailo|misha|waffi)\b/i.test(fromN));
          });
          const lastInbound = [...inboundMsgs].reverse()[0];
          const inboundText =
            typeof lastInbound === 'object' ? String(lastInbound.text || '') : '';

          // Persist inbound bubbles into CRM notes (Messages UI) even when Pause
          // blocks auto-replies — otherwise chats only show our outbound.
          try {
            let existingNotes = String((await crm.readNotes(lead.id)) || lead.notes || '');
            for (const m of inboundMsgs) {
              const text = String(m.text || '').trim();
              if (!text) continue;
              const marker = `inbound full:\n${text}`;
              // Exact marker only — bare includes(text) false-dedupes "you" inside longer lines.
              if (existingNotes.includes(marker)) continue;
              await noteAfterSend(
                lead.id,
                'inbound',
                ['channel=linkedin', 'mode=inbound', marker].join(' | ')
              ).catch((e) => console.error('inbound note:', e.message));
              existingNotes = `${existingNotes}\n${marker}`;
            }
          } catch (e) {
            console.error('inbound sync notes:', e.message);
          }

          if (inboxSyncOnly) {
            if (String(lead.status || '') === 'Lost❌') {
              try {
                await updateNotionStatus(lead.id, 'Conversation 💬');
                await setProcessingAt(lead);
                console.log(`  Lost revive → Conversation 💬 (inbox-sync) — ${lead.name}`);
              } catch (e) {
                console.error('Lost revive sync:', e.message);
              }
            }
            console.log(
              `  Inbox sync only — recorded inbound for ${lead.name} (no auto-reply while paused)`
            );
            inboxHandled++;
            continue;
          }

          const decision = await decideReplyForLead(lead, {
            thread: formatThreadForPrompt(messages.slice(-12)),
            inboundText,
          });
          console.log(`  decision intent=${decision.intent} status=${decision.status}`);

          if (decision.reply && decision.reply.length >= 20) {
            const sendLead = { ...lead, msg: decision.reply, dmKind: 'reply' };
            const ok = await sendMessageToLead(page, browser, statePath, sendLead);
            if (ok) {
              inboxHandled++;
              await setProcessingAt(lead);
              await noteAfterSend(
                lead.id,
                'reply',
                [
                  'channel=linkedin',
                  'mode=reply',
                  decision.intent,
                  decision.notes_append || decision.reason || '',
                  inboundText ? `inbound full:\n${inboundText}` : '',
                  `outbound full:\n${decision.reply}`,
                ]
                  .filter(Boolean)
                  .join(' | ')
              ).catch((e) => console.error('note:', e.message));
              if (decision.status && decision.status !== 'Conversation 💬') {
                const extra =
                  decision.status === 'Lost❌' && decision.lostReason
                    ? { lostReason: decision.lostReason }
                    : {};
                await updateNotionStatus(lead.id, decision.status, extra);
              }
              await humanRandomDelay(15000, 25000);
            } else if (await pageLooksLikeAuthWall(page)) {
              console.log('Auth wall after reply attempt — aborting Stage B');
              stageBAbort = true;
            }
          } else if (decision.status === 'Lost❌' || decision.status === 'Active ✅') {
            const extra =
              decision.status === 'Lost❌' && decision.lostReason
                ? { lostReason: decision.lostReason }
                : {};
            await updateNotionStatus(lead.id, decision.status, extra);
            await noteAfterSend(
              lead.id,
              'reply',
              [
                'channel=linkedin',
                `no-send | ${decision.intent} | ${decision.reason || ''}`,
                inboundText ? `inbound full:\n${inboundText}` : '',
              ]
                .filter(Boolean)
                .join(' | ')
            ).catch(() => {});
            inboxHandled++;
          } else {
            console.log(`  No send (empty/short reply), stay Conversation 💬 — ${lead.name}`);
          }
        } catch (e) {
          console.error(`Inbox error ${lead.name}:`, e.message);
        }
      }
    }

    console.log('--- Stage B silence (closing follow-up) ---');
    if (inboxSyncOnly) {
      console.log('Inbox-sync only — skipping silence follow-ups.');
    } else if (stageBAbort) {
      console.log('Stage B abort — skipping silence follow-ups (protect session).');
    } else if (weekendBlock) {
      console.log('Weekend — skipping silence follow-ups until Monday.');
    } else {
      const p2Fresh = (await getLeads('Conversation 💬'))
        .filter(matchesTarget)
        .filter((l) => channelFromUrl(l.url) === 'linkedin');
      const due = p2Fresh.filter(
        (l) =>
          !inboundIds.has(l.id) &&
          !revivedIds.has(l.id) &&
          l.processingAt &&
          businessDaysBetween(l.processingAt, now) >= silenceDays
      );
      const toClose = due.slice(0, silenceMax);
      console.log(
        `Silence due: ${due.length} (≥${silenceDays} business days); sending up to ${toClose.length} (STAGE_B_SILENCE_MAX=${silenceMax})`
      );
      for (const lead of toClose) {
        if (stageBAbort) break;
        try {
          console.log(`Closing follow-up: ${lead.name}`);
          const crafted = await craftClosingFollowup(lead);
          const sendLead = { ...lead, msg: crafted.text, dmKind: 'closing_followup' };
          const ok = await sendMessageToLead(page, browser, statePath, sendLead);
          if (ok) {
            silenceSent++;
            await setProcessingAt(lead);
            await updateNotionStatus(lead.id, 'Lost❌', { lostReason: 'no_reply' });
            await noteAfterSend(
              lead.id,
              'closing_followup',
              `channel=linkedin | no reply ≥${silenceDays} business days since last outbound → Lost (no_reply) | full message:\n${crafted.text}`
            ).catch((e) => console.error('note:', e.message));
            await humanRandomDelay(15000, 25000);
          } else {
            console.log(`Closing NOT sent — ${lead.name}`);
            if (await pageLooksLikeAuthWall(page)) {
              console.log('Auth wall after closing attempt — aborting Stage B');
              stageBAbort = true;
            }
          }
        } catch (e) {
          console.error(`Silence error ${lead.name}:`, e.message);
        }
      }
    }

    console.log(
      `[Stage B SUMMARY] revived: ${revivedCount}, inbound notified: ${unknownNotified}, inbox handled: ${inboxHandled}, closing sent: ${silenceSent}`
    );
  } finally {
    if (browser) {
      const { ensureStageBScheduled } = await import('./stageBState.js');
      ensureStageBScheduled();
    }
    await closeBrowser(browser);
  }
}

/**
 * Legacy entry used by one-shots. Routes via Stage A/B locks.
 * Env:
 *   ENRICH_ONLY, SYNC_CONNECTIONS_ONLY, FORCE_STAGE_A, STAGE_A_ONLY, STAGE_B_ONLY
 */
async function processLeads() {
  console.log('>>> STARTING CYCLE <<<');
  try {
    if (process.env.ENRICH_ONLY === '1') {
      const { withCycleLock } = await import('./cycleLock.js');
      await withCycleLock('A', runStageA, { skipIfBusy: false, waitMs: Number(process.env.LOCK_WAIT_MS || 900000) });
      return;
    }
    if (process.env.SYNC_CONNECTIONS_ONLY === '1' || process.env.FORCE_SYNC === '1' || process.env.SYNC_CONNECTIONS === '1') {
      // Force a Stage A style run for sync one-shots
      process.env.FORCE_STAGE_A = process.env.FORCE_STAGE_A || '1';
    }

    const { withCycleLock } = await import('./cycleLock.js');
    const { isStageADue } = await import('./stageAState.js');

    if (process.env.STAGE_B_ONLY === '1') {
      await withCycleLock('B', runStageB, { skipIfBusy: true });
      return;
    }

    const dueA = isStageADue() || process.env.STAGE_A_ONLY === '1' || process.env.FORCE_STAGE_A === '1';
    if (dueA) {
      await withCycleLock('A', runStageA, {
        skipIfBusy: false,
        waitMs: Number(process.env.LOCK_WAIT_MS || 900000),
      });
      if (process.env.STAGE_A_ONLY === '1') return;
    } else {
      console.log('Stage A not due yet.');
    }

    if (process.env.STAGE_A_ONLY === '1') return;

    await withCycleLock('B', runStageB, { skipIfBusy: true });
  } catch (e) {
    console.error(`Fatal: ${e.message}`);
  }
}

/** True after dashboard Save and restart — first Stage A tick ignores interval. */
let forceImmediateRunA = false;
/** Wait for cycle lock on forced Stage B (after A or B-only restart). */
let forceImmediateRunB = false;

function consumeForceRunOnceFlag() {
  const flagPath = path.join(__dirname, 'force_run_once.json');
  if (!fs.existsSync(flagPath)) return null;
  let payload = {};
  try {
    payload = JSON.parse(fs.readFileSync(flagPath, 'utf8'));
  } catch {
    payload = {};
  }
  try {
    fs.unlinkSync(flagPath);
  } catch (e) {
    console.error('force_run_once unlink:', e.message);
  }
  reloadEnv();
  const linkedinOn = process.env.CHANNEL_LINKEDIN_ENABLED !== '0';
  const outreachOn = process.env.OUTREACH_PAUSED !== '1';
  const defaultA = linkedinOn && outreachOn && process.env.SKIP_STAGE_A !== '1';
  const defaultB =
    linkedinOn && outreachOn &&
    process.env.SKIP_STAGE_B !== '1' &&
    process.env.SKIP_CONVERSATION !== '1';
  // Legacy flags without runStageA/runStageB → both enabled stages
  const runStageA = payload.runStageA != null ? !!payload.runStageA : defaultA;
  const runStageB = payload.runStageB != null ? !!payload.runStageB : defaultB;
  return { runStageA, runStageB };
}

async function tickStageA() {
  try {
    reloadEnv();
    if (process.env.OUTREACH_PAUSED === '1' || process.env.SKIP_STAGE_A === '1') {
      console.log('Stage A tick skipped (OUTREACH_PAUSED / SKIP_STAGE_A).');
      return;
    }
    const { isStageADue, loadStageAState } = await import('./stageAState.js');
    const force = forceImmediateRunA || process.env.FORCE_STAGE_A === '1';
    if (!isStageADue() && !force) {
      const st = loadStageAState();
      const interval = Number(process.env.STAGE_A_INTERVAL_MS || 172800000);
      const nextAt = st.lastRunAt
        ? new Date(Date.parse(st.lastRunAt) + interval).toISOString()
        : 'soon';
      console.log(`Stage A tick skipped (not due until ${nextAt}).`);
      return;
    }
    if (force) {
      process.env.STAGE_A_CONNECT_PRIORITY = '1';
      console.log('Stage A forced (Save and restart / FORCE_STAGE_A) — ignoring interval.');
    }
    const { withCycleLock } = await import('./cycleLock.js');
    await withCycleLock('A', runStageA, {
      skipIfBusy: false,
      waitMs: Number(process.env.LOCK_WAIT_MS || 900000),
    });
  } catch (e) {
    console.error('tickStageA:', e.message);
  }
}

async function tickStageB() {
  try {
    reloadEnv();
    if (forceImmediateRunB) {
      // Save and restart must open Chromium even if a browser cooldown is active.
      process.env.FORCE_STAGE_B_BROWSER = '1';
      process.env.FORCE_STAGE_B_INBOX = '1';
      console.log('Stage B forced (Save and restart) — bypassing Chromium cooldown for this run.');
    }
    const paused = process.env.OUTREACH_PAUSED === '1';
    // Pause still syncs LinkedIn → CRM chats. Explicit Stage B off while Activate is on skips.
    if (
      !paused &&
      (process.env.SKIP_STAGE_B === '1' || process.env.SKIP_CONVERSATION === '1')
    ) {
      console.log('Stage B tick skipped (SKIP_STAGE_B / SKIP_CONVERSATION).');
      return;
    }
    if (paused) {
      process.env.STAGE_B_INBOX_SYNC_ONLY = '1';
      console.log('Stage B tick: outreach paused — inbox sync only.');
    }
    const { readSessionStatus } = await import('./sessionHealth.js');
    if (readSessionStatus()?.ok === false) {
      console.log('Stage B tick skipped (session inactive).');
      return;
    }
    const { withCycleLock, stageARunning } = await import('./cycleLock.js');
    if (stageARunning()) {
      console.log('Stage B skipped — Stage A running (next interval window).');
      return;
    }
    await withCycleLock('B', runStageB, {
      skipIfBusy: !forceImmediateRunB,
      waitMs: Number(process.env.LOCK_WAIT_MS || 900000),
    });
  } catch (e) {
    console.error('tickStageB:', e.message);
  } finally {
    delete process.env.STAGE_B_INBOX_SYNC_ONLY;
    if (forceImmediateRunB) {
      delete process.env.FORCE_STAGE_B_BROWSER;
      delete process.env.FORCE_STAGE_B_INBOX;
      forceImmediateRunB = false;
    }
  }
}

async function tickBrainAnalysis() {
  try {
    reloadEnv();
    if (process.env.BRAIN_ANALYSIS_ENABLED === '0') {
      return;
    }
    const { isBrainAnalysisDue, runBrainAnalysis } = await import('./brainAnalyzer.js');
    if (!isBrainAnalysisDue()) return;
    console.log('Brain analysis due — waiting for Stage A/B cycle lock…');
    const { withCycleLock } = await import('./cycleLock.js');
    await withCycleLock('Brain', runBrainAnalysis, {
      skipIfBusy: false,
      waitMs: Number(process.env.LOCK_WAIT_MS || 900000),
    });
  } catch (e) {
    console.error('tickBrainAnalysis:', e.message);
  }
}

/** Fast Gmail inbox replies — no Chromium / no Stage B wait. */
async function tickEmailInbound() {
  try {
    reloadEnv();
    if (process.env.OUTREACH_PAUSED === '1') return;
    if (process.env.CHANNEL_EMAIL_ENABLED !== '1') return;
    if (process.env.EMAIL_INBOUND_ENABLED === '0') return;
    const { drainEmailInbound, ensureGmailWatch } = await import('./emailInbound.js');
    await ensureGmailWatch({}).catch((e) =>
      console.warn('[email-inbound] watch:', e.message || e)
    );
    // Push webhook sets force_email_inbound.json — drain runs here on the short poll loop.
    const r = await drainEmailInbound({});
    if (r?.replied || r?.errors) {
      console.log(
        `[email-inbound] checked=${r.checked} replied=${r.replied} skipped=${r.skipped} errors=${r.errors}`
      );
    }
  } catch (e) {
    console.error('tickEmailInbound:', e.message);
  }
}

/** Manual Conversation sends — lowest priority; never steals Chromium from A/B/R.
 * Always drains even when OUTREACH_PAUSED / both stages off (operator compose must not wait for Activate).
 * Scans default + every halo-tenants/* queue on equal footing (oldest queued wins).
 * LinkedIn: one Chromium lifetime per cabinet per tick — closing between back-to-back
 * DMs on the same jar is a known li_at kill; switching cabinets always closes first. */
function applyManualSendCabinetRoot(root, workspaceId) {
  const ws = String(workspaceId || '').trim() || 'default';
  const isDefault = ws === 'default' || !root || root === process.cwd();
  if (isDefault) {
    delete process.env.TENANT_DATA_ROOT;
    delete process.env.WORKSPACE_ID;
  } else {
    process.env.TENANT_DATA_ROOT = root;
    process.env.WORKSPACE_ID = ws;
  }
}

function clearManualSendCabinetRoot() {
  delete process.env.TENANT_DATA_ROOT;
  delete process.env.WORKSPACE_ID;
}

async function tickManualSend() {
  try {
    reloadEnv();
    clearManualSendCabinetRoot();
    const { pendingManualSendCountGlobal } = await import('./manualSendQueue.js');
    if (!pendingManualSendCountGlobal()) return;
    const { withCycleLock, isLockHeld } = await import('./cycleLock.js');
    if (isLockHeld().held) {
      console.log('Manual send deferred — cycle lock busy.');
      return;
    }
    await withCycleLock(
      'M',
      async () => {
        const { drainManualSendQueue } = await import('./manualOutbound.js');
        const { readSessionStatus } = await import('./sessionHealth.js');
        let liCtx = null;
        let activeWorkspaceId = '';
        const skipWorkspaceIds = new Set();
        const releaseLi = async () => {
          if (!liCtx) return;
          // Never rewrite cookies.json from a dead/auth-wall context.
          if (readSessionStatus()?.ok !== false) {
            try {
              await persistSessionCookies(liCtx.browser);
            } catch {
              /* ignore */
            }
          }
          try {
            await closeBrowser(liCtx.browser);
          } catch {
            /* ignore */
          }
          liCtx = null;
        };
        try {
          // Keep this low — rapid back-to-back manuals trip LinkedIn auth walls.
          const maxJobs = Math.max(1, Number(process.env.MANUAL_SEND_MAX_PER_TICK || 2) || 2);
          const gapMs = Math.max(
            5000,
            Number(process.env.MANUAL_SEND_GAP_MS || 14000) || 14000
          );
          let lastLeadId = '';
          for (let i = 0; i < maxJobs; i++) {
            if (!pendingManualSendCountGlobal()) break;
            if (i > 0) {
              console.log(`Manual send gap ${Math.round(gapMs / 1000)}s before next job…`);
              await new Promise((r) => setTimeout(r, gapMs));
            }
            const result = await drainManualSendQueue({
              skipWorkspaceIds,
              onSelectJob: async ({ root, workspaceId }) => {
                if (activeWorkspaceId && activeWorkspaceId !== workspaceId) {
                  await releaseLi();
                  lastLeadId = '';
                }
                applyManualSendCabinetRoot(root, workspaceId);
                if (activeWorkspaceId !== workspaceId) {
                  console.log(`Manual send using cabinet session: ${workspaceId}`);
                }
                activeWorkspaceId = workspaceId;
                // Dead jar for this cabinet — skip to another cabinet this tick.
                if (readSessionStatus()?.ok === false) {
                  const reason = readSessionStatus()?.reason || 'session_dead';
                  console.log(
                    `Manual send skip cabinet ${workspaceId} — LinkedIn session inactive (${reason}).`
                  );
                  skipWorkspaceIds.add(workspaceId);
                  return { skip: true, reason };
                }
                return null;
              },
              sendLinkedInDm: async (lead, text) => {
                if (!liCtx) liCtx = await ensureLoggedInBrowser();
                if (readSessionStatus()?.ok === false) {
                  return {
                    ok: false,
                    reason: readSessionStatus()?.reason || 'session_dead',
                  };
                }
                try {
                  const reuseOpenThread = Boolean(lastLeadId && lead?.id && lastLeadId === lead.id);
                  const ok = await sendMessageToLead(liCtx.page, liCtx.browser, liCtx.statePath, {
                    ...lead,
                    msg: text,
                    dmKind: 'manual',
                    preferExistingThread: true,
                    reuseOpenThread,
                  });
                  lastLeadId = lead?.id || lastLeadId;
                  if (ok) return { ok: true };
                  return {
                    ok: false,
                    reason: lastDmSendFailure || 'linkedin_send_failed',
                  };
                } catch (e) {
                  return { ok: false, reason: e.message || 'linkedin_send_error' };
                }
              },
            });
            const err = String(result?.error || '');
            if (err.startsWith('session_skip:')) {
              await releaseLi();
              lastLeadId = '';
              continue;
            }
            // Auth wall on this cabinet: skip it, keep trying other cabinets.
            const errL = err.toLowerCase();
            if (
              errL.includes('auth_wall') ||
              errL.includes('session') ||
              readSessionStatus()?.ok === false
            ) {
              if (result?.workspaceId) skipWorkspaceIds.add(result.workspaceId);
              console.log(
                `Manual send: cabinet ${result?.workspaceId || activeWorkspaceId || '?'} session issue — trying other cabinets.`
              );
              await releaseLi();
              lastLeadId = '';
              continue;
            }
            if (!result?.processed) break;
          }
        } finally {
          await releaseLi();
          clearManualSendCabinetRoot();
          reloadEnv();
        }
      },
      { skipIfBusy: true }
    );
  } catch (e) {
    console.error('tickManualSend:', e.message);
    clearManualSendCabinetRoot();
  }
}

// Only auto-start when this file is the entrypoint (not when imported by sync-connections.js).
const isMainModule =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMainModule) {
  reloadEnv();
  import('./liveActivityLog.js')
    .then((m) => m.installLiveActivityConsole())
    .catch((e) => console.warn('liveActivityLog install skipped:', e.message));
  const forcePlan = consumeForceRunOnceFlag();
  if (forcePlan) {
    forceImmediateRunA = forcePlan.runStageA;
    forceImmediateRunB = forcePlan.runStageB;
  }
  const stageAInterval = Number(process.env.STAGE_A_INTERVAL_MS || 172800000);
  const stageBInterval = Number(process.env.STAGE_B_INTERVAL_MS || 600000);
  const brainInterval = Number(process.env.BRAIN_ANALYSIS_INTERVAL_MS || 604800000);
  console.log(
    `H.A.L.O. scheduler: Stage A due-check every ${Math.min(stageBInterval, 1800000)}ms (interval ${stageAInterval}ms); Stage B every ${stageBInterval}ms; Brain every ${Math.min(brainInterval, 3600000)}ms check (interval ${brainInterval}ms)`
  );
  if (forcePlan) {
    if (forcePlan.runStageA && forcePlan.runStageB) {
      console.log(
        'Save and restart — running Stage A first, then Stage B when A finishes (sequential, never parallel).'
      );
    } else if (forcePlan.runStageA) {
      console.log('Save and restart — running Stage A now (Stage B disabled).');
    } else if (forcePlan.runStageB) {
      console.log('Save and restart — running Stage B now (Stage A disabled).');
    } else {
      console.log('Save and restart — no immediate run (automation paused or no stages enabled).');
    }
  }

  const loopA = async () => {
    await tickStageA();
    reloadEnv();
    const ms = Math.min(Number(process.env.STAGE_B_INTERVAL_MS || 600000), 1800000);
    setTimeout(loopA, ms);
  };
  const loopB = async () => {
    await tickStageB();
    reloadEnv();
    const { stageBLoopDelayMs } = await import('./stageBState.js');
    const ms = stageBLoopDelayMs();
    setTimeout(loopB, ms);
  };
  const loopBrain = async () => {
    await tickBrainAnalysis();
    reloadEnv();
    const ms = Math.min(Number(process.env.BRAIN_ANALYSIS_INTERVAL_MS || 604800000), 3600000);
    setTimeout(loopBrain, ms);
  };

  (async () => {
    // Cold start without force_run_once: still run Stage A once so CONNECT_MAX
    // from the dashboard is honored after container recreate / restart.
    if (
      !forcePlan &&
      process.env.BOOT_FORCE_STAGE_A !== '0' &&
      process.env.OUTREACH_PAUSED !== '1' &&
      process.env.SKIP_STAGE_A !== '1' &&
      process.env.CHANNEL_LINKEDIN_ENABLED !== '0' &&
      process.env.STAGE_A_OUTBOUND_CONNECT === '1'
    ) {
      forceImmediateRunA = true;
      process.env.STAGE_A_CONNECT_PRIORITY = '1';
      console.log(
        'Boot: forcing Stage A once (CONNECT_MAX / connect priority) — set BOOT_FORCE_STAGE_A=0 to disable.'
      );
      await tickStageA();
      reloadEnv();
      forceImmediateRunA = false;
      delete process.env.STAGE_A_CONNECT_PRIORITY;
    } else if (forcePlan) {
      if (forcePlan.runStageA) {
        process.env.STAGE_A_CONNECT_PRIORITY = '1';
        await tickStageA();
        reloadEnv();
        delete process.env.STAGE_A_CONNECT_PRIORITY;
      }
      if (forcePlan.runStageB) {
        const { readSessionStatus } = await import('./sessionHealth.js');
        if (readSessionStatus()?.ok === false) {
          console.log('Skip immediate Stage B — session inactive after Stage A.');
        } else {
          await tickStageB();
          reloadEnv();
        }
      }
      forceImmediateRunA = false;
      forceImmediateRunB = false;
    }
    reloadEnv();
    const { stageBLoopDelayMs, stageBBaseIntervalMs } = await import('./stageBState.js');
    const loopDelay = stageBLoopDelayMs();
    setTimeout(loopA, Math.min(Number(process.env.STAGE_B_INTERVAL_MS || 600000), 1800000));
    setTimeout(loopB, loopDelay);
    setTimeout(loopBrain, Math.min(Number(process.env.BRAIN_ANALYSIS_INTERVAL_MS || 604800000), 3600000));
    const manualMs = Math.max(15000, Number(process.env.MANUAL_SEND_POLL_MS || 30000) || 30000);
    const loopManual = async () => {
      await tickManualSend();
      setTimeout(loopManual, manualMs);
    };
    setTimeout(loopManual, 20000);
    const emailMs = Math.max(
      30000,
      Number(process.env.EMAIL_INBOUND_POLL_MS || 60000) || 60000
    );
    const loopEmail = async () => {
      await tickEmailInbound();
      reloadEnv();
      const next = Math.max(
        30000,
        Number(process.env.EMAIL_INBOUND_POLL_MS || 60000) || 60000
      );
      setTimeout(loopEmail, next);
    };
    setTimeout(loopEmail, 25000);
    console.log(
      `Stage B first tick in ~${Math.round(loopDelay / 60000)} min (base ${Math.round(stageBBaseIntervalMs() / 60000)} min ±1–5 min jitter). Manual send poll every ${Math.round(manualMs / 1000)}s. Email inbound poll every ${Math.round(emailMs / 1000)}s.`
    );
  })().catch((e) => console.error('scheduler boot:', e));
}

export {
  tryAutoLoginLinkedIn,
  tryLinkedInCheckpointPasswordOnly,
  pageLooksLikeAuthWall,
  loadCookies,
  humanRandomDelay,
  processLeads,
  runStageA,
  runStageB,
};
