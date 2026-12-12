/**
 * Read + sanitize agent live_activity.log for the dashboard terminal strip.
 * Never expose passwords, tokens, cookies, emails, or lead/profile URLs.
 */
import fs from 'fs';
import path from 'path';
import { readEnvFile } from './env.js';
import { browserLockStatus } from './browserQueue.js';
import { tenantPaths } from './tenantRuntime.js';
import { waffiWorkspaceId } from './tenants.js';

const SKIP_RES = [
  /^\s*$/,
  /^\[dotenv/i,
  /^node:/i,
  /^ExperimentalWarning/i,
  /^Debugger/i,
  /password/i,
  /\bli_at\b/i,
  /\bsessionid\b/i,
  /\bauth_token\b/i,
  /\bBearer\s+[A-Za-z0-9._\-]+/i,
  /\bhalo_v1\./i,
  /cookie[s]?\s*[:=]/i,
  /APIFY_TOKEN/i,
  /OPENAI_API_KEY|GEMINI_API_KEY|GOOGLE_API_KEY|STRIPE_|SUPABASE_SERVICE/i,
];

function redactSecrets(s) {
  let t = String(s || '');
  t = t.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[email]');
  t = t.replace(/https?:\/\/\S+/gi, '[link]');
  t = t.replace(/\bli_at[=:\s]+\S+/gi, 'li_at=[redacted]');
  t = t.replace(/\bsessionid[=:\s]+\S+/gi, 'sessionid=[redacted]');
  t = t.replace(/\bauth_token[=:\s]+\S+/gi, 'auth_token=[redacted]');
  t = t.replace(/\bBearer\s+[A-Za-z0-9._\-]+/gi, 'Bearer [redacted]');
  t = t.replace(/\bhalo_v1\.[A-Za-z0-9._\-]+/gi, 'halo_v1.[redacted]');
  t = t.replace(/(password|passwd|secret|token)\s*[:=]\s*\S+/gi, '$1=[redacted]');
  t = t.replace(/\/in\/[A-Za-z0-9\-_%]+\/?/gi, '/in/[profile]');
  t = t.replace(/@[A-Za-z0-9_]{2,}/g, '@[handle]');
  return t;
}

/**
 * Map raw agent lines to short operator-friendly copy. Return null to hide.
 */
export function friendlyLiveLine(raw) {
  const original = String(raw || '').trim();
  if (!original) return null;
  for (const re of SKIP_RES) {
    if (re.test(original)) return null;
  }

  const s = redactSecrets(original);

  const rules = [
    [/H\.A\.L\.O\. activity feed online/i, 'HALO activity feed is online'],
    [/H\.A\.L\.O\. scheduler/i, 'Scheduler started - Stage A / B / Brain are armed'],
    [/Manual send poll every/i, 'Manual message queue is watching for sends'],
    [/Manual send \S+: channel=/i, 'Sending your manual message...'],
    [/Stage B first tick/i, 'Stage B will open the browser on its next window'],
    [/Cycle lock acquired by Stage A/i, 'Stage A started - browser reserved'],
    [/Cycle lock acquired by Stage B/i, 'Stage B started - browser reserved'],
    [/Cycle lock acquired by Stage M/i, 'Sending your manual message...'],
    [/Cycle lock acquired by Stage R/i, 'Session repair - browser reserved'],
    [/Cycle lock acquired by Stage Brain/i, 'Brain analysis running (no browser)'],
    [/Cycle lock acquired by Stage C/i, 'Connect / outbound job started'],
    [/Cycle lock released by Stage/i, 'Browser lock released'],
    [/Stage A skipped|Stage B skipped/i, 'Waiting - another job still holds the browser'],
    [/Manual send deferred/i, 'Manual send waiting for a free browser'],
    [/Manual send queue empty/i, null],
    [/Stage [AB] tick skipped \(OUTREACH_PAUSED|SKIP_STAGE/i, null],
    [/OUTREACH_PAUSED|SKIP_STAGE/i, 'Automation paused by settings'],
    [/session inactive|Session dead|auth wall/i, 'Session needs attention - open the channel page'],
    [/Enriching via X/i, 'Enriching an X profile'],
    [/Enriching via Instagram/i, 'Enriching an Instagram profile'],
    [/Enriching:/i, 'Enriching a LinkedIn profile'],
    [/Ice-breaker written/i, 'Ice-breaker ready'],
    [/Message Sent/i, 'Message sent'],
    [/X DM @/i, 'X message sent'],
    [/IG (?:message|DM|ice)/i, 'Instagram message sent'],
    [/Conversation |Proposal 2/i, 'Working Conversation leads'],
    [/Lead ice|leads needing enrich|Lead queue/i, 'Working Lead queue'],
    [/Silence due/i, 'Checking quiet threads for a closing note'],
    [/Inbox/i, 'Scanning the inbox'],
    [/Stage B idle/i, 'Between cycles — nothing due this tick'],
    [/Stage B LinkedIn skipped/i, 'LinkedIn Stage B is off'],
    [/X enrich|X leads needing/i, 'Enriching X leads'],
    [/DeepResearch|Enrich second pass/i, 'Enrich second pass packing the lead card'],
    [/Lead score:/i, 'Lead scored'],
    [/force_run_once|Save and restart|Activated/i, 'Outreach activated — running enabled stages now'],
    [/Boot: forcing Stage A/i, 'Boot — running Stage A once'],
    [/Persisted \d+ LinkedIn cookies/i, 'Session cookies refreshed'],
    [/Skip cookie persist/i, null],
    [/TARGET_LINKEDIN_URL filter/i, 'Test filter active for one profile'],
    [/Manual send OK/i, 'Manual message delivered'],
    [/Waiting for next|next due|scheduler tick/i, 'Between cycles — next window soon'],
    [/No work|nothing to do|idle tick/i, 'Quiet tick — watching for the next window'],
    [
      /Manual send FAILED\s+\S+:\s*(.+)$/i,
      (_, reason) => `Manual message failed: ${String(reason || '').trim().slice(0, 80)}`,
    ],
    [/Manual send ERROR\s+\S+:\s*(.+)$/i, (_, reason) => `Manual message failed: ${String(reason || '').trim().slice(0, 80)}`],
    [/Manual send FAILED|Manual send ERROR/i, 'Manual message failed — check LinkedIn/X/IG session'],
    [/Gmail/i, 'Email channel activity'],
    [/notion|supabase/i, 'Updating CRM'],
    [/Apify/i, 'Fetching profile data'],
    [/openai|gemini|llm/i, 'Writing copy with the Brain'],
  ];

  for (const [re, out] of rules) {
    const m = s.match(re) || original.match(re);
    if (m) {
      if (out == null) return null;
      if (typeof out === 'function') return out(...m);
      return out;
    }
  }

  const clipped = s.replace(/\s+/g, ' ').trim();
  if (clipped.length < 8) return null;
  if (clipped.length > 110) return clipped.slice(0, 107) + '...';
  if (/^debug_/i.test(clipped) || /\.png$/i.test(clipped) || /\.html$/i.test(clipped)) return null;
  return clipped;
}

function parseLogFile(file) {
  let raw = '';
  try {
    if (!fs.existsSync(file)) return [];
    raw = fs.readFileSync(file, 'utf8');
  } catch {
    return [];
  }
  const lines = [];
  for (const row of raw.split(/\n/)) {
    if (!row.trim()) continue;
    const tab = row.indexOf('\t');
    let at = '';
    let text = row;
    if (tab > 0 && /^\d{4}-\d{2}-\d{2}T/.test(row.slice(0, tab))) {
      at = row.slice(0, tab);
      text = row.slice(tab + 1);
    }
    const friendly = friendlyLiveLine(text);
    if (!friendly) continue;
    lines.push({ at, text: friendly, rawLen: text.length });
  }
  return lines;
}

function resolveWaitPhase(workspaceId, all) {
  const ws = String(workspaceId || '').trim() || waffiWorkspaceId();
  const paths = tenantPaths(ws);
  let env = {};
  try {
    env = paths.isLegacy
      ? readEnvFile()
      : { ...readEnvFile(), ...readEnvFile(paths.envFile), WORKSPACE_ID: ws };
  } catch {
    env = {};
  }
  const paused =
    env.OUTREACH_PAUSED === '1' ||
    (env.SKIP_STAGE_A === '1' &&
      (env.SKIP_STAGE_B === '1' || env.SKIP_CONVERSATION === '1'));
  if (paused) {
    return {
      phase: 'paused',
      idle: 'Outreach is paused — hit Activate when you are ready',
    };
  }

  const lock = browserLockStatus();
  if (lock.held) {
    const mine = String(lock.workspaceId || '') === ws || (!lock.workspaceId && ws === waffiWorkspaceId());
    const owner = String(lock.owner || 'stage');
    if (mine) {
      return {
        phase: 'busy',
        idle: `Working now (${owner}) — hang tight`,
      };
    }
    return {
      phase: 'busy',
      idle: 'Browser is busy on another cabinet — your turn is next',
    };
  }

  const lastAt = all.length ? Date.parse(all[all.length - 1].at || '') || 0 : 0;
  const quietMs = lastAt ? Date.now() - lastAt : Number.POSITIVE_INFINITY;
  if (!all.length) {
    return {
      phase: 'waiting',
      idle: 'Waiting for the next cycle — Activate to nudge a run sooner',
    };
  }
  if (quietMs > 75_000) {
    return {
      phase: 'waiting',
      idle: 'Between cycles — watching for the next Stage A / B window',
    };
  }
  return { phase: 'quiet', idle: null };
}

export function readLiveTerminal(workspaceId, { since = 0, limit = 40 } = {}) {
  const ws = String(workspaceId || waffiWorkspaceId()).trim() || waffiWorkspaceId();
  const paths = tenantPaths(ws);
  const file = path.join(paths.root, 'live_activity.log');
  const all = parseLogFile(file);
  const start = Math.max(0, Number(since) || 0);
  const slice = all.slice(start, start + Math.min(100, Math.max(1, Number(limit) || 40)));
  const wait = resolveWaitPhase(ws, all);
  // Optional — ops.js may not export channelHealthSnapshot on older deploys.
  let channels = null;
  return {
    ok: true,
    workspaceId: ws,
    since: start,
    nextSince: start + slice.length,
    total: all.length,
    lines: slice.map((l, i) => ({
      id: start + i,
      at: l.at,
      text: l.text,
    })),
    idle: wait.idle,
    phase: wait.phase,
    fileExists: fs.existsSync(file),
    channels,
  };
}
