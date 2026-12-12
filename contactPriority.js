/**
 * Channel contact priority — layout link / extra_links / email / contact_channel
 * from sidebar order (CHANNEL_CONTACT_ORDER). Profile URLs may become primary
 * Link; email/phone/messengers stay in their fields but can win contact_channel.
 * Channels with session/passcode problems are skipped until healthy again.
 */
import fs from 'fs';
import path from 'path';
import {
  canonicalInstagramProfileUrl,
  canonicalXProfileUrl,
  channelFromUrl,
} from './leadChannel.js';
import { absoluteUrl, collectExtraLinks, linkKind } from './leadLinks.js';
import { dataRoot } from './dataRoot.js';

export const CHANNEL_CONTACT_IDS = [
  'linkedin',
  'x',
  'instagram',
  'email',
  'telegram',
  'whatsapp',
];

/** Profile hosts that can occupy CRM `link`. */
const PROFILE_CHANNELS = new Set(['linkedin', 'x', 'instagram']);

/** Methods we can mark as contact_channel (outbound preference). */
const CONTACTABLE = new Set([
  'linkedin',
  'x',
  'instagram',
  'email',
  'telegram',
  'whatsapp',
  'phone',
]);

const DEFAULT_ORDER = [...CHANNEL_CONTACT_IDS];

function readJsonSafe(file) {
  try {
    if (!fs.existsSync(file)) return null;
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * Channels that currently cannot be used for contact/enrich ranking
 * (dead session, chat passcode required, etc.). Drag order may still list them.
 */
export function detectBlockedContactChannels(root = dataRoot()) {
  const blocked = new Set();
  const li = readJsonSafe(path.join(root, 'session_status.json'));
  if (li && li.ok === false) blocked.add('linkedin');

  const xPin = readJsonSafe(path.join(root, 'x_passcode_state.json'));
  if (xPin && xPin.needsPasscode) blocked.add('x');
  const xSess = readJsonSafe(path.join(root, 'x_session_status.json'));
  if (xSess && xSess.ok === false) blocked.add('x');

  const ig = readJsonSafe(path.join(root, 'ig_session_status.json'));
  if (ig && ig.ok === false) blocked.add('instagram');

  const tg = readJsonSafe(path.join(root, 'tg_session_status.json'));
  if (tg && tg.ok === false) blocked.add('telegram');

  const wa = readJsonSafe(path.join(root, 'wa_session_status.json'));
  if (wa && wa.ok === false) blocked.add('whatsapp');

  return [...blocked];
}

/** Sidebar order with unhealthy channels removed (re-numbered gaps closed). */
export function healthyChannelContactOrder(env = process.env, root = dataRoot()) {
  const blocked = new Set(detectBlockedContactChannels(root));
  return channelContactOrderFromEnv(env).filter((id) => !blocked.has(id));
}

export function parseChannelContactOrder(raw) {
  const allowed = new Set(CHANNEL_CONTACT_IDS);
  const parts = String(raw || '')
    .split(/[,;\s]+/)
    .map((s) => s.trim().toLowerCase())
    .filter((id) => allowed.has(id));
  const out = [];
  for (const id of parts) if (!out.includes(id)) out.push(id);
  for (const id of DEFAULT_ORDER) if (!out.includes(id)) out.push(id);
  return out;
}

export function channelContactOrderFromEnv(env = process.env) {
  return parseChannelContactOrder(env.CHANNEL_CONTACT_ORDER || '');
}

export function normalizeContactChannel(raw) {
  const s = String(raw || '')
    .trim()
    .toLowerCase();
  if (CONTACTABLE.has(s)) return s;
  if (s === 'twitter') return 'x';
  return '';
}

function canonicalLinkedIn(url) {
  const u = String(url || '').trim();
  if (!u) return '';
  const m = u.match(/linkedin\.com\/in\/([^/?#]+)/i);
  if (!m) return absoluteUrl(u) || '';
  return `https://www.linkedin.com/in/${decodeURIComponent(m[1]).replace(/\/$/, '')}/`;
}

function profileUrlForChannel(channel, url) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  if (channel === 'linkedin') return canonicalLinkedIn(raw);
  if (channel === 'x') return canonicalXProfileUrl(raw) || '';
  if (channel === 'instagram') return canonicalInstagramProfileUrl(raw) || '';
  return absoluteUrl(raw) || '';
}

/**
 * Pull channel URLs / contact values from a lead row + optional fresh discoveries.
 */
export function discoverChannelsFromLead(lead = {}, extra = {}) {
  const found = {
    linkedin: '',
    x: '',
    instagram: '',
    email: String(extra.email ?? lead.email ?? '').trim(),
    telegram: '',
    whatsapp: '',
    phone: '',
    websites: [],
  };

  const considerUrl = (raw) => {
    const url = absoluteUrl(raw) || String(raw || '').trim();
    if (!url) return;
    const ch = channelFromUrl(url) || linkKind(url);
    if (ch === 'linkedin' && !found.linkedin) found.linkedin = profileUrlForChannel('linkedin', url);
    else if (ch === 'x' && !found.x) found.x = profileUrlForChannel('x', url);
    else if (ch === 'instagram' && !found.instagram) {
      found.instagram = profileUrlForChannel('instagram', url);
    } else if (ch === 'telegram' && !found.telegram) found.telegram = url;
    else if (ch === 'whatsapp' && !found.whatsapp) found.whatsapp = url;
    else if (ch === 'website' || ch === 'github' || ch === 'youtube' || ch === 'facebook') {
      found.websites.push(url);
    }
  };

  considerUrl(lead.url || lead.link);
  for (const item of lead.extraLinks || lead.extra_links || []) {
    considerUrl(typeof item === 'string' ? item : item?.url);
  }
  for (const u of extra.urls || []) considerUrl(u);
  for (const u of extra.linkCandidates || []) considerUrl(u);

  if (extra.linkedin) found.linkedin = profileUrlForChannel('linkedin', extra.linkedin) || found.linkedin;
  if (extra.x) found.x = profileUrlForChannel('x', extra.x) || found.x;
  if (extra.instagram) {
    found.instagram = profileUrlForChannel('instagram', extra.instagram) || found.instagram;
  }
  if (extra.telegram) found.telegram = String(extra.telegram).trim() || found.telegram;
  if (extra.whatsapp) found.whatsapp = String(extra.whatsapp).trim() || found.whatsapp;
  if (extra.phone) found.phone = String(extra.phone).trim() || found.phone;

  const app = String(lead.messengerApp || lead.messenger_app || '').toLowerCase();
  const val = String(lead.messengerValue || lead.messenger_value || '').trim();
  if (val) {
    if (app === 'telegram' && !found.telegram) found.telegram = val;
    else if (app === 'whatsapp' && !found.whatsapp) found.whatsapp = val;
    else if (app === 'phone' && !found.phone) found.phone = val;
    else if (!app && !found.phone) found.phone = val;
  }

  if (extra.email) found.email = String(extra.email).trim();
  return found;
}

function channelEnabled(id, enabled) {
  if (!enabled || typeof enabled !== 'object') return true;
  if (enabled[id] === false) return false;
  return true;
}

/**
 * Layout CRM fields from discovered channels + priority order.
 */
export function layoutLeadContacts({
  discovered,
  order = DEFAULT_ORDER,
  enabled = {},
  discoverySource = '',
  stickyContactChannel = '',
} = {}) {
  const d = discovered || {};
  const ord = parseChannelContactOrder((order || []).join(','));

  const profileByChannel = {
    linkedin: d.linkedin || '',
    x: d.x || '',
    instagram: d.instagram || '',
  };

  let link = '';
  const profileExtras = [];
  for (const id of ord) {
    if (!PROFILE_CHANNELS.has(id)) continue;
    if (!channelEnabled(id, enabled)) continue;
    const url = profileByChannel[id];
    if (!url) continue;
    if (!link) link = url;
    else profileExtras.push(url);
  }

  if (!link) {
    const srcCh = channelFromUrl(discoverySource) || '';
    link =
      profileUrlForChannel(srcCh, discoverySource) ||
      absoluteUrl(discoverySource) ||
      d.linkedin ||
      d.x ||
      d.instagram ||
      '';
  }

  const websiteExtras = Array.isArray(d.websites) ? d.websites : [];
  const extraLinks = collectExtraLinks([...profileExtras, ...websiteExtras], link);

  const email = String(d.email || '').trim().slice(0, 200);

  let messengerApp = '';
  let messengerValue = '';
  if (d.whatsapp) {
    messengerApp = 'whatsapp';
    messengerValue = String(d.whatsapp).trim().slice(0, 300);
  } else if (d.telegram) {
    messengerApp = 'telegram';
    messengerValue = String(d.telegram).trim().slice(0, 300);
  } else if (d.phone) {
    messengerApp = 'phone';
    messengerValue = String(d.phone).trim().slice(0, 300);
  }

  const hasContact = {
    linkedin: Boolean(profileByChannel.linkedin),
    x: Boolean(profileByChannel.x),
    instagram: Boolean(profileByChannel.instagram),
    email: Boolean(email),
    telegram: Boolean(d.telegram),
    whatsapp: Boolean(d.whatsapp),
    phone: Boolean(d.phone),
  };

  const sticky = normalizeContactChannel(stickyContactChannel);
  let contactChannel = sticky;
  if (!contactChannel) {
    for (const id of ord) {
      if (!CONTACTABLE.has(id)) continue;
      if (!channelEnabled(id, enabled)) continue;
      if (!hasContact[id]) continue;
      contactChannel = id;
      break;
    }
  }
  if (!contactChannel) contactChannel = channelFromUrl(link) || '';

  // Base Enrich follows the same sidebar priority, skipping contact-only channels.
  const enrichSourceUrl =
    pickEnrichUrlFromProfiles(profileByChannel, ord) ||
    absoluteUrl(discoverySource) ||
    link ||
    '';

  return {
    link,
    url: link,
    extraLinks,
    email,
    messengerApp,
    messengerValue,
    contactChannel,
    enrichSourceUrl,
  };
}

/** Profile channels that support basic Enrich (not email/TG/WA). */
/** Profile / messenger targets Enrich can scrape (Apify or live session). */
export const ENRICHABLE_CHANNELS = ['linkedin', 'x', 'instagram', 'telegram', 'whatsapp'];

function pickEnrichUrlFromProfiles(profileByChannel, order) {
  const ord = parseChannelContactOrder((order || []).join(','));
  for (const id of ord) {
    if (!ENRICHABLE_CHANNELS.includes(id)) continue;
    const url = profileByChannel?.[id];
    if (url) return url;
  }
  for (const id of ENRICHABLE_CHANNELS) {
    if (profileByChannel?.[id]) return profileByChannel[id];
  }
  return '';
}

/** All profile / contact URLs on a lead card (primary Link + extra_links). */
export function collectLeadProfileUrls(lead = {}) {
  const out = [];
  const push = (raw) => {
    const u = absoluteUrl(raw) || String(raw || '').trim();
    if (!u) return;
    if (!out.includes(u)) out.push(u);
  };
  push(lead.url || lead.link);
  for (const item of lead.extraLinks || lead.extra_links || []) {
    push(typeof item === 'string' ? item : item?.url);
  }
  return out;
}

/**
 * URL / messenger target for base Enrich / DeepResearch seed.
 * Walks CHANNEL_CONTACT_ORDER; picks first enrichable target on the card
 * (Link + extras + messenger telegram/whatsapp). Email alone is not enrichable.
 */
export function pickEnrichSourceUrl(lead = {}, env = process.env) {
  const urls = collectLeadProfileUrls(lead);
  const profileByChannel = {
    linkedin: '',
    x: '',
    instagram: '',
    telegram: '',
    whatsapp: '',
  };
  for (const u of urls) {
    const ch = channelFromUrl(u);
    if (ENRICHABLE_CHANNELS.includes(ch) && !profileByChannel[ch]) {
      profileByChannel[ch] = profileUrlForChannel(ch, u) || u;
    }
  }
  const discovered = discoverChannelsFromLead(lead, {});
  if (discovered.telegram && !profileByChannel.telegram) {
    profileByChannel.telegram = discovered.telegram;
  }
  if (discovered.whatsapp && !profileByChannel.whatsapp) {
    profileByChannel.whatsapp = discovered.whatsapp;
  } else if (discovered.phone && !profileByChannel.whatsapp) {
    // Phone-only cards can still hit WA Apify lookup
    profileByChannel.whatsapp = discovered.phone;
  }
  return (
    pickEnrichUrlFromProfiles(profileByChannel, healthyChannelContactOrder(env)) ||
    urls[0] ||
    discovered.telegram ||
    discovered.whatsapp ||
    discovered.phone ||
    ''
  );
}

/**
 * Build CRM patch from lead + discoveries. Respects sticky contact_channel
 * unless that channel is currently blocked (session/passcode problem).
 */
export function buildPriorityPatch(lead, extra = {}, env = process.env) {
  const blocked = new Set(detectBlockedContactChannels());
  let sticky = normalizeContactChannel(lead?.contactChannel || lead?.contact_channel || '');
  if (sticky && blocked.has(sticky)) sticky = '';
  const discovered = discoverChannelsFromLead(lead, extra);
  const order = healthyChannelContactOrder(env);
  const enabled = {
    linkedin: env.CHANNEL_LINKEDIN_ENABLED !== '0',
    x: env.CHANNEL_X_ENABLED === '1',
    instagram: env.CHANNEL_INSTAGRAM_ENABLED === '1',
    email: env.CHANNEL_EMAIL_ENABLED === '1',
    telegram: env.CHANNEL_TELEGRAM_ENABLED === '1',
    whatsapp: env.CHANNEL_WHATSAPP_ENABLED === '1',
  };
  const laid = layoutLeadContacts({
    discovered,
    order,
    enabled,
    discoverySource: lead?.url || lead?.link || '',
    stickyContactChannel: sticky,
  });

  const patch = {};
  if (laid.link && laid.link !== String(lead?.url || lead?.link || '').trim()) {
    if (!sticky) patch.url = laid.link;
  }
  if (!sticky && laid.contactChannel) patch.contactChannel = laid.contactChannel;
  if (laid.email && laid.email !== String(lead?.email || '').trim()) patch.email = laid.email;
  if (laid.extraLinks?.length) patch.extraLinks = laid.extraLinks;
  if (laid.messengerApp) {
    patch.messengerApp = laid.messengerApp;
    patch.messengerValue = laid.messengerValue;
  }
  return Object.keys(patch).length ? patch : null;
}

/** Outbound routing: sticky contact_channel, else host of link. */
export function resolveOutboundChannel(lead) {
  const sticky = normalizeContactChannel(lead?.contactChannel || lead?.contact_channel || '');
  if (sticky) return sticky;
  if (String(lead?.email || '').trim()) {
    // Email-only cards (no profile Link) still route outbound.
    const fromUrl = channelFromUrl(lead?.url || lead?.link || '');
    if (!fromUrl) return 'email';
  }
  return channelFromUrl(lead?.url || lead?.link || '') || null;
}

/** True if the card has any sendable contact (URL, email, or messenger). */
export function leadHasAnyContact(lead = {}) {
  if (String(lead.email || '').trim()) return true;
  if (String(lead.messengerValue || lead.messenger_value || '').trim()) return true;
  if (String(lead.url || lead.link || '').trim()) return true;
  for (const item of lead.extraLinks || lead.extra_links || []) {
    const u = String(typeof item === 'string' ? item : item?.url || '').trim();
    if (u) return true;
  }
  return false;
}

/**
 * Channels present on the lead card (for manual compose dropdown).
 * Does not filter by session health — UI / send path can disable broken ones.
 */
export function listLeadContactChannels(lead = {}) {
  const out = [];
  const seen = new Set();
  const push = (ch) => {
    const id = normalizeContactChannel(ch);
    if (!id || seen.has(id)) return;
    if (!CONTACTABLE.has(id) && id !== 'phone') return;
    seen.add(id);
    out.push(id);
  };
  for (const u of collectLeadProfileUrls(lead)) {
    push(channelFromUrl(u));
  }
  if (String(lead.email || '').trim()) push('email');
  const app = String(lead.messengerApp || lead.messenger_app || '')
    .trim()
    .toLowerCase();
  if (String(lead.messengerValue || lead.messenger_value || '').trim()) {
    if (app === 'whatsapp' || app === 'telegram' || app === 'phone') push(app);
    else push(channelFromUrl(lead.messengerValue) || 'telegram');
  }
  return out;
}

/** Notes already contain an outbound (manual or automation) — skip ice. */
export function leadNotesHaveOutbound(notesOrLead) {
  const notes =
    typeof notesOrLead === 'string'
      ? notesOrLead
      : String(notesOrLead?.notes || '');
  if (!notes.trim()) return false;
  return /outbound full:|ice sent|mode=ice_breaker|mode=manual|mode=reply|mode=closing/i.test(
    notes
  );
}
