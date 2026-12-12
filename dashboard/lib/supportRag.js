/**
 * FAQ-grounded Support chat bot (Cohere Chat v2 + documents).
 * Answers only from faqKnowledge.js — no other sources.
 */
import { readEnvFile } from './env.js';
import { faqDocumentsForRag } from './faqKnowledge.js';
import {
  hasCohereApiKey,
  isCohereRetryableKeyError,
  withCohereApiKey,
} from './cohereKeys.js';

const DEFAULT_MODEL = 'command-a-03-2025';
const RAG_PAUSE_MS = 24 * 60 * 60 * 1000;

const SYSTEM = `You are HALO Help — the friendly instant assistant in the H.A.L.O. dashboard support chat.

Decide the message type first:
1) Small talk / presence / greeting / thanks / joke / "are you there?" — reply warmly in 1 short sentence. Do NOT cite the FAQ, do NOT say you are unsure, do NOT push "Talk to a person" unless they ask for a human.
2) Product / how-to / billing / channels / CRM / session / Brain / Agent questions — answer ONLY from the provided FAQ documents. Do not invent features, limits, prices, or steps missing from those documents. Be concise (2–6 short sentences or a short bullet list). If the FAQ truly does not cover it, say you do not have that in the help docs and suggest they tap Talk to a person under your message (use that exact phrase once).
3) Session / Sync / extension problems — use the Live session status block when present. Guide: channel page → personal browser login if needed → Open extension → Sync → close the personal tab → confirm Connected/green. Tell them a button under your message can open the extension. Ask them to tap “I restored the session” when done so you can re-check. Never claim you logged them in or wrote cookies.
4) Account-specific debugging, screenshots, or private data — briefly say a human teammate can help and suggest Talk to a person.

Match the user's language when they write in a non-English language; otherwise use clear English.

ALWAYS format product answers with light markdown so they are easy to scan:
- **bold** for UI labels and key names
- short bullet lists with "- " when there are 2+ steps or options
- inline \`code\` for exact button/page names when helpful
- For the in-app First-time / starting setup guide, ALWAYS include a clickable markdown link using exactly this target: [starting guide](halo:setup) (localize the label if the user wrote in another language, keep the (halo:setup) target). You may also link FAQ with [FAQ](halo:faq).
No HTML tags, no headings larger than ###, no images, no raw https URLs, no angle-bracket URLs.
Do not mention Cohere, RAG, embeddings, FAQ documents, or that you are an AI model. Do not ask the user to email support.
Never request passwords, cookies, API keys, or government ID images in chat.
Never offer to paste cookies, log into LinkedIn/X/Instagram, or run Sync yourself — you only guide and can open the extension UI.`;

const ACTION_MARKER_RE = /<!--halo:actions:(\{[\s\S]*?\})-->\s*$/;

export function stripSupportActionMarker(text) {
  const raw = String(text || '');
  const m = raw.match(ACTION_MARKER_RE);
  if (!m) return { text: raw.trim(), actions: null };
  let actions = null;
  try {
    actions = JSON.parse(m[1]);
  } catch {
    actions = null;
  }
  return { text: raw.replace(ACTION_MARKER_RE, '').trim(), actions };
}

export function attachSupportActionMarker(text, actions) {
  const body = String(text || '').trim();
  if (!actions || typeof actions !== 'object') return body;
  const openExtension = String(actions.openExtension || '').trim();
  const suggestConfirm = actions.suggestConfirm === true;
  const openSetupGuide = actions.openSetupGuide === true;
  if (!openExtension && !suggestConfirm && !openSetupGuide) return body;
  const payload = {};
  if (openExtension) payload.openExtension = openExtension;
  if (suggestConfirm) payload.suggestConfirm = true;
  if (openSetupGuide) payload.openSetupGuide = true;
  return `${body}\n\n<!--halo:actions:${JSON.stringify(payload)}-->`;
}

export function detectSessionIntent(userText) {
  const t = String(userText || '').toLowerCase();
  if (!t) return null;
  if (/linkedin|li_at|linked\s*in|линкед/.test(t)) return 'linkedin';
  if (/\bx\b|twitter|твиттер/.test(t)) return 'x';
  if (/instagram|\big\b|инстаграм/.test(t)) return 'instagram';
  if (/session|sync|cookie|extension|сесс|расшир|восстанов|inactive|dead|умерл|погас/.test(t)) {
    return 'any';
  }
  return null;
}

export function detectSetupGuideIntent(userText) {
  const t = String(userText || '');
  if (!t) return false;
  return /start(ing)?\s*guide|setup\s*guide|first[- ]?time(\s+setup)?|onboarding|онбординг|стартов(ый|ого)?\s*гайд|гайд\s*настрой|с\s*чего\s*начать|how\s+do\s+i\s+start|where\s+is\s+the\s+(starting|setup)/i.test(
    t
  );
}

/** Ensure setup-guide mentions become clickable halo:setup markdown links. */
export function ensureSetupGuideMarkdownLink(text) {
  let body = String(text || '');
  if (!body.trim()) return body;
  if (/\]\(\s*halo:setup(?:-guide)?\s*\)/i.test(body)) return body;
  if (!/start(ing)?\s*guide|setup\s*guide|first[- ]?time\s*setup|стартов|гайд\s*настрой|онбординг/i.test(body)) {
    return body;
  }
  const linked = body.replace(
    /(First-time setup|starting guide|setup guide|стартовый гайд|гайд настройки|онбординг)/i,
    '[$1](halo:setup)'
  );
  if (linked !== body) return linked;
  return `${body.trim()} — open the [starting guide](halo:setup).`;
}

export function inferSupportActions(userText, sessionBrief = {}, replyText = '') {
  const out = {};
  const reply = String(replyText || '');
  if (
    detectSetupGuideIntent(userText) ||
    /\]\(\s*halo:setup(?:-guide)?\s*\)|starting guide|setup guide|first-time setup/i.test(reply)
  ) {
    out.openSetupGuide = true;
  }

  const intent = detectSessionIntent(userText);
  if (!intent) return out;

  const li = sessionBrief.linkedin || {};
  const x = sessionBrief.x || {};
  const ig = sessionBrief.instagram || {};
  let openExtension = '';
  if (intent === 'linkedin') openExtension = 'linkedin';
  else if (intent === 'x') openExtension = 'x';
  else if (intent === 'instagram') openExtension = 'instagram';
  else {
    if (li.bound && !li.ok) openExtension = 'linkedin';
    else if (x.bound && !x.ok) openExtension = 'x';
    else if (ig.bound && !ig.ok) openExtension = 'instagram';
    else if (!li.ok) openExtension = 'linkedin';
    else if (!x.ok) openExtension = 'x';
    else if (!ig.ok) openExtension = 'instagram';
    else openExtension = 'linkedin';
  }
  const confirming = /restor|восстанов|synced|синхрон|confirm|подтверд|green|зелён|alive|жив/i.test(
    String(userText || '')
  );
  const replyHintsOpen = /open extension|sync|session|расшир|синхрон/i.test(reply);
  out.openExtension = openExtension || undefined;
  out.suggestConfirm = !confirming && (replyHintsOpen || !!(openExtension && intent));
  return out;
}

/** Casual presence / greeting — reply locally, skip FAQ RAG. */
function trySmallTalkReply(userText) {
  const t = String(userText || '').trim();
  if (!t || t.length > 80) return null;
  const lower = t.toLowerCase();

  const isThanks = /^(thanks|thank you|thx|спасибо|благодарю)\b[!?.]*$/i.test(lower);
  const isAck = /^(ok|okay|ок|ладно|понял[ао]?|ясно)\b[!?.]*$/i.test(lower);
  const isTest = /^(test|тест)\b[!?.]*$/i.test(lower);
  const isHi =
    /^(привет|здравствуй(те)?|хай|ку|hi+|hey+|hello+|yo)\b[!?.]*$/i.test(t);
  const isPresence =
    /^(ты|вы)\s+(тут|здесь)\??$/i.test(t) ||
    /^(you\s+there|anyone\s+there|are\s+you\s+(there|here|online))\??$/i.test(lower) ||
    /^(на\s+связи|работаешь)\??$/i.test(lower);

  if (!isThanks && !isAck && !isTest && !isHi && !isPresence) return null;

  const isRu = /[а-яё]/i.test(t);
  if (isThanks) {
    return isRu ? 'Пожалуйста! Если будет вопрос по HALO — пиши.' : 'You’re welcome! Ask anytime if you need help with HALO.';
  }
  if (isAck) return isRu ? 'Ок.' : 'Got it.';
  if (isTest) return isRu ? 'На связи.' : 'I’m here.';
  if (isHi) {
    return isRu ? 'Привет! Я на связи — спрашивай по HALO.' : 'Hi! I’m here — ask me anything about HALO.';
  }
  return isRu ? 'Да, я на связи.' : 'Yes — I’m here.';
}

function extractText(data) {
  const content = data?.message?.content;
  if (Array.isArray(content)) {
    return content
      .filter((p) => p && (p.type === 'text' || p.text))
      .map((p) => String(p.text || ''))
      .join('')
      .trim();
  }
  if (typeof data?.text === 'string') return data.text.trim();
  return '';
}

export function supportRagPauseMs() {
  return RAG_PAUSE_MS;
}

/**
 * @param {{ userText: string, recent?: Array<{ author: string, body: string }> }} opts
 * @returns {Promise<{ ok: true, text: string } | { ok: false, error: string, text: string }>}
 */
export async function generateSupportRagReply(opts, env = readEnvFile()) {
  const fallback =
    'I could not reach instant help right now. Tap Talk to a person under this message and the WAFFi team will pick up this chat.';
  const quotaFallback =
    'Instant FAQ help is temporarily over its monthly API limit. Tap Talk to a person and the WAFFi team will pick up this chat — or ask an admin to rotate the Cohere API keys.';

  if (!hasCohereApiKey(env)) {
    return {
      ok: false,
      error: 'COHERE_API_KEY missing',
      text: 'Instant FAQ help is temporarily unavailable. Tap Talk to a person to reach the WAFFi team.',
      actions: {},
    };
  }

  const userText = String(opts.userText || '').trim();
  if (!userText) {
    return {
      ok: true,
      text: 'Send a short text question and I will answer from the HALO FAQ. For screenshots or account-specific issues, tap Talk to a person.',
      actions: {},
    };
  }

  const small = trySmallTalkReply(userText);
  if (small) return { ok: true, text: small, actions: {} };

  const recent = Array.isArray(opts.recent) ? opts.recent.slice(-6) : [];
  const history = recent
    .map((m) => {
      const role = m.author === 'user' ? 'User' : m.author === 'bot' ? 'HALO Help' : 'Support';
      const stripped = stripSupportActionMarker(m.body || '').text;
      const body = stripped.trim().slice(0, 400);
      return body ? `${role}: ${body}` : '';
    })
    .filter(Boolean)
    .join('\n');

  const sessionBrief = opts.sessionBrief && typeof opts.sessionBrief === 'object' ? opts.sessionBrief : null;
  const sessionBlock = sessionBrief
    ? [
        'Live session status (read-only; do not invent other states):',
        `- LinkedIn: ${sessionBrief.linkedin?.label || 'unknown'}`,
        `- X: ${sessionBrief.x?.label || 'unknown'}`,
        `- Instagram: ${sessionBrief.instagram?.label || 'unknown'}`,
        '',
      ].join('\n')
    : '';

  const model = String(process.env.COHERE_MODEL || env.COHERE_MODEL || DEFAULT_MODEL).trim();
  const documents = faqDocumentsForRag();

  try {
    return await withCohereApiKey(async (key) => {
      let res;
      try {
        res = await fetch('https://api.cohere.com/v2/chat', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${key}`,
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            model,
            temperature: 0.2,
            documents,
            messages: [
              { role: 'system', content: SYSTEM },
              {
                role: 'user',
                content: [
                  sessionBlock,
                  history ? `Recent chat:\n${history}\n\n` : '',
                  `User question:\n${userText.slice(0, 2000)}`,
                ].join(''),
              },
            ],
          }),
        });
      } catch (e) {
        const err = new Error(e.message || 'network');
        err.status = 0;
        throw err;
      }

      const raw = await res.text();
      let data = {};
      try {
        data = JSON.parse(raw);
      } catch {
        /* non-json */
      }
      if (!res.ok) {
        const msg =
          data?.message ||
          data?.error?.message ||
          (typeof data?.error === 'string' ? data.error : null) ||
          raw.slice(0, 200) ||
          `Cohere HTTP ${res.status}`;
        const err = new Error(String(msg));
        err.status = res.status;
        if (isCohereRetryableKeyError(res.status, msg)) throw err;
        return {
          ok: false,
          error: String(msg),
          text: fallback,
          actions: {},
        };
      }

      const text = extractText(data);
      if (!text) {
        return { ok: false, error: 'empty', text: fallback, actions: {} };
      }
      const clipped = ensureSetupGuideMarkdownLink(text.slice(0, 3500));
      const actions = inferSupportActions(userText, sessionBrief || {}, clipped);
      return { ok: true, text: clipped, actions };
    }, env);
  } catch (e) {
    const msg = e?.message || String(e);
    const trialCap = isCohereRetryableKeyError(e?.status, msg);
    return {
      ok: false,
      error: msg,
      text: trialCap ? quotaFallback : fallback,
      actions: {},
    };
  }
}
