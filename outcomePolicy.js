/**
 * Brain Outcome registry, policy normalize, reply rules, and decision enforce.
 * Shared by agent (brainStore / salesBrain) and dashboard (ops).
 */
import { enforceBookACallDecision } from './bookingSchedule.js';

export const OUTCOME_LEGACY_ALIASES = {
  book_a_call: 'meeting',
  purchase: 'conversion',
  qualify: 'qualification',
  referral: 'introduction',
};

/** @type {Array<{id:string,label:string,oneLiner:string,hint:string,verifier:string,icon:string}>} */
export const SALES_OUTCOMES = [
  {
    id: 'meeting',
    label: 'Book a meeting',
    oneLiner: 'Get the lead to agree on a specific time to talk (demo, screen, or partner call).',
    hint: 'Active when they accept a concrete slot from Booking offers',
    verifier: 'booking_slot',
    icon: 'meeting',
  },
  {
    id: 'conversion',
    label: 'Get a yes',
    oneLiner: 'Get an explicit yes to your action — buy, renew, RSVP, join waitlist, or accept an offer.',
    hint: 'Active when they clearly commit to the configured CTA',
    verifier: 'lexical_commit',
    icon: 'conversion',
  },
  {
    id: 'qualification',
    label: 'Qualify the lead',
    oneLiner: 'Collect the answers you need to decide if they are a fit before you go further.',
    hint: 'Active when every checklist point is answered in the thread',
    verifier: 'checklist',
    icon: 'qualification',
  },
  {
    id: 'insight',
    label: 'Learn from them',
    oneLiner: 'Get a real answer to your research or feedback question, not just a polite reply.',
    hint: 'Active when they give a substantive answer to your topics',
    verifier: 'substance',
    icon: 'insight',
  },
  {
    id: 'introduction',
    label: 'Get an intro',
    oneLiner: 'Get a concrete introduction, referral, or mention to a specific person or channel.',
    hint: 'Active when they give a concrete intro/referral with an identifier',
    verifier: 'lexical_commit',
    icon: 'introduction',
  },
  {
    id: 'custom',
    label: 'Custom',
    oneLiner: 'Build your own Active / Lost rules with condition blocks.',
    hint: 'Active/Lost follow your custom rule blocks',
    verifier: 'custom_blocks',
    icon: 'custom',
  },
];

export const CUSTOM_BLOCK_TYPES = [
  { id: 'after_first_outbound', label: 'After 1st message is sent (by us)' },
  { id: 'after_first_inbound', label: 'After 1st reply received (from lead)' },
  { id: 'after_nth_outbound', label: 'After N messages sent by us' },
  { id: 'after_nth_inbound', label: 'After N replies from lead' },
  { id: 'message_contains', label: 'Message contains…' },
  { id: 'no_reply_within', label: 'No reply within X days' },
  { id: 'llm_condition', label: 'AI judges…' },
];

const OUTCOME_IDS = new Set(SALES_OUTCOMES.map((o) => o.id));

export function normalizeOutcomeId(raw) {
  const s = String(raw || '').trim();
  if (OUTCOME_LEGACY_ALIASES[s]) return OUTCOME_LEGACY_ALIASES[s];
  if (OUTCOME_IDS.has(s)) return s;
  return 'meeting';
}

export function outcomeMeta(id) {
  const nid = normalizeOutcomeId(id);
  return SALES_OUTCOMES.find((o) => o.id === nid) || SALES_OUTCOMES[0];
}

function clampStrList(raw, { min = 0, softMax = 10 } = {}) {
  const arr = Array.isArray(raw) ? raw : [];
  const out = [];
  for (const item of arr) {
    const t = String(item || '').trim();
    if (!t) continue;
    out.push(t.slice(0, 500));
    if (out.length >= softMax) break;
  }
  while (out.length < min) out.push('');
  return out;
}

export function normalizeConversionConfig(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  return {
    yesMeans: String(o.yesMeans || '').trim().slice(0, 500),
    ctaUrl: String(o.ctaUrl || '').trim().slice(0, 2000),
    offerHints: String(o.offerHints || '').trim().slice(0, 2000),
  };
}

export function normalizeQualificationConfig(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const checklist = clampStrList(o.checklist, { softMax: 10 }).filter(Boolean);
  return { checklist: checklist.length ? checklist : [''] };
}

export function normalizeInsightConfig(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const topics = clampStrList(o.topics, { softMax: 10 }).filter(Boolean);
  return { topics: topics.length ? topics : [''] };
}

export function normalizeIntroductionConfig(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  return {
    want: String(o.want || '').trim().slice(0, 500),
    realIntroHint: String(o.realIntroHint || '').trim().slice(0, 500),
  };
}

const BLOCK_TYPES = new Set(CUSTOM_BLOCK_TYPES.map((b) => b.id));

export function normalizeCustomBlock(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const type = BLOCK_TYPES.has(o.type) ? o.type : 'llm_condition';
  const joinWithPrevious = o.joinWithPrevious === 'or' ? 'or' : 'and';
  const base = { type, joinWithPrevious };
  if (type === 'after_nth_inbound' || type === 'after_nth_outbound') {
    const n = Math.max(1, Math.min(20, Number(o.n) || 2));
    return { ...base, n };
  }
  if (type === 'message_contains') {
    const phrases = clampStrList(o.phrases, { softMax: 20 }).filter(Boolean);
    const scope = o.scope === 'any' ? 'any' : 'inbound';
    return { ...base, phrases, scope };
  }
  if (type === 'no_reply_within') {
    const days = Math.max(1, Math.min(90, Number(o.days) || 14));
    return { ...base, days };
  }
  if (type === 'llm_condition') {
    return { ...base, prompt: String(o.prompt || '').trim().slice(0, 2000) };
  }
  return base;
}

export function normalizeCustomRuleList(raw) {
  const blocksIn = Array.isArray(raw?.blocks) ? raw.blocks : Array.isArray(raw) ? raw : [];
  const blocks = blocksIn.map(normalizeCustomBlock);
  return { blocks };
}

export function normalizeCustomConfig(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  return {
    active: normalizeCustomRuleList(o.active),
    lost: normalizeCustomRuleList(o.lost),
  };
}

export function defaultOutcomeConfigs() {
  return {
    conversion: normalizeConversionConfig(),
    qualification: normalizeQualificationConfig(),
    insight: normalizeInsightConfig(),
    introduction: normalizeIntroductionConfig(),
    custom: normalizeCustomConfig(),
  };
}

/** Normalize outcome-specific fields on a sales_policy object. */
export function normalizeOutcomeFields(raw = {}) {
  const outcome = normalizeOutcomeId(raw.outcome);
  const goalHeadline = String(raw.goalHeadline || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 72);
  return {
    outcome,
    goalHeadline,
    conversion: normalizeConversionConfig(raw.conversion),
    qualification: normalizeQualificationConfig(raw.qualification),
    insight: normalizeInsightConfig(raw.insight),
    introduction: normalizeIntroductionConfig(raw.introduction),
    custom: normalizeCustomConfig(raw.custom),
  };
}

export function validateOutcomeConfig(policy) {
  const outcome = normalizeOutcomeId(policy?.outcome);
  if (outcome === 'meeting') {
    return { ok: true, outcome };
  }
  if (outcome === 'conversion') {
    const yesMeans = String(policy?.conversion?.yesMeans || '').trim();
    if (!yesMeans) return { ok: false, outcome, error: 'Conversion requires “What yes means”' };
    return { ok: true, outcome };
  }
  if (outcome === 'qualification') {
    const items = (policy?.qualification?.checklist || []).map((s) => String(s || '').trim()).filter(Boolean);
    if (!items.length) return { ok: false, outcome, error: 'Qualification needs at least one checklist point' };
    return { ok: true, outcome };
  }
  if (outcome === 'insight') {
    const items = (policy?.insight?.topics || []).map((s) => String(s || '').trim()).filter(Boolean);
    if (!items.length) return { ok: false, outcome, error: 'Insight needs at least one topic/point' };
    return { ok: true, outcome };
  }
  if (outcome === 'introduction') {
    if (!String(policy?.introduction?.want || '').trim()) {
      return { ok: false, outcome, error: 'Introduction requires who/what you want' };
    }
    return { ok: true, outcome };
  }
  if (outcome === 'custom') {
    const activeBlocks = policy?.custom?.active?.blocks || [];
    if (!activeBlocks.length) {
      return { ok: false, outcome, error: 'Custom needs at least one Active rule block' };
    }
    for (const b of activeBlocks) {
      if (b.type === 'message_contains' && !(b.phrases || []).length) {
        return { ok: false, outcome, error: 'Active “Message contains” needs at least one phrase' };
      }
      if (b.type === 'llm_condition' && !String(b.prompt || '').trim()) {
        return { ok: false, outcome, error: 'Active “AI judges” needs a criterion' };
      }
    }
    for (const b of policy?.custom?.lost?.blocks || []) {
      if (b.type === 'message_contains' && !(b.phrases || []).length) {
        return { ok: false, outcome, error: 'Lost “Message contains” needs at least one phrase' };
      }
      if (b.type === 'llm_condition' && !String(b.prompt || '').trim()) {
        return { ok: false, outcome, error: 'Lost “AI judges” needs a criterion' };
      }
    }
    return { ok: true, outcome };
  }
  return { ok: true, outcome };
}

function formatCustomBlocksForPrompt(label, list) {
  const blocks = list?.blocks || [];
  if (!blocks.length) return `${label}: (none)`;
  const parts = blocks.map((b, i) => {
    const join = i === 0 ? '' : ` ${String(b.joinWithPrevious || 'and').toUpperCase()} `;
    let desc = b.type;
    if (b.type === 'after_nth_inbound' || b.type === 'after_nth_outbound') desc += ` N=${b.n || 2}`;
    if (b.type === 'message_contains') desc += ` [${(b.phrases || []).join(' | ')}] (${b.scope || 'inbound'})`;
    if (b.type === 'no_reply_within') desc += ` ${b.days || 14}d`;
    if (b.type === 'llm_condition') desc += `: ${b.prompt || ''}`;
    return `${join}${desc}`;
  });
  return `${label}: ${parts.join('')}`;
}

/**
 * Extra lines injected into Sales reply block for the selected outcome.
 */
export function buildOutcomeReplyRules(policy) {
  const outcome = normalizeOutcomeId(policy?.outcome);
  const meta = outcomeMeta(outcome);
  const lines = [
    `Primary outcome: ${meta.label} (\`${meta.id}\`).`,
    `Active ✅ ONLY when this outcome is clearly achieved (${meta.hint}).`,
    'Use intent=won (legacy book also accepted) for Active; lost for Lost❌; continue/hold stay Conversation 💬.',
    'Soft interest, maybe later, or still exploring → continue (not Active).',
  ];

  if (outcome === 'meeting') {
    const bookingComplete = !!policy?.bookingComplete;
    lines.push(
      bookingComplete
        ? 'meeting: offer ONLY times from the Booking offers block (lead TZ). Soft yes-to-call ≠ Active. intent=won + booked_slot_id after they accept a listed slot → Active. Meet/calendar link only if provided.'
        : 'meeting: host schedule incomplete — ask for THEIR availability; never invent clock times; do not set Active.'
    );
  } else if (outcome === 'conversion') {
    const c = normalizeConversionConfig(policy?.conversion);
    lines.push(`conversion: Active ONLY on explicit yes to: "${c.yesMeans || '(not set)'}".`);
    if (c.ctaUrl) lines.push(`You may share this CTA URL only: ${c.ctaUrl}`);
    if (c.offerHints) lines.push(`Offer/CTA hints: ${c.offerHints}`);
    lines.push('Questions about price/terms without commit → continue. Refusal / never / unsubscribe → lost.');
  } else if (outcome === 'qualification') {
    const items = (policy?.qualification?.checklist || []).map((s) => String(s).trim()).filter(Boolean);
    lines.push('qualification: Active ONLY when ALL checklist points are answered by the lead in-thread:');
    items.forEach((it, i) => lines.push(`  ${i + 1}. ${it}`));
    lines.push('Partial answers → continue. Refusal / clear non-fit → lost.');
  } else if (outcome === 'insight') {
    const topics = (policy?.insight?.topics || []).map((s) => String(s).trim()).filter(Boolean);
    lines.push('insight: Active ONLY when the lead gave a substantive on-topic answer to these points (you decide substance; one-word/polite non-answers ≠ Active):');
    topics.forEach((it, i) => lines.push(`  ${i + 1}. ${it}`));
    lines.push('Agreed to help but no real answer yet → continue. Refusal / wrong persona → lost.');
  } else if (outcome === 'introduction') {
    const intro = normalizeIntroductionConfig(policy?.introduction);
    lines.push(`introduction: want = "${intro.want || '(not set)'}".`);
    lines.push(
      intro.realIntroHint
        ? `Real intro means: ${intro.realIntroHint}`
        : 'Real intro means a concrete person/channel identifier or clear commit to introduce/mention.'
    );
    lines.push('"I will think who" / send kit first → continue. Refuse / know nobody → lost.');
  } else if (outcome === 'custom') {
    const custom = normalizeCustomConfig(policy?.custom);
    lines.push('custom: follow operator Active/Lost rule blocks. Prefer structural triggers over soft guesses.');
    lines.push(formatCustomBlocksForPrompt('Active rules', custom.active));
    lines.push(formatCustomBlocksForPrompt('Lost rules', custom.lost));
    lines.push('If an llm_condition block applies, judge that criterion strictly. Unsubscribe/hostile → lost even if not listed.');
  } else {
    lines.push('Never invent meeting times unless the outcome requires it.');
  }
  return lines;
}

function isWonIntent(intent) {
  const i = String(intent || '').toLowerCase();
  return i === 'won' || i === 'book';
}

function messageHaystack(ctx, scope = 'inbound') {
  const inbound = String(ctx?.lastInbound || ctx?.inbound || '').toLowerCase();
  const outbound = String(ctx?.lastOutbound || ctx?.outbound || '').toLowerCase();
  const thread = String(ctx?.thread || '').toLowerCase();
  if (scope === 'any') return `${inbound}\n${outbound}\n${thread}`;
  return inbound || thread;
}

function evalCustomBlock(block, ctx = {}) {
  const type = block?.type;
  const inboundCount = Number(ctx.inboundCount) || 0;
  const outboundCount = Number(ctx.outboundCount) || 0;
  const daysSinceOutbound = ctx.daysSinceOutbound != null ? Number(ctx.daysSinceOutbound) : null;

  if (type === 'after_first_outbound') return outboundCount >= 1;
  if (type === 'after_first_inbound') return inboundCount >= 1;
  if (type === 'after_nth_outbound') return outboundCount >= (Number(block.n) || 2);
  if (type === 'after_nth_inbound') return inboundCount >= (Number(block.n) || 2);
  if (type === 'no_reply_within') {
    if (daysSinceOutbound == null) return false;
    return daysSinceOutbound >= (Number(block.days) || 14) && inboundCount < 1;
  }
  if (type === 'message_contains') {
    const hay = messageHaystack(ctx, block.scope || 'inbound');
    const phrases = (block.phrases || []).map((p) => String(p).toLowerCase()).filter(Boolean);
    if (!phrases.length) return false;
    return phrases.some((p) => hay.includes(p));
  }
  if (type === 'llm_condition') {
    // Structural evaluate cannot judge LLM blocks; leave to model + soft enforce.
    return ctx.llmBlockResults?.[block.prompt] === true;
  }
  return false;
}

function evalCustomRuleList(list, ctx = {}) {
  const blocks = list?.blocks || [];
  if (!blocks.length) return false;
  let acc = null;
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const val = evalCustomBlock(b, ctx);
    if (i === 0) {
      acc = val;
      continue;
    }
    const join = b.joinWithPrevious === 'or' ? 'or' : 'and';
    acc = join === 'or' ? acc || val : acc && val;
  }
  return !!acc;
}

/**
 * Evaluate custom Active/Lost trees.
 * @returns {'active'|'lost'|'continue'}
 */
export function evaluateCustomOutcome(custom, ctx = {}) {
  const cfg = normalizeCustomConfig(custom);
  // Safety: unsubscribe / hostile markers in inbound always Lost
  const hay = messageHaystack(ctx, 'inbound');
  if (/\bunsubscribe\b|\bstop messaging\b|\bleave me alone\b|\bgo away\b|\breport\b/i.test(hay)) {
    return 'lost';
  }
  if (evalCustomRuleList(cfg.lost, ctx)) return 'lost';
  if (evalCustomRuleList(cfg.active, ctx)) return 'active';
  return 'continue';
}

/** True if custom Active rules fire right after the first ice outbound (handoff). */
export function customWantsActiveAfterFirstOutbound(custom) {
  return (
    evaluateCustomOutcome(custom, {
      outboundCount: 1,
      inboundCount: 0,
      daysSinceOutbound: 0,
      lastInbound: '',
      thread: '',
    }) === 'active'
  );
}

/**
 * Server-side gate for reply decisions based on outcome.
 */
export function enforceOutcomeDecision(decision, policy, ctx = {}) {
  const outcome = normalizeOutcomeId(policy?.outcome);
  let out = { ...decision };
  const intent = String(out.intent || '').toLowerCase();

  // Normalize legacy book → won
  if (intent === 'book') out.intent = 'won';

  if (outcome === 'meeting') {
    // enforceBookACallDecision still speaks "book"; map around it
    const bridged = {
      ...out,
      intent: isWonIntent(out.intent) ? 'book' : out.intent,
    };
    const gated = enforceBookACallDecision(bridged, {
      offers: ctx.offers || [],
      meetUrl: ctx.meetUrl || '',
      calendarAddUrl: ctx.calendarAddUrl || '',
    });
    if (String(gated.intent).toLowerCase() === 'book') gated.intent = 'won';
    return gated;
  }

  if (outcome === 'custom') {
    const verdict = evaluateCustomOutcome(policy?.custom, {
      ...ctx,
      llmBlockResults: ctx.llmBlockResults,
    });
    if (verdict === 'lost') {
      out.intent = 'lost';
      out.status = 'Lost❌';
      return out;
    }
    if (verdict === 'active') {
      out.intent = 'won';
      out.status = 'Active ✅';
      return out;
    }
    // Structural continue: do not trust LLM Active without structural pass unless only llm_condition blocks
    const activeBlocks = policy?.custom?.active?.blocks || [];
    const onlyLlm = activeBlocks.length && activeBlocks.every((b) => b.type === 'llm_condition');
    if (!onlyLlm && isWonIntent(out.intent)) {
      out.intent = 'continue';
      out.status = 'Conversation 💬';
      out.reason = out.reason
        ? `${out.reason} | won deferred (custom rules not met)`
        : 'won deferred (custom rules not met)';
    }
    if (out.status === 'Active ✅' && !isWonIntent(out.intent) && !onlyLlm) {
      out.status = 'Conversation 💬';
    }
    return out;
  }

  // Soft outcomes: trust LLM but never keep Active without won/lost intent consistency
  if (isWonIntent(out.intent)) {
    out.intent = 'won';
    out.status = 'Active ✅';
  } else if (intent === 'lost') {
    out.status = 'Lost❌';
  } else if (out.status === 'Active ✅') {
    out.status = 'Conversation 💬';
    out.intent = 'continue';
  }
  return out;
}
