const ICONS = {
  dashboard: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.75"/><path d="M12 12 L17.2 8.2" stroke="currentColor" stroke-width="1.85" stroke-linecap="round"/><circle cx="12" cy="12" r="1.55" fill="currentColor"/><path d="M6.2 15.8 A7.2 7.2 0 0 1 17.8 15.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/><path d="M7.1 14.6 A5.8 5.8 0 0 1 12 7.4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  crm: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="2.5" fill="#0A66C2"/><path fill="#fff" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
  email: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4caf50" d="M45 16.2 35 23.7V40h7c1.7 0 3-1.3 3-3V16.2z"/><path fill="#1e88e5" d="M3 16.2 13 23.7V40H6c-1.7 0-3-1.3-3-3V16.2z"/><path fill="#e53935" d="m35 11.2-11 8.25-11-8.25L12 17l1 6.7L24 32l11-8.3 1-6.5z"/><path fill="#c62828" d="M3 12.3V16.2l10 7.5V11.2L9.9 8.9C9.1 8.3 8.2 8 7.3 8 4.9 8 3 9.9 3 12.3z"/><path fill="#fbc02d" d="M45 12.3V16.2l-10 7.5V11.2l3.1-2.3c.8-.6 1.7-.9 2.6-.9 2.4 0 4.3 1.9 4.3 4.3z"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E7E9EA" d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#26A5E4" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#25D366" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2zm0 1.82c4.46 0 8.09 3.63 8.09 8.09 0 4.46-3.63 8.09-8.09 8.09-1.42 0-2.81-.37-4.02-1.07l-.29-.17-3.12.82.83-3.04-.19-.31a8.04 8.04 0 0 1-1.21-4.32c0-4.46 3.63-8.09 8.09-8.09zm4.58 10.47c-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="igGradNav" cx="0.3" cy="1.07" r="1.2"><stop offset="0" stop-color="#fdf497"/><stop offset="0.45" stop-color="#fd5949"/><stop offset="0.6" stop-color="#d6249f"/><stop offset="0.9" stop-color="#285AEB"/></radialGradient></defs><rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="url(#igGradNav)"/><circle cx="12" cy="12" r="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="#fff"/></svg>',
  deepResearch: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.7"/><path d="M16.2 16.2 21 21" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M8.2 11h5.6M11 8.2v5.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".85"/></svg>',
  channels: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="3" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.7"/><rect x="13" y="13" width="8" height="8" rx="2" stroke="currentColor" stroke-width="1.7"/></svg>',
  google: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.2-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.3 4.2-4.1 5.6l6.2 5.2C40.2 35.8 44 30.4 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>',
  chrome: '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="haloChromeRed" x1="3.2173" y1="15" x2="44.7812" y2="15" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d93025"/><stop offset="1" stop-color="#ea4335"/></linearGradient><linearGradient id="haloChromeYellow" x1="20.7219" y1="47.6791" x2="41.5039" y2="11.6837" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fcc934"/><stop offset="1" stop-color="#fbbc04"/></linearGradient><linearGradient id="haloChromeGreen" x1="26.5981" y1="46.5015" x2="5.8161" y2="10.506" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1e8e3e"/><stop offset="1" stop-color="#34a853"/></linearGradient></defs><circle cx="24" cy="24" r="12" fill="#fff"/><path d="M24,12H44.7812a23.9939,23.9939,0,0,0-41.5639.0029L13.6079,30l.0093-.0024A11.9852,11.9852,0,0,1,24,12Z" fill="url(#haloChromeRed)"/><circle cx="24" cy="24" r="9.5" fill="#1a73e8"/><path d="M34.3913,30.0029,24.0007,48A23.994,23.994,0,0,0,44.78,12.0031H23.9989l-.0025.0093A11.985,11.985,0,0,1,34.3913,30.0029Z" fill="url(#haloChromeYellow)"/><path d="M13.6086,30.0031,3.218,12.006A23.994,23.994,0,0,0,24.0025,48L34.3931,30.0029l-.0067-.0068a11.9852,11.9852,0,0,1-20.7778.007Z" fill="url(#haloChromeGreen)"/></svg>',
  integrations: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12.65 10A5.99 5.99 0 0 0 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.99 5.99 0 0 0 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>',
  profile: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.03 7.03 0 0 0-1.63-.94l-.36-2.54A.5.5 0 0 0 13.9 2h-3.8a.5.5 0 0 0-.49.42l-.36 2.54c-.59.24-1.13.55-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.48a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94L2.83 14.52a.5.5 0 0 0-.12.64l1.92 3.32c.14.24.43.34.68.24l2.39-.96c.5.39 1.04.7 1.63.94l.36 2.54c.05.24.25.42.49.42h3.8c.24 0 .44-.18.49-.42l.36-2.54c.59-.24 1.13-.55 1.63-.94l2.39.96c.25.1.54 0 .68-.24l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"/></svg>',
  billing: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>',
  general: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.25" fill="none" stroke="currentColor" stroke-width="1.75"/><circle cx="12" cy="9" r="3.1" fill="currentColor"/><path fill="currentColor" d="M6.4 18.1c1.45-2.35 3.35-3.45 5.6-3.45s4.15 1.1 5.6 3.45C16 19.15 14.1 19.75 12 19.75s-4-.6-5.6-1.65z"/></svg>',
  admin: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 3.18 6 2.67v4.6c0 3.9-2.5 7.54-6 8.86-3.5-1.32-6-4.96-6-8.86v-4.6l6-2.67zM11 7v2h2V7h-2zm0 4v6h2v-6h-2z"/></svg>',
  brain: '<svg class="nav-brain-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.142 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.142 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M14 15a2 2 0 0 0-4-.01"/><path d="M9.5 9.5c.5-.5 1.2-.8 2-.8"/><path d="M14.5 9.5c-.5-.5-1.2-.8-2-.8"/></svg>',
  /** Transparent-bg Notion mark (from user asset); inverted via CSS on dark UI */
  notionImg: '<img src="/notion-icon.png" alt="" class="notion-btn-icon" width="14" height="14" />',
  supabase: '<svg class="supabase-btn-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M13.4 2.1c.4-.7 1.5-.4 1.5.4v7.2h6.2c.8 0 1.2 1 .6 1.5l-10.1 10.7c-.4.5-1.3.1-1.2-.5l1.1-7h-6.3c-.8 0-1.2-1-.6-1.5L13.4 2.1z"/></svg>',
  faq: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"/></svg>',
};
const LEADS_PER_CYCLE_LABEL = 'Connection invites per Stage A';
/** Listing URL from the Chrome Web Store developer console (unlisted items are not searchable). */
const HALO_CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/halo-session-sync/cgbjcifpmebahlljeahogglleianiemh';

function haloExtensionInstalled() {
  return document.documentElement.dataset.haloSessionSync === '1';
}

function isMobileBrowser() {
  try {
    if (typeof navigator === 'undefined') return false;
    if (/Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '')) {
      return true;
    }
    // iPadOS desktop UA + touch
    if (navigator.maxTouchPoints > 1 && /Macintosh/i.test(navigator.userAgent || '')) return true;
    if (window.matchMedia?.('(max-width: 820px) and (pointer: coarse)').matches) return true;
  } catch {
    /* ignore */
  }
  return false;
}

function openHaloExtension(platform) {
  const p = String(platform || '').trim() || null;
  try {
    document.dispatchEvent(new CustomEvent('halo-open-extension', { detail: { platform: p } }));
  } catch {
    /* ignore */
  }
  try {
    window.postMessage({ type: 'halo-open-extension', platform: p, source: 'halo-dashboard' }, '*');
  } catch {
    /* ignore */
  }
}

function parseExtVersion(v) {
  return String(v || '0')
    .split('.')
    .map((n) => parseInt(n, 10) || 0);
}

function extVersionAtLeast(ver, need) {
  const a = parseExtVersion(ver);
  const b = parseExtVersion(need);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] || 0;
    const y = b[i] || 0;
    if (x !== y) return x > y;
  }
  return true;
}

function bindExtensionPromo(platform) {
  const btn = document.getElementById('halo-ext-open');
  if (!btn) return;
  btn.onclick = () => {
    const ver = document.documentElement.dataset.haloExtVersion || '';
    if (ver && !extVersionAtLeast(ver, '1.3.8')) {
      toast(
        `Dashboard sees HALO v${ver}. Upload 1.3.8 zip to the same Chrome Web Store listing (in-place update), or Reload the unpacked build until Version is 1.3.8.`,
        true
      );
      return;
    }
    openHaloExtension(platform);
    toast('Look for the HALO icon (green dot) in the toolbar — or a small window top-right. Pin it via the puzzle menu.');
  };
}

function extensionPromoCard(opts = {}) {
  // Chrome extensions cannot be installed from phone browsers.
  if (isMobileBrowser()) return '';
  const installed = haloExtensionInstalled();
  const store = String(HALO_CHROME_STORE_URL || '').trim();
  const platform = String(opts.platform || '').trim();
  const ver = document.documentElement.dataset.haloExtVersion || '';
  const stale = installed && ver && !extVersionAtLeast(ver, '1.3.8');
  const cta = installed
    ? `<div class="li-ext-actions">
        <button type="button" class="btn primary" id="halo-ext-open"${platform ? ` data-ext-platform="${escapeAttr(platform)}"` : ''}>Open extension</button>
        <p class="li-ext-thanks muted">${stale
          ? `Detected v${escapeHtml(ver)} — Instagram needs 1.3.8. Update the same Chrome Web Store listing (upload new zip — overwrites in place), then check Version on chrome://extensions.`
          : `Installed${ver ? ` · v${escapeHtml(ver)}` : ''}. Chrome may open a top-right window (toolbar popup is blocked from web pages).`}</p>
      </div>`
    : store
      ? `<a class="g-store-btn" href="${escapeAttr(store)}" target="_blank" rel="noopener noreferrer">${ICONS.chrome}<span>Add to Chrome</span></a>`
      : `<a class="g-store-btn" href="https://chromewebstore.google.com/search/HALO%20Session%20Sync" target="_blank" rel="noopener noreferrer">${ICONS.chrome}<span>Add to Chrome</span></a>`;
  return `<div class="card li-ext-card" id="halo-ext-card">
    <div class="li-ext-row">
      <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.google}</span>
      <div>
        <h3>HALO Session Sync</h3>
        <p class="muted card-lead">${installed
          ? stale
            ? 'An older HALO build is still active in this browser. Disable it before syncing Instagram.'
            : 'Extension detected. Open it (or click the toolbar icon) to sync this channel.'
          : 'Sync this channel from Chrome in one click. Password sign-in stays available.'}</p>
      </div>
    </div>
    ${cta}
  </div>`;
}

const CHANNEL_DEFS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    kind: 'full',
    kindLabel: 'Find + contact',
    ready: true,
  },
  {
    id: 'x',
    label: 'X',
    kind: 'full',
    kindLabel: 'Find + contact',
    ready: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    kind: 'full',
    kindLabel: 'Find + contact',
    ready: true,
  },
  {
    id: 'email',
    label: 'Email',
    kind: 'contact',
    kindLabel: 'Contact only',
    ready: true,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    kind: 'contact',
    kindLabel: 'Contact only',
    ready: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    kind: 'contact',
    kindLabel: 'Contact only',
    ready: true,
  },
];

const NAV = [
  { id: 'dashboard', label: 'Dashboard', title: 'Overview, stages, channels' },
  { id: 'crm', label: 'CRM', title: 'Pipeline, leads, and CRM backend' },
  { id: 'channels', label: 'Channels', title: 'All communication channels' },
  { id: 'linkedin', label: 'LinkedIn', title: 'LinkedIn channel settings and session', channel: true },
  { id: 'instagram', label: 'Instagram', title: 'Instagram channel session', channel: true },
  { id: 'email', label: 'Email', title: 'Email channel — connect Gmail', channel: true },
  { id: 'x', label: 'X', title: 'X channel session', channel: true },
  { id: 'telegram', label: 'Telegram', title: 'Telegram Web session', channel: true },
  { id: 'whatsapp', label: 'WhatsApp', title: 'WhatsApp Web session', channel: true },
  { id: 'profile', label: 'Settings', title: 'Account, billing, and integrations' },
  { id: 'brain', label: 'Brain', title: 'Sales Brain — master prompt and strategy analysis' },
  { id: 'faq', label: 'FAQ', title: 'Setup guide and quick answers' },
];

const RECENT_CHANNELS_KEY = 'halo_recent_channels';
const RECENT_CHANNELS_MAX = 5;
const CHANNELS_COLLAPSED_KEY = 'halo_channels_collapsed';

function readChannelsCollapsed() {
  try {
    return localStorage.getItem(CHANNELS_COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
}

function writeChannelsCollapsed(on) {
  try {
    localStorage.setItem(CHANNELS_COLLAPSED_KEY, on ? '1' : '0');
  } catch {
    /* ignore */
  }
}

function readRecentChannels() {
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_CHANNELS_KEY) || '[]');
    const allowed = new Set(CHANNEL_DEFS.map((c) => c.id));
    return (Array.isArray(raw) ? raw : [])
      .map((id) => String(id || ''))
      .filter((id) => allowed.has(id))
      .slice(0, RECENT_CHANNELS_MAX);
  } catch {
    return [];
  }
}

function touchRecentChannel(id) {
  if (!CHANNEL_DEFS.some((c) => c.id === id)) return;
  const next = [id, ...readRecentChannels().filter((x) => x !== id)].slice(0, RECENT_CHANNELS_MAX);
  try {
    localStorage.setItem(RECENT_CHANNELS_KEY, JSON.stringify(next));
  } catch {
    /* ignore quota */
  }
}

let settings = null;
let counts = null;
let page = 'dashboard';
/** @type {{ email?: string, workspaceId?: string, role?: string, displayName?: string, userUnreadSupport?: boolean } | null} */
let haloMe = null;
/** Working copy of Book-a-call weekly schedule (Sales Brain). */
let brainBookingDraft = null;
const BOOKING_WEEK_DAYS = [
  { id: 'mon', label: 'Monday' },
  { id: 'tue', label: 'Tuesday' },
  { id: 'wed', label: 'Wednesday' },
  { id: 'thu', label: 'Thursday' },
  { id: 'fri', label: 'Friday' },
  { id: 'sat', label: 'Saturday' },
  { id: 'sun', label: 'Sunday' },
];
const BOOKING_TZ_OPTIONS = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Toronto',
  'Europe/London',
  'Europe/Berlin',
  'Europe/Kyiv',
  'Europe/Warsaw',
  'Asia/Dubai',
  'Asia/Singapore',
  'Australia/Sydney',
];
let revealed = {};
/** LLM key fields: true = show plaintext in the input */
let secretVisible = {};
let openIntegrationGroups = {};
/** Profile accordion: 'general' | 'integrations' | 'billing' | '' */
let openProfileTile = '';
const CRM_STATUSES = ['Lead😴', 'Conversation 💬', 'Active ✅', 'Lost❌'];
const CRM_STATUS_HINTS = {
  'Lead😴':
    'Invite sent and waiting to accept — or already accepted and still in enrich / ice-breaker before the first DM.',
  'Conversation 💬':
    'Ice-breaker already sent. Stage B watches replies and continues the thread here.',
  'Active ✅':
    'Sales outcome met (for example a call booked). Keep for won deals and handoff.',
  'Lost❌':
    'Closed out — not interested, silence follow-up, connect never accepted, or similar.',
};
const CRM_LOST_REASONS = [
  { id: 'not_interested', label: 'Not interested' },
  { id: 'wrong_person', label: 'Wrong person' },
  { id: 'no_budget', label: 'No budget' },
  { id: 'bad_timing', label: 'Bad timing' },
  { id: 'has_solution', label: 'Already has a solution' },
  { id: 'competitor', label: 'Went with competitor' },
  { id: 'unsubscribe', label: 'Asked to stop / unsubscribe' },
  { id: 'hostile', label: 'Hostile / rude' },
  { id: 'non_fit', label: 'Outside ICP / non-fit' },
  { id: 'no_reply', label: 'No reply (silence)' },
  { id: 'other', label: 'Other' },
];
const CRM_MESSENGER_APPS = [
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'telegram', label: 'Telegram' },
  { id: 'messenger', label: 'Messenger' },
  { id: 'viber', label: 'Viber' },
  { id: 'x', label: 'X' },
  { id: 'phone', label: 'Phone' },
];
const CRM_CARD_PROP_DEFS = [
  { id: 'link', label: 'Link' },
  { id: 'location', label: 'Location' },
  { id: 'email', label: 'Email' },
  { id: 'ice', label: 'Ice-breaker' },
  { id: 'leadScore', label: 'Lead score (kanban preview)' },
  { id: 'last', label: 'Last contact' },
  { id: 'body', label: 'Body' },
];
const CRM_FIELD_DEFS = [
  { id: 'name', label: 'Name', type: 'text' },
  { id: 'url', label: 'Link', type: 'text' },
  { id: 'location', label: 'Location', type: 'text' },
  { id: 'timezone', label: 'Timezone', type: 'text' },
  { id: 'email', label: 'Email', type: 'text' },
  { id: 'lostReason', label: 'Lost reason', type: 'text' },
  { id: 'status', label: 'Status', type: 'status' },
  { id: 'msg', label: 'Ice-breaker', type: 'text' },
  { id: 'leadScore', label: 'Lead score', type: 'number' },
  { id: 'processingAt', label: 'Last contact', type: 'date' },
  { id: 'notes', label: 'Conversation', type: 'text' },
];
const CRM_FILTER_OPS = {
  text: [
    { id: 'contains', label: 'Contains' },
    { id: 'not_contains', label: 'Does not contain' },
    { id: 'is', label: 'Is exactly' },
    { id: 'is_not', label: 'Is not' },
    { id: 'starts_with', label: 'Starts with' },
    { id: 'ends_with', label: 'Ends with' },
    { id: 'is_empty', label: 'Is empty' },
    { id: 'is_not_empty', label: 'Is not empty' },
  ],
  number: [
    { id: 'is', label: 'Is' },
    { id: 'gte', label: '≥' },
    { id: 'lte', label: '≤' },
    { id: 'is_empty', label: 'Is empty' },
    { id: 'is_not_empty', label: 'Is not empty' },
  ],
  status: [
    { id: 'is', label: 'Is' },
    { id: 'is_not', label: 'Is not' },
    { id: 'is_any_of', label: 'Is any of' },
    { id: 'is_none_of', label: 'Is none of' },
    { id: 'is_empty', label: 'Is empty' },
    { id: 'is_not_empty', label: 'Is not empty' },
  ],
  date: [
    { id: 'is', label: 'Is on' },
    { id: 'before', label: 'Is before' },
    { id: 'after', label: 'Is after' },
    { id: 'on_or_before', label: 'Is on or before' },
    { id: 'on_or_after', label: 'Is on or after' },
    { id: 'is_empty', label: 'Is empty' },
    { id: 'is_not_empty', label: 'Is not empty' },
    { id: 'within_last', label: 'Within last N days' },
    { id: 'older_than', label: 'More than N days ago' },
  ],
};
const CRM_CARD_PROPS_KEY = 'halo_crm_kanban_props';
const CRM_PINNED_KEY = 'halo_crm_pinned_ids';
const CRM_SORT_KEY = 'halo_crm_kanban_sort';
const CRM_FILTERS_KEY = 'halo_crm_kanban_filters';

function loadCrmCardProps() {
  const defaults = { link: true, location: true, email: false, ice: true, leadScore: false, last: false, body: false };
  try {
    const raw = JSON.parse(localStorage.getItem(CRM_CARD_PROPS_KEY) || '{}');
    return { ...defaults, ...raw };
  } catch {
    return defaults;
  }
}

function saveCrmCardProps(props) {
  try {
    localStorage.setItem(CRM_CARD_PROPS_KEY, JSON.stringify(props));
  } catch {
    /* ignore */
  }
}

function loadCrmPinnedIds() {
  try {
    const raw = JSON.parse(localStorage.getItem(CRM_PINNED_KEY) || '[]');
    return new Set(Array.isArray(raw) ? raw.map(String) : []);
  } catch {
    return new Set();
  }
}

function saveCrmPinnedIds(ids) {
  try {
    localStorage.setItem(CRM_PINNED_KEY, JSON.stringify([...ids]));
  } catch {
    /* ignore */
  }
}

function isCrmPinned(id) {
  return crmPinnedIds.has(String(id));
}

function toggleCrmPin(id) {
  const key = String(id);
  if (crmPinnedIds.has(key)) crmPinnedIds.delete(key);
  else crmPinnedIds.add(key);
  saveCrmPinnedIds(crmPinnedIds);
}

function loadCrmSort() {
  const defaults = {
    primary: { field: 'processingAt', dir: 'desc' },
    secondary: { field: 'name', dir: 'asc' },
    pinnedFirst: true,
  };
  try {
    const raw = JSON.parse(localStorage.getItem(CRM_SORT_KEY) || '{}');
    return {
      primary: { ...defaults.primary, ...(raw.primary || {}) },
      secondary: raw.secondary === null ? null : { ...defaults.secondary, ...(raw.secondary || {}) },
      pinnedFirst: raw.pinnedFirst !== false,
    };
  } catch {
    return defaults;
  }
}

function saveCrmSort(sort) {
  try {
    localStorage.setItem(CRM_SORT_KEY, JSON.stringify(sort));
  } catch {
    /* ignore */
  }
}

function loadCrmFilters() {
  try {
    const raw = JSON.parse(localStorage.getItem(CRM_FILTERS_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveCrmFilters(filters) {
  try {
    localStorage.setItem(CRM_FILTERS_KEY, JSON.stringify(filters));
  } catch {
    /* ignore */
  }
}

function crmFieldDef(fieldId) {
  return CRM_FIELD_DEFS.find((f) => f.id === fieldId) || CRM_FIELD_DEFS[0];
}

function crmLeadFieldValue(lead, fieldId) {
  if (!lead) return '';
  if (fieldId === 'url') return String(lead.url || '').trim();
  if (fieldId === 'location') return String(lead.location || '').trim();
  if (fieldId === 'timezone') return String(lead.timezone || '').trim();
  if (fieldId === 'email') return String(lead.email || '').trim();
  if (fieldId === 'lostReason') return String(lead.lostReason || '').trim();
  if (fieldId === 'msg') return String(lead.msg || '').trim();
  if (fieldId === 'notes') return String(lead.notes || '').trim();
  if (fieldId === 'processingAt') return lead.processingAt || '';
  if (fieldId === 'status') return String(lead.status || '').trim();
  if (fieldId === 'leadScore') {
    return lead.leadScore == null || lead.leadScore === '' ? '' : Number(lead.leadScore);
  }
  return String(lead.name || '').trim();
}

function crmFilterNeedsValue(op) {
  return !['is_empty', 'is_not_empty'].includes(op);
}

function crmDateOnly(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

function crmDaysAgo(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return (Date.now() - d.getTime()) / 86400000;
}

function crmEvaluateFilter(lead, rule) {
  if (!rule?.field || !rule?.op) return true;
  const def = crmFieldDef(rule.field);
  const raw = crmLeadFieldValue(lead, rule.field);
  const val = String(rule.value || '').trim();
  const lower = raw.toLowerCase();
  const valLower = val.toLowerCase();

  if (def.type === 'status') {
    const statuses = val.split(',').map((s) => s.trim()).filter(Boolean);
    if (rule.op === 'is_empty') return !raw;
    if (rule.op === 'is_not_empty') return Boolean(raw);
    if (rule.op === 'is') return raw === val;
    if (rule.op === 'is_not') return raw !== val;
    if (rule.op === 'is_any_of') return statuses.includes(raw);
    if (rule.op === 'is_none_of') return !statuses.includes(raw);
    return true;
  }

  if (def.type === 'date') {
    if (rule.op === 'is_empty') return !raw;
    if (rule.op === 'is_not_empty') return Boolean(raw);
    const days = Number(val);
    if (rule.op === 'within_last') return raw && !Number.isNaN(days) && crmDaysAgo(raw) <= days;
    if (rule.op === 'older_than') return raw && !Number.isNaN(days) && crmDaysAgo(raw) > days;
    const leadDay = crmDateOnly(raw);
    const ruleDay = val.slice(0, 10);
    if (!leadDay && rule.op !== 'is_empty') return false;
    if (rule.op === 'is') return leadDay === ruleDay;
    if (rule.op === 'before') return leadDay < ruleDay;
    if (rule.op === 'after') return leadDay > ruleDay;
    if (rule.op === 'on_or_before') return leadDay <= ruleDay;
    if (rule.op === 'on_or_after') return leadDay >= ruleDay;
    return true;
  }

  if (def.type === 'number') {
    if (rule.op === 'is_empty') return raw === '' || raw == null || Number.isNaN(Number(raw));
    if (rule.op === 'is_not_empty') return raw !== '' && raw != null && !Number.isNaN(Number(raw));
    const n = Number(raw);
    const target = Number(val);
    if (Number.isNaN(n) || Number.isNaN(target)) return false;
    if (rule.op === 'is') return n === target;
    if (rule.op === 'gte') return n >= target;
    if (rule.op === 'lte') return n <= target;
    return true;
  }

  if (rule.op === 'is_empty') return !raw;
  if (rule.op === 'is_not_empty') return Boolean(raw);
  if (rule.op === 'contains') return lower.includes(valLower);
  if (rule.op === 'not_contains') return !lower.includes(valLower);
  if (rule.op === 'is') return lower === valLower;
  if (rule.op === 'is_not') return lower !== valLower;
  if (rule.op === 'starts_with') return lower.startsWith(valLower);
  if (rule.op === 'ends_with') return lower.endsWith(valLower);
  return true;
}

function crmApplyLeadFilters(leads, filters = crmFilters) {
  const active = (filters || []).filter((r) => {
    if (!r.field || !r.op) return false;
    if (crmFilterNeedsValue(r.op) && !String(r.value || '').trim()) return false;
    return true;
  });
  if (!active.length) return leads;
  return leads.filter((lead) => active.every((rule) => crmEvaluateFilter(lead, rule)));
}

function crmCompareLeads(a, b, fieldId, dir) {
  const def = crmFieldDef(fieldId);
  const mul = dir === 'desc' ? -1 : 1;
  const av = crmLeadFieldValue(a, fieldId);
  const bv = crmLeadFieldValue(b, fieldId);

  if (def.type === 'date') {
    const at = av ? new Date(av).getTime() : 0;
    const bt = bv ? new Date(bv).getTime() : 0;
    if (!at && !bt) return 0;
    if (!at) return 1;
    if (!bt) return -1;
    return (at - bt) * mul;
  }
  if (def.type === 'number') {
    const an = av === '' || av == null || Number.isNaN(Number(av)) ? null : Number(av);
    const bn = bv === '' || bv == null || Number.isNaN(Number(bv)) ? null : Number(bv);
    if (an == null && bn == null) return 0;
    if (an == null) return 1;
    if (bn == null) return -1;
    return (an - bn) * mul;
  }

  if (def.type === 'status') {
    const ai = CRM_STATUSES.indexOf(av);
    const bi = CRM_STATUSES.indexOf(bv);
    const aIdx = ai === -1 ? 999 : ai;
    const bIdx = bi === -1 ? 999 : bi;
    return (aIdx - bIdx) * mul;
  }

  return String(av).localeCompare(String(bv), undefined, { sensitivity: 'base' }) * mul;
}

function crmSortLeadList(leads, sort = crmSort) {
  const list = [...leads];
  list.sort((a, b) => {
    if (sort.pinnedFirst) {
      const pa = isCrmPinned(a.id) ? 0 : 1;
      const pb = isCrmPinned(b.id) ? 0 : 1;
      if (pa !== pb) return pa - pb;
    }
    let cmp = crmCompareLeads(a, b, sort.primary.field, sort.primary.dir);
    if (cmp !== 0) return cmp;
    if (sort.secondary?.field) {
      cmp = crmCompareLeads(a, b, sort.secondary.field, sort.secondary.dir);
      if (cmp !== 0) return cmp;
    }
    return String(a.name || '').localeCompare(String(b.name || ''), undefined, { sensitivity: 'base' });
  });
  return list;
}

function crmProcessLeadList(leads) {
  return crmSortLeadList(crmApplyLeadFilters(leads));
}

function crmActiveFilterCount() {
  return crmFilters.filter((r) => r.field && r.op && (crmFilterNeedsValue(r.op) ? String(r.value || '').trim() : true)).length;
}

function crmSettingsBadgeHtml() {
  const n = crmActiveFilterCount();
  if (!n) return '';
  return `<span class="crm-settings-badge" title="${n} active filter(s)">${n}</span>`;
}

let crmViewMode = 'kanban';
let crmStatusFilter = '';
let crmSearchQ = '';
let crmPage = 1;
let crmLeads = [];
let crmTotal = 0;
let crmKanban = {};
let crmKanbanTotals = {};
let crmLoading = false;
let crmDrawerLead = null;
let crmDrawerTab = 'identity';
let crmSelectedIds = new Set();
let crmKanbanDragId = null;
let crmCardProps = loadCrmCardProps();
let crmPinnedIds = loadCrmPinnedIds();
let crmSort = loadCrmSort();
let crmFilters = loadCrmFilters();
let crmSettingsPanel = 'root';
let notifyOpen = false;
let notifications = { items: [], unread: 0 };
let linkedInLoginPoll = null;

const view = document.getElementById('view');
const titleEl = document.getElementById('page-title');
const subtitleEl = document.getElementById('page-subtitle');
const navEl = document.getElementById('nav');
const navBrainSlot = document.getElementById('nav-brain-slot');
const toastEl = document.getElementById('toast');
const bellBadge = document.getElementById('bell-badge');
const notifyPanel = document.getElementById('notify-panel');
const notifyBackdrop = document.getElementById('notify-backdrop');
const notifyList = document.getElementById('notify-list');
const topActions = document.querySelector('.top-actions');

function toast(msg, err = false, ms = 3200) {
  toastEl.textContent = msg;
  toastEl.classList.remove('err', 'warn', 'sticky');
  toastEl.classList.toggle('err', !!err);
  toastEl.classList.remove('hidden');
  clearTimeout(toast._t);
  if (ms > 0) toast._t = setTimeout(() => toastEl.classList.add('hidden'), ms);
}

function toastWarn(msg, ms = 0) {
  toastEl.textContent = msg;
  toastEl.classList.remove('err', 'hidden');
  toastEl.classList.add('warn');
  if (ms === 0) toastEl.classList.add('sticky');
  else toastEl.classList.remove('sticky');
  clearTimeout(toast._t);
  if (ms > 0) toast._t = setTimeout(() => toastEl.classList.add('hidden'), ms);
}

let linkedInChallengeAlerted = false;
/** Repair token for native captcha controls on the LinkedIn page. */
let linkedInActiveRepairToken = '';
/** Sticky: user already tapped I'm-not-a-robot in this Sign-in attempt. */
let linkedInCaptchaUserChecked = false;
let linkedInTitleFlash = null;
const LI_DOC_TITLE = () => document.title.replace(/^⚠\s*/, '').split(' · ')[0] || 'H.A.L.O.';

function browserNotify(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    new Notification(title, { body, tag: 'linkedin-signin-challenge', requireInteraction: true });
  } catch {
    /* ignore */
  }
}

function startLinkedInTitleAlert() {
  if (linkedInTitleFlash) return;
  const base = LI_DOC_TITLE();
  let on = false;
  linkedInTitleFlash = setInterval(() => {
    document.title = on ? base : '⚠ Approve in LinkedIn app';
    on = !on;
  }, 1100);
}

function stopLinkedInTitleAlert() {
  if (linkedInTitleFlash) clearInterval(linkedInTitleFlash);
  linkedInTitleFlash = null;
}

const LI_CHALLENGE_COPY = {
  app_approval: {
    title: 'Action required: approve in LinkedIn app',
    body: 'Open the LinkedIn app on your phone and tap Yes / Approve on the sign-in request. This page updates automatically — no need to sign in again.',
    toast: 'Open LinkedIn app → tap Approve on the sign-in request',
    notifyTitle: 'LinkedIn sign-in waiting',
    notifyBody: 'Tap Approve in your LinkedIn app now',
  },
  pin: {
    title: 'Verification code needed',
    body: 'Enter the 6-digit code LinkedIn asked for.',
    toast: 'Enter the verification code in the popup',
    notifyTitle: 'LinkedIn verification code',
    notifyBody: 'Enter the code LinkedIn requested',
  },
  pin_authenticator: {
    title: 'Authenticator code needed',
    body: 'Open Google Authenticator (or your verification app) and enter the 6-digit code below.',
    toast: 'Enter the code from your authenticator app',
    notifyTitle: 'LinkedIn authenticator code',
    notifyBody: 'Enter the 6-digit code from Google Authenticator',
  },
  pin_email: {
    title: 'Email code needed',
    body: 'LinkedIn emailed a code. Enter the 6-digit code below.',
    toast: 'Enter the code from your email',
    notifyTitle: 'LinkedIn email code',
    notifyBody: 'Enter the 6-digit code from your email',
  },
  pin_sms: {
    title: 'SMS code needed',
    body: 'LinkedIn texted a code to your phone. Enter the 6-digit code below.',
    toast: 'Enter the code from SMS',
    notifyTitle: 'LinkedIn SMS code',
    notifyBody: 'Enter the 6-digit code from SMS',
  },
  pin_email_sms: {
    title: 'Email or SMS code needed',
    body: 'LinkedIn sent a code by email or SMS. Enter the 6-digit code below.',
    toast: 'Enter the email/SMS code in the popup',
    notifyTitle: 'LinkedIn email/SMS code',
    notifyBody: 'Enter the code from email or SMS',
  },
  captcha: {
    title: 'Security check required',
    body: 'Confirm you’re not a robot below. If image tiles appear, tap the matching ones, then Verify.',
    toast: '', // no top toast — captcha lives entirely in the modal
    notifyTitle: 'LinkedIn security check',
    notifyBody: 'Complete I’m not a robot / image tiles in the popup',
  },
  email_update: {
    title: 'New email address required',
    body: 'LinkedIn asks you to confirm a sign-in email. H.A.L.O. fills it with the email you used at Sign in and continues automatically.',
    toast: '',
    notifyTitle: 'LinkedIn new email step',
    notifyBody: 'Confirming your Sign-in email automatically',
  },
  identity_document: {
    title: 'LinkedIn asks for an ID document',
    body: 'This usually means the LinkedIn account is not identity-verified yet. After captcha + code, unverified accounts often get new-email → country/ID upload. H.A.L.O. cannot upload IDs from the VPS. Finish verification in the LinkedIn app (or paste cookies after a verified personal login), then retry Sign in.',
    toast: 'LinkedIn ID verification — cannot be done in H.A.L.O.',
    notifyTitle: 'LinkedIn ID document required',
    notifyBody: 'Verify once in the LinkedIn app, or paste cookies after a verified personal login',
  },
  generic: {
    title: 'LinkedIn verification needed',
    body: 'Watch the popup for the next step (captcha, code, new email, or app approve). The live screenshot updates as LinkedIn changes screens.',
    toast: 'LinkedIn verification — check the popup',
    notifyTitle: 'LinkedIn verification',
    notifyBody: 'Complete the step shown in the H.A.L.O. popup',
  },
};

function linkedInChallengeCopyKey(st) {
  const kind = st?.challengeKind || 'generic';
  if (kind === 'pin') {
    const src = st.challengePinSource || 'unknown';
    if (src === 'authenticator') return 'pin_authenticator';
    if (src === 'email') return 'pin_email';
    if (src === 'sms') return 'pin_sms';
    if (src === 'email_sms') return 'pin_email_sms';
  }
  return kind;
}

function setLinkedInAuthStage(stage) {
  const root = document.getElementById('li-auth-stage');
  if (!root) return;
  const next = stage === 'otp' ? 'otp' : 'credentials';
  root.dataset.stage = next;
  const cred = document.getElementById('li-auth-credentials');
  const otp = document.getElementById('li-auth-otp');
  if (cred) cred.setAttribute('aria-hidden', next === 'otp' ? 'true' : 'false');
  if (otp) otp.setAttribute('aria-hidden', next === 'otp' ? 'false' : 'true');
  const user = document.getElementById('li-username');
  const pass = document.getElementById('li-password');
  const code = document.getElementById('li-email-code');
  if (user) user.required = next === 'credentials';
  if (pass) pass.required = next === 'credentials';
  if (code) {
    code.required = next === 'otp';
    if (next === 'otp') setTimeout(() => code.focus(), 400);
  }
}

function showLinkedInChallengeUI(st, els) {
  const kind = st.challengeKind || 'generic';
  const copyKey = linkedInChallengeCopyKey(st);
  const copy = LI_CHALLENGE_COPY[copyKey] || LI_CHALLENGE_COPY[kind] || LI_CHALLENGE_COPY.generic;
  const { statusEl, bannerEl, repairLink } = els;

  // Keep credentials stage on the page — all live challenges stay in the popup.
  setLinkedInAuthStage('credentials');
  if (bannerEl) bannerEl.classList.add('hidden');
  dismissLinkedInChallengeToast();

  if (kind === 'identity_document') {
    closeLinkedInCaptchaModal();
    if (bannerEl) {
      bannerEl.classList.remove('hidden');
      const t = bannerEl.querySelector('.li-challenge-title');
      const b = bannerEl.querySelector('.li-challenge-body');
      const foot = bannerEl.querySelector('.li-challenge-foot');
      if (t) t.textContent = copy.title;
      if (b) b.textContent = copy.body;
      if (foot) {
        foot.innerHTML =
          'See what LinkedIn shows: <a id="li-repair-link" href="#" target="_blank" rel="noopener">live screenshot</a>. After you finish ID check in your own browser, paste cookies here.';
        const newLink = bannerEl.querySelector('#li-repair-link');
        if (newLink && st.token) newLink.href = `/repair.html?token=${encodeURIComponent(st.token)}`;
        if (els) els.repairLink = newLink || repairLink;
      }
    }
    if (statusEl) statusEl.textContent = 'LinkedIn ID verification — cannot complete in H.A.L.O.';
    const signBtn = document.getElementById('li-signin-btn');
    if (signBtn) {
      signBtn.disabled = false;
      signBtn.classList.remove('is-loading');
    }
    return;
  }

  if (statusEl) {
    statusEl.textContent =
      kind === 'pin'
        ? copy.title
        : kind === 'email_update'
          ? 'Confirming Sign-in email automatically…'
          : kind === 'app_approval'
            ? 'Approve in LinkedIn app — waiting…'
            : 'Complete verification in the popup…';
  }

  ensureLinkedInCaptchaModalOnBody();
  syncLinkedInCaptchaModalCopy(copy, st);
  openLinkedInCaptchaModal();
  updateLinkedInChallengeModal(st);
}

function updateLinkedInChallengeModal(st) {
  const kind = st?.challengeKind || 'generic';
  const deck = document.getElementById('li-captcha-deck');
  const extra = document.getElementById('li-challenge-extra');
  const pinBlock = document.getElementById('li-challenge-pin-block');
  const emailBlock = document.getElementById('li-challenge-email-block');
  const appBlock = document.getElementById('li-challenge-app-block');
  const genericBlock = document.getElementById('li-challenge-generic-block');
  const pinHint = document.getElementById('li-modal-pin-hint');
  const pinLabel = document.getElementById('li-modal-pin-label');
  const emailStatus = document.getElementById('li-modal-email-status');
  const fallback = document.getElementById('li-captcha-repair-fallback');
  if (fallback && st.token) {
    fallback.href = `/repair.html?token=${encodeURIComponent(st.token)}`;
  }

  const showExtra = (which) => {
    const setHidden = (el, hide) => {
      if (!el) return;
      el.classList.toggle('hidden', hide);
      el.style.display = hide ? 'none' : '';
      el.setAttribute('aria-hidden', hide ? 'true' : 'false');
    };
    setHidden(deck, which !== 'captcha');
    setHidden(extra, which === 'captcha');
    setHidden(pinBlock, which !== 'pin');
    setHidden(emailBlock, which !== 'email');
    setHidden(appBlock, which !== 'app');
    setHidden(genericBlock, which !== 'generic');
  };

  if (kind === 'captcha') {
    showExtra('captcha');
    updateLinkedInCaptchaNative(st);
    return;
  }
  if (kind === 'pin') {
    showExtra('pin');
    const copy = LI_CHALLENGE_COPY[linkedInChallengeCopyKey(st)] || LI_CHALLENGE_COPY.pin;
    // Avoid duplicating the same sentence under the title.
    const bodyEl = document.getElementById('li-captcha-modal-body');
    if (bodyEl) bodyEl.textContent = '';
    if (pinHint) pinHint.textContent = copy.body;
    if (pinLabel) {
      pinLabel.textContent =
        st.challengePinSource === 'authenticator'
          ? 'Authenticator code'
          : st.challengePinSource === 'email'
            ? 'Email code'
            : st.challengePinSource === 'sms'
              ? 'SMS code'
              : 'Verification code';
    }
    const pinInput = document.getElementById('li-modal-email-code');
    const firstOtp = document.querySelector('#li-modal-otp-slots .li-otp-cell');
    const focusEl = firstOtp || pinInput;
    if (focusEl && document.activeElement !== focusEl && !document.activeElement?.classList?.contains('li-otp-cell')) {
      setTimeout(() => focusEl.focus(), 200);
    }
    return;
  }
  if (kind === 'email_update') {
    showExtra('email');
    const email = String(st.signInUsername || '').trim();
    const status = st.emailUpdateStatus || (st.emailUpdateAttempted ? 'submitted' : 'pending');
    if (emailStatus) {
      if (!email || !email.includes('@')) {
        emailStatus.textContent =
          'No Sign-in email on file — open live screenshot and fill the LinkedIn form manually.';
      } else if (status === 'filling') {
        emailStatus.textContent = `Filling ${email} into LinkedIn’s new-email form…`;
      } else if (status === 'failed') {
        emailStatus.textContent = `Could not auto-fill ${email}. Open live screenshot and continue there.`;
      } else if (status === 'submitted') {
        emailStatus.textContent = `Submitted ${email}. Waiting for LinkedIn’s next step…`;
      } else {
        emailStatus.textContent = `Will fill ${email} automatically…`;
      }
    }
    const emailInput = document.getElementById('li-modal-new-email');
    if (emailInput && email && !emailInput.value) emailInput.value = email;
    return;
  }
  if (kind === 'app_approval') {
    showExtra('app');
    return;
  }
  showExtra('generic');
}

function dismissLinkedInChallengeToast() {
  if (!toastEl) return;
  toastEl.classList.add('hidden');
  toastEl.classList.remove('warn', 'sticky', 'err');
  clearTimeout(toast._t);
}

function syncLinkedInCaptchaModalCopy(copy, st) {
  const title = document.getElementById('li-captcha-modal-title');
  const body = document.getElementById('li-captcha-modal-body');
  if (title) title.textContent = copy?.title || 'Security check required';
  if (body) {
    body.textContent =
      copy?.body ||
      'Confirm you’re not a robot below. If image tiles appear, tap the matching ones, then Verify.';
  }
  const fallback = document.getElementById('li-captcha-repair-fallback');
  if (fallback && st?.token) {
    fallback.href = `/repair.html?token=${encodeURIComponent(st.token)}`;
  }
}

function ensureLinkedInCaptchaModalOnBody() {
  let modal = document.getElementById('li-captcha-modal');
  // Drop stale shells from older deploys.
  if (
    modal &&
    (modal.dataset.haloCaptchaUi !== 'stack4' ||
      !modal.querySelector('#li-captcha-deck') ||
      !modal.querySelector('#li-challenge-extra') ||
      !modal.querySelector('#li-modal-email-code') ||
      !modal.querySelector('#li-modal-new-email') ||
      !modal.querySelector('#li-modal-pin-label'))
  ) {
    modal.remove();
    modal = null;
  }
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'li-captcha-modal';
    modal.className = 'li-captcha-modal hidden';
    modal.dataset.haloCaptchaUi = 'stack4';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="li-captcha-modal-backdrop" data-li-captcha-close></div>
      <div class="li-captcha-modal-panel" role="dialog" aria-modal="true" aria-labelledby="li-captcha-modal-title">
        <header class="li-captcha-modal-head">
          <div class="li-captcha-modal-intro">
            <span class="li-challenge-pulse" aria-hidden="true"></span>
            <div>
              <strong class="li-challenge-title" id="li-captcha-modal-title">Security check required</strong>
              <p class="li-challenge-body" id="li-captcha-modal-body">Confirm you’re not a robot below. If image tiles appear, tap the matching ones, then Verify.</p>
            </div>
          </div>
          <button type="button" class="btn ghost" data-li-captcha-close aria-label="Close">Close</button>
        </header>
        <div class="li-captcha-native" id="li-captcha-native">
          <div class="li-captcha-deck" id="li-captcha-deck" data-phase="checkbox">
            <div class="li-captcha-track" id="li-captcha-track">
              <div class="li-captcha-slide" id="li-captcha-checkbox-row" data-slide="checkbox">
                <button type="button" class="li-recaptcha-box" id="li-captcha-robot-btn" aria-pressed="false">
                  <span class="li-recaptcha-check" aria-hidden="true"></span>
                  <span class="li-recaptcha-label">I'm not a robot</span>
                  <span class="btn-spinner" aria-hidden="true"></span>
                </button>
                <p class="muted li-recaptcha-hint" id="li-recaptcha-hint">Tap the HALO tile — LinkedIn must check it on the live session.</p>
              </div>
              <div class="li-captcha-slide" id="li-captcha-image-block" data-slide="image">
                <p class="li-captcha-prompt" id="li-captcha-prompt"></p>
                <div class="li-captcha-stage">
                  <div class="li-captcha-composite hidden" id="li-captcha-composite"><img alt="Captcha challenge" /></div>
                  <div class="li-captcha-grid" id="li-captcha-grid"></div>
                </div>
                <div class="row section-actions li-captcha-verify-row hidden" id="li-captcha-verify-row">
                  <button type="button" class="btn primary" id="li-captcha-verify-btn">
                    <span class="btn-spinner" aria-hidden="true"></span>
                    <span class="btn-label">Verify</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="li-challenge-extra hidden" id="li-challenge-extra">
            <div class="li-challenge-extra-block hidden" id="li-challenge-pin-block">
              <p class="li-challenge-status" id="li-modal-pin-hint"></p>
              <div class="field li-modal-pin-field">
                <span id="li-modal-pin-label">Verification code</span>
                <div class="li-otp-underline" id="li-modal-otp-slots" role="group" aria-labelledby="li-modal-pin-label">
                  <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="0" autocomplete="one-time-code" aria-label="Digit 1" />
                  <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="1" aria-label="Digit 2" />
                  <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="2" aria-label="Digit 3" />
                  <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="3" aria-label="Digit 4" />
                  <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="4" aria-label="Digit 5" />
                  <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="5" aria-label="Digit 6" />
                </div>
                <input id="li-modal-email-code" name="halo-li-otp" class="li-otp-mirror" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="12" tabindex="-1" aria-hidden="true" />
              </div>
              <div class="row section-actions">
                <button type="button" class="btn primary" id="li-modal-submit-code">
                  <span class="btn-spinner" aria-hidden="true"></span>
                  <span class="btn-label">Submit code</span>
                </button>
              </div>
            </div>
            <div class="li-challenge-extra-block hidden" id="li-challenge-email-block">
              <p class="li-challenge-status" id="li-modal-email-status">Preparing to fill your Sign-in email…</p>
              <label class="field" for="li-modal-new-email">Sign-in email
                <input id="li-modal-new-email" type="email" autocomplete="email" />
              </label>
              <div class="row section-actions">
                <button type="button" class="btn primary" id="li-modal-submit-email">
                  <span class="btn-spinner" aria-hidden="true"></span>
                  <span class="btn-label">Fill &amp; Continue</span>
                </button>
              </div>
            </div>
            <div class="li-challenge-extra-block hidden" id="li-challenge-app-block">
              <p class="li-challenge-status">Open the LinkedIn app on your phone and tap <strong>Yes / Approve</strong> on the sign-in request. Keep this popup open — H.A.L.O. continues automatically.</p>
            </div>
            <div class="li-challenge-extra-block hidden" id="li-challenge-generic-block">
              <p class="li-challenge-status">LinkedIn is still deciding the next step. Keep this popup open; it will update when captcha, code, email, or app approve appears.</p>
            </div>
          </div>
          <p class="muted li-captcha-fallback">
            If something looks wrong,
            <a id="li-captcha-repair-fallback" href="#" target="_blank" rel="noopener">open live screenshot</a>.
          </p>
        </div>
      </div>`;
    document.body.appendChild(modal);
    bindLinkedInCaptchaNativeControls(() => linkedInActiveRepairToken);
  } else if (modal.parentElement !== document.body) {
    document.body.appendChild(modal);
  }
  return modal;
}

function openLinkedInCaptchaModal() {
  const modal = ensureLinkedInCaptchaModalOnBody();
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  modal.style.cssText =
    'position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;padding:20px;margin:0;box-sizing:border-box;background:transparent;';
  const panel = modal.querySelector('.li-captcha-modal-panel');
  if (panel) {
    panel.style.cssText =
      'position:relative;z-index:1;width:min(520px,100%);max-height:min(90vh,820px);overflow:auto;border-radius:14px;border:1px solid rgba(252,211,77,0.35);background:#181d26;background-color:#181d26;color:#e8edf5;opacity:1;isolation:isolate;box-shadow:0 28px 72px rgba(0,0,0,0.65);padding:16px 18px 18px;';
  }
  const backdrop = modal.querySelector('.li-captcha-modal-backdrop');
  if (backdrop) {
    backdrop.style.cssText =
      'position:absolute;inset:0;background:rgba(6,8,12,0.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);';
  }
  document.body.classList.add('li-captcha-modal-open');
}

function closeLinkedInCaptchaModal() {
  const modal = document.getElementById('li-captcha-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  modal.style.display = 'none';
  document.body.classList.remove('li-captcha-modal-open');
}

function setCaptchaDeckPhase(phase) {
  const deck = document.getElementById('li-captcha-deck');
  if (!deck) return;
  const next = phase === 'image' ? 'image' : phase === 'waiting' ? 'waiting' : 'checkbox';
  if (deck.dataset.phase === next) return;
  deck.dataset.phase = next;
}

function updateLinkedInCaptchaNative(st) {
  const panel = document.getElementById('li-captcha-native');
  if (!panel) return;
  const kind = st?.challengeKind || '';
  if (kind !== 'captcha') {
    // Parent modal handler switches slides — do not close the popup here.
    return;
  }
  const token = st.token || '';
  let phase = st.captchaPhase || 'checkbox';
  const robotBtn = document.getElementById('li-captcha-robot-btn');
  const verifyBtn = document.getElementById('li-captcha-verify-btn');
  const verifyRow = document.getElementById('li-captcha-verify-row');
  const promptEl = document.getElementById('li-captcha-prompt');
  const grid = document.getElementById('li-captcha-grid');
  const composite = document.getElementById('li-captcha-composite');
  const fallback = document.getElementById('li-captcha-repair-fallback');
  const hint = document.getElementById('li-recaptcha-hint');
  const imageSlide = document.getElementById('li-captcha-image-block');
  if (fallback && token) {
    fallback.href = `/repair.html?token=${encodeURIComponent(token)}`;
  }

  // Never auto-check from stale server flags — only after a local tap this session.
  if (!linkedInCaptchaUserChecked && (phase === 'waiting' || st.captchaUiChecked || st.captchaChecked)) {
    phase = 'checkbox';
  }

  const serverTilesReady =
    !!st.captchaHasTiles &&
    ((Number(st.captchaTileCount) || 0) > 0 || !!st.captchaHasChallengeJpg);

  const keepChecked = () => {
    if (!robotBtn) return;
    robotBtn.classList.add('is-checked');
    robotBtn.setAttribute('aria-pressed', 'true');
    robotBtn.disabled = true;
  };

  const showWaitingTick = (msg) => {
    // Checkbox stays on screen with tick + spinner — never swipe it away.
    // Do NOT hide an already-visible tile panel during a soft image refresh.
    setCaptchaDeckPhase(imageSlide && imageSlide.style.display !== 'none' && composite && !composite.classList.contains('hidden') ? 'image' : 'waiting');
    keepChecked();
    if (robotBtn) robotBtn.classList.add('is-loading');
    if (hint) {
      hint.textContent =
        msg ||
        st.lastFillError ||
        'Checkbox sent — waiting for LinkedIn image challenge…';
    }
  };

  const hideTilesPanel = () => {
    if (imageSlide) imageSlide.style.display = 'none';
    if (composite) composite.classList.add('hidden');
    if (verifyRow) verifyRow.classList.add('hidden');
    setCaptchaDeckPhase('waiting');
  };

  if (serverTilesReady && linkedInCaptchaUserChecked) {
    keepChecked();
    const cols = Number(st.captchaCols) === 4 ? 4 : 3;
    const rev = st.captchaGridRev || Date.now();
    const imgRev = st.captchaImgRev || rev;
    const ov = st.captchaOverlay || { top: 0, left: 0, width: 100, height: 100 };

    if (promptEl) {
      const p = String(st.captchaPrompt || '').trim();
      if (p) {
        promptEl.textContent = p;
        promptEl.classList.remove('hidden');
      } else {
        promptEl.textContent = '';
        promptEl.classList.add('hidden');
      }
    }

    const revealTiles = () => {
      setCaptchaDeckPhase('image');
      if (imageSlide) imageSlide.style.display = '';
      if (composite) composite.classList.remove('hidden');
      if (robotBtn) robotBtn.classList.remove('is-loading');
      keepChecked();
      if (verifyRow) {
        verifyRow.classList.remove('hidden');
        verifyRow.style.display = '';
      }
      if (verifyBtn) verifyBtn.disabled = false;
      if (hint) {
        hint.textContent =
          'Tap matching tiles, then Verify. Some puzzles replace a tile with a new image after you tap — that is normal.';
      }
    };

    if (composite) {
      composite.classList.add('li-captcha-composite--compact');
      const footerTrim = Math.max(0, Math.min(28, Number(st.captchaFooterTrim) || 0));
      const tightCrop = footerTrim <= 0.5;
      composite.classList.toggle('li-captcha-composite--tight', tightCrop);
      composite.classList.toggle('li-captcha-composite--trim', !tightCrop);
      if (tightCrop) composite.style.removeProperty('--trim-bottom');
      else composite.style.setProperty('--trim-bottom', `${footerTrim}%`);
      if (grid && grid.parentElement !== composite) {
        composite.appendChild(grid);
      }
      const img = composite.querySelector('img');
      if (img && token) {
        const challengeSrc = `/api/linkedin/repair/captcha-challenge?token=${encodeURIComponent(token)}&r=${encodeURIComponent(imgRev)}`;
        const alreadyShown =
          img.dataset.loaded === '1' &&
          img.dataset.rev === String(rev) &&
          img.dataset.imgRev === String(imgRev);
        const finishOk = () => {
          img.dataset.loaded = '1';
          img.dataset.rev = String(rev);
          img.dataset.imgRev = String(imgRev);
          revealTiles();
        };

        if (alreadyShown) {
          revealTiles();
        } else if (img.dataset.imgRev !== String(imgRev) || img.dataset.rev !== String(rev)) {
          const hadImage = img.dataset.loaded === '1' && img.naturalWidth > 0;
          img.alt = 'Captcha challenge';
          if (!hadImage) {
            // Keep checkbox/waiting visible but do not hide forever on transient 404.
            if (robotBtn) robotBtn.classList.add('is-loading');
            img.dataset.rev = String(rev);
            img.dataset.imgRev = String(imgRev);
            img.dataset.loaded = '0';
            img.onload = finishOk;
            img.onerror = () => {
              keepChecked();
              if (robotBtn) robotBtn.classList.add('is-loading');
              if (hint) hint.textContent = 'Captcha image failed to load — retrying…';
              // Retry challenge only (never full live frame). Soft-backoff.
              const n = Number(img.dataset.failN || 0) + 1;
              img.dataset.failN = String(n);
              if (n <= 8) {
                setTimeout(() => {
                  if (img.dataset.imgRev === String(imgRev)) {
                    img.src = `${challengeSrc}&retry=${Date.now()}`;
                  }
                }, Math.min(2500, 400 * n));
              }
            };
            img.src = challengeSrc;
          } else {
            // Soft refresh: preload next jpg, swap only when ready — no blank flash.
            keepChecked();
            revealTiles();
            const pre = new Image();
            const pending = String(imgRev);
            img.dataset.pendingImg = pending;
            pre.onload = () => {
              if (img.dataset.pendingImg !== pending) return;
              img.onload = null;
              img.onerror = null;
              img.src = challengeSrc;
              finishOk();
            };
            pre.onerror = () => {
              /* keep current image visible */
            };
            pre.src = challengeSrc;
          }
        } else if (img.complete && img.naturalWidth > 0) {
          finishOk();
        } else {
          keepChecked();
          if (robotBtn) robotBtn.classList.add('is-loading');
          if (hint) hint.textContent = 'Loading captcha images…';
        }
      } else {
        showWaitingTick('Loading captcha images…');
        hideTilesPanel();
      }
    }

    if (grid) {
      grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
      grid.classList.add('li-captcha-grid--overlay');
      grid.style.top = `${Number(ov.top) || 0}%`;
      grid.style.left = `${Number(ov.left) || 0}%`;
      grid.style.width = `${Number(ov.width) || 100}%`;
      grid.style.height = `${Number(ov.height) || 100}%`;
      grid.style.right = 'auto';
      grid.style.bottom = 'auto';
      const cellCount = cols * cols;
      const prevRev = grid.dataset.rev;
      const gridKey = `${rev}:overlay:${cols}:${Math.round(ov.top)}:${Math.round(ov.width)}:${Math.round(ov.height)}`;
      // Live Google selection wins after a soft/force image refresh (clears tiles
      // whose image was swapped). Ignore stale selectedIndexes while a click is in flight.
      const liveSelected = Array.isArray(st.captchaSelectedIndexes)
        ? new Set(st.captchaSelectedIndexes.map((n) => String(n)))
        : null;
      const imgChanged = grid.dataset.lastImgRev !== String(imgRev);
      if (imgChanged) {
        grid.dataset.lastImgRev = String(imgRev);
        grid.dataset.awaitSelectSync = '0';
      }
      const applyLive =
        liveSelected && (imgChanged || grid.dataset.awaitSelectSync !== '1');
      if (prevRev !== gridKey || grid.childElementCount !== cellCount) {
        const selected = applyLive
          ? liveSelected
          : new Set(
              [...grid.querySelectorAll('.li-captcha-tile.is-selected')].map((t) => t.dataset.index)
            );
        grid.dataset.rev = gridKey;
        grid.innerHTML = '';
        for (let i = 0; i < cellCount; i++) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'li-captcha-tile';
          btn.dataset.index = String(i);
          btn.title = `Tile ${i + 1}`;
          if (selected.has(String(i))) btn.classList.add('is-selected');
          grid.appendChild(btn);
        }
      } else if (applyLive) {
        grid.querySelectorAll('.li-captcha-tile').forEach((btn) => {
          btn.classList.toggle('is-selected', liveSelected.has(btn.dataset.index));
        });
      }
    }
  } else if (linkedInCaptchaUserChecked) {
    // Keep an already-visible captcha panel up during brief sync gaps (no flicker).
    const panelUp =
      composite &&
      !composite.classList.contains('hidden') &&
      imageSlide &&
      imageSlide.style.display !== 'none';
    if (panelUp) {
      keepChecked();
      setCaptchaDeckPhase('image');
      if (robotBtn) robotBtn.classList.add('is-loading');
      if (hint) hint.textContent = 'Updating captcha…';
    } else {
      showWaitingTick();
      hideTilesPanel();
    }
  } else {
    setCaptchaDeckPhase('checkbox');
    if (robotBtn) {
      robotBtn.disabled = false;
      robotBtn.classList.remove('is-loading', 'is-checked');
      robotBtn.setAttribute('aria-pressed', 'false');
    }
    hideTilesPanel();
    if (promptEl) {
      promptEl.textContent = '';
      promptEl.classList.add('hidden');
    }
    if (hint) hint.textContent = 'Tap the HALO tile — LinkedIn must check it on the live session.';
  }
}

function hideLinkedInChallengeUI(els) {
  setLinkedInAuthStage('credentials');
  const { bannerEl } = els || {};
  if (bannerEl) bannerEl.classList.add('hidden');
  closeLinkedInCaptchaModal();
  stopLinkedInTitleAlert();
  dismissLinkedInChallengeToast();
}

async function api(path, opts = {}) {
  const res = await fetch(path, {
    credentials: 'same-origin',
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.ok === false) throw new Error(data.error || data.output || `HTTP ${res.status}`);
  return data;
}

/** Soft green pulse when session live; static gray when not. Replaces Active/Inactive text badges. */
function sessionStatusDot(ok) {
  const live = Boolean(ok);
  return `<span class="session-status-dot${live ? ' is-live' : ''}" title="${live ? 'Session active' : 'Session inactive'}" aria-label="${live ? 'Session active' : 'Session inactive'}"></span>`;
}

function switchEl(id, checked, title) {
  return `<label class="switch" title="${escapeAttr(title || 'Toggle')}">
    <input type="checkbox" id="${id}" ${checked ? 'checked' : ''} />
    <span class="slider"></span>
  </label>`;
}

function unitSelect(id, unit) {
  return `<select id="${id}" title="Interval unit">
    <option value="minutes" ${unit === 'minutes' ? 'selected' : ''}>minutes</option>
    <option value="hours" ${unit === 'hours' ? 'selected' : ''}>hours</option>
    <option value="days" ${unit === 'days' ? 'selected' : ''}>days</option>
  </select>`;
}

const NAV_GROUPS = [
  { label: 'Overview', ids: ['dashboard', 'crm'] },
  { label: '', ids: ['channels'], recentChannels: true, hideLabel: true },
  { label: 'Account', ids: ['profile'] },
  { label: 'Help', ids: ['faq'] },
];

/** Public pricing cards (design). Stripe price IDs wired later. */
const HALO_BILLING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: '€99',
    period: 'per month',
    blurb: 'Solo founders proving LinkedIn outbound',
    badge: '',
    features: [
      '1 LinkedIn seat',
      'Up to 250 CRM leads',
      'Stage A + Stage B',
      'Sales Brain + Book a call',
      'Shared Apify enrich',
      'Email support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '€179',
    period: 'per month',
    blurb: 'Operators running outreach every week',
    badge: 'Most popular',
    popular: true,
    features: [
      'Everything in Starter',
      'Up to 1,000 CRM leads',
      'Higher Stage A cycle budget',
      'Priority support (chat)',
      'Strategy notes / Brain analysis',
      'Annual billing −20% (soon)',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    price: '€329',
    period: 'per month',
    blurb: 'Agencies & high-volume desks',
    badge: '',
    features: [
      'Everything in Growth',
      'Up to 3,000 CRM leads',
      'Priority enrich capacity',
      'Faster support SLA',
      'Onboarding call with WAFFi',
      'Custom limits on request',
    ],
  },
];
function setPageHeader(title, subtitle = '') {
  titleEl.textContent = title;
  if (subtitleEl) {
    subtitleEl.textContent = subtitle;
    subtitleEl.style.display = subtitle ? 'block' : 'none';
  }
}

function crmMetricClass(key) {
  if (key.startsWith('Lead')) return 'metric-lead';
  if (key.startsWith('Conversation') || key.startsWith('Proposal 2')) return 'metric-p2';
  if (key.startsWith('Active')) return 'metric-active';
  if (key.startsWith('Lost')) return 'metric-lost';
  return '';
}

function crmStatusColor(key) {
  if (key.startsWith('Lead')) return '#9b9a97';
  if (key.startsWith('Conversation') || key.startsWith('Proposal 2')) return '#9a6dd7';
  if (key.startsWith('Active')) return '#4dab9a';
  if (key.startsWith('Lost')) return '#e03e3e';
  return '#6b7280';
}

function crmStatusShortLabel(key) {
  if (key.startsWith('Lead')) return 'Lead';
  if (key.startsWith('Conversation') || key.startsWith('Proposal 2')) return 'Chat';
  if (key.startsWith('Active')) return 'Active';
  if (key.startsWith('Lost')) return 'Lost';
  return key;
}

/** SaaS-style donut + legend for dashboard CRM snapshot. */
function buildCrmSnapshotDonut(counts = {}) {
  const rows = CRM_STATUSES.map((key) => ({
    key,
    short: crmStatusShortLabel(key),
    val: Number(counts[key]) || 0,
    color: crmStatusColor(key),
    cls: crmMetricClass(key),
  }));
  const total = rows.reduce((s, r) => s + r.val, 0);
  const r = 52;
  const vb = 132;
  const cx = vb / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const arcs =
    total === 0
      ? `<circle class="dash-donut-empty" cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="14"/>`
      : rows
          .filter((row) => row.val > 0)
          .map((row) => {
            const len = (row.val / total) * c;
            const dash = `${len} ${c - len}`;
            const el = `<circle class="dash-donut-seg" data-status="${escapeAttr(row.key)}" cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${row.color}" stroke-width="14" stroke-dasharray="${dash}" stroke-dashoffset="${-offset}" stroke-linecap="butt" transform="rotate(-90 ${cx} ${cx})"/>`;
            offset += len;
            return el;
          })
          .join('');

  const legend = rows
    .map((row) => {
      const pct = total ? Math.round((row.val / total) * 100) : 0;
      return `<button type="button" class="dash-donut-legend-item ${row.cls}" data-status="${escapeAttr(row.key)}" title="${escapeAttr(row.key)} · ${row.val} leads (${pct}%)">
        <span class="dash-donut-swatch" style="background:${row.color}"></span>
        <span class="dash-donut-legend-name">${escapeHtml(row.short)}</span>
        <span class="dash-donut-legend-nums"><strong>${row.val}</strong><span class="muted">${pct}%</span></span>
      </button>`;
    })
    .join('');

  return `
    <div class="dash-donut-layout" id="dash-crm-donut">
      <div class="dash-donut-visual">
        <svg class="dash-donut-svg" viewBox="0 0 ${vb} ${vb}" width="148" height="148" aria-hidden="true">
          <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="14"/>
          ${arcs}
        </svg>
        <div class="dash-donut-center">
          <div class="dash-donut-total" id="dash-donut-total">${total}</div>
          <div class="dash-donut-total-label" id="dash-donut-label">leads</div>
        </div>
      </div>
      <div class="dash-donut-legend" aria-label="CRM legend">${legend}</div>
    </div>`;
}

function bindCrmSnapshotDonut() {
  const root = document.getElementById('dash-crm-donut');
  if (!root) return;
  const totalEl = document.getElementById('dash-donut-total');
  const labelEl = document.getElementById('dash-donut-label');
  const baseTotal = totalEl?.textContent || '0';
  const items = [...root.querySelectorAll('.dash-donut-legend-item')];
  const segs = [...root.querySelectorAll('.dash-donut-seg')];

  const setActive = (status, hover) => {
    root.classList.toggle('is-hovering', !!status);
    items.forEach((el) => el.classList.toggle('is-active', !!status && el.dataset.status === status));
    segs.forEach((el) => el.classList.toggle('is-active', !!status && el.dataset.status === status));
    segs.forEach((el) => el.classList.toggle('is-dim', !!status && el.dataset.status !== status));
    if (!totalEl || !labelEl) return;
    if (!status || !hover) {
      totalEl.textContent = baseTotal;
      labelEl.textContent = 'leads';
      return;
    }
    const item = items.find((el) => el.dataset.status === status);
    const strong = item?.querySelector('strong')?.textContent || '0';
    totalEl.textContent = strong;
    labelEl.textContent = crmStatusShortLabel(status);
  };

  items.forEach((el) => {
    el.addEventListener('mouseenter', () => setActive(el.dataset.status, true));
    el.addEventListener('mouseleave', () => setActive(null, false));
    el.addEventListener('focus', () => setActive(el.dataset.status, true));
    el.addEventListener('blur', () => setActive(null, false));
    el.addEventListener('click', () => {
      page = 'crm';
      render();
    });
  });
  segs.forEach((el) => {
    el.addEventListener('mouseenter', () => setActive(el.dataset.status, true));
    el.addEventListener('mouseleave', () => setActive(null, false));
  });
}

function crmMetricTile(key, val, { clickable = false, active = false } = {}) {
  const cls = crmMetricClass(key);
  const inner = `<h3>${key}</h3><div class="metric">${val ?? '—'}</div>`;
  if (!clickable) {
    return `<div class="tile metric-tile ${cls}" title="${escapeAttr(key)}">${inner}</div>`;
  }
  return `<button type="button" class="tile metric-tile ${cls} crm-metric-click${active ? ' crm-metric-active' : ''}" data-crm-status="${escapeAttr(key)}" title="Filter by ${escapeAttr(key)}">${inner}</button>`;
}

function openSupabaseBtn(url, { sm = false } = {}) {
  const href = url || 'https://supabase.com/dashboard';
  const size = sm ? ' btn-sm' : '';
  return `<a class="btn btn-supabase${size}" href="${escapeAttr(href)}" target="_blank" rel="noopener" title="Open Supabase project">${ICONS.supabase}<span>Open Supabase</span></a>`;
}

function crmInAppEnabled(s = settings) {
  return s?.crmBackend === 'supabase' && s?.notionConfigured;
}

function formatCrmDate(iso) {
  if (!iso) return '—';
  try {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return '—';
  }
}

function crmStatusBadge(status) {
  const cls = crmMetricClass(status);
  return `<span class="crm-status-badge ${cls}">${escapeHtml(status)}</span>`;
}

function crmTextPreview(text, max = 80) {
  const t = String(text || '').trim();
  if (!t) return '';
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

function crmLinkLabel(url) {
  const u = String(url || '').trim();
  if (!u) return '—';
  return u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

function crmBodyPreview(notes) {
  const t = String(notes || '').trim();
  if (!t) return '—';
  const line = t.split('\n').map((l) => l.trim()).find(Boolean) || t;
  return escapeHtml(crmTextPreview(line, 120));
}

function leadScoreColor(score) {
  const n = Number(score);
  if (!Number.isFinite(n)) return null;
  if (n <= 2) return '#ef4444';
  if (n <= 4) return '#f97316';
  if (n <= 6) return '#eab308';
  if (n <= 8) return '#84cc16';
  return '#22c55e';
}

function leadScoreTooltip(breakdown) {
  if (!breakdown || typeof breakdown !== 'object') return 'ICP fit vs Client portrait (1–10)';
  const line = (key, label) => {
    const b = breakdown[key];
    if (!b) return '';
    return `${label}: ${b.points ?? 0}/${b.max ?? '?'}`;
  };
  return [
    line('role', 'Role'),
    line('industry', 'Industry'),
    line('companySize', 'Company size'),
    line('region', 'Region'),
    line('seniority', 'Seniority'),
    line('profile', 'Profile'),
    line('intent', 'Reply intent'),
    line('buying', 'Buying signal'),
    breakdown.previousScore != null ? `Previous: ${breakdown.previousScore}/10` : '',
    `Total: ${breakdown.total ?? '—'}/10`,
  ]
    .filter(Boolean)
    .join('\n');
}

function leadScoreGaugeHtml(score, breakdown, { always = false, compact = true } = {}) {
  const raw = Number(score);
  const has = score != null && score !== '' && Number.isFinite(raw);
  if (!has && !always) return '';
  const n = has ? Math.max(1, Math.min(10, Math.round(raw))) : null;
  const pct = n == null ? 50 : ((n - 1) / 9) * 100;
  const tip = has
    ? leadScoreTooltip(breakdown)
    : 'ICP score appears after Apify enrich (and is revised when the lead replies)';
  const color = has && typeof leadScoreColor === 'function' ? leadScoreColor(n) : null;
  const pointerStyle = color
    ? `left:${pct}%;--lead-score-pointer-bg:${color};--lead-score-pointer-fg:#0b1220`
    : `left:${pct}%`;
  const pointer = has
    ? `<div class="lead-score-pointer" style="${pointerStyle}" aria-label="Lead score ${n} of 10">
        <span class="lead-score-pointer-val">${n}</span>
        <span class="lead-score-pointer-arrow" aria-hidden="true"></span>
      </div>`
    : `<div class="lead-score-pointer lead-score-pointer-empty" style="left:50%" aria-label="Lead score empty">
        <span class="lead-score-pointer-val">—</span>
        <span class="lead-score-pointer-arrow" aria-hidden="true"></span>
      </div>`;
  const wrapCls = compact ? 'crm-prop crm-prop-score' : 'crm-drawer-score';
  const label = compact
    ? '<span class="crm-prop-label">Score</span>'
    : '<h4 class="crm-drawer-section-title">Lead score</h4>';
  return `<div class="${wrapCls}${has ? '' : ' is-empty'}" title="${escapeAttr(tip)}">
    ${label}
    <div class="lead-score-gauge${!compact ? ' lead-score-gauge-lg' : ''}">
      <div class="lead-score-track" aria-hidden="true"></div>
      ${pointer}
      <div class="lead-score-ends"><span>1</span><span>10</span></div>
    </div>
    ${!compact && !has ? '<p class="muted crm-drawer-hint">Filled after enrich vs Client portrait (Inspector).</p>' : ''}
  </div>`;
}

function crmKanbanCardHtml(lead) {
  const props = [];
  if (crmCardProps.link) {
    const link = crmLinkLabel(lead.url);
    props.push(
      `<div class="crm-prop"><span class="crm-prop-label">Link</span><span class="crm-prop-val" title="${escapeAttr(lead.url || '')}">${link !== '—' ? escapeHtml(crmTextPreview(link, 36)) : '—'}</span></div>`
    );
  }
  if (crmCardProps.location) {
    const loc = crmTextPreview(lead.location, 40);
    const tz = String(lead.timezone || '').trim();
    const tzShort = tz.includes('/') ? tz.split('/').pop().replace(/_/g, ' ') : tz;
    const timing = settings?.brain?.smartTiming;
    let timingHint = '';
    if (timing?.enabled && tz) {
      try {
        const hour = Number(
          new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', hour12: false }).format(
            new Date()
          )
        );
        const start = Number(timing.windowStart ?? 9);
        const end = Number(timing.windowEnd ?? 17);
        const inWin = start === end ? true : start < end ? hour >= start && hour < end : hour >= start || hour < end;
        if (!inWin) {
          timingHint = ` · next ${String(start).padStart(2, '0')}:00`;
        }
      } catch (_) {}
    }
    const locLine = [loc || null, tzShort || null].filter(Boolean).join(' · ') || '—';
    props.push(
      `<div class="crm-prop"><span class="crm-prop-label">Loc</span><span class="crm-prop-val" title="${escapeAttr(
        [lead.location, tz, timingHint ? timingHint.replace(/^ · /, '') : '']
          .filter(Boolean)
          .join(' · ')
      )}">${escapeHtml(locLine)}${timingHint ? `<span class="crm-tz-wait" title="Outside Smart Timing window">🕐${escapeHtml(timingHint)}</span>` : ''}</span></div>`
    );
  }
  if (crmCardProps.email) {
    const em = crmTextPreview(lead.email, 40);
    props.push(
      `<div class="crm-prop"><span class="crm-prop-label">Email</span><span class="crm-prop-val" title="${escapeAttr(lead.email || '')}">${em ? escapeHtml(em) : '—'}</span></div>`
    );
  }
  if (crmCardProps.ice) {
    const ice = crmTextPreview(lead.msg, 72);
    props.push(
      `<div class="crm-prop"><span class="crm-prop-label">Ice</span><span class="crm-prop-val">${ice ? escapeHtml(ice) : '—'}</span></div>`
    );
  }
  if (crmCardProps.leadScore) {
    props.push(leadScoreGaugeHtml(lead.leadScore, lead.scoreBreakdown, { always: true, compact: true }));
  }
  if (crmCardProps.last) {
    const proc = lead.processingAt ? formatCrmDate(lead.processingAt) : '—';
    props.push(
      `<div class="crm-prop"><span class="crm-prop-label">Last</span><span class="crm-prop-val">${escapeHtml(proc)}</span></div>`
    );
  }
  if (crmCardProps.body) {
    const bodyRaw = String(lead.notes || '').trim();
    const bodyLine = bodyRaw
      ? escapeHtml(crmTextPreview(bodyRaw.split('\n').find((l) => l.trim()) || bodyRaw, 72))
      : '<span class="muted">Empty</span>';
    props.push(
      `<div class="crm-prop crm-prop-body"><span class="crm-prop-label">Body</span><span class="crm-prop-val">${bodyLine}</span></div>`
    );
  }
  return `<div class="crm-kanban-card${props.length ? '' : ' crm-kanban-card-compact'}${isCrmPinned(lead.id) ? ' is-pinned' : ''}" draggable="true" data-lead-id="${escapeAttr(lead.id)}" data-lead-status="${escapeAttr(lead.status)}" title="Drag to move · click to open">
    <div class="crm-kanban-card-top">
      <div class="crm-kanban-card-name">${isCrmPinned(lead.id) ? '<span class="crm-pin-mark" title="Pinned" aria-hidden="true"><svg viewBox="0 0 24 24" width="12" height="12"><path fill="currentColor" d="M16 3a1 1 0 0 1 1 1v2.17l1.55.78a1 1 0 0 1 .45 1.34l-2.2 4.4V19a1 1 0 1 1-2 0v-2.31l-2.2-4.4a1 1 0 0 1 .45-1.34L15 6.17V4a1 1 0 0 1 1-1z"/></svg></span>' : ''}${escapeHtml(lead.name || 'Untitled')}</div>
      <div class="crm-card-menu">
        <button type="button" class="crm-card-menu-btn" data-crm-menu-toggle="${escapeAttr(lead.id)}" title="Lead actions" aria-label="Lead actions" aria-expanded="false">⋯</button>
        <div class="crm-card-menu-drop hidden" data-crm-menu-drop="${escapeAttr(lead.id)}" role="menu">
          <button type="button" role="menuitem" data-crm-pin="${escapeAttr(lead.id)}">${isCrmPinned(lead.id) ? 'Unpin lead' : 'Pin lead'}</button>
          <button type="button" role="menuitem" class="crm-card-menu-danger" data-crm-delete="${escapeAttr(lead.id)}">Delete lead</button>
        </div>
      </div>
    </div>
    ${props.length ? `<div class="crm-kanban-card-props">${props.join('')}</div>` : ''}
  </div>`;
}

function crmKanbanCardsForStatus(status) {
  const cards = [...(crmKanban[status] || [])];
  const needle = crmSearchQ.toLowerCase();
  const searched = needle
    ? cards.filter(
        (l) =>
          String(l.name || '').toLowerCase().includes(needle) ||
          String(l.url || '').toLowerCase().includes(needle) ||
          String(l.msg || '').toLowerCase().includes(needle) ||
          String(l.notes || '').toLowerCase().includes(needle)
      )
    : cards;
  return crmProcessLeadList(searched);
}

function crmFilterOpOptions(fieldId, selectedOp) {
  const def = crmFieldDef(fieldId);
  const ops = CRM_FILTER_OPS[def.type] || CRM_FILTER_OPS.text;
  return ops
    .map((op) => `<option value="${escapeAttr(op.id)}"${op.id === selectedOp ? ' selected' : ''}>${escapeHtml(op.label)}</option>`)
    .join('');
}

function crmFilterValueInput(rule, idx) {
  const def = crmFieldDef(rule.field);
  if (!crmFilterNeedsValue(rule.op)) return '';
  if (def.type === 'status' && (rule.op === 'is_any_of' || rule.op === 'is_none_of')) {
    const picked = new Set(String(rule.value || '').split(',').map((s) => s.trim()).filter(Boolean));
    const checks = CRM_STATUSES.map(
      (st) => `<label class="crm-filter-status-opt"><input type="checkbox" data-crm-filter-status="${escapeAttr(st)}" data-crm-filter-idx="${idx}"${picked.has(st) ? ' checked' : ''} /><span>${escapeHtml(st)}</span></label>`
    ).join('');
    return `<div class="crm-filter-status-grid" data-crm-filter-value-wrap="${idx}">${checks}</div>`;
  }
  if (def.type === 'status') {
    const opts = CRM_STATUSES.map(
      (st) => `<option value="${escapeAttr(st)}"${st === rule.value ? ' selected' : ''}>${escapeHtml(st)}</option>`
    ).join('');
    return `<select class="crm-settings-select" data-crm-filter-value="${idx}"><option value="">Pick status…</option>${opts}</select>`;
  }
  if (def.type === 'date' && !['within_last', 'older_than'].includes(rule.op)) {
    const v = String(rule.value || '').slice(0, 10);
    return `<input type="date" class="crm-settings-input" data-crm-filter-value="${idx}" value="${escapeAttr(v)}" />`;
  }
  if (def.type === 'date') {
    return `<input type="number" min="1" class="crm-settings-input crm-settings-input-narrow" data-crm-filter-value="${idx}" placeholder="Days" value="${escapeAttr(rule.value || '')}" />`;
  }
  return `<input type="text" class="crm-settings-input" data-crm-filter-value="${idx}" placeholder="Value…" value="${escapeAttr(rule.value || '')}" />`;
}

function crmFilterRuleHtml(rule, idx) {
  const fieldOpts = CRM_FIELD_DEFS.map(
    (f) => `<option value="${escapeAttr(f.id)}"${f.id === rule.field ? ' selected' : ''}>${escapeHtml(f.label)}</option>`
  ).join('');
  return `<div class="crm-filter-rule" data-crm-filter-idx="${idx}">
    <div class="crm-filter-rule-top">
      <select class="crm-settings-select" data-crm-filter-field="${idx}">${fieldOpts}</select>
      <select class="crm-settings-select" data-crm-filter-op="${idx}">${crmFilterOpOptions(rule.field, rule.op)}</select>
      <button type="button" class="crm-filter-remove" data-crm-filter-remove="${idx}" title="Remove filter" aria-label="Remove filter">×</button>
    </div>
    ${crmFilterValueInput(rule, idx)}
  </div>`;
}

function crmSortFieldOptions(selected) {
  return CRM_FIELD_DEFS.map(
    (f) => `<option value="${escapeAttr(f.id)}"${f.id === selected ? ' selected' : ''}>${escapeHtml(f.label)}</option>`
  ).join('');
}

function crmSettingsPanelHtml(panel) {
  if (panel === 'properties') {
    const checks = CRM_CARD_PROP_DEFS.map(
      (p) => `<label class="crm-prop-toggle">
        <input type="checkbox" data-crm-prop="${p.id}"${crmCardProps[p.id] ? ' checked' : ''} />
        <span>${escapeHtml(p.label)}</span>
      </label>`
    ).join('');
    return `<div class="crm-settings-head">
      <button type="button" class="crm-settings-back" data-crm-settings-panel="root" aria-label="Back">←</button>
      <span>Properties</span>
    </div>
    <p class="crm-settings-hint muted">Choose fields shown on kanban card previews.</p>
    <div class="crm-settings-section-body">${checks}</div>`;
  }

  if (panel === 'sort') {
    const secEnabled = Boolean(crmSort.secondary?.field);
    return `<div class="crm-settings-head">
      <button type="button" class="crm-settings-back" data-crm-settings-panel="root" aria-label="Back">←</button>
      <span>Sort</span>
    </div>
    <p class="crm-settings-hint muted">Order cards within each column (and table rows on this page).</p>
    <div class="crm-settings-section-body">
      <label class="crm-settings-row">
        <span class="crm-settings-label">Primary</span>
        <select class="crm-settings-select" id="crm-sort-primary-field">${crmSortFieldOptions(crmSort.primary.field)}</select>
        <select class="crm-settings-select crm-settings-select-narrow" id="crm-sort-primary-dir">
          <option value="asc"${crmSort.primary.dir === 'asc' ? ' selected' : ''}>A → Z</option>
          <option value="desc"${crmSort.primary.dir === 'desc' ? ' selected' : ''}>Z → A</option>
        </select>
      </label>
      <label class="crm-prop-toggle">
        <input type="checkbox" id="crm-sort-secondary-enable"${secEnabled ? ' checked' : ''} />
        <span>Then sort by</span>
      </label>
      <div class="crm-settings-sub${secEnabled ? '' : ' hidden'}" id="crm-sort-secondary-wrap">
        <label class="crm-settings-row">
          <span class="crm-settings-label">Secondary</span>
          <select class="crm-settings-select" id="crm-sort-secondary-field">${crmSortFieldOptions(crmSort.secondary?.field || 'name')}</select>
          <select class="crm-settings-select crm-settings-select-narrow" id="crm-sort-secondary-dir">
            <option value="asc"${crmSort.secondary?.dir === 'asc' ? ' selected' : ''}>A → Z</option>
            <option value="desc"${crmSort.secondary?.dir === 'desc' ? ' selected' : ''}>Z → A</option>
          </select>
        </label>
      </div>
      <label class="crm-prop-toggle">
        <input type="checkbox" id="crm-sort-pinned"${crmSort.pinnedFirst ? ' checked' : ''} />
        <span>Pinned leads first</span>
      </label>
      <p class="crm-settings-note muted">Dates: A→Z = oldest first. Status: pipeline order (Lead → Lost).</p>
    </div>`;
  }

  if (panel === 'filter') {
    if (!crmFilters.length) {
      return `<div class="crm-settings-head">
        <button type="button" class="crm-settings-back" data-crm-settings-panel="root" aria-label="Back">←</button>
        <span>Filter</span>
      </div>
      <p class="crm-settings-hint muted">Show only leads matching all rules. Rules apply to loaded kanban cards and the current table page.</p>
      <div class="crm-settings-section-body">
        <p class="crm-settings-empty muted">No filters yet.</p>
      </div>
      <div class="crm-settings-foot">
        <button type="button" class="btn ghost btn-sm" id="crm-filter-add">+ Add rule</button>
      </div>`;
    }
    return `<div class="crm-settings-head">
      <button type="button" class="crm-settings-back" data-crm-settings-panel="root" aria-label="Back">←</button>
      <span>Filter</span>
    </div>
    <p class="crm-settings-hint muted">Show only leads matching all rules below.</p>
    <div class="crm-settings-section-body" id="crm-filter-rules">${crmFilters.map((r, i) => crmFilterRuleHtml(r, i)).join('')}</div>
    <div class="crm-settings-foot">
      <button type="button" class="btn ghost btn-sm" id="crm-filter-add">+ Add rule</button>
      <button type="button" class="btn ghost btn-sm" id="crm-filter-clear">Clear all</button>
    </div>`;
  }

  const filterN = crmActiveFilterCount();
  const sortLabel = `${crmFieldDef(crmSort.primary.field).label} (${crmSort.primary.dir === 'desc' ? '↓' : '↑'})`;
  const propsOn = CRM_CARD_PROP_DEFS.filter((p) => crmCardProps[p.id]).length;
  return `<div class="crm-settings-head crm-settings-head-root"><span>View settings</span></div>
    <div class="crm-settings-nav">
      <button type="button" class="crm-settings-nav-item" data-crm-settings-panel="properties">
        <span class="crm-settings-nav-title">Properties</span>
        <span class="crm-settings-nav-meta muted">${propsOn} on card</span>
        <span class="crm-settings-chevron" aria-hidden="true">›</span>
      </button>
      <button type="button" class="crm-settings-nav-item" data-crm-settings-panel="sort">
        <span class="crm-settings-nav-title">Sort</span>
        <span class="crm-settings-nav-meta muted">${escapeHtml(sortLabel)}</span>
        <span class="crm-settings-chevron" aria-hidden="true">›</span>
      </button>
      <button type="button" class="crm-settings-nav-item" data-crm-settings-panel="filter">
        <span class="crm-settings-nav-title">Filter</span>
        <span class="crm-settings-nav-meta muted">${filterN ? `${filterN} active` : 'None'}</span>
        <span class="crm-settings-chevron" aria-hidden="true">›</span>
      </button>
    </div>`;
}

function crmCardPropsMenuHtml() {
  return `<div class="crm-props-menu" id="crm-props-menu">
    <button type="button" class="crm-props-gear" id="crm-props-toggle" title="View settings" aria-label="View settings" aria-expanded="false">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.07 7.07 0 0 0-1.63-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54c-.59.24-1.13.55-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.77 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94L2.89 14.5a.5.5 0 0 0-.12.64l1.92 3.32c.14.24.43.34.68.22l2.39-.96c.5.39 1.04.7 1.63.94l.36 2.54c.05.24.26.42.5.42h3.84c.24 0 .45-.18.5-.42l.36-2.54c.59-.24 1.13-.55 1.63-.94l2.39.96c.25.1.54 0 .68-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58zM12 15.5A3.5 3.5 0 1 1 12 8a3.5 3.5 0 0 1 0 7.5z"/></svg>
      ${crmSettingsBadgeHtml()}
    </button>
    <div class="crm-props-dropdown hidden" id="crm-props-dropdown" role="dialog" aria-label="CRM view settings">
      <div id="crm-settings-panel">${crmSettingsPanelHtml(crmSettingsPanel)}</div>
    </div>
  </div>`;
}

function paintCrmSettingsPanel(panel = crmSettingsPanel) {
  crmSettingsPanel = panel;
  const el = document.getElementById('crm-settings-panel');
  if (!el) return;
  el.innerHTML = crmSettingsPanelHtml(panel);
  bindCrmSettingsPanel();
}

function bindCrmSettingsPanel() {
  const panel = crmSettingsPanel;
  document.querySelectorAll('[data-crm-settings-panel]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      paintCrmSettingsPanel(btn.getAttribute('data-crm-settings-panel') || 'root');
    };
  });

  if (panel === 'properties') {
    document.querySelectorAll('[data-crm-prop]').forEach((input) => {
      input.onchange = () => {
        crmCardProps[input.dataset.crmProp] = input.checked;
        saveCrmCardProps(crmCardProps);
        paintCrmLeadsPanel();
        updateCrmSettingsBadge();
      };
    });
    return;
  }

  if (panel === 'sort') {
    const applySort = () => {
      const secOn = document.getElementById('crm-sort-secondary-enable')?.checked;
      crmSort = {
        primary: {
          field: document.getElementById('crm-sort-primary-field')?.value || 'name',
          dir: document.getElementById('crm-sort-primary-dir')?.value || 'asc',
        },
        secondary: secOn
          ? {
              field: document.getElementById('crm-sort-secondary-field')?.value || 'name',
              dir: document.getElementById('crm-sort-secondary-dir')?.value || 'asc',
            }
          : null,
        pinnedFirst: document.getElementById('crm-sort-pinned')?.checked !== false,
      };
      saveCrmSort(crmSort);
      paintCrmLeadsPanel();
    };
    document.getElementById('crm-sort-secondary-enable')?.addEventListener('change', (e) => {
      document.getElementById('crm-sort-secondary-wrap')?.classList.toggle('hidden', !e.target.checked);
      applySort();
    });
    ['crm-sort-primary-field', 'crm-sort-primary-dir', 'crm-sort-secondary-field', 'crm-sort-secondary-dir', 'crm-sort-pinned'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', applySort);
    });
    return;
  }

  if (panel === 'filter') {
    const persistFilters = () => {
      saveCrmFilters(crmFilters);
      paintCrmLeadsPanel();
      updateCrmSettingsBadge();
    };

    const rebuildRuleValue = (idx) => {
      const rule = crmFilters[idx];
      if (!rule) return;
      const wrap = document.querySelector(`[data-crm-filter-idx="${idx}"]`);
      const oldVal = wrap?.querySelector('[data-crm-filter-value-wrap], [data-crm-filter-value]');
      const parent = wrap;
      oldVal?.remove();
      if (parent) parent.insertAdjacentHTML('beforeend', crmFilterValueInput(rule, idx));
      bindFilterRule(idx);
    };

    const bindFilterRule = (idx) => {
      document.querySelector(`[data-crm-filter-field="${idx}"]`)?.addEventListener('change', (e) => {
        const def = crmFieldDef(e.target.value);
        const ops = CRM_FILTER_OPS[def.type] || CRM_FILTER_OPS.text;
        crmFilters[idx].field = e.target.value;
        crmFilters[idx].op = ops[0]?.id || 'contains';
        crmFilters[idx].value = '';
        const opSel = document.querySelector(`[data-crm-filter-op="${idx}"]`);
        if (opSel) opSel.innerHTML = crmFilterOpOptions(crmFilters[idx].field, crmFilters[idx].op);
        rebuildRuleValue(idx);
        persistFilters();
      });
      document.querySelector(`[data-crm-filter-op="${idx}"]`)?.addEventListener('change', (e) => {
        crmFilters[idx].op = e.target.value;
        if (!crmFilterNeedsValue(crmFilters[idx].op)) crmFilters[idx].value = '';
        rebuildRuleValue(idx);
        persistFilters();
      });
      document.querySelector(`[data-crm-filter-value="${idx}"]`)?.addEventListener('input', (e) => {
        crmFilters[idx].value = e.target.value;
        persistFilters();
      });
      document.querySelector(`[data-crm-filter-value="${idx}"]`)?.addEventListener('change', (e) => {
        crmFilters[idx].value = e.target.value;
        persistFilters();
      });
      document.querySelectorAll(`[data-crm-filter-status][data-crm-filter-idx="${idx}"]`).forEach((cb) => {
        cb.onchange = () => {
          const picked = [...document.querySelectorAll(`[data-crm-filter-status][data-crm-filter-idx="${idx}"]:checked`)].map(
            (el) => el.getAttribute('data-crm-filter-status')
          );
          crmFilters[idx].value = picked.join(',');
          persistFilters();
        };
      });
      document.querySelector(`[data-crm-filter-remove="${idx}"]`)?.addEventListener('click', () => {
        crmFilters.splice(idx, 1);
        paintCrmSettingsPanel('filter');
        persistFilters();
      });
    };

    crmFilters.forEach((_, idx) => bindFilterRule(idx));

    document.getElementById('crm-filter-add')?.addEventListener('click', () => {
      crmFilters.push({ field: 'name', op: 'contains', value: '' });
      paintCrmSettingsPanel('filter');
    });
    if (crmFilters.length) {
      document.getElementById('crm-filter-clear')?.addEventListener('click', () => {
        crmFilters = [];
        paintCrmSettingsPanel('filter');
        persistFilters();
      });
    }
  }
}

function updateCrmSettingsBadge() {
  const gear = document.getElementById('crm-props-toggle');
  if (!gear) return;
  gear.querySelector('.crm-settings-badge')?.remove();
  const badge = crmSettingsBadgeHtml();
  if (badge) gear.insertAdjacentHTML('beforeend', badge);
}

function crmKanbanHtml() {
  const c = counts?.counts || {};
  const searching = Boolean(crmSearchQ);
  return `<div class="crm-kanban">${CRM_STATUSES.map((status) => {
    const cards = crmKanbanCardsForStatus(status);
    const totalAll = c[status] != null ? c[status] : (crmKanban[status] || []).length;
    const countLabel = searching ? String(cards.length) : String(totalAll);
    const truncated = !searching && (crmKanban[status] || []).length < totalAll;
    return `<div class="crm-kanban-col ${crmMetricClass(status)}" data-kanban-status="${escapeAttr(status)}">
      <div class="crm-kanban-head">
        <div class="crm-kanban-title">
          <h4>${escapeHtml(status)}</h4>
          ${infoTip(CRM_STATUS_HINTS[status] || '')}
        </div>
        <span class="crm-kanban-count" title="${searching ? `${cards.length} match(es)` : `${(crmKanban[status] || []).length} loaded · ${totalAll} total`}">${escapeHtml(countLabel)}</span>
      </div>
      <div class="crm-kanban-cards" data-drop-status="${escapeAttr(status)}">${cards.length
        ? cards.map((lead) => crmKanbanCardHtml(lead)).join('')
        : `<p class="crm-kanban-empty muted">${searching ? 'No matches' : 'Drop here'}</p>`}</div>
      ${truncated ? `<p class="crm-kanban-truncated muted">Showing ${(crmKanban[status] || []).length} of ${totalAll} · search to find any</p>` : ''}
    </div>`;
  }).join('')}</div>`;
}

function crmBulkBarHtml() {
  const n = crmSelectedIds.size;
  if (!n) return '';
  const statusOpts = CRM_STATUSES.map(
    (st) => `<option value="${escapeAttr(st)}">${escapeHtml(st)}</option>`
  ).join('');
  return `<div class="crm-bulk-bar">
    <span class="crm-bulk-count">${n} selected</span>
    <select id="crm-bulk-status" class="crm-bulk-select" title="Move to status">
      <option value="">Move to…</option>${statusOpts}
    </select>
    <button type="button" class="btn primary btn-sm" id="crm-bulk-apply">Apply</button>
    <button type="button" class="btn ghost bad btn-sm" id="crm-bulk-delete">Delete</button>
    <button type="button" class="btn ghost btn-sm" id="crm-bulk-clear">Clear</button>
  </div>`;
}

function crmTableRowsHtml(leads) {
  const rows = crmProcessLeadList(leads);
  if (!rows.length) {
    return `<tr class="crm-empty-row"><td colspan="7">${crmActiveFilterCount() ? 'No leads match filters' : 'No leads found'}</td></tr>`;
  }
  return rows
    .map(
      (lead) => `<tr data-lead-id="${escapeAttr(lead.id)}" title="Open lead">
        <td class="crm-check-col" onclick="event.stopPropagation()">
          <input type="checkbox" class="crm-row-check" data-lead-id="${escapeAttr(lead.id)}"${crmSelectedIds.has(lead.id) ? ' checked' : ''} aria-label="Select lead" />
        </td>
        <td><strong>${escapeHtml(lead.name || 'Untitled')}</strong></td>
        <td class="crm-link-cell">${lead.url ? `<a href="${escapeAttr(lead.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${escapeHtml(crmTextPreview(crmLinkLabel(lead.url), 48))}</a>` : '—'}</td>
        <td>${crmStatusBadge(lead.status)}</td>
        <td><span class="crm-ice-preview">${escapeHtml(crmTextPreview(lead.msg, 120) || '—')}</span></td>
        <td class="muted">${formatCrmDate(lead.processingAt)}</td>
        <td><span class="crm-body-preview">${crmBodyPreview(lead.notes)}</span></td>
      </tr>`
    )
    .join('');
}

function crmTableHtml() {
  const totalPages = Math.max(1, Math.ceil(crmTotal / 50));
  const pageIds = crmLeads.map((l) => l.id);
  const allPageSelected = pageIds.length > 0 && pageIds.every((id) => crmSelectedIds.has(id));
  return `${crmBulkBarHtml()}<div class="crm-table-wrap">
    <table class="crm-table">
      <thead><tr>
        <th class="crm-check-col"><input type="checkbox" id="crm-select-all"${allPageSelected ? ' checked' : ''} title="Select all on page" aria-label="Select all on page" /></th>
        <th>Name</th><th>Link</th><th>Status</th><th>Ice-breaker</th><th>Processing at</th><th>Body</th>
      </tr></thead>
      <tbody>${crmTableRowsHtml(crmLeads)}</tbody>
    </table>
  </div>
  <div class="crm-pagination">
    <button type="button" class="btn ghost btn-sm" id="crm-prev" ${crmPage <= 1 ? 'disabled' : ''}>Previous</button>
    <span class="muted">Page ${crmPage} of ${totalPages} · ${crmTotal} lead${crmTotal === 1 ? '' : 's'}</span>
    <button type="button" class="btn ghost btn-sm" id="crm-next" ${crmPage >= totalPages ? 'disabled' : ''}>Next</button>
  </div>`;
}

const CRM_DRAWER_TABS = [
  { id: 'identity', label: 'Identity' },
  { id: 'contact', label: 'Contact' },
  { id: 'fit', label: 'Fit' },
  { id: 'conversation', label: 'Conversation' },
];

function crmDrawerMetric(label, value, extraStyle = '') {
  const v = String(value || '').trim() || '—';
  const style = extraStyle ? ` style="${escapeAttr(extraStyle)}"` : '';
  return `<div class="crm-drawer-metric"><span class="crm-drawer-metric-label">${escapeHtml(label)}</span><span class="crm-drawer-metric-val" title="${escapeAttr(v)}"${style}>${escapeHtml(crmTextPreview(v, 28))}</span></div>`;
}

function linkKindFromUrl(url) {
  let host = '';
  try {
    host = new URL(String(url || '').trim()).hostname.replace(/^www\./i, '').toLowerCase();
  } catch {
    return 'website';
  }
  if (host === 't.me' || host === 'telegram.me') return 'telegram';
  if (host === 'x.com' || host === 'twitter.com') return 'x';
  if (host.endsWith('linkedin.com')) return 'linkedin';
  if (host.endsWith('instagram.com')) return 'instagram';
  if (host === 'facebook.com' || host === 'fb.com') return 'facebook';
  if (host === 'github.com') return 'github';
  if (host === 'youtube.com' || host === 'youtu.be') return 'youtube';
  if (host.endsWith('tiktok.com')) return 'tiktok';
  if (host === 'medium.com' || host.endsWith('.medium.com')) return 'medium';
  if (host === 'discord.com' || host === 'discord.gg') return 'discord';
  if (host === 'wa.me' || host === 'whatsapp.com') return 'whatsapp';
  return 'website';
}

function linkKindIcon(url) {
  const kind = linkKindFromUrl(url);
  const common = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  const paths = {
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7h.01M12 17v-4a2 2 0 0 1 4 0v4"/>',
    x: '<path d="M5 5l14 14M19 5 5 19"/>',
    instagram: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>',
    facebook: '<path d="M14 8h2V5h-2c-2.2 0-3 1.3-3 3v2H9v3h2v6h3v-6h2l1-3h-3V8c0-.6.4-1 1-1z"/>',
    telegram: '<path d="M20 5 4 11l5 2 2 6 3-4 4 3 2-13z"/>',
    github: '<path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.6a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.3 12.3 0 0 0-6.2 0C6.4 2.4 5.3 2.7 5.3 2.7a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.1 3.1 6.3 6.1 6.6a3.4 3.4 0 0 0-.9 2.6V22"/>',
    youtube: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="m10 9 5 3-5 3V9z" fill="currentColor" stroke="none"/>',
    tiktok: '<path d="M14 6c.6 2.4 2.2 3.8 4 4v3c-1.6 0-3-.5-4-1.4V16a5 5 0 1 1-5-5c.3 0 .7 0 1 .1V14a2 2 0 1 0 2 2V6h2z"/>',
    medium: '<path d="M5 7v10M8 7c3 4 3 6 0 10M13 7c2.2 3.2 2.2 6.8 0 10M18 7c1.2 3 1.2 7 0 10"/>',
    discord: '<path d="M7 8c2-1 4-1.5 5-1.5S15 7 17 8l1 8s-1.5 2-3 2l-.8-1.5c-1 .4-2.2.5-3.2.5s-2.2-.1-3.2-.5L7 18c-1.5 0-3-2-3-2l1-8z"/><path d="M9 13h.01M15 13h.01"/>',
    whatsapp: '<path d="M6 18l-1 3 3-1a8 8 0 1 0-2-2z"/>',
    website: '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/>',
  };
  return `<svg ${common} aria-hidden="true">${paths[kind] || paths.website}</svg>`;
}

function bindExtraLinkIcons(row) {
  const input = row?.querySelector?.('.crm-extra-url');
  const ico = row?.querySelector?.('.crm-link-ico');
  if (!input || !ico) return;
  input.addEventListener('input', () => {
    ico.innerHTML = linkKindIcon(input.value);
  });
}

/** Monochrome channel marks for Conversation timestamps (inherit time color). */
const CHANNEL_MSG_ICONS = {
  linkedin:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.35" fill="currentColor"/></svg>',
  email:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"/></svg>',
  telegram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
  whatsapp:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2zm0 1.82c4.46 0 8.09 3.63 8.09 8.09 0 4.46-3.63 8.09-8.09 8.09-1.42 0-2.81-.37-4.02-1.07l-.29-.17-3.12.82.83-3.04-.19-.31a8.04 8.04 0 0 1-1.21-4.32c0-4.46 3.63-8.09 8.09-8.09zm4.58 10.47c-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14z"/></svg>',
};

const CHANNEL_MSG_LABELS = {
  linkedin: 'LinkedIn',
  x: 'X',
  instagram: 'Instagram',
  email: 'Email',
  telegram: 'Telegram',
  whatsapp: 'WhatsApp',
};

function inferNoteChannel(body) {
  const raw = String(body || '');
  const tagged = raw.match(/\bchannel=([a-z0-9_]+)\b/i);
  if (tagged) {
    const id = tagged[1].toLowerCase();
    if (CHANNEL_MSG_ICONS[id]) return id;
  }
  if (/^X DM sent\b/m.test(raw) || /\bX DM sent\b/i.test(raw)) return 'x';
  if (/\bIG (?:message|DM|ice)\b/i.test(raw) || /\binstagram\b/i.test(raw.slice(0, 120))) return 'instagram';
  if (/\btelegram\b/i.test(raw.slice(0, 160))) return 'telegram';
  if (/\bwhatsapp\b|\bwa\b/i.test(raw.slice(0, 160))) return 'whatsapp';
  if (/\bemail\b|\bgmail\b/i.test(raw.slice(0, 120))) return 'email';
  // Historical HALO notes were LinkedIn DMs
  return 'linkedin';
}

function parseConversationNotes(notes) {
  const raw = String(notes || '').replace(/\r\n/g, '\n').trim();
  if (!raw) return [];
  const chunks = raw.split(/\n(?=\[\d{4}-\d{2}-\d{2}T[^\]]+\])/);
  const messages = [];
  for (const chunk of chunks) {
    const header = chunk.match(/^\[([^\]]+)\]\s*([\s\S]*)$/);
    if (!header) continue;
    const at = header[1];
    const body = header[2];
    const channel = inferNoteChannel(body);
    const hits = [];
    const re = /inbound full:|outbound full:|full message:/gi;
    let match;
    while ((match = re.exec(body))) hits.push({ kind: match[0].toLowerCase(), index: match.index, len: match[0].length });
    for (let i = 0; i < hits.length; i++) {
      const start = hits[i].index + hits[i].len;
      const end = i + 1 < hits.length ? hits[i + 1].index : body.length;
      const text = body.slice(start, end).replace(/\s*\|\s*$/, '').trim();
      if (!text) continue;
      messages.push({
        side: hits[i].kind.startsWith('inbound') ? 'in' : 'out',
        at,
        text,
        channel,
      });
    }
  }
  return messages;
}

function chatTimeLabel(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  // Always English — never browser locale (ru etc.)
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(d);
}

function conversationChatHtml(lead) {
  const messages = parseConversationNotes(lead?.notes);
  const name = String(lead?.name || 'Lead').trim() || 'Lead';
  if (!messages.length) {
    return `<div class="halo-chat halo-chat-empty">
      <strong>${escapeHtml(name)}</strong>
      <p>No messages yet. The ice-breaker appears here after it is sent.</p>
    </div>`;
  }
  const bubbles = messages
    .map((msg) => {
      const who = msg.side === 'in' ? name : 'H.A.L.O.';
      const when = chatTimeLabel(msg.at);
      const ch = CHANNEL_MSG_ICONS[msg.channel] ? msg.channel : 'linkedin';
      const chLabel = CHANNEL_MSG_LABELS[ch] || ch;
      const chIcon = CHANNEL_MSG_ICONS[ch] || CHANNEL_MSG_ICONS.linkedin;
      const whenHtml = when
        ? `<span class="halo-msg-when"><span class="halo-msg-channel" title="${escapeAttr(chLabel)}" aria-label="${escapeAttr(chLabel)}">${chIcon}</span><time datetime="${escapeAttr(msg.at || '')}">${escapeHtml(when)}</time></span>`
        : '';
      return `<div class="halo-msg halo-msg-${msg.side}">
        <div class="halo-msg-meta"><span class="halo-msg-who">${escapeHtml(who)}</span>${whenHtml}</div>
        <div class="halo-msg-bubble">${escapeHtml(msg.text)}</div>
      </div>`;
    })
    .join('');
  return `<div class="halo-chat">
    <div class="halo-chat-head">${escapeHtml(name)}<span>Conversation</span></div>
    <div class="halo-chat-thread">${bubbles}</div>
  </div>`;
}

function extraLinkRowHtml(url) {
  return `<div class="crm-extra-link">
    <input type="url" class="crm-extra-url" value="${escapeAttr(url || '')}" placeholder="https://…" />
    <span class="crm-link-ico">${linkKindIcon(url || '')}</span>
  </div>`;
}

function crmDrawerHtml(lead) {
  if (!lead) return '';
  const allowedTabs = new Set(CRM_DRAWER_TABS.map((t) => t.id));
  const tab = allowedTabs.has(crmDrawerTab) ? crmDrawerTab : 'identity';
  const statusOpts = CRM_STATUSES.map(
    (st) => `<option value="${escapeAttr(st)}"${st === lead.status ? ' selected' : ''}>${escapeHtml(st)}</option>`
  ).join('');
  const lostOpts = [
    '<option value="">—</option>',
    ...CRM_LOST_REASONS.map(
      (r) =>
        `<option value="${escapeAttr(r.id)}"${lead.lostReason === r.id ? ' selected' : ''}>${escapeHtml(r.label)}</option>`
    ),
  ].join('');
  const msgOpts = [
    '<option value="">—</option>',
    ...CRM_MESSENGER_APPS.map(
      (a) =>
        `<option value="${escapeAttr(a.id)}"${lead.messengerApp === a.id ? ' selected' : ''}>${escapeHtml(a.label)}</option>`
    ),
  ].join('');
  const scoreN = Number(lead.leadScore);
  const scoreVal = Number.isFinite(scoreN) ? `${Math.round(scoreN)}/10` : '—';
  const scoreColor =
    Number.isFinite(scoreN) && typeof leadScoreColor === 'function' ? leadScoreColor(Math.round(scoreN)) : '';
  const locShort = crmTextPreview(lead.location, 24) || (String(lead.timezone || '').includes('/')
    ? String(lead.timezone).split('/').pop().replace(/_/g, ' ')
    : String(lead.timezone || '').trim());
  const tabsHtml = CRM_DRAWER_TABS.map(
    (t) =>
      `<button type="button" class="crm-drawer-tab${tab === t.id ? ' active' : ''}" data-crm-tab="${t.id}" role="tab" aria-selected="${tab === t.id}">${escapeHtml(t.label)}</button>`
  ).join('');
  return `<div id="crm-drawer-backdrop" class="crm-drawer-backdrop"></div>
    <aside id="crm-drawer" class="crm-drawer" role="dialog" aria-label="Lead details">
      <header class="crm-drawer-head">
        <div class="crm-drawer-head-main">
          <div class="crm-drawer-title-row">
            <h3>${escapeHtml(lead.name || (lead.__draft ? 'Untitled' : 'Untitled'))}</h3>
            <div class="crm-drawer-badges">${crmStatusBadge(lead.status)}</div>
          </div>
          <div class="crm-drawer-metrics" aria-label="Lead snapshot">
            ${crmDrawerMetric('Score', scoreVal, scoreColor ? `color:${scoreColor}` : '')}
            ${crmDrawerMetric('Last contact', lead.processingAt ? formatCrmDate(lead.processingAt) : '—')}
            ${crmDrawerMetric('Place', locShort)}
          </div>
        </div>
        <button type="button" class="ob-close" id="crm-drawer-close" aria-label="Close">×</button>
      </header>
      <div class="crm-drawer-tabs" role="tablist">${tabsHtml}</div>
      <div class="crm-drawer-body">
        <div class="crm-drawer-pane${tab === 'identity' ? '' : ' hidden'}" data-crm-pane="identity">
          <section class="crm-drawer-section">
            <h4 class="crm-drawer-section-title">Who</h4>
            <div class="crm-drawer-grid">
              <label class="field">Name<input type="text" id="crm-d-name" value="${escapeAttr(lead.name || '')}" placeholder="Optional — enrich fills later" /></label>
              <label class="field">Status<select id="crm-d-status">${statusOpts}</select></label>
              <label class="field crm-drawer-field-wide">Link ${lead.__draft || !lead.id ? '<span class="crm-req" title="Required">*</span>' : ''}
                <span class="crm-link-row">
                  <input type="url" id="crm-d-url" value="${escapeAttr(lead.url || '')}" placeholder="https://linkedin.com/in/…" required />
                  <span class="crm-link-ico" id="crm-d-url-ico">${linkKindIcon(lead.url || '')}</span>
                </span>
              </label>
              <div class="field crm-drawer-field-wide" id="crm-extra-links">
                ${(Array.isArray(lead.extraLinks) ? lead.extraLinks : []).map((item) => extraLinkRowHtml(item.url)).join('')}
              </div>
              <button type="button" class="crm-add-link" id="crm-add-link">Add more</button>
              <label class="field">Headline<input type="text" id="crm-d-headline" value="${escapeAttr(lead.headline || '')}" /></label>
              <label class="field">Company<input type="text" id="crm-d-company" value="${escapeAttr(lead.company || '')}" /></label>
              <label class="field crm-drawer-field-wide crm-about-field${lead.deepResearchedAt ? ' crm-about--deep' : ''}">
                <span>${lead.deepResearchedAt ? 'DeepResearch' : 'About'}</span>
                <textarea id="crm-d-about" rows="8">${escapeHtml(lead.about || '')}</textarea>
              </label>
            </div>
          </section>
        </div>
        <div class="crm-drawer-pane${tab === 'contact' ? '' : ' hidden'}" data-crm-pane="contact">
          <section class="crm-drawer-section">
            <h4 class="crm-drawer-section-title">Reach</h4>
            <div class="crm-drawer-grid">
              <label class="field">Email<input type="email" id="crm-d-email" value="${escapeAttr(lead.email || '')}" /></label>
              <label class="field">Location<input type="text" id="crm-d-location" value="${escapeAttr(lead.location || '')}" /></label>
              <label class="field">Timezone<input type="text" id="crm-d-timezone" value="${escapeAttr(lead.timezone || '')}" /></label>
              <label class="field">Messenger<select id="crm-d-messenger-app">${msgOpts}</select></label>
              <label class="field crm-drawer-field-wide">Phone / profile link<input type="text" id="crm-d-messenger-value" value="${escapeAttr(lead.messengerValue || '')}" /></label>
            </div>
          </section>
        </div>
        <div class="crm-drawer-pane${tab === 'fit' ? '' : ' hidden'}" data-crm-pane="fit">
          <section class="crm-drawer-section crm-drawer-section-score">
            ${leadScoreGaugeHtml(lead.leadScore, lead.scoreBreakdown, { always: true, compact: false })}
            ${
              lead.scoreBreakdown?.source
                ? `<p class="crm-drawer-hint muted">Source: ${escapeHtml(
                    String(lead.scoreBreakdown.source).replace(/_/g, ' ')
                  )}${
                    lead.scoreBreakdown.previousScore != null
                      ? ` · previous ${escapeHtml(String(lead.scoreBreakdown.previousScore))}/10`
                      : ''
                  }</p>`
                : ''
            }
            ${
              lead.scoreBreakdown?.summary
                ? `<p class="crm-drawer-hint muted">${escapeHtml(String(lead.scoreBreakdown.summary).slice(0, 280))}</p>`
                : ''
            }
          </section>
          <section class="crm-drawer-section">
            <h4 class="crm-drawer-section-title">Outcome</h4>
            <label class="field">Lost reason<select id="crm-d-lost-reason">${lostOpts}</select></label>
          </section>
        </div>
        <div class="crm-drawer-pane${tab === 'conversation' ? '' : ' hidden'}" data-crm-pane="conversation">
          ${conversationChatHtml(lead)}
        </div>
      </div>
      <footer class="crm-drawer-foot">
        ${lead.__draft || !lead.id ? '' : '<button type="button" class="btn ghost bad" id="crm-d-delete">Delete</button>'}
        <button type="button" class="btn primary" id="crm-d-save">${lead.__draft || !lead.id ? 'Create lead' : 'Save changes'}</button>
      </footer>
    </aside>`;
}

async function fetchCrmLeads() {
  crmLoading = true;
  paintCrmLeadsPanel();
  try {
    if (crmViewMode === 'kanban') {
      // Page safely — never request a range past total (avoids PostgREST 416).
      const all = [];
      let pageNum = 1;
      let total = Infinity;
      const pageSize = 200;
      while (pageNum <= 20) {
        const from = (pageNum - 1) * pageSize;
        if (Number.isFinite(total) && from >= total) break;
        const params = new URLSearchParams({ page: String(pageNum), limit: String(pageSize) });
        if (crmSearchQ) params.set('q', crmSearchQ);
        const data = await api(`/api/crm/leads?${params}`);
        const batch = data.leads || [];
        total = Number(data.total);
        if (!Number.isFinite(total)) total = all.length + batch.length;
        all.push(...batch);
        if (!batch.length || batch.length < pageSize || all.length >= total) break;
        pageNum += 1;
      }
      crmKanban = Object.fromEntries(CRM_STATUSES.map((st) => [st, []]));
      crmKanbanTotals = Object.fromEntries(CRM_STATUSES.map((st) => [st, 0]));
      for (const lead of all) {
        let st = lead.status;
        if (st === 'Proposal 1️⃣' || st === 'Proposal 1') st = 'Lead😴';
        if (st === 'Proposal 2️⃣' || st === 'Proposal 2') st = 'Conversation 💬';
        st = CRM_STATUSES.includes(st) ? st : 'Lead😴';
        lead.status = st;
        crmKanban[st].push(lead);
      }
      for (const st of CRM_STATUSES) {
        crmKanbanTotals[st] = crmKanban[st].length;
      }
    } else {
      if (!Number.isFinite(crmPage) || crmPage < 1) crmPage = 1;
      const params = new URLSearchParams({ page: String(crmPage), limit: '50' });
      if (crmStatusFilter) params.set('status', crmStatusFilter);
      if (crmSearchQ) params.set('q', crmSearchQ);
      let data;
      try {
        data = await api(`/api/crm/leads?${params}`);
      } catch (err) {
        if (/not satisfiable|PGRST103/i.test(String(err.message || ''))) {
          crmPage = 1;
          params.set('page', '1');
          data = await api(`/api/crm/leads?${params}`);
        } else {
          throw err;
        }
      }
      crmLeads = data.leads || [];
      crmTotal = data.total || 0;
      const maxPage = Math.max(1, Math.ceil((crmTotal || 0) / 50));
      if (crmPage > maxPage) {
        crmPage = maxPage;
        params.set('page', String(crmPage));
        data = await api(`/api/crm/leads?${params}`);
        crmLeads = data.leads || [];
        crmTotal = data.total || 0;
      }
    }
  } catch (e) {
    toast(e.message || 'Failed to load CRM leads', true);
    crmLeads = [];
    crmTotal = 0;
    crmKanban = {};
    crmKanbanTotals = {};
  } finally {
    crmLoading = false;
    paintCrmLeadsPanel();
  }
}

function paintCrmLeadsPanel() {
  const root = document.getElementById('crm-leads-root');
  if (!root) return;
  if (crmLoading) {
    root.innerHTML = '<div class="crm-loading">Loading leads…</div>';
    return;
  }
  root.innerHTML =
    crmViewMode === 'kanban'
      ? `<div class="crm-leads-panel crm-leads-panel-kanban">${crmKanbanHtml()}</div>`
      : `<div class="crm-leads-panel">${crmTableHtml()}</div>`;
  bindCrmLeadsEvents();
}

function openCrmDrawer(leadOrId) {
  let lead = null;
  if (leadOrId && typeof leadOrId === 'object' && leadOrId.__draft) {
    lead = leadOrId;
  } else if (typeof leadOrId === 'object' && leadOrId?.id) {
    lead = leadOrId;
  } else {
    lead =
      crmLeads.find((l) => l.id === leadOrId) ||
      CRM_STATUSES.flatMap((st) => crmKanban[st] || []).find((l) => l.id === leadOrId);
  }
  if (!lead) return;
  crmDrawerLead = { ...lead };
  crmDrawerTab = 'identity';
  const slot = document.getElementById('crm-drawer-slot');
  if (!slot) return;
  slot.innerHTML = crmDrawerHtml(crmDrawerLead);
  bindCrmDrawerEvents();
}

function closeCrmDrawer() {
  crmDrawerLead = null;
  crmDrawerTab = 'identity';
  const slot = document.getElementById('crm-drawer-slot');
  if (slot) slot.innerHTML = '';
}

function bindCrmDrawerEvents() {
  document.getElementById('crm-drawer-close')?.addEventListener('click', closeCrmDrawer);
  document.getElementById('crm-drawer-backdrop')?.addEventListener('click', closeCrmDrawer);
  document.getElementById('crm-d-save')?.addEventListener('click', saveCrmDrawer);
  document.getElementById('crm-add-link')?.addEventListener('click', () => {
    const box = document.getElementById('crm-extra-links');
    if (!box || box.querySelectorAll('.crm-extra-url').length >= 12) return;
    box.insertAdjacentHTML('beforeend', extraLinkRowHtml(''));
    bindExtraLinkIcons(box.lastElementChild);
  });
  document.getElementById('crm-d-url')?.addEventListener('input', (e) => {
    const ico = document.getElementById('crm-d-url-ico');
    if (ico) ico.innerHTML = linkKindIcon(e.target.value);
  });
  document.querySelectorAll('.crm-extra-link').forEach(bindExtraLinkIcons);
  document.getElementById('crm-d-delete')?.addEventListener('click', deleteCrmDrawer);
  document.querySelectorAll('[data-crm-tab]').forEach((btn) => {
    btn.onclick = () => {
      const allowed = new Set(CRM_DRAWER_TABS.map((t) => t.id));
      const next = String(btn.dataset.crmTab || '');
      crmDrawerTab = allowed.has(next) ? next : 'identity';
      document.querySelectorAll('[data-crm-tab]').forEach((b) => {
        const on = b.dataset.crmTab === crmDrawerTab;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll('[data-crm-pane]').forEach((pane) => {
        pane.classList.toggle('hidden', pane.dataset.crmPane !== crmDrawerTab);
      });
    };
  });
  const thread = document.querySelector('.halo-chat-thread');
  if (thread) thread.scrollTop = thread.scrollHeight;
}

async function saveCrmDrawer() {
  const link = String(document.getElementById('crm-d-url')?.value || '').trim();
  const patch = {
    name: document.getElementById('crm-d-name')?.value || '',
    url: document.getElementById('crm-d-url')?.value || '',
    status: document.getElementById('crm-d-status')?.value || 'Lead😴',
    location: document.getElementById('crm-d-location')?.value || '',
    timezone: document.getElementById('crm-d-timezone')?.value || '',
    email: document.getElementById('crm-d-email')?.value || '',
    headline: document.getElementById('crm-d-headline')?.value || '',
    company: document.getElementById('crm-d-company')?.value || '',
    about: document.getElementById('crm-d-about')?.value || '',
    extraLinks: [...document.querySelectorAll('.crm-extra-url')]
      .map((el) => String(el.value || '').trim())
      .filter(Boolean)
      .filter((url) => {
        try {
          const a = new URL(url);
          const b = new URL(link);
          const host = (h) => h.replace(/^www\./i, '').toLowerCase();
          const path = (p) => p.replace(/\/$/, '').toLowerCase();
          return !(host(a.hostname) === host(b.hostname) && path(a.pathname) === path(b.pathname));
        } catch {
          return true;
        }
      })
      .slice(0, 12)
      .map((url) => ({ url })),
    lostReason: document.getElementById('crm-d-lost-reason')?.value || '',
    messengerApp: document.getElementById('crm-d-messenger-app')?.value || '',
    messengerValue: document.getElementById('crm-d-messenger-value')?.value || '',
  };
  const isLinkedIn = /linkedin\.com\/in\//i.test(link);
  const isX = /(?:x\.com|twitter\.com)\/[A-Za-z0-9_]/i.test(link);
  if (!link || (!isLinkedIn && !isX)) {
    toast('Profile link must be a LinkedIn /in/ URL or an X profile', true);
    document.getElementById('crm-d-url')?.focus();
    return;
  }
  if ((crmDrawerLead?.__draft || !crmDrawerLead?.id) && !isLinkedIn) {
    toast('New leads created here need a LinkedIn /in/ URL', true);
    document.getElementById('crm-d-url')?.focus();
    return;
  }
  try {
    if (crmDrawerLead?.__draft || !crmDrawerLead?.id) {
      const data = await api('/api/crm/leads', {
        method: 'POST',
        body: JSON.stringify({
          ...patch,
          name: patch.name || 'New lead',
          status: 'Lead😴',
          url: link,
          processingAt: crmDrawerLead?.processingAt || new Date().toISOString(),
        }),
      });
      closeCrmDrawer();
      counts = await api('/api/notion/counts').catch(() => counts);
      await fetchCrmLeads();
      if (data.lead) openCrmDrawer(data.lead);
      toast('Lead created as Lead😴 — Stage A will check connect / accept next run');
      return;
    }
    await api(`/api/crm/leads/${crmDrawerLead.id}`, { method: 'PATCH', body: JSON.stringify(patch) });
    closeCrmDrawer();
    counts = await api('/api/notion/counts').catch(() => counts);
    await fetchCrmLeads();
    toast('Lead saved');
  } catch (e) {
    toast(e.message, true);
  }
}

async function deleteCrmDrawer() {
  if (!crmDrawerLead?.id || crmDrawerLead.__draft) {
    closeCrmDrawer();
    return;
  }
  if (!window.confirm('Delete this lead permanently?')) return;
  try {
    await api(`/api/crm/leads/${crmDrawerLead.id}`, { method: 'DELETE', body: '{}' });
    closeCrmDrawer();
    counts = await api('/api/notion/counts').catch(() => counts);
    await fetchCrmLeads();
    toast('Lead deleted');
  } catch (e) {
    toast(e.message, true);
  }
}

function bindCrmLeadsEvents() {
  document.querySelectorAll('tr[data-lead-id]').forEach((el) => {
    el.onclick = (e) => {
      if (e.target.closest('a, input, button, label')) return;
      openCrmDrawer(el.dataset.leadId);
    };
  });

  document.querySelectorAll('.crm-row-check').forEach((input) => {
    input.onchange = () => {
      if (input.checked) crmSelectedIds.add(input.dataset.leadId);
      else crmSelectedIds.delete(input.dataset.leadId);
      paintCrmLeadsPanel();
    };
  });

  const selectAll = document.getElementById('crm-select-all');
  if (selectAll) {
    selectAll.onchange = () => {
      for (const lead of crmLeads) {
        if (selectAll.checked) crmSelectedIds.add(lead.id);
        else crmSelectedIds.delete(lead.id);
      }
      paintCrmLeadsPanel();
    };
  }

  document.getElementById('crm-bulk-clear')?.addEventListener('click', () => {
    crmSelectedIds.clear();
    paintCrmLeadsPanel();
  });

  document.getElementById('crm-bulk-apply')?.addEventListener('click', () => runCrmBulkStatus());
  document.getElementById('crm-bulk-delete')?.addEventListener('click', () => runCrmBulkDelete());

  document.getElementById('crm-prev')?.addEventListener('click', () => {
    if (crmPage > 1) {
      crmPage -= 1;
      fetchCrmLeads();
    }
  });
  document.getElementById('crm-next')?.addEventListener('click', () => {
    const totalPages = Math.max(1, Math.ceil(crmTotal / 50));
    if (crmPage < totalPages) {
      crmPage += 1;
      fetchCrmLeads();
    }
  });

  if (crmViewMode === 'kanban') {
    bindCrmKanbanDragDrop();
    bindCrmCardMenus();
  }
}

async function runCrmBulkStatus() {
  const status = document.getElementById('crm-bulk-status')?.value || '';
  if (!status) {
    toast('Pick a status first', true);
    return;
  }
  const ids = [...crmSelectedIds];
  if (!ids.length) return;
  try {
    const data = await api('/api/crm/leads/bulk', {
      method: 'POST',
      body: JSON.stringify({ action: 'status', status, ids }),
    });
    crmSelectedIds.clear();
    counts = await api('/api/notion/counts').catch(() => counts);
    await fetchCrmLeads();
    toast(`Updated ${data.count || ids.length} lead(s)`);
  } catch (e) {
    toast(e.message, true);
  }
}

async function runCrmBulkDelete() {
  const ids = [...crmSelectedIds];
  if (!ids.length) return;
  if (!window.confirm(`Delete ${ids.length} lead(s) permanently?`)) return;
  try {
    const data = await api('/api/crm/leads/bulk', {
      method: 'POST',
      body: JSON.stringify({ action: 'delete', ids }),
    });
    crmSelectedIds.clear();
    counts = await api('/api/notion/counts').catch(() => counts);
    await fetchCrmLeads();
    toast(`Deleted ${data.count || ids.length} lead(s)`);
  } catch (e) {
    toast(e.message, true);
  }
}

function bindCrmKanbanDragDrop() {
  let suppressClick = false;

  document.querySelectorAll('.crm-kanban-card[draggable="true"]').forEach((card) => {
    card.addEventListener('dragstart', (e) => {
      if (e.target.closest('.crm-card-menu')) {
        e.preventDefault();
        return;
      }
      suppressClick = true;
      crmKanbanDragId = card.dataset.leadId;
      card.classList.add('crm-kanban-dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', card.dataset.leadId);
    });
    card.addEventListener('dragend', () => {
      card.classList.remove('crm-kanban-dragging');
      document.querySelectorAll('.crm-kanban-drop-over').forEach((el) => el.classList.remove('crm-kanban-drop-over'));
      crmKanbanDragId = null;
      setTimeout(() => {
        suppressClick = false;
      }, 80);
    });
    card.addEventListener('click', (e) => {
      if (suppressClick) return;
      if (e.target.closest('.crm-card-menu')) return;
      openCrmDrawer(card.dataset.leadId);
    });
  });

  document.querySelectorAll('[data-drop-status]').forEach((zone) => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      zone.classList.add('crm-kanban-drop-over');
    });
    zone.addEventListener('dragleave', (e) => {
      if (!zone.contains(e.relatedTarget)) zone.classList.remove('crm-kanban-drop-over');
    });
    zone.addEventListener('drop', async (e) => {
      e.preventDefault();
      zone.classList.remove('crm-kanban-drop-over');
      const leadId = e.dataTransfer.getData('text/plain') || crmKanbanDragId;
      const newStatus = zone.dataset.dropStatus;
      if (!leadId || !newStatus) return;
      await moveKanbanLead(leadId, newStatus);
    });
  });
}

function closeAllCrmCardMenus() {
  document.querySelectorAll('.crm-card-menu-drop').forEach((el) => el.classList.add('hidden'));
  document.querySelectorAll('.crm-card-menu-btn').forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
  document.querySelectorAll('.crm-kanban-card.crm-card-menu-open').forEach((card) => card.classList.remove('crm-card-menu-open'));
}

function bindCrmCardMenus() {
  document.querySelectorAll('[data-crm-menu-toggle]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const card = btn.closest('.crm-kanban-card');
      const drop = btn.closest('.crm-card-menu')?.querySelector('.crm-card-menu-drop');
      if (!drop) return;
      const willOpen = drop.classList.contains('hidden');
      closeAllCrmCardMenus();
      if (willOpen) {
        drop.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
        card?.classList.add('crm-card-menu-open');
      }
    });
  });

  document.querySelectorAll('[data-crm-pin]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-crm-pin');
      toggleCrmPin(id);
      closeAllCrmCardMenus();
      paintCrmLeadsPanel();
      toast(isCrmPinned(id) ? 'Lead pinned to top' : 'Lead unpinned');
    });
  });

  document.querySelectorAll('[data-crm-delete]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-crm-delete');
      closeAllCrmCardMenus();
      if (!window.confirm('Delete this lead permanently?')) return;
      try {
        await api(`/api/crm/leads/${id}`, { method: 'DELETE', body: '{}' });
        crmPinnedIds.delete(String(id));
        saveCrmPinnedIds(crmPinnedIds);
        counts = await api('/api/notion/counts').catch(() => counts);
        await fetchCrmLeads();
        toast('Lead deleted');
      } catch (err) {
        toast(err.message, true);
      }
    });
  });

  if (!window.__haloCrmCardMenuOutside) {
    window.__haloCrmCardMenuOutside = true;
    document.addEventListener('click', () => closeAllCrmCardMenus());
  }
}

async function moveKanbanLead(leadId, newStatus) {
  const oldStatus = CRM_STATUSES.find((st) => (crmKanban[st] || []).some((l) => l.id === leadId));
  if (!oldStatus || oldStatus === newStatus) return;

  const lead = (crmKanban[oldStatus] || []).find((l) => l.id === leadId);
  if (!lead) return;

  crmKanban[oldStatus] = (crmKanban[oldStatus] || []).filter((l) => l.id !== leadId);
  crmKanban[newStatus] = [{ ...lead, status: newStatus }, ...(crmKanban[newStatus] || [])];
  paintCrmLeadsPanel();

  try {
    await api(`/api/crm/leads/${leadId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: newStatus }),
    });
    counts = await api('/api/notion/counts').catch(() => counts);
    const tiles = document.querySelectorAll('[data-crm-status] .metric');
    if (counts?.counts) {
      tiles.forEach((el, i) => {
        const st = CRM_STATUSES[i];
        if (st && counts.counts[st] != null) el.textContent = counts.counts[st];
      });
      document.querySelectorAll('.crm-kanban-count').forEach((el, i) => {
        const st = CRM_STATUSES[i];
        if (st) el.textContent = (crmKanban[st] || []).length;
      });
    }
  } catch (e) {
    toast(e.message, true);
    await fetchCrmLeads();
  }
}

function bindCrmToolbar() {
  document.querySelectorAll('[data-crm-view]').forEach((btn) => {
    btn.onclick = () => {
      const mode = btn.dataset.crmView;
      if (mode === crmViewMode) return;
      crmViewMode = mode;
      crmPage = 1;
      if (mode === 'kanban') crmSelectedIds.clear();
      renderCrm();
    };
  });
  document.querySelectorAll('[data-crm-status]').forEach((btn) => {
    btn.onclick = () => {
      const st = btn.dataset.crmStatus;
      crmStatusFilter = crmStatusFilter === st ? '' : st;
      crmPage = 1;
      renderCrm();
    };
  });
  const searchInput = document.getElementById('crm-search');
  if (searchInput) {
    searchInput.value = crmSearchQ;
    const unlock = () => searchInput.removeAttribute('readonly');
    searchInput.addEventListener('focus', unlock);
    searchInput.addEventListener('pointerdown', unlock);
    const scrubAutofill = () => {
      if (crmSearchQ) return;
      if (searchInput.value) {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    };
    scrubAutofill();
    setTimeout(scrubAutofill, 50);
    setTimeout(scrubAutofill, 250);
    setTimeout(scrubAutofill, 800);
    let searchTimer;
    searchInput.oninput = () => {
      clearTimeout(searchTimer);
      crmSearchQ = searchInput.value.trim();
      if (crmViewMode === 'kanban' && !crmLoading) paintCrmLeadsPanel();
      searchTimer = setTimeout(() => {
        crmPage = 1;
        fetchCrmLeads();
      }, 280);
    };
  }

  const propsBtn = document.getElementById('crm-props-toggle');
  const propsDrop = document.getElementById('crm-props-dropdown');
  if (propsBtn && propsDrop) {
    propsBtn.onclick = (e) => {
      e.stopPropagation();
      const open = !propsDrop.classList.contains('hidden');
      if (open) {
        propsDrop.classList.add('hidden');
        propsBtn.setAttribute('aria-expanded', 'false');
        crmSettingsPanel = 'root';
      } else {
        propsDrop.classList.remove('hidden');
        propsBtn.setAttribute('aria-expanded', 'true');
        paintCrmSettingsPanel('root');
      }
    };
    propsDrop.onclick = (e) => e.stopPropagation();
    if (!window.__haloCrmPropsOutside) {
      window.__haloCrmPropsOutside = true;
      document.addEventListener('click', () => {
        const drop = document.getElementById('crm-props-dropdown');
        const btn = document.getElementById('crm-props-toggle');
        if (!drop || drop.classList.contains('hidden')) return;
        drop.classList.add('hidden');
        btn?.setAttribute('aria-expanded', 'false');
        crmSettingsPanel = 'root';
      });
    }
  }

  document.getElementById('crm-add-lead')?.addEventListener('click', () => {
    openCrmDrawer({
      __draft: true,
      id: null,
      name: '',
      url: '',
      status: 'Lead😴',
      msg: '',
      notes: '',
      location: '',
      timezone: '',
      email: '',
      lostReason: '',
      messengerApp: '',
      messengerValue: '',
      processingAt: new Date().toISOString(),
    });
  });
}

function crmMetricChip(key, val) {
  const cls = crmMetricClass(key);
  return `<div class="crm-chip ${cls}" title="${escapeAttr(key)}">
    <span class="crm-chip-label">${key}</span>
    <span class="crm-chip-val">${val ?? '—'}</span>
  </div>`;
}

function openNotionBtn(url, { sm = false } = {}) {
  const href = url || '#';
  const size = sm ? ' btn-sm' : '';
  return `<a class="btn btn-notion${size}" href="${escapeAttr(href)}" target="_blank" rel="noopener" title="Open Notion CRM">${ICONS.notionImg}<span>Open Notion</span></a>`;
}

function pageSection(title, hint, inner) {
  return `<section class="page-section">
    <div class="page-section-head">
      <h2 class="section-title" title="${escapeAttr(hint || title)}">${title}</h2>
      ${hint ? `<span class="section-hint">${escapeHtml(hint)}</span>` : ''}
    </div>
    ${inner}
  </section>`;
}

function navWarnBadge(title) {
  return `<span class="nav-warn-badge" title="${escapeAttr(title)}" aria-label="${escapeAttr(title)}">
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor"/>
      <path fill="#fff" d="M12 7.25a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1zm0 9.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/>
    </svg>
  </span>`;
}

function navProblemDot(title) {
  return `<span class="nav-problem-dot" title="${escapeAttr(title)}" aria-label="${escapeAttr(title)}"></span>`;
}

function navChannelBadge(id) {
  const linkedinProblem = settings?.linkedinSessionOk === false;
  const xPasscodeWarn = settings?.x?.needsPasscode === true;
  const igProblem = settings?.channels?.instagram && settings?.igSessionOk === false;
  if (id === 'linkedin' && linkedinProblem) return navWarnBadge('LinkedIn session inactive');
  if (id === 'x' && xPasscodeWarn) return navWarnBadge('X chat passcode needed');
  if (id === 'instagram' && igProblem) return navWarnBadge('Instagram session inactive');
  return '';
}

function renderNav() {
  const byId = Object.fromEntries(NAV.map((n) => [n.id, n]));
  const integrationsProblem = settings?.integrationsHasProblem === true;
  const recent = readRecentChannels();
  const channelsCollapsed = readChannelsCollapsed();
  navEl.innerHTML = NAV_GROUPS.map((g) => {
    const hubIds = g.ids || [];
    const recentIds = g.recentChannels ? recent : [];
    const showRecent = !(g.recentChannels && channelsCollapsed);
    const ids = [...hubIds, ...(showRecent ? recentIds.filter((id) => !hubIds.includes(id)) : [])];
    const items = ids
      .map((id) => byId[id])
      .filter(Boolean)
      .map((n) => {
        const channelWarn = Boolean(navChannelBadge(n.id));
        const profileWarn = n.id === 'profile' && integrationsProblem;
        const warn = channelWarn || profileWarn;
        const badge = navChannelBadge(n.id) || (profileWarn ? navProblemDot('Credentials need attention') : '');
        const recentClass = recentIds.includes(n.id) ? ' nav-item-recent nav-item-channel-child' : '';
        const isHub = n.id === 'channels';
        // Never nest <button> inside <button> — browser ejects the chevron onto its own row.
        const inner = `<span class="nav-ico">${ICONS[n.id] || ICONS.channels || ''}</span><span class="label-text">${n.label}</span>${badge}`;
        if (isHub) {
          // Chevron to the RIGHT of Channels (same row). Never nest buttons.
          return `<div class="nav-channels-hub-row">
      <button type="button" class="nav-item ${page === n.id ? 'active' : ''} nav-item-channels-hub" data-page="${n.id}" title="${escapeAttr(n.title)}">${inner}</button>
      <button type="button" class="nav-channels-collapse${channelsCollapsed ? ' is-collapsed' : ''}" data-channels-collapse title="${channelsCollapsed ? 'Show recent channels' : 'Hide recent channels'}" aria-label="${channelsCollapsed ? 'Show recent channels' : 'Hide recent channels'}" aria-expanded="${channelsCollapsed ? 'false' : 'true'}"><span class="nav-channels-chevron" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg"><path class="nav-channels-chevron-stem" d="M8 3.25v9.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path class="nav-channels-chevron-head" d="M4.4 8.9 8 12.4l3.6-3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>
    </div>`;
        }
        return `<button type="button" class="nav-item ${page === n.id ? 'active' : ''}${warn ? ' nav-item-warn' : ''}${recentClass}" data-page="${n.id}" title="${escapeAttr(n.title)}">${inner}</button>`;
      })
      .join('');
    if (!items) return '';
    const labelHtml =
      g.hideLabel || !g.label ? '' : `<div class="nav-group-label">${g.label}</div>`;
    return `<div class="nav-group${g.recentChannels ? ' nav-group-channels' : ''}">${labelHtml}${items}</div>`;
  }).join('');
  navEl.querySelectorAll('[data-channels-collapse]').forEach((btn) => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      writeChannelsCollapsed(!readChannelsCollapsed());
      renderNav();
    };
  });
  navEl.querySelectorAll('[data-page]').forEach((btn) => {
    btn.onclick = () => {
      page = btn.dataset.page;
      if (CHANNEL_DEFS.some((c) => c.id === page)) touchRecentChannel(page);
      if (page === 'profile') {
        openProfileTile = '';
        const h = (location.hash || '').replace(/^#/, '');
        if (/^(profile-)?(general|integrations|billing|admin)$/.test(h)) {
          history.replaceState(null, '', location.pathname + location.search);
        }
      }
      setNavOpen(false);
      render();
    };
  });

  const brain = byId.brain;
  if (navBrainSlot && brain) {
    const active = page === 'brain' ? ' active' : '';
    navBrainSlot.innerHTML = `<div class="sidebar-brain-glow${active}">
      <button type="button" class="sidebar-brain-btn${active}" data-page="brain" title="${escapeAttr(brain.title)}">
        <span class="nav-ico">${ICONS.brain}</span>
        <span class="label-text">${brain.label}</span>
      </button>
    </div>`;
    navBrainSlot.querySelector('[data-page="brain"]').onclick = () => {
      page = 'brain';
      setNavOpen(false);
      render();
    };
  }
}

function setNavOpen(open) {
  const on = !!open;
  document.body.classList.toggle('nav-open', on);
  const backdrop = document.getElementById('nav-backdrop');
  const menuBtn = document.getElementById('btn-menu');
  if (backdrop) {
    backdrop.classList.toggle('hidden', !on);
    backdrop.setAttribute('aria-hidden', on ? 'false' : 'true');
  }
  if (menuBtn) menuBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
  if (on && notifyOpen) setNotifyOpen(false);
}

function updateBell() {
  const n = notifications.unread || 0;
  if (n > 0) {
    bellBadge.textContent = n > 99 ? '99+' : String(n);
    bellBadge.classList.remove('hidden');
  } else {
    bellBadge.classList.add('hidden');
  }
}

function formatNotifyTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  try {
    // Dashboard UI is English — do not follow the browser OS locale.
    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(d);
  } catch {
    return d.toLocaleString('en-US');
  }
}

function linkifyNotifyMessage(text) {
  const escaped = escapeHtml(text || '');
  return escaped.replace(
    /(https?:\/\/[^\s<]+)/g,
    '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'
  );
}

function renderNotifyPanel() {
  const items = notifications.items || [];
  notifyList.innerHTML = items.length
    ? items
        .map(
          (it) => `<div class="notify-item sev-${escapeAttr(it.severity || 'info')} ${it.read ? '' : 'unread'}" data-id="${escapeAttr(it.id)}" title="Click to mark as read">
            <div class="n-title">${escapeHtml(it.title)}</div>
            <div class="n-msg">${linkifyNotifyMessage(it.message)}</div>
            <div class="n-meta">${escapeHtml(formatNotifyTime(it.createdAt))}${it.read ? ' · read' : ''}</div>
          </div>`
        )
        .join('')
    : `<div class="muted">No notifications</div>`;

  notifyList.querySelectorAll('.notify-item').forEach((el) => {
    el.onclick = async (ev) => {
      if (ev.target && ev.target.closest && ev.target.closest('a')) return;
      try {
        const data = await api(`/api/notifications/${el.dataset.id}/read`, { method: 'POST', body: '{}' });
        notifications = listFrom(data, notifications);
        if (data.item) {
          const idx = notifications.items.findIndex((i) => i.id === data.item.id);
          if (idx >= 0) notifications.items[idx] = data.item;
        }
        notifications.unread = data.unread ?? notifications.items.filter((i) => !i.read).length;
        updateBell();
        renderNotifyPanel();
      } catch (e) {
        toast(e.message, true);
      }
    };
  });
}

function listFrom(data, prev) {
  if (data.items) return { items: data.items, unread: data.unread || 0 };
  return prev;
}

async function refreshNotifications() {
  try {
    const data = await api('/api/notifications');
    notifications = { items: data.items || [], unread: data.unread || 0 };
    updateBell();
    if (notifyOpen) renderNotifyPanel();
  } catch {
    /* ignore */
  }
}

/** Persist switch toggles immediately and keep in-memory settings in sync */
async function persistSwitches(patch) {
  try {
    const data = await api('/api/settings/switches', { method: 'POST', body: JSON.stringify(patch) });
    settings = data.settings;
    // keep local channel/stage flags consistent
    return true;
  } catch (e) {
    toast(e.message, true);
    return false;
  }
}

function bindSwitchAutosave() {
  const master = document.getElementById('master');
  const stageA = document.getElementById('stageA');
  const stageB = document.getElementById('stageB');
  const chLi = document.getElementById('ch-linkedin');
  const chX = document.getElementById('ch-x');
  const chIg = document.getElementById('ch-instagram');
  const chEmail = document.getElementById('ch-email');
  const chTg = document.getElementById('ch-telegram');
  const chWa = document.getElementById('ch-whatsapp');
  const deepResearch = document.getElementById('deepResearch');

  const persistAndRefresh = async (patch) => {
    await persistSwitches(patch);
    if (
      page === 'dashboard' ||
      page === 'linkedin' ||
      page === 'instagram' ||
      page === 'x' ||
      page === 'email' ||
      page === 'telegram' ||
      page === 'whatsapp'
    ) {
      render();
    }
  };

  const channelPatch = () => ({
    linkedin: chLi ? chLi.checked : settings.channels.linkedin,
    x: chX ? chX.checked : settings.channels.x,
    instagram: chIg ? chIg.checked : settings.channels.instagram,
    email: chEmail ? chEmail.checked : settings.channels.email,
    telegram: chTg ? chTg.checked : settings.channels.telegram,
    whatsapp: chWa ? chWa.checked : settings.channels?.whatsapp,
  });

  if (master) {
    master.onchange = async () => {
      const on = master.checked;
      // Master ON → both stages ON; Master OFF → both stages OFF
      if (stageA) stageA.checked = on;
      if (stageB) stageB.checked = on;
      settings.masterEnabled = on;
      settings.stageA.enabled = on;
      settings.stageB.enabled = on;
      await persistAndRefresh({
        masterEnabled: on,
        stageAEnabled: on,
        stageBEnabled: on,
        _masterSource: true,
        channels: channelPatch(),
      });
    };
  }

  const onStageSwitch = async () => {
    const aOn = stageA ? stageA.checked : settings.stageA.enabled;
    const bOn = stageB ? stageB.checked : settings.stageB.enabled;
    // Master is ON only when BOTH stages are on
    if (master) master.checked = aOn && bOn;
    settings.masterEnabled = aOn && bOn;
    settings.stageA.enabled = aOn;
    settings.stageB.enabled = bOn;
    await persistAndRefresh({
      stageAEnabled: aOn,
      stageBEnabled: bOn,
      channels: channelPatch(),
    });
  };

  if (stageA) stageA.onchange = onStageSwitch;
  if (stageB) stageB.onchange = onStageSwitch;

  const onChannel = async () => {
    await persistAndRefresh({ channels: channelPatch() });
  };
  [chLi, chX, chIg, chEmail, chTg, chWa].forEach((el) => {
    if (el) el.onchange = onChannel;
  });
  if (deepResearch) {
    deepResearch.onchange = async () => {
      if (!deepResearchUnlocked()) {
        deepResearch.checked = false;
        toast('DeepResearch is a Premium feature', true);
        return;
      }
      settings.deepResearch = deepResearch.checked;
      await persistAndRefresh({ deepResearch: deepResearch.checked });
    };
  }
}

function channelTile(key, label, enabled, { comingSoon = false, leadsPerCycle = null, leadsPerCycleLabel = null, leadsEditable = true, leadsInputId = 'dashConnectInvites', leadsMax = 100 } = {}) {
  const cycleLabel = leadsPerCycleLabel || LEADS_PER_CYCLE_LABEL;
  const title = comingSoon
    ? `${label} placeholder channel`
    : `Enable or disable ${label} outreach channel`;
  const leadsRow =
    leadsPerCycle != null && !comingSoon && leadsEditable
      ? `<label class="field field-tight channel-leads-field" title="${escapeAttr(cycleLabel)}">
          <span class="channel-stat-label">${escapeHtml(cycleLabel)}</span>
          <input type="number" id="${leadsInputId}" class="sync-max-input" min="0" max="${Number(leadsMax) || 100}" step="1" value="${Number.isFinite(Number(leadsPerCycle)) ? Number(leadsPerCycle) : 0}" />
        </label>`
      : leadsPerCycle != null
        ? `<div class="channel-stat" title="${escapeAttr(cycleLabel)}">
            <span class="channel-stat-label">${escapeHtml(cycleLabel)}</span>
            <span class="channel-stat-val">${leadsPerCycle}</span>
          </div>`
        : '';
  return `<div class="tile" title="${escapeAttr(title)}">
    <h3 title="${escapeAttr(title)}">${label} ${comingSoon ? '<span class="badge off">soon</span>' : enabled ? '<span class="badge">active</span>' : '<span class="badge off">off</span>'}</h3>
    ${leadsRow}
    <div class="row">${switchEl(`ch-${key}`, enabled, title)}
      <span class="muted">${enabled ? 'On' : 'Off'}</span>
    </div>
  </div>`;
}

function infoTip(text) {
  const t = String(text || '').trim();
  if (!t) return '';
  return `<span class="info-tip" tabindex="0">
    <span class="info-tip-ico" aria-hidden="true">i</span>
    <span class="info-tip-bubble" role="tooltip">${escapeHtml(t)}</span>
  </span>`;
}

function deepResearchUnlocked() {
  const role = String(haloMe?.role || '').toLowerCase();
  const ws = String(haloMe?.workspaceId || '').toLowerCase();
  return role === 'owner' || ws === 'default' || ws === 'waffi';
}

function deepResearchInfoTip(s) {
  const tools = Array.isArray(s?.deepResearchTools) && s.deepResearchTools.length
    ? s.deepResearchTools
    : [
        { title: 'Website reader', blurb: 'HTTP homepage first; Apify Web Fetch on antibot.' },
        { title: 'Brave Search', blurb: 'Short searches from card fields and sub-link domains.' },
      ];
  const list = tools
    .map(
      (t) =>
        `<li>
          <span class="deep-tools-li-ico" aria-hidden="true">◆</span>
          <span><strong>${escapeHtml(t.title || t.id || 'Tool')}</strong><span class="deep-tools-li-blurb">${escapeHtml(t.blurb || '')}</span></span>
        </li>`
    )
    .join('');
  return `<span class="info-tip info-tip-panel deep-info-tip" tabindex="0">
    <span class="info-tip-ico deep-info-ico" aria-hidden="true">i</span>
    <span class="info-tip-bubble deep-tools-bubble" role="tooltip">
      <span class="deep-tools-head">
        <span class="deep-tools-mark" aria-hidden="true">${ICONS.deepResearch || ''}</span>
        <strong class="deep-tools-title">DeepResearch</strong>
        <span class="deep-premium-pill">Premium</span>
      </span>
      <p class="deep-tools-lead">Runs after basic enrich — before score and ice. Never opens the main profile Link.</p>
      <ul class="deep-tools-list">${list}</ul>
      <p class="deep-tools-note">Included on Growth+ plans. Starter cabinets see this tile locked.</p>
    </span>
  </span>`;
}

function leadQualityCardHtml() {
  const all = Object.values(crmKanban || {}).flat();
  const scored = all.filter((l) => l.leadScore != null && Number.isFinite(Number(l.leadScore)));
  if (!scored.length) {
    return `<div class="tile lead-quality-tile muted" title="ICP scores fill in after LinkedIn enrich">
      <h3>Lead Quality</h3>
      <p class="muted">Scores (1–10) appear after Apify enrich vs Client portrait.</p>
    </div>`;
  }
  const avg = Math.round((scored.reduce((s, l) => s + Number(l.leadScore), 0) / scored.length) * 10) / 10;
  let hot = 0;
  let warm = 0;
  let cold = 0;
  for (const l of scored) {
    const n = Number(l.leadScore);
    if (n >= 8) hot++;
    else if (n >= 5) warm++;
    else cold++;
  }
  return `<div class="tile lead-quality-tile" title="ICP fit from LinkedIn enrich">
    <h3>Lead Quality</h3>
    <div class="lead-quality-avg">Avg <strong>${avg}</strong>/10 · ${scored.length} scored</div>
    <div class="lead-quality-dist muted">${hot} hot (8–10) · ${warm} warm (5–7) · ${cold} cold (1–4)</div>
  </div>`;
}

function renderDashboard() {
  const s = settings;
  const c = counts?.counts || {};
  setPageHeader('Dashboard', 'CRM health, stages, and channels');
  titleEl.title = 'Overview';
  const stageAInfo = s.stageA.hint || 'Stage A: find leads, send ice-breakers, and connection invites.';
  const stageBInfo = s.stageB.hint || 'Stage B: read inbox replies and run silence follow-ups.';
  const silenceInfo = 'After N business days without a reply, mark the lead Lost. Toggle skips Saturday/Sunday when counting.';
  view.innerHTML = `
    <div class="dash-top-split">
      <div class="dash-crm-hero card">
        <div class="dash-crm-hero-top">
          <h3 class="dash-section-label">CRM snapshot</h3>
          <button type="button" class="btn ghost btn-sm dash-crm-open-btn" id="goto-crm" title="Open CRM page">CRM</button>
        </div>
        <div class="dash-crm-body">
          ${buildCrmSnapshotDonut(c)}
        </div>
      </div>

      <div class="dash-stage-rail">
        <div class="tile tile-compact dash-rail-master">
          <div class="tile-compact-head">
            <h3>Master ${s.masterEnabled ? '<span class="badge">both on</span>' : '<span class="badge off">off</span>'}</h3>
            ${switchEl('master', s.masterEnabled, 'Enable both stages')}
          </div>
        </div>
        <div class="dash-stage-pair">
          <div class="tile tile-compact">
            <div class="tile-compact-head">
              <h3>Stage A ${infoTip(stageAInfo)}</h3>
              ${switchEl('stageA', s.stageA.enabled, stageAInfo)}
            </div>
            <div class="interval-row" title="Stage A interval">
              <input type="number" id="stageAValue" min="1" step="1" value="${s.stageA.intervalValue}" />
              ${unitSelect('stageAUnit', s.stageA.intervalUnit)}
            </div>
          </div>
          <div class="tile tile-compact">
            <div class="tile-compact-head">
              <h3>Stage B ${infoTip(stageBInfo)}</h3>
              ${switchEl('stageB', s.stageB.enabled, stageBInfo)}
            </div>
            <div class="interval-row" title="Stage B interval">
              <input type="number" id="stageBValue" min="6" step="1" value="${s.stageB.intervalValue}" />
              ${unitSelect('stageBUnit', s.stageB.intervalUnit)}
            </div>
          </div>
        </div>
        <div class="tile tile-compact dash-rail-silence">
          <div class="tile-compact-head">
            <h3>Silence ${infoTip(silenceInfo)}</h3>
            ${switchEl('silenceWeekends', s.silenceSkipWeekends, 'Skip weekends when counting silence days')}
          </div>
          <label class="field field-tight" title="Silence business days">
            <input type="number" id="silenceDays" min="1" step="1" value="${s.silenceBusinessDays}" />
          </label>
        </div>
      </div>
    </div>

    <div class="dash-channels-row">
      ${channelTile('linkedin', 'LinkedIn', s.channels.linkedin, {
        leadsPerCycle: s.linkedin.connectMaxPerRun,
        leadsPerCycleLabel: LEADS_PER_CYCLE_LABEL,
        leadsEditable: true,
      })}
      ${channelTile('x', 'X', s.channels.x, {
        leadsPerCycle: s.x?.leadsPerRun ?? 5,
        leadsPerCycleLabel: 'New X leads per Stage A',
        leadsEditable: true,
        leadsInputId: 'dashXLeadsPerRun',
        leadsMax: 20,
      })}
      ${channelTile('instagram', 'Instagram', s.channels.instagram, {
        leadsPerCycle: s.instagram?.leadsPerRun ?? 3,
        leadsPerCycleLabel: 'New IG leads per Stage A',
        leadsEditable: true,
        leadsInputId: 'dashIgLeadsPerRun',
        leadsMax: 20,
      })}
      ${channelTile('telegram', 'Telegram', s.channels.telegram)}
      ${channelTile('whatsapp', 'WhatsApp', s.channels?.whatsapp)}
    </div>
    <div class="tile deep-research-tile${deepResearchUnlocked() ? '' : ' deep-research-tile--locked'}" title="Premium: DeepResearch after basic enrich">
      <div class="deep-research-head">
        <span class="deep-research-ico" aria-hidden="true">${ICONS.deepResearch || ''}</span>
        <div class="deep-research-titles">
          <h3>DeepResearch ${deepResearchInfoTip(s)}</h3>
          <span class="deep-premium-pill">Premium</span>
        </div>
      </div>
      <div class="row deep-research-controls">
        ${
          deepResearchUnlocked()
            ? `${switchEl('deepResearch', !!s.deepResearch, 'Enable DeepResearch after basic enrich')}
        <span class="muted">${s.deepResearch ? 'On' : 'Off'}</span>`
            : `<span class="muted">Available on Growth+ · contact WAFFi to unlock</span>`
        }
      </div>
    </div>
    <div class="card analytics-canvas" id="analytics-canvas">
      <div class="analytics-toolbar">
        <div class="analytics-tabs" role="tablist">
          <button type="button" class="analytics-tab active" data-tab="pipeline">Pipeline</button>
          <button type="button" class="analytics-tab" data-tab="rates">Rates</button>
          <button type="button" class="analytics-tab" data-tab="lost">Lost reasons</button>
          <button type="button" class="analytics-tab" data-tab="outreach">Outreach</button>
          <button type="button" class="analytics-tab" data-tab="health">Session</button>
        </div>
        <div class="analytics-controls">
          <select id="analytics-range" title="Timeframe">
            <optgroup label="Hours">
              <option value="1h">Last 1 hour</option>
              <option value="6h">Last 6 hours</option>
              <option value="12h">Last 12 hours</option>
              <option value="24h">Last 24 hours</option>
            </optgroup>
            <optgroup label="Days">
              <option value="3d">Last 3 days</option>
              <option value="7d">Last 7 days</option>
              <option value="14d">Last 14 days</option>
              <option value="30d" selected>Last 30 days</option>
              <option value="60d">Last 60 days</option>
              <option value="90d">Last 90 days</option>
            </optgroup>
            <optgroup label="Longer">
              <option value="180d">Last 6 months</option>
              <option value="365d">Last year</option>
              <option value="all">All available</option>
            </optgroup>
            <optgroup label="Custom">
              <option value="custom">Custom range…</option>
            </optgroup>
          </select>
          <select id="analytics-bucket" title="Bucket / interval">
            <option value="auto" selected>Interval: Auto</option>
            <option value="hour">Hourly</option>
            <option value="day">Daily</option>
            <option value="week">Weekly</option>
          </select>
        </div>
      </div>
      <div class="analytics-custom-range" id="analytics-custom-range" hidden>
        <label class="analytics-date-field">
          <span>From</span>
          <input type="datetime-local" id="analytics-from" />
        </label>
        <label class="analytics-date-field">
          <span>To</span>
          <input type="datetime-local" id="analytics-to" />
        </label>
        <button type="button" class="btn btn-sm" id="analytics-apply-custom">Apply</button>
      </div>
      <div class="analytics-metrics" id="analytics-metrics"></div>
      <div class="analytics-plot-wrap">
        <canvas id="analytics-plot" width="900" height="320" aria-label="Analytics chart"></canvas>
        <p class="muted analytics-note" id="analytics-note"></p>
      </div>
    </div>
  `;
  const gotoCrm = document.getElementById('goto-crm');
  if (gotoCrm) gotoCrm.onclick = () => { page = 'crm'; render(); };
  bindCrmSnapshotDonut();
  bindSwitchAutosave();
  bindConnectInvitesAutosave();
  bindXLeadsAutosave();
  bindIgLeadsAutosave();
  bindConnectInvitesWarn();
  bindStageBIntervalGuard();
  bindAnalyticsCanvas();
}

function bindStageBIntervalGuard() {
  const valueEl = document.getElementById('stageBValue');
  const unitEl = document.getElementById('stageBUnit');
  if (!valueEl || !unitEl) return;
  const refresh = () => {
    if (unitEl.value === 'minutes') {
      valueEl.min = '6';
      if (Number(valueEl.value) > 0 && Number(valueEl.value) <= 5) valueEl.value = '6';
    } else {
      valueEl.min = '1';
    }
  };
  unitEl.addEventListener('change', refresh);
  valueEl.addEventListener('change', refresh);
  refresh();
}

let analyticsState = {
  tab: 'pipeline',
  range: '30d',
  bucket: 'auto',
  from: '',
  to: '',
  enabled: {},
  series: null,
};

function toDatetimeLocalValue(ms) {
  const d = new Date(ms);
  if (!Number.isFinite(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function syncAnalyticsCustomVisibility() {
  const wrap = document.getElementById('analytics-custom-range');
  const rangeEl = document.getElementById('analytics-range');
  if (!wrap || !rangeEl) return;
  const custom = rangeEl.value === 'custom';
  wrap.hidden = !custom;
  if (custom) {
    const fromEl = document.getElementById('analytics-from');
    const toEl = document.getElementById('analytics-to');
    const now = Date.now();
    if (fromEl && !fromEl.value) {
      fromEl.value = analyticsState.from
        ? toDatetimeLocalValue(Date.parse(analyticsState.from))
        : toDatetimeLocalValue(now - 7 * 86400000);
    }
    if (toEl && !toEl.value) {
      toEl.value = analyticsState.to
        ? toDatetimeLocalValue(Date.parse(analyticsState.to))
        : toDatetimeLocalValue(now);
    }
  }
}

function analyticsSeriesQuery() {
  const params = new URLSearchParams({
    tab: analyticsState.tab,
    range: analyticsState.range,
    bucket: analyticsState.bucket || 'auto',
  });
  if (analyticsState.range === 'custom') {
    if (analyticsState.from) params.set('from', analyticsState.from);
    if (analyticsState.to) params.set('to', analyticsState.to);
  }
  return `/api/analytics/series?${params.toString()}`;
}

function defaultEnabledMetrics(tab, metrics) {
  const enabled = {};
  for (const m of metrics || []) enabled[m.id] = true;
  if (tab === 'pipeline') {
    enabled.lost = false;
    enabled.closed = false;
    enabled.open = false;
  } else if (tab === 'rates') {
    enabled.lostRate = false;
    enabled.leadShare = false;
    enabled.openShare = false;
  } else if (tab === 'outreach') {
    enabled.events = false;
    enabled.ice = false;
    enabled.dm = false;
    enabled.sync = false;
    enabled.leads = false;
  } else if (tab === 'health') {
    enabled.events = false;
    enabled.booked = false;
    enabled.brain = false;
  }
  return enabled;
}

async function bindAnalyticsCanvas() {
  const root = document.getElementById('analytics-canvas');
  if (!root) return;

  root.querySelectorAll('.analytics-tab').forEach((btn) => {
    btn.onclick = () => {
      analyticsState.tab = btn.dataset.tab;
      root.querySelectorAll('.analytics-tab').forEach((b) => b.classList.toggle('active', b === btn));
      analyticsState.enabled = {};
      loadAndDrawAnalytics();
    };
  });
  const rangeEl = document.getElementById('analytics-range');
  if (rangeEl) {
    rangeEl.value = analyticsState.range === 'custom' ? 'custom' : analyticsState.range;
    rangeEl.onchange = () => {
      analyticsState.range = rangeEl.value;
      syncAnalyticsCustomVisibility();
      if (rangeEl.value !== 'custom') loadAndDrawAnalytics();
    };
  }
  const bucketEl = document.getElementById('analytics-bucket');
  if (bucketEl) {
    bucketEl.value = analyticsState.bucket || 'auto';
    bucketEl.onchange = () => {
      analyticsState.bucket = bucketEl.value;
      loadAndDrawAnalytics();
    };
  }
  const applyBtn = document.getElementById('analytics-apply-custom');
  if (applyBtn) {
    applyBtn.onclick = () => {
      const fromEl = document.getElementById('analytics-from');
      const toEl = document.getElementById('analytics-to');
      const fromVal = fromEl?.value || '';
      const toVal = toEl?.value || '';
      if (!fromVal || !toVal) return;
      analyticsState.range = 'custom';
      analyticsState.from = new Date(fromVal).toISOString();
      analyticsState.to = new Date(toVal).toISOString();
      if (rangeEl) rangeEl.value = 'custom';
      loadAndDrawAnalytics();
    };
  }
  syncAnalyticsCustomVisibility();
  await loadAndDrawAnalytics();
}

async function loadAndDrawAnalytics() {
  const metricsEl = document.getElementById('analytics-metrics');
  const noteEl = document.getElementById('analytics-note');
  const canvas = document.getElementById('analytics-plot');
  if (!canvas) return;
  try {
    const data = await api(analyticsSeriesQuery());
    analyticsState.series = data;
    if (data.from) analyticsState.from = data.from;
    if (data.to) analyticsState.to = data.to;
    if (!Object.keys(analyticsState.enabled).length) {
      analyticsState.enabled = defaultEnabledMetrics(analyticsState.tab, data.metrics);
    }
    if (metricsEl) {
      metricsEl.innerHTML = (data.metrics || [])
        .map((m) => {
          const on = analyticsState.enabled[m.id] !== false;
          return `<label class="analytics-metric ${on ? 'on' : ''}" title="Toggle ${escapeAttr(m.label)}">
            <input type="checkbox" data-metric="${escapeAttr(m.id)}" ${on ? 'checked' : ''} />
            <span class="swatch" style="background:${escapeAttr(m.color)}"></span>
            ${escapeHtml(m.label)}
          </label>`;
        })
        .join('');
      metricsEl.querySelectorAll('[data-metric]').forEach((input) => {
        input.onchange = () => {
          analyticsState.enabled[input.dataset.metric] = input.checked;
          drawAnalyticsChart(analyticsState.series);
          metricsEl.querySelectorAll('.analytics-metric').forEach((lab) => {
            const id = lab.querySelector('[data-metric]')?.dataset.metric;
            lab.classList.toggle('on', !!analyticsState.enabled[id]);
          });
        };
      });
    }
    if (noteEl) noteEl.textContent = data.note || '';
    drawAnalyticsChart(data);
  } catch (e) {
    if (noteEl) noteEl.textContent = e.message;
  }
}

function hexToRgba(hex, alpha) {
  const h = String(hex || '#888').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

function smoothLinePoints(points, xAt, yAt, metricId) {
  return points.map((p, i) => ({
    x: xAt(i),
    y: yAt(p[metricId]),
    v: Number(p[metricId] || 0),
  }));
}

function traceSmoothLine(ctx, pts) {
  if (pts.length === 0) return;
  if (pts.length === 1) {
    ctx.lineTo(pts[0].x, pts[0].y);
    return;
  }
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
  }
}

function analyticsChartTheme() {
  const light = getHaloTheme() === 'light';
  return light
    ? {
        panel: 'rgba(255, 255, 255, 0.92)',
        panelStroke: 'rgba(16, 24, 40, 0.08)',
        grid: 'rgba(16, 24, 40, 0.06)',
        axis: 'rgba(71, 84, 103, 0.9)',
        muted: 'rgba(102, 112, 133, 0.95)',
        endDot: 'rgba(255,255,255,0.95)',
        barLabel: 'rgba(16, 24, 40, 0.88)',
      }
    : {
        panel: 'rgba(18, 22, 28, 0.72)',
        panelStroke: 'rgba(255,255,255,0.07)',
        grid: 'rgba(255,255,255,0.05)',
        axis: 'rgba(154, 160, 166, 0.85)',
        muted: 'rgba(154, 160, 166, 0.9)',
        endDot: 'rgba(255,255,255,0.9)',
        barLabel: 'rgba(226, 232, 240, 0.95)',
      };
}

function drawAnalyticsChart(data) {
  const canvas = document.getElementById('analytics-plot');
  if (!canvas || !data) return;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const cssW = canvas.clientWidth || 900;
  const cssH = 320;
  canvas.width = Math.floor(cssW * dpr);
  canvas.height = Math.floor(cssH * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssW, cssH);
  const theme = analyticsChartTheme();

  const pad = { l: 48, r: 20, t: 22, b: 40 };
  const w = cssW - pad.l - pad.r;
  const h = cssH - pad.t - pad.b;
  const points = data.points || [];
  const metrics = (data.metrics || []).filter((m) => analyticsState.enabled[m.id] !== false);

  // chart panel
  const panelR = 14;
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.panelStroke;
  ctx.lineWidth = 1;
  roundRect(ctx, pad.l - 8, pad.t - 10, w + 16, h + 28, panelR);
  ctx.fill();
  ctx.stroke();

  // grid + y-axis
  ctx.strokeStyle = theme.grid;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.t + (h * i) / 4;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(pad.l + w, y);
    ctx.stroke();
  }

  if (!points.length || !metrics.length) {
    ctx.fillStyle = theme.muted;
    ctx.font = '13px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText('No data for this view yet', pad.l + 12, pad.t + h / 2);
    return;
  }

  if (data.chartType === 'bars') {
    drawAnalyticsBars(ctx, { pad, w, h, cssH, points, metrics, theme });
    return;
  }

  let maxY = 1;
  const allPct = metrics.length > 0 && metrics.every((m) => m.unit === 'pct');
  if (allPct) {
    maxY = 100;
  } else {
    for (const p of points) {
      for (const m of metrics) {
        const v = Number(p[m.id] || 0);
        if (v > maxY) maxY = v;
      }
    }
    maxY = Math.ceil(maxY * 1.12) || 1;
  }

  ctx.fillStyle = theme.axis;
  ctx.font = '11px ui-sans-serif, system-ui, sans-serif';
  for (let i = 0; i <= 4; i++) {
    const val = Math.round(maxY - (maxY * i) / 4);
    const y = pad.t + (h * i) / 4;
    ctx.fillText(allPct ? `${val}%` : String(val), 6, y + 4);
  }

  const n = points.length;
  const xAt = (i) => pad.l + (n === 1 ? w / 2 : (w * i) / (n - 1));
  const yAt = (v) => pad.t + h - (h * Number(v || 0)) / maxY;
  const baselineY = pad.t + h;

  for (const m of metrics) {
    const pts = smoothLinePoints(points, xAt, yAt, m.id);
    if (!pts.length) continue;

    // area fill
    const grad = ctx.createLinearGradient(0, pad.t, 0, baselineY);
    grad.addColorStop(0, hexToRgba(m.color, 0.22));
    grad.addColorStop(1, hexToRgba(m.color, 0));
    ctx.beginPath();
    traceSmoothLine(ctx, pts);
    ctx.lineTo(pts[pts.length - 1].x, baselineY);
    ctx.lineTo(pts[0].x, baselineY);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // stroke
    ctx.beginPath();
    traceSmoothLine(ctx, pts);
    ctx.strokeStyle = m.color;
    ctx.lineWidth = 2.25;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    // end dot
    const last = pts[pts.length - 1];
    ctx.beginPath();
    ctx.fillStyle = m.color;
    ctx.arc(last.x, last.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = theme.endDot;
    ctx.arc(last.x, last.y, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  const labelIdx = n === 1 ? [0] : n === 2 ? [0, 1] : [0, Math.floor((n - 1) / 2), n - 1];
  ctx.fillStyle = theme.muted;
  ctx.font = '10px ui-sans-serif, system-ui, sans-serif';
  const spanMs = Number(data.spanMs || 0);
  const bucket = data.bucket || analyticsState.bucket || 'auto';
  const useTime =
    bucket === 'hour' ||
    (spanMs > 0 && spanMs <= 2 * 86400000) ||
    ['1h', '6h', '12h', '24h'].includes(analyticsState.range);
  for (const i of labelIdx) {
    const t = points[i]?.t || '';
    let label;
    if (useTime) {
      label = t.length >= 16 ? t.slice(5, 16).replace('T', ' ') : t.slice(11, 16);
    } else if (bucket === 'week') {
      label = t.slice(0, 10);
    } else {
      label = t.slice(5, 10);
    }
    ctx.fillText(label, xAt(i) - 18, cssH - 14);
  }
}

function drawAnalyticsBars(ctx, { pad, w, h, cssH, points, metrics, theme = analyticsChartTheme() }) {
  const snapshot = points[0] || {};
  let maxY = 1;
  for (const m of metrics) {
    const v = Number(snapshot[m.id] || 0);
    if (v > maxY) maxY = v;
  }
  maxY = Math.ceil(maxY * 1.15) || 1;

  ctx.fillStyle = theme.axis;
  ctx.font = '11px ui-sans-serif, system-ui, sans-serif';
  for (let i = 0; i <= 4; i++) {
    const val = Math.round(maxY - (maxY * i) / 4);
    const y = pad.t + (h * i) / 4;
    ctx.fillText(String(val), 6, y + 4);
  }

  const n = metrics.length;
  const gap = 10;
  const barW = Math.min(56, Math.max(14, (w - gap * (n + 1)) / n));
  const totalBarsW = n * barW + (n - 1) * gap;
  const startX = pad.l + Math.max(0, (w - totalBarsW) / 2);
  const baselineY = pad.t + h;

  metrics.forEach((m, i) => {
    const v = Number(snapshot[m.id] || 0);
    const barH = (h * v) / maxY;
    const x = startX + i * (barW + gap);
    const y = baselineY - barH;
    const grad = ctx.createLinearGradient(0, y, 0, baselineY);
    grad.addColorStop(0, hexToRgba(m.color, 0.95));
    grad.addColorStop(1, hexToRgba(m.color, 0.35));
    ctx.fillStyle = grad;
    roundRect(ctx, x, y, barW, Math.max(barH, v > 0 ? 2 : 0), 6);
    ctx.fill();
    ctx.fillStyle = theme.barLabel;
    ctx.font = '11px ui-sans-serif, system-ui, sans-serif';
    ctx.fillText(String(v), x + barW / 2 - 4, y - 6);
    ctx.fillStyle = 'rgba(154, 160, 166, 0.9)';
    ctx.font = '9px ui-sans-serif, system-ui, sans-serif';
    const label = String(m.label || m.id).slice(0, 12);
    ctx.fillText(label, x + Math.max(0, (barW - ctx.measureText(label).width) / 2), cssH - 14);
  });
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function brainIco(kind) {
  const svgs = {
    prompt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
    mode: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    sales: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    notes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
  };
  return `<span class="brain-ico brain-ico-${kind}" aria-hidden="true">${svgs[kind] || ''}</span>`;
}

function strategyNotesStatus(b, st, notesEmpty) {
  const summary = String(st.lastSummary || '');
  const low = summary.toLowerCase();
  if (/error|fail|429|quota|insufficient|denied|timeout|refused/.test(low)) {
    return { kind: 'issue', label: 'Issue', title: summary || 'Last analysis had a problem' };
  }
  if (!b.analysisEnabled) {
    return { kind: 'paused', label: 'Paused', title: 'Analysis is off' };
  }
  if (notesEmpty) {
    return { kind: 'waiting', label: 'Waiting', title: 'Notes empty — waiting for first successful run' };
  }
  if (!st.lastRunAt) {
    return { kind: 'waiting', label: 'Waiting', title: 'Analysis enabled but never run yet' };
  }
  return { kind: 'live', label: 'Live', title: `Updated ${st.lastRunAt}` };
}

function notesPreviewLine(text) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (!t) return 'No notes yet — will fill after analysis';
  return t.length > 100 ? `${t.slice(0, 100)}…` : t;
}

/** Mode adapter prompts — editable in Sales Brain carousel (with master prompt). */
const BRAIN_MODE_PROMPTS = [
  {
    id: 'ice_breaker',
    title: 'Ice breaker',
    hint: 'First LinkedIn DM to a new connection. Layered on your playbook: greeting, hook, friction, CTA, and sign-off.',
  },
  {
    id: 'reply',
    title: 'Reply',
    hint: 'Mid-thread when the lead wrote back. JSON output: intent, CRM status, reply text — no greeting or sign-off.',
  },
  {
    id: 'closing_followup',
    title: 'Closing follow-up',
    hint: 'Last soft touch before Lost when they never replied. Short, personalized close — no greeting or sign-off.',
  },
];

const BRAIN_PROMPT_CARDS = [
  {
    id: 'master',
    title: 'Master prompt',
    hint: 'Core playbook — voice, offer, and rules for every message. Mode adapters stack on top.',
    isMaster: true,
  },
  ...BRAIN_MODE_PROMPTS.map((m) => ({ ...m, isMaster: false })),
];

const PORTRAIT_ROLES = [
  'Founder',
  'CEO',
  'Agency owner',
  'Coach',
  'Realtor',
  'Creator',
  'Operator',
  'Consultant',
];
const PORTRAIT_STAGES = [
  { id: 'pre_revenue', label: 'Pre-revenue' },
  { id: 'early', label: 'Early stage' },
  { id: 'growth', label: 'Growth' },
  { id: 'established', label: 'Established' },
];
const PORTRAIT_REGIONS_FALLBACK = [
  'USA',
  'Canada',
  'UK',
  'North America',
  'Europe',
  'Global',
  'Remote',
];
const PORTRAIT_BUDGET = [
  { id: 'bootstrapped', label: 'Bootstrapped' },
  { id: 'has_budget', label: 'Has budget' },
  { id: 'unknown', label: 'Unknown' },
];
const PORTRAIT_INDUSTRIES = [
  'SaaS',
  'Software / IT',
  'Agency',
  'Marketing / Advertising',
  'Coaching / Consulting',
  'Professional services',
  'Legal',
  'Accounting / Bookkeeping',
  'Finance / Fintech',
  'Insurance',
  'Real estate',
  'Construction / Trades',
  'Manufacturing',
  'Logistics / Supply chain',
  'E-commerce',
  'Retail',
  'Consumer goods',
  'Healthcare',
  'Biotech / Pharma',
  'Education / EdTech',
  'HR / Recruiting',
  'Media / Publishing',
  'Creator economy',
  'Entertainment',
  'Travel / Hospitality',
  'Food & beverage',
  'Fitness / Wellness',
  'Beauty / Fashion',
  'Energy / Cleantech',
  'Automotive',
  'Telecom',
  'Cybersecurity',
  'Data / Analytics',
  'AI / ML',
  'Gaming',
  'Nonprofit',
  'Government / Public sector',
  'Agriculture',
  'Other',
];
const PORTRAIT_COMPANY_SIZE = [
  { id: 'solo', label: 'Solo' },
  { id: '2_10', label: '2–10' },
  { id: '11_50', label: '11–50' },
  { id: '51_200', label: '51–200' },
  { id: '200_plus', label: '200+' },
];
const PORTRAIT_DECISION_MAKER = ['Founder', 'CEO', 'Marketing lead', 'Ops / COO', 'Product lead'];
const PORTRAIT_PAIN_POINTS = [
  'Low leads',
  'Manual admin',
  'No website',
  'Outdated site',
  'Need app / dashboard',
  'Unclear offer',
];
const PORTRAIT_URGENCY = [
  { id: 'exploring', label: 'Exploring' },
  { id: 'active', label: 'Active project' },
  { id: 'asap', label: 'ASAP' },
];
const PORTRAIT_LINKEDIN = ['Active poster', 'Open to DM', 'Recently hiring', 'Launching offer'];

const LI_CONNECTION_DEGREE = [
  { id: '2nd', label: '2nd' },
  { id: '3rd_plus', label: '3rd+' },
  { id: '2nd_3rd', label: '2nd & 3rd+' },
  { id: 'all', label: 'All (not 1st)' },
];
const LI_PROFILE_LANGUAGES = [
  { id: '', label: 'Any language' },
  { id: 'en', label: 'English' },
  { id: 'uk', label: 'Ukrainian' },
  { id: 'de', label: 'German' },
  { id: 'fr', label: 'French' },
  { id: 'es', label: 'Spanish' },
  { id: 'pl', label: 'Polish' },
];
const LI_SENIORITY = [
  { id: 'intern', label: 'Intern' },
  { id: 'entry', label: 'Entry' },
  { id: 'associate', label: 'Associate' },
  { id: 'mid_senior', label: 'Mid-Senior' },
  { id: 'director', label: 'Director' },
  { id: 'executive', label: 'Executive' },
];
const LI_FUNCTION = [
  { id: 'sales', label: 'Sales' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'business_dev', label: 'Business Dev' },
  { id: 'product', label: 'Product' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'operations', label: 'Operations' },
  { id: 'finance', label: 'Finance' },
  { id: 'consulting', label: 'Consulting' },
  { id: 'entrepreneurship', label: 'Entrepreneurship' },
  { id: 'it', label: 'IT' },
  { id: 'hr', label: 'HR' },
  { id: 'legal', label: 'Legal' },
];
const LI_YEARS_EXPERIENCE = [
  { id: 'lt1', label: '< 1 yr' },
  { id: 'y1_2', label: '1–2 yr' },
  { id: 'y3_5', label: '3–5 yr' },
  { id: 'y6_10', label: '6–10 yr' },
  { id: 'gt10', label: '10+ yr' },
];
const LI_COMPANY_HEADCOUNT = [
  { id: '1_10', label: '1–10' },
  { id: '11_50', label: '11–50' },
  { id: '51_200', label: '51–200' },
  { id: '201_500', label: '201–500' },
  { id: '501_1000', label: '501–1K' },
  { id: '1001_5000', label: '1K–5K' },
  { id: '5001_10000', label: '5K–10K' },
  { id: '10001_plus', label: '10K+' },
];

function normalizeLinkedInSearchFromSettings(raw) {
  const base = {
    connectionDegree: '2nd',
    keywordsExtra: '',
    currentCompany: '',
    pastCompany: '',
    school: '',
    profileLanguage: '',
    currentTitle: '',
    industryKeywords: '',
    seniority: [],
    functionArea: [],
    yearsOfExperience: [],
    companyHeadcount: [],
  };
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    ...raw,
    seniority: Array.isArray(raw.seniority) ? raw.seniority : [],
    functionArea: Array.isArray(raw.functionArea) ? raw.functionArea : [],
    yearsOfExperience: Array.isArray(raw.yearsOfExperience) ? raw.yearsOfExperience : [],
    companyHeadcount: Array.isArray(raw.companyHeadcount) ? raw.companyHeadcount : [],
  };
}

function brainInfoIcon(hint) {
  return `<span class="brain-info" tabindex="0" title="${escapeAttr(hint)}" aria-label="${escapeAttr(hint)}">
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z"/></svg>
  </span>`;
}

function getRegionGroups() {
  const groups = window.HALO_REGIONS?.groups;
  if (Array.isArray(groups) && groups.length) return groups;
  return [
    {
      label: 'Regions',
      items: PORTRAIT_REGIONS_FALLBACK.map((id) => ({ id, label: id })),
    },
  ];
}

function knownRegionChipIds() {
  const ids = new Set();
  for (const group of getRegionGroups()) {
    for (const item of group.items || []) ids.add(item.id);
  }
  return ids;
}

function normalizeRegionLabel(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  const aliases = window.HALO_REGIONS?.aliases || {};
  if (aliases[s]) return aliases[s];
  const lower = s.toLowerCase();
  for (const [k, v] of Object.entries(aliases)) {
    if (k.toLowerCase() === lower) return v;
  }
  return s;
}

function parseCustomRegions(raw) {
  return [...new Set(String(raw || '').split(/[,;|]/).map((x) => normalizeRegionLabel(x.trim())).filter(Boolean))];
}

/** Flat option list: strings | {id,label} | region groups. */
function normalizeSearchOptions(options) {
  if (!Array.isArray(options)) return [];
  const out = [];
  for (const opt of options) {
    if (typeof opt === 'string') {
      out.push({ id: opt, label: opt, group: '' });
      continue;
    }
    if (opt && Array.isArray(opt.items)) {
      for (const item of opt.items || []) {
        out.push({
          id: item.id,
          label: item.label || item.id,
          group: opt.label || '',
        });
      }
      continue;
    }
    if (opt && opt.id != null) {
      out.push({ id: String(opt.id), label: String(opt.label || opt.id), group: opt.group || '' });
    }
  }
  return out;
}

/**
 * Compact multi-select: selected values are green tiles; the input is only the live filter query.
 */
function portraitSearchMulti(field, options, selected, {
  placeholder = 'Search…',
  allowCustom = false,
  fieldAttr = 'data-portrait-field',
} = {}) {
  const items = normalizeSearchOptions(options);
  const sel = [...new Set((Array.isArray(selected) ? selected : []).map(String).filter(Boolean))];
  const catalog = escapeAttr(JSON.stringify(items.map((x) => ({ id: x.id, label: x.label, group: x.group || '' }))));
  const tagsHtml = sel
    .map((id) => {
      const label = items.find((x) => x.id === id)?.label || id;
      return `<button type="button" class="brain-search-multi-tag" data-value="${escapeAttr(id)}" title="Remove ${escapeAttr(label)}"><span class="brain-search-multi-tag-label">${escapeHtml(label)}</span><span class="brain-search-multi-tag-x" aria-hidden="true">×</span></button>`;
    })
    .join('');
  let lastGroup = null;
  const menuItems = items
    .map((opt) => {
      const on = sel.includes(opt.id);
      let groupHtml = '';
      if (opt.group && opt.group !== lastGroup) {
        lastGroup = opt.group;
        groupHtml = `<div class="brain-search-multi-group" data-group="${escapeAttr(opt.group)}">${escapeHtml(opt.group)}</div>`;
      }
      return `${groupHtml}<button type="button" class="brain-search-multi-option${on ? ' is-active' : ''}" role="option" data-value="${escapeAttr(opt.id)}" data-label="${escapeAttr(opt.label)}" aria-selected="${on ? 'true' : 'false'}">${escapeHtml(opt.label)}</button>`;
    })
    .join('');
  return `<div class="brain-search-multi" ${fieldAttr}="${escapeAttr(field)}" data-multi="1" data-allow-custom="${allowCustom ? '1' : '0'}" data-selected="${escapeAttr(JSON.stringify(sel))}" data-catalog="${catalog}">
    <div class="brain-search-multi-box">
      <div class="brain-search-multi-tags">${tagsHtml}</div>
      <input type="text" class="brain-search-multi-input" value="" placeholder="${escapeAttr(placeholder)}" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" />
      <button type="button" class="brain-search-multi-caret" tabindex="-1" aria-label="Open list" title="Open list">
        <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path fill="currentColor" d="M6 8L1 3h10z"/></svg>
      </button>
    </div>
    <div class="brain-search-multi-menu" hidden role="listbox">${menuItems || '<div class="brain-search-multi-empty">No options</div>'}</div>
  </div>`;
}

function portraitRegionsPicker(selected) {
  const sel = Array.isArray(selected) ? selected.map(normalizeRegionLabel) : [];
  const known = knownRegionChipIds();
  const customVals = sel.filter((r) => !known.has(r));
  const selectedAll = [...sel.filter((r) => known.has(r)), ...customVals];
  return portraitSearchMulti('regions', getRegionGroups(), selectedAll, {
    placeholder: 'Search countries & regions…',
    allowCustom: true,
  });
}

function haloSelect(id, options, selected, { placeholder = 'Select…' } = {}) {
  const items = normalizeSearchOptions(options);
  const cur = items.find((x) => x.id === String(selected ?? '')) || items[0] || { id: '', label: placeholder };
  return `<div class="halo-select" data-halo-select="${escapeAttr(id)}">
    <input type="hidden" id="${escapeAttr(id)}" value="${escapeAttr(cur.id)}" />
    <button type="button" class="halo-select-trigger" aria-haspopup="listbox" aria-expanded="false">
      <span class="halo-select-label">${escapeHtml(cur.label)}</span>
      <svg class="halo-select-chevron" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path fill="currentColor" d="M6 8L1 3h10z"/></svg>
    </button>
    <div class="halo-select-menu" hidden role="listbox">
      ${items
        .map(
          (opt) =>
            `<button type="button" class="halo-select-option${opt.id === cur.id ? ' is-active' : ''}" role="option" data-value="${escapeAttr(opt.id)}" aria-selected="${opt.id === cur.id ? 'true' : 'false'}">${escapeHtml(opt.label)}</button>`
        )
        .join('')}
    </div>
  </div>`;
}

function portraitChipRow(field, options, selected, multi = true) {
  const sel = multi
    ? Array.isArray(selected)
      ? selected
      : []
    : [selected].filter(Boolean);
  return `<div class="brain-chip-row" data-portrait-field="${escapeAttr(field)}" data-multi="${multi ? '1' : '0'}">
    ${options
      .map((opt) => {
        const id = typeof opt === 'string' ? opt : opt.id;
        const label = typeof opt === 'string' ? opt : opt.label;
        const on = multi ? sel.includes(id) : sel[0] === id;
        return `<button type="button" class="brain-chip${on ? ' is-active' : ''}" data-value="${escapeAttr(id)}" aria-pressed="${on ? 'true' : 'false'}">${escapeHtml(label)}</button>`;
      })
      .join('')}
  </div>`;
}

function portraitBlock(title, hint, inner) {
  return `<div class="brain-portrait-block">
    <div class="brain-portrait-block-head">
      <span class="brain-portrait-block-title">${escapeHtml(title)}</span>
      ${hint ? brainInfoIcon(hint) : ''}
    </div>
    <div class="brain-portrait-block-body">${inner}</div>
  </div>`;
}

function portraitField(label, hint, content) {
  return `<div class="brain-portrait-field">
    <div class="brain-portrait-field-label">
      <span>${escapeHtml(label)}</span>
      ${hint ? brainInfoIcon(hint) : ''}
    </div>
    <div class="brain-portrait-field-body">${content}</div>
  </div>`;
}

function normalizePortraitFromSettings(raw) {
  const base = {
    roles: [],
    industries: [],
    companySize: '',
    decisionMaker: [],
    stage: '',
    regions: [],
    budget: '',
    urgency: '',
    painPoints: [],
    linkedinSignals: [],
    need: '',
    greenFlags: '',
    nonFit: 'No decision power, hard refusal, wrong persona, or clearly outside this portrait',
  };
  if (!raw || typeof raw !== 'object') return base;
  const arr = (v) => (Array.isArray(v) ? v.map(String) : []);
  const aliases = window.HALO_REGIONS?.aliases || { US: 'USA', 'United States': 'USA', 'United Kingdom': 'UK' };
  const regions = [...new Set(arr(raw.regions).map((r) => normalizeRegionLabel(aliases[r] || r)).filter(Boolean))];
  return {
    roles: arr(raw.roles),
    industries: arr(raw.industries),
    companySize: String(raw.companySize || '').trim(),
    decisionMaker: arr(raw.decisionMaker),
    stage: String(raw.stage || '').trim(),
    regions,
    budget: String(raw.budget || '').trim(),
    urgency: String(raw.urgency || '').trim(),
    painPoints: arr(raw.painPoints),
    linkedinSignals: arr(raw.linkedinSignals),
    need: String(raw.need || '').trim(),
    greenFlags: String(raw.greenFlags || '').trim(),
    nonFit: String(raw.nonFit || base.nonFit).trim(),
  };
}

function liChipRow(field, options, selected, multi = true) {
  const sel = multi
    ? Array.isArray(selected)
      ? selected
      : []
    : [selected].filter(Boolean);
  return `<div class="brain-chip-row" data-li-field="${escapeAttr(field)}" data-multi="${multi ? '1' : '0'}">
    ${options
      .map((opt) => {
        const id = typeof opt === 'string' ? opt : opt.id;
        const label = typeof opt === 'string' ? opt : opt.label;
        const on = multi ? sel.includes(id) : sel[0] === id;
        return `<button type="button" class="brain-chip${on ? ' is-active' : ''}" data-value="${escapeAttr(id)}" aria-pressed="${on ? 'true' : 'false'}">${escapeHtml(label)}</button>`;
      })
      .join('')}
  </div>`;
}

function readSearchMultiSelected(root) {
  if (!root) return null;
  try {
    const parsed = JSON.parse(root.getAttribute('data-selected') || '[]');
    if (Array.isArray(parsed)) return parsed.map(String).filter(Boolean);
  } catch {
    /* fall through */
  }
  return [...root.querySelectorAll('.brain-search-multi-tag')].map((t) => t.dataset.value).filter(Boolean);
}

function collectLiChipField(field) {
  const search = document.querySelector(`.brain-search-multi[data-li-field="${field}"]`);
  if (search) return readSearchMultiSelected(search) || [];
  const row = document.querySelector(`[data-li-field="${field}"]`);
  if (!row) return null;
  if (row.dataset.multi === '1') {
    return [...row.querySelectorAll('.brain-chip.is-active')].map((c) => c.dataset.value);
  }
  const one = row.querySelector('.brain-chip.is-active')?.dataset.value;
  return one ? [one] : [];
}

function collectPortraitChipField(field) {
  const search = document.querySelector(`.brain-search-multi[data-portrait-field="${field}"]`);
  if (search) {
    const vals = readSearchMultiSelected(search) || [];
    if (search.dataset.multi === '1') return vals;
    return vals[0] || '';
  }
  const row = document.querySelector(`[data-portrait-field="${field}"]`);
  if (!row) return null;
  if (row.dataset.multi === '1') {
    return [...row.querySelectorAll('.brain-chip.is-active')].map((c) => c.dataset.value);
  }
  return row.querySelector('.brain-chip.is-active')?.dataset.value || '';
}

function collectLinkedInSearchFromDom() {
  const base = normalizeLinkedInSearchFromSettings(settings?.brain?.linkedInSearch || {});
  const degRow = document.querySelector('[data-li-field="connectionDegree"]');
  if (!degRow && !document.getElementById('brain-li-keywords-extra')) return base;
  let connectionDegree = base.connectionDegree || '2nd';
  if (degRow) {
    connectionDegree = degRow.querySelector('.brain-chip.is-active')?.dataset.value || connectionDegree;
  }
  const pickArr = (field, fallback) => {
    const v = collectLiChipField(field);
    return v == null ? fallback : v;
  };
  const pickText = (id, fallback) => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : fallback;
  };
  return {
    connectionDegree,
    keywordsExtra: pickText('brain-li-keywords-extra', base.keywordsExtra || ''),
    currentCompany: pickText('brain-li-current-company', base.currentCompany || ''),
    pastCompany: pickText('brain-li-past-company', base.pastCompany || ''),
    school: pickText('brain-li-school', base.school || ''),
    profileLanguage: document.getElementById('brain-li-language')
      ? document.getElementById('brain-li-language').value || ''
      : base.profileLanguage || '',
    currentTitle: pickText('brain-li-current-title', base.currentTitle || ''),
    industryKeywords: pickText('brain-li-industry', base.industryKeywords || ''),
    seniority: pickArr('seniority', base.seniority || []),
    functionArea: pickArr('functionArea', base.functionArea || []),
    yearsOfExperience: pickArr('yearsOfExperience', base.yearsOfExperience || []),
    companyHeadcount: pickArr('companyHeadcount', base.companyHeadcount || []),
  };
}
function collectPortraitFromDom() {
  const base = normalizePortraitFromSettings(settings?.brain?.portrait || {});
  const hasAny =
    document.querySelector('[data-portrait-field]') ||
    document.getElementById('brain-portrait-need');
  if (!hasAny) return base;
  const pick = (field, fallback) => {
    const v = collectPortraitChipField(field);
    return v == null ? fallback : v;
  };
  const portrait = { ...base };
  portrait.roles = pick('roles', base.roles);
  portrait.industries = pick('industries', base.industries);
  portrait.companySize = pick('companySize', base.companySize);
  portrait.decisionMaker = pick('decisionMaker', base.decisionMaker);
  portrait.stage = pick('stage', base.stage);
  const regionVals = collectPortraitChipField('regions');
  if (regionVals != null) {
    portrait.regions = [
      ...new Set((Array.isArray(regionVals) ? regionVals : [regionVals]).map(normalizeRegionLabel).filter(Boolean)),
    ];
  }
  portrait.budget = pick('budget', base.budget);
  portrait.urgency = pick('urgency', base.urgency);
  portrait.painPoints = pick('painPoints', base.painPoints);
  portrait.linkedinSignals = pick('linkedinSignals', base.linkedinSignals);
  if (document.getElementById('brain-portrait-need')) {
    portrait.need = document.getElementById('brain-portrait-need').value.trim() || '';
  }
  if (document.getElementById('brain-portrait-green')) {
    portrait.greenFlags = document.getElementById('brain-portrait-green').value.trim() || '';
  }
  if (document.getElementById('brain-portrait-nonfit')) {
    portrait.nonFit = document.getElementById('brain-portrait-nonfit').value.trim() || '';
  }
  return portrait;
}

function closeAllSearchMenus(except = null) {
  view.querySelectorAll('.brain-search-multi.is-open').forEach((el) => {
    if (el === except) return;
    el.classList.remove('is-open');
    const menu = el.querySelector('.brain-search-multi-menu');
    const input = el.querySelector('.brain-search-multi-input');
    if (menu) menu.hidden = true;
    if (input) input.setAttribute('aria-expanded', 'false');
  });
  view.querySelectorAll('.halo-select.is-open').forEach((el) => {
    if (el === except) return;
    el.classList.remove('is-open');
    const menu = el.querySelector('.halo-select-menu');
    const trigger = el.querySelector('.halo-select-trigger');
    if (menu) menu.hidden = true;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  });
}

function initHaloSelects() {
  view.querySelectorAll('.halo-select').forEach((root) => {
    const trigger = root.querySelector('.halo-select-trigger');
    const menu = root.querySelector('.halo-select-menu');
    const hidden = root.querySelector('input[type="hidden"]');
    const labelEl = root.querySelector('.halo-select-label');
    if (!trigger || !menu || !hidden) return;

    const setValue = (value, label) => {
      hidden.value = value;
      if (labelEl) labelEl.textContent = label;
      menu.querySelectorAll('.halo-select-option').forEach((opt) => {
        const on = opt.dataset.value === value;
        opt.classList.toggle('is-active', on);
        opt.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    };

    trigger.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const open = !root.classList.contains('is-open');
      closeAllSearchMenus(open ? root : null);
      root.classList.toggle('is-open', open);
      menu.hidden = !open;
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    menu.querySelectorAll('.halo-select-option').forEach((opt) => {
      opt.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setValue(opt.dataset.value || '', opt.textContent.trim());
        closeAllSearchMenus();
      };
    });
  });
}

function initSearchMultis() {
  view.querySelectorAll('.brain-search-multi').forEach((root) => {
    const input = root.querySelector('.brain-search-multi-input');
    const menu = root.querySelector('.brain-search-multi-menu');
    const caret = root.querySelector('.brain-search-multi-caret');
    const tagsEl = root.querySelector('.brain-search-multi-tags');
    const box = root.querySelector('.brain-search-multi-box');
    if (!input || !menu || !tagsEl) return;

    let catalog = [];
    try {
      catalog = JSON.parse(root.getAttribute('data-catalog') || '[]');
    } catch {
      catalog = [];
    }
    if (!catalog.length) {
      catalog = [...menu.querySelectorAll('.brain-search-multi-option')].map((btn) => ({
        id: btn.dataset.value,
        label: btn.dataset.label || btn.textContent.trim(),
        group: '',
      }));
    }
    const allowCustom = root.dataset.allowCustom === '1';
    const byId = new Map(catalog.map((x) => [x.id, x]));
    const byLabel = new Map(catalog.map((x) => [String(x.label).toLowerCase(), x]));
    const placeholderDefault = input.getAttribute('placeholder') || 'Search…';

    const getSelected = () => {
      try {
        const parsed = JSON.parse(root.getAttribute('data-selected') || '[]');
        return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
      } catch {
        return [];
      }
    };

    const labelOf = (id) => byId.get(id)?.label || id;

    const queryOf = () => String(input.value || '');

    const syncPlaceholder = () => {
      input.placeholder = getSelected().length ? 'Add more…' : placeholderDefault;
    };

    const renderTags = (selected) => {
      tagsEl.innerHTML = selected
        .map((id) => {
          const label = labelOf(id);
          return `<button type="button" class="brain-search-multi-tag" data-value="${escapeAttr(id)}" title="Remove ${escapeAttr(label)}"><span class="brain-search-multi-tag-label">${escapeHtml(label)}</span><span class="brain-search-multi-tag-x" aria-hidden="true">×</span></button>`;
        })
        .join('');
      tagsEl.querySelectorAll('.brain-search-multi-tag').forEach((tag) => {
        tag.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          removeValue(tag.dataset.value);
        };
      });
    };

    const setSelected = (next, { keepQuery = false } = {}) => {
      const uniq = [...new Set(next.map(String).filter(Boolean))];
      root.setAttribute('data-selected', JSON.stringify(uniq));
      renderTags(uniq);
      if (!keepQuery) input.value = '';
      syncPlaceholder();
      menu.querySelectorAll('.brain-search-multi-option').forEach((btn) => {
        const on = uniq.includes(btn.dataset.value);
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      filterMenu(queryOf());
    };

    const openMenu = () => {
      closeAllSearchMenus(root);
      root.classList.add('is-open');
      menu.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    };

    const closeMenu = () => {
      root.classList.remove('is-open');
      menu.hidden = true;
      input.setAttribute('aria-expanded', 'false');
    };

    const norm = (s) =>
      String(s || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\u0400-\u04ff\s/+&.-]/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    const filterMenu = (query) => {
      const q = norm(query);
      let visible = 0;
      menu.querySelectorAll('.brain-search-multi-group').forEach((g) => {
        g.hidden = true;
      });
      menu.querySelectorAll('.brain-search-multi-option').forEach((btn) => {
        const label = norm(btn.dataset.label || btn.textContent || '');
        const id = norm(btn.dataset.value || '');
        const show = !q || label.includes(q) || id.includes(q);
        btn.hidden = !show;
        if (show) {
          visible += 1;
          let prev = btn.previousElementSibling;
          while (prev) {
            if (prev.classList?.contains('brain-search-multi-group')) {
              prev.hidden = false;
              break;
            }
            if (prev.classList?.contains('brain-search-multi-option') && !prev.hidden) break;
            prev = prev.previousElementSibling;
          }
        }
      });
      let empty = menu.querySelector('.brain-search-multi-empty');
      if (!empty) {
        empty = document.createElement('div');
        empty.className = 'brain-search-multi-empty';
        menu.appendChild(empty);
      }
      const rawQ = String(query || '').trim();
      if (!visible) {
        empty.hidden = false;
        empty.textContent = allowCustom && rawQ ? `Press Enter to add “${rawQ}”` : 'No matches';
      } else {
        empty.hidden = true;
      }
    };

    const addValue = (id) => {
      if (!id) return;
      const selected = getSelected();
      if (!selected.includes(id)) selected.push(id);
      setSelected(selected);
      openMenu();
      input.focus();
    };

    const removeValue = (id) => {
      setSelected(getSelected().filter((x) => x !== id), { keepQuery: true });
      openMenu();
      input.focus();
    };

    const toggleValue = (id) => {
      const selected = getSelected();
      if (selected.includes(id)) removeValue(id);
      else addValue(id);
    };

    box.onclick = (e) => {
      if (e.target.closest('.brain-search-multi-tag, .brain-search-multi-caret')) return;
      input.focus();
    };

    input.onfocus = () => {
      openMenu();
      filterMenu(queryOf());
    };
    input.oninput = () => {
      openMenu();
      filterMenu(queryOf());
    };
    input.onkeydown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        input.value = '';
        filterMenu('');
        closeMenu();
        input.blur();
        return;
      }
      if (e.key === 'Backspace' && !queryOf() && getSelected().length) {
        e.preventDefault();
        const selected = getSelected();
        selected.pop();
        setSelected(selected);
        openMenu();
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const q = queryOf().trim();
        const visible = [...menu.querySelectorAll('.brain-search-multi-option')].filter((b) => !b.hidden);
        if (visible[0]) {
          addValue(visible[0].dataset.value);
          return;
        }
        if (allowCustom && q) {
          const hit = byId.get(q) || byLabel.get(q.toLowerCase());
          addValue(hit ? hit.id : normalizeRegionLabel(q) || q);
        }
      }
    };
    input.onblur = () => {
      setTimeout(() => {
        if (!root.contains(document.activeElement)) {
          // Drop unfinished filter text; selected tiles already hold the value.
          input.value = '';
          filterMenu('');
          closeMenu();
        }
      }, 140);
    };

    caret &&
      (caret.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (root.classList.contains('is-open')) closeMenu();
        else {
          openMenu();
          filterMenu(queryOf());
          input.focus();
        }
      });

    menu.querySelectorAll('.brain-search-multi-option').forEach((btn) => {
      btn.onmousedown = (e) => e.preventDefault();
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleValue(btn.dataset.value);
      };
    });

    setSelected(getSelected());
  });

  if (!view._haloSearchOutsideBound) {
    view._haloSearchOutsideBound = true;
    document.addEventListener('click', (e) => {
      if (!view.contains(e.target)) return;
      if (e.target.closest('.brain-search-multi, .halo-select')) return;
      closeAllSearchMenus();
    });
  }
}

function initPortraitForm() {
  view.querySelectorAll('.brain-chip-row').forEach((row) => {
    row.querySelectorAll('.brain-chip').forEach((chip) => {
      chip.onclick = () => {
        const multi = row.dataset.multi === '1';
        if (multi) {
          chip.classList.toggle('is-active');
          chip.setAttribute('aria-pressed', chip.classList.contains('is-active') ? 'true' : 'false');
        } else {
          row.querySelectorAll('.brain-chip').forEach((c) => {
            const on = c === chip;
            c.classList.toggle('is-active', on);
            c.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
        }
      };
    });
  });
  initSearchMultis();
  initHaloSelects();
}

function initBrainPromptCarousel() {
  const root = document.getElementById('brain-prompt-carousel');
  if (!root) return;
  const panel = root.closest('#brain-sec-instructions') || root.parentElement;
  const viewport = root.querySelector('.brain-mode-viewport');
  const track = root.querySelector('.brain-mode-track');
  const cards = [...root.querySelectorAll('.brain-mode-card')];
  const tabs = [...(panel?.querySelectorAll('.brain-prompt-tab') || [])];
  const dots = [...root.querySelectorAll('.brain-mode-dot')];
  if (!track || !cards.length) return;
  let idx = 0;

  function goTo(i) {
    idx = Math.max(0, Math.min(cards.length - 1, i));
    track.style.transform = `translateX(-${idx * 100}%)`;
    cards.forEach((c, j) => c.classList.toggle('is-active', j === idx));
    tabs.forEach((t, j) => {
      t.classList.toggle('is-active', j === idx);
      t.setAttribute('aria-selected', j === idx ? 'true' : 'false');
    });
    dots.forEach((d, j) => {
      d.classList.toggle('is-active', j === idx);
      d.setAttribute('aria-selected', j === idx ? 'true' : 'false');
    });
    const prev = root.querySelector('.brain-mode-prev');
    const next = root.querySelector('.brain-mode-next');
    if (prev) prev.disabled = idx === 0;
    if (next) next.disabled = idx === cards.length - 1;
  }

  root.querySelector('.brain-mode-prev')?.addEventListener('click', () => goTo(idx - 1));
  root.querySelector('.brain-mode-next')?.addEventListener('click', () => goTo(idx + 1));
  tabs.forEach((t) => {
    t.addEventListener('click', (e) => {
      e.preventDefault();
      const i = Number(t.dataset.index);
      goTo(Number.isFinite(i) ? i : 0);
    });
  });
  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

  let touchStartX = 0;
  viewport?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0]?.screenX ?? 0;
    },
    { passive: true }
  );
  viewport?.addEventListener(
    'touchend',
    (e) => {
      const dx = (e.changedTouches[0]?.screenX ?? 0) - touchStartX;
      if (Math.abs(dx) > 48) goTo(dx < 0 ? idx + 1 : idx - 1);
    },
    { passive: true }
  );

  goTo(0);
  root._goToPrompt = goTo;
}

function defaultBookingDayClient() {
  return { mode: 'free', intervals: [{ start: '00:00', end: '23:59' }] };
}

function normalizeBookingClient(raw) {
  const tz =
    String(raw?.timezone || '').trim() ||
    (typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'UTC') ||
    'UTC';
  const days = {};
  for (const d of BOOKING_WEEK_DAYS) {
    const src = raw?.days?.[d.id] || {};
    const mode = ['busy', 'free', 'intervals'].includes(src.mode) ? src.mode : 'free';
    const intervals = Array.isArray(src.intervals)
      ? src.intervals
          .map((iv) => ({
            start: String(iv?.start || '').trim(),
            end: String(iv?.end || '').trim(),
          }))
          .filter((iv) => /^\d{2}:\d{2}$/.test(iv.start) && /^\d{2}:\d{2}$/.test(iv.end))
      : [];
    days[d.id] = {
      mode,
      intervals: intervals.length ? intervals : [{ start: '00:00', end: '23:59' }],
    };
  }
  return { timezone: tz, days };
}

function validateBookingClient(raw) {
  return { ok: true, missing: [], schedule: normalizeBookingClient(raw) };
}

function ensureBrainBookingDraft() {
  if (!brainBookingDraft) brainBookingDraft = normalizeBookingClient(settings?.brain?.booking);
  return brainBookingDraft;
}

function bookingCompleteFromDraft() {
  return validateBookingClient(ensureBrainBookingDraft()).ok;
}

function closeBookCallModal() {
  document.getElementById('book-call-modal')?.remove();
}

const BOOK_SLOTS = 48;

function minsToHhmm(mins) {
  const m = Math.max(0, Math.min(24 * 60 - 1, mins));
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

function hhmmToSlot(hhmm) {
  const [h, m] = String(hhmm || '0:0').split(':').map(Number);
  return Math.floor(((h || 0) * 60 + (m || 0)) / 30);
}

function dayToAvailabilityBits(day) {
  const bits = new Array(BOOK_SLOTS).fill(false);
  if (!day || day.mode === 'free' || !day.mode) return bits;
  if (day.mode === 'busy') {
    bits.fill(true);
    return bits;
  }
  for (const iv of day.intervals || []) {
    const a = hhmmToSlot(iv.start);
    const [eh, em] = String(iv.end || '0:0').split(':').map(Number);
    const b = Math.ceil(((eh || 0) * 60 + (em || 0)) / 30);
    for (let i = a; i < b && i < BOOK_SLOTS; i++) bits[i] = true;
  }
  return bits;
}

function availabilityBitsToDay(bits) {
  const on = bits.filter(Boolean).length;
  if (on === 0) return { mode: 'free', intervals: [{ start: '00:00', end: '23:59' }] };
  if (on === BOOK_SLOTS) return { mode: 'busy', intervals: [{ start: '00:00', end: '23:59' }] };
  const intervals = [];
  let i = 0;
  while (i < BOOK_SLOTS) {
    if (!bits[i]) {
      i += 1;
      continue;
    }
    const start = i;
    while (i < BOOK_SLOTS && bits[i]) i += 1;
    intervals.push({
      start: minsToHhmm(start * 30),
      end: minsToHhmm(i * 30 >= 24 * 60 ? 23 * 60 + 59 : i * 30),
    });
  }
  return { mode: 'intervals', intervals };
}

function bookTimelineScaleHtml() {
  const marks = [];
  for (let h = 0; h <= 24; h += 1) {
    marks.push(`<span class="book-scale-mark" style="left:${(h / 24) * 100}%">${h === 24 ? '24' : String(h)}</span>`);
  }
  return `<div class="book-scale" aria-hidden="true">${marks.join('')}</div>`;
}

function renderBookDayRow(dayId, label, day) {
  const bits = dayToAvailabilityBits(day);
  const cells = bits
    .map(
      (on, i) =>
        `<button type="button" class="book-cell${on ? ' is-on' : ''}" data-slot="${i}" aria-pressed="${on ? 'true' : 'false'}" title="${minsToHhmm(i * 30)}"></button>`
    )
    .join('');
  const hint = bits.every((b) => !b) ? 'Free all day' : bits.every(Boolean) ? 'Busy all day' : 'Custom hours';
  return `<div class="book-day" data-day="${dayId}">
    <div class="book-day-head">
      <span class="book-day-label">${escapeHtml(label)}</span>
      <span class="book-day-hint muted" data-day-hint>${hint}</span>
    </div>
    <div class="book-strip" data-book-strip role="group" aria-label="${escapeAttr(label)} availability">${cells}</div>
    ${bookTimelineScaleHtml()}
  </div>`;
}

function updateBookDayHint(dayEl) {
  const cells = [...dayEl.querySelectorAll('.book-cell')];
  const on = cells.filter((c) => c.classList.contains('is-on')).length;
  const hint = dayEl.querySelector('[data-day-hint]');
  if (!hint) return;
  hint.textContent = on === 0 ? 'Free all day' : on === BOOK_SLOTS ? 'Busy all day' : 'Custom hours';
}

function setBookCell(cell, on) {
  cell.classList.toggle('is-on', on);
  cell.setAttribute('aria-pressed', on ? 'true' : 'false');
}

function wireBookDayControls(modal) {
  let painting = false;
  let paintOn = true;
  const applyAt = (cell) => {
    if (!cell?.classList.contains('book-cell')) return;
    setBookCell(cell, paintOn);
    updateBookDayHint(cell.closest('.book-day'));
  };
  modal.querySelectorAll('[data-book-strip]').forEach((strip) => {
    strip.addEventListener('pointerdown', (e) => {
      const cell = e.target.closest('.book-cell');
      if (!cell) return;
      e.preventDefault();
      painting = true;
      paintOn = !cell.classList.contains('is-on');
      strip.setPointerCapture?.(e.pointerId);
      applyAt(cell);
    });
    strip.addEventListener('pointermove', (e) => {
      if (!painting) return;
      applyAt(document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.book-cell'));
    });
    const stop = () => {
      painting = false;
    };
    strip.addEventListener('pointerup', stop);
    strip.addEventListener('pointercancel', stop);
    strip.addEventListener('lostpointercapture', stop);
  });
}

function collectBookingFromModal(root) {
  const timezone = root.querySelector('#book-tz')?.value?.trim() || 'UTC';
  const days = {};
  for (const d of BOOKING_WEEK_DAYS) {
    const bits = new Array(BOOK_SLOTS).fill(false);
    root.querySelectorAll(`[data-day="${d.id}"] .book-cell`).forEach((cell) => {
      const i = Number(cell.getAttribute('data-slot'));
      if (Number.isFinite(i) && cell.classList.contains('is-on')) bits[i] = true;
    });
    days[d.id] = availabilityBitsToDay(bits);
  }
  return { timezone, days };
}

const BOOK_EDIT_ICON =
  '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z"/></svg>';

function openBookCallSettingsModal({ activateOnSave = false } = {}) {
  closeBookCallModal();
  const draft = ensureBrainBookingDraft();
  const meetSaved = String(settings.googleCalendar?.meetUrl || '').trim();
  const tzOpts = [...new Set([draft.timezone, ...BOOKING_TZ_OPTIONS].filter(Boolean))];
  const daysHtml = BOOKING_WEEK_DAYS.map((d) =>
    renderBookDayRow(d.id, d.label, draft.days[d.id] || defaultBookingDayClient())
  ).join('');

  const modal = document.createElement('div');
  modal.id = 'book-call-modal';
  modal.className = 'book-call-modal';
  modal.innerHTML = `
    <div class="book-call-backdrop" data-book-close></div>
    <div class="book-call-panel" role="dialog" aria-modal="true" aria-labelledby="book-call-title">
      <header class="book-call-head">
        <div>
          <h3 id="book-call-title">Book a call — availability</h3>
          <p class="muted book-call-sub">Paint half-hour blocks you’re free. Empty day = free 24h · full day = busy. Click or drag.</p>
        </div>
        <button type="button" class="btn ghost btn-sm" data-book-close title="Close">×</button>
      </header>
      <div class="book-call-body">
        <label class="field book-tz-field">
          <span class="field-label">Your timezone</span>
          <select id="book-tz" class="book-tz-select">
            ${tzOpts.map((tz) => `<option value="${escapeAttr(tz)}" ${tz === draft.timezone ? 'selected' : ''}>${escapeHtml(tz)}</option>`).join('')}
          </select>
        </label>
        <label class="field book-meet-field" title="Google Meet room URL">
          <span class="field-label">Google Meet room URL <span class="muted">(optional)</span></span>
          <input type="url" id="book-meet-url" placeholder="Paste your Google Meet room link — calls with leads happen here" value="${escapeAttr(meetSaved)}" autocomplete="off" />
        </label>
        <div class="book-week">${daysHtml}</div>
        <p class="book-err muted" id="book-call-err" hidden></p>
      </div>
      <footer class="book-call-foot">
        <button type="button" class="btn ghost" data-book-close>Cancel</button>
        <button type="button" class="btn" id="book-call-save">Save schedule</button>
      </footer>
    </div>`;
  document.body.appendChild(modal);
  wireBookDayControls(modal);

  modal.querySelectorAll('[data-book-close]').forEach((el) => el.addEventListener('click', () => closeBookCallModal()));
  modal.querySelector('#book-call-save')?.addEventListener('click', async () => {
    brainBookingDraft = validateBookingClient(collectBookingFromModal(modal)).schedule;
    const meetUrl = String(modal.querySelector('#book-meet-url')?.value || '').trim();
    if (!settings.googleCalendar) settings.googleCalendar = {};
    settings.googleCalendar.meetUrl = meetUrl;
    settings.googleCalendar.ready = Boolean(meetUrl);
    try {
      const patch = { integrations: { GOOGLE_MEET_URL: meetUrl } };
      if (!meetUrl) patch.removeIntegrationKeys = ['GOOGLE_MEET_URL'];
      const data = await api('/api/settings', { method: 'POST', body: JSON.stringify(patch) });
      settings = data.settings;
      if (settings.notifications) notifications = settings.notifications;
    } catch (e) {
      toast(e.message, true);
      return;
    }
    if (activateOnSave) {
      const hidden = document.getElementById('brain-outcome');
      if (hidden) hidden.value = 'book_a_call';
      document.querySelectorAll('[data-outcome]').forEach((b2) => {
        const on = b2.getAttribute('data-outcome') === 'book_a_call';
        b2.classList.toggle('is-active', on);
        b2.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    closeBookCallModal();
    toast('Availability saved — click Save in the top bar to persist the weekly schedule');
    renderBrain();
  });
}


function highlightBrainJump(key) {
  const map = {
    prompt: 'brain-sec-instructions',
    mode: 'brain-sec-instructions',
    sales: 'brain-sec-sales',
    notes: 'brain-sec-learning',
  };
  const id = map[key];
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  document.querySelectorAll('.brain-panel-highlight').forEach((n) => n.classList.remove('brain-panel-highlight'));
  document.querySelectorAll('.brain-flow-step.is-jump').forEach((n) => n.classList.remove('is-jump'));
  el.classList.add('brain-panel-highlight');
  const step = document.querySelector(`[data-brain-jump="${key}"]`);
  if (step) step.classList.add('is-jump');
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  if (key === 'notes') {
    const details = el.querySelector('.brain-notes-details');
    if (details) details.open = true;
  }
  if (key === 'mode') {
    const carousel = document.getElementById('brain-prompt-carousel');
    if (carousel?._goToPrompt) carousel._goToPrompt(1);
  }
  clearTimeout(highlightBrainJump._t);
  highlightBrainJump._t = setTimeout(() => {
    el.classList.remove('brain-panel-highlight');
    if (step) step.classList.remove('is-jump');
  }, 1600);
}

function renderBrain() {
  const b = settings.brain || {};
  const pr = settings.prompts || {};
  const st = b.analysisState || {};
  const notesEmpty = !String(b.strategyNotes || '').trim();
  const outcome = b.outcome || 'book_a_call';
  const portrait = normalizePortraitFromSettings(b.portrait);
  const ns = strategyNotesStatus(b, st, notesEmpty);
  const preview = notesPreviewLine(b.strategyNotes);

  const promptTabsHtml = BRAIN_PROMPT_CARDS.map(
    (c, i) =>
      `<button type="button" class="brain-prompt-tab${i === 0 ? ' is-active' : ''}" data-index="${i}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" title="${escapeAttr(c.hint)}">${escapeHtml(c.title)}</button>`
  ).join('');

  const promptCardsHtml = BRAIN_PROMPT_CARDS.map((c, i) => {
    if (c.isMaster) {
      return `
      <article class="brain-mode-card${i === 0 ? ' is-active' : ''}" data-prompt-index="${i}">
        <textarea id="brain-user-prompt" class="textarea-brain textarea-brain-mode" rows="14" title="Master prompt">${escapeHtml(b.userPrompt || '')}</textarea>
      </article>`;
    }
    return `
      <article class="brain-mode-card${i === 0 ? ' is-active' : ''}" data-prompt-index="${i}">
        <textarea
          id="brain-prompt-${escapeAttr(c.id)}"
          class="textarea-brain textarea-brain-mode"
          rows="14"
          data-prompt-key="${escapeAttr(c.id)}"
          title="${escapeAttr(c.title)} mode prompt"
        >${escapeHtml(pr[c.id] || '')}</textarea>
      </article>`;
  }).join('');

  const promptDotsHtml = BRAIN_PROMPT_CARDS.map(
    (c, i) =>
      `<button type="button" class="brain-mode-dot${i === 0 ? ' is-active' : ''}" aria-label="${escapeAttr(c.title)}" aria-selected="${i === 0 ? 'true' : 'false'}"></button>`
  ).join('');

  setPageHeader('Sales Brain', 'Master prompt · modes · target portrait · strategy notes');
  titleEl.title = 'Sales Brain';
  view.innerHTML = `
    <div class="brain-page">
      <section class="brain-hero brain-hero-compact" title="Message composition stack">
        <ol class="brain-flow" aria-label="Message composition stack">
          <li>
            <button type="button" class="brain-flow-step" data-brain-jump="prompt" title="Master prompt">
              <span class="brain-flow-ico">${brainIco('prompt')}</span>
              <span class="brain-flow-label">Master</span>
            </button>
          </li>
          <li>
            <button type="button" class="brain-flow-step" data-brain-jump="mode" title="Mode adapters">
              <span class="brain-flow-ico">${brainIco('mode')}</span>
              <span class="brain-flow-label">Modes</span>
            </button>
          </li>
          <li>
            <button type="button" class="brain-flow-step" data-brain-jump="sales" title="Target portrait & outcome">
              <span class="brain-flow-ico">${brainIco('sales')}</span>
              <span class="brain-flow-label">Sales</span>
            </button>
          </li>
          <li>
            <button type="button" class="brain-flow-step" data-brain-jump="notes" title="Learning / notes">
              <span class="brain-flow-ico">${brainIco('notes')}</span>
              <span class="brain-flow-label">Notes</span>
            </button>
          </li>
        </ol>
      </section>

      <div class="brain-grid">
        <section class="brain-panel brain-panel-prompts" id="brain-sec-instructions" title="Instructions — master & mode prompts">
          <header class="brain-panel-head brain-panel-head-compact">
            <h3 class="brain-panel-title">${brainIco('prompt')} Instructions ${brainInfoIcon('Master prompt sets voice and rules. Mode tabs adapt ice / reply / closing.')}</h3>
          </header>
          <div class="brain-prompt-tabs" role="tablist" aria-label="Prompt layers">${promptTabsHtml}</div>
          <div class="brain-mode-carousel" id="brain-prompt-carousel">
            <button type="button" class="brain-mode-nav brain-mode-prev" aria-label="Previous prompt" title="Previous">‹</button>
            <div class="brain-mode-viewport">
              <div class="brain-mode-track">${promptCardsHtml}</div>
            </div>
            <button type="button" class="brain-mode-nav brain-mode-next" aria-label="Next prompt" title="Next">›</button>
            <div class="brain-mode-dots" role="tablist" aria-label="Prompt">${promptDotsHtml}</div>
          </div>
        </section>

        <section class="brain-panel brain-panel-sales" id="brain-sec-sales" title="Sales — who we sell to and what we want">
          <header class="brain-panel-head brain-panel-head-compact">
            <h3 class="brain-panel-title">${brainIco('sales')} Sales ${brainInfoIcon('Target portrait & desired outcome — injected only on inbound replies (Reply mode).')}</h3>
          </header>
          <div class="brain-sales-compact">
            ${portraitBlock(
              'Client profile',
              'Roles only here — open all settings for industries, filters, and more.',
              `${portraitField('Roles', 'Titles you target.', portraitChipRow('roles', PORTRAIT_ROLES, portrait.roles, true))}`
            )}
            <div class="brain-outcome-block brain-outcome-block-separated">
              <div class="brain-portrait-field-label">Outcome</div>
              <input type="hidden" id="brain-outcome" value="${escapeAttr(outcome)}" />
              <div class="brain-outcome-grid brain-outcome-grid-compact" role="group" aria-label="Desired sales outcome">
                ${brainOutcomeCardsHtml(outcome)}
              </div>
            </div>
            <button type="button" class="btn ghost brain-sales-open-full" id="brain-open-sales-full" title="Open full sales settings">
              All sales settings →
            </button>
          </div>
        </section>

        <section class="brain-panel brain-panel-learn" id="brain-sec-learning" title="Learning — analysis and strategy notes">
          <header class="brain-panel-head brain-panel-head-compact">
            <h3 class="brain-panel-title">${brainIco('notes')} Learning ${brainInfoIcon('Periodic analysis writes living strategy notes from CRM history.')}</h3>
          </header>
          <div class="brain-learn-row">
            <div class="brain-analysis-card" title="Periodic strategy analysis">
              <div class="tile-head">
                <h3>Analysis</h3>
                ${switchEl('brainAnalysis', !!b.analysisEnabled, 'Run Brain analysis on interval')}
              </div>
              <div class="row gap brain-interval">
                <span class="muted">Every</span>
                <input type="number" id="brainIntervalValue" min="1" value="${escapeAttr(b.analysisIntervalValue ?? 7)}" title="Interval value" />
                ${unitSelect('brainIntervalUnit', b.analysisIntervalUnit || 'days')}
              </div>
              <p class="muted brain-last-run">${st.lastRunAt ? `Last: ${escapeHtml(st.lastRunAt)}` : 'Never run'}${st.lastSummary ? ` · ${escapeHtml(st.lastSummary)}` : ''}</p>
            </div>
            <details class="brain-notes-details">
              <summary class="brain-notes-summary" title="${escapeAttr(ns.title)}">
                <span class="brain-notes-summary-left">
                  ${brainIco('notes')}
                  <span>Strategy notes</span>
                  <span class="brain-live-badge brain-live-${ns.kind}" title="${escapeAttr(ns.title)}">
                    <span class="brain-live-dot" aria-hidden="true"></span>
                    ${escapeHtml(ns.label)}
                  </span>
                </span>
                <span class="brain-notes-preview muted" title="Preview — click to expand">${escapeHtml(preview)}</span>
              </summary>
              <pre class="strategy-notes-pre strategy-notes-collapsible" title="Current strategy notes">${escapeHtml(b.strategyNotes || '(empty — fills after the first analysis run)')}</pre>
            </details>
          </div>
        </section>
      </div>
    </div>
  `;

  bindBrainOutcomeControls();

  view.querySelectorAll('[data-brain-jump]').forEach((btn) => {
    btn.onclick = () => highlightBrainJump(btn.getAttribute('data-brain-jump'));
  });

  document.getElementById('brain-open-sales-full')?.addEventListener('click', () => {
    page = 'brain-sales';
    render();
  });

  initPortraitForm();
  initBrainPromptCarousel();
}

function brainOutcomeCardsHtml(outcome) {
  return [
    ['book_a_call', 'Book a call', 'Push toward a meeting'],
    ['purchase', 'Purchase', 'Move toward buying'],
    ['qualify', 'Qualify', 'Fit, budget, timing'],
    ['referral', 'Referral', 'Ask for intros'],
  ]
    .map(([id, label, hint]) => {
      const isBook = id === 'book_a_call';
      const complete = isBook ? bookingCompleteFromDraft() : true;
      const warn = isBook && outcome === 'book_a_call' && !complete;
      return `
    <div class="brain-outcome-wrap${isBook ? ' has-book-settings' : ''}">
      <button type="button" class="brain-outcome-card brain-outcome-card-compact${outcome === id ? ' is-active' : ''}${warn ? ' needs-schedule' : ''}" data-outcome="${id}" aria-pressed="${outcome === id ? 'true' : 'false'}" title="${escapeAttr(hint)}">
        <span class="brain-outcome-card-label">${label}</span>
        ${warn ? '<span class="brain-outcome-warn" title="Complete weekly availability">!</span>' : ''}
      </button>
      ${
        isBook
          ? `<button type="button" class="brain-outcome-gear" data-book-settings title="Edit Book a call availability">${BOOK_EDIT_ICON}</button>`
          : ''
      }
    </div>`;
    })
    .join('');
}

function bindBrainOutcomeControls() {
  view.querySelectorAll('[data-outcome]').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.getAttribute('data-outcome');
      if (id === 'book_a_call' && !bookingCompleteFromDraft()) {
        openBookCallSettingsModal({ activateOnSave: true });
        return;
      }
      const hidden = document.getElementById('brain-outcome');
      if (hidden) hidden.value = id;
      view.querySelectorAll('[data-outcome]').forEach((b2) => {
        const on = b2.getAttribute('data-outcome') === id;
        b2.classList.toggle('is-active', on);
        b2.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    };
  });
  view.querySelector('[data-book-settings]')?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    openBookCallSettingsModal({ activateOnSave: true });
  });
}

function renderBrainSales() {
  const b = settings.brain || {};
  const outcome = b.outcome || 'book_a_call';
  const portrait = normalizePortraitFromSettings(b.portrait);
  const liSearch = normalizeLinkedInSearchFromSettings(b.linkedInSearch);
  const searchOverride = b.searchUrlOverride || '';
  const ps = b.prospectSearch || {};
  const st = b.smartTiming || {
    enabled: false,
    windowStart: 9,
    windowEnd: 17,
  };

  setPageHeader('Sales settings', 'Goal · who you target · LinkedIn search');
  titleEl.title = 'Sales settings';
  view.innerHTML = `
    <div class="brain-sales-page">
      <div class="brain-sales-page-bar">
        <button type="button" class="btn ghost btn-sm" id="brain-sales-back" title="Back to Brain">← Brain</button>
        <p class="muted brain-sales-page-hint">Same controls as before — grouped so Goal, ICP, and People search are easier to scan.</p>
      </div>
      <div class="brain-sales-stack">
        <section class="brain-panel brain-sales-section">
          <header class="brain-panel-head brain-panel-head-compact">
            <p class="brain-sales-kicker">1 · Goal</p>
            <h3 class="brain-panel-title">Outcome &amp; when to send</h3>
          </header>
          <div class="brain-sales-goal-grid">
            <div class="brain-outcome-block">
              <div class="brain-portrait-field-label">Outcome</div>
              <input type="hidden" id="brain-outcome" value="${escapeAttr(outcome)}" />
              <div class="brain-outcome-grid brain-outcome-grid-compact" role="group" aria-label="Desired sales outcome">
                ${brainOutcomeCardsHtml(outcome)}
              </div>
              ${
                outcome === 'book_a_call' && !bookingCompleteFromDraft()
                  ? '<p class="muted brain-book-hint">Complete weekly availability before Save — every day needs free, busy, or intervals.</p>'
                  : ''
              }
            </div>
            <div class="brain-smart-timing card" title="Timezone-aware ice-breaker sending">
              <div class="tile-head">
                <h3>Smart Timing ${brainInfoIcon('Ice-breakers go out in the lead’s local hours. Stage B replies are never delayed.')}</h3>
                ${switchEl('smartTimingEnabled', !!st.enabled, 'Send ice-breakers in the lead’s local hours')}
              </div>
              <p class="st-lede">First DM only, in the lead’s local hours. Stage B is never delayed.</p>
              <div class="st-rows">
                <div class="st-row">
                  <span class="st-label">Hours</span>
                  <div class="st-range">
                    <input class="st-hour" type="number" id="smartTimingWindowStart" min="0" max="23" step="1" value="${Number(st.windowStart) || 9}" aria-label="From hour" />
                    <span class="st-dash" aria-hidden="true">–</span>
                    <input class="st-hour" type="number" id="smartTimingWindowEnd" min="0" max="23" step="1" value="${Number(st.windowEnd) || 17}" aria-label="To hour" />
                  </div>
                </div>
              </div>
              <p class="muted st-hint">Ice-breakers send only inside this window. No timezone on the lead → anytime.</p>
            </div>
          </div>
        </section>

        <section class="brain-panel brain-sales-section">
          <header class="brain-panel-head brain-panel-head-compact">
            <p class="brain-sales-kicker">2 · Who</p>
            <h3 class="brain-panel-title">Client portrait</h3>
          </header>
          <div class="brain-sales-who-grid">
            ${portraitBlock(
              'Who',
              'Job titles, industries, and who signs off on a project.',
              `
              ${portraitField('Roles', 'Titles you target — pick all that apply.', portraitChipRow('roles', PORTRAIT_ROLES, portrait.roles, true))}
              ${portraitField('Industries', 'Type to filter, click to add — values stay in the search line.', portraitSearchMulti('industries', PORTRAIT_INDUSTRIES, portrait.industries, { placeholder: 'Search industries…' }))}
              <div class="brain-portrait-field-row">
                ${portraitField('Company size', null, portraitChipRow('companySize', PORTRAIT_COMPANY_SIZE, portrait.companySize, false))}
                ${portraitField('Decision maker', null, portraitChipRow('decisionMaker', PORTRAIT_DECISION_MAKER, portrait.decisionMaker, true))}
              </div>
            `
            )}
            ${portraitBlock(
              'Context',
              'Stage, budget, geography, and timing.',
              `
              <div class="brain-portrait-field-row">
                ${portraitField('Stage', null, portraitChipRow('stage', PORTRAIT_STAGES, portrait.stage, false))}
                ${portraitField('Budget', null, portraitChipRow('budget', PORTRAIT_BUDGET, portrait.budget, false))}
              </div>
              ${portraitField('Regions', 'Search countries/regions. Custom locations: type and press Enter.', portraitRegionsPicker(portrait.regions))}
              ${portraitField('Urgency', null, portraitChipRow('urgency', PORTRAIT_URGENCY, portrait.urgency, false))}
            `
            )}
          </div>
          <div class="brain-sales-who-grid">
            ${portraitBlock(
              'Fit signals',
              'Why they need you — used on inbound replies only.',
              `
              ${portraitField('Pain points', null, portraitChipRow('painPoints', PORTRAIT_PAIN_POINTS, portrait.painPoints, true))}
              ${portraitField('LinkedIn signals', 'Profile cues that suggest good fit.', portraitChipRow('linkedinSignals', PORTRAIT_LINKEDIN, portrait.linkedinSignals, true))}
              ${portraitField('Need / offer fit', 'One short paragraph — what you deliver for this persona.', `<textarea id="brain-portrait-need" class="textarea-brain textarea-brain-xs" rows="2" title="Need / offer fit">${escapeHtml(portrait.need)}</textarea>`)}
              ${portraitField('Green flags', null, `<input type="text" id="brain-portrait-green" class="input-compact" value="${escapeAttr(portrait.greenFlags)}" placeholder="e.g. asks pricing, mentions launch" />`)}
            `
            )}
            ${portraitBlock(
              'Disqualifiers',
              'When to mark Lost instead of pushing.',
              `${portraitField('Non-fit → Lost', null, `<textarea id="brain-portrait-nonfit" class="textarea-brain textarea-brain-xs" rows="2" title="Non-fit rules">${escapeHtml(portrait.nonFit)}</textarea>`)}`
            )}
          </div>
        </section>

        <section class="brain-panel brain-sales-section">
          <header class="brain-panel-head brain-panel-head-compact">
            <p class="brain-sales-kicker">3 · Search</p>
            <h3 class="brain-panel-title">LinkedIn People search</h3>
          </header>
          <div class="brain-prospect-preview">
            <label class="field-label-inline" for="brain-search-url-override">URL override (optional) ${brainInfoIcon('Paste a LinkedIn People URL for exact facets. Leave empty to auto-build from portrait + filters.')}</label>
            <input type="url" id="brain-search-url-override" class="input-compact" value="${escapeAttr(searchOverride)}" placeholder="${escapeAttr(ps.searchUrl || 'https://www.linkedin.com/search/results/people/…')}" title="Leave empty to auto-build from portrait" />
          </div>
          <div class="brain-li-filters brain-li-filters-compact">
            <div class="brain-portrait-field-row">
              ${portraitField('Connections', 'Who you can invite from search.', `<div class="brain-chip-row brain-chip-row-tight" data-li-field="connectionDegree" data-multi="0">${LI_CONNECTION_DEGREE.map((opt) => {
                const on = liSearch.connectionDegree === opt.id;
                return `<button type="button" class="brain-chip${on ? ' is-active' : ''}" data-value="${escapeAttr(opt.id)}" aria-pressed="${on ? 'true' : 'false'}">${escapeHtml(opt.label)}</button>`;
              }).join('')}</div>`)}
              ${portraitField('Profile language', null, haloSelect('brain-li-language', LI_PROFILE_LANGUAGES, liSearch.profileLanguage))}
            </div>
            <div class="brain-portrait-field-row">
              ${portraitField('Extra keywords', null, `<input type="text" id="brain-li-keywords-extra" class="input-compact" value="${escapeAttr(liSearch.keywordsExtra)}" placeholder="e.g. B2B SaaS, launch" />`)}
              ${portraitField('Current title', 'LinkedIn title facet.', `<input type="text" id="brain-li-current-title" class="input-compact" value="${escapeAttr(liSearch.currentTitle)}" placeholder="e.g. Founder, CEO" />`)}
            </div>
            <div class="brain-portrait-field-row">
              ${portraitField('Current company', 'Name as on LinkedIn — added to keywords.', `<input type="text" id="brain-li-current-company" class="input-compact" value="${escapeAttr(liSearch.currentCompany)}" placeholder="Company name" />`)}
              ${portraitField('Past company', null, `<input type="text" id="brain-li-past-company" class="input-compact" value="${escapeAttr(liSearch.pastCompany)}" placeholder="Past employer" />`)}
            </div>
            <div class="brain-portrait-field-row">
              ${portraitField('Industry', 'Keywords only — strict URN via URL override.', `<input type="text" id="brain-li-industry" class="input-compact" value="${escapeAttr(liSearch.industryKeywords)}" placeholder="e.g. Software, Marketing" />`)}
              ${portraitField('School', null, `<input type="text" id="brain-li-school" class="input-compact" value="${escapeAttr(liSearch.school)}" placeholder="University / school" />`)}
            </div>
            <div class="brain-portrait-field-row">
              ${portraitField('Seniority', null, portraitSearchMulti('seniority', LI_SENIORITY, liSearch.seniority, { placeholder: 'Search seniority…', fieldAttr: 'data-li-field' }))}
              ${portraitField('Function', null, portraitSearchMulti('functionArea', LI_FUNCTION, liSearch.functionArea, { placeholder: 'Search function…', fieldAttr: 'data-li-field' }))}
            </div>
            <div class="brain-portrait-field-row">
              ${portraitField('Years of experience', null, portraitSearchMulti('yearsOfExperience', LI_YEARS_EXPERIENCE, liSearch.yearsOfExperience, { placeholder: 'Search years…', fieldAttr: 'data-li-field' }))}
              ${portraitField('Company headcount', null, portraitSearchMulti('companyHeadcount', LI_COMPANY_HEADCOUNT, liSearch.companyHeadcount, { placeholder: 'Search headcount…', fieldAttr: 'data-li-field' }))}
            </div>
          </div>
        </section>
      </div>
    </div>`;

  document.getElementById('brain-sales-back')?.addEventListener('click', () => {
    page = 'brain';
    render();
  });
  bindBrainOutcomeControls();
  bindSwitchAutosave();
  initPortraitForm();
}

function renderCrm() {
  const s = settings;
  const inApp = crmInAppEnabled(s);

  if (!s.notionConfigured) {
    setPageHeader('CRM', 'Connect Supabase to track leads');
    titleEl.title = 'CRM setup';
    view.innerHTML = `
      <div class="card card-hero" title="Connect Supabase CRM">
        <h3>Connect Supabase CRM</h3>
        <p class="muted card-lead">One guided setup: run the SQL schema in Supabase, then paste Project URL and service_role key. H.A.L.O. stores leads with Name, Link, Status, Ice-breaker, Processing at, and Body.</p>
        <div class="row section-actions">
          <button type="button" class="btn btn-supabase" id="btn-supabase-connect-crm">${ICONS.supabase}<span>Connect Supabase</span></button>
        </div>
      </div>`;
    document.getElementById('btn-supabase-connect-crm')?.addEventListener('click', () => {
      window.HaloSupabaseConnect?.openConnect();
    });
    return;
  }

  if (inApp) {
    setPageHeader('CRM', 'Kanban pipeline · drag cards to change status');
    titleEl.title = 'Supabase CRM';
    view.innerHTML = `
      <div class="crm-toolbar">
        <div class="crm-toolbar-left">
          <div class="crm-view-toggle" role="group" aria-label="View mode">
            <button type="button" data-crm-view="kanban" class="${crmViewMode === 'kanban' ? 'active' : ''}" title="Kanban view">Kanban</button>
            <button type="button" data-crm-view="table" class="${crmViewMode === 'table' ? 'active' : ''}" title="Table view">Table</button>
          </div>
          ${crmStatusFilter ? `<button type="button" class="btn ghost btn-sm" id="crm-clear-filter">Clear filter · ${escapeHtml(crmStatusFilter)}</button>` : ''}
        </div>
        <div class="crm-toolbar-right">
          ${crmCardPropsMenuHtml()}
          <form class="crm-search-form" autocomplete="off" onsubmit="return false;">
            <input type="text" class="crm-autofill-trap" name="username" tabindex="-1" aria-hidden="true" autocomplete="username" value="" />
            <label class="field crm-search-field">
              <span class="sr-only">Search leads</span>
              <input type="text" id="crm-search" name="halo-crm-filter-q" role="searchbox" placeholder="Search name or link…" value="" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" readonly />
            </label>
          </form>
          <button type="button" class="btn primary btn-sm" id="crm-add-lead" title="Add lead">+ Lead</button>
        </div>
      </div>
      <div id="crm-leads-root"><div class="crm-loading">Loading leads…</div></div>
      <div id="crm-drawer-slot"></div>`;
    bindCrmToolbar();
    document.getElementById('crm-clear-filter')?.addEventListener('click', () => {
      crmStatusFilter = '';
      crmPage = 1;
      renderCrm();
    });
    fetchCrmLeads();
    return;
  }

  setPageHeader('CRM', 'Connect Supabase to manage leads');
  titleEl.title = 'CRM';
  view.innerHTML = `
    <div class="card card-hero">
      <h3>Supabase not connected</h3>
      <p class="muted card-lead">Open the guided setup to run SQL and paste your Project URL + service_role key.</p>
      <div class="row section-actions">
        <button type="button" class="btn btn-supabase" id="btn-supabase-connect-crm-fallback">${ICONS.supabase}<span>Connect Supabase</span></button>
      </div>
    </div>`;
  document.getElementById('btn-supabase-connect-crm-fallback')?.addEventListener('click', () => {
    window.HaloSupabaseConnect?.openConnect();
  });
}

function channelActiveBadge(id) {
  const s = settings || {};
  if (id === 'linkedin') {
    return s.channels?.linkedin
      ? '<span class="badge">enabled</span>'
      : '<span class="badge off">off</span>';
  }
  if (id === 'x') {
    return s.channels?.x ? '<span class="badge">enabled</span>' : '<span class="badge off">off</span>';
  }
  if (id === 'instagram') {
    return s.channels?.instagram
      ? '<span class="badge">enabled</span>'
      : '<span class="badge off">off</span>';
  }
  if (id === 'email') {
    if (s.gmail?.connected) {
      return s.channels?.email
        ? '<span class="badge">enabled</span>'
        : '<span class="badge">gmail</span>';
    }
    return '<span class="badge off">connect</span>';
  }
  if (id === 'telegram') {
    if (s.telegram?.sessionOk) {
      return s.channels?.telegram
        ? '<span class="badge">enabled</span>'
        : '<span class="badge">session</span>';
    }
    return '<span class="badge off">connect</span>';
  }
  return '<span class="badge off">soon</span>';
}

/** Connection status for Channels hub tiles (session / OAuth — not channel on/off). */
function channelConnectionStatus(id) {
  const s = settings || {};
  if (id === 'linkedin') {
    const ok = s.session?.ok === true && !s.session?.needsCookieRepair && s.cookies?.present;
    return { ok, label: ok ? 'Connected' : 'Not connected' };
  }
  if (id === 'x') {
    const ok = s.xSessionOk === true || (s.x?.sessionOk === true && !s.x?.needsCookieRepair);
    return { ok: Boolean(ok), label: ok ? 'Connected' : 'Not connected' };
  }
  if (id === 'instagram') {
    const ok = s.igSessionOk === true || (s.instagram?.sessionOk === true && !s.instagram?.needsCookieRepair);
    return { ok: Boolean(ok), label: ok ? 'Connected' : 'Not connected' };
  }
  if (id === 'email') {
    const ok = Boolean(s.gmail?.connected);
    return { ok, label: ok ? 'Connected' : 'Not connected' };
  }
  if (id === 'telegram') {
    const ok = Boolean(s.telegram?.sessionOk);
    return { ok, label: ok ? 'Connected' : 'Not connected' };
  }
  if (id === 'whatsapp') {
    const ok = Boolean(s.whatsapp?.sessionOk);
    return { ok, label: ok ? 'Connected' : 'Not connected' };
  }
  return { ok: false, label: 'Soon' };
}

function renderChannels() {
  setPageHeader('Channels', '');
  titleEl.title = 'Channels';
  const tile = (c) => {
    const st = channelConnectionStatus(c.id);
    const warn =
      (c.id === 'linkedin' && settings?.linkedinSessionOk === false) ||
      (c.id === 'x' && settings?.x?.needsPasscode === true) ||
      (c.id === 'instagram' && settings?.igSessionOk === false && settings?.channels?.instagram);
    return `<button type="button" class="channel-tile${st.ok ? ' is-connected' : ''}${warn ? ' channel-tile-warn' : ''}${c.ready ? '' : ' channel-tile-soon'}" data-open-channel="${c.id}">
      <span class="channel-tile-ico" aria-hidden="true">${ICONS[c.id] || ''}</span>
      <strong class="channel-tile-name">${escapeHtml(c.label)}</strong>
      <span class="channel-tile-status${st.ok ? ' is-on' : ''}">${escapeHtml(st.label)}</span>
    </button>`;
  };
  const find = CHANNEL_DEFS.filter((c) => c.kind === 'full');
  const contact = CHANNEL_DEFS.filter((c) => c.kind === 'contact');
  view.innerHTML = `<div class="channels-page channels-page-minimal">
    <section class="channels-block" aria-labelledby="channels-find-title">
      <h2 id="channels-find-title" class="channels-split-title">Find + connect</h2>
      <div class="channels-grid">${find.map(tile).join('')}</div>
    </section>
    <div class="channels-split" role="separator" aria-hidden="true"></div>
    <section class="channels-block" aria-labelledby="channels-contact-title">
      <h2 id="channels-contact-title" class="channels-split-title">Contact only</h2>
      <div class="channels-grid">${contact.map(tile).join('')}</div>
    </section>
  </div>`;
  view.querySelectorAll('[data-open-channel]').forEach((btn) => {
    btn.onclick = () => {
      page = btn.getAttribute('data-open-channel');
      touchRecentChannel(page);
      render();
    };
  });
}

function renderLinkedIn() {
  const s = settings;
  const sess = s.session || {};
  const ok = sess.ok === true && !sess.needsCookieRepair && s.cookies.present;
  setPageHeader('LinkedIn', 'Session and Stage A prospecting');
  titleEl.title = 'LinkedIn channel';
  touchRecentChannel('linkedin');

  const channelStrip = `<div class="li-channel-strip">
      <div class="li-channel-strip-copy">
        <strong>Channel</strong>
        <span class="muted">Stage A / Stage B outreach</span>
        ${s.channels.linkedin ? '<span class="badge">on</span>' : '<span class="badge off">off</span>'}
      </div>
      ${switchEl('ch-linkedin', s.channels.linkedin, 'Enable LinkedIn channel')}
    </div>`;

  const sessionCard = ok
    ? `<div class="card li-session-card li-session-active" title="LinkedIn session is active">
        <div class="li-session-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.linkedin}</span>
          <div class="li-session-head-text">
            <h3>LinkedIn session ${sessionStatusDot(true)}</h3>
            <p class="muted card-lead">Server Chromium signed in · ${s.cookies.count} cookies${sess.updatedAt ? ` · verified ${escapeHtml(sess.updatedAt)}` : ''}</p>
          </div>
        </div>
        ${channelStrip}
      </div>`
    : `<div class="card li-session-card li-session-inactive" title="Sign in to LinkedIn for H.A.L.O.">
        <div class="li-session-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.linkedin}</span>
          <div class="li-session-head-text">
            <h3>LinkedIn session ${sessionStatusDot(false)}</h3>
            <p class="muted card-lead">Sign in below. Approve the request in your LinkedIn app if asked.</p>
            ${sess.reason ? `<p class="muted" style="font-size:0.78rem;margin-top:6px">Reason: ${escapeHtml(sess.reason)}</p>` : ''}
          </div>
        </div>
        <form id="li-session-form" class="li-session-form" autocomplete="on">
          <div class="li-auth-stage" id="li-auth-stage" data-stage="credentials">
            <div class="li-auth-track">
              <div class="li-auth-panel li-auth-credentials" id="li-auth-credentials">
                <label class="field" for="li-username">Email or phone
                  <input id="li-username" name="username" type="text" autocomplete="username" autocorrect="off" autocapitalize="off" spellcheck="false" required />
                </label>
                <label class="field" for="li-password">Password
                  <div class="pass-wrap">
                    <input id="li-password" name="password" type="password" autocomplete="current-password" required />
                    <button type="button" class="pass-toggle" id="li-pass-toggle" aria-label="Show password">Show</button>
                  </div>
                </label>
                <div class="row section-actions">
                  <button type="submit" class="btn primary" id="li-signin-btn"><span class="btn-spinner" aria-hidden="true"></span><span class="btn-label">Sign in</span></button>
                </div>
              </div>
              <div class="li-auth-panel li-auth-otp" id="li-auth-otp" aria-hidden="true">
                <p class="li-otp-hint muted">Use the 6-digit code from Google Authenticator / verification app, or from email/SMS if LinkedIn sent one.</p>
                <label class="field" for="li-email-code">Authenticator / email / SMS code
                  <input id="li-email-code" name="emailCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="12" placeholder="6-digit code" />
                </label>
                <div class="row section-actions">
                  <button type="button" class="btn primary" id="li-code-submit-btn"><span class="btn-spinner" aria-hidden="true"></span><span class="btn-label">Submit code</span></button>
                </div>
              </div>
            </div>
          </div>
          <p class="muted" id="li-session-status" role="status"></p>
          <div class="li-session-challenge-banner hidden" id="li-session-challenge-banner" role="alert" aria-live="assertive">
            <div class="li-challenge-pulse" aria-hidden="true"></div>
            <div class="li-challenge-copy">
              <strong class="li-challenge-title">Action required</strong>
              <p class="li-challenge-body">Waiting for LinkedIn…</p>
              <p class="li-challenge-foot">
                Optional: <a id="li-repair-link" href="#" target="_blank" rel="noopener">open repair page</a> for screenshot / code entry.
              </p>
            </div>
          </div>
        </form>
        ${channelStrip}
      </div>`;

  const extensionCard = extensionPromoCard({ platform: 'linkedin' });

  view.innerHTML = `
    <div class="li-page">
      ${sessionCard}
      ${extensionCard}
      <div class="li-main-grid">
        <div class="tile tile-stage-a" title="Stage A prospecting">
          <h3>Stage A prospecting</h3>
          <p class="muted stage-a-flow-hint">Each run: check <strong>Lead😴</strong> accepts → enrich &amp; ice (still Lead) → <strong>Conversation 💬</strong> → send <strong>N</strong> invites → <strong>Lead😴</strong>.</p>
          <div class="li-stage-a-body">
            <div class="li-stage-a-row">
              <span class="li-stage-a-label">Portrait invites</span>
              ${switchEl('portraitProspecting', s.linkedin.portraitProspecting, 'Send connection invites from Brain portrait search')}
            </div>
            <label class="field" title="Connection invites per Stage A (0 = no new invites; still enrich/ice existing leads)">
              ${LEADS_PER_CYCLE_LABEL}
              <input type="number" id="connectInvitesPerRun" min="0" max="100" step="1" value="${s.linkedin.connectMaxPerRun ?? 15}" ${s.linkedin.portraitProspecting ? '' : 'disabled'} />
            </label>
            <div class="field-warn" id="connectInvitesWarn" role="status">
              <strong>0</strong> = process existing CRM only (enrich / score / ice) — no new invites.
              Recommended <strong>10–15</strong> / run when prospecting (warns above 15). Manual CRM Link leads share this budget and go first.
            </div>
            <div class="li-stage-a-row" style="margin-top:4px">
              <span class="li-stage-a-label">Expire Lead😴 if not accepted</span>
              ${switchEl('connectAcceptExpire', s.linkedin.connectAcceptExpire !== false, 'Expire Lead😴 if connect not accepted')}
            </div>
            <label class="field" title="Days without accept before Lost">
              Days to wait for connect accept
              <input type="number" id="connectAcceptWaitDays" min="1" max="365" step="1" value="${Number(s.linkedin.connectAcceptWaitDays ?? 21) || 21}" ${(s.linkedin.portraitProspecting && s.linkedin.connectAcceptExpire !== false) ? '' : 'disabled'} />
            </label>
            <p class="muted li-expire-hint">After <strong>N</strong> days without accept, Lead😴 → <strong>Lost❌</strong> (not deleted). Ice-ready / leftover ice never expire. Switch off to keep Lead😴 forever.</p>
          </div>
        </div>
        <div class="tile li-side-tile" title="Test filter">
          <h3>Test filter</h3>
          <p class="muted" style="font-size:0.78rem;margin:0 0 8px">Optional. Limit Stage A/B to one profile while debugging.</p>
          <label class="field" title="Profile URL filter"><input type="url" id="targetUrl" value="${escapeAttr(s.linkedin.targetUrl || '')}" placeholder="https://www.linkedin.com/in/..." /></label>
        </div>
      </div>
    </div>
  `;
  bindSwitchAutosave();
  bindConnectInvitesWarn();
  bindConnectInvitesAutosave();
  bindXLeadsAutosave();
  bindConnectAcceptExpireControls();
  bindPortraitProspectingToggle();
  bindLinkedInSessionForm();
  bindExtensionPromo('linkedin');
}

function igSessionOkFromSettings(s) {
  if (s?.instagram?.sessionOk || s?.igSessionOk) return true;
  const sess = s?.instagram?.session || s?.igSession || {};
  const cookies = s?.instagram?.cookies || s?.igCookies || {};
  return sess.ok === true && !sess.needsCookieRepair && cookies.present;
}

function renderInstagram() {
  const s = settings;
  const ig = s.instagram || {};
  const ok = igSessionOkFromSettings(s);
  setPageHeader('Instagram', 'Session and message-request outbound');
  titleEl.title = 'Instagram channel';
  touchRecentChannel('instagram');

  const channelStrip = `<div class="li-channel-strip">
      <div class="li-channel-strip-copy">
        <strong>Channel</strong>
        <span class="muted">Enrich → score → ice DM → Lead😴 → accept</span>
        ${s.channels?.instagram ? '<span class="badge">on</span>' : '<span class="badge off">off</span>'}
      </div>
      ${switchEl('ch-instagram', !!s.channels?.instagram, 'Enable Instagram channel')}
    </div>`;

  const sessionCard = ok
    ? `<div class="card li-session-card li-session-active" title="Instagram session is active">
        <div class="li-session-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.instagram}</span>
          <div class="li-session-head-text">
            <h3>Instagram session ${sessionStatusDot(true)}</h3>
            <p class="muted card-lead">sessionid linked · ${ig.cookies?.count || 0} cookies${ig.session?.updatedAt ? ` · verified ${escapeHtml(ig.session.updatedAt)}` : ''}</p>
          </div>
        </div>
        ${channelStrip}
      </div>`
    : `<div class="card li-session-card" title="Instagram session inactive">
        <div class="li-session-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.instagram}</span>
          <div class="li-session-head-text">
            <h3>Instagram session ${sessionStatusDot(false)}</h3>
            <p class="muted card-lead">Sync via HALO Session Sync or paste EditThisCookie JSON (needs sessionid).</p>
          </div>
        </div>
        ${channelStrip}
      </div>`;

  const expireOn = ig.acceptExpire !== false;
  const stageCard = `<div class="tile tile-stage-a" title="Instagram outbound">
      <h3>Outbound</h3>
      <p class="muted stage-a-flow-hint">Per handle: basic enrich (no Apify) → DeepResearch if on → score → one ice DM → <strong>Lead😴</strong>. When the lead accepts the message request → <strong>Conversation 💬</strong>.</p>
      <div class="li-stage-a-body">
        <label class="field" title="New Instagram leads per Stage A">
          New IG leads per Stage A
          <input type="number" id="igLeadsPerRun" min="0" max="20" step="1" value="${Number(ig.leadsPerRun ?? 3) || 3}" />
        </label>
        <div class="li-stage-a-row" style="margin-top:4px">
          <span class="li-stage-a-label">Expire Lead😴 if not accepted</span>
          ${switchEl('igAcceptExpire', expireOn, 'Expire Lead😴 if IG message request not accepted')}
        </div>
        <label class="field" title="Days without accept before Lost">
          Days to wait for message accept
          <input type="number" id="igAcceptWaitDays" min="1" max="365" step="1" value="${Number(ig.acceptWaitDays ?? 21) || 21}" ${expireOn ? '' : 'disabled'} />
        </label>
        <p class="muted li-expire-hint">Targets: <code>IG_TARGET_HANDLES</code> or <code>ig_outbound_queue.json</code>. After <strong>N</strong> days without accept → <strong>Lost❌</strong>.</p>
      </div>
    </div>`;

  view.innerHTML = `<div class="li-page">
    ${sessionCard}
    ${extensionPromoCard({ platform: 'instagram' })}
    ${stageCard}
  </div>`;
  bindSwitchAutosave();
  bindIgAcceptExpireControls();
  bindIgLeadsAutosave();
  bindExtensionPromo('instagram');
}

function bindIgAcceptExpireControls() {
  const sw = document.getElementById('igAcceptExpire');
  const days = document.getElementById('igAcceptWaitDays');
  if (sw && days) {
    sw.onchange = () => {
      days.disabled = !sw.checked;
    };
  }
}

function bindIgCookiePaste() {
  const ta = document.getElementById('ig-cookie-paste');
  const btn = document.getElementById('ig-cookie-apply');
  const statusEl = document.getElementById('ig-cookie-status');
  if (!ta || !btn) return;
  btn.onclick = async () => {
    const text = String(ta.value || '').trim();
    if (!text) {
      if (statusEl) statusEl.textContent = 'Paste EditThisCookie JSON or a raw sessionid value.';
      return;
    }
    btn.disabled = true;
    btn.classList.add('is-loading');
    if (statusEl) statusEl.textContent = 'Saving Instagram cookies…';
    try {
      const res = await api('/api/instagram/cookies', {
        method: 'POST',
        body: JSON.stringify({ cookiePaste: text }),
      });
      const mode = res.mode === 'editthiscookie' ? 'EditThisCookie export' : 'sessionid only';
      const preview = res.sessionidPreview ? ` (${res.sessionidPreview})` : '';
      const msg = `Saved ${mode}${preview} · ${res.count || 0} cookie(s). Close Instagram if it is still open.`;
      if (statusEl) statusEl.textContent = msg;
      toast(msg);
      ta.value = '';
      try {
        const data = await api('/api/settings');
        settings = data.settings || settings;
        renderInstagram();
      } catch {
        /* ignore */
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = err.message;
      toast(err.message, true);
    } finally {
      btn.disabled = false;
      btn.classList.remove('is-loading');
    }
  };
}

function xSessionOkFromSettings(s) {
  if (s?.x?.sessionOk) return true;
  const sess = s?.x?.session || s?.xSession || {};
  const cookies = s?.x?.cookies || s?.xCookies || {};
  return sess.ok === true && !sess.needsCookieRepair && cookies.present;
}

function renderX() {
  touchRecentChannel('x');
  const s = settings;
  const sess = s.x?.session || s.xSession || {};
  const cookies = s.x?.cookies || s.xCookies || {};
  const ok = xSessionOkFromSettings(s);
  setPageHeader('X', 'Session and new-lead search');
  titleEl.title = 'X channel';

  const channelStrip = `<div class="li-channel-strip">
      <div class="li-channel-strip-copy">
        <strong>Channel</strong>
        <span class="muted">Stage A searches People and inserts Lead😴 when the chat is open. Enrich comes later.</span>
        ${s.channels.x ? '<span class="badge">on</span>' : '<span class="badge off">off</span>'}
      </div>
      ${switchEl('ch-x', s.channels.x, 'Enable X channel')}
    </div>
    <label class="field field-tight" title="New X leads per Stage A">
      <span>New X leads per Stage A</span>
      <input type="number" id="xLeadsPerRun" min="0" max="20" step="1" value="${Number.isFinite(Number(s.x?.leadsPerRun)) ? Number(s.x.leadsPerRun) : 5}" />
    </label>
    <p class="muted">0 turns search off. First page of People search, follow the profile, then insert Lead😴 when the chat is open. Enrich comes later.</p>`;

  const signInForm = ok
    ? ''
    : `<form id="x-session-form" class="li-session-form" autocomplete="on">
          <label class="field" for="x-username">Email or username
            <input id="x-username" name="username" type="text" autocomplete="username" autocorrect="off" autocapitalize="off" spellcheck="false" required />
          </label>
          <div class="row section-actions">
            <button type="submit" class="btn primary" id="x-signin-btn"><span class="btn-spinner" aria-hidden="true"></span><span class="btn-label">Sign in</span></button>
          </div>
          <p class="muted" id="x-session-status" role="status"></p>
        </form>`;

  const sessionCard = `<div class="card li-session-card ${ok ? 'li-session-active' : 'li-session-inactive'}" title="${ok ? 'X session is active' : 'Sign in to X for H.A.L.O.'}">
        <div class="li-session-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.x}</span>
          <div class="li-session-head-text">
            <h3>X session ${sessionStatusDot(ok)}</h3>
            <p class="muted card-lead">${ok
              ? `Server has auth_token · ${cookies.count || 0} cookies${sess.updatedAt ? ` · verified ${escapeHtml(sess.updatedAt)}` : ''}. Use the extension or cookie paste below to replace the session.`
              : 'Enter email or username. Code, extra username, and captcha open in a popup — same as LinkedIn.'}</p>
            ${sess.reason && !ok ? `<p class="muted" style="font-size:0.78rem;margin-top:6px">Reason: ${escapeHtml(sess.reason)}</p>` : ''}
          </div>
        </div>
        ${signInForm}
        ${channelStrip}
      </div>`;

  const cookiePasteCard = `<details class="card li-cookie-paste-card nc-manual-advanced" title="Fallback: paste X cookies">
        <summary>Fallback — paste cookies (EditThisCookie / auth_token)</summary>
        <p class="muted card-lead">Use this only if Sign in fails. In Chrome: open x.com while signed in → EditThisCookie → Export → paste below. Or paste only the <code>auth_token</code> value.</p>
        <ol class="li-cookie-steps muted">
          <li>Export cookies, then <strong>close the X tab immediately</strong>.</li>
          <li>Do not open that X account in the browser until H.A.L.O. is done with the session.</li>
        </ol>
        <label class="field" for="x-cookie-paste">Cookie JSON or auth_token
          <textarea id="x-cookie-paste" rows="5" spellcheck="false" autocomplete="off" placeholder='[{"domain":".x.com","name":"auth_token","value":"…"}, …]'></textarea>
        </label>
        <div class="row section-actions">
          <button type="button" class="btn primary" id="x-cookie-apply"><span class="btn-spinner" aria-hidden="true"></span><span class="btn-label">Apply cookies</span></button>
        </div>
        <p class="muted" id="x-cookie-status" role="status"></p>
      </details>`;

  const extensionCard = extensionPromoCard({ platform: 'x' });
  const needsPin = s.x?.needsPasscode === true;
  const pinSet = s.x?.passcodeSet === true;
  const passcodeCard = `<div class="card${needsPin ? ' x-passcode-needed' : ''}" id="x-passcode-card">
      <h3>X chat passcode ${needsPin ? '<span class="badge bad">Required</span>' : pinSet ? '<span class="badge">Saved</span>' : ''}</h3>
      <p class="muted card-lead">Encrypted X Chat may ask for a 4-digit passcode. Stage A pauses the X channel until it is saved here.</p>
      <label class="field" for="x-chat-passcode">Passcode
        <input id="x-chat-passcode" type="password" inputmode="numeric" maxlength="4" autocomplete="one-time-code" placeholder="${pinSet ? '••••' : '4 digits'}" />
      </label>
      <div class="row section-actions">
        <button type="button" class="btn primary" id="x-passcode-save">Save passcode</button>
      </div>
      <p class="muted" id="x-passcode-status" role="status"></p>
    </div>`;

  view.innerHTML = `
    <div class="li-page">
      ${sessionCard}
      ${passcodeCard}
      ${extensionCard}
      ${cookiePasteCard}
    </div>
  `;
  bindSwitchAutosave();
  bindXLeadsAutosave();
  bindXSessionForm();
  bindXCookiePaste();
  bindXPasscodeForm();
  bindExtensionPromo('x');
  if (needsPin) openXPasscodePopup();
}

function bindXPasscodeForm() {
  const btn = document.getElementById('x-passcode-save');
  const input = document.getElementById('x-chat-passcode');
  const statusEl = document.getElementById('x-passcode-status');
  if (!btn || !input) return;
  btn.onclick = async () => {
    const digits = String(input.value || '').replace(/\D/g, '').slice(0, 4);
    if (digits.length !== 4) {
      if (statusEl) statusEl.textContent = 'Enter the 4-digit X chat passcode.';
      return;
    }
    btn.disabled = true;
    try {
      const data = await api('/api/settings', {
        method: 'POST',
        body: JSON.stringify({ x: { chatPasscode: digits } }),
      });
      settings = data.settings || settings;
      input.value = '';
      if (statusEl) statusEl.textContent = 'Passcode saved. X channel can resume.';
      toast('X chat passcode saved');
      closeXPasscodePopup();
      renderNav();
      renderX();
    } catch (err) {
      if (statusEl) statusEl.textContent = err.message;
      toast(err.message, true);
    } finally {
      btn.disabled = false;
    }
  };
}

function openXPasscodePopup() {
  if (document.getElementById('x-passcode-modal')) return;
  const modal = document.createElement('div');
  modal.id = 'x-passcode-modal';
  modal.className = 'modal-backdrop';
  modal.innerHTML = `<div class="modal-card x-passcode-modal" role="dialog" aria-labelledby="x-passcode-modal-title">
    <h3 id="x-passcode-modal-title">Enter X chat passcode</h3>
    <p class="muted">H.A.L.O. hit encrypted Chat recovery. Enter the 4-digit passcode from your X account to unlock the channel.</p>
    <label class="field">Passcode
      <input id="x-passcode-modal-input" type="password" inputmode="numeric" maxlength="4" autocomplete="one-time-code" placeholder="4 digits" />
    </label>
    <div class="row section-actions">
      <button type="button" class="btn ghost" id="x-passcode-modal-later">Later</button>
      <button type="button" class="btn primary" id="x-passcode-modal-save">Save</button>
    </div>
    <p class="muted" id="x-passcode-modal-status" role="status"></p>
  </div>`;
  document.body.appendChild(modal);
  document.getElementById('x-passcode-modal-later')?.addEventListener('click', closeXPasscodePopup);
  document.getElementById('x-passcode-modal-save')?.addEventListener('click', async () => {
    const input = document.getElementById('x-passcode-modal-input');
    const statusEl = document.getElementById('x-passcode-modal-status');
    const digits = String(input?.value || '').replace(/\D/g, '').slice(0, 4);
    if (digits.length !== 4) {
      if (statusEl) statusEl.textContent = 'Enter 4 digits.';
      return;
    }
    try {
      const data = await api('/api/settings', {
        method: 'POST',
        body: JSON.stringify({ x: { chatPasscode: digits } }),
      });
      settings = data.settings || settings;
      closeXPasscodePopup();
      toast('X chat passcode saved');
      renderNav();
      if (page === 'x') renderX();
    } catch (err) {
      if (statusEl) statusEl.textContent = err.message;
    }
  });
}

function closeXPasscodePopup() {
  document.getElementById('x-passcode-modal')?.remove();
}

function bindXCookiePaste() {
  const ta = document.getElementById('x-cookie-paste');
  const btn = document.getElementById('x-cookie-apply');
  const statusEl = document.getElementById('x-cookie-status');
  if (!ta || !btn) return;

  btn.onclick = async () => {
    const text = String(ta.value || '').trim();
    if (!text) {
      if (statusEl) statusEl.textContent = 'Paste EditThisCookie JSON or a raw auth_token value.';
      return;
    }
    btn.disabled = true;
    btn.classList.add('is-loading');
    if (statusEl) statusEl.textContent = 'Saving X cookies for this cabinet…';
    try {
      const res = await api('/api/x/cookies', {
        method: 'POST',
        body: JSON.stringify({ cookiePaste: text }),
      });
      const mode = res.mode === 'editthiscookie' ? 'EditThisCookie export' : 'auth_token only';
      const preview = res.authTokenPreview ? ` (${res.authTokenPreview})` : '';
      const msg = `Saved ${mode}${preview} · ${res.count || 0} cookie(s). Close X in your browser if it is still open.`;
      if (statusEl) statusEl.textContent = msg;
      toast(msg);
      ta.value = '';
      try {
        const data = await api('/api/settings');
        settings = data.settings || settings;
        if (settings.notifications) notifications = settings.notifications;
        renderX();
      } catch {
        /* ignore */
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = err.message;
      toast(err.message, true);
    } finally {
      btn.disabled = false;
      btn.classList.remove('is-loading');
    }
  };
}

const X_CHALLENGE_COPY = {
  generic: {
    title: 'Signing in to X…',
    body: 'Keep this popup open. If you entered a username, X will ask for the password, then email a 6-digit code.',
  },
  username: {
    title: 'X asks for your username',
    body: 'Enter the X username (not the email), then Next. After that X usually emails a 6-digit code.',
  },
  password: {
    title: 'X password',
    body: 'Enter the account password. Next X emails a 6-digit code that you will type here.',
  },
  pin: {
    title: 'Email code needed',
    body: 'X emailed a 6-digit code. Enter it below.',
  },
  password_optional: {
    title: 'X password',
    body: 'Enter the account password. Next X emails a 6-digit code that you will type here.',
  },
  captcha: {
    title: 'Security check required',
    body: 'X is showing a captcha. Use the live screenshot link below if you need to see the Chromium page.',
  },
  identity_document: {
    title: 'X asks for extra identity verification',
    body: 'Finish that once in your own browser, close the X tab, then Sign in again (or paste cookies).',
  },
  unusual: {
    title: 'X blocked this login',
    body: 'Finish any check in your own browser, close the X tab, wait a bit, then Sign in once.',
  },
  rate_limited: {
    title: 'X limited logins from the server',
    body: 'Do not Sign in again for 30–60 minutes. Stay logged out of that X account in your own browser, or paste cookies from a normal Chrome session. The live screenshot uses http://31.70.101.111 if trycloudflare is blocked.',
  },
  try_again: {
    title: 'X asked to try again',
    body: 'The remote Chromium is retrying. If this repeats, wait a few minutes before Sign in again.',
  },
};

let xActiveRepairToken = '';
let xUsernameLocked = false;
let xUsernameShown = false;
let xChallengeDismissed = false;
let xStopPoll = () => {};

async function abortXChallengeFromUi() {
  xChallengeDismissed = true;
  xStopPoll();
  closeXChallengeModal();
  const had = xActiveRepairToken;
  xActiveRepairToken = '';
  const btn = document.getElementById('x-signin-btn');
  const statusEl = document.getElementById('x-session-status');
  if (btn) {
    btn.disabled = false;
    btn.classList.remove('is-loading');
  }
  if (statusEl) statusEl.textContent = 'Sign in cancelled.';
  if (!had) return;
  try {
    await api('/api/x/session/login/cancel', { method: 'POST', body: JSON.stringify({}) });
  } catch {
    /* ignore */
  }
}

function ensureXChallengeModal() {
  let modal = document.getElementById('x-challenge-modal');
  if (modal && modal.dataset.haloXUi !== 'v7') {
    modal.remove();
    modal = null;
  }
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'x-challenge-modal';
    modal.className = 'li-captcha-modal hidden';
    modal.dataset.haloXUi = 'v7';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="li-captcha-modal-backdrop" data-x-challenge-close></div>
      <div class="li-captcha-modal-panel x-challenge-panel" role="dialog" aria-modal="true" aria-labelledby="x-challenge-title">
        <header class="li-captcha-modal-head">
          <div class="li-captcha-modal-intro">
            <span class="li-challenge-pulse" aria-hidden="true"></span>
            <div>
              <strong class="li-challenge-title" id="x-challenge-title">Signing in to X…</strong>
              <p class="li-challenge-body" id="x-challenge-body">Keep this popup open.</p>
            </div>
          </div>
          <button type="button" class="btn ghost" data-x-challenge-close aria-label="Close">Close</button>
        </header>
        <p class="muted" id="x-challenge-fill-error" role="status"></p>
        <div class="x-challenge-extra hidden" id="x-challenge-username-block">
          <label class="field" for="x-modal-username">X username
            <input id="x-modal-username" type="text" autocomplete="username" autocorrect="off" autocapitalize="off" spellcheck="false" />
          </label>
          <div class="row section-actions">
            <button type="button" class="btn primary" id="x-modal-submit-username">
              <span class="btn-spinner" aria-hidden="true"></span>
              <span class="btn-label">Next</span>
            </button>
          </div>
        </div>
        <div class="x-challenge-extra hidden" id="x-challenge-password-block">
          <label class="field" for="x-modal-password">X password
            <input id="x-modal-password" type="password" autocomplete="current-password" />
          </label>
          <div class="row section-actions">
            <button type="button" class="btn primary" id="x-modal-submit-password">
              <span class="btn-spinner" aria-hidden="true"></span>
              <span class="btn-label">Next</span>
            </button>
          </div>
        </div>
        <div class="x-challenge-extra hidden" id="x-challenge-pin-block">
          <div class="field li-modal-pin-field">
            <span id="x-modal-pin-label">Email code</span>
            <div class="li-otp-underline" id="x-modal-otp-slots" role="group" aria-labelledby="x-modal-pin-label">
              <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="0" autocomplete="one-time-code" aria-label="Digit 1" />
              <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="1" aria-label="Digit 2" />
              <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="2" aria-label="Digit 3" />
              <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="3" aria-label="Digit 4" />
              <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="4" aria-label="Digit 5" />
              <input class="li-otp-cell" type="text" inputmode="numeric" maxlength="1" data-otp-i="5" aria-label="Digit 6" />
            </div>
            <input id="x-modal-email-code" class="li-otp-mirror" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="12" tabindex="-1" aria-hidden="true" />
          </div>
          <div class="row section-actions">
            <button type="button" class="btn primary" id="x-modal-submit-code">
              <span class="btn-spinner" aria-hidden="true"></span>
              <span class="btn-label">Submit code</span>
            </button>
          </div>
        </div>
        <img id="x-challenge-frame" class="x-challenge-frame hidden" alt="X Chromium" />
        <p class="x-challenge-live-wrap">
          <a id="x-challenge-live-link" class="x-challenge-live-link" href="#" target="_blank" rel="noopener">Live Chromium screenshot</a>
        </p>
      </div>`;
    document.body.appendChild(modal);
    bindXChallengeModalControls();
  } else if (modal.parentElement !== document.body) {
    document.body.appendChild(modal);
  }
  return modal;
}

function openXChallengeModal() {
  const modal = ensureXChallengeModal();
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  modal.style.cssText =
    'position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;padding:20px;margin:0;box-sizing:border-box;background:transparent;';
  const panel = modal.querySelector('.li-captcha-modal-panel');
  if (panel) {
    panel.style.cssText =
      'position:relative;z-index:1;width:min(440px,100%);max-height:min(90vh,720px);overflow:auto;border-radius:14px;border:1px solid rgba(252,211,77,0.35);background:#181d26;color:#e8edf5;box-shadow:0 28px 72px rgba(0,0,0,0.65);padding:16px 18px 18px;';
  }
  document.body.classList.add('li-captcha-modal-open');
}

function closeXChallengeModal() {
  const modal = document.getElementById('x-challenge-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  modal.style.display = 'none';
  document.body.classList.remove('li-captcha-modal-open');
  xUsernameLocked = false;
  xUsernameShown = false;
  const userEl = document.getElementById('x-modal-username');
  const userBtn = document.getElementById('x-modal-submit-username');
  if (userEl) userEl.disabled = false;
  if (userBtn) {
    userBtn.disabled = false;
    userBtn.classList.remove('is-loading');
  }
}

function xOtpValue() {
  const slots = document.getElementById('x-modal-otp-slots');
  const mirror = document.getElementById('x-modal-email-code');
  if (slots) {
    const code = [...slots.querySelectorAll('.li-otp-cell')]
      .map((c) => c.value.replace(/\D/g, '').slice(0, 1))
      .join('');
    if (mirror) mirror.value = code;
    return code;
  }
  return String(mirror?.value || '').trim();
}

function bindXChallengeModalControls() {
  const modal = document.getElementById('x-challenge-modal');
  if (!modal || modal.dataset.bound === '1') return;
  modal.dataset.bound = '1';
  modal.querySelectorAll('[data-x-challenge-close]').forEach((el) => {
    el.addEventListener('click', () => {
      void abortXChallengeFromUi();
    });
  });
  const userBtn = document.getElementById('x-modal-submit-username');
  const userEl = document.getElementById('x-modal-username');
  const sendUsername = async () => {
    const text = String(userEl?.value || '').trim();
    if (!text || !xActiveRepairToken || xUsernameLocked) return;
    if (userEl) userEl.disabled = true;
    if (userBtn) {
      userBtn.disabled = true;
      userBtn.classList.add('is-loading');
    }
    try {
      await api('/api/x/session/input', {
        method: 'POST',
        body: JSON.stringify({ token: xActiveRepairToken, type: 'submitUsername', text }),
      });
      xUsernameLocked = true;
    } catch (err) {
      toast(err.message, true);
      xUsernameLocked = false;
      if (userEl) userEl.disabled = false;
      if (userBtn) {
        userBtn.disabled = false;
        userBtn.classList.remove('is-loading');
      }
    }
  };
  if (userBtn) userBtn.onclick = () => sendUsername();
  if (userEl) {
    userEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendUsername();
      }
    });
  }
  const passBtn = document.getElementById('x-modal-submit-password');
  const passEl = document.getElementById('x-modal-password');
  const sendPassword = async () => {
    const text = String(passEl?.value || '');
    if (!text || !xActiveRepairToken) return;
    if (passBtn) {
      passBtn.disabled = true;
      passBtn.classList.add('is-loading');
    }
    try {
      await api('/api/x/session/input', {
        method: 'POST',
        body: JSON.stringify({ token: xActiveRepairToken, type: 'submitPassword', text }),
      });
      if (passEl) passEl.value = '';
    } catch (err) {
      toast(err.message, true);
    } finally {
      if (passBtn) {
        passBtn.disabled = false;
        passBtn.classList.remove('is-loading');
      }
    }
  };
  if (passBtn) passBtn.onclick = () => sendPassword();
  if (passEl) {
    passEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendPassword();
      }
    });
  }
  const otpSlots = document.getElementById('x-modal-otp-slots');
  const codeBtn = document.getElementById('x-modal-submit-code');
  if (otpSlots && !otpSlots.dataset.bound) {
    otpSlots.dataset.bound = '1';
    const cells = [...otpSlots.querySelectorAll('.li-otp-cell')];
    const fillFromString = (raw, start = 0) => {
      const digits = String(raw || '').replace(/\D/g, '');
      let i = start;
      for (const d of digits) {
        if (i >= cells.length) break;
        cells[i].value = d;
        i += 1;
      }
      xOtpValue();
      cells[Math.min(i, cells.length - 1)]?.focus();
    };
    cells.forEach((cell, idx) => {
      cell.addEventListener('input', (e) => {
        const v = String(e.target.value || '').replace(/\D/g, '');
        if (v.length > 1) {
          fillFromString(v, idx);
          return;
        }
        e.target.value = v.slice(0, 1);
        xOtpValue();
        if (v && idx < cells.length - 1) cells[idx + 1].focus();
      });
      cell.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !cell.value && idx > 0) {
          cells[idx - 1].focus();
          cells[idx - 1].value = '';
          xOtpValue();
          e.preventDefault();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          codeBtn?.click();
        }
      });
      cell.addEventListener('paste', (e) => {
        const text = e.clipboardData?.getData('text') || '';
        if (!/\d/.test(text)) return;
        e.preventDefault();
        fillFromString(text, idx);
      });
    });
  }
  if (codeBtn) {
    codeBtn.onclick = async () => {
      const code = xOtpValue();
      if (!code || !xActiveRepairToken) return;
      codeBtn.disabled = true;
      codeBtn.classList.add('is-loading');
      try {
        await api('/api/x/session/input', {
          method: 'POST',
          body: JSON.stringify({ token: xActiveRepairToken, type: 'submitCode', text: code }),
        });
      } catch (err) {
        toast(err.message, true);
      } finally {
        codeBtn.disabled = false;
        codeBtn.classList.remove('is-loading');
      }
    };
  }
}

function updateXChallengeModal(state) {
  const kind = state.challengeKind || 'generic';
  const copy = X_CHALLENGE_COPY[kind] || X_CHALLENGE_COPY.generic;
  const title = document.getElementById('x-challenge-title');
  const body = document.getElementById('x-challenge-body');
  if (title) title.textContent = copy.title;
  if (body) body.textContent = copy.body;
  const userBlock = document.getElementById('x-challenge-username-block');
  const passBlock = document.getElementById('x-challenge-password-block');
  const pinBlock = document.getElementById('x-challenge-pin-block');
  const blocked =
    state.status === 'error' ||
    kind === 'unusual' ||
    kind === 'rate_limited' ||
    kind === 'try_again' ||
    kind === 'identity_document';
  const showPassword =
    !blocked && (kind === 'password' || kind === 'password_optional' || state.status === 'awaiting_password');
  const showPin = !blocked && !showPassword && (kind === 'pin' || state.status === 'awaiting_code');
  if (showPassword || showPin || blocked) {
    xUsernameLocked = false;
    xUsernameShown = false;
  }
  const askedUser =
    state.status === 'awaiting_username' ||
    /type it in the popup|confirm your account|asking for your username/i.test(String(state.lastFillError || ''));
  if (askedUser) xUsernameShown = true;
  const showUser =
    !blocked && !showPassword && !showPin && (xUsernameShown || xUsernameLocked || askedUser);
  if (showUser) {
    if (title) title.textContent = X_CHALLENGE_COPY.username.title;
    if (body) body.textContent = X_CHALLENGE_COPY.username.body;
  }
  if (userBlock) userBlock.classList.toggle('hidden', !showUser);
  if (passBlock) passBlock.classList.toggle('hidden', !showPassword);
  if (pinBlock) pinBlock.classList.toggle('hidden', !showPin);
  const userEl = document.getElementById('x-modal-username');
  const userBtn = document.getElementById('x-modal-submit-username');
  if (userEl) userEl.disabled = Boolean(showUser && xUsernameLocked);
  if (userBtn && showUser && xUsernameLocked) {
    userBtn.disabled = true;
    userBtn.classList.add('is-loading');
  } else if (userBtn && showUser && !xUsernameLocked) {
    userBtn.disabled = false;
    userBtn.classList.remove('is-loading');
  }
  if (showUser && !xUsernameLocked) {
    if (userEl && document.activeElement !== userEl) setTimeout(() => userEl.focus(), 200);
  }
  if (showPassword) {
    const passEl = document.getElementById('x-modal-password');
    if (passEl && document.activeElement !== passEl) setTimeout(() => passEl.focus(), 200);
  }
  const err = document.getElementById('x-challenge-fill-error');
  if (err) err.textContent = state.lastFillError || state.error || '';
  const live = document.getElementById('x-challenge-live-link');
  if (live && xActiveRepairToken) {
    live.href = xRepairLiveUrl(xActiveRepairToken);
  }
  const frame = document.getElementById('x-challenge-frame');
  if (frame && xActiveRepairToken) {
    frame.classList.remove('hidden');
    const next = `/api/x/session/login/frame?token=${encodeURIComponent(xActiveRepairToken)}&r=${Date.now()}`;
    if (frame.dataset.src !== next) {
      frame.dataset.src = next;
      frame.src = next;
    }
  }
}

function xRepairLiveUrl(token) {
  const qs = `token=${encodeURIComponent(token)}`;
  const host = String(location.hostname || '');
  if (/trycloudflare\.com$/i.test(host)) {
    return `http://31.70.101.111/x-repair.html?${qs}`;
  }
  return `/x-repair.html?${qs}`;
}

function bindXSessionForm() {
  const form = document.getElementById('x-session-form');
  if (!form) return;
  const statusEl = document.getElementById('x-session-status');
  const btn = document.getElementById('x-signin-btn');
  let pollTimer = null;

  const stopPoll = () => {
    if (pollTimer) clearTimeout(pollTimer);
    pollTimer = null;
  };
  xStopPoll = stopPoll;

  const finishOk = async () => {
    stopPoll();
    closeXChallengeModal();
    xActiveRepairToken = '';
    toast('X session restored');
    try {
      const data = await api('/api/settings');
      settings = data.settings || settings;
    } catch {
      /* ignore */
    }
    renderX();
  };

  const finishErr = (msg) => {
    stopPoll();
    closeXChallengeModal();
    if (statusEl) statusEl.textContent = msg;
    toast(msg, true);
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('is-loading');
    }
  };

  const poll = async (token) => {
    if (xChallengeDismissed || token !== xActiveRepairToken) return;
    if (pollTimer) clearTimeout(pollTimer);
    try {
      const st = await api('/api/x/session/login/status?token=' + encodeURIComponent(token));
      if (xChallengeDismissed || token !== xActiveRepairToken) return;
      const state = st.state || {};
      if (state.authTokenCaptured || state.status === 'success') {
        await finishOk();
        return;
      }
      if (state.status === 'cancelled') {
        stopPoll();
        closeXChallengeModal();
        xActiveRepairToken = '';
        if (btn) {
          btn.disabled = false;
          btn.classList.remove('is-loading');
        }
        if (statusEl) statusEl.textContent = 'Sign in cancelled.';
        return;
      }
      if (state.status === 'error') {
        finishErr(state.error || 'X Sign in failed');
        return;
      }
      if (xChallengeDismissed || token !== xActiveRepairToken) return;
      openXChallengeModal();
      updateXChallengeModal(state);
      if (statusEl) statusEl.textContent = 'Complete the step in the popup…';
    } catch (err) {
      if (xChallengeDismissed) return;
      if (statusEl) statusEl.textContent = err.message;
    }
    if (xChallengeDismissed || token !== xActiveRepairToken) return;
    pollTimer = setTimeout(() => poll(token), 2000);
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('x-username')?.value?.trim() || '';
    if (!username) {
      if (statusEl) statusEl.textContent = 'Enter email or username.';
      return;
    }
    if (btn) {
      btn.disabled = true;
      btn.classList.add('is-loading');
    }
    if (statusEl) statusEl.textContent = 'Starting remote Chromium…';
    try {
      const res = await api('/api/x/session/login', {
        method: 'POST',
        body: JSON.stringify({ username }),
      });
      xActiveRepairToken = res.token || '';
      xUsernameLocked = false;
      xUsernameShown = false;
      xChallengeDismissed = false;
      openXChallengeModal();
      updateXChallengeModal({ challengeKind: 'generic', status: 'running' });
      if (statusEl) statusEl.textContent = 'Complete the step in the popup…';
      poll(xActiveRepairToken);
    } catch (err) {
      finishErr(err.message);
    }
  });
}

function bindConnectAcceptExpireControls() {
  const sw = document.getElementById('connectAcceptExpire');
  const days = document.getElementById('connectAcceptWaitDays');
  const portrait = document.getElementById('portraitProspecting');
  if (!sw) return;

  const syncEnabled = () => {
    const portraitOn = portrait?.checked !== false;
    sw.disabled = !portraitOn;
    if (days) days.disabled = !(portraitOn && sw.checked);
  };

  const saveExpire = async (patch) => {
    if (!settings.linkedin) settings.linkedin = {};
    Object.assign(settings.linkedin, patch);
    const data = await api('/api/settings', {
      method: 'POST',
      body: JSON.stringify({ linkedin: patch }),
    });
    settings = data.settings;
    if (settings.notifications) notifications = settings.notifications;
  };

  sw.onchange = async () => {
    syncEnabled();
    try {
      await saveExpire({ connectAcceptExpire: sw.checked });
      toast(sw.checked ? 'Lead😴 expire on' : 'Lead😴 expire off');
    } catch (e) {
      toast(e.message, true);
      sw.checked = !sw.checked;
      syncEnabled();
    }
  };

  if (days) {
    const commitDays = async () => {
      let n = Math.round(Number(days.value));
      if (!Number.isFinite(n) || n < 1) n = 21;
      n = Math.min(365, n);
      days.value = String(n);
      try {
        await saveExpire({ connectAcceptWaitDays: n });
        toast(`Wait ${n} days for connect accept`);
      } catch (e) {
        toast(e.message, true);
      }
    };
    days.addEventListener('change', commitDays);
    days.addEventListener('blur', commitDays);
  }
  syncEnabled();
}

function bindPortraitProspectingToggle() {
  const sw = document.getElementById('portraitProspecting');
  const input = document.getElementById('connectInvitesPerRun');
  const waitInput = document.getElementById('connectAcceptWaitDays');
  const expireSw = document.getElementById('connectAcceptExpire');
  if (!sw) return;
  sw.onchange = async () => {
    if (input) input.disabled = !sw.checked;
    if (expireSw) expireSw.disabled = !sw.checked;
    if (waitInput) waitInput.disabled = !(sw.checked && expireSw?.checked);
    const on = sw.checked;
    if (!settings.linkedin) settings.linkedin = {};
    settings.linkedin.portraitProspecting = on;
    try {
      const data = await api('/api/settings', {
        method: 'POST',
        body: JSON.stringify({ linkedin: { portraitProspecting: on } }),
      });
      settings = data.settings;
      if (settings.notifications) notifications = settings.notifications;
      render();
    } catch (e) {
      toast(e.message, true);
    }
  };
}

function bindLinkedInSessionForm() {
  const form = document.getElementById('li-session-form');
  if (!form) return;
  const passEl = document.getElementById('li-password');
  const statusEl = document.getElementById('li-session-status');
  const bannerEl = document.getElementById('li-session-challenge-banner');
  const repairLink = document.getElementById('li-repair-link');
  const btn = document.getElementById('li-signin-btn');
  const codeBtn = document.getElementById('li-code-submit-btn');
  const codeEl = document.getElementById('li-email-code');
  const toggle = document.getElementById('li-pass-toggle');
  const challengeEls = { statusEl, bannerEl, repairLink };
  let activeLoginToken = '';

  setLinkedInAuthStage('credentials');

  if (toggle && passEl) {
    toggle.onclick = () => {
      const show = passEl.type === 'password';
      passEl.type = show ? 'text' : 'password';
      toggle.textContent = show ? 'Hide' : 'Show';
    };
  }

  const submitEmailCode = async () => {
    const code = String(codeEl?.value || '').trim();
    if (!code) {
      if (statusEl) statusEl.textContent = 'Enter the verification code from your email/SMS.';
      return;
    }
    if (!activeLoginToken) {
      if (statusEl) statusEl.textContent = 'Sign-in session expired — press Sign in again.';
      return;
    }
    if (codeBtn) {
      codeBtn.disabled = true;
      codeBtn.classList.add('is-loading');
    }
    if (statusEl) statusEl.textContent = 'Submitting code to remote Chromium…';
    try {
      await api('/api/linkedin/repair/input', {
        method: 'POST',
        body: JSON.stringify({ token: activeLoginToken, type: 'submitCode', text: code }),
      });
      if (statusEl) statusEl.textContent = 'Code sent — waiting for LinkedIn to finish…';
      // Keep spinner until pollLinkedInLogin hits Active / error.
      pollLinkedInLogin(activeLoginToken, challengeEls, { keepCodeLoading: true });
    } catch (err) {
      if (statusEl) statusEl.textContent = err.message;
      toast(err.message, true);
      if (codeBtn) {
        codeBtn.disabled = false;
        codeBtn.classList.remove('is-loading');
      }
    }
  };

  if (codeBtn) codeBtn.onclick = () => submitEmailCode();
  if (codeEl) {
    codeEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitEmailCode();
      }
    });
  }

  bindLinkedInCaptchaNativeControls(() => activeLoginToken || linkedInActiveRepairToken);
  ensureLinkedInCaptchaModalOnBody();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const stage = document.getElementById('li-auth-stage')?.dataset?.stage;
    if (stage === 'otp') {
      await submitEmailCode();
      return;
    }
    const username = document.getElementById('li-username')?.value?.trim() || '';
    const password = passEl?.value || '';
    if (!username || !password) {
      if (statusEl) statusEl.textContent = 'Enter email/phone and password.';
      return;
    }
    linkedInChallengeAlerted = false;
    linkedInCaptchaUserChecked = false;
    hideLinkedInChallengeUI(challengeEls);
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
    if (btn) {
      btn.disabled = true;
      btn.classList.add('is-loading');
    }
    if (statusEl) statusEl.textContent = 'Starting remote Chromium…';
    try {
      const res = await api('/api/linkedin/session/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      activeLoginToken = res.token || '';
      linkedInActiveRepairToken = activeLoginToken;
      if (statusEl) statusEl.textContent = 'Signing in on remote Chromium…';
      if (repairLink && res.url) repairLink.href = res.url;
      pollLinkedInLogin(res.token, challengeEls);
    } catch (err) {
      if (statusEl) statusEl.textContent = err.message;
      toast(err.message, true);
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('is-loading');
      }
    }
  });
}

function bindLinkedInCaptchaNativeControls(getToken) {
  const modal = ensureLinkedInCaptchaModalOnBody();
  const robotBtn = document.getElementById('li-captcha-robot-btn');
  const verifyBtn = document.getElementById('li-captcha-verify-btn');
  const grid = document.getElementById('li-captcha-grid');
  const statusEl = document.getElementById('li-session-status');

  if (modal && !modal.dataset.boundClose) {
    modal.dataset.boundClose = '1';
    modal.querySelectorAll('[data-li-captcha-close]').forEach((el) => {
      el.addEventListener('click', () => closeLinkedInCaptchaModal());
    });
  }

  const send = async (event, { loadingBtn } = {}) => {
    const token = typeof getToken === 'function' ? getToken() : linkedInActiveRepairToken;
    if (!token) {
      if (statusEl) statusEl.textContent = 'Sign-in session expired — press Sign in again.';
      return;
    }
    if (loadingBtn) {
      loadingBtn.disabled = true;
      loadingBtn.classList.add('is-loading');
    }
    try {
      await api('/api/linkedin/repair/input', {
        method: 'POST',
        body: JSON.stringify({ token, ...event }),
      });
      if (statusEl) {
        statusEl.textContent =
          event.type === 'clickRecaptcha'
            ? 'Checkbox sent — waiting for LinkedIn…'
            : event.type === 'captchaVerify'
              ? 'Verify sent — waiting for LinkedIn…'
              : 'Tile selected — pick more or Verify…';
      }
    } catch (err) {
      const msg = String(err?.message || err || '');
      const hint = document.getElementById('li-recaptcha-hint');
      if (document.body.classList.contains('li-captcha-modal-open') && hint) {
        hint.textContent = /failed to fetch|networkerror|load failed/i.test(msg)
          ? 'Temporary network blip — keep the popup open and tap again if needed.'
          : msg;
      } else if (statusEl) {
        statusEl.textContent = msg;
      }
      if (!/failed to fetch|networkerror|load failed/i.test(msg)) toast(msg, true);
    } finally {
      if (loadingBtn) {
        loadingBtn.disabled = false;
        loadingBtn.classList.remove('is-loading');
      }
    }
  };

  if (robotBtn) {
    robotBtn.onclick = () => {
      linkedInCaptchaUserChecked = true;
      robotBtn.classList.add('is-checked', 'is-loading');
      robotBtn.setAttribute('aria-pressed', 'true');
      robotBtn.disabled = true;
      const hint = document.getElementById('li-recaptcha-hint');
      if (hint) hint.textContent = 'Sending click to LinkedIn…';
      setCaptchaDeckPhase('waiting');
      void send({ type: 'clickRecaptcha' }, { loadingBtn: null });
    };
  }
  if (verifyBtn) {
    verifyBtn.onclick = () => send({ type: 'captchaVerify' }, { loadingBtn: verifyBtn });
  }
  if (grid && !grid.dataset.bound) {
    grid.dataset.bound = '1';
    grid.addEventListener('click', (e) => {
      const tile = e.target.closest('.li-captcha-tile');
      if (!tile) return;
      const index = Number(tile.dataset.index);
      if (!Number.isFinite(index)) return;
      // Selected (green) tiles already fired once — ignore until Google clears
      // selection (image swap) and the UI drops is-selected.
      if (tile.classList.contains('is-selected')) return;
      // Optimistic highlight — don't wait for the VPS round-trip.
      tile.classList.add('is-selected');
      if (grid) grid.dataset.awaitSelectSync = '1';
      void send({ type: 'clickCaptchaTile', index });
    });
  }
  const modalCodeBtn = document.getElementById('li-modal-submit-code');
  const modalCodeInput = document.getElementById('li-modal-email-code');
  const otpSlots = document.getElementById('li-modal-otp-slots');
  if (otpSlots && !otpSlots.dataset.bound) {
    otpSlots.dataset.bound = '1';
    const cells = [...otpSlots.querySelectorAll('.li-otp-cell')];
    const syncMirror = () => {
      if (!modalCodeInput) return;
      modalCodeInput.value = cells.map((c) => c.value.replace(/\D/g, '').slice(0, 1)).join('');
    };
    const fillFromString = (raw, start = 0) => {
      const digits = String(raw || '').replace(/\D/g, '');
      if (!digits) return;
      let i = start;
      for (const d of digits) {
        if (i >= cells.length) break;
        cells[i].value = d;
        i += 1;
      }
      syncMirror();
      const focusIdx = Math.min(i, cells.length - 1);
      cells[focusIdx]?.focus();
      cells[focusIdx]?.select?.();
    };
    cells.forEach((cell, idx) => {
      cell.addEventListener('input', (e) => {
        const v = String(e.target.value || '').replace(/\D/g, '');
        if (v.length > 1) {
          fillFromString(v, idx);
          return;
        }
        e.target.value = v.slice(0, 1);
        syncMirror();
        if (v && idx < cells.length - 1) cells[idx + 1].focus();
      });
      cell.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !cell.value && idx > 0) {
          cells[idx - 1].focus();
          cells[idx - 1].value = '';
          syncMirror();
          e.preventDefault();
        } else if (e.key === 'ArrowLeft' && idx > 0) {
          cells[idx - 1].focus();
          e.preventDefault();
        } else if (e.key === 'ArrowRight' && idx < cells.length - 1) {
          cells[idx + 1].focus();
          e.preventDefault();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          modalCodeBtn?.click();
        }
      });
      cell.addEventListener('paste', (e) => {
        const text = e.clipboardData?.getData('text') || '';
        if (!/\d/.test(text)) return;
        e.preventDefault();
        fillFromString(text, idx);
      });
      cell.addEventListener('focus', () => cell.select?.());
    });
  }
  if (modalCodeBtn && !modalCodeBtn.dataset.bound) {
    modalCodeBtn.dataset.bound = '1';
    const submitModalCode = () => {
      if (otpSlots && modalCodeInput) {
        const cells = [...otpSlots.querySelectorAll('.li-otp-cell')];
        modalCodeInput.value = cells.map((c) => c.value.replace(/\D/g, '').slice(0, 1)).join('');
      }
      const code = String(modalCodeInput?.value || '').trim();
      if (!code) {
        const hint = document.getElementById('li-modal-pin-hint');
        if (hint) hint.textContent = 'Enter the 6-digit code first.';
        otpSlots?.querySelector('.li-otp-cell')?.focus();
        return;
      }
      void send({ type: 'submitCode', text: code }, { loadingBtn: modalCodeBtn });
    };
    modalCodeBtn.onclick = submitModalCode;
  }
  const emailBtn = document.getElementById('li-modal-submit-email');
  const emailInput = document.getElementById('li-modal-new-email');
  if (emailBtn && !emailBtn.dataset.bound) {
    emailBtn.dataset.bound = '1';
    emailBtn.onclick = () => {
      const email = String(emailInput?.value || '').trim();
      if (!email || !email.includes('@')) {
        const st = document.getElementById('li-modal-email-status');
        if (st) st.textContent = 'Enter the LinkedIn email first.';
        emailInput?.focus();
        return;
      }
      void send({ type: 'fillEmailUpdate', text: email }, { loadingBtn: emailBtn });
    };
  }
}

function pollLinkedInLogin(token, challengeEls = {}, opts = {}) {
  if (linkedInLoginPoll) clearTimeout(linkedInLoginPoll);
  if (token) linkedInActiveRepairToken = token;
  const statusEl = challengeEls.statusEl || document.getElementById('li-session-status');
  const bannerEl = challengeEls.bannerEl || document.getElementById('li-session-challenge-banner');
  const repairLink = challengeEls.repairLink || document.getElementById('li-repair-link');
  const els = { statusEl, bannerEl, repairLink };
  const btn = document.getElementById('li-signin-btn');
  const codeBtn = document.getElementById('li-code-submit-btn');
  let pollN = 0;

  const clearLoading = () => {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove('is-loading');
    }
    if (codeBtn) {
      codeBtn.disabled = false;
      codeBtn.classList.remove('is-loading');
    }
  };

  const tick = async () => {
    if (page !== 'linkedin') {
      linkedInLoginPoll = null;
      stopLinkedInTitleAlert();
      return;
    }
    try {
      pollN++;
      const st = await api('/api/linkedin/session/login/status?token=' + encodeURIComponent(token));
      st.token = token;
      try {
        const data = await api('/api/settings');
        if (data.settings?.session?.ok === true && data.settings?.cookies?.present) {
          linkedInChallengeAlerted = false;
          hideLinkedInChallengeUI(els);
          clearLoading();
          settings = data.settings;
          if (settings.notifications) notifications = settings.notifications;
          updateBell();
          toast('LinkedIn session Active');
          render();
          return;
        }
      } catch {
        /* ignore */
      }
      if (st.status === 'captured' || st.liAtCaptured) {
        linkedInChallengeAlerted = false;
        hideLinkedInChallengeUI(els);
        clearLoading();
        if (statusEl) statusEl.textContent = 'Session restored.';
        toast('LinkedIn session Active');
        const data = await api('/api/settings');
        settings = data.settings;
        if (settings.notifications) notifications = settings.notifications;
        updateBell();
        render();
        return;
      }
      const wrongPassword =
        st.status === 'credential_error' ||
        (st.lastSignInError && /wrong email or password/i.test(st.lastSignInError || '')) ||
        (st.sweptReason === 'clear_credential_error' &&
          st.lastSignInError &&
          /wrong email or password/i.test(st.lastSignInError || ''));
      if (wrongPassword) {
        linkedInChallengeAlerted = false;
        hideLinkedInChallengeUI(els);
        stopLinkedInTitleAlert();
        dismissLinkedInChallengeToast();
        const msg = st.lastSignInError || st.error || 'Wrong email or password — try again.';
        if (statusEl) statusEl.textContent = msg;
        toast(msg, true, 8000);
        clearLoading();
        linkedInLoginPoll = null;
        return;
      }
      if (st.status === 'error' || st.status === 'timeout') {
        linkedInChallengeAlerted = false;
        hideLinkedInChallengeUI(els);
        if (statusEl) statusEl.textContent = st.error || st.status;
        toast(st.error || 'Login timed out', true, 6000);
        clearLoading();
        return;
      }
      if (st.stale && !st.workerAlive) {
        linkedInChallengeAlerted = false;
        hideLinkedInChallengeUI(els);
        if (statusEl) statusEl.textContent = 'Login worker stopped — click Sign in again.';
        toast('Login worker stopped — press Sign in again', true, 8000);
        clearLoading();
        linkedInLoginPoll = null;
        try {
          const data = await api('/api/settings');
          settings = data.settings;
          render();
        } catch {
          render();
        }
        return;
      }
      // Only live challenge UI — never open Approve from stale challengeSince while signing/form.
      const liveChallenge =
        st.status === 'running' &&
        !st.liAtCaptured &&
        st.uiMode === 'challenge' &&
        !!st.challengeKind;
      if (liveChallenge) {
        const kind = st.challengeKind || 'generic';
        const copy =
          LI_CHALLENGE_COPY[linkedInChallengeCopyKey(st)] ||
          LI_CHALLENGE_COPY[kind] ||
          LI_CHALLENGE_COPY.generic;
        showLinkedInChallengeUI(st, els);
        if (kind === 'app_approval') {
          startLinkedInTitleAlert();
        } else {
          stopLinkedInTitleAlert();
        }
        if (!linkedInChallengeAlerted) {
          linkedInChallengeAlerted = true;
          if (kind === 'captcha' || kind === 'email_update' || kind === 'pin') {
            dismissLinkedInChallengeToast();
          } else if (copy.toast) {
            toastWarn(copy.toast, 0);
          }
          browserNotify(copy.notifyTitle, copy.notifyBody);
        } else if (kind === 'captcha' || kind === 'email_update' || kind === 'pin') {
          dismissLinkedInChallengeToast();
        }
      } else if (statusEl) {
        if (st.lastSignInError && st.status === 'running') {
          statusEl.textContent = st.lastSignInError;
          if (bannerEl && repairLink) {
            bannerEl.classList.remove('hidden');
            const t = bannerEl.querySelector('.li-challenge-title');
            const b = bannerEl.querySelector('.li-challenge-body');
            if (t) t.textContent = 'Login did not finish';
            if (b) {
              b.textContent =
                st.lastSignInError +
                ' Open the repair page to see the live screenshot. If LinkedIn shows a password error, fix credentials and try again.';
            }
            repairLink.href = `/repair.html?token=${encodeURIComponent(token)}`;
          }
        } else {
          statusEl.textContent = st.status === 'running' ? 'Signing in on server…' : 'Status: ' + (st.status || '…');
        }
      }
    } catch (e) {
      const msg = String(e?.message || e || '');
      // Don't paint transient fetch blips onto the page behind the captcha modal.
      if (/failed to fetch|networkerror|load failed/i.test(msg)) {
        if (!document.body.classList.contains('li-captcha-modal-open') && statusEl) {
          /* keep last status */
        }
      } else if (statusEl) {
        statusEl.textContent = msg;
      }
    }
    linkedInLoginPoll = setTimeout(tick, 1200);
  };
  tick();
}

function bindConnectInvitesWarn() {
  const input = document.getElementById('connectInvitesPerRun');
  const warn = document.getElementById('connectInvitesWarn');
  if (!input || !warn) return;
  const refresh = () => {
    const n = Number(input.value);
    warn.classList.toggle('field-warn--high', Number.isFinite(n) && n > 15);
  };
  input.addEventListener('input', refresh);
  refresh();
}

/** Dashboard ↔ LinkedIn "Connection invites per Stage A" in sync. */
function bindConnectInvitesAutosave() {
  const inputs = [
    document.getElementById('dashConnectInvites'),
    document.getElementById('connectInvitesPerRun'),
  ].filter(Boolean);
  if (!inputs.length) return;

  const updateWarn = (raw) => {
    const n = Number(raw);
    const warn = document.getElementById('connectInvitesWarn');
    if (warn) warn.classList.toggle('field-warn--high', Number.isFinite(n) && n > 15);
  };

  const syncPeers = (source, raw) => {
    inputs.forEach((el) => {
      if (el === source || document.activeElement === el) return;
      if (el.value !== raw) el.value = raw;
    });
  };

  const normalize = (raw) => {
    const trimmed = String(raw ?? '').trim();
    if (trimmed === '') return null;
    const n = Number(trimmed);
    if (!Number.isFinite(n)) return null;
    // 0 allowed: Stage A runs without sending new connection invites
    return Math.max(0, Math.min(100, Math.round(n)));
  };

  const applySaved = (n) => {
    if (!settings.linkedin) settings.linkedin = {};
    settings.linkedin.connectMaxPerRun = n;
    inputs.forEach((el) => {
      if (document.activeElement === el) return;
      const s = String(n);
      if (el.value !== s) el.value = s;
    });
    updateWarn(n);
  };

  const commit = async (input) => {
    let n = normalize(input.value);
    if (n == null) {
      const prev = Number(settings.linkedin?.connectMaxPerRun);
      n = Number.isFinite(prev) ? prev : 15;
    }
    input.value = String(n);
    syncPeers(input, input.value);
    applySaved(n);
    try {
      const data = await api('/api/settings', {
        method: 'POST',
        body: JSON.stringify({ linkedin: { connectMaxPerRun: n } }),
      });
      settings = data.settings;
      if (settings.notifications) notifications = settings.notifications;
      const next = Number(settings.linkedin?.connectMaxPerRun);
      if (Number.isFinite(next)) applySaved(next);
    } catch (e) {
      toast(e.message, true);
    }
  };

  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      syncPeers(input, input.value);
      updateWarn(input.value);
    });
    input.addEventListener('change', () => { void commit(input); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') input.blur();
    });
  });

  updateWarn(settings.linkedin?.connectMaxPerRun ?? inputs[0].value);
}

/** Dashboard X tile ↔ X page "New X leads per Stage A". 0 disables search. */
function bindXLeadsAutosave() {
  const inputs = [
    document.getElementById('dashXLeadsPerRun'),
    document.getElementById('xLeadsPerRun'),
  ].filter(Boolean);
  if (!inputs.length) return;

  const syncPeers = (source, raw) => {
    inputs.forEach((el) => {
      if (el === source || document.activeElement === el) return;
      if (el.value !== raw) el.value = raw;
    });
  };

  const normalize = (raw) => {
    const trimmed = String(raw ?? '').trim();
    if (trimmed === '') return null;
    const n = Number(trimmed);
    if (!Number.isFinite(n)) return null;
    return Math.max(0, Math.min(20, Math.round(n)));
  };

  const applySaved = (n) => {
    if (!settings.x) settings.x = {};
    settings.x.leadsPerRun = n;
    inputs.forEach((el) => {
      if (document.activeElement === el) return;
      const s = String(n);
      if (el.value !== s) el.value = s;
    });
  };

  const commit = async (input) => {
    let n = normalize(input.value);
    if (n == null) {
      const prev = Number(settings.x?.leadsPerRun);
      n = Number.isFinite(prev) ? prev : 5;
    }
    input.value = String(n);
    syncPeers(input, input.value);
    applySaved(n);
    try {
      const data = await api('/api/settings', {
        method: 'POST',
        body: JSON.stringify({ x: { leadsPerRun: n } }),
      });
      settings = data.settings;
      if (settings.notifications) notifications = settings.notifications;
      const next = Number(settings.x?.leadsPerRun);
      if (Number.isFinite(next)) applySaved(next);
    } catch (e) {
      toast(e.message, true);
    }
  };

  inputs.forEach((input) => {
    input.addEventListener('input', () => syncPeers(input, input.value));
    input.addEventListener('change', () => { void commit(input); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') input.blur();
    });
  });
}

/** Dashboard IG tile ↔ Instagram page leads-per-run. */
function bindIgLeadsAutosave() {
  const inputs = [
    document.getElementById('dashIgLeadsPerRun'),
    document.getElementById('igLeadsPerRun'),
  ].filter(Boolean);
  if (!inputs.length) return;

  const syncPeers = (source, raw) => {
    inputs.forEach((el) => {
      if (el === source || document.activeElement === el) return;
      if (el.value !== raw) el.value = raw;
    });
  };

  const normalize = (raw) => {
    const trimmed = String(raw ?? '').trim();
    if (trimmed === '') return null;
    const n = Number(trimmed);
    if (!Number.isFinite(n)) return null;
    return Math.max(0, Math.min(20, Math.round(n)));
  };

  const applySaved = (n) => {
    if (!settings.instagram) settings.instagram = {};
    settings.instagram.leadsPerRun = n;
    inputs.forEach((el) => {
      if (document.activeElement === el) return;
      const s = String(n);
      if (el.value !== s) el.value = s;
    });
  };

  const commit = async (input) => {
    let n = normalize(input.value);
    if (n == null) {
      const prev = Number(settings.instagram?.leadsPerRun);
      n = Number.isFinite(prev) ? prev : 3;
    }
    input.value = String(n);
    syncPeers(input, input.value);
    applySaved(n);
    try {
      const data = await api('/api/settings', {
        method: 'POST',
        body: JSON.stringify({ instagram: { leadsPerRun: n } }),
      });
      settings = data.settings;
      if (settings.notifications) notifications = settings.notifications;
      const next = Number(settings.instagram?.leadsPerRun);
      if (Number.isFinite(next)) applySaved(next);
    } catch (e) {
      toast(e.message, true);
    }
  };

  inputs.forEach((input) => {
    input.addEventListener('input', () => syncPeers(input, input.value));
    input.addEventListener('change', () => { void commit(input); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') input.blur();
    });
  });
}

function bindSyncCapWarn() {
  const input = document.getElementById('syncMaxNew');
  const warn = document.getElementById('syncMaxWarn');
  if (!input || !warn) return;
  const refresh = () => {
    const n = Number(input.value);
    warn.classList.toggle('field-warn--high', Number.isFinite(n) && n > 15);
  };
  input.addEventListener('input', refresh);
  refresh();
}

/** Keep Dashboard ↔ LinkedIn "New leads per cycle" in sync. */
function bindSyncMaxNewAutosave() {
  const inputs = [
    document.getElementById('dashSyncMaxNew'),
    document.getElementById('syncMaxNew'),
  ].filter(Boolean);
  if (!inputs.length) return;

  const maxScroll = Number(settings?.linkedin?.syncMaxScrolls || 80);

  const updateWarn = (raw) => {
    const n = Number(raw);
    const warn = document.getElementById('syncMaxWarn');
    if (warn) warn.classList.toggle('field-warn--high', Number.isFinite(n) && n > 15);
  };

  const syncPeers = (source, raw) => {
    inputs.forEach((el) => {
      if (el === source || document.activeElement === el) return;
      if (el.value !== raw) el.value = raw;
    });
  };

  const normalize = (raw) => {
    const trimmed = String(raw ?? '').trim();
    if (!trimmed) return null;
    const n = Number(trimmed);
    if (!Number.isFinite(n)) return null;
    return Math.max(1, Math.min(maxScroll, Math.round(n)));
  };

  const applySaved = (n) => {
    if (!settings.linkedin) settings.linkedin = {};
    settings.linkedin.syncMaxNew = n;
    inputs.forEach((el) => {
      if (document.activeElement === el) return;
      const s = String(n);
      if (el.value !== s) el.value = s;
    });
    updateWarn(n);
  };

  const commit = async (input) => {
    let n = normalize(input.value);
    if (n == null) {
      n = Number(settings.linkedin?.syncMaxNew) || 3;
    }
    input.value = String(n);
    syncPeers(input, input.value);
    applySaved(n);
    try {
      const data = await api('/api/settings', {
        method: 'POST',
        body: JSON.stringify({ linkedin: { syncMaxNew: n } }),
      });
      settings = data.settings;
      if (settings.notifications) notifications = settings.notifications;
      const next = Number(settings.linkedin?.syncMaxNew);
      if (Number.isFinite(next)) applySaved(next);
    } catch (e) {
      toast(e.message, true);
    }
  };

  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      syncPeers(input, input.value);
      updateWarn(input.value);
    });
    input.addEventListener('change', () => { void commit(input); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') input.blur();
    });
  });

  updateWarn(settings.linkedin?.syncMaxNew ?? inputs[0].value);
}

function renderFaq() {
  setPageHeader('FAQ', 'Answers and how H.A.L.O. works');
  titleEl.title = 'FAQ';

  const tiles = [
    {
      id: 'setup',
      cat: 'Getting started',
      q: 'First-time setup',
      short: 'LinkedIn + LLM keys — that\'s enough',
      keywords: 'setup onboarding first time start guide linkedin keys llm',
      openSetup: true,
      body: '',
    },
    {
      id: 'statuses',
      cat: 'CRM',
      q: 'CRM statuses',
      short: 'Lead → Conversation → Active / Lost',
      keywords: 'crm status pipeline lead conversation active lost',
      body: `<ul>
        <li><strong>Lead😴</strong> — invite sent / waiting, or accepted and in enrich+ice (before first DM).</li>
        <li><strong>Conversation 💬</strong> — ice DM already sent; Stage B watches the thread.</li>
        <li><strong>Active ✅</strong> — sales outcome met (e.g. call booked).</li>
        <li><strong>Lost❌</strong> — dead / declined / silence path.</li>
      </ul>`,
    },
    {
      id: 'session',
      cat: 'LinkedIn',
      q: 'Session died?',
      short: 'Re-sign in; do not browse in parallel',
      keywords: 'session linkedin login cookie died inactive sign in',
      body: `<p>Open <strong>LinkedIn</strong> in the dashboard and sign in again (email/password + app approval if asked).</p>
        <p><strong>Do not</strong> open that LinkedIn account in your personal browser while Stage A/B runs — parallel use is the #1 way to kill <code>li_at</code>.</p>`,
    },
    {
      id: 'session-activate-tips',
      cat: 'LinkedIn',
      q: 'Sign-in asks for code / captcha wrongly?',
      short: 'Log into the LinkedIn app first',
      keywords:
        'session activate tips troubleshooting sign-in request app approval captcha email sms code suspicious activity logout',
      body: `<p>When H.A.L.O. Sign in looks messy (email/SMS field or captcha while the live screenshot still shows an app <strong>Sign-in request</strong>), LinkedIn is usually treating the VPS login as risky. Prep the phone app first:</p>
        <ol>
          <li>If you were logged out in the browser <em>and</em> the LinkedIn mobile app, <strong>sign into the app on your phone first</strong> (not via H.A.L.O.).</li>
          <li>If LinkedIn shows a <strong>suspicious activity</strong> banner in the app, dismiss/confirm it there.</li>
          <li>Then press <strong>Sign in</strong> once in H.A.L.O. Prefer approving the <strong>Sign-in request</strong> in the app when it appears.</li>
          <li>Trust the <strong>live screenshot</strong> over a mismatched banner. Approve in the app and wait; do not solve a captcha or paste a code unless the live shot actually shows that step.</li>
        </ol>
        <p><strong>Stay logged into the LinkedIn app for the same account</strong> while you activate the session in H.A.L.O. Logging out of that account on the phone (e.g. to test another cabinet) often makes dashboard Sign-in hit authenticator → ID verification, and LinkedIn may temporarily lock the account for “suspicious activity.” After the app session is healthy again, Sign in in H.A.L.O. usually jumps straight to an app <strong>Sign-in request</strong> (sometimes two notifications) and restores without captcha.</p>
        <p><strong>What to expect after the image captcha</strong></p>
        <ul>
          <li>Most accounts get a <strong>confirmation code</strong> (email/SMS / authenticator) next.</li>
          <li>Accounts that are already <strong>identity-verified in LinkedIn</strong> and signed into the mobile app more often continue with an app <strong>Sign-in request</strong>.</li>
          <li>Accounts that are <em>not</em> verified yet (or logged out of the app) often continue with <strong>new LinkedIn email</strong> → <strong>Select an identification document</strong>. H.A.L.O. cannot finish that ID step on the VPS.</li>
        </ul>
        <p>If you hit the ID-document screen: cancel Sign in here, log into the LinkedIn app for that account (wait out any temporary lock), complete identity verification if asked, then retry Sign in — or sync the session with HALO Session Sync after a verified personal login.</p>
        <p>Still stuck: cancel Sign in, close personal LinkedIn tabs for that account, wait a minute, then retry once.</p>`,
    },
    {
      id: 'id-document',
      cat: 'LinkedIn',
      q: 'LinkedIn asks for an ID document?',
      short: 'Unverified accounts; finish ID in LinkedIn app',
      keywords:
        'identity document passport driver license verification country select identification document id verify email captcha editthiscookie cookies',
      body: `<p>After image captcha + code, LinkedIn may show <strong>new email</strong> and then <strong>Select an identification document</strong> (choose country → upload passport / driver’s license). That path is typical for accounts that are <strong>not yet identity-verified</strong> in LinkedIn itself. Verified accounts more often get an app <strong>Sign-in request</strong> instead.</p>
        <ul>
          <li>H.A.L.O. <strong>cannot</strong> upload government IDs from the dashboard / VPS.</li>
          <li><strong>Preferred:</strong> cancel Sign in, complete LinkedIn’s identity verification once in the official LinkedIn app (or personal browser on a normal network), then Sign in again in H.A.L.O.</li>
          <li><strong>Alternative:</strong> sign in successfully in your personal browser after verification, then sync that session with <strong>HALO Session Sync</strong>. Close the personal LinkedIn tab right after syncing.</li>
        </ul>`,
    },
    {
      id: 'cookies',
      cat: 'LinkedIn',
      q: 'li_at keeps dying',
      short: 'Parallel use and long scrolls',
      keywords: 'li_at cookie session kill parallel my network scroll',
      body: `<ul>
        <li>Do not use the same LinkedIn account personally while the VPS agent is running.</li>
        <li>Do not keep Playwright open during Apify enrich (the agent already closes the browser).</li>
        <li>Do not open public <code>/in/</code> profiles or mwlite for DM — desktop messaging only.</li>
        <li>After syncing the session, close the LinkedIn tab immediately.</li>
      </ul>`,
    },
    {
      id: 'acceptance',
      cat: 'Stage A',
      q: 'How accepts are detected',
      short: 'Profile link first, then My Network',
      keywords: 'acceptance accept connect lead sleep my connections profile link manual lead',
      body: `<p>Each Stage A opens each <strong>Lead😴</strong> CRM <strong>Link</strong> and reads Connect / Pending / Message on the profile card. Accepted → stay <strong>Lead😴</strong> and run enrich + ice, then move to <strong>Conversation 💬</strong>.</p>
        <p>If some remain unchecked, My Connections (Recently added) is a fallback (scroll capped). Manual <strong>+ Lead</strong> with only a Link works the same: already connected → enrich/ice next run; Connect still available → invite sent (uses invite budget).</p>`,
    },
    {
      id: 'stage-a',
      cat: 'Stage A',
      q: 'Stage A not sending?',
      short: 'Session, toggle, enrich, limits',
      keywords: 'stage a ice dm send enrich invite limit',
      body: `<ul>
        <li>LinkedIn session must be green.</li>
        <li>Stage A toggle on; LinkedIn channel on; outreach not paused.</li>
        <li>Lead must be messageable <strong>Lead😴</strong> (accepted) with a real ice-breaker.</li>
        <li>Connection-invite caps and LinkedIn daily limits still apply.</li>
      </ul>`,
    },
    {
      id: 'stage-b',
      cat: 'Stage B',
      q: 'Stage B / inbox',
      short: 'Unread replies; ads skipped',
      keywords: 'stage b inbox reply silence unread',
      body: `<p>Stage B checks existing chats on your interval. Real lead replies get LLM answers; sponsored threads are skipped.</p>
        <p>If idle: confirm Stage B is on, session is alive, and there are Conversation 💬 leads with threads.</p>`,
    },
    {
      id: 'save-restart',
      cat: 'Dashboard',
      q: 'Save vs restart',
      short: 'Save = next run · Restart = now',
      keywords: 'save restart apply settings cycle',
      body: `<p><strong>Save</strong> writes settings for the next scheduled run.</p>
        <p><strong>Save and restart</strong> restarts the agent so stages can run immediately.</p>`,
    },
    {
      id: 'llm-keys',
      cat: 'Integrations',
      q: 'Which API keys do I need?',
      short: 'Three LLM roles — Apify included',
      keywords: 'llm gemini cohere api key researcher copywriter inspector integrations',
      body: `<p>Settings → Integrations → <strong>LLM</strong>: Researcher, Copywriter, and Inspector each need an API key (they can share the same key).</p>
        <p><strong>Apify</strong> profile enrich and shared CRM hosting are provided by HALO — you do not paste Apify or Supabase credentials.</p>
        <p>Optional: Telegram Chat ID for phone alerts.</p>`,
    },
    {
      id: 'telegram',
      cat: 'Integrations',
      q: 'Telegram alerts',
      short: 'Start bot → paste Chat ID',
      keywords: 'telegram bot chat id notify waffi',
      body: `<p>Open <a href="https://t.me/notioncalen_bot" target="_blank" rel="noopener">@notioncalen_bot</a>, tap <strong>Start</strong>, paste Chat ID under Settings → Integrations → Telegram, then Save.</p>`,
    },
    {
      id: 'book-a-call',
      cat: 'Sales Brain',
      q: 'Book a call outcome',
      short: 'Slots → Active; calendar invite link',
      keywords: 'book a call calendar meet google availability slot active outcome',
      body: `<p>Outcome <strong>Book a call</strong> opens availability (pencil on the card). Paint half-hour blocks you’re free — empty day = free 24h, full day = busy.</p>
        <p>When a lead wants a call, the brain proposes only precomputed slots in the <strong>lead’s timezone</strong>. Soft “yes to a call” stays Conversation 💬. After they accept a concrete slot → <strong>Active ✅</strong>.</p>
        <p>Optional <strong>Google Meet room URL</strong> lives in the availability popup. After accept, the lead gets a calendar invite link.</p>`,
    },
    {
      id: 'support',
      cat: 'Help',
      q: 'Support chat',
      short: 'Headphones button → WAFFi replies here',
      keywords: 'support chat help headphones fab message',
      body: `<p>Use the headphones button (bottom-right) to message WAFFi support. Replies appear in the same thread — green bubbles are yours; support replies sit on the other side.</p>`,
    },
    {
      id: 'apify',
      cat: 'Stage A',
      q: 'Apify / enrich',
      short: 'Included with HALO — no setup',
      keywords: 'apify enrich quota token scrape profile',
      body: `<p>Stage A enrich uses a shared Apify pool for profile context, location, email (if available), and ice-breaker inputs. You do not configure Apify tokens.</p>
        <p>If enrich fails with quota errors, contact WAFFi via Support chat.</p>`,
    },
    {
      id: 'brain',
      cat: 'Sales Brain',
      q: 'Brain vs prompts',
      short: 'Portrait steers · prompts write',
      keywords: 'brain sales portrait outcome prompts learning',
      body: `<p><strong>Sales</strong> (portrait, filters, outcome) steers targeting and Active/Lost.</p>
        <p>For <strong>Book a call</strong>, see “Book a call outcome”.</p>
        <p>Prompt files shape wording. Learning notes improve future copy from CRM outcomes.</p>`,
    },
  ];

  const tileHtml = (t) => `<button type="button" class="faq-tile" role="listitem" data-faq-id="${escapeAttr(t.id)}" data-faq-keys="${escapeAttr(`${t.cat} ${t.q} ${t.short} ${t.keywords || ''}`)}" aria-haspopup="${t.openSetup ? 'false' : 'dialog'}">
            <span class="faq-tile-cat">${escapeHtml(t.cat)}</span>
            <span class="faq-tile-q">${escapeHtml(t.q)}</span>
            <span class="faq-tile-short muted">${escapeHtml(t.short)}</span>
          </button>`;

  view.innerHTML = `
    <div class="faq-page">
      <div class="faq-search-wrap">
        <form class="faq-search-form" autocomplete="off" onsubmit="return false;">
          <input type="text" class="faq-autofill-trap" name="username" tabindex="-1" aria-hidden="true" autocomplete="username" value="" />
          <input type="text" id="faq-search" class="faq-search" name="halo-faq-filter-q" role="searchbox" placeholder="Search topics…" value="" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" readonly aria-label="Search FAQ" />
        </form>
      </div>
      <div class="faq-grid" role="list" id="faq-grid">
        ${tiles.map(tileHtml).join('')}
      </div>
      <p class="faq-empty muted hidden" id="faq-empty">No topics match that search.</p>
      <div id="faq-modal" class="faq-modal hidden" aria-hidden="true">
        <div class="faq-modal-backdrop" data-faq-close></div>
        <div class="faq-modal-panel" role="dialog" aria-modal="true" aria-labelledby="faq-modal-title">
          <header class="faq-modal-head">
            <div>
              <p class="faq-modal-cat muted" id="faq-modal-cat"></p>
              <h3 id="faq-modal-title"></h3>
            </div>
            <button type="button" class="ob-close" data-faq-close aria-label="Close">×</button>
          </header>
          <div class="faq-modal-body" id="faq-modal-body"></div>
        </div>
      </div>
    </div>`;

  const byId = Object.fromEntries(tiles.map((t) => [t.id, t]));
  const modal = document.getElementById('faq-modal');
  const openFaq = (id) => {
    const t = byId[id];
    if (!t) return;
    if (t.openSetup) {
      const guide = window.HaloOnboarding;
      if (guide && typeof guide.reopen === 'function') guide.reopen();
      else if (guide && typeof guide.open === 'function') guide.open();
      else if (typeof window.haloOpenSetupGuide === 'function') window.haloOpenSetupGuide();
      else toast('Setup guide is unavailable — refresh the page.', true, 3500);
      return;
    }
    if (!modal) return;
    document.getElementById('faq-modal-cat').textContent = t.cat;
    document.getElementById('faq-modal-title').textContent = t.q;
    document.getElementById('faq-modal-body').innerHTML = t.body;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  };
  const closeFaq = () => {
    modal?.classList.add('hidden');
    modal?.setAttribute('aria-hidden', 'true');
  };
  view.querySelectorAll('[data-faq-id]').forEach((btn) => {
    btn.addEventListener('click', () => openFaq(btn.dataset.faqId));
  });
  view.querySelectorAll('[data-faq-close]').forEach((el) => {
    el.addEventListener('click', closeFaq);
  });

  const search = document.getElementById('faq-search');
  const empty = document.getElementById('faq-empty');
  const filterTiles = () => {
    const q = String(search?.value || '')
      .trim()
      .toLowerCase();
    let visible = 0;
    view.querySelectorAll('.faq-tile').forEach((btn) => {
      const hay = String(btn.dataset.faqKeys || '').toLowerCase();
      const show = !q || q.split(/\s+/).every((w) => hay.includes(w));
      btn.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    empty?.classList.toggle('hidden', visible > 0);
  };
  if (search) {
    const unlock = () => search.removeAttribute('readonly');
    search.addEventListener('focus', unlock);
    search.addEventListener('pointerdown', unlock);
    const scrub = () => {
      if (search.value) {
        search.value = '';
        filterTiles();
      }
    };
    scrub();
    setTimeout(scrub, 50);
    setTimeout(scrub, 250);
    setTimeout(scrub, 800);
  }
  search?.addEventListener('input', filterTiles);

  const onEsc = (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeFaq();
  };
  document.addEventListener('keydown', onEsc);
  view._faqCleanup = () => document.removeEventListener('keydown', onEsc);
}

function formatSupportTime(iso) {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function resizeSupportInput(el = supportInput) {
  if (!el) return;
  el.style.height = 'auto';
  const next = Math.min(132, Math.max(38, el.scrollHeight));
  el.style.height = `${next}px`;
}

const supportPanel = document.getElementById('support-panel');
const supportBackdrop = document.getElementById('support-backdrop');
const supportMessagesEl = document.getElementById('support-messages');
const supportForm = document.getElementById('support-form');
const supportInput = document.getElementById('support-input');
const supportFab = document.getElementById('btn-support-fab');
const supportFabDot = document.getElementById('support-fab-dot');

let supportOpen = false;
let supportWorkspaceId = '';
/** @type {EventSource | null} */
let supportEs = null;
let supportPollTimer = null;
let supportBadgeTimer = null;
const supportSeenIds = new Set();

function setSupportFabUnread(on) {
  supportFabDot?.classList.toggle('hidden', !on);
  if (haloMe) haloMe.userUnreadSupport = !!on;
}

async function refreshSupportFabBadge() {
  try {
    const data = await api('/api/support/status');
    setSupportFabUnread(data.unreadFromSupport === true);
  } catch {
    /* ignore when signed out */
  }
}

function stopSupportLive() {
  if (supportEs) {
    try {
      supportEs.close();
    } catch {
      /* ignore */
    }
    supportEs = null;
  }
  if (supportPollTimer) {
    clearInterval(supportPollTimer);
    supportPollTimer = null;
  }
}

/** Poll while chat is open if EventSource fails — no Supabase Realtime required. */
function startSupportPollFallback() {
  if (supportPollTimer || !supportOpen) return;
  supportPollTimer = setInterval(async () => {
    if (!supportOpen) return;
    try {
      const q = supportWorkspaceId ? `?workspaceId=${encodeURIComponent(supportWorkspaceId)}` : '';
      const data = await api(`/api/support/messages${q}`);
      renderSupportMessages(data.messages || []);
    } catch {
      /* ignore */
    }
  }, 20000);
}

function pulseSupportFab() {
  if (!supportFab) return;
  supportFab.classList.remove('is-pressing');
  // reflow so re-click restarts animation
  void supportFab.offsetWidth;
  supportFab.classList.add('is-pressing');
  window.setTimeout(() => supportFab.classList.remove('is-pressing'), 700);
}

function supportAttachmentUrl(m, workspaceId = '') {
  if (!m?.attachment?.url && !m?.id) return '';
  const base = m.attachment?.url || `/api/support/attachment/${m.id}`;
  const ws = String(workspaceId || supportWorkspaceId || adminSelectedWs || '').trim();
  if (!ws) return base;
  return `${base}${base.includes('?') ? '&' : '?'}workspaceId=${encodeURIComponent(ws)}`;
}

function supportMessageBodyHtml(m, workspaceId = '') {
  const text = m.body ? `<div>${escapeHtml(m.body)}</div>` : '';
  const media = m.attachment
    ? `<a href="${escapeAttr(supportAttachmentUrl(m, workspaceId))}" target="_blank" rel="noopener noreferrer">
        <img class="support-bubble-media" src="${escapeAttr(supportAttachmentUrl(m, workspaceId))}" alt="${escapeAttr(m.attachment.name || 'image')}" loading="lazy" />
      </a>`
    : '';
  return `${media}${text}`;
}

const SUPPORT_MAX_IMAGE_BYTES = 2 * 1024 * 1024;
/** @type {{ mime: string, name: string, base64: string, previewUrl: string } | null} */
let supportPendingImage = null;
/** @type {{ mime: string, name: string, base64: string, previewUrl: string } | null} */
let adminPendingImage = null;

function clearSupportPendingImage() {
  if (supportPendingImage?.previewUrl) URL.revokeObjectURL(supportPendingImage.previewUrl);
  supportPendingImage = null;
  const box = document.getElementById('support-attach-preview');
  if (box) {
    box.classList.add('hidden');
    box.innerHTML = '';
  }
  const input = document.getElementById('support-attach-input');
  if (input) input.value = '';
}

function clearAdminPendingImage() {
  if (adminPendingImage?.previewUrl) URL.revokeObjectURL(adminPendingImage.previewUrl);
  adminPendingImage = null;
  const box = document.getElementById('admin-attach-preview');
  if (box) {
    box.classList.add('hidden');
    box.innerHTML = '';
  }
  const input = document.getElementById('admin-attach-input');
  if (input) input.value = '';
}

function renderAttachPreview(hostId, pending, onClear) {
  const box = document.getElementById(hostId);
  if (!box) return;
  if (!pending) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }
  box.classList.remove('hidden');
  box.innerHTML = `
    <img src="${escapeAttr(pending.previewUrl)}" alt="" />
    <span>${escapeHtml(pending.name)} · ${Math.round((pending.base64.length * 0.75) / 1024)} KB</span>
    <button type="button" class="support-attach-clear" title="Remove attachment" aria-label="Remove attachment">×</button>`;
  box.querySelector('.support-attach-clear')?.addEventListener('click', onClear);
}

async function readImageFileAsAttachment(file) {
  if (!file) return null;
  if (!String(file.type || '').startsWith('image/')) {
    throw new Error('Only image files are allowed');
  }
  if (file.size > SUPPORT_MAX_IMAGE_BYTES) {
    throw new Error(`Image too large (max ${Math.round(SUPPORT_MAX_IMAGE_BYTES / (1024 * 1024))} MB)`);
  }
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return {
    mime: file.type || 'image/jpeg',
    name: file.name || 'image',
    base64: btoa(binary),
    previewUrl: URL.createObjectURL(file),
  };
}

function renderSupportMessages(messages) {
  if (!supportMessagesEl) return;
  const list = Array.isArray(messages) ? messages : [];
  supportSeenIds.clear();
  list.forEach((m) => m?.id && supportSeenIds.add(m.id));
  if (!list.length) {
    supportMessagesEl.innerHTML =
      '<p class="support-empty">No messages yet. Ask anything about H.A.L.O. — we reply here.</p>';
    return;
  }
  supportMessagesEl.innerHTML = list
    .map((m) => {
      const who = m.author === 'support' ? 'Support' : 'You';
      const cls = m.author === 'support' ? 'support' : 'user';
      return `<div class="support-bubble ${cls}" data-id="${escapeAttr(m.id || '')}">
        ${supportMessageBodyHtml(m, supportWorkspaceId)}
        <span class="s-meta">${escapeHtml(who)} · ${escapeHtml(formatSupportTime(m.createdAt))}</span>
      </div>`;
    })
    .join('');
  supportMessagesEl.scrollTop = supportMessagesEl.scrollHeight;
}

function appendSupportMessage(m) {
  if (!m?.id || supportSeenIds.has(m.id) || !supportMessagesEl) return;
  supportSeenIds.add(m.id);
  const empty = supportMessagesEl.querySelector('.support-empty');
  if (empty) empty.remove();
  const who = m.author === 'support' ? 'Support' : 'You';
  const cls = m.author === 'support' ? 'support' : 'user';
  supportMessagesEl.insertAdjacentHTML(
    'beforeend',
    `<div class="support-bubble ${cls}" data-id="${escapeAttr(m.id)}">
      ${supportMessageBodyHtml(m, supportWorkspaceId)}
      <span class="s-meta">${escapeHtml(who)} · ${escapeHtml(formatSupportTime(m.createdAt))}</span>
    </div>`
  );
  supportMessagesEl.scrollTop = supportMessagesEl.scrollHeight;
  if (m.author === 'support' && supportOpen) {
    api('/api/support/mark-read', { method: 'POST', body: '{}' }).catch(() => {});
    setSupportFabUnread(false);
  } else if (m.author === 'support' && !supportOpen) {
    setSupportFabUnread(true);
  }
}

function startSupportLive(workspaceId) {
  stopSupportLive();
  const q = workspaceId ? `?workspaceId=${encodeURIComponent(workspaceId)}` : '';
  try {
    supportEs = new EventSource(`/api/support/stream${q}`);
    supportEs.onmessage = (ev) => {
      try {
        const data = JSON.parse(ev.data);
        if (data.type === 'snapshot') renderSupportMessages(data.messages || []);
        else if (data.type === 'message' && data.message) appendSupportMessage(data.message);
      } catch {
        /* ignore */
      }
    };
    supportEs.onerror = () => {
      if (supportEs) {
        try {
          supportEs.close();
        } catch {
          /* ignore */
        }
        supportEs = null;
      }
      startSupportPollFallback();
    };
  } catch {
    startSupportPollFallback();
  }
}

async function openSupportChat() {
  const ws = String(haloMe?.workspaceId || '').trim();
  supportWorkspaceId = ws;
  const titleEl = document.getElementById('support-title');
  const subEl = document.getElementById('support-sub');
  if (titleEl) titleEl.textContent = 'Support';
  if (subEl) subEl.textContent = 'Chat with WAFFi';

  supportOpen = true;
  supportPanel?.classList.remove('hidden');
  supportBackdrop?.classList.remove('hidden');
  supportFab?.classList.add('is-chat-open');
  setNotifyOpen(false);
  setNavOpen(false);

  api('/api/support/mark-read', { method: 'POST', body: '{}' })
    .then(() => setSupportFabUnread(false))
    .catch(() => {});

  try {
    const data = await api('/api/support/messages');
    renderSupportMessages(data.messages || []);
  } catch (e) {
    if (supportMessagesEl) {
      supportMessagesEl.innerHTML = `<p class="support-empty">${escapeHtml(e.message || 'Failed to load chat')}</p>`;
    }
  }
  startSupportLive(ws);
  resizeSupportInput();
  supportInput?.focus();
}

function closeSupportChat() {
  supportOpen = false;
  supportPanel?.classList.add('hidden');
  supportBackdrop?.classList.add('hidden');
  supportFab?.classList.remove('is-chat-open');
  stopSupportLive();
}

function toggleSupportChat() {
  pulseSupportFab();
  if (supportOpen) closeSupportChat();
  else openSupportChat();
}

async function sendSupportChatMessage(e) {
  e?.preventDefault?.();
  const body = String(supportInput?.value || '').trim();
  const image = supportPendingImage
    ? { mime: supportPendingImage.mime, name: supportPendingImage.name, base64: supportPendingImage.base64 }
    : null;
  if (!body && !image) return;
  const btn = document.getElementById('btn-support-send');
  if (btn) btn.disabled = true;
  try {
    const data = await api('/api/support/messages', {
      method: 'POST',
      body: JSON.stringify({ body, image }),
    });
    if (supportInput) supportInput.value = '';
    resizeSupportInput();
    clearSupportPendingImage();
    if (data.message) appendSupportMessage(data.message);
  } catch (err) {
    toast(err.message || 'Send failed', true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

function renderComing(name) {
  setPageHeader(name, `${name} channel — coming soon`);
  titleEl.title = `${name} coming soon`;
  const brand = name === 'Email' ? ICONS.email : name === 'Telegram' ? ICONS.telegram : '';
  view.innerHTML = `<div class="coming" title="${escapeAttr(name)} not connected yet">
    ${brand
      ? `<span class="coming-brand" aria-hidden="true">${brand}</span>`
      : '<svg class="coming-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>'}
    <strong>${name}</strong><br/>Coming soon
    <span class="coming-sub">This channel is being developed and will be available in a future update.</span>
  </div>`;
}

/** Dial codes for Telegram phone login (ISO + name + E.164). Sorted A–Z by name. */
const TG_COUNTRY_DIALS = [
  { iso: 'AR', name: 'Argentina', dial: '+54' },
  { iso: 'AM', name: 'Armenia', dial: '+374' },
  { iso: 'AU', name: 'Australia', dial: '+61' },
  { iso: 'AT', name: 'Austria', dial: '+43' },
  { iso: 'AZ', name: 'Azerbaijan', dial: '+994' },
  { iso: 'BY', name: 'Belarus', dial: '+375' },
  { iso: 'BE', name: 'Belgium', dial: '+32' },
  { iso: 'BR', name: 'Brazil', dial: '+55' },
  { iso: 'CA', name: 'Canada', dial: '+1' },
  { iso: 'CZ', name: 'Czechia', dial: '+420' },
  { iso: 'DK', name: 'Denmark', dial: '+45' },
  { iso: 'EG', name: 'Egypt', dial: '+20' },
  { iso: 'EE', name: 'Estonia', dial: '+372' },
  { iso: 'FI', name: 'Finland', dial: '+358' },
  { iso: 'FR', name: 'France', dial: '+33' },
  { iso: 'GE', name: 'Georgia', dial: '+995' },
  { iso: 'DE', name: 'Germany', dial: '+49' },
  { iso: 'HK', name: 'Hong Kong', dial: '+852' },
  { iso: 'IN', name: 'India', dial: '+91' },
  { iso: 'ID', name: 'Indonesia', dial: '+62' },
  { iso: 'IE', name: 'Ireland', dial: '+353' },
  { iso: 'IL', name: 'Israel', dial: '+972' },
  { iso: 'IT', name: 'Italy', dial: '+39' },
  { iso: 'JP', name: 'Japan', dial: '+81' },
  { iso: 'KZ', name: 'Kazakhstan', dial: '+7' },
  { iso: 'LV', name: 'Latvia', dial: '+371' },
  { iso: 'LT', name: 'Lithuania', dial: '+370' },
  { iso: 'MX', name: 'Mexico', dial: '+52' },
  { iso: 'MD', name: 'Moldova', dial: '+373' },
  { iso: 'NL', name: 'Netherlands', dial: '+31' },
  { iso: 'NZ', name: 'New Zealand', dial: '+64' },
  { iso: 'NG', name: 'Nigeria', dial: '+234' },
  { iso: 'NO', name: 'Norway', dial: '+47' },
  { iso: 'PH', name: 'Philippines', dial: '+63' },
  { iso: 'PL', name: 'Poland', dial: '+48' },
  { iso: 'PT', name: 'Portugal', dial: '+351' },
  { iso: 'RO', name: 'Romania', dial: '+40' },
  { iso: 'RU', name: 'Russia', dial: '+7' },
  { iso: 'SA', name: 'Saudi Arabia', dial: '+966' },
  { iso: 'SG', name: 'Singapore', dial: '+65' },
  { iso: 'SK', name: 'Slovakia', dial: '+421' },
  { iso: 'ZA', name: 'South Africa', dial: '+27' },
  { iso: 'KR', name: 'South Korea', dial: '+82' },
  { iso: 'ES', name: 'Spain', dial: '+34' },
  { iso: 'SE', name: 'Sweden', dial: '+46' },
  { iso: 'CH', name: 'Switzerland', dial: '+41' },
  { iso: 'TW', name: 'Taiwan', dial: '+886' },
  { iso: 'TH', name: 'Thailand', dial: '+66' },
  { iso: 'TR', name: 'Turkey', dial: '+90' },
  { iso: 'UA', name: 'Ukraine', dial: '+380' },
  { iso: 'AE', name: 'United Arab Emirates', dial: '+971' },
  { iso: 'GB', name: 'United Kingdom', dial: '+44' },
  { iso: 'US', name: 'United States', dial: '+1' },
  { iso: 'UZ', name: 'Uzbekistan', dial: '+998' },
  { iso: 'VN', name: 'Vietnam', dial: '+84' },
].slice().sort((a, b) => a.name.localeCompare(b.name, 'en'));

const TG_COUNTRY_KEY = 'halo_tg_country_iso';

function tgFlagUrl(iso) {
  return `https://flagcdn.com/w40/${String(iso || 'ua').toLowerCase()}.png`;
}

function readTgCountryIso() {
  try {
    const v = localStorage.getItem(TG_COUNTRY_KEY);
    if (v && TG_COUNTRY_DIALS.some((c) => c.iso === v)) return v;
  } catch {
    /* ignore */
  }
  return 'UA';
}

function tgCountryOptionsHtml(selectedIso) {
  return TG_COUNTRY_DIALS.map((c) => {
    const sel = c.iso === selectedIso ? ' selected' : '';
    return `<option value="${escapeAttr(c.iso)}" data-dial="${escapeAttr(c.dial)}"${sel}>${escapeHtml(c.name)} (${c.dial})</option>`;
  }).join('');
}

function composeTgE164(iso, nationalRaw) {
  const row =
    TG_COUNTRY_DIALS.find((c) => c.iso === iso) ||
    TG_COUNTRY_DIALS.find((c) => c.iso === 'UA') ||
    TG_COUNTRY_DIALS[0];
  let national = String(nationalRaw || '').replace(/\D/g, '');
  // Drop a leading trunk 0 (common in EU / UA local format).
  if (national.startsWith('0')) national = national.slice(1);
  const dialDigits = row.dial.replace(/\D/g, '');
  // If user pasted a full international number into the national field, keep it.
  if (national.startsWith(dialDigits) && national.length > dialDigits.length + 4) {
    return `+${national}`;
  }
  return `${row.dial}${national}`;
}

function renderTelegram() {
  touchRecentChannel('telegram');
  const s = settings || {};
  const tg = s.telegram || {};
  const ok = Boolean(tg.sessionOk);
  const repair = tg.repair || {};
  const authKind = tg.cookies?.kind || (ok ? 'storage' : 'none');
  const tgActiveLogin = isTgLoginActive(repair.status);
  setPageHeader('Telegram', 'Contact only — personal Telegram Web session');
  titleEl.title = 'Telegram channel';

  const channelStrip = `<div class="li-channel-strip">
      <div class="li-channel-strip-copy">
        <strong>Channel</strong>
        <span class="muted">Contact only · no prospecting search</span>
        ${s.channels?.telegram ? '<span class="badge">on</span>' : '<span class="badge off">off</span>'}
      </div>
      ${switchEl('ch-telegram', !!s.channels?.telegram && ok, 'Enable Telegram channel')}
    </div>`;

  const sessionLead = ok
    ? `Web A session active (${authKind === 'storage' ? 'localStorage' : authKind})${tg.session?.updatedAt ? ` · ${escapeHtml(tg.session.updatedAt)}` : ''}`
    : 'Telegram Web does not expose login cookies. Connect with phone + code below — HALO Session Sync cannot sync this channel.';

  const sessionCard = `<div class="card li-session-card${ok ? ' li-session-active' : ''}" title="${ok ? 'Telegram session active' : 'Connect Telegram Web'}">
        <div class="li-session-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.telegram}</span>
          <div class="li-session-head-text">
            <h3>Telegram Web ${sessionStatusDot(ok)}</h3>
            <p class="muted card-lead">${sessionLead}</p>
          </div>
        </div>
        ${channelStrip}
      </div>`;

  const countryIso = readTgCountryIso();
  const loginBusy = tgActiveLogin;
  const awaitingCodeUi = isTgCodePhase(repair.status);
  const requestingCode = loginBusy && !awaitingCodeUi;
  const startLabel = requestingCode
    ? 'Requesting code…'
    : awaitingCodeUi
      ? 'Code sent'
      : 'Continue';
  const loginCard = ok
    ? ''
    : `<div class="card tg-login-card">
        <h3>Sign in with phone</h3>
        <p class="muted card-lead">Pick your country, then enter the number without the country code. HALO opens <code>web.telegram.org/a</code> and asks for the login code in a popup only after Telegram sends it.</p>
        <div class="tg-phone-row">
          <label class="field tg-cc-field">Country
            <div class="tg-cc-wrap">
              <img id="tg-flag-img" class="tg-flag-img" src="${escapeAttr(tgFlagUrl(countryIso))}" width="20" height="15" alt="" decoding="async" />
              <select id="tg-country" ${loginBusy ? 'disabled' : ''}>${tgCountryOptionsHtml(countryIso)}</select>
            </div>
          </label>
          <label class="field tg-num-field">Phone number
            <input type="tel" id="tg-phone-national" inputmode="numeric" autocomplete="tel-national" placeholder="50 123 4567" value="" ${loginBusy ? 'disabled' : ''} />
          </label>
        </div>
        <p class="muted tg-phone-preview" id="tg-phone-preview" aria-live="polite"></p>
        <div class="row section-actions">
          <button type="button" class="btn primary${requestingCode ? ' is-loading' : ''}" id="tg-phone-start" ${loginBusy ? 'disabled' : ''}>
            <span class="btn-spinner" aria-hidden="true"></span>
            <span class="btn-label">${startLabel}</span>
          </button>
          ${loginBusy ? '<button type="button" class="btn ghost" id="tg-login-cancel-inline">Cancel</button>' : ''}
        </div>
        ${repair.error ? `<p class="muted" style="color:var(--danger)">${escapeHtml(repair.error)}</p>` : ''}
        <p class="muted" id="tg-login-status" role="status">${requestingCode ? escapeHtml(tgStatusLabel(repair.status)) : ''}</p>
      </div>`;

  const advancedCard = `<details class="card tg-advanced-card">
      <summary>Advanced — paste Web A storage (not cookies)</summary>
      <p class="muted card-lead">EditThisCookie on <code>web.telegram.org</code> is empty by design (GramJS keeps auth in <strong>localStorage</strong>). Prefer phone + code. Fallback only: DevTools → Application → Local Storage → export JSON, or Playwright <code>storageState</code>.</p>
      <textarea id="tg-cookie-paste" placeholder='{"dc2_auth_key":"..."} or {"cookies":[],"origins":[{"origin":"https://web.telegram.org","localStorage":[...]}]}'></textarea>
      <div class="row section-actions">
        <button type="button" class="btn primary" id="tg-cookie-apply">Save Telegram session</button>
      </div>
      <p class="muted" id="tg-cookie-status" role="status"></p>
    </details>`;

  view.innerHTML = `<div class="li-page tg-page">${sessionCard}${loginCard}${ok ? '' : advancedCard}</div>`;
  bindSwitchAutosave();
  bindTelegramLogin();
  // Modal only after Telegram confirmed the login-code step (awaiting_code+).
  if (awaitingCodeUi && !ok && !tgCodeModalDismissed) {
    openTgCodeModal({
      phoneMasked: repair.phoneMasked || '',
      status: repair.status || 'awaiting_code',
      error: repair.error || '',
    });
    pollTelegramRepair();
  } else if (requestingCode && !ok) {
    hideTgCodeModal();
    pollTelegramRepair();
  } else if (!loginBusy) {
    hideTgCodeModal();
    if (tgRepairPoll) {
      clearInterval(tgRepairPoll);
      tgRepairPoll = null;
    }
  }
}

const TG_LOGIN_ACTIVE = new Set([
  'starting',
  'worker_spawned',
  'opening_web',
  'enter_phone',
  'awaiting_code',
  'code_submitted',
  'entering_code',
]);

/** Statuses where Telegram has requested a code (safe to show the code modal). */
const TG_CODE_PHASE = new Set(['awaiting_code', 'code_submitted', 'entering_code']);

function isTgLoginActive(status) {
  return TG_LOGIN_ACTIVE.has(String(status || ''));
}

function isTgCodePhase(status) {
  return TG_CODE_PHASE.has(String(status || ''));
}

function ensureTgCodeModal() {
  let modal = document.getElementById('tg-code-modal');
  if (modal) return modal;
  modal = document.createElement('div');
  modal.id = 'tg-code-modal';
  modal.className = 'tg-code-modal hidden';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML = `
    <div class="tg-code-modal-backdrop" data-tg-modal-close></div>
    <div class="tg-code-modal-panel" role="dialog" aria-modal="true" aria-labelledby="tg-code-modal-title">
      <header class="tg-code-modal-head">
        <strong id="tg-code-modal-title">Telegram login code</strong>
        <button type="button" class="btn ghost tg-code-modal-x" data-tg-modal-close aria-label="Close">×</button>
      </header>
      <p class="muted tg-code-modal-lead" id="tg-code-modal-lead">Enter the code Telegram sent you.</p>
      <p class="muted tg-code-modal-status" id="tg-code-modal-status" role="status"></p>
      <label class="field">Code from Telegram
        <input type="text" id="tg-code-modal-input" inputmode="numeric" autocomplete="one-time-code" placeholder="12345" />
      </label>
      <p class="muted" id="tg-code-modal-error" style="color:var(--danger)"></p>
      <div class="row section-actions tg-code-modal-actions">
        <button type="button" class="btn primary" id="tg-code-modal-submit">Submit code</button>
        <button type="button" class="btn ghost" id="tg-code-modal-cancel">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
  modal.querySelectorAll('[data-tg-modal-close]').forEach((el) => {
    el.addEventListener('click', async () => {
      // Closing the popup cancels the in-flight login so it does not reopen on poll/re-render.
      try {
        await api('/api/telegram/session/cancel', { method: 'POST', body: '{}' });
      } catch {
        /* ignore */
      }
      hideTgCodeModal();
      try {
        const data = await api('/api/settings');
        settings = data.settings || settings;
      } catch {
        /* ignore */
      }
      if (page === 'telegram') renderTelegram();
    });
  });
  const submit = modal.querySelector('#tg-code-modal-submit');
  const cancel = modal.querySelector('#tg-code-modal-cancel');
  const input = modal.querySelector('#tg-code-modal-input');
  if (submit) {
    submit.onclick = async () => {
      const code = String(input?.value || '').trim();
      if (code.replace(/\D/g, '').length < 4) {
        const err = document.getElementById('tg-code-modal-error');
        if (err) err.textContent = 'Enter the code from Telegram';
        return;
      }
      submit.disabled = true;
      try {
        await api('/api/telegram/session/code', {
          method: 'POST',
          body: JSON.stringify({ code }),
        });
        updateTgCodeModal({ status: 'code_submitted', error: '' });
        toast('Code submitted — finishing login…');
        pollTelegramRepair();
      } catch (e) {
        const err = document.getElementById('tg-code-modal-error');
        if (err) err.textContent = e.message;
        toast(e.message, true);
        submit.disabled = false;
      }
    };
  }
  if (cancel) {
    cancel.onclick = async () => {
      try {
        await api('/api/telegram/session/cancel', { method: 'POST', body: '{}' });
        hideTgCodeModal();
        const data = await api('/api/settings');
        settings = data.settings || settings;
        renderTelegram();
      } catch (e) {
        toast(e.message, true);
      }
    };
  }
  if (input) {
    input.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') submit?.click();
    });
  }
  return modal;
}

function tgStatusLabel(status) {
  const map = {
    starting: 'Starting…',
    worker_spawned: 'Starting Telegram Web…',
    opening_web: 'Opening Telegram Web…',
    enter_phone: 'Submitting your phone number…',
    awaiting_code: 'Enter the code from your Telegram app',
    code_submitted: 'Code received — signing in…',
    entering_code: 'Signing in…',
    done: 'Connected',
    error: 'Something went wrong',
    needs_2fa: 'Two-step password required',
    cancelled: 'Cancelled',
  };
  return map[status] || status || '…';
}

let tgCodeModalDismissed = false;

function openTgCodeModal({ phoneMasked = '', status = 'starting', error = '' } = {}) {
  tgCodeModalDismissed = false;
  const modal = ensureTgCodeModal();
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
  updateTgCodeModal({ phoneMasked, status, error });
  const input = document.getElementById('tg-code-modal-input');
  if (input && (status === 'awaiting_code' || status === 'enter_phone')) {
    setTimeout(() => input.focus(), 50);
  }
}

function updateTgCodeModal({ phoneMasked, status, error } = {}) {
  const lead = document.getElementById('tg-code-modal-lead');
  const statusEl = document.getElementById('tg-code-modal-status');
  const errEl = document.getElementById('tg-code-modal-error');
  const input = document.getElementById('tg-code-modal-input');
  const submit = document.getElementById('tg-code-modal-submit');
  if (lead) {
    lead.textContent = phoneMasked
      ? `Code sent to ${phoneMasked}. Check the Telegram app (or SMS).`
      : 'Code sent. Check the Telegram app (or SMS).';
  }
  if (statusEl) statusEl.textContent = tgStatusLabel(status);
  if (errEl) errEl.textContent = error || '';
  const canType = status === 'awaiting_code';
  if (input) input.disabled = !canType;
  if (submit) {
    submit.disabled = !canType;
  }
}

function hideTgCodeModal({ soft = false } = {}) {
  const modal = document.getElementById('tg-code-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
  if (soft) tgCodeModalDismissed = true;
  if (!soft) {
    tgCodeModalDismissed = false;
    const input = document.getElementById('tg-code-modal-input');
    if (input) input.value = '';
  }
}

function bindTelegramPhonePreview() {
  const sel = document.getElementById('tg-country');
  const national = document.getElementById('tg-phone-national');
  const preview = document.getElementById('tg-phone-preview');
  const flag = document.getElementById('tg-flag-img');
  if (!sel || !national || !preview) return;
  const paint = () => {
    const iso = sel.value || 'UA';
    try {
      localStorage.setItem(TG_COUNTRY_KEY, iso);
    } catch {
      /* ignore */
    }
    if (flag) {
      flag.src = tgFlagUrl(iso);
      flag.alt = '';
    }
    const e164 = composeTgE164(iso, national.value);
    const digits = e164.replace(/\D/g, '');
    preview.textContent = digits.length >= 8 ? `Will sign in as ${e164}` : 'Enter your phone number';
  };
  sel.onchange = paint;
  national.oninput = paint;
  paint();
}

function bindTelegramLogin() {
  bindTelegramPhonePreview();
  const statusEl = document.getElementById('tg-login-status');
  const startBtn = document.getElementById('tg-phone-start');
  if (startBtn) {
    startBtn.onclick = async () => {
      const iso = document.getElementById('tg-country')?.value || 'UA';
      const national = document.getElementById('tg-phone-national')?.value || '';
      const phone = composeTgE164(iso, national);
      if (phone.replace(/\D/g, '').length < 8) {
        if (statusEl) statusEl.textContent = 'Enter a valid phone number';
        toast('Enter a valid phone number', true);
        return;
      }
      startBtn.disabled = true;
      startBtn.classList.add('is-loading');
      const label = startBtn.querySelector('.btn-label');
      if (label) label.textContent = 'Requesting code…';
      if (statusEl) statusEl.textContent = 'Starting Telegram Web…';
      tgCodeModalDismissed = false;
      try {
        await api('/api/telegram/session/start', {
          method: 'POST',
          body: JSON.stringify({ phone }),
        });
        const data = await api('/api/settings');
        settings = data.settings || settings;
        // Keep spinner on Continue until poll sees awaiting_code — no modal yet.
        pollTelegramRepair();
        renderTelegram();
      } catch (e) {
        if (statusEl) statusEl.textContent = e.message;
        toast(e.message, true);
        startBtn.disabled = false;
        startBtn.classList.remove('is-loading');
        if (label) label.textContent = 'Continue';
      }
    };
  }
  const cancelInline = document.getElementById('tg-login-cancel-inline');
  if (cancelInline) {
    cancelInline.onclick = async () => {
      try {
        await api('/api/telegram/session/cancel', { method: 'POST', body: '{}' });
        hideTgCodeModal();
        const data = await api('/api/settings');
        settings = data.settings || settings;
        renderTelegram();
      } catch (e) {
        toast(e.message, true);
      }
    };
  }
  const cookieBtn = document.getElementById('tg-cookie-apply');
  const ta = document.getElementById('tg-cookie-paste');
  const cookieStatus = document.getElementById('tg-cookie-status');
  if (cookieBtn && ta) {
    cookieBtn.onclick = async () => {
      const text = String(ta.value || '').trim();
      if (!text) {
        if (cookieStatus) cookieStatus.textContent = 'Paste Web A localStorage / storageState JSON first (not EditThisCookie).';
        return;
      }
      cookieBtn.disabled = true;
      try {
        const res = await api('/api/telegram/cookies', {
          method: 'POST',
          body: JSON.stringify({ cookiePaste: text }),
        });
        const msg = `Saved Telegram Web session (${res.count || 0} auth key(s)).`;
        if (cookieStatus) cookieStatus.textContent = msg;
        toast(msg);
        ta.value = '';
        const data = await api('/api/settings');
        settings = data.settings || settings;
        renderTelegram();
      } catch (e) {
        if (cookieStatus) cookieStatus.textContent = e.message;
        toast(e.message, true);
      } finally {
        cookieBtn.disabled = false;
      }
    };
  }
}

let tgRepairPoll = null;
let tgRepairLastStatus = '';
function pollTelegramRepair() {
  if (tgRepairPoll) clearInterval(tgRepairPoll);
  let n = 0;
  tgRepairPoll = setInterval(async () => {
    n += 1;
    if (n > 120) {
      clearInterval(tgRepairPoll);
      tgRepairPoll = null;
      return;
    }
    try {
      const data = await api('/api/telegram/session');
      const st = data.repair?.status;
      const err = data.repair?.error || '';
      const masked = data.repair?.phoneMasked || '';
      const statusEl = document.getElementById('tg-login-status');
      if (statusEl && isTgLoginActive(st) && !isTgCodePhase(st)) {
        statusEl.textContent = tgStatusLabel(st);
      }
      const modalEl = document.getElementById('tg-code-modal');
      const modalOpen = modalEl && !modalEl.classList.contains('hidden');
      // Open code popup only when Telegram has requested a code.
      if (isTgCodePhase(st) && !tgCodeModalDismissed) {
        if (!modalOpen) {
          openTgCodeModal({ phoneMasked: masked, status: st, error: err });
          if (page === 'telegram' && st !== tgRepairLastStatus) {
            tgRepairLastStatus = st;
            const s = await api('/api/settings');
            settings = s.settings || settings;
            renderTelegram();
          }
        } else {
          updateTgCodeModal({ phoneMasked: masked, status: st, error: err });
        }
      }
      if (data.sessionOk || st === 'done') {
        clearInterval(tgRepairPoll);
        tgRepairPoll = null;
        hideTgCodeModal();
        const s = await api('/api/settings');
        settings = s.settings || settings;
        toast('Telegram Web connected');
        if (page === 'telegram') renderTelegram();
        return;
      }
      if (st === 'error' || st === 'needs_2fa' || st === 'cancelled' || st === 'idle' || !isTgLoginActive(st)) {
        clearInterval(tgRepairPoll);
        tgRepairPoll = null;
        hideTgCodeModal();
        const s = await api('/api/settings');
        settings = s.settings || settings;
        if (page === 'telegram') renderTelegram();
        if (st === 'error' || st === 'needs_2fa') {
          toast(err || (st === 'needs_2fa' ? 'Two-step password required' : 'Telegram login failed'), true);
        }
      } else {
        tgRepairLastStatus = st || tgRepairLastStatus;
      }
    } catch {
      /* ignore */
    }
  }, 2000);
}

const WA_LOGIN_ACTIVE = new Set([
  'starting',
  'worker_spawned',
  'opening_web',
  'awaiting_qr',
  'enter_phone',
  'awaiting_code',
  'linking',
  'code_submitted',
  'entering_code',
]);
const WA_MODAL_PHASE = new Set([
  'awaiting_qr',
  'awaiting_code',
  'enter_phone',
  'linking',
  'code_submitted',
  'entering_code',
]);

function isWaLoginActive(status) {
  return WA_LOGIN_ACTIVE.has(String(status || ''));
}

function isWaModalPhase(status) {
  return WA_MODAL_PHASE.has(String(status || ''));
}

/** WhatsApp Web — QR first in modal; optional switch to phone linking code. */
function renderWhatsApp() {
  touchRecentChannel('whatsapp');
  const s = settings || {};
  const wa = s.whatsapp || {};
  const ok = Boolean(wa.sessionOk);
  const repair = wa.repair || {};
  const loginBusy = isWaLoginActive(repair.status);
  const modalPhase = isWaModalPhase(repair.status);
  const requestingCode = loginBusy && !modalPhase;
  const countryIso = readTgCountryIso();
  const startLabel = requestingCode
    ? 'Opening WhatsApp…'
    : repair.status === 'awaiting_qr'
      ? 'Scan QR'
      : repair.status === 'awaiting_code' || repair.status === 'enter_phone'
        ? 'Linking…'
        : 'Continue';
  setPageHeader('WhatsApp', 'Contact only — personal WhatsApp Web session');
  titleEl.title = 'WhatsApp channel';

  const channelStrip = `<div class="li-channel-strip">
      <div class="li-channel-strip-copy">
        <strong>Channel</strong>
        <span class="muted">Contact only · no prospecting search</span>
        ${s.channels?.whatsapp ? '<span class="badge">on</span>' : '<span class="badge off">off</span>'}
      </div>
      ${switchEl('ch-whatsapp', !!s.channels?.whatsapp && ok, 'Enable WhatsApp channel')}
    </div>`;

  const sessionCard = `<div class="card li-session-card${ok ? ' li-session-active' : ''}">
        <div class="li-session-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.whatsapp}</span>
          <div class="li-session-head-text">
            <h3>WhatsApp Web ${sessionStatusDot(ok)}</h3>
            <p class="muted card-lead">${ok ? `Session active${wa.session?.updatedAt ? ` · ${escapeHtml(wa.session.updatedAt)}` : ''}` : 'Continue opens a popup with the WhatsApp Web QR. You can scan it, or switch to a phone linking code in the same popup.'}</p>
          </div>
        </div>
        ${channelStrip}
      </div>`;

  const loginCard = ok
    ? ''
    : `<div class="card tg-login-card">
        <h3>Sign in</h3>
        <p class="muted card-lead">Enter your WhatsApp number (needed if you use the linking-code option). Continue shows a QR first — scan it in the app, or tap <strong>Show linking code</strong> in the popup.</p>
        <div class="tg-phone-row">
          <label class="field tg-cc-field">Country
            <div class="tg-cc-wrap">
              <img id="wa-flag-img" class="tg-flag-img" src="${escapeAttr(tgFlagUrl(countryIso))}" width="20" height="15" alt="" decoding="async" />
              <select id="wa-country" ${loginBusy ? 'disabled' : ''}>${tgCountryOptionsHtml(countryIso)}</select>
            </div>
          </label>
          <label class="field tg-num-field">Phone number
            <input type="tel" id="wa-phone-national" inputmode="numeric" autocomplete="tel-national" placeholder="50 123 4567" ${loginBusy ? 'disabled' : ''} />
          </label>
        </div>
        <p class="muted tg-phone-preview" id="wa-phone-preview"></p>
        <div class="row section-actions">
          <button type="button" class="btn primary${requestingCode ? ' is-loading' : ''}" id="wa-phone-start" ${loginBusy ? 'disabled' : ''}>
            <span class="btn-spinner" aria-hidden="true"></span>
            <span class="btn-label">${startLabel}</span>
          </button>
          ${loginBusy ? '<button type="button" class="btn ghost" id="wa-login-cancel-inline">Cancel</button>' : ''}
        </div>
        ${repair.error ? `<p class="muted" style="color:var(--danger)">${escapeHtml(repair.error)}</p>` : ''}
        <p class="muted" id="wa-login-status" role="status">${requestingCode ? escapeHtml(waStatusLabel(repair.status)) : ''}</p>
      </div>`;

  view.innerHTML = `<div class="li-page tg-page">${sessionCard}${loginCard}</div>`;
  bindSwitchAutosave();
  bindWhatsAppLogin();
  if (modalPhase && !ok && !waCodeModalDismissed) {
    openWaCodeModal({
      phoneMasked: repair.phoneMasked || '',
      linkCode: repair.linkCode || '',
      qrDataUrl: repair.qrDataUrl || '',
      status: repair.status,
      error: repair.error || '',
    });
    pollWhatsAppRepair();
  } else if (requestingCode && !ok) {
    hideWaCodeModal();
    pollWhatsAppRepair();
  } else if (!loginBusy) {
    hideWaCodeModal();
    if (waRepairPoll) {
      clearInterval(waRepairPoll);
      waRepairPoll = null;
    }
  }
}

function waStatusLabel(status) {
  const map = {
    starting: 'Starting…',
    worker_spawned: 'Starting WhatsApp Web…',
    opening_web: 'Opening WhatsApp Web…',
    awaiting_qr: 'Scan the QR with WhatsApp on your phone',
    enter_phone: 'Switching to phone linking code…',
    awaiting_code: 'Enter this code in WhatsApp on your phone',
    linking: 'Finishing link — keep WhatsApp open on your phone…',
    code_submitted: 'Waiting for phone confirm…',
    entering_code: 'Finishing link…',
    done: 'Connected',
    error: 'Something went wrong',
    cancelled: 'Cancelled',
  };
  return map[status] || status || '…';
}

let waCodeModalDismissed = false;
let waRepairPoll = null;
let waRepairLastStatus = '';

function ensureWaCodeModal() {
  let modal = document.getElementById('wa-code-modal');
  if (modal) return modal;
  modal = document.createElement('div');
  modal.id = 'wa-code-modal';
  modal.className = 'tg-code-modal hidden';
  modal.innerHTML = `
    <div class="tg-code-modal-backdrop" data-wa-modal-close></div>
    <div class="tg-code-modal-panel wa-link-modal-panel" role="dialog" aria-modal="true">
      <header class="tg-code-modal-head">
        <strong id="wa-code-modal-title">Link WhatsApp</strong>
        <button type="button" class="btn ghost tg-code-modal-x" data-wa-modal-close aria-label="Close">×</button>
      </header>
      <p class="muted tg-code-modal-lead" id="wa-code-modal-lead"></p>
      <div id="wa-modal-qr-panel" class="wa-modal-panel">
        <img id="wa-code-modal-qr" class="wa-qr-img" alt="WhatsApp QR code" width="260" height="260" />
        <ol class="wa-link-steps muted">
          <li>Open WhatsApp on your phone</li>
          <li><strong>Linked devices</strong> → <strong>Link a device</strong></li>
          <li>Scan this QR code</li>
        </ol>
        <div class="row section-actions">
          <button type="button" class="btn primary" id="wa-show-phone-code">Show linking code</button>
        </div>
      </div>
      <div id="wa-modal-code-panel" class="wa-modal-panel hidden">
        <p class="wa-link-code" id="wa-code-modal-code" aria-live="polite">····-····</p>
        <ol class="wa-link-steps muted">
          <li>Open WhatsApp on your phone</li>
          <li>Tap the notification, or <strong>Linked devices</strong> → <strong>Link a device</strong> → <strong>Link with phone number instead</strong></li>
          <li>Enter the code above</li>
        </ol>
      </div>
      <p class="muted tg-code-modal-status" id="wa-code-modal-status"></p>
      <p class="muted" id="wa-code-modal-error" style="color:var(--danger)"></p>
      <div class="row section-actions">
        <button type="button" class="btn ghost" id="wa-code-modal-cancel">Cancel</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
  modal.querySelectorAll('[data-wa-modal-close]').forEach((el) => {
    el.addEventListener('click', async () => {
      try {
        await api('/api/whatsapp/session/cancel', { method: 'POST', body: '{}' });
      } catch {
        /* ignore */
      }
      hideWaCodeModal();
      try {
        const data = await api('/api/settings');
        settings = data.settings || settings;
      } catch {
        /* ignore */
      }
      if (page === 'whatsapp') renderWhatsApp();
    });
  });
  modal.querySelector('#wa-show-phone-code').onclick = async () => {
    const btn = document.getElementById('wa-show-phone-code');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Switching…';
    }
    try {
      await api('/api/whatsapp/session/prefer-phone-code', { method: 'POST', body: '{}' });
      toast('Switching to phone linking code…');
      document.getElementById('wa-code-modal-status').textContent = waStatusLabel('enter_phone');
      pollWhatsAppRepair();
    } catch (e) {
      toast(e.message, true);
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Show linking code';
      }
    }
  };
  modal.querySelector('#wa-code-modal-cancel').onclick = async () => {
    try {
      await api('/api/whatsapp/session/cancel', { method: 'POST', body: '{}' });
      hideWaCodeModal();
      const data = await api('/api/settings');
      settings = data.settings || settings;
      renderWhatsApp();
    } catch (e) {
      toast(e.message, true);
    }
  };
  return modal;
}

function paintWaModalPanels({ status, linkCode, qrDataUrl, phoneMasked, error }) {
  const st = String(status || '');
  const showCode = st === 'awaiting_code' || st === 'enter_phone' || Boolean(linkCode);
  const showLinking = st === 'linking';
  const qrPanel = document.getElementById('wa-modal-qr-panel');
  const codePanel = document.getElementById('wa-modal-code-panel');
  const title = document.getElementById('wa-code-modal-title');
  const lead = document.getElementById('wa-code-modal-lead');
  const qrImg = document.getElementById('wa-code-modal-qr');
  const codeEl = document.getElementById('wa-code-modal-code');
  if (showLinking) {
    qrPanel?.classList.add('hidden');
    codePanel?.classList.remove('hidden');
    if (title) title.textContent = 'Finishing login…';
    if (lead) {
      lead.textContent =
        'Keep WhatsApp open on your phone until this popup says Connected. Do not leave the Logging In screen early.';
    }
    if (codeEl) codeEl.textContent = linkCode || '…';
  } else if (showCode) {
    qrPanel?.classList.add('hidden');
    codePanel?.classList.remove('hidden');
    if (title) title.textContent = 'Enter this code on your phone';
    if (lead) {
      lead.textContent = phoneMasked
        ? `Linking ${phoneMasked}. Type this code into WhatsApp on your phone.`
        : 'Type this code into WhatsApp on your phone.';
    }
    if (codeEl) codeEl.textContent = linkCode || (st === 'enter_phone' ? '…' : '····-····');
  } else {
    codePanel?.classList.add('hidden');
    qrPanel?.classList.remove('hidden');
    if (title) title.textContent = 'Scan QR with WhatsApp';
    if (lead) lead.textContent = 'Scan this QR in WhatsApp → Linked devices. Or use a linking code instead.';
    if (qrImg && qrDataUrl) {
      qrImg.src = qrDataUrl;
      qrImg.classList.remove('hidden');
    } else if (qrImg && !qrDataUrl) {
      qrImg.removeAttribute('src');
    }
    const switchBtn = document.getElementById('wa-show-phone-code');
    if (switchBtn && st === 'awaiting_qr') {
      switchBtn.disabled = false;
      switchBtn.textContent = 'Show linking code';
    }
  }
  const statusEl = document.getElementById('wa-code-modal-status');
  if (statusEl) statusEl.textContent = waStatusLabel(st);
  const errEl = document.getElementById('wa-code-modal-error');
  if (errEl) errEl.textContent = error || '';
}

function openWaCodeModal({
  phoneMasked = '',
  linkCode = '',
  qrDataUrl = '',
  status = 'awaiting_qr',
  error = '',
} = {}) {
  waCodeModalDismissed = false;
  const modal = ensureWaCodeModal();
  modal.classList.remove('hidden');
  paintWaModalPanels({ status, linkCode, qrDataUrl, phoneMasked, error });
}

function hideWaCodeModal() {
  const modal = document.getElementById('wa-code-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  waCodeModalDismissed = false;
}

function bindWhatsAppLogin() {
  const sel = document.getElementById('wa-country');
  const national = document.getElementById('wa-phone-national');
  const preview = document.getElementById('wa-phone-preview');
  const flag = document.getElementById('wa-flag-img');
  if (sel && national && preview) {
    const paint = () => {
      const iso = sel.value || 'UA';
      try {
        localStorage.setItem(TG_COUNTRY_KEY, iso);
      } catch {
        /* ignore */
      }
      if (flag) flag.src = tgFlagUrl(iso);
      const e164 = composeTgE164(iso, national.value);
      preview.textContent =
        e164.replace(/\D/g, '').length >= 8 ? `Will sign in as ${e164}` : 'Enter your phone number';
    };
    sel.onchange = paint;
    national.oninput = paint;
    paint();
  }
  const startBtn = document.getElementById('wa-phone-start');
  const statusEl = document.getElementById('wa-login-status');
  if (startBtn) {
    startBtn.onclick = async () => {
      const iso = document.getElementById('wa-country')?.value || 'UA';
      const phone = composeTgE164(iso, document.getElementById('wa-phone-national')?.value || '');
      if (phone.replace(/\D/g, '').length < 8) {
        toast('Enter a valid phone number', true);
        return;
      }
      startBtn.disabled = true;
      startBtn.classList.add('is-loading');
      const label = startBtn.querySelector('.btn-label');
      if (label) label.textContent = 'Requesting code…';
      if (statusEl) statusEl.textContent = 'Starting WhatsApp Web…';
      try {
        await api('/api/whatsapp/session/start', { method: 'POST', body: JSON.stringify({ phone }) });
        const data = await api('/api/settings');
        settings = data.settings || settings;
        pollWhatsAppRepair();
        renderWhatsApp();
      } catch (e) {
        toast(e.message, true);
        if (statusEl) statusEl.textContent = e.message;
        startBtn.disabled = false;
        startBtn.classList.remove('is-loading');
        if (label) label.textContent = 'Continue';
      }
    };
  }
  const cancelInline = document.getElementById('wa-login-cancel-inline');
  if (cancelInline) {
    cancelInline.onclick = async () => {
      try {
        await api('/api/whatsapp/session/cancel', { method: 'POST', body: '{}' });
        hideWaCodeModal();
        const data = await api('/api/settings');
        settings = data.settings || settings;
        renderWhatsApp();
      } catch (e) {
        toast(e.message, true);
      }
    };
  }
}

function pollWhatsAppRepair() {
  if (waRepairPoll) clearInterval(waRepairPoll);
  let n = 0;
  waRepairPoll = setInterval(async () => {
    n += 1;
    if (n > 120) {
      clearInterval(waRepairPoll);
      waRepairPoll = null;
      return;
    }
    try {
      const data = await api('/api/whatsapp/session');
      const st = data.repair?.status;
      const err = data.repair?.error || '';
      const masked = data.repair?.phoneMasked || '';
      const linkCode = data.repair?.linkCode || '';
      const qrDataUrl = data.repair?.qrDataUrl || '';
      const statusEl = document.getElementById('wa-login-status');
      if (statusEl && isWaLoginActive(st) && !isWaModalPhase(st)) statusEl.textContent = waStatusLabel(st);
      // Connected first — never keep painting QR after sessionOk/done
      if (data.sessionOk || st === 'done') {
        clearInterval(waRepairPoll);
        waRepairPoll = null;
        hideWaCodeModal();
        const s = await api('/api/settings');
        settings = s.settings || settings;
        toast('WhatsApp Web connected');
        if (page === 'whatsapp') renderWhatsApp();
        return;
      }
      const modalEl = document.getElementById('wa-code-modal');
      const modalOpen = modalEl && !modalEl.classList.contains('hidden');
      if (isWaModalPhase(st) && !waCodeModalDismissed) {
        if (!modalOpen) {
          openWaCodeModal({ phoneMasked: masked, linkCode, qrDataUrl, status: st, error: err });
          if (page === 'whatsapp' && st !== waRepairLastStatus) {
            waRepairLastStatus = st;
            const s = await api('/api/settings');
            settings = s.settings || settings;
            renderWhatsApp();
          }
        } else {
          paintWaModalPanels({ status: st, linkCode, qrDataUrl, phoneMasked: masked, error: err });
        }
      }
      if (st === 'error' || st === 'cancelled' || st === 'idle' || !isWaLoginActive(st)) {
        clearInterval(waRepairPoll);
        waRepairPoll = null;
        hideWaCodeModal();
        const s = await api('/api/settings');
        settings = s.settings || settings;
        if (page === 'whatsapp') renderWhatsApp();
        if (st === 'error') toast(err || 'WhatsApp login failed', true);
      } else {
        waRepairLastStatus = st || waRepairLastStatus;
      }
    } catch {
      /* ignore */
    }
  }, 2000);
}

function renderEmail() {
  touchRecentChannel('email');
  const s = settings || {};
  const g = s.gmail || {};
  const connected = Boolean(g.connected);
  const oauthOk = g.oauthConfigured !== false;
  setPageHeader('Email', 'Connect Gmail to send from your Google account');
  titleEl.title = 'Email channel';

  const channelStrip = `<div class="li-channel-strip">
      <div class="li-channel-strip-copy">
        <strong>Channel</strong>
        <span class="muted">Contact only — Gmail send (outreach pipeline next)</span>
        ${s.channels?.email ? '<span class="badge">on</span>' : '<span class="badge off">off</span>'}
      </div>
      ${switchEl('ch-email', !!s.channels?.email && connected, 'Enable Email channel')}
    </div>`;

  const sessionCard = connected
    ? `<div class="card li-session-card li-session-active" title="Gmail connected">
        <div class="li-session-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.email}</span>
          <div class="li-session-head-text">
            <h3>Gmail <span class="badge">Connected</span></h3>
            <p class="muted card-lead">${escapeHtml(g.email || 'Google account')}${g.connectedAt ? ` · since ${escapeHtml(g.connectedAt)}` : ''}</p>
          </div>
        </div>
        ${channelStrip}
        <div class="row section-actions" style="margin-top:12px">
          <button type="button" class="btn ghost" id="btn-gmail-disconnect">Disconnect</button>
        </div>
      </div>`
    : `<div class="card li-session-card" title="Connect Gmail">
        <div class="li-session-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.email}</span>
          <div class="li-session-head-text">
            <h3>Gmail <span class="badge off">Not connected</span></h3>
            <p class="muted card-lead">Sign in with Google on this dashboard. HALO only requests send access (gmail.send) and your email address.</p>
          </div>
        </div>
        ${channelStrip}
        <div class="row section-actions" style="margin-top:12px">
          <button type="button" class="btn primary" id="btn-gmail-connect" ${oauthOk ? '' : 'disabled'}>
            ${ICONS.google || ''} Connect Google
          </button>
        </div>
        ${oauthOk ? '' : '<p class="muted" style="margin-top:8px">Owner must set GOOGLE_OAUTH_CLIENT_ID / GOOGLE_OAUTH_CLIENT_SECRET and PUBLIC_DASHBOARD_URL on the VPS first.</p>'}
      </div>`;

  view.innerHTML = `<div class="li-page">${sessionCard}</div>`;
  bindSwitchAutosave();

  const connectBtn = document.getElementById('btn-gmail-connect');
  if (connectBtn) {
    connectBtn.onclick = () => {
      window.location.href = '/api/email/google/start?redirect=1';
    };
  }
  const disconnectBtn = document.getElementById('btn-gmail-disconnect');
  if (disconnectBtn) {
    disconnectBtn.onclick = async () => {
      disconnectBtn.disabled = true;
      try {
        await api('/api/email/google/disconnect', { method: 'POST', body: '{}' });
        const data = await api('/api/settings');
        settings = data.settings || settings;
        toast('Gmail disconnected');
        renderEmail();
      } catch (e) {
        toast(e.message || 'Disconnect failed', true);
        disconnectBtn.disabled = false;
      }
    };
  }
}

function secretBlockHtml(it) {
  const shown = revealed[it.key];
  const display = shown ? shown : it.secret ? it.masked || (it.set ? '••••••••' : '—') : it.value || '—';
  const problemCls = it.problem ? 'secret-block--problem' : '';
  return `<div class="secret-block ${problemCls}" data-key="${escapeAttr(it.key)}">
    <div class="secret-head">
      <div class="key" title="${escapeAttr(it.label)}">${escapeHtml(it.label)}${it.required ? ' <span class="req-star" title="Required">*</span>' : ''}</div>
      <div class="row secret-actions">
        ${it.secret ? `<button type="button" class="btn ghost btn-sm" data-reveal="${escapeAttr(it.key)}" title="Show or hide secret">${shown ? 'Hide' : 'Show'}</button>
           <button type="button" class="btn ghost btn-sm" data-copy="${escapeAttr(it.key)}" title="Copy secret">Copy</button>` : ''}
        <button type="button" class="btn danger btn-sm" data-remove="${escapeAttr(it.key)}" title="Remove on Save">Remove</button>
      </div>
    </div>
    ${it.problem ? `<div class="secret-problem">${escapeHtml(it.problem)}</div>` : ''}
    <div class="val">${escapeHtml(display)}</div>
    <label class="field" title="Set new value for ${escapeAttr(it.key)}">
      <input type="${it.secret ? 'password' : 'text'}" data-set="${escapeAttr(it.key)}" placeholder="New value" autocomplete="off" />
    </label>
  </div>`;
}

/** Curated models — grouped for dropdowns (Google → OpenAI → Claude → Other). */
const MODEL_GROUP_GOOGLE_GEMINI = {
  label: 'Google Gemini',
  options: [
    { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro — best quality' },
    { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash — recommended' },
    { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash Lite — fast / cheap' },
    { id: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
    { id: 'gemini-2.0-flash-lite', label: 'Gemini 2.0 Flash Lite — extract' },
    { id: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
    { id: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash' },
    { id: 'gemini-1.5-flash-8b', label: 'Gemini 1.5 Flash 8B' },
  ],
};

const MODEL_GROUP_GOOGLE_OR = {
  label: 'Google',
  options: [
    { id: 'google/gemini-2.5-pro', label: 'Gemini 2.5 Pro' },
    { id: 'google/gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
    { id: 'google/gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash Lite' },
    { id: 'google/gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
    { id: 'google/gemini-2.0-flash-lite', label: 'Gemini 2.0 Flash Lite' },
    { id: 'google/gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
    { id: 'google/gemini-1.5-flash', label: 'Gemini 1.5 Flash' },
    { id: 'google/gemini-3.7-flash', label: 'Gemini 3.7 Flash' },
  ],
};

const MODEL_GROUP_OPENAI_OR = {
  label: 'OpenAI',
  options: [
    { id: 'openai/gpt-4o', label: 'GPT-4o' },
    { id: 'openai/gpt-4o-mini', label: 'GPT-4o mini — recommended' },
    { id: 'openai/gpt-4-turbo', label: 'GPT-4 Turbo' },
    { id: 'openai/o3-mini', label: 'o3-mini' },
    { id: 'openai/o1-mini', label: 'o1-mini' },
    { id: 'openai/gpt-4.1-mini', label: 'GPT-4.1 mini' },
    { id: 'openai/gpt-4.1-nano', label: 'GPT-4.1 nano' },
  ],
};

const MODEL_GROUP_CLAUDE_OR = {
  label: 'Anthropic Claude',
  options: [
    { id: 'anthropic/claude-sonnet-4', label: 'Claude Sonnet 4' },
    { id: 'anthropic/claude-3.5-sonnet', label: 'Claude 3.5 Sonnet' },
    { id: 'anthropic/claude-3.5-haiku', label: 'Claude 3.5 Haiku' },
    { id: 'anthropic/claude-3-opus', label: 'Claude 3 Opus' },
    { id: 'anthropic/claude-3-haiku', label: 'Claude 3 Haiku — natural tone' },
  ],
};

const MODEL_GROUP_OTHER_OR = {
  label: 'Other',
  options: [
    { id: 'deepseek/deepseek-v3.2', label: 'DeepSeek V3.2' },
    { id: 'deepseek/deepseek-chat', label: 'DeepSeek Chat' },
    { id: 'deepseek/deepseek-v4-flash', label: 'DeepSeek V4 Flash — cheapest' },
    { id: 'meta-llama/llama-3.3-70b-instruct', label: 'Llama 3.3 70B' },
    { id: 'qwen/qwen-2.5-72b-instruct', label: 'Qwen 2.5 72B' },
    { id: 'qwen/qwen3.7-flash', label: 'Qwen 3.7 Flash' },
    { id: 'mistralai/mistral-large', label: 'Mistral Large' },
  ],
};

const GEMINI_MODEL_GROUPS = [MODEL_GROUP_GOOGLE_GEMINI];
const COHERE_MODEL_GROUPS = [
  {
    label: 'Cohere',
    options: [
      { id: 'command-a-03-2025', label: 'command-a-03-2025 — recommended' },
      { id: 'command-r-plus', label: 'command-r-plus' },
      { id: 'command-r', label: 'command-r' },
      { id: 'command-r7b-12-2024', label: 'command-r7b-12-2024' },
      { id: 'command-light', label: 'command-light' },
    ],
  },
];
const FALLBACK_MODEL_GROUPS = [
  MODEL_GROUP_GOOGLE_OR,
  MODEL_GROUP_OPENAI_OR,
  MODEL_GROUP_CLAUDE_OR,
  MODEL_GROUP_OTHER_OR,
];

const APIFY_DEFAULT_ACTOR = 'apimaestro~linkedin-profile-detail';

function apifyActorStoreUrl(actorId = APIFY_DEFAULT_ACTOR) {
  const raw = String(actorId || APIFY_DEFAULT_ACTOR).trim();
  const slug = raw.includes('~') ? raw.replace('~', '/') : raw.replace('/', '~').replace('~', '/');
  if (slug.includes('/')) {
    const [user, name] = slug.split('/');
    return `https://apify.com/${user}/${name}`;
  }
  return `https://apify.com/store`;
}

function flattenModelGroups(groups) {
  return groups.flatMap((g) => g.options);
}

function modelSelectHtml(dataSet, current, groups, fallbackId) {
  const flat = flattenModelGroups(groups);
  const cur = (current || '').trim() || fallbackId || flat[0]?.id || '';
  const known = flat.some((o) => o.id === cur);
  const grouped = groups
    .map(
      (g) =>
        `<optgroup label="${escapeAttr(g.label)}">${g.options
          .map(
            (o) =>
              `<option value="${escapeAttr(o.id)}"${o.id === cur ? ' selected' : ''}>${escapeHtml(o.label)}</option>`
          )
          .join('')}</optgroup>`
    )
    .join('');
  const custom = !known && cur
    ? `<option value="${escapeAttr(cur)}" selected>${escapeHtml(cur)} (current)</option>`
    : '';
  return `<select class="llm-model-select" data-set="${escapeAttr(dataSet)}" title="Choose model">${custom}${grouped}</select>`;
}

const LLM_ROLE_ICONS = {
  researcher:
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M14.5 14.5L20 20"/></svg>',
  copywriter:
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 20h4l10-10-4-4L4 16v4z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M13 6l4 4"/></svg>',
  inspector:
    '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="6" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M9 12h6"/></svg>',
};

const INTEGRATION_GROUP_INTRO = {
  Telegram:
    'Optional push alerts on your phone — uses the shared WAFFi Telegram bot (no bot setup on your side).',
};

function llmInfoIcon(hint) {
  return `<span class="llm-info" tabindex="0" title="${escapeAttr(hint)}" aria-label="${escapeAttr(hint)}">
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z"/></svg>
  </span>`;
}

function llmWarnIcon(title) {
  return `<span class="llm-role-warn" title="${escapeAttr(title)}" aria-label="${escapeAttr(title)}">
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor"/>
      <path fill="#fff" d="M12 7.25a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1zm0 9.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/>
    </svg>
  </span>`;
}

function llmKeyField(api, label = 'API key') {
  if (!api) return '';
  const val = revealed[api.key] != null ? revealed[api.key] : '';
  const visible = Boolean(secretVisible[api.key]);
  const eyeOpen =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-2.5A2.5 2.5 0 1 0 12 9a2.5 2.5 0 0 0 0 5z"/></svg>';
  const eyeOff =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M2.1 3.5 3.5 2.1 21.9 20.5 20.5 21.9l-3.1-3.1A12.4 12.4 0 0 1 12 19c-7 0-10-7-10-7a18.7 18.7 0 0 1 4.7-5.3L2.1 3.5zM12 7a5 5 0 0 1 4.9 4.1l-1.6-1.6A2.5 2.5 0 0 0 12.5 8L12 7zm9.3 5s-1.2 2.8-3.7 4.6l-1.5-1.5A12 12 0 0 0 20.3 12H21.3z"/></svg>';
  const copyIcon =
    '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>';
  return `<label class="field llm-key-field" title="${escapeAttr(api.label)}">${label}
    <div class="llm-input-row">
      <input
        type="${visible ? 'text' : 'password'}"
        data-set="${escapeAttr(api.key)}"
        data-llm-secret="1"
        ${api.set ? 'data-llm-needs-hydrate="1"' : ''}
        value="${escapeAttr(val)}"
        placeholder="${api.set && !val ? 'Key saved — paste to replace' : 'Paste API key'}"
        autocomplete="off"
        spellcheck="false"
      />
      <button type="button" class="btn ghost btn-sm llm-icon-btn" data-llm-reveal="${escapeAttr(api.key)}" title="${visible ? 'Hide key' : 'Show key'}" aria-label="${visible ? 'Hide key' : 'Show key'}">${visible ? eyeOff : eyeOpen}</button>
      <button type="button" class="btn ghost btn-sm llm-icon-btn" data-copy="${escapeAttr(api.key)}" title="Copy key" aria-label="Copy key">${copyIcon}</button>
    </div>
  </label>`;
}

const LLM_ROLE_DEFS = [
  {
    id: 'researcher',
    title: 'Researcher',
    hint: 'Reads lead profiles and threads. Extracts facts, pain points, and angles — never writes the final DM.',
    apiKey: 'GEMINI_API_KEY',
    modelKey: 'GEMINI_RESEARCHER_MODEL',
    modelGroups: GEMINI_MODEL_GROUPS,
    modelDefault: 'gemini-2.0-flash-lite',
    accent: 'researcher',
  },
  {
    id: 'copywriter',
    title: 'Copywriter',
    hint: 'Writes ice-breakers, replies, and follow-ups in your voice using the Researcher brief.',
    apiKey: 'GEMINI_API_KEY_2',
    modelKey: 'GEMINI_COPYWRITER_MODEL',
    modelGroups: GEMINI_MODEL_GROUPS,
    modelDefault: 'gemini-2.5-flash',
    accent: 'copywriter',
  },
  {
    id: 'inspector',
    title: 'Inspector',
    hint: 'Quality gate — checks tone, facts, and compliance before a message is sent.',
    apiKey: 'COHERE_API_KEY',
    modelKey: 'COHERE_MODEL',
    modelGroups: COHERE_MODEL_GROUPS,
    modelDefault: 'command-a-03-2025',
    accent: 'inspector',
  },
];

function renderLlmIntegrationsBody(items) {
  const byKey = Object.fromEntries(items.map((it) => [it.key, it]));
  const health = settings.brainLlmHealth || {};

  const rolesHtml = LLM_ROLE_DEFS.map((role) => {
    const api = byKey[role.apiKey];
    const model = byKey[role.modelKey];
    if (!api) return '';
    const runtimeFail = health[role.id]?.ok === false;
    const problem = api.problem || model?.problem || (runtimeFail ? health[role.id]?.error : null);
  return `<article class="llm-role-card llm-role-${role.accent}${problem ? ' llm-role-error' : ''}" data-llm-role="${role.id}">
      <header class="llm-role-head">
        <span class="llm-role-ico" aria-hidden="true">${LLM_ROLE_ICONS[role.id] || ''}</span>
        <div class="llm-role-head-copy">
          <h4 class="llm-role-title">${escapeHtml(role.title)} ${llmInfoIcon(role.hint)}</h4>
          <p class="llm-role-sub muted">API key + model</p>
        </div>
        ${problem ? llmWarnIcon(problem) : ''}
      </header>
      ${problem ? `<div class="secret-problem">${escapeHtml(problem)}</div>` : ''}
      ${llmKeyField(api)}
      <label class="field">Model
        ${modelSelectHtml(role.modelKey, model?.value, role.modelGroups, role.modelDefault)}
      </label>
    </article>`;
  }).join('');

  const fbKey = byKey.OPENROUTER_API_KEY;
  const fbModel = byKey.OPENROUTER_FALLBACK_MODEL;
  const fallbackHtml =
    fbKey && fbModel
      ? `<article class="llm-role-card llm-role-fallback">
      <header class="llm-role-head">
        <div class="llm-role-head-copy">
          <h4 class="llm-role-title">Shared fallback ${llmInfoIcon('Optional. If any brain role fails, H.A.L.O. retries once with this API key and model.')}</h4>
          <p class="llm-role-sub muted">Optional backup model</p>
        </div>
      </header>
      ${llmKeyField(fbKey, 'Fallback API key')}
      <label class="field">Fallback model
        ${modelSelectHtml('OPENROUTER_FALLBACK_MODEL', fbModel.value, FALLBACK_MODEL_GROUPS, 'google/gemini-2.5-flash')}
      </label>
    </article>`
      : '';

  const hiddenKeys = new Set([
    ...LLM_ROLE_DEFS.flatMap((r) => [r.apiKey, r.modelKey]),
    'OPENROUTER_API_KEY',
    'OPENROUTER_FALLBACK_MODEL',
  ]);
  const extras = items.filter((it) => !hiddenKeys.has(it.key));

  return `<p class="llm-intro muted">Paste each role’s API key — it stays in the field (hidden as dots). Show or copy with the icons. Apify enrich &amp; CRM hosting are included.</p>
    <div class="llm-roles-stack">${rolesHtml}</div>
    ${fallbackHtml}
    ${extras.length ? `<div class="llm-extras">${extras.map(secretBlockHtml).join('')}</div>` : ''}`;
}

async function hydrateLlmSecretsInView(root = view) {
  const inputs = [...root.querySelectorAll('input[data-llm-secret][data-llm-needs-hydrate][data-set]')];
  if (!inputs.length) return;
  await Promise.all(
    inputs.map(async (input) => {
      const key = input.dataset.set;
      if (!key) return;
      if (revealed[key] != null && revealed[key] !== '') {
        if (!input.value) input.value = revealed[key];
        input.removeAttribute('data-llm-needs-hydrate');
        return;
      }
      if (input.value) {
        revealed[key] = input.value;
        input.removeAttribute('data-llm-needs-hydrate');
        return;
      }
      try {
        const data = await api('/api/secrets/reveal', { method: 'POST', body: JSON.stringify({ key }) });
        const val = data.value || '';
        if (!val) return;
        revealed[key] = val;
        input.value = val;
        input.type = secretVisible[key] ? 'text' : 'password';
        input.placeholder = 'Paste API key';
        input.removeAttribute('data-llm-needs-hydrate');
      } catch {
        /* leave placeholder — user can paste */
      }
    })
  );
}

function renderSupabaseKeepaliveBlock() {
  const ka = settings.supabaseKeepalive;
  if (!ka || ka.reason === 'not_supabase') return '';

  const reasonLabels = {
    agent_covers_crm: 'Agent touches CRM often enough — no wake pings needed.',
    agent_container_stopped: 'linkedin-agent is stopped — wake pings keep Supabase awake.',
    linkedin_channel_off: 'LinkedIn channel is off — automation will not hit Supabase.',
    outreach_paused: 'Outreach is paused — automation will not hit Supabase.',
    both_stages_off: 'Both stages are off — automation will not hit Supabase.',
    both_intervals_over_week: 'Both stage intervals are longer than 7 days.',
    stage_a_interval_over_week: 'Stage A interval is longer than 7 days.',
    stage_b_interval_over_week: 'Stage B interval is longer than 7 days.',
    crm_idle: 'No reliable CRM traffic — wake pings active.',
  };
  const reasonText = reasonLabels[ka.reason] || '';

  if (!ka.active) {
    return `<div class="sc-keepalive sc-keepalive-idle muted">
      <p class="sc-keepalive-title">Pause guard</p>
      <p class="sc-keepalive-desc">${escapeHtml(reasonText)}</p>
    </div>`;
  }

  const lastPing = ka.lastPingAt
    ? `Last wake ping: ${new Date(ka.lastPingAt).toLocaleString('en-US')}${ka.lastOk === false ? ' (failed)' : ''}`
    : 'No wake ping yet';
  const nextDue =
    ka.nextPingDue === 'soon'
      ? 'Next ping: soon'
      : ka.nextPingDue
        ? `Next ping: ${new Date(ka.nextPingDue).toLocaleString('en-US')}`
        : '';
  const errLine = ka.lastError ? `<p class="sc-keepalive-err">${escapeHtml(ka.lastError)}</p>` : '';
  const busyLine = ka.automationBusy
    ? '<p class="sc-keepalive-busy muted">Deferred while automation is running.</p>'
    : '';

  return `<div class="sc-keepalive sc-keepalive-active">
    <p class="sc-keepalive-title"><span class="sc-keepalive-dot"></span> Pause guard active</p>
    <p class="sc-keepalive-desc">Free-tier Supabase pauses after ~7 days without traffic. The dashboard process (not your browser tab) sends a read-only ping every ${ka.intervalDays} days when stages are off or the agent container is stopped — closing cabinet tabs does not stop it.</p>
    <p class="sc-keepalive-meta muted">${escapeHtml(reasonText)}</p>
    <p class="sc-keepalive-meta muted">${escapeHtml(lastPing)}${nextDue ? ` · ${escapeHtml(nextDue)}` : ''}</p>
    ${errLine}
    ${busyLine}
  </div>`;
}

function renderSupabaseIntegrationsBody(items) {
  const configured = settings.crmBackend === 'supabase' && settings.notionConfigured;
  const connectBtn = configured
    ? `<button type="button" class="btn btn-supabase" id="btn-supabase-connect-open" disabled aria-disabled="true" title="CRM already connected">${ICONS.supabase}<span>Connect Supabase</span></button>`
    : `<button type="button" class="btn btn-supabase" id="btn-supabase-connect-open">${ICONS.supabase}<span>Connect Supabase</span></button>`;
  const steps = configured
    ? `<p class="integ-group-intro muted">CRM connected. To rotate keys, edit credentials below and click <strong>Save</strong>.</p>`
    : `<p class="integ-group-intro muted">One wizard covers everything: create the <code>leads</code> table (SQL), paste Project URL + service_role, then Connect CRM. Skipping the SQL step will fail until you run it.</p>`;

  return `<div class="sc-inline-setup">
    ${steps}
    <div class="row section-actions sc-setup-actions">
      ${connectBtn}
    </div>
    ${configured ? '<p class="sc-connected-pill"><span class="sc-connected-dot"></span> Connected</p>' : ''}
    ${configured ? renderSupabaseKeepaliveBlock() : ''}
    <details class="nc-manual-advanced">
      <summary class="muted">Advanced — edit credentials manually (requires Save)</summary>
      <div class="nc-manual-fields">${items.map(secretBlockHtml).join('')}</div>
    </details>
  </div>`;
}

function renderTelegramIntegrationsBody(items) {
  const tg = settings.telegram || {};
  const botUrl = tg.waffiBotUrl || 'https://t.me/notioncalen_bot';
  const botUser = tg.waffiBotUsername || 'notioncalen_bot';
  const botPhoto = tg.botPhotoUrl || '/api/telegram/bot-avatar';
  const botPhotoFallback = tg.botPhotoFallback || '/waffi-telegram-bot.png';
  const chatVal = tg.notifyChat || '';
  const byKey = Object.fromEntries(items.map((it) => [it.key, it]));
  const chatMeta = byKey.TELEGRAM_NOTIFY_CHAT;

  return `<div class="tg-setup">
    <p class="integ-group-intro muted">${INTEGRATION_GROUP_INTRO.Telegram}</p>
    <ol class="tg-setup-steps">
      <li>Open the WAFFi bot in Telegram and tap <strong>Start</strong> — it will reply with your Chat ID.</li>
    </ol>
    <div class="tg-bot-tile">
      <div class="tg-bot-tile-main">
        <img class="tg-bot-avatar" src="${escapeAttr(botPhoto)}" width="48" height="48" alt="" onerror="this.onerror=null;this.src='${escapeAttr(botPhotoFallback)}'" />
        <div class="tg-bot-meta">
          <div class="tg-bot-name">WAFFi</div>
          <div class="tg-bot-handle">@${escapeHtml(botUser)}</div>
        </div>
      </div>
      <a class="tg-bot-open" href="${escapeAttr(botUrl)}" target="_blank" rel="noopener noreferrer">Open in Telegram</a>
    </div>
    <ol class="tg-setup-steps tg-setup-steps-second" start="2">
      <li>Paste your Chat ID below and click <strong>Save</strong> in the top bar.</li>
    </ol>
    <label class="field tg-chat-field" title="Telegram Chat ID">
      <span class="field-label">Chat ID</span>
      <input type="text" data-set="TELEGRAM_NOTIFY_CHAT" placeholder="e.g. 123456789" value="${escapeAttr(chatVal)}" autocomplete="off" inputmode="numeric" />
      <span class="field-hint tg-chat-hint">The bot sent this number to you in Telegram right after Start.</span>
    </label>
    ${chatMeta?.problem ? `<div class="secret-problem">${escapeHtml(chatMeta.problem)}</div>` : ''}
    ${chatVal ? '<p class="tg-connected-pill"><span class="sc-connected-dot"></span> Notifications connected</p>' : ''}
  </div>`;
}

function profileTileFromHash() {
  const hash = (location.hash || '').replace(/^#/, '');
  if (hash === 'integrations' || hash === 'profile-integrations') return 'integrations';
  if (hash === 'billing' || hash === 'profile-billing') return 'billing';
  if (hash === 'general' || hash === 'profile-general') return 'general';
  if (hash === 'admin' || hash === 'profile-admin') return 'admin';
  return '';
}

function getHaloTheme() {
  try {
    return localStorage.getItem('halo_theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function applyHaloTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  document.documentElement.style.colorScheme = next;
  try {
    localStorage.setItem('halo_theme', next);
  } catch {
    /* ignore */
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = next === 'light' ? '#f2f4f7' : '#090b0e';
  const btn = document.getElementById('btn-theme-toggle');
  if (btn) {
    const light = next === 'light';
    btn.dataset.theme = next;
    btn.title = light ? 'Switch to dark theme' : 'Switch to light theme';
    btn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    btn.innerHTML = light ? THEME_ICON_MOON : THEME_ICON_SUN;
  }
  if (analyticsState?.series && document.getElementById('analytics-plot')) {
    drawAnalyticsChart(analyticsState.series);
  }
}

const THEME_ICON_SUN =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor"/><path fill="currentColor" d="M12 2.5a1 1 0 0 1 1 1V5a1 1 0 1 1-2 0V3.5a1 1 0 0 1 1-1zm0 15a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0V18.5a1 1 0 0 1 1-1zM3.5 11a1 1 0 0 1 1-1H6a1 1 0 1 1 0 2H4.5a1 1 0 0 1-1-1zm13.5 0a1 1 0 0 1 1-1H19.5a1 1 0 1 1 0 2H18a1 1 0 0 1-1-1zM5.99 5.99a1 1 0 0 1 1.41 0L8.5 7.09A1 1 0 1 1 7.09 8.5L5.99 7.4a1 1 0 0 1 0-1.41zm9.51 9.51a1 1 0 0 1 1.41 0l1.1 1.1a1 1 0 1 1-1.41 1.41l-1.1-1.1a1 1 0 0 1 0-1.41zM18.01 5.99a1 1 0 0 1 0 1.41L16.91 8.5A1 1 0 1 1 15.5 7.09l1.1-1.1a1 1 0 0 1 1.41 0zM8.5 15.5a1 1 0 0 1 0 1.41l-1.1 1.1a1 1 0 1 1-1.41-1.41l1.1-1.1a1 1 0 0 1 1.41 0z"/></svg>';
const THEME_ICON_MOON =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20.2 14.6A8.2 8.2 0 0 1 9.4 3.8a1 1 0 0 0-1.3-1.2A10 10 0 1 0 21.4 15.9a1 1 0 0 0-1.2-1.3z"/></svg>';

function themeToggleBtnHtml() {
  const light = getHaloTheme() === 'light';
  return `<button type="button" class="theme-icon-btn" id="btn-theme-toggle" data-theme="${light ? 'light' : 'dark'}" title="${light ? 'Switch to dark theme' : 'Switch to light theme'}" aria-label="${light ? 'Switch to dark theme' : 'Switch to light theme'}">${light ? THEME_ICON_MOON : THEME_ICON_SUN}</button>`;
}

function openProfileSection(id) {
  openProfileTile = id || '';
  if (id) location.hash = `profile-${id}`;
  else if (/^#?(profile-)?(general|integrations|billing|admin)$/.test(location.hash || '')) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  renderProfile();
}

function billingPlansMarkup({ status, leads, limit, trialEnded }) {
  const statusLabel = formatAdminSubStatus(status);
  const leadLine =
    status === 'active'
      ? `${leads} leads · paid`
      : `${leads}/${limit} trial${trialEnded ? ' · ended' : ''}`;

  const cards = HALO_BILLING_PLANS.map((plan) => {
    const highlight = plan.features[1] || plan.features[0] || '';
    const feats = plan.features
      .map((f) => `<li><span class="bill-ck" aria-hidden="true">✓</span>${escapeHtml(f)}</li>`)
      .join('');
    return `<article class="bill-card${plan.popular ? ' bill-card-hot' : ''}" data-plan="${escapeAttr(plan.id)}">
      ${plan.badge ? `<div class="bill-badge">${escapeHtml(plan.badge)}</div>` : ''}
      <h3 class="bill-name">${escapeHtml(plan.name)}</h3>
      <div class="bill-price-row">
        <span class="bill-price">${escapeHtml(plan.price)}</span>
        <span class="bill-period muted">/mo</span>
      </div>
      <p class="bill-highlight muted">${escapeHtml(highlight)}</p>
      <details class="bill-details">
        <summary>Details</summary>
        <ul class="bill-feats">${feats}</ul>
      </details>
      <button type="button" class="btn${plan.popular ? '' : ' ghost'} bill-cta" data-plan-cta="${escapeAttr(plan.id)}" title="Choose ${escapeAttr(plan.name)}">
        Choose
      </button>
    </article>`;
  }).join('');

  return `
    <div class="bill-wrap">
      <div class="bill-status-bar">
        <div class="bill-status-value">
          <span class="admin-pill admin-pill-${escapeAttr(String(status || 'trial').toLowerCase())}">${escapeHtml(statusLabel)}</span>
          <span class="muted">${escapeHtml(leadLine)}</span>
        </div>
        <button type="button" class="btn ghost btn-sm" id="btn-stripe-portal" title="Stripe Customer Portal">Manage</button>
      </div>
      <div class="bill-grid">${cards}</div>
      <details class="bill-meta">
        <summary>Trial &amp; billing notes</summary>
        <p>Trial: 14 days · Growth features · up to 100 leads · no card. After trial, sending pauses until you subscribe.</p>
        <p id="stripe-billing-hint" class="muted">Checkout wires to Stripe next. Manage works once Stripe is configured.</p>
      </details>
      <button type="button" class="btn hidden" id="btn-stripe-checkout" aria-hidden="true">Subscribe</button>
    </div>`;
}

function renderProfile() {
  const section = openProfileTile || profileTileFromHash();
  openProfileTile = section;
  const titles = {
    general: ['General', 'Account details for this cabinet'],
    integrations: ['Integrations', 'API keys, LLM, Telegram'],
    billing: ['Billing', 'Plans & subscription'],
    admin: ['Admin', 'HALO cabinets, leads, and support inbox'],
  };
  if (section && titles[section]) setPageHeader(titles[section][0], titles[section][1]);
  else setPageHeader('Settings', 'Account, billing, and integrations');
  titleEl.title = section && titles[section] ? titles[section][1] : 'Account, billing, and integrations';
  view.innerHTML = `<div class="card"><p class="muted">Loading account…</p></div>`;
  fetch('/api/auth/me', { credentials: 'same-origin' })
    .then((r) => r.json())
    .then((me) => {
      if (!me?.ok) {
        view.innerHTML = `<div class="card"><p class="muted">Sign in required. <a href="/login.html">Sign in</a></p></div>`;
        return;
      }
      const t = me.tenant || {};
      const limit = t.trialLeadLimit || 50;
      const leads = me.leadCount || 0;
      const status = t.subscriptionStatus || 'trial';
      const trialEnded = me.trialEnded === true;
      const integProblem = settings?.integrationsHasProblem === true;
      const displayName = String(t.displayName || '').trim();
      const showAdmin = me.isWaffiAdmin === true;

      const backBtn = `
        <button type="button" class="profile-back" id="btn-profile-back" aria-label="Back to Settings">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M14.7 6.3a1 1 0 0 1 0 1.4L10.4 12l4.3 4.3a1 1 0 1 1-1.4 1.4l-5-5a1 1 0 0 1 0-1.4l5-5a1 1 0 0 1 1.4 0z"/></svg>
          <span>Back to Settings</span>
        </button>`;

      const wireBillingAndLogout = () => {
        document.getElementById('btn-stripe-checkout')?.addEventListener('click', async () => {
          try {
            const data = await api('/api/billing/checkout', { method: 'POST', body: '{}' });
            if (data.url) location.href = data.url;
            else toast(data.error || 'Stripe not configured', true);
          } catch (e) {
            toast(e.message, true);
          }
        });
        document.getElementById('btn-stripe-portal')?.addEventListener('click', async () => {
          try {
            const data = await api('/api/billing/portal', { method: 'POST', body: '{}' });
            if (data.url) location.href = data.url;
            else toast(data.error || 'Stripe not configured', true);
          } catch (e) {
            toast(e.message, true);
          }
        });
        document.querySelectorAll('[data-plan-cta]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const plan = btn.getAttribute('data-plan-cta') || 'growth';
            toast(`“${plan}” checkout wires next — Stripe multi-price coming soon.`, false, 4500);
          });
        });
        document.getElementById('btn-logout-cabinet')?.addEventListener('click', async () => {
          await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
          location.href = '/login.html';
        });
        api('/api/billing/status')
          .then((st) => {
            const hint = document.getElementById('stripe-billing-hint');
            if (!hint) return;
            hint.textContent = st.configured
              ? 'Stripe ready — Manage opens the portal.'
              : 'Stripe not configured yet.';
          })
          .catch(() => {});
      };

      if (section === 'general' || section === 'integrations' || section === 'billing' || section === 'admin') {
        if (section === 'admin' && !showAdmin) {
          view.innerHTML = `<div class="card"><p class="muted">Admin is only available on the WAFFi cabinet.</p></div>`;
          return;
        }
        const generalBody = `
          <div class="grid-2" style="gap:12px">
            <div><span class="muted">Name</span><div>${escapeHtml(displayName || '—')}</div></div>
            <div><span class="muted">Email</span><div>${escapeHtml(t.email || '')}</div></div>
            <div><span class="muted">Company</span><div>${escapeHtml(t.company || '—')}</div></div>
            <div><span class="muted">Workspace</span><div><code>${escapeHtml(t.workspaceId || '')}</code></div></div>
            <div><span class="muted">Role</span><div>${escapeHtml(t.role || 'user')}</div></div>
          </div>
          <div class="theme-toggle-row" style="margin-top:18px;padding-top:16px;border-top:1px solid var(--line)">
            <div class="tile-compact-head" style="margin:0">
              <div>
                <h3 style="margin:0;font-size:0.95rem">Appearance</h3>
                <p class="hint" style="margin:4px 0 0">Dashboard color theme</p>
              </div>
              ${themeToggleBtnHtml()}
            </div>
          </div>
          <div style="margin-top:16px">
            <button type="button" class="btn ghost" id="btn-logout-cabinet">Sign out of cabinet</button>
          </div>`;
        const billingBody = billingPlansMarkup({ status, leads, limit, trialEnded });
        const body =
          section === 'general'
            ? generalBody
            : section === 'billing'
              ? billingBody
              : section === 'admin'
                ? `<div id="profile-admin-body"><p class="muted">Loading cabinets…</p></div>`
                : `<div id="profile-integrations-body" class="profile-integrations-page"></div>`;
        const wide = section === 'integrations' || section === 'admin' || section === 'billing';
        view.innerHTML = `
          <div class="profile-page${wide ? ' profile-page-wide' : ''}">
            ${backBtn}
            <div class="profile-page-card card${wide ? ' profile-page-card-flush' : ''}${section === 'billing' ? ' bill-page-card' : ''}">${body}</div>
          </div>`;
        document.getElementById('btn-profile-back')?.addEventListener('click', () => openProfileSection(''));
        if (section === 'integrations') {
          const host = document.getElementById('profile-integrations-body');
          if (host) {
            host.innerHTML = buildIntegrationsMarkup();
            wireIntegrationsUi(host);
          }
        } else if (section === 'admin') {
          renderAdminPanel(document.getElementById('profile-admin-body'));
        } else {
          wireBillingAndLogout();
          const themeBtn = document.getElementById('btn-theme-toggle');
          if (themeBtn) {
            themeBtn.onclick = () => {
              const next = getHaloTheme() === 'light' ? 'dark' : 'light';
              applyHaloTheme(next);
              toast(next === 'light' ? 'Light theme on' : 'Dark theme on');
            };
          }
        }
        return;
      }

      const tileBtn = (id, label, icon, hint, extraWarn = false) => {
        const warn =
          (id === 'integrations' && integProblem) || extraWarn
            ? `<span class="integ-warn profile-tile-warn" title="Needs attention"><svg class="integ-warn-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path fill="#fff" d="M12 7.25a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1zm0 9.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg></span>`
            : '';
        return `
        <button type="button" class="profile-tile profile-tile-link" data-profile-tile="${id}">
          <span class="profile-tile-ico" aria-hidden="true">${icon}</span>
          <span class="profile-tile-meta">
            <span class="profile-tile-title">${escapeHtml(label)}</span>
            <span class="profile-tile-hint muted">${escapeHtml(hint)}</span>
          </span>
          ${warn}
          <span class="profile-tile-chevron" aria-hidden="true"></span>
        </button>`;
      };

      view.innerHTML = `
        <div class="profile-tiles" id="profile-tiles">
          ${tileBtn('general', 'General', ICONS.general, 'Account details for this cabinet')}
          ${tileBtn('integrations', 'Integrations', ICONS.integrations, 'API keys, LLM, Telegram')}
          ${tileBtn('billing', 'Billing', ICONS.billing, 'Plans, trial, and subscription')}
          ${showAdmin ? tileBtn('admin', 'Admin', ICONS.admin, 'Cabinets, leads, and support inbox') : ''}
        </div>`;

      view.querySelectorAll('[data-profile-tile]').forEach((el) => {
        el.addEventListener('click', () => openProfileSection(el.dataset.profileTile));
      });
    })
    .catch((e) => {
      view.innerHTML = `<div class="card"><p class="muted">${escapeHtml(e.message)}</p></div>`;
    });
}

let adminSelectedWs = '';
let adminPollTimer = null;
const adminSeenIds = new Set();

function stopAdminChatLive() {
  if (adminPollTimer) {
    clearInterval(adminPollTimer);
    adminPollTimer = null;
  }
}

function formatAdminSubStatus(status) {
  const s = String(status || 'trial').toLowerCase();
  if (s === 'active') return 'Active';
  if (s === 'past_due') return 'Past due';
  if (s === 'canceled') return 'Canceled';
  return 'Trial';
}

function wireAdminMessageDeletes(host) {
  if (!host) return;
  host.querySelectorAll('[data-admin-del-msg]').forEach((btn) => {
    if (btn.dataset.bound === '1') return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-admin-del-msg');
      if (!id) return;
      if (!window.confirm('Delete this message permanently from Supabase?')) return;
      try {
        await api(`/api/admin/support/messages/${encodeURIComponent(id)}`, { method: 'DELETE' });
        adminSeenIds.delete(id);
        btn.closest('.admin-msg-row')?.remove();
        if (host && !host.querySelector('.admin-msg-row')) {
          host.innerHTML = '<p class="support-empty">No messages yet in this cabinet thread.</p>';
        }
      } catch (err) {
        toast(err.message || 'Delete failed', true);
      }
    });
  });
}

function renderAdminMessages(host, messages) {
  if (!host) return;
  const list = Array.isArray(messages) ? messages : [];
  adminSeenIds.clear();
  list.forEach((m) => m?.id && adminSeenIds.add(m.id));
  if (!list.length) {
    host.innerHTML = '<p class="support-empty">No messages yet in this cabinet thread.</p>';
    return;
  }
  host.innerHTML = list.map((m) => adminMessageHtml(m)).join('');
  host.scrollTop = host.scrollHeight;
  wireAdminMessageDeletes(host);
}

function updateAdminDeleteButton() {
  const btn = document.getElementById('btn-admin-delete-cabinets');
  if (!btn) return;
  const n = document.querySelectorAll('#admin-list-browse input[data-admin-check]:checked').length;
  btn.classList.toggle('hidden', n === 0);
  btn.disabled = n === 0;
  btn.textContent = n ? `Delete selected (${n})` : 'Delete selected';
}

function showAdminCabinetList() {
  document.getElementById('admin-cabinet-list')?.classList.remove('is-focus-mode');
  adminSelectedWs = '';
  stopAdminChatLive();
  clearAdminPendingImage();
  const title = document.getElementById('admin-chat-title');
  const sub = document.getElementById('admin-chat-sub');
  const box = document.getElementById('admin-chat-messages');
  if (title) title.textContent = 'Select a cabinet';
  if (sub) sub.textContent = 'Open a user to view history and reply';
  if (box) box.innerHTML = '<p class="support-empty">Pick a cabinet on the left to open support chat.</p>';
}

function fillAdminFocusCard(meta = {}) {
  const host = document.getElementById('admin-focus-body');
  if (!host) return;
  host.innerHTML = `
    <h3>${escapeHtml(meta.displayName || meta.email || meta.workspaceId || 'Cabinet')}</h3>
    <div class="admin-focus-meta muted">${escapeHtml(meta.email || '—')}</div>
    <div class="admin-focus-meta"><code>${escapeHtml(meta.workspaceId || '')}</code></div>
    <div class="admin-focus-stats">
      <span class="admin-pill admin-pill-${escapeAttr(String(meta.subscriptionStatus || 'trial'))}">${escapeHtml(formatAdminSubStatus(meta.subscriptionStatus))}</span>
      <span class="admin-cabinet-leads">${Number(meta.leadCount) || 0} leads</span>
      ${meta.isDefault ? '<span class="muted">WAFFi</span>' : ''}
    </div>
    ${meta.problem ? `<div class="admin-problem">${escapeHtml(meta.problem)}</div>` : ''}
    ${
      meta.lastPreview
        ? `<div class="admin-cabinet-preview muted">Last: ${meta.lastPreview}</div>`
        : '<div class="muted" style="font-size:0.78rem">No messages yet</div>'
    }
  `;
}

function adminMessageHtml(m) {
  const who = m.author === 'support' ? 'You (support)' : 'User';
  const cls = m.author === 'support' ? 'support' : 'user';
  return `<div class="support-bubble ${cls} admin-msg-row" data-id="${escapeAttr(m.id || '')}">
    <button type="button" class="admin-msg-del" data-admin-del-msg="${escapeAttr(m.id || '')}" title="Delete message" aria-label="Delete message">×</button>
    ${supportMessageBodyHtml(m, adminSelectedWs)}
    <span class="s-meta">${escapeHtml(who)} · ${escapeHtml(formatSupportTime(m.createdAt))}</span>
  </div>`;
}

async function openAdminCabinetChat(workspaceId, meta = {}) {
  const ws = String(workspaceId || '').trim();
  if (!ws) return;
  adminSelectedWs = ws;
  document.getElementById('admin-cabinet-list')?.classList.add('is-focus-mode');
  fillAdminFocusCard(meta);
  const title = document.getElementById('admin-chat-title');
  const sub = document.getElementById('admin-chat-sub');
  const box = document.getElementById('admin-chat-messages');
  if (title) title.textContent = meta.displayName || meta.email || ws;
  if (sub) sub.textContent = `${meta.email || '—'} · ${ws}`;
  stopAdminChatLive();
  try {
    await api('/api/admin/support/mark-read', {
      method: 'POST',
      body: JSON.stringify({ workspaceId: ws }),
    });
  } catch {
    /* ignore */
  }
  try {
    const data = await api(`/api/support/messages?workspaceId=${encodeURIComponent(ws)}`);
    renderAdminMessages(box, data.messages || []);
  } catch (e) {
    if (box) box.innerHTML = `<p class="support-empty">${escapeHtml(e.message || 'Failed to load chat')}</p>`;
  }
  adminPollTimer = setInterval(async () => {
    if (!adminSelectedWs) return;
    try {
      const data = await api(`/api/support/messages?workspaceId=${encodeURIComponent(adminSelectedWs)}`);
      renderAdminMessages(box, data.messages || []);
    } catch {
      /* ignore */
    }
  }, 8000);
  document.getElementById('admin-chat-input')?.focus();
}

async function sendAdminChatMessage(e) {
  e?.preventDefault?.();
  const ws = adminSelectedWs;
  const input = document.getElementById('admin-chat-input');
  const body = String(input?.value || '').trim();
  const image = adminPendingImage
    ? { mime: adminPendingImage.mime, name: adminPendingImage.name, base64: adminPendingImage.base64 }
    : null;
  if (!ws || (!body && !image)) return;
  const btn = document.getElementById('btn-admin-send');
  if (btn) btn.disabled = true;
  try {
    const data = await api('/api/support/messages', {
      method: 'POST',
      body: JSON.stringify({ body, workspaceId: ws, image, asSupport: true }),
    });
    if (input) {
      input.value = '';
      resizeSupportInput(input);
    }
    clearAdminPendingImage();
    if (data.message) {
      const box = document.getElementById('admin-chat-messages');
      if (box && data.message.id && !adminSeenIds.has(data.message.id)) {
        adminSeenIds.add(data.message.id);
        const empty = box.querySelector('.support-empty');
        if (empty) empty.remove();
        box.insertAdjacentHTML('beforeend', adminMessageHtml(data.message));
        wireAdminMessageDeletes(box);
        box.scrollTop = box.scrollHeight;
      }
    }
  } catch (err) {
    toast(err.message || 'Send failed', true);
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function deleteSelectedAdminCabinets(host) {
  const checked = [...document.querySelectorAll('#admin-list-browse input[data-admin-check]:checked')];
  const ids = checked.map((el) => el.value).filter(Boolean);
  if (!ids.length) return;
  const labels = checked
    .map((el) => el.closest('.admin-cabinet-row')?.dataset?.name || el.value)
    .slice(0, 8)
    .join(', ');
  const more = ids.length > 8 ? ` (+${ids.length - 8} more)` : '';
  if (
    !window.confirm(
      `Permanently delete ${ids.length} cabinet(s)?\n\n${labels}${more}\n\nThis removes the tenant, all their leads, and support chat history. WAFFi (default) cannot be deleted.`
    )
  ) {
    return;
  }
  try {
    const out = await api('/api/admin/cabinets/delete', {
      method: 'POST',
      body: JSON.stringify({ workspaceIds: ids }),
    });
    toast(`Deleted ${out.deleted?.length || ids.length} cabinet(s)`);
    if (ids.includes(adminSelectedWs)) {
      adminSelectedWs = '';
      stopAdminChatLive();
    }
    await renderAdminPanel(host);
  } catch (err) {
    toast(err.message || 'Delete failed', true);
  }
}

async function renderAdminPanel(host) {
  if (!host) return;
  stopAdminChatLive();
  adminSelectedWs = '';
  clearAdminPendingImage();
  host.innerHTML = '<p class="muted">Loading cabinets…</p>';
  try {
    const data = await api('/api/admin/overview');
    const cabinets = data.cabinets || [];
    const rows = cabinets
      .map((c) => {
        const name = c.displayName || c.email || c.workspaceId;
        const preview = c.lastMessage?.body
          ? escapeHtml(String(c.lastMessage.body).slice(0, 90))
          : c.lastMessage?.attachment
            ? '<span class="muted">[image]</span>'
            : '<span class="muted">No messages yet</span>';
        const problem = c.hasProblem
          ? `<div class="admin-problem">${escapeHtml(c.problem)}</div>`
          : '';
        const locked = c.isDefault === true;
        const meta = encodeURIComponent(
          JSON.stringify({
            displayName: name,
            email: c.email || '',
            workspaceId: c.workspaceId,
            subscriptionStatus: c.subscriptionStatus || 'trial',
            leadCount: Number(c.leadCount) || 0,
            isDefault: !!c.isDefault,
            problem: c.problem || '',
            lastPreview: c.lastMessage?.body
              ? String(c.lastMessage.body).slice(0, 90)
              : c.lastMessage?.attachment
                ? '[image]'
                : '',
          })
        );
        return `<div class="admin-cabinet-row${c.unreadFromUser ? ' is-unread' : ''}" data-ws="${escapeAttr(c.workspaceId)}" data-email="${escapeAttr(c.email || '')}" data-name="${escapeAttr(name)}" data-meta="${meta}">
          <label class="admin-cabinet-check" title="${locked ? 'WAFFi cabinet cannot be deleted' : 'Select cabinet'}">
            <input type="checkbox" data-admin-check value="${escapeAttr(c.workspaceId)}" ${locked ? 'disabled' : ''} />
          </label>
          <button type="button" class="admin-cabinet-hit" data-admin-open="${escapeAttr(c.workspaceId)}">
            <span class="admin-unread-dot${c.unreadFromUser ? '' : ' hidden'}" aria-hidden="true"></span>
            <span class="admin-cabinet-compact">
              <strong>${escapeHtml(name)}</strong>
              <span class="admin-pill admin-pill-${escapeAttr(String(c.subscriptionStatus || 'trial'))}">${escapeHtml(formatAdminSubStatus(c.subscriptionStatus))}</span>
              <span class="admin-cabinet-leads">${Number(c.leadCount) || 0} leads</span>
            </span>
          </button>
        </div>`;
      })
      .join('');

    host.innerHTML = `
      <div class="admin-panel">
        <div class="admin-stats">
          <div class="admin-stat"><span class="muted">Cabinets</span><strong>${Number(data.totalCabinets) || 0}</strong></div>
          <div class="admin-stat"><span class="muted">Total leads</span><strong>${Number(data.totalLeads) || 0}</strong></div>
          <div class="admin-stat"><span class="muted">Unread chats</span><strong>${Number(data.unreadThreads) || 0}</strong></div>
          <div class="admin-stat"><span class="muted">Problems</span><strong>${Number(data.problemCabinets) || 0}</strong></div>
        </div>
        <div class="admin-split">
          <div class="admin-list" id="admin-cabinet-list">
            <div id="admin-list-browse">
              <div class="admin-list-toolbar">
                <span class="muted" style="font-size:0.78rem">Cabinets</span>
                <button type="button" class="btn danger btn-sm hidden" id="btn-admin-delete-cabinets" disabled>Delete selected</button>
              </div>
              ${rows || '<p class="muted" style="padding:12px">No cabinets yet.</p>'}
            </div>
            <div class="admin-list-focus" id="admin-list-focus">
              <div class="admin-focus-head">
                <button type="button" class="btn ghost btn-sm" id="btn-admin-back-list">← All cabinets</button>
              </div>
              <div class="admin-focus-body" id="admin-focus-body"></div>
            </div>
          </div>
          <div class="admin-chat">
            <div class="admin-chat-head">
              <div>
                <strong id="admin-chat-title">Select a cabinet</strong>
                <div class="muted admin-chat-sub" id="admin-chat-sub">Open a user to view history and reply</div>
              </div>
              <button type="button" class="btn ghost btn-sm" id="btn-admin-refresh">Refresh</button>
            </div>
            <div id="admin-chat-messages" class="admin-chat-messages support-messages">
              <p class="support-empty">Pick a cabinet on the left to open support chat.</p>
            </div>
            <form id="admin-chat-form" class="support-compose admin-compose" autocomplete="off">
              <button type="submit" class="support-send" id="btn-admin-send" title="Send reply" aria-label="Send reply">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path fill="currentColor" d="M3.4 20.6 21 12 3.4 3.4l.1 6.8L15 12 3.5 13.8l-.1 6.8z"/>
                </svg>
              </button>
              <div class="support-compose-main">
                <div id="admin-attach-preview" class="support-attach-preview hidden"></div>
                <div class="support-input-shell">
                  <textarea id="admin-chat-input" rows="1" maxlength="4000" placeholder="Reply to this cabinet…" aria-label="Admin reply"></textarea>
                  <label class="support-attach" title="Attach image" aria-label="Attach image">
                    <input type="file" id="admin-attach-input" accept="image/*" hidden />
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                      <path fill="currentColor" d="M12 5a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2h-5v5a1 1 0 1 1-2 0v-5H6a1 1 0 1 1 0-2h5V6a1 1 0 0 1 1-1z"/>
                    </svg>
                  </label>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>`;

    host.querySelectorAll('[data-admin-open]').forEach((el) => {
      el.addEventListener('click', () => {
        const row = el.closest('.admin-cabinet-row');
        let meta = {
          email: row?.dataset?.email,
          displayName: row?.dataset?.name,
          workspaceId: el.dataset.adminOpen,
        };
        try {
          meta = { ...meta, ...JSON.parse(decodeURIComponent(row?.dataset?.meta || '{}')) };
        } catch {
          /* ignore */
        }
        openAdminCabinetChat(el.dataset.adminOpen, meta);
      });
    });
    host.querySelectorAll('input[data-admin-check]').forEach((el) => {
      el.addEventListener('click', (e) => e.stopPropagation());
      el.addEventListener('change', updateAdminDeleteButton);
    });
    document.getElementById('btn-admin-back-list')?.addEventListener('click', () => showAdminCabinetList());
    document.getElementById('btn-admin-delete-cabinets')?.addEventListener('click', () =>
      deleteSelectedAdminCabinets(host)
    );
    document.getElementById('btn-admin-refresh')?.addEventListener('click', () => renderAdminPanel(host));
    const form = document.getElementById('admin-chat-form');
    const input = document.getElementById('admin-chat-input');
    form?.addEventListener('submit', sendAdminChatMessage);
    input?.addEventListener('input', () => resizeSupportInput(input));
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendAdminChatMessage(e);
      }
    });
    document.getElementById('admin-attach-input')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        adminPendingImage = await readImageFileAsAttachment(file);
        renderAttachPreview('admin-attach-preview', adminPendingImage, clearAdminPendingImage);
      } catch (err) {
        clearAdminPendingImage();
        toast(err.message || 'Could not attach image', true);
      }
    });
    resizeSupportInput(input);
    updateAdminDeleteButton();
  } catch (e) {
    host.innerHTML = `<p class="muted">${escapeHtml(e.message || 'Failed to load admin overview')}</p>`;
  }
}

function buildIntegrationsMarkup() {
  const groups = {};
  for (const item of settings?.integrations || []) {
    // Shared HALO Supabase — tenants do not connect their own project
    if (item.group === 'Supabase') continue;
    (groups[item.group] ||= []).push(item);
  }
  const order = ['LLM', 'Telegram'];
  const groupNames = [
    ...order.filter((g) => groups[g]),
    ...Object.keys(groups).filter((g) => !order.includes(g) && g !== 'Google Calendar' && g !== 'Supabase'),
  ];

  const warnIcon =
    '<svg class="integ-warn-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path fill="#fff" d="M12 7.25a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0v-5a1 1 0 0 1 1-1zm0 9.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z"/></svg>';

  return groupNames
    .map((group) => {
      const items = groups[group] || [];
      const hasProblem = items.some((it) => it.problem);
      const body = renderIntegrationsGroupBody(group, items);
      return `
      <section class="integ-section ${hasProblem ? 'has-problem' : ''}" data-group="${escapeAttr(group)}">
        <div class="integ-section-head">
          <span class="integ-section-left">
            <span class="integ-group-title">${escapeHtml(group)}</span>
            <span class="muted integ-count">${items.length}</span>
          </span>
          ${hasProblem ? `<span class="integ-warn" title="One or more credentials need attention">${warnIcon}</span>` : ''}
        </div>
        <div class="integ-body">${body}</div>
      </section>`;
    })
    .join('');
}

function wireIntegrationsUi(root = view) {
  root.querySelector('#btn-supabase-connect-open')?.addEventListener('click', () => {
    if (root.querySelector('#btn-supabase-connect-open')?.disabled) return;
    window.HaloSupabaseConnect?.openConnect();
  });

  root.querySelectorAll('[data-reveal]').forEach((btn) => {
    btn.onclick = async () => {
      const key = btn.dataset.reveal;
      if (revealed[key]) {
        delete revealed[key];
        render();
        return;
      }
      try {
        const data = await api('/api/secrets/reveal', { method: 'POST', body: JSON.stringify({ key }) });
        revealed[key] = data.value || '';
        render();
      } catch (e) {
        toast(e.message, true);
      }
    };
  });
  root.querySelectorAll('[data-llm-reveal]').forEach((btn) => {
    btn.onclick = async () => {
      const key = btn.dataset.llmReveal;
      const input = root.querySelector(`input[data-set="${CSS.escape(key)}"]`);
      try {
        if (secretVisible[key]) {
          secretVisible[key] = false;
          if (input) {
            revealed[key] = input.value;
            input.type = 'password';
          }
          btn.title = 'Show key';
          btn.setAttribute('aria-label', 'Show key');
          btn.innerHTML =
            '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 5c-7 0-10 7-10 7s3 7 10 7 10-7 10-7-3-7-10-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-2.5A2.5 2.5 0 1 0 12 9a2.5 2.5 0 0 0 0 5z"/></svg>';
          return;
        }
        if (revealed[key] == null || revealed[key] === '') {
          const data = await api('/api/secrets/reveal', { method: 'POST', body: JSON.stringify({ key }) });
          revealed[key] = data.value || '';
          if (input) input.value = revealed[key];
        }
        secretVisible[key] = true;
        if (input) {
          input.type = 'text';
          input.value = revealed[key] || input.value;
        }
        btn.title = 'Hide key';
        btn.setAttribute('aria-label', 'Hide key');
        btn.innerHTML =
          '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M2.1 3.5 3.5 2.1 21.9 20.5 20.5 21.9l-3.1-3.1A12.4 12.4 0 0 1 12 19c-7 0-10-7-10-7a18.7 18.7 0 0 1 4.7-5.3L2.1 3.5zM12 7a5 5 0 0 1 4.9 4.1l-1.6-1.6A2.5 2.5 0 0 0 12.5 8L12 7zm9.3 5s-1.2 2.8-3.7 4.6l-1.5-1.5A12 12 0 0 0 20.3 12H21.3z"/></svg>';
      } catch (e) {
        toast(e.message, true);
      }
    };
  });
  root.querySelectorAll('input[data-llm-secret]').forEach((input) => {
    input.addEventListener('input', () => {
      const key = input.dataset.set;
      if (key) revealed[key] = input.value;
    });
  });
  void hydrateLlmSecretsInView(root);
  root.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.onclick = async () => {
      const key = btn.dataset.copy;
      try {
        let val = revealed[key];
        if (val == null || val === '') {
          const input = root.querySelector(`input[data-set="${CSS.escape(key)}"]`);
          if (input?.value) val = input.value;
        }
        if (val == null || val === '') {
          const data = await api('/api/secrets/reveal', { method: 'POST', body: JSON.stringify({ key }) });
          val = data.value || '';
          revealed[key] = val;
        }
        await navigator.clipboard.writeText(val);
        toast('Copied');
      } catch (e) {
        toast(e.message, true);
      }
    };
  });
  root.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.onclick = () => {
      btn.dataset.pendingRemove = '1';
      btn.textContent = 'Will remove';
    };
  });
}

function renderIntegrations() {
  // Legacy nav target → Settings → Integrations
  page = 'profile';
  location.hash = '#profile-integrations';
  renderProfile();
}

function renderIntegrationsGroupBody(group, items) {
  if (group === 'LLM') return renderLlmIntegrationsBody(items);
  if (group === 'Telegram') return renderTelegramIntegrationsBody(items);
  if (group === 'Supabase') return renderSupabaseIntegrationsBody(items);
  return items.map(secretBlockHtml).join('');
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(s) {
  return escapeHtml(s).replace(/"/g, '&quot;');
}

function collectPatch() {
  const patch = { channels: {}, linkedin: {}, prompts: {}, integrations: {}, removeIntegrationKeys: [] };

  if (page === 'dashboard') {
    const master = document.getElementById('master');
    const stageA = document.getElementById('stageA');
    const stageB = document.getElementById('stageB');
    if (master) patch.masterEnabled = master.checked;
    if (stageA) patch.stageAEnabled = stageA.checked;
    if (stageB) patch.stageBEnabled = stageB.checked;
    const av = document.getElementById('stageAValue');
    const au = document.getElementById('stageAUnit');
    const bv = document.getElementById('stageBValue');
    const bu = document.getElementById('stageBUnit');
    if (av && au) {
      patch.stageAIntervalValue = av.value;
      patch.stageAIntervalUnit = au.value;
    }
    if (bv && bu) {
      patch.stageBIntervalValue = bv.value;
      patch.stageBIntervalUnit = bu.value;
    }
    const sd = document.getElementById('silenceDays');
    const sw = document.getElementById('silenceWeekends');
    if (sd) patch.silenceBusinessDays = sd.value;
    if (sw) patch.silenceSkipWeekends = sw.checked;
    const li = document.getElementById('ch-linkedin');
    const chX = document.getElementById('ch-x');
    const chIg = document.getElementById('ch-instagram');
    const chTg = document.getElementById('ch-telegram');
    const chWa = document.getElementById('ch-whatsapp');
    if (li) patch.channels.linkedin = li.checked;
    if (chX) patch.channels.x = chX.checked;
    if (chIg) patch.channels.instagram = chIg.checked;
    if (chTg) patch.channels.telegram = chTg.checked;
    if (chWa) patch.channels.whatsapp = chWa.checked;
  }

  if (page === 'brain') {
    const outcomeVal = document.getElementById('brain-outcome')?.value || 'book_a_call';
    const booking = ensureBrainBookingDraft();
    if (outcomeVal === 'book_a_call' && !validateBookingClient(booking).ok) {
      toast('Complete Book a call availability for every weekday first', true);
      openBookCallSettingsModal({ activateOnSave: true });
      return null;
    }
    patch.brain = {
      userPrompt: document.getElementById('brain-user-prompt')?.value ?? '',
      portrait: collectPortraitFromDom(),
      linkedInSearch: collectLinkedInSearchFromDom(),
      outcome: outcomeVal,
      searchUrlOverride: document.getElementById('brain-search-url-override')?.value?.trim() ?? '',
      booking,
      smartTiming: {
        enabled: document.getElementById('smartTimingEnabled')?.checked === true,
        windowStart: Number(document.getElementById('smartTimingWindowStart')?.value ?? 9),
        windowEnd: Number(document.getElementById('smartTimingWindowEnd')?.value ?? 17),
      },
    };
    document.querySelectorAll('[data-prompt-key]').forEach((ta) => {
      const key = ta.dataset.promptKey;
      if (key) patch.prompts[key] = ta.value;
    });
    const ba = document.getElementById('brainAnalysis');
    if (ba) patch.brainAnalysisEnabled = ba.checked;
    const bv = document.getElementById('brainIntervalValue');
    const bu = document.getElementById('brainIntervalUnit');
    if (bv && bu) {
      patch.brainAnalysisIntervalValue = bv.value;
      patch.brainAnalysisIntervalUnit = bu.value;
    }
  }

  if (page === 'crm') {
    const u = document.getElementById('notionCrmUrl');
    if (u) patch.notionCrmUrl = u.value.trim();
  }

  if (page === 'linkedin') {
    const li = document.getElementById('ch-linkedin');
    if (li) patch.channels.linkedin = li.checked;
    patch.linkedin = {
      targetUrl: document.getElementById('targetUrl')?.value || '',
      portraitProspecting: document.getElementById('portraitProspecting')?.checked,
      connectMaxPerRun: document.getElementById('connectInvitesPerRun')?.value,
      connectAcceptExpire: document.getElementById('connectAcceptExpire')?.checked,
      connectAcceptWaitDays: document.getElementById('connectAcceptWaitDays')?.value,
    };
  }

  if (page === 'instagram') {
    const ch = document.getElementById('ch-instagram');
    if (ch) patch.channels.instagram = ch.checked;
    patch.instagram = {
      leadsPerRun: document.getElementById('igLeadsPerRun')?.value,
      acceptExpire: document.getElementById('igAcceptExpire')?.checked,
      acceptWaitDays: document.getElementById('igAcceptWaitDays')?.value,
    };
  }

  if (page === 'profile') {
    view.querySelectorAll('[data-set]').forEach((el) => {
      if (el.tagName === 'SELECT' || el.value) patch.integrations[el.dataset.set] = el.value;
    });
    view.querySelectorAll('[data-remove][data-pending-remove="1"]').forEach((btn) => {
      patch.removeIntegrationKeys.push(btn.dataset.remove);
    });
  }

  return patch;
}

async function save({ restart = false } = {}) {
  if (restart && settings) {
    if (settings.llmRolesConfigured === false) {
      toast('Add Researcher, Copywriter, and Inspector API keys in Settings → Integrations → LLM before restarting.', true, 7000);
      page = 'profile';
      openProfileTile = 'integrations';
      location.hash = '#profile-integrations';
      openIntegrationGroups.LLM = true;
      render();
      return;
    }
  }
  const applyBtn = document.getElementById('btn-apply');
  const saveBtn = document.getElementById('btn-save');
  const loadingBtn = restart ? applyBtn : saveBtn;
  loadingBtn?.classList.add('is-loading');
  if (saveBtn) saveBtn.disabled = true;
  if (applyBtn) applyBtn.disabled = true;
  try {
    const patch = collectPatch();
    if (!patch) return;
    const data = await api('/api/settings', { method: 'POST', body: JSON.stringify(patch) });
    settings = data.settings;
    brainBookingDraft = normalizeBookingClient(settings.brain?.booking);
    if (settings.notifications) notifications = settings.notifications;
    updateBell();
    if (restart) {
      const r = await api('/api/agent/restart', { method: 'POST', body: '{}' });
      const msg = r.ok
        ? r.hint
          ? `Saved — H.A.L.O. restarted. ${r.hint}`
          : 'Saved — H.A.L.O. restarted.'
        : `Saved, restart failed: ${r.output || r.error || ''}`.slice(0, 160);
      toast(msg, !r.ok, 8000);
      refreshNotifications().catch(() => {});
    } else toast('Saved — next cycle will use these settings');
    render();
  } catch (e) {
    toast(e.message, true, 6000);
  } finally {
    loadingBtn?.classList.remove('is-loading');
    if (saveBtn) saveBtn.disabled = false;
    if (applyBtn) applyBtn.disabled = false;
  }
}

function setNotifyOpen(open) {
  notifyOpen = !!open;
  notifyPanel.classList.toggle('hidden', !notifyOpen);
  if (notifyBackdrop) notifyBackdrop.classList.toggle('hidden', !notifyOpen);
  if (notifyOpen) {
    setNavOpen(false);
    renderNotifyPanel();
  }
}

function updateSaveVisibility() {
  if (!topActions) return;
  const hide = page === 'faq' || page === 'channels';
  topActions.classList.toggle('no-save', hide);
}

function consumeGmailOAuthQuery() {
  try {
    const u = new URL(window.location.href);
    const gmail = u.searchParams.get('gmail');
    if (!gmail) return;
    const msg = u.searchParams.get('msg') || '';
    const email = u.searchParams.get('email') || '';
    u.searchParams.delete('gmail');
    u.searchParams.delete('msg');
    u.searchParams.delete('email');
    history.replaceState({}, '', u.pathname + u.search + u.hash);
    if (gmail === 'connected') {
      toast(email ? `Gmail connected: ${email}` : 'Gmail connected');
    } else if (gmail === 'error') {
      toast(msg || 'Google sign-in failed', true);
    }
  } catch {
    /* ignore */
  }
}

function render() {
  if (typeof view._faqCleanup === 'function') {
    view._faqCleanup();
    view._faqCleanup = null;
  }
  renderNav();
  setNotifyOpen(notifyOpen);
  updateSaveVisibility();
  if (page === 'dashboard') renderDashboard();
  else if (page === 'crm') renderCrm();
  else if (page === 'channels') renderChannels();
  else if (page === 'linkedin') renderLinkedIn();
  else if (page === 'instagram') renderInstagram();
  else if (page === 'email') renderEmail();
  else if (page === 'x') renderX();
  else if (page === 'telegram') renderTelegram();
  else if (page === 'whatsapp') renderWhatsApp();
  else if (page === 'integrations') renderIntegrations();
  else if (page === 'profile') renderProfile();
  else if (page === 'brain') renderBrain();
  else if (page === 'brain-sales') renderBrainSales();
  else if (page === 'faq') renderFaq();
}

async function boot() {
  applyHaloTheme(getHaloTheme());
  consumeGmailOAuthQuery();
  document.getElementById('btn-save').onclick = () => save({ restart: false });
  document.getElementById('btn-apply').onclick = () => save({ restart: true });
  document.getElementById('btn-bell').onclick = () => setNotifyOpen(!notifyOpen);
  if (notifyBackdrop) notifyBackdrop.onclick = () => setNotifyOpen(false);
  const closeBtn = document.getElementById('btn-notify-close');
  if (closeBtn) closeBtn.onclick = () => setNotifyOpen(false);
  document.getElementById('btn-support-close')?.addEventListener('click', () => closeSupportChat());
  supportBackdrop?.addEventListener('click', () => closeSupportChat());
  supportFab?.addEventListener('click', () => toggleSupportChat());
  supportForm?.addEventListener('submit', sendSupportChatMessage);
  supportInput?.addEventListener('input', () => resizeSupportInput());
  supportInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendSupportChatMessage(e);
    }
  });
  document.getElementById('support-attach-input')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      supportPendingImage = await readImageFileAsAttachment(file);
      renderAttachPreview('support-attach-preview', supportPendingImage, clearSupportPendingImage);
    } catch (err) {
      clearSupportPendingImage();
      toast(err.message || 'Could not attach image', true);
    }
  });
  resizeSupportInput();
  const menuBtn = document.getElementById('btn-menu');
  const navBackdrop = document.getElementById('nav-backdrop');
  const navClose = document.getElementById('btn-nav-close');
  if (menuBtn) menuBtn.onclick = () => setNavOpen(!document.body.classList.contains('nav-open'));
  if (navBackdrop) navBackdrop.onclick = () => setNavOpen(false);
  if (navClose) navClose.onclick = () => setNavOpen(false);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setNavOpen(false);
      setNotifyOpen(false);
      closeSupportChat();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setNavOpen(false);
  });
  document.getElementById('btn-read-all').onclick = async () => {
    try {
      const data = await api('/api/notifications/read-all', { method: 'POST', body: '{}' });
      notifications.unread = 0;
      notifications.items = (notifications.items || []).map((i) => ({ ...i, read: true }));
      updateBell();
      renderNotifyPanel();
      toast('All read');
    } catch (e) {
      toast(e.message, true);
    }
  };

  try {
    const [s, c, n] = await Promise.all([
      api('/api/settings'),
      api('/api/notion/counts').catch(() => ({ counts: {} })),
      api('/api/notifications').catch(() => ({ items: [], unread: 0 })),
    ]);
    settings = s.settings;
    brainBookingDraft = normalizeBookingClient(settings.brain?.booking);
    counts = c;
    notifications = { items: n.items || settings.notifications?.items || [], unread: n.unread || settings.notifications?.unread || 0 };
    if (window.HaloSupabaseConnect) {
      window.HaloSupabaseConnect.init({
        api,
        isConfigured: () => settings?.crmBackend === 'supabase' && settings?.notionConfigured,
        onConnected: async (data) => {
          if (data?.settings) settings = data.settings;
          else {
            const fresh = await api('/api/settings');
            settings = fresh.settings;
          }
          counts = await api('/api/notion/counts').catch(() => ({ counts: {} }));
          render();
          toast('Supabase CRM connected');
        },
      });
    }
    updateBell();
    try {
      const me = await fetch('/api/auth/me', { credentials: 'same-origin' }).then((r) => r.json());
      if (me?.ok) {
        haloMe = me.tenant || null;
        setSupportFabUnread(me.tenant?.userUnreadSupport === true);
        if (me.trialEnded) {
          let ban = document.getElementById('halo-trial-banner');
          if (!ban) {
            ban = document.createElement('div');
            ban.id = 'halo-trial-banner';
            ban.style.cssText =
              'position:sticky;top:0;z-index:50;background:#7f1d1d;color:#fecaca;padding:10px 16px;text-align:center;font-size:0.88rem;border-bottom:1px solid #991b1b';
            ban.textContent = `Trial ended (${me.leadCount}/${me.tenant?.trialLeadLimit || 50} leads). New leads blocked until upgrade.`;
            document.body.prepend(ban);
          }
        }
      }
    } catch {
      /* optional auth/me */
    }
    const pageParam = new URLSearchParams(location.search).get('page');
    if (pageParam && NAV.some((n) => n.id === pageParam)) page = pageParam;
    render();
    setInterval(refreshNotifications, 30000);
    refreshSupportFabBadge().catch(() => {});
    if (supportBadgeTimer) clearInterval(supportBadgeTimer);
    supportBadgeTimer = setInterval(() => {
      if (!supportOpen) refreshSupportFabBadge().catch(() => {});
    }, 60000);
  } catch (e) {
    view.innerHTML = `<div class="coming">Failed to load: ${escapeHtml(e.message)}</div>`;
  }
}

document.addEventListener('halo-session-sync-ready', () => {
  if (page === 'linkedin' || page === 'x' || page === 'instagram') render();
});

boot();
