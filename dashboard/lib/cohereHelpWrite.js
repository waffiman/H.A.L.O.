/**
 * Master-prompt assistant: expand "/help me write …" via Cohere Chat API.
 * Platform secrets: COHERE_API_KEY / COHERE_API_KEYS (never expose to cabinets).
 */
import { readEnvFile } from './env.js';
import { hasCohereApiKey, isCohereRetryableKeyError, withCohereApiKey } from './cohereKeys.js';

const DEFAULT_MODEL = 'command-a-03-2025';

const SYSTEM = `You write a single HALO Master prompt for LinkedIn/X/IG cold outreach automation.
The operator will paste your output into one Master prompt field. Automation reads ONLY that field.

Output MUST be markdown with exactly these top-level sections (English unless the user brief is clearly in another language — then match the brief language):

## Master
Voice, offer, sender identity, hard rules, do/don't. Concrete, no placeholders like [Name].

## Ice breaker
Rules for the FIRST DM after a connection accept: greeting Hi <first name>, hook, friction, soft CTA, sign-off Best + sender name.

## Reply
Rules for mid-thread when the lead wrote back: no new greeting/sign-off; how to decide continue vs book vs lost; keep replies short and human.

## Closing follow-up
Rules for the LAST soft touch after silence before Lost: no greeting, no formal sign-off, leave the door open.

Do not wrap in code fences. Do not mention Cohere, APIs, or that you are an AI. No preamble — start at ## Master.`;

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

async function cohereChat(messages, { temperature = 0.4 } = {}) {
  const env = readEnvFile();
  const model = String(process.env.COHERE_MODEL || env.COHERE_MODEL || DEFAULT_MODEL).trim();
  return withCohereApiKey(async (key) => {
    const res = await fetch('https://api.cohere.com/v2/chat', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ model, temperature, messages }),
    });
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
        raw.slice(0, 240) ||
        `Cohere HTTP ${res.status}`;
      const err = new Error(String(msg));
      err.status = res.status;
      throw err;
    }
    return data;
  }, env);
}

/**
 * @param {string} brief — free text after "/help me write"
 * @returns {Promise<{ ok: true, prompt: string } | { ok: false, error: string }>}
 */
export async function generateMasterPromptFromBrief(brief) {
  if (!hasCohereApiKey(readEnvFile())) {
    return { ok: false, error: 'COHERE_API_KEY is not configured on the server' };
  }
  const userBrief = String(brief || '').trim();
  if (userBrief.length < 8) {
    return { ok: false, error: 'Add a short brief after /help me write (who you are, offer, tone)' };
  }

  try {
    const data = await cohereChat(
      [
        { role: 'system', content: SYSTEM },
        {
          role: 'user',
          content: `Write the Master prompt from this brief:\n\n${userBrief}`,
        },
      ],
      { temperature: 0.4 }
    );
    const prompt = extractText(data);
    if (!prompt || !/^##\s*Master/im.test(prompt)) {
      return { ok: false, error: 'Cohere returned an empty or malformed prompt — try again' };
    }
    return { ok: true, prompt };
  } catch (e) {
    return { ok: false, error: e.message || 'Cohere request failed' };
  }
}

const HEADLINE_SYSTEM = `You write ONE personalized campaign goal title for a HALO outreach dashboard tile.
It must fit a single UI line — aim for 6 to 10 words (hard max ~70 characters).

Rules:
- Return ONLY the title. No quotes, no emojis, no hashtags, no trailing period.
- Must feel specific to THIS operator: pull the real product, offer, niche, ICP, or brand from the Master prompt.
- Combine that specificity with the selected outcome (book / convert / qualify / insight / intro).
- Ban generic filler: never output bare phrases like "Book a meeting", "Book a call", "Book strategy call", "Get more leads", "Grow the pipeline".
- Prefer concrete nouns from the Master (product name, buyer type, offer) over abstract verbs alone.
- English unless the Master prompt is clearly another language — then match that language.

Good examples:
- "Book HALO demos with SaaS founders"
- "Fill calendar with agency strategy intros"
- "Qualify US coaches for paid retainers"
Bad examples:
- "Book a meeting"
- "Book strategy call"
- "Win more deals"`;

/**
 * Personalized single-line dashboard goal title from Master prompt + outcome.
 * @param {{ masterPrompt: string, outcomeId?: string, outcomeLabel?: string }} input
 */
export async function generateGoalHeadline(input = {}) {
  if (!hasCohereApiKey(readEnvFile())) {
    return { ok: false, error: 'COHERE_API_KEY is not configured on the server' };
  }
  const master = String(input.masterPrompt || '').trim();
  if (master.length < 24) {
    return { ok: false, error: 'Master prompt too short for a goal title' };
  }
  const outcomeLabel = String(input.outcomeLabel || input.outcomeId || 'outreach').trim();
  const excerpt = master.length > 1800 ? `${master.slice(0, 1800)}…` : master;

  try {
    const data = await cohereChat(
      [
        { role: 'system', content: HEADLINE_SYSTEM },
        {
          role: 'user',
          content: `Outcome: ${outcomeLabel}\n\nMaster prompt:\n${excerpt}\n\nWrite the personalized single-line goal title now (6–10 words, specific to this Master).`,
        },
      ],
      { temperature: 0.35 }
    );

    let headline = extractText(data)
      .replace(/^["'“”]+|["'“”]+$/g, '')
      .replace(/[#*_`]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/[.!?]+$/g, '');
    const words = headline.split(' ').filter(Boolean);
    if (words.length > 12) headline = words.slice(0, 10).join(' ');
    if (words.length < 3 || headline.length < 12) {
      return { ok: false, error: 'Cohere returned a weak goal title — try again' };
    }
    if (headline.length > 72) headline = headline.slice(0, 72).replace(/\s+\S*$/, '').trim();
    const banned = /^(book a (meeting|call)|book strategy call|get more leads|grow( the)? pipeline)$/i;
    if (banned.test(headline)) {
      return { ok: false, error: 'Goal title too generic — try again' };
    }
    return { ok: true, goalHeadline: headline };
  } catch (e) {
    const msg = e?.message || 'Cohere request failed';
    if (isCohereRetryableKeyError(e?.status, msg)) {
      return { ok: false, error: 'All Cohere API keys failed (quota or auth)' };
    }
    return { ok: false, error: msg };
  }
}
