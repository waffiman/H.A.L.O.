/**
 * Unified sales brain: user prompt + strategy notes + mode adapter.
 *
 * Optional 3-role pipeline (default ON when keys exist):
 *   Researcher → Copywriter → Inspector
 * Prefer native Gemini (Google AI / Pro) when keys exist; OpenRouter as optional fallback.
 * Set BRAIN_PREFER_OPENROUTER=1 to use OpenRouter first (requires credits).
 * Public API unchanged: generateSalesMessage({ mode, lead, profile, thread }) → { text } | reply decision.
 * BRAIN_PIPELINE=0 forces the legacy single-shot cascade.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  isTemplateIceBreaker,
  sanitizeIceBreaker,
  stripMidThreadFormalities,
} from './messageQuality.js';
import { composeBrainSystem, loadBrainSystemPrefix, readSalesPolicy } from './brainStore.js';
import { markBrainRoleHealth } from './brainLlmHealth.js';
import { normalizeLostReason } from './crm/leadFields.js';
import { CRM_STATUSES, STATUS_CONVERSATION } from './crm/constants.js';
import { guardOutbound } from './outboundGuard.js';
import {
  buildBookingOffers,
  enforceBookACallDecision,
  formatBookingOffersForPrompt,
} from './bookingSchedule.js';
import { getMeetRoomUrl, meetLinkReady, notifyBookedCall, buildBookingCalendarAddLink } from './googleCalendar.js';
import { dataRoot } from './dataRoot.js';
import { hasCohereApiKey, withCohereApiKey } from './cohereKeys.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
function playbookPath() {
  return (
    process.env.SALES_PLAYBOOK_PATH ||
    path.join(dataRoot(), 'salesPlaybook.md') ||
    path.join(__dirname, 'salesPlaybook.md')
  );
}

const MODE_FALLBACKS = {
  ice_breaker: `MODE: ice_breaker
Write the FIRST LinkedIn message to this person.
Required: open with Hi <lead first name>,
Warm opener + gold nugget, relevant friction, concrete WAFFi-shaped angle, soft CTA.
Always end with a short sign-off on its own lines (e.g. Best, then your name from the playbook / user prompt).
Use the sender name from the playbook — never invent another name or leave placeholders.
Do NOT skip the greeting or the sign-off.
OUTPUT: ONLY the final message text. No analysis.`,

  reply: `MODE: reply
The lead already received our ice-breaker (and maybe more). They sent a new message — mid-thread.
Decide the next CRM move and optionally write a reply.
Return STRICT JSON only (no markdown fences):
{
  "intent": "continue" | "book" | "lost" | "hold",
  "reason": "short",
  "lost_reason": "not_interested" | "wrong_person" | "no_budget" | "bad_timing" | "has_solution" | "competitor" | "unsubscribe" | "hostile" | "non_fit" | "other",
  "booked_slot_id": "",
  "reply": "plain text message to send, or empty string if no send",
  "notes_append": "1-3 short bullets for CRM page notes",
  "status": "Conversation 💬" | "Active ✅" | "Lost❌"
}
Rules:
- Follow Sales policy (target portrait + primary outcome) for status.
- book / Active ✅ ONLY if the primary outcome is clearly met. Soft interest = continue.
- For book_a_call: soft yes-to-a-call ≠ Active. Propose only from Booking offers. Set booked_slot_id to an exact id only when they accept that slot. Never invent times. Meet link only if provided in Booking offers.
- lost / Lost❌ for refusal, wrong person, hostile, unsubscribe, or clear non-fit outside the portrait.
- When intent is lost: set lost_reason to EXACTLY one enum value above (best single match). Omit or leave empty otherwise.
- continue / hold stay on Conversation 💬
- reply must follow the playbook voice; no placeholders
- Do NOT greet again (no Hi/Hello/Hey). Do NOT sign off (no Cheers/Best/Regards + name).`,

  closing_followup: `MODE: closing_followup
They never replied after our outreach. This is the LAST soft touch in an existing thread, then we mark Lost.
Write a short, personalized closing message (not a generic template). Acknowledge silence lightly, leave the door open, do not pressure.
Do NOT greet again. Do NOT use a formal email sign-off (Cheers/Best/Regards + name).
OUTPUT: ONLY the final message text. No analysis.`,
};

const RESEARCHER_SYSTEM = `ROLE: Researcher for LinkedIn outreach (WAFFi / Mykhailo).
You do NOT write the final message.
Extract only usable facts and angles from the lead profile / thread.
OUTPUT plain text bullets only:
- Gold nugget (1 specific, verifiable detail)
- Likely friction / job pain (1–2 lines)
- WAFFi-shaped angle (how we help, without inventing facts)
- Soft CTA hint
- Tone notes (formal/casual)
No greetings. No full DM. No placeholders like [Name].`;

const INSPECTOR_SYSTEM = `ROLE: Inspector for LinkedIn outreach copy (WAFFi / Mykhailo).
You receive a draft message (or reply JSON). Improve quality without changing the sales intent.
Reject / fix: templates, placeholders, fake facts, stiff AI tone, hype, overlong walls of text.
Keep voice human, specific, LinkedIn-DM length.

If MODE is reply and input is JSON:
Return STRICT JSON with the same keys (intent, reason, lost_reason, booked_slot_id, reply, notes_append, status). You may tighten reply text.
When intent is lost, lost_reason MUST be one of: not_interested, wrong_person, no_budget, bad_timing, has_solution, competitor, unsubscribe, hostile, non_fit, other.
Do not invent meeting times; keep booked_slot_id empty unless the draft already had a valid one.

If MODE is ice_breaker or closing_followup:
OUTPUT ONLY the final message text (no labels, no analysis).
For ice_breaker: KEEP the greeting (Hi Name) and the closing sign-off (Best, + sender name). Do not strip them; add them if the draft is missing either.
For closing_followup and reply drafts: strip greetings and email sign-offs (no Hi Name, no Cheers/Best/Regards).`;

function loadModeBlock(mode) {
  const file = path.join(dataRoot(), 'prompts', `${mode}.md`);
  try {
    if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8').trim();
  } catch {
    /* fallback */
  }
  const alt = path.join(__dirname, 'prompts', `${mode}.md`);
  try {
    if (fs.existsSync(alt)) return fs.readFileSync(alt, 'utf8').trim();
  } catch {
    /* fallback */
  }
  return MODE_FALLBACKS[mode] || '';
}

/** @deprecated use loadBrainSystemPrefix — kept for migration fallback */
function loadPlaybook() {
  try {
    return loadBrainSystemPrefix();
  } catch {
    /* fall through */
  }
  const candidates = [
    playbookPath(),
    path.join(dataRoot(), 'salesPlaybook.md'),
    path.join(__dirname, 'salesPlaybook.md'),
  ];
  for (const p of candidates) {
    try {
      if (p && fs.existsSync(p)) return fs.readFileSync(p, 'utf8');
    } catch {
      /* try next */
    }
  }
  return 'You write LinkedIn messages for Mykhailo, Founder of WAFFi. Be human, specific, no placeholders.';
}

function buildUserContext({
  mode,
  lead = {},
  profile = {},
  thread = '',
  bookingUrl = '',
  researchBrief = '',
  bookingOffersBlock = '',
}) {
  const first = (lead.name || profile.name || '').trim().split(/\s+/)[0] || 'there';
  const leadTz = String(lead.timezone || profile.timezone || '').trim();
  const lines = [
    `MODE=${mode}`,
    `Lead name: ${lead.name || profile.name || ''}`,
    `First name: ${first}`,
    `LinkedIn: ${lead.url || ''}`,
    `Headline: ${profile.headline || lead.headline || ''}`,
    `Bio: ${profile.about || ''}`,
    `Company: ${profile.company || lead.company || ''}`,
    `Location: ${profile.location || lead.location || ''}`,
    leadTz ? `Lead timezone: ${leadTz}` : 'Lead timezone: (unknown — labels still use host TZ fallback)',
    Number.isFinite(Number(lead.leadScore))
      ? `Lead score (1–10, Inspector; revised on inbound replies): ${Math.round(Number(lead.leadScore))}${
          lead.scoreBreakdown?.summary ? ` — ${String(lead.scoreBreakdown.summary).slice(0, 160)}` : ''
        }`
      : 'Lead score: (none yet)',
    `Top role: ${profile.topRole || ''}`,
    `Existing ice-breaker we already sent (if any):\n${lead.msg || lead.ice || '(none)'}`,
    `Lead notes from CRM page body:\n${lead.notesText || '(empty)'}`,
    `Thread transcript:\n${thread || '(none)'}`,
  ];
  if (bookingOffersBlock) {
    lines.push(bookingOffersBlock);
  } else if (bookingUrl) {
    lines.push(`Booking link to offer when appropriate: ${bookingUrl}`);
  } else if (mode === 'reply') {
    lines.push('Booking link: (none)');
  }
  if (researchBrief) {
    lines.push(`Researcher brief (use these angles; do not invent beyond profile):\n${researchBrief}`);
  }
  if (mode === 'ice_breaker') {
    lines.push(
      'Write the first message now using real facts only. Must start with Hi <First name>, and must end with Best, + your sender name from the playbook (no placeholders).'
    );
  } else if (mode === 'closing_followup') {
    lines.push(
      'Write the closing follow-up now. Personalized, soft close. No greeting, no sign-off.'
    );
  } else {
    lines.push(
      'Return JSON decision + reply now. Reply text: no greeting, no Cheers/Best/Regards signature.'
    );
  }
  return lines.join('\n');
}

async function callOpenAI(system, user, { json = false, maxTokens = 2048 } = {}) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const body = {
    model,
    temperature: 0.7,
    max_tokens: maxTokens,
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
  };
  if (json) body.response_format = { type: 'json_object' };
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`OpenAI ${res.status}: ${data?.error?.message || JSON.stringify(data).slice(0, 200)}`);
  }
  return (data.choices?.[0]?.message?.content || '').trim();
}

async function callGemini(system, user, { apiKey = null, model = null, temperature = 0.7, maxTokens = 2048 } = {}) {
  const key = apiKey || process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!key) return null;
  const m = model || process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: `${system}\n\n${user}` }] }],
      generationConfig: { temperature, maxOutputTokens: maxTokens },
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Gemini ${res.status}: ${data?.error?.message || JSON.stringify(data).slice(0, 200)}`);
  }
  return (data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || '').trim();
}

async function callCohere(system, user, { temperature = 0.5, maxTokens = 1536 } = {}) {
  if (!hasCohereApiKey()) return null;
  const model = process.env.COHERE_MODEL || 'command-a-03-2025';
  try {
    return await withCohereApiKey(async (key) => {
      const res = await fetch('https://api.cohere.ai/v2/chat', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          model,
          temperature,
          max_tokens: maxTokens,
          messages: [
            { role: 'system', content: system },
            { role: 'user', content: user },
          ],
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(
          `Cohere ${res.status}: ${data?.message || JSON.stringify(data).slice(0, 200)}`
        );
        err.status = res.status;
        throw err;
      }
      const parts = data?.message?.content;
      if (Array.isArray(parts)) {
        return parts.map((p) => (typeof p === 'string' ? p : p?.text || '')).join('').trim();
      }
      return String(data?.text || data?.message || '').trim();
    });
  } catch (e) {
    if (e?.code === 'COHERE_NO_KEYS') return null;
    throw e;
  }
}

/** Cost-efficient OpenRouter defaults for LinkedIn sales DM pipeline (Aug 2026). */
const OPENROUTER_DEFAULTS = {
  researcher: 'deepseek/deepseek-v4-flash',
  copywriter: 'google/gemini-2.5-flash',
  inspector: 'openai/gpt-4o-mini',
};

function openRouterEnabled() {
  return Boolean((process.env.OPENROUTER_API_KEY || '').trim());
}

function openRouterModel(role) {
  if (role === 'researcher') {
    return process.env.OPENROUTER_RESEARCHER_MODEL || OPENROUTER_DEFAULTS.researcher;
  }
  if (role === 'copywriter') {
    return process.env.OPENROUTER_COPYWRITER_MODEL || OPENROUTER_DEFAULTS.copywriter;
  }
  return process.env.OPENROUTER_INSPECTOR_MODEL || OPENROUTER_DEFAULTS.inspector;
}

function brainMaxTokens(role) {
  const global = Number(process.env.BRAIN_MAX_TOKENS);
  if (Number.isFinite(global) && global > 0) return Math.min(Math.floor(global), 8192);
  if (role === 'copywriter') {
    const n = Number(process.env.BRAIN_COPYWRITER_MAX_TOKENS);
    return Number.isFinite(n) && n > 0 ? n : 2048;
  }
  if (role === 'researcher') {
    const n = Number(process.env.BRAIN_RESEARCHER_MAX_TOKENS);
    return Number.isFinite(n) && n > 0 ? n : 1024;
  }
  const n = Number(process.env.BRAIN_INSPECTOR_MAX_TOKENS);
  return Number.isFinite(n) && n > 0 ? n : 1536;
}

function geminiKeys() {
  const a = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
  const b = process.env.GEMINI_API_KEY_2 || '';
  return { researcher: a || b || null, copywriter: b || a || null };
}

/** Native Gemini model per pipeline role (Google AI / Pro keys). */
function geminiModelForRole(role) {
  const base = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  if (role === 'researcher') {
    return process.env.GEMINI_RESEARCHER_MODEL || 'gemini-2.0-flash-lite';
  }
  if (role === 'copywriter') {
    return process.env.GEMINI_COPYWRITER_MODEL || base;
  }
  return process.env.GEMINI_INSPECTOR_MODEL || base;
}

/** Prefer native Gemini when keys exist (Google Pro). OpenRouter only if BRAIN_PREFER_OPENROUTER=1. */
function geminiPreferred() {
  if (process.env.BRAIN_PREFER_OPENROUTER === '1') return false;
  if (process.env.BRAIN_PREFER_GEMINI === '0') return false;
  return Boolean(geminiKeys().researcher);
}

async function callOpenRouter(system, user, { model, temperature = 0.7, maxTokens = 2048 } = {}) {
  const key = (process.env.OPENROUTER_API_KEY || '').trim();
  if (!key) return null;
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'HTTP-Referer': (
        process.env.DASHBOARD_PUBLIC_URL ||
        process.env.PUBLIC_DASHBOARD_URL ||
        'https://halo.local'
      ).trim(),
      'X-Title': 'H.A.L.O. Sales Brain',
    },
    body: JSON.stringify({
      model,
      temperature,
      max_tokens: maxTokens,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      `OpenRouter ${res.status}: ${data?.error?.message || JSON.stringify(data).slice(0, 200)}`
    );
  }
  return (data.choices?.[0]?.message?.content || '').trim();
}

async function callRoleGemini(role, system, user, { temperature = 0.7 } = {}) {
  const keys = geminiKeys();
  const maxTokens = brainMaxTokens(role);
  const model = geminiModelForRole(role);
  if (role === 'inspector') {
    try {
      const co = await callCohere(system, user, { temperature, maxTokens });
      if (co) return co;
    } catch (e) {
      console.error('Cohere inspector failed:', e.message);
    }
    return callGemini(system, user, {
      apiKey: keys.copywriter || keys.researcher,
      model,
      temperature,
      maxTokens,
    });
  }
  const apiKey = role === 'researcher' ? keys.researcher : keys.copywriter;
  return callGemini(system, user, { apiKey, model, temperature, maxTokens });
}

async function callRoleOpenRouter(role, system, user, { temperature = 0.7 } = {}) {
  if (!openRouterEnabled()) return null;
  const model = openRouterModel(role);
  const maxTokens = brainMaxTokens(role);
  return callOpenRouter(system, user, { model, temperature, maxTokens });
}

function openRouterFallbackModel() {
  return (
    (process.env.OPENROUTER_FALLBACK_MODEL || '').trim() ||
    (process.env.OPENROUTER_COPYWRITER_MODEL || '').trim() ||
    OPENROUTER_DEFAULTS.copywriter
  );
}

async function callRoleFallback(role, system, user, { temperature = 0.7 } = {}) {
  const key = (process.env.OPENROUTER_API_KEY || '').trim();
  const model = openRouterFallbackModel();
  if (!key || !model) return null;
  return callOpenRouter(system, user, {
    model,
    temperature,
    maxTokens: brainMaxTokens(role),
  });
}

/**
 * Call a brain role: role-specific primary key, then optional shared OpenRouter fallback.
 * @param {'researcher'|'copywriter'|'inspector'} role
 */
async function callRole(role, system, user, { temperature = 0.7 } = {}) {
  try {
    const text = await callRoleGemini(role, system, user, { temperature });
    if (text) {
      markBrainRoleHealth(role, true, null, 'primary');
      return text;
    }
  } catch (e) {
    console.error(`Primary ${role} failed:`, e.message);
    markBrainRoleHealth(role, false, e.message, 'primary');
  }

  try {
    const fb = await callRoleFallback(role, system, user, { temperature });
    if (fb) {
      markBrainRoleHealth(role, true, null, 'fallback');
      return fb;
    }
  } catch (e) {
    console.error(`Fallback ${role} failed:`, e.message);
    markBrainRoleHealth(role, false, e.message, 'fallback');
  }
  return null;
}

function pipelineEnabled() {
  if (process.env.BRAIN_PIPELINE === '0') return false;
  const { researcher, copywriter } = geminiKeys();
  const inspector = hasCohereApiKey();
  return Boolean(researcher && copywriter && inspector);
}

function parseReplyJson(raw) {
  let t = String(raw || '').trim();
  t = t.replace(/^```(?:json)?\s*/i, '').replace(/```$/, '').trim();
  const parsed = JSON.parse(t);
  const intent = String(parsed.intent || 'continue').toLowerCase();
  let status = parsed.status || 'Conversation 💬';
  if (intent === 'book') status = 'Active ✅';
  if (intent === 'lost') status = 'Lost❌';
  if (intent === 'continue' || intent === 'hold') status = 'Conversation 💬';
  // Model output is shaped by lead text; never let it invent a status.
  if (!CRM_STATUSES.includes(status)) status = STATUS_CONVERSATION;
  const reply = stripMidThreadFormalities(sanitizeIceBreaker(String(parsed.reply || '')));
  const lostReason =
    intent === 'lost' || status === 'Lost❌'
      ? normalizeLostReason(parsed.lost_reason || parsed.lostReason || parsed.reason, {
          fallback: 'other',
        })
      : '';
  return {
    intent,
    reason: String(parsed.reason || ''),
    lostReason,
    booked_slot_id: String(parsed.booked_slot_id || parsed.bookedSlotId || '').trim(),
    reply,
    notes_append: String(parsed.notes_append || ''),
    status,
    text: reply,
  };
}

function finalizeTextMode(mode, raw) {
  let text = sanitizeIceBreaker(raw);
  if (mode === 'closing_followup' || mode === 'closing' || mode === 'reply') {
    text = stripMidThreadFormalities(text);
  }
  if (isTemplateIceBreaker(text)) {
    throw new Error(`LLM returned template-like ${mode} — refusing`);
  }
  return { text, intent: mode, status: null, notes_append: '', reason: '' };
}

function finalizeReplyMode(raw) {
  const decision = parseReplyJson(raw);
  if (decision.reply && isTemplateIceBreaker(decision.reply)) {
    throw new Error('reply looks like template');
  }
  return decision;
}

/**
 * Fallback single-shot when pipeline fails.
 * Order: Gemini (key1) → Gemini (key2) → Cohere.
 * OpenAI only if OPENAI_API_KEY is set (this project normally does not use it).
 */
async function completeSingleShot(system, user, { json = false } = {}) {
  let raw = null;
  const keys = geminiKeys();

  // OpenAI is unused in this project; ignore leftover keys unless explicitly enabled.
  if (process.env.BRAIN_ALLOW_OPENAI === '1' && process.env.OPENAI_API_KEY) {
    try {
      raw = await callOpenAI(system, user, { json });
    } catch (e) {
      console.error('OpenAI failed, trying Gemini:', e.message);
    }
  }

  if (!raw && keys.researcher) {
    try {
      raw = await callGemini(system, user, {
        apiKey: keys.researcher,
        model: geminiModelForRole('copywriter'),
        maxTokens: brainMaxTokens('copywriter'),
      });
    } catch (e) {
      console.error('Gemini (key1) failed:', e.message);
    }
  }
  if (!raw && keys.copywriter && keys.copywriter !== keys.researcher) {
    try {
      raw = await callGemini(system, user, {
        apiKey: keys.copywriter,
        model: geminiModelForRole('copywriter'),
        maxTokens: brainMaxTokens('copywriter'),
      });
    } catch (e) {
      console.error('Gemini (key2) failed:', e.message);
    }
  }
  if (!raw) {
    try {
      raw = await callCohere(system, user);
    } catch (e) {
      console.error('Cohere failed:', e.message);
      throw e;
    }
  }
  if (!raw) {
    throw new Error('No usable LLM key (GEMINI / COHERE) or all providers returned empty');
  }
  return raw;
}

async function generateSingleShot(mode, system, user) {
  const raw = await completeSingleShot(system, user, { json: mode === 'reply' });
  if (mode === 'reply') return finalizeReplyMode(raw);
  return finalizeTextMode(mode, raw);
}

/**
 * Researcher → Copywriter → Inspector.
 * Does not change composeBrainSystem / mode adapters — Copywriter still uses them.
 */
async function generateViaPipeline(mode, system, baseCtx) {
  const researchUser = buildUserContext({ ...baseCtx, researchBrief: '' });
  const via = geminiPreferred() ? 'Gemini/Cohere' : openRouterEnabled() ? 'OpenRouter' : 'Gemini/Cohere';
  const modelHint = geminiPreferred()
    ? ` | gemini=${geminiModelForRole('researcher')}/${geminiModelForRole('copywriter')}`
    : openRouterEnabled()
      ? ` | models=${openRouterModel('researcher')} / ${openRouterModel('copywriter')} / ${openRouterModel('inspector')}`
      : '';
  console.log(`Brain pipeline: Researcher → Copywriter → Inspector via ${via} | mode=${mode}${modelHint}`);

  let brief = '';
  try {
    brief = await callRole('researcher', RESEARCHER_SYSTEM, researchUser, { temperature: 0.4 });
  } catch (e) {
    console.error('Researcher failed:', e.message);
  }
  if (!brief || brief.length < 40) {
    console.log('Researcher brief weak/empty — falling back to single-shot');
    return null;
  }
  console.log(`Researcher brief: ${brief.length} chars`);

  const copyUser = buildUserContext({ ...baseCtx, researchBrief: brief });
  let draft = null;
  try {
    draft = await callRole('copywriter', system, copyUser, { temperature: 0.75 });
  } catch (e) {
    console.error('Copywriter failed:', e.message);
  }
  if (!draft) {
    console.log('Copywriter empty — falling back to single-shot');
    return null;
  }

  const inspectUser = [
    `MODE=${mode}`,
    `Researcher brief:\n${brief}`,
    `Draft to inspect:\n${draft}`,
    mode === 'reply'
      ? 'Return STRICT JSON only (same schema as MODE reply).'
      : 'Return ONLY the final LinkedIn message text.',
  ].join('\n\n');

  let inspected = null;
  try {
    inspected = await callRole('inspector', INSPECTOR_SYSTEM, inspectUser, { temperature: 0.35 });
  } catch (e) {
    console.error('Inspector failed:', e.message);
  }

  const finalRaw = (inspected && inspected.length >= 20 ? inspected : draft).trim();
  if (mode === 'reply') {
    try {
      return finalizeReplyMode(finalRaw);
    } catch (e) {
      console.error('Inspector reply JSON bad — trying draft JSON:', e.message);
      return finalizeReplyMode(draft);
    }
  }
  try {
    return finalizeTextMode(mode, finalRaw);
  } catch (e) {
    console.error('Inspector text rejected — trying draft:', e.message);
    return finalizeTextMode(mode, draft);
  }
}

const ICP_SCORE_SYSTEM = `ROLE: Inspector — score how well a LinkedIn lead matches the Client portrait (ICP).
You judge fit only. Do NOT write outreach copy.

Return STRICT JSON only (no markdown):
{
  "score": <integer 1-10>,
  "summary": "<one short sentence>",
  "breakdown": {
    "role": { "points": <0-10>, "detail": "<short>" },
    "industry": { "points": <0-10>, "detail": "<short>" },
    "companySize": { "points": <0-10>, "detail": "<short>" },
    "region": { "points": <0-10>, "detail": "<short>" },
    "seniority": { "points": <0-10>, "detail": "<short>" },
    "profile": { "points": <0-10>, "detail": "<short>" }
  }
}
Rules:
- score 1 = poor ICP fit, 10 = excellent fit.
- Use portrait fields as ground truth; missing portrait fields → neutral mid points.
- Prefer evidence from headline, title, company, about, location.`;

function parseIcpScoreJson(raw) {
  let t = String(raw || '').trim();
  t = t.replace(/^```(?:json)?\s*/i, '').replace(/```$/, '').trim();
  const parsed = JSON.parse(t);
  const score = Math.max(1, Math.min(10, Math.round(Number(parsed.score))));
  if (!Number.isFinite(score)) throw new Error('ICP score missing');
  const breakdown = parsed.breakdown && typeof parsed.breakdown === 'object' ? parsed.breakdown : {};
  return {
    score,
    summary: String(parsed.summary || '').trim().slice(0, 240),
    breakdown: {
      ...breakdown,
      total: score,
      max: 10,
      source: 'inspector_llm',
    },
  };
}

/**
 * Compact Apify profile for Inspector — all useful sections, drop photo URLs.
 * Inspector scores lead vs Client portrait (1–10) via callRole + fallbacks.
 */
export function profilePayloadForIcpScore(profile = {}) {
  const {
    apifyRaw,
    profilePicture,
    hasPhoto,
    ...rest
  } = profile || {};
  const fromRaw =
    apifyRaw && typeof apifyRaw === 'object'
      ? {
          basic_info: apifyRaw.basic_info,
          experience: apifyRaw.experience,
          education: apifyRaw.education,
          skills: apifyRaw.skills,
          certifications: apifyRaw.certifications ?? apifyRaw.licenses_and_certifications,
          languages: apifyRaw.languages,
          projects: apifyRaw.projects,
          honors: apifyRaw.honors ?? apifyRaw.honors_and_awards,
          volunteer: apifyRaw.volunteer ?? apifyRaw.volunteer_experience,
          publications: apifyRaw.publications,
          courses: apifyRaw.courses,
          recommendations: apifyRaw.recommendations,
          organizations: apifyRaw.organizations,
          contact_info: apifyRaw.contact_info,
        }
      : null;
  const payload = {
    ...rest,
    hasPhoto: Boolean(hasPhoto || profilePicture),
    ...(fromRaw ? { apifySections: fromRaw } : {}),
  };
  // Drop empty keys to save tokens.
  for (const k of Object.keys(payload)) {
    const v = payload[k];
    if (v == null || v === '' || (Array.isArray(v) && !v.length)) delete payload[k];
  }
  return payload;
}

export async function scoreLeadIcpFit({ profile = {}, portrait = {} } = {}) {
  const profileBlob = profilePayloadForIcpScore(profile);
  const user = [
    'CLIENT PORTRAIT (ICP):',
    JSON.stringify(portrait || {}, null, 0).slice(0, 4000),
    '',
    'LINKEDIN PROFILE (full Apify-derived fields — use all sections for ICP fit):',
    JSON.stringify(profileBlob, null, 0).slice(0, 14000),
    '',
    'Score ICP fit 1–10. Use role, industry, company size, region, seniority, skills, education, experience, and any other relevant signals. JSON only.',
  ].join('\n');
  const raw = await callRole('inspector', ICP_SCORE_SYSTEM, user, { temperature: 0.15 });
  if (!raw || raw.length < 8) return null;
  return parseIcpScoreJson(raw);
}

const ICP_REPLY_SCORE_SYSTEM = `ROLE: Inspector — revise the existing ICP lead score after a new inbound reply.
You judge commercial fit and buying intent from the latest message. Do NOT write outreach copy.

Return STRICT JSON only (no markdown):
{
  "score": <integer 1-10>,
  "summary": "<one short sentence>",
  "disqualify": <true|false>,
  "breakdown": {
    "intent": { "points": <0-10>, "detail": "<short>" },
    "buying": { "points": <0-10>, "detail": "<short>" }
  }
}
Rules:
- Start from PREVIOUS_SCORE. Move at most 0–3 points unless the reply is a clear qualify (book/call/buy) or disqualify (hard no / not a fit).
- score 1 = dead / hostile, 10 = hot buyer matching ICP.
- Use portrait as ICP ground truth; the reply is extra evidence, not a replacement for profile fit.
- disqualify=true only for clear refusal, wrong person, or explicit not-a-fit.`;

/**
 * Inspector rescore from an inbound reply. Complements enrich-time scoreLeadIcpFit.
 */
export async function scoreLeadFromReply({
  inboundText = '',
  thread = '',
  previousScore = null,
  previousBreakdown = null,
  lead = {},
  portrait = {},
} = {}) {
  const prev = Number(previousScore);
  const user = [
    'CLIENT PORTRAIT (ICP):',
    JSON.stringify(portrait || {}, null, 0).slice(0, 3000),
    '',
    `PREVIOUS_SCORE: ${Number.isFinite(prev) ? prev : 'none (treat as 5)'}`,
    previousBreakdown?.summary ? `PREVIOUS_SUMMARY: ${String(previousBreakdown.summary).slice(0, 240)}` : '',
    `LEAD: ${lead.name || ''} | ${lead.url || ''} | status=${lead.status || ''}`,
    '',
    'LATEST INBOUND FROM LEAD:',
    String(inboundText || '(empty)').slice(0, 4000),
    '',
    'RECENT THREAD (LEAD = them, ME = us):',
    String(thread || '(none)').slice(0, 6000),
    '',
    'Revise score 1–10 from the inbound. JSON only.',
  ]
    .filter(Boolean)
    .join('\n');
  const raw = await callRole('inspector', ICP_REPLY_SCORE_SYSTEM, user, { temperature: 0.15 });
  if (!raw || raw.length < 8) return null;
  const parsed = parseIcpScoreJson(raw);
  let obj = {};
  try {
    let t = String(raw || '').trim();
    t = t.replace(/^```(?:json)?\s*/i, '').replace(/```$/, '').trim();
    obj = JSON.parse(t);
  } catch {
    obj = {};
  }
  const disqualify = obj.disqualify === true;
  const buyingPts = Number(obj.breakdown?.buying?.points ?? obj.buying?.points);
  const hardMove = disqualify || (Number.isFinite(buyingPts) && buyingPts >= 8);
  let score = parsed.score;
  if (Number.isFinite(prev) && !hardMove) {
    score = Math.max(1, Math.min(10, Math.max(prev - 3, Math.min(prev + 3, score))));
  }
  const intent = obj.breakdown?.intent || obj.intent || {};
  const buying = obj.breakdown?.buying || obj.buying || {};
  return {
    score,
    summary: parsed.summary,
    breakdown: {
      ...(previousBreakdown && typeof previousBreakdown === 'object' ? previousBreakdown : {}),
      ...parsed.breakdown,
      intent: intent && typeof intent === 'object' ? intent : { detail: String(intent || '') },
      buying: buying && typeof buying === 'object' ? buying : { detail: String(buying || '') },
      previousScore: Number.isFinite(prev) ? prev : null,
      total: score,
      max: 10,
      source: 'inspector_reply',
      disqualify,
    },
  };
}

/**
 * @param {{ mode: 'ice_breaker'|'reply'|'closing_followup', lead?: object, profile?: object, thread?: string, bookingUrl?: string }} opts
 */
export async function generateSalesMessage(opts) {
  const mode = opts.mode;
  const modeBlock = loadModeBlock(mode);
  if (!modeBlock) throw new Error(`Unknown salesBrain mode: ${mode}`);

  const system = composeBrainSystem({ modeBlock, mode });
  const meetUrl = getMeetRoomUrl() || opts.bookingUrl || process.env.WAFFI_BOOKING_URL || '';
  const policy = mode === 'reply' ? readSalesPolicy() : null;
  let bookingOffers = [];
  let bookingOffersBlock = '';
  if (mode === 'reply' && policy?.outcome === 'book_a_call') {
    const leadTz = String(opts.lead?.timezone || opts.profile?.timezone || '').trim();
    const built = buildBookingOffers({
      schedule: policy.booking,
      leadTimezone: leadTz,
      limit: 5,
      horizonDays: 12,
      slotMinutes: 30,
      minNoticeMinutes: 12 * 60,
    });
    bookingOffers = built.offers || [];
    bookingOffersBlock = formatBookingOffersForPrompt(bookingOffers, {
      meetUrl,
      meetUrlReady: meetLinkReady(),
    });
  }

  const baseCtx = {
    mode,
    lead: opts.lead || {},
    profile: opts.profile || {},
    thread: opts.thread || '',
    bookingUrl: meetUrl,
    bookingOffersBlock,
  };
  const user = buildUserContext(baseCtx);

  let decision;
  if (pipelineEnabled()) {
    try {
      const piped = await generateViaPipeline(mode, system, baseCtx);
      if (piped) decision = piped;
    } catch (e) {
      console.error('Brain pipeline failed, falling back to single-shot:', e.message);
    }
  }
  if (!decision) {
    decision = await generateSingleShot(mode, system, user);
  }

  if (mode === 'reply' && policy?.outcome === 'book_a_call') {
    const slotIdPreview = String(decision.booked_slot_id || decision.bookedSlotId || '').trim();
    const offerPreview =
      String(decision.intent || '').toLowerCase() === 'book'
        ? bookingOffers.find((o) => o.id === slotIdPreview) || null
        : null;
    let calendarAddUrl = '';
    if (offerPreview) {
      const meet = meetUrl;
      calendarAddUrl = buildBookingCalendarAddLink({
        title: 'Scheduled call',
        startUtc: offerPreview.startUtc,
        description: meet
          ? `Join Google Meet:\n${meet}`
          : 'Call as agreed on LinkedIn.',
        location: meet,
        meetUrl: meet,
        timeZone: offerPreview.leadTimezone || '',
        durationMinutes: 30,
      }).url;
    }
    decision = enforceBookACallDecision(decision, {
      offers: bookingOffers,
      meetUrl,
      calendarAddUrl,
    });
    if (decision.status === 'Active ✅' && decision.bookedOffer) {
      const offer = decision.bookedOffer;
      decision.notes_append = [
        decision.notes_append,
        `booked ${offer.labelHost} / lead ${offer.labelLead}${meetUrl ? ` | meet ${meetUrl}` : ''}${calendarAddUrl ? ` | cal ${calendarAddUrl}` : ''}`,
      ]
        .filter(Boolean)
        .join(' | ');
      notifyBookedCall({ lead: opts.lead, offer, meetUrl }).catch((e) =>
        console.error('Booked-call notify:', e.message)
      );
    }
  }

  return applyOutboundGuard(decision, {
    mode,
    lead: opts.lead,
    systemText: `${system}\n${bookingOffersBlock}`,
    allowUrls: [meetUrl].filter(Boolean),
  });
}

/**
 * Block drafts that leak instructions, talk about being an AI, or carry foreign
 * links (outboundGuard.js). A blocked reply becomes empty with status unchanged,
 * so Stage B takes its existing no-send path and the lead stays Conversation 💬.
 * OUTBOUND_GUARD=0 disables (debug only).
 */
function applyOutboundGuard(decision, { mode, lead, systemText, allowUrls }) {
  if (process.env.OUTBOUND_GUARD === '0' || !decision) return decision;
  const text = String(decision.reply || decision.text || '');
  const verdict = guardOutbound({ text, systemText, allowUrls });
  if (verdict.ok) return decision;
  const who = String(lead?.name || lead?.url || 'lead').slice(0, 80);
  console.warn(`[outbound-guard] blocked ${mode} for ${who}: ${verdict.reasons.join(', ')}`);
  import('./notify.js')
    .then(({ notify }) =>
      notify({
        key: `outbound_guard_${lead?.id || who}`,
        type: 'brain',
        severity: 'warning',
        title: 'Brain draft blocked',
        message: `${mode} for ${who} was not sent (${verdict.reasons.join(', ')}). Review the thread and reply manually.`,
      })
    )
    .catch(() => {});
  return {
    ...decision,
    reply: '',
    text: '',
    status: mode === 'reply' ? STATUS_CONVERSATION : decision.status,
    intent: 'blocked',
    notes_append: [decision.notes_append, `outbound guard: ${verdict.reasons.join(', ')}`]
      .filter(Boolean)
      .join(' | '),
    guardBlocked: verdict.reasons,
  };
}

const ABOUT_SYSTEM = `You write a lead dossier called About.
Use only facts present in the input. Do not invent employers, numbers, intentions, or relationships.
Include as many true facts as the input supports.
Write short plain lines a person and a later AI can both read.
No greeting, no sign-off, no sales pitch, no questions, no placeholders.
If CURRENT ABOUT and ADDITIONS are present, keep every still-true fact from CURRENT ABOUT and add only new facts from ADDITIONS. Do not delete true facts and do not repeat them.`;

function aboutFallback(profile, links, currentAbout) {
  const lines = [];
  const add = (label, value) => {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    if (text) lines.push(`${label}: ${text}`);
  };
  add('Name', profile?.name);
  add('Role', profile?.headline);
  add('Company', profile?.company);
  add('Location', profile?.location);
  add('Email', profile?.email);
  add('Bio', profile?.description || profile?.about);
  if (profile?.followers) add('Followers', profile.followers);
  if (profile?.following) add('Following', profile.following);
  if (profile?.createdAt) add('Joined', profile.createdAt);
  const urls = (links || []).map((item) => item.url).filter(Boolean);
  if (urls.length) add('Links', urls.join(', '));
  const base = String(currentAbout || '').trim();
  return [base, lines.join('\n')].filter(Boolean).join('\n').slice(0, 8000);
}

/**
 * Fixed dossier. Not read from brain/user_prompt.md and not editable on the dashboard.
 */
export async function generateLeadAbout({ profile = {}, links = [], currentAbout = '', additions = [] } = {}) {
  const facts = {
    name: profile.name || '',
    headline: profile.headline || '',
    company: profile.company || '',
    location: profile.location || '',
    email: profile.email || '',
    bio: profile.description || profile.about || '',
    followers: profile.followers || undefined,
    following: profile.following || undefined,
    joined: profile.createdAt || '',
    experience: Array.isArray(profile.experience) ? profile.experience.slice(0, 5) : undefined,
    links: (links || []).map((item) => ({ url: item.url, kind: item.kind })),
    currentAbout: String(currentAbout || '').trim(),
    additions: additions || [],
  };
  try {
    const decision = await generateSingleShot('ice_breaker', ABOUT_SYSTEM, JSON.stringify(facts, null, 2));
    const text = String(decision?.text || '').trim();
    if (text) return text.slice(0, 8000);
  } catch (e) {
    console.error('About model failed, using factual lines:', e.message);
  }
  return aboutFallback(profile, links, currentAbout);
}

const DEEP_FILL_SYSTEM = `You update a lead card after DeepResearch.
Return STRICT JSON only, no markdown:
{"about":"...","fill":{"name":"","headline":"","company":"","location":"","email":"","links":[]}}

about is a dossier of true facts. Keep every still-true line from CURRENT ABOUT and add new facts from ADDITIONS.
fill may set a key only when that exact fact is written in the input and the key is listed in emptyFields.
Use "" or [] when the input does not support a value.
When you fill a field, also keep that same fact inside about. Do not remove it from about to avoid repetition.
Do not invent employers, cities, emails, or URLs. No greeting, no ice, no questions.`;

function parseDeepFill(raw, fallbackAbout) {
  let text = String(raw || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```$/, '').trim();
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start >= 0 && end > start) text = text.slice(start, end + 1);
  try {
    const parsed = JSON.parse(text);
    const fill = parsed.fill && typeof parsed.fill === 'object' ? parsed.fill : {};
    const about = String(parsed.about || '').trim().slice(0, 8000);
    return {
      about: about || String(fallbackAbout || '').slice(0, 8000),
      fill: {
        name: String(fill.name || '').trim(),
        headline: String(fill.headline || '').trim(),
        company: String(fill.company || '').trim(),
        location: String(fill.location || '').trim(),
        email: String(fill.email || '').trim(),
        links: Array.isArray(fill.links) ? fill.links.map((item) => String(item || '').trim()).filter(Boolean) : [],
      },
    };
  } catch {
    const prose = String(raw || '').trim();
    return {
      about: (prose || String(fallbackAbout || '')).slice(0, 8000),
      fill: { name: '', headline: '', company: '', location: '', email: '', links: [] },
    };
  }
}

/**
 * DeepResearch merge. About keeps the facts, and fill proposes values for fields that are still empty.
 */
export async function generateDeepResearchUpdate({
  profile = {},
  links = [],
  currentAbout = '',
  additions = [],
  emptyFields = [],
} = {}) {
  const facts = {
    name: profile.name || '',
    headline: profile.headline || '',
    company: profile.company || '',
    location: profile.location || '',
    email: profile.email || '',
    bio: profile.description || profile.about || '',
    links: (links || []).map((item) => ({ url: item.url, kind: item.kind })),
    currentAbout: String(currentAbout || '').trim(),
    additions: additions || [],
    emptyFields,
  };
  const baseAbout = aboutFallback(profile, links, currentAbout);
  const have = baseAbout.toLowerCase();
  const extraFacts = (additions || [])
    .map((item) => String(item?.text || '').replace(/\s+/g, ' ').trim())
    .filter((text) => text && !have.includes(text.toLowerCase()));
  const fallbackAbout = [baseAbout, ...extraFacts].filter(Boolean).join('\n').slice(0, 8000);
  try {
    const raw = await completeSingleShot(DEEP_FILL_SYSTEM, JSON.stringify(facts, null, 2));
    return parseDeepFill(raw, fallbackAbout);
  } catch (e) {
    console.error('DeepResearch card model failed:', e.message);
    return parseDeepFill('', fallbackAbout);
  }
}
