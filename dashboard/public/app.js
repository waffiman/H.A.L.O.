const ICONS = {
  /* Primary nav — Cursor-like thin outline strokes (same box as social brand fills) */
  dashboard:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 10.2 12 4.2l7.5 6V19a1.6 1.6 0 0 1-1.6 1.6h-3.7v-5.2h-4.4V20.6H6.1A1.6 1.6 0 0 1 4.5 19v-8.8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  crm: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8.2" r="3.1" stroke="currentColor" stroke-width="2"/><path d="M5.4 18.8c1.15-2.7 3.3-4.05 6.6-4.05s5.45 1.35 6.6 4.05" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  messages:
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 7.2A2.2 2.2 0 0 1 7.2 5h9.6A2.2 2.2 0 0 1 19 7.2v6.1A2.2 2.2 0 0 1 16.8 15.5H11l-3.4 2.7a.7.7 0 0 1-1.12-.56V15.5H7.2A2.2 2.2 0 0 1 5 13.3V7.2Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="2.5" fill="#0A66C2"/><path fill="#fff" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
  email: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4caf50" d="M45 16.2 35 23.7V40h7c1.7 0 3-1.3 3-3V16.2z"/><path fill="#1e88e5" d="M3 16.2 13 23.7V40H6c-1.7 0-3-1.3-3-3V16.2z"/><path fill="#e53935" d="m35 11.2-11 8.25-11-8.25L12 17l1 6.7L24 32l11-8.3 1-6.5z"/><path fill="#c62828" d="M3 12.3V16.2l10 7.5V11.2L9.9 8.9C9.1 8.3 8.2 8 7.3 8 4.9 8 3 9.9 3 12.3z"/><path fill="#fbc02d" d="M45 12.3V16.2l-10 7.5V11.2l3.1-2.3c.8-.6 1.7-.9 2.6-.9 2.4 0 4.3 1.9 4.3 4.3z"/></svg>',
  /** Fluent Outlook mark — real asset (SVG redraws looked crooked). */
  outlook: '<img src="/outlook-icon.png" alt="" class="outlook-btn-icon" width="36" height="36" decoding="async" />',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E7E9EA" d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#26A5E4" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#25D366" d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2zm0 1.82c4.46 0 8.09 3.63 8.09 8.09 0 4.46-3.63 8.09-8.09 8.09-1.42 0-2.81-.37-4.02-1.07l-.29-.17-3.12.82.83-3.04-.19-.31a8.04 8.04 0 0 1-1.21-4.32c0-4.46 3.63-8.09 8.09-8.09zm4.58 10.47c-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.48-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="igGradNav" cx="0.3" cy="1.07" r="1.2"><stop offset="0" stop-color="#fdf497"/><stop offset="0.45" stop-color="#fd5949"/><stop offset="0.6" stop-color="#d6249f"/><stop offset="0.9" stop-color="#285AEB"/></radialGradient></defs><rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="url(#igGradNav)"/><circle cx="12" cy="12" r="5" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="#fff"/></svg>',
  deepResearch: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.7"/><path d="M16.2 16.2 21 21" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M8.2 11h5.6M11 8.2v5.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".85"/></svg>',
  channels: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.2 10.2h3.1l9.4-5.1v13.8l-9.4-5.1H4.2a1.5 1.5 0 0 1-1.5-1.5v-2.1c0-.83.67-1.5 1.5-1.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7.4 13.8v2.6a2.15 2.15 0 0 0 4.1.9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.2 9.4c1.15.85 1.15 4.35 0 5.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  google: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.2-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.3 4.2-4.1 5.6l6.2 5.2C40.2 35.8 44 30.4 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>',
  /** Real Gmail mark (envelope M) — not the Google "G". */
  gmail: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4caf50" d="M45 16.2 35 23.7V40h7c1.7 0 3-1.3 3-3V16.2z"/><path fill="#1e88e5" d="M3 16.2 13 23.7V40H6c-1.7 0-3-1.3-3-3V16.2z"/><path fill="#e53935" d="m35 11.2-11 8.25-11-8.25L12 17l1 6.7L24 32l11-8.3 1-6.5z"/><path fill="#c62828" d="M3 12.3V16.2l10 7.5V11.2L9.9 8.9C9.1 8.3 8.2 8 7.3 8 4.9 8 3 9.9 3 12.3z"/><path fill="#fbc02d" d="M45 12.3V16.2l-10 7.5V11.2l3.1-2.3c.8-.6 1.7-.9 2.6-.9 2.4 0 4.3 1.9 4.3 4.3z"/></svg>',
  chrome: '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="haloChromeRed" x1="3.2173" y1="15" x2="44.7812" y2="15" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d93025"/><stop offset="1" stop-color="#ea4335"/></linearGradient><linearGradient id="haloChromeYellow" x1="20.7219" y1="47.6791" x2="41.5039" y2="11.6837" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fcc934"/><stop offset="1" stop-color="#fbbc04"/></linearGradient><linearGradient id="haloChromeGreen" x1="26.5981" y1="46.5015" x2="5.8161" y2="10.506" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1e8e3e"/><stop offset="1" stop-color="#34a853"/></linearGradient></defs><circle cx="24" cy="24" r="12" fill="#fff"/><path d="M24,12H44.7812a23.9939,23.9939,0,0,0-41.5639.0029L13.6079,30l.0093-.0024A11.9852,11.9852,0,0,1,24,12Z" fill="url(#haloChromeRed)"/><circle cx="24" cy="24" r="9.5" fill="#1a73e8"/><path d="M34.3913,30.0029,24.0007,48A23.994,23.994,0,0,0,44.78,12.0031H23.9989l-.0025.0093A11.985,11.985,0,0,1,34.3913,30.0029Z" fill="url(#haloChromeYellow)"/><path d="M13.6086,30.0031,3.218,12.006A23.994,23.994,0,0,0,24.0025,48L34.3931,30.0029l-.0067-.0068a11.9852,11.9852,0,0,1-20.7778.007Z" fill="url(#haloChromeGreen)"/></svg>',
  integrations: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="8.2" cy="14.5" r="3.3" stroke="currentColor" stroke-width="1.5"/><path d="M11.1 12.2 19.2 4.1M16.4 4.2h2.9v2.9M14.7 7.1l2.2 2.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  profile: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.03 7.03 0 0 0-1.63-.94l-.36-2.54A.5.5 0 0 0 13.9 2h-3.8a.5.5 0 0 0-.49.42l-.36 2.54c-.59.24-1.13.55-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.48a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94L2.83 14.52a.5.5 0 0 0-.12.64l1.92 3.32c.14.24.43.34.68.24l2.39-.96c.5.39 1.04.7 1.63.94l.36 2.54c.05.24.25.42.49.42h3.8c.24 0 .44-.18.49-.42l.36-2.54c.59-.24 1.13-.55 1.63-.94l2.39.96c.25.1.54 0 .68-.24l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"/></svg>',
  billing: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>',
  general: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2Z" stroke="currentColor" stroke-width="1.7"/><path d="M19.2 13.05c.05-.34.08-.7.08-1.05s-.03-.71-.08-1.05l1.72-1.34a.42.42 0 0 0 .1-.54l-1.63-2.82a.42.42 0 0 0-.51-.19l-2.03.81a7.1 7.1 0 0 0-1.38-.8l-.3-2.15A.42.42 0 0 0 14.7 3h-3.4a.42.42 0 0 0-.41.36l-.3 2.15c-.5.2-.96.47-1.38.8l-2.03-.81a.42.42 0 0 0-.51.19L5 8.57a.42.42 0 0 0 .1.54l1.72 1.34c-.05.34-.08.7-.08 1.05s.03.71.08 1.05L5.1 14.89a.42.42 0 0 0-.1.54l1.63 2.82c.12.2.36.29.57.2l2.03-.81c.42.33.88.6 1.38.8l.3 2.15c.04.2.21.36.41.36h3.4c.2 0 .37-.16.41-.36l.3-2.15c.5-.2.96-.47 1.38-.8l2.03.81c.21.09.45 0 .57-.2l1.63-2.82a.42.42 0 0 0-.1-.54l-1.72-1.34Z" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"/></svg>',
  admin: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 3.18 6 2.67v4.6c0 3.9-2.5 7.54-6 8.86-3.5-1.32-6-4.96-6-8.86v-4.6l6-2.67zM11 7v2h2V7h-2zm0 4v6h2v-6h-2z"/></svg>',
  // Same robot mark as HALO_MSG_BOT_ICON (under automation bubbles).
  brain: '<svg class="nav-brain-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3v3"/><rect x="5" y="6" width="14" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="8.2" y="10.2" width="2.4" height="4.2" rx="0.4" fill="currentColor"/><rect x="13.4" y="10.2" width="2.4" height="4.2" rx="0.4" fill="currentColor"/></svg>',
  /** Transparent-bg Notion mark (from user asset); inverted via CSS on dark UI */
  notionImg: '<img src="/notion-icon.png" alt="" class="notion-btn-icon" width="14" height="14" />',
  supabase: '<svg class="supabase-btn-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M13.4 2.1c.4-.7 1.5-.4 1.5.4v7.2h6.2c.8 0 1.2 1 .6 1.5l-10.1 10.7c-.4.5-1.3.1-1.2-.5l1.1-7h-6.3c-.8 0-1.2-1-.6-1.5L13.4 2.1z"/></svg>',
  faq: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"/></svg>',
};
/** LinkedIn Stage A invite budget (dashboard + LinkedIn page). */
const LEADS_PER_CYCLE_LABEL = 'New invites per Stage A';
/** X / Instagram Stage A acquisition budget — same wording on every channel page. */
const NEW_LEADS_PER_STAGE_A_LABEL = 'New leads per Stage A';
const EXPIRE_IF_NOT_ACCEPTED_LABEL = 'Expire if not accepted';
const DAYS_TO_WAIT_LABEL = 'Days to wait';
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
  const ver = String(document.documentElement.dataset.haloExtVersion || '').trim();
  const extId = String(document.documentElement.dataset.haloExtId || '').trim();

  if (!haloExtensionInstalled()) {
    toast('Install HALO Session Sync first, then click Extension again.', true);
    return;
  }

  // Store 1.4.4 (and anything < 1.5.3) cannot open the separate OS window / report results.
  if (!ver || !extVersionAtLeast(ver, '1.5.3')) {
    toast(
      `This page is controlled by HALO v${ver || '?'} (Chrome Web Store). Remove it in chrome://extensions, then Load unpacked → extensions/halo-session-sync (must show 1.5.3). Keep only ONE HALO enabled.`,
      true
    );
    return;
  }

  let settled = false;
  const finish = (ok, message, isErr = !ok) => {
    if (settled) return;
    settled = true;
    toast(message, isErr);
  };

  const onResult = (ev) => {
    document.removeEventListener('halo-open-extension-result', onResult);
    const d = ev?.detail || {};
    if (!d.ok) {
      finish(
        false,
        d.error ||
          `HALO bridge failed (page v${ver || '?'}, id ${extId.slice(0, 8) || '?'}). Reload extension.`
      );
      return;
    }
    const via = d.res?.via || '?';
    const bg = d.res?.bgVersion || d.version || ver || '?';
    finish(true, `HALO v${bg} opened (${via}). Sign in there if needed — ✓ appears here automatically.`);
  };
  document.addEventListener('halo-open-extension-result', onResult);
  setTimeout(() => {
    document.removeEventListener('halo-open-extension-result', onResult);
    if (!settled) {
      finish(
        false,
        `No response from HALO v${ver || '?'}. chrome://extensions → remove duplicates → Reload 1.5.3.`
      );
    }
  }, 3500);

  try {
    document.dispatchEvent(new CustomEvent('halo-open-extension', { detail: { platform: p } }));
  } catch {
    finish(false, 'Could not signal HALO extension — Reload it in chrome://extensions');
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
    if (ver && !extVersionAtLeast(ver, '1.4.5')) {
      toast(
        `Dashboard sees HALO v${ver}. Update to 1.4.5+ (Chrome Web Store in-place, or Reload unpacked) for Sync → restore the exact HALO page.`,
        true
      );
      return;
    }
    openHaloExtension(platform);
    toast('A HALO window opens on top — sign in on the network if needed; session syncs automatically.');
  };
}

function extensionPromoCard(opts = {}) {
  // Chrome extensions cannot be installed from phone browsers.
  if (isMobileBrowser()) return '';
  const installed = haloExtensionInstalled();
  const store = String(HALO_CHROME_STORE_URL || '').trim();
  const platform = String(opts.platform || '').trim();
  const ver = document.documentElement.dataset.haloExtVersion || '';
  const stale = installed && ver && !extVersionAtLeast(ver, '1.4.5');
  const cta = installed
    ? `<div class="ch-ext-actions">
        <button type="button" class="btn outline-accent" id="halo-ext-open"${platform ? ` data-ext-platform="${escapeAttr(platform)}"` : ''}>Open extension</button>
        ${stale ? `<p class="muted ch-ext-note">Update to v1.4.5+ (Chrome Web Store), then reload.</p>` : ''}
      </div>`
    : store
      ? `<a class="g-store-btn" href="${escapeAttr(store)}" target="_blank" rel="noopener noreferrer">${ICONS.chrome}<span>Add to Chrome</span></a>`
      : `<a class="g-store-btn" href="https://chromewebstore.google.com/search/HALO%20Session%20Sync" target="_blank" rel="noopener noreferrer">${ICONS.chrome}<span>Add to Chrome</span></a>`;
  return `<div class="card ch-card ch-ext-card" id="halo-ext-card">
    <div class="ch-card-head">
      <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.google}</span>
      <div class="ch-card-head-text">
        <h3>HALO Session Sync</h3>
        ${stale ? `<p class="muted ch-meta">Older build detected — update before syncing.</p>` : ''}
      </div>
    </div>
    ${cta}
    <p class="muted ch-trust-note">
      Sync sends session cookies to <strong>your</strong> cabinet only.
      See
      <a href="/extension-privacy.html" target="_blank" rel="noopener noreferrer">Privacy</a>.
    </p>
  </div>`;
}

function channelTrustStripHtml(platform) {
  const key = String(platform || '').toLowerCase();
  const privacy =
    '<a class="ch-trust-privacy" href="/extension-privacy.html" target="_blank" rel="noopener noreferrer">Privacy</a>';
  let copy = '';
  if (key === 'x') {
    copy = `X sessions stay on your cabinet VPS after Sync or Sign in. HALO never sells them. Support Help can open the extension and read status — it cannot log in or write cookies for you. See ${privacy}.`;
  } else if (key === 'instagram') {
    copy = `Instagram sessions stay on your cabinet VPS after Sync. HALO never sells them. Support Help can open the extension and read status — it cannot log in or write cookies for you. See ${privacy}.`;
  } else if (key === 'linkedin') {
    copy = `LinkedIn sessions stay on your cabinet VPS after Sync or Sign in. HALO never sells them. Support Help can open the extension and read status — it cannot log in or write cookies for you. See ${privacy}.`;
  } else if (key === 'telegram') {
    copy = `Telegram sessions stay on your cabinet after phone login. HALO never sells them — Disconnect clears the saved session for this cabinet. See ${privacy}.`;
  } else if (key === 'whatsapp') {
    copy = `WhatsApp sessions stay on your cabinet after QR or linking code. HALO never sells them — Disconnect clears the saved session for this cabinet. See ${privacy}.`;
  } else if (key === 'gmail') {
    copy = `Gmail OAuth tokens stay on your cabinet. HALO never sells mailbox access — Disconnect revokes the link for this cabinet. See ${privacy}.`;
  } else if (key === 'outlook') {
    copy = `Outlook OAuth tokens stay on your cabinet. HALO never sells mailbox access — Disconnect revokes the link for this cabinet. See ${privacy}.`;
  } else if (key === 'email') {
    copy = `Email OAuth tokens (Gmail / Outlook) stay on your cabinet. HALO never sells mailbox access — Disconnect revokes the link for this cabinet. See ${privacy}.`;
  } else {
    copy = `Sessions for this channel stay on your cabinet. HALO never sells them. See ${privacy}.`;
  }
  return `<div class="ch-trust-strip card" role="note">
    <p class="ch-trust-copy">${copy}</p>
  </div>`;
}

function bindChannelTrustStrip() {
  /* Trust copy is static; Pause outreach removed in favor of Disconnect. */
}

/** True when the cabinet has connected/synced this channel at least once. */
function channelToggleCanArm(channelKey) {
  const key = String(channelKey || '')
    .trim()
    .toLowerCase()
    .replace(/^ch-/, '');
  if (key === 'email' || key === 'gmail' || key === 'outlook') {
    return channelNavWasBound('gmail') || channelNavWasBound('outlook') || channelNavWasBound('email');
  }
  return channelNavWasBound(key);
}

function chChannelToggle({ switchId, enabled, title = 'Enable channel', channelKey = '' }) {
  const key = String(channelKey || switchId || '')
    .trim()
    .toLowerCase()
    .replace(/^ch-/, '');
  const canArm = channelToggleCanArm(key);
  const on = !!enabled && canArm;
  const tip = canArm
    ? title
    : 'Connect this channel first — toggle stays off until a session is linked';
  return `<div class="ch-toggle${canArm ? '' : ' is-locked'}">
    <span class="ch-toggle-meta">
      <span class="ch-toggle-label">Channel</span>
      ${on ? '<span class="badge">on</span>' : '<span class="badge off">off</span>'}
    </span>
    ${switchEl(switchId, on, tip, { disabled: !canArm })}
  </div>`;
}

/** Show Disconnect when a session/OAuth is linked (even if channel toggle is paused). */
function channelHasLinkedSession(id, s = settings) {
  const key = String(id || '').toLowerCase();
  if (key === 'linkedin') {
    return Boolean(s?.cookies?.present || s?.linkedinSessionOk || s?.session?.ok);
  }
  if (key === 'x') return xSessionOkFromSettings(s) || Boolean(s?.x?.cookies?.present || s?.xCookies?.present);
  if (key === 'instagram') {
    return igSessionOkFromSettings(s) || Boolean(s?.instagram?.cookies?.present || s?.igCookies?.present);
  }
  if (key === 'telegram') return Boolean(s?.telegram?.sessionOk || s?.tgSessionOk);
  if (key === 'whatsapp') return Boolean(s?.whatsapp?.sessionOk || s?.waSessionOk);
  if (key === 'gmail') return Boolean(s?.gmail?.connected);
  if (key === 'outlook') return Boolean(s?.outlook?.connected);
  if (key === 'email') return Boolean(s?.gmail?.connected || s?.outlook?.connected);
  return channelToggleCanArm(key);
}

function chHeadActions({ switchId, enabled, title, channelKey }) {
  const toggle = chChannelToggle({ switchId, enabled, title, channelKey });
  return `<div class="ch-head-actions">${toggle}</div>`;
}

/** Bottom-of-page destructive actions (Disconnect) — keep out of the session card head. */
function chDangerZoneHtml(items) {
  const list = (Array.isArray(items) ? items : [items]).filter(
    (it) => it && it.show !== false && it.disconnectId && it.channelId
  );
  if (!list.length) return '';
  const actions = list
    .map((it) => {
      const label = String(it.label || it.channelId || 'channel');
      return `<button type="button" class="btn danger ch-disconnect-btn" id="${escapeAttr(it.disconnectId)}">Disconnect ${escapeHtml(label)}</button>`;
    })
    .join('');
  return `<section class="card ch-danger-zone" aria-label="Danger zone">
    <div class="ch-danger-zone-copy">
      <h3>Danger zone</h3>
      <p class="muted">Disconnect clears the saved session. You can reconnect later.</p>
    </div>
    <div class="ch-danger-zone-actions">${actions}</div>
  </section>`;
}

function bindChannelDisconnect(btnId, channelId, onDone) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.onclick = async () => {
    const raw = String(channelId || 'channel');
    const label =
      raw === 'x'
        ? 'X'
        : raw === 'email'
          ? 'Email'
          : `${raw[0].toUpperCase()}${raw.slice(1)}`;
    if (!window.confirm(`Disconnect ${label}? This clears the saved session for this cabinet.`)) return;
    btn.disabled = true;
    try {
      await api(`/api/channels/${encodeURIComponent(raw)}/disconnect`, {
        method: 'POST',
        body: '{}',
      });
      const data = await api('/api/settings');
      settings = data.settings || settings;
      toast(`${label} disconnected`);
      renderNav();
      if (typeof onDone === 'function') onDone();
      else render();
    } catch (e) {
      toast(e.message || 'Disconnect failed', true);
      btn.disabled = false;
    }
  };
}

function chSessionMeta(parts) {
  const line = (parts || []).map((p) => String(p || '').trim()).filter(Boolean).join(' · ');
  return line ? `<p class="muted ch-meta">${line}</p>` : '';
}

function chQuotaField({ id, value, min = 0, max = 20, disabled = false, label = NEW_LEADS_PER_STAGE_A_LABEL, title = '' }) {
  return `<label class="field ch-quota-field" title="${escapeAttr(title || label)}">
    <span class="field-label">${escapeHtml(label)}</span>
    <input type="number" id="${escapeAttr(id)}" min="${min}" max="${max}" step="1" value="${escapeAttr(value)}" ${disabled ? 'disabled' : ''} />
  </label>`;
}

function chExpireBlock({ switchId, enabled, daysId, daysValue, daysDisabled = false }) {
  return `<div class="ch-expire">
    <div class="ch-row">
      <span class="ch-row-label">${escapeHtml(EXPIRE_IF_NOT_ACCEPTED_LABEL)}</span>
      ${switchEl(switchId, !!enabled, EXPIRE_IF_NOT_ACCEPTED_LABEL)}
    </div>
    <label class="field ch-quota-field" title="${escapeAttr(DAYS_TO_WAIT_LABEL)}">
      <span class="field-label">${escapeHtml(DAYS_TO_WAIT_LABEL)}</span>
      <input type="number" id="${escapeAttr(daysId)}" min="1" max="365" step="1" value="${escapeAttr(daysValue)}" ${daysDisabled ? 'disabled' : ''} />
    </label>
  </div>`;
}

/** Same grouping as lead Contact tab (Social / Messengers / Email). */
const CHANNEL_DEFS = [
  { id: 'linkedin', label: 'LinkedIn', group: 'social', groupLabel: 'Social', ready: true },
  { id: 'instagram', label: 'Instagram', group: 'social', groupLabel: 'Social', ready: true },
  { id: 'x', label: 'X', group: 'social', groupLabel: 'Social', ready: true },
  { id: 'telegram', label: 'Telegram', group: 'messengers', groupLabel: 'Messengers', ready: true },
  { id: 'whatsapp', label: 'WhatsApp', group: 'messengers', groupLabel: 'Messengers', ready: true },
  { id: 'gmail', label: 'Gmail', group: 'email', groupLabel: 'Email', ready: true },
  { id: 'outlook', label: 'Outlook', group: 'email', groupLabel: 'Email', ready: true },
];
const CHANNEL_PAGE_GROUPS = [
  { id: 'social', label: 'Social' },
  { id: 'messengers', label: 'Messengers' },
  { id: 'email', label: 'Email' },
];

const NAV = [
  { id: 'dashboard', label: 'Dashboard', title: 'Overview, network, channels' },
  { id: 'crm', label: 'Network', title: 'Pipeline, leads, and Network backend' },
  { id: 'messages', label: 'Messages', title: 'All lead conversations' },
  { id: 'channels', label: 'Channels', title: 'All communication channels' },
  { id: 'linkedin', label: 'LinkedIn', title: 'LinkedIn channel settings and session', channel: true },
  { id: 'instagram', label: 'Instagram', title: 'Instagram channel session', channel: true },
  { id: 'gmail', label: 'Gmail', title: 'Gmail — connect Google mailbox', channel: true },
  { id: 'outlook', label: 'Outlook', title: 'Outlook — connect Microsoft mailbox', channel: true },
  { id: 'x', label: 'X', title: 'X channel session', channel: true },
  { id: 'telegram', label: 'Telegram', title: 'Telegram Web session', channel: true },
  { id: 'whatsapp', label: 'WhatsApp', title: 'WhatsApp Web session', channel: true },
  { id: 'profile', label: 'Settings', title: 'Account, billing, and integrations' },
  { id: 'brain', label: 'Agent', title: 'Agent — outreach assistant for prompts, ICP, and strategy' },
  { id: 'faq', label: 'FAQ', title: 'Setup guide and quick answers' },
];

const CHANNEL_ORDER_KEY = 'halo_channel_nav_order';
const RECENT_CHANNELS_KEY = 'halo_recent_channels'; // legacy seed for first order migrate
const CHANNELS_COLLAPSED_KEY = 'halo_channels_collapsed';
const MASTER_HELP_CMD = '/help me write';

function readChannelsCollapsed() {
  try {
    const v = localStorage.getItem(CHANNELS_COLLAPSED_KEY);
    // Default: hide inactive (never-connected / toggled off) channels.
    if (v === null || v === '') return true;
    return v === '1';
  } catch {
    return true;
  }
}

function writeChannelsCollapsed(on) {
  try {
    localStorage.setItem(CHANNELS_COLLAPSED_KEY, on ? '1' : '0');
  } catch {
    /* ignore */
  }
}

function defaultChannelOrder() {
  return CHANNEL_DEFS.map((c) => c.id);
}

/** All channels for sidebar under Channels — persisted local order (priority later). */
function migrateEmailChannelId(id) {
  // Legacy umbrella "email" → Gmail + Outlook tiles.
  if (id === 'email') return ['gmail', 'outlook'];
  return [id];
}

function readChannelNavOrder() {
  const allowed = CHANNEL_DEFS.map((c) => c.id);
  const allowSet = new Set(allowed);
  try {
    const raw = JSON.parse(localStorage.getItem(CHANNEL_ORDER_KEY) || 'null');
    if (Array.isArray(raw) && raw.length) {
      const cleaned = [];
      for (const id of raw.map((x) => String(x || ''))) {
        for (const next of migrateEmailChannelId(id)) {
          if (allowSet.has(next) && !cleaned.includes(next)) cleaned.push(next);
        }
      }
      for (const id of allowed) if (!cleaned.includes(id)) cleaned.push(id);
      return cleaned;
    }
  } catch {
    /* fall through */
  }
  // One-time migrate: prefer former "recent" order, then fill the rest.
  try {
    const recent = JSON.parse(localStorage.getItem(RECENT_CHANNELS_KEY) || '[]');
    if (Array.isArray(recent) && recent.length) {
      const cleaned = [];
      for (const id of recent.map((x) => String(x || ''))) {
        for (const next of migrateEmailChannelId(id)) {
          if (allowSet.has(next) && !cleaned.includes(next)) cleaned.push(next);
        }
      }
      for (const id of allowed) if (!cleaned.includes(id)) cleaned.push(id);
      writeChannelNavOrder(cleaned);
      return cleaned;
    }
  } catch {
    /* ignore */
  }
  return defaultChannelOrder();
}

function writeChannelNavOrder(ids) {
  const allowSet = new Set(CHANNEL_DEFS.map((c) => c.id));
  const next = (Array.isArray(ids) ? ids : [])
    .map((id) => String(id || ''))
    .filter((id) => allowSet.has(id));
  for (const id of defaultChannelOrder()) if (!next.includes(id)) next.push(id);
  try {
    localStorage.setItem(CHANNEL_ORDER_KEY, JSON.stringify(next));
  } catch {
    /* ignore quota */
  }
  return next;
}

/** Prefer server CHANNEL_CONTACT_ORDER once settings load; seed localStorage. */
function syncChannelOrderFromSettings(s) {
  const raw = s?.channelContactOrder;
  if (!Array.isArray(raw) || !raw.length) return;
  writeChannelNavOrder(raw);
}

async function persistChannelNavOrderToServer(ids) {
  const next = writeChannelNavOrder(ids);
  try {
    const data = await api('/api/settings', {
      method: 'POST',
      body: JSON.stringify({ channelContactOrder: next }),
    });
    if (data?.settings) settings = data.settings;
  } catch (e) {
    console.warn('channelContactOrder save failed', e?.message || e);
  }
}

function touchRecentChannel(_id) {
  /* no-op — sidebar lists all channels; order is drag-and-drop */
}

function navDragGripHtml() {
  return `<span class="nav-drag-grip" title="Drag to reorder" aria-hidden="true"><svg viewBox="0 0 10 16" width="10" height="14" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="3" cy="3" r="1.35"/><circle cx="7" cy="3" r="1.35"/><circle cx="3" cy="8" r="1.35"/><circle cx="7" cy="8" r="1.35"/><circle cx="3" cy="13" r="1.35"/><circle cx="7" cy="13" r="1.35"/></svg></span>`;
}

/** Priority 1 (top) → green; lower ranks fade linearly toward slate. */
function channelPriorityColor(rank, total) {
  const t = total <= 1 ? 0 : Math.max(0, Math.min(1, (rank - 1) / (total - 1)));
  const a = [32, 248, 136]; // logo mint #20f888
  const b = [100, 116, 139]; // #64748b
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return `rgb(${r},${g},${bl})`;
}

function channelNavHasProblem(id) {
  // Only for channels that were bound — never-connected is inactive, not "problem".
  if (id === 'linkedin') {
    if (!settings?.cookies?.present) return false;
    return settings?.linkedinSessionOk === false;
  }
  if (id === 'x') {
    if (!(settings?.xCookies?.present || settings?.x?.cookies?.present)) return false;
    return settings?.x?.needsPasscode === true || settings?.xSessionOk === false;
  }
  if (id === 'instagram') {
    if (!(settings?.igCookies?.present || settings?.instagram?.cookies?.present)) return false;
    return settings?.igSessionOk === false;
  }
  if (id === 'telegram') {
    if (!channelNavWasBound('telegram')) return false;
    return settings?.tgSessionOk === false || settings?.telegram?.sessionOk === false;
  }
  if (id === 'whatsapp') {
    if (!channelNavWasBound('whatsapp')) return false;
    return settings?.waSessionOk === false || settings?.whatsapp?.sessionOk === false;
  }
  return false;
}

/** Cabinet toggle — LinkedIn defaults on; others opt-in. */
function channelNavIsEnabled(id) {
  const ch = settings?.channels || {};
  if (id === 'linkedin') return ch.linkedin !== false;
  if (id === 'x') return ch.x === true;
  if (id === 'instagram') return ch.instagram === true;
  if (id === 'email' || id === 'gmail' || id === 'outlook') return ch.email === true;
  if (id === 'telegram') return ch.telegram === true;
  if (id === 'whatsapp') return ch.whatsapp === true;
  return false;
}

/** Ever bound (cookies / OAuth / session jar) — even if currently broken. */
function channelNavWasBound(id) {
  const s = settings || {};
  if (id === 'linkedin') return Boolean(s.cookies?.present);
  if (id === 'x') return Boolean(s.xCookies?.present || s.x?.cookies?.present);
  if (id === 'instagram') return Boolean(s.igCookies?.present || s.instagram?.cookies?.present);
  if (id === 'gmail') return Boolean(s.gmail?.connected);
  if (id === 'outlook') return Boolean(s.outlook?.connected);
  if (id === 'email') return Boolean(s.gmail?.connected || s.outlook?.connected);
  if (id === 'telegram') {
    return Boolean(
      s.telegram?.sessionOk ||
        s.tgSessionOk ||
        s.telegram?.status ||
        s.telegram?.needsCookieRepair
    );
  }
  if (id === 'whatsapp') {
    return Boolean(
      s.whatsapp?.sessionOk ||
        s.waSessionOk ||
        s.whatsapp?.status ||
        s.whatsapp?.needsCookieRepair
    );
  }
  return false;
}

/**
 * Active = channel toggle ON **and** session/OAuth linked at least once.
 * Never-connected channels stay inactive (toggle locked off) until Connect succeeds.
 * Problem ≠ inactive: bound-but-broken stays in the active list with !.
 */
function channelNavIsActive(id) {
  return channelNavIsEnabled(id) && channelToggleCanArm(id);
}

function channelNavProblemTitle(id) {
  if (id === 'linkedin') return 'LinkedIn session inactive';
  if (id === 'x') {
    if (settings?.x?.needsPasscode) return 'X chat passcode needed';
    return 'X session inactive';
  }
  if (id === 'instagram') return 'Instagram session inactive';
  if (id === 'telegram') return 'Telegram session inactive';
  if (id === 'whatsapp') return 'WhatsApp session inactive';
  return 'Channel needs attention';
}

/** Compact signature so live-log can refresh sidebar ! badges without a full settings reload. */
function channelHealthSignature(s = settings) {
  if (!s) return '';
  return [
    s.linkedinSessionOk === true ? '1' : '0',
    s.cookies?.present ? '1' : '0',
    s.xSessionOk === true ? '1' : '0',
    s.xCookies?.present || s.x?.cookies?.present ? '1' : '0',
    s.x?.needsPasscode ? '1' : '0',
    s.igSessionOk === true ? '1' : '0',
    s.igCookies?.present || s.instagram?.cookies?.present ? '1' : '0',
    s.tgSessionOk === true || s.telegram?.sessionOk === true ? '1' : '0',
    s.waSessionOk === true || s.whatsapp?.sessionOk === true ? '1' : '0',
  ].join('|');
}

/** Apply /api/agent/live-log `channels` snapshot into in-memory settings. Returns true if nav should redraw. */
function applyChannelHealthFromLive(ch) {
  if (!ch || !settings) return false;
  const prev = channelHealthSignature(settings);
  settings.linkedinSessionOk = ch.linkedinSessionOk === true;
  settings.cookies = { ...(settings.cookies || {}), present: Boolean(ch.cookies?.present) };
  settings.session = {
    ...(settings.session || {}),
    ok: ch.linkedinSessionOk === true,
    needsCookieRepair: ch.linkedinSessionOk !== true,
  };
  settings.xSessionOk = ch.xSessionOk === true;
  settings.xCookies = { ...(settings.xCookies || {}), present: Boolean(ch.xCookies?.present) };
  settings.x = {
    ...(settings.x || {}),
    sessionOk: ch.xSessionOk === true,
    needsPasscode: Boolean(ch.xNeedsPasscode),
    cookies: { ...(settings.x?.cookies || {}), present: Boolean(ch.xCookies?.present) },
    needsCookieRepair: ch.xSessionOk !== true,
  };
  settings.igSessionOk = ch.igSessionOk === true;
  settings.igCookies = { ...(settings.igCookies || {}), present: Boolean(ch.igCookies?.present) };
  settings.instagram = {
    ...(settings.instagram || {}),
    sessionOk: ch.igSessionOk === true,
    cookies: { ...(settings.instagram?.cookies || {}), present: Boolean(ch.igCookies?.present) },
    needsCookieRepair: ch.igSessionOk !== true,
  };
  settings.tgSessionOk = ch.tgSessionOk === true;
  settings.telegram = {
    ...(settings.telegram || {}),
    ...(ch.telegram || {}),
    sessionOk: ch.tgSessionOk === true || ch.telegram?.sessionOk === true,
  };
  settings.waSessionOk = ch.waSessionOk === true;
  settings.whatsapp = {
    ...(settings.whatsapp || {}),
    ...(ch.whatsapp || {}),
    sessionOk: ch.waSessionOk === true || ch.whatsapp?.sessionOk === true,
  };
  return channelHealthSignature(settings) !== prev;
}

function navPriorityBadgeHtml(rank, total) {
  const color = channelPriorityColor(rank, total);
  return `<span class="nav-prio-badge" style="--prio-color:${color}" title="Contact priority ${rank} of ${total}" aria-label="Priority ${rank}">${rank}</span>`;
}

/** Problem channels: ! replaces the priority number square (skipped in ranking). */
function navPriorityProblemBadgeHtml(title) {
  return `<span class="nav-prio-badge nav-prio-badge-problem" title="${escapeAttr(title)}" aria-label="${escapeAttr(title)}">!</span>`;
}

function refreshChannelPriorityBadges(groupEl) {
  const group = groupEl || navEl?.querySelector('.nav-group-channels');
  if (!group) return;
  const rows = [...group.querySelectorAll('.nav-channel-row[data-channel-id]')];
  const activeRows = rows.filter((row) => channelNavIsActive(row.dataset.channelId));
  const healthy = activeRows.filter((row) => !channelNavHasProblem(row.dataset.channelId));
  const total = healthy.length;
  let healthyRank = 0;
  rows.forEach((row) => {
    const id = row.dataset.channelId;
    const inactive = !channelNavIsActive(id);
    const problem = !inactive && channelNavHasProblem(id);
    let badge = row.querySelector('.nav-prio-badge');
    if (inactive) {
      badge?.remove();
      return;
    }
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'nav-prio-badge';
      row.appendChild(badge);
    }
    if (problem) {
      badge.className = 'nav-prio-badge nav-prio-badge-problem';
      badge.textContent = '!';
      badge.style.removeProperty('--prio-color');
      const title = channelNavProblemTitle(id);
      badge.title = title;
      badge.setAttribute('aria-label', title);
      return;
    }
    healthyRank += 1;
    badge.className = 'nav-prio-badge';
    badge.textContent = String(healthyRank);
    badge.style.setProperty('--prio-color', channelPriorityColor(healthyRank, Math.max(1, total)));
    badge.title = `Contact priority ${healthyRank} of ${total}`;
    badge.setAttribute('aria-label', `Priority ${healthyRank}`);
  });
}

let settings = null;
let counts = null;
let page = 'dashboard';
/** @type {{ email?: string, workspaceId?: string, role?: string, displayName?: string, userUnreadSupport?: boolean } | null} */
let haloMe = null;
/** Working copy of Book-a-meeting weekly schedule (Sales Brain). */
let brainBookingDraft = null;
/** Brain Outcome catalog (mirrors outcomePolicy.js). */
const BRAIN_OUTCOMES = [
  {
    id: 'meeting',
    label: 'Book a meeting',
    oneLiner: 'Get the lead to agree on a specific time to talk (demo, screen, or partner call).',
    icon: 'meeting',
  },
  {
    id: 'conversion',
    label: 'Get a yes',
    oneLiner: 'Get an explicit yes to your action — buy, renew, RSVP, join waitlist, or accept an offer.',
    icon: 'conversion',
  },
  {
    id: 'qualification',
    label: 'Qualify the lead',
    oneLiner: 'Collect the answers you need to decide if they are a fit before you go further.',
    icon: 'qualification',
  },
  {
    id: 'insight',
    label: 'Learn from them',
    oneLiner: 'Get a real answer to your research or feedback question, not just a polite reply.',
    icon: 'insight',
  },
  {
    id: 'introduction',
    label: 'Get an intro',
    oneLiner: 'Get a concrete introduction, referral, or mention to a specific person or channel.',
    icon: 'introduction',
  },
  {
    id: 'custom',
    label: 'Custom',
    oneLiner: 'Build your own Active / Lost rules with condition blocks.',
    icon: 'custom',
  },
];
const OUTCOME_LEGACY = {
  book_a_call: 'meeting',
  purchase: 'conversion',
  qualify: 'qualification',
  referral: 'introduction',
};
const CUSTOM_BLOCK_TYPE_OPTS = [
  { id: 'after_first_outbound', label: 'After 1st message is sent (by us)' },
  { id: 'after_first_inbound', label: 'After 1st reply received (from lead)' },
  { id: 'after_nth_outbound', label: 'After N messages sent by us' },
  { id: 'after_nth_inbound', label: 'After N replies from lead' },
  { id: 'message_contains', label: 'Message contains…' },
  { id: 'no_reply_within', label: 'No reply within X days' },
  { id: 'llm_condition', label: 'AI judges…' },
];
const CLIENT_SILHOUETTE_ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

function normalizeBrainOutcomeId(raw) {
  const s = String(raw || '').trim();
  if (OUTCOME_LEGACY[s]) return OUTCOME_LEGACY[s];
  if (BRAIN_OUTCOMES.some((o) => o.id === s)) return s;
  return '';
}
const BOOKING_WEEK_DAYS = [
  { id: 'mon', label: 'Monday' },
  { id: 'tue', label: 'Tuesday' },
  { id: 'wed', label: 'Wednesday' },
  { id: 'thu', label: 'Thursday' },
  { id: 'fri', label: 'Friday' },
  { id: 'sat', label: 'Saturday' },
  { id: 'sun', label: 'Sunday' },
];
/** Half/quarter-hour offsets that Etc/GMT cannot express — IANA value, UTC label only. */
const BOOKING_TZ_FRACTIONAL = [
  { hours: -9.5, value: 'Pacific/Marquesas' },
  { hours: -3.5, value: 'America/St_Johns' },
  { hours: 3.5, value: 'Asia/Tehran' },
  { hours: 4.5, value: 'Asia/Kabul' },
  { hours: 5.5, value: 'Asia/Kolkata' },
  { hours: 5.75, value: 'Asia/Kathmandu' },
  { hours: 6.5, value: 'Asia/Yangon' },
  { hours: 8.75, value: 'Australia/Eucla' },
  { hours: 9.5, value: 'Australia/Darwin' },
  { hours: 10.5, value: 'Australia/Lord_Howe' },
  { hours: 12.75, value: 'Pacific/Chatham' },
];

/** Etc/GMT sign is inverted vs UTC (Etc/GMT-2 === UTC+2). */
function etcGmtForUtcHours(hours) {
  const h = Math.trunc(hours);
  if (h === 0) return 'UTC';
  return `Etc/GMT${h > 0 ? '-' : '+'}${Math.abs(h)}`;
}

function formatUtcOffsetLabel(hours) {
  const sign = hours >= 0 ? '+' : '−';
  const abs = Math.abs(Number(hours) || 0);
  const h = Math.floor(abs);
  const m = Math.round((abs - h) * 60);
  return `UTC${sign}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function tzOffsetHoursNow(timeZone) {
  const tz = String(timeZone || '').trim();
  if (!tz) return null;
  try {
    const date = new Date();
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      })
        .formatToParts(date)
        .filter((p) => p.type !== 'literal')
        .map((p) => [p.type, p.value])
    );
    const hour = Number(parts.hour) % 24; // some engines emit 24:00
    const asUtc = Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      hour,
      Number(parts.minute),
      Number(parts.second)
    );
    return (asUtc - date.getTime()) / 3600000;
  } catch {
    return null;
  }
}

/** Globe-wide UTC offsets for Book-a-meeting — labels are offsets, not city names. */
function bookingTimezoneOptions() {
  const byHours = new Map();
  for (let h = -12; h <= 14; h += 1) {
    byHours.set(h, { value: etcGmtForUtcHours(h), label: formatUtcOffsetLabel(h), hours: h });
  }
  for (const row of BOOKING_TZ_FRACTIONAL) {
    byHours.set(row.hours, {
      value: row.value,
      label: formatUtcOffsetLabel(row.hours),
      hours: row.hours,
    });
  }
  return [...byHours.values()].sort((a, b) => a.hours - b.hours);
}

function resolveBookingTimezoneOption(currentTz) {
  const opts = bookingTimezoneOptions();
  const cur = String(currentTz || '').trim();
  if (!cur) return { opts, selected: opts.find((o) => o.value === 'UTC')?.value || 'UTC' };
  if (opts.some((o) => o.value === cur)) return { opts, selected: cur };
  const hours = tzOffsetHoursNow(cur);
  if (hours != null) {
    let best = opts[0];
    let bestDist = Infinity;
    for (const o of opts) {
      const d = Math.abs(o.hours - hours);
      if (d < bestDist) {
        best = o;
        bestDist = d;
      }
    }
    if (bestDist < 0.2) return { opts, selected: best.value };
  }
  // Legacy city IANA still saved — keep as value, show its live UTC offset.
  const label = hours != null ? formatUtcOffsetLabel(hours) : cur;
  return {
    opts: [{ value: cur, label, hours: hours ?? 0 }, ...opts],
    selected: cur,
  };
}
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
/** Messages inbox (Telegram-style). */
let messagesLeads = [];
let messagesSelectedId = '';
let messagesLead = null;
let messagesQuery = '';
let messagesLoading = false;
/** Soft inbox poll in flight (Messages list + open thread without full page reload). */
let messagesInboxPollBusy = false;
let messagesInboxPollTick = 0;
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
/** Bumped on every new Sign in / poll start so in-flight status calls with a dead token are ignored. */
let linkedInLoginPollGen = 0;

const view = document.getElementById('view');
const titleEl = document.getElementById('page-title');
const subtitleEl = document.getElementById('page-subtitle');
const navEl = document.getElementById('nav');
const navBrainSlot = document.getElementById('nav-brain-slot');
const toastEl = document.getElementById('toast');
const bellBadge = document.getElementById('account-badge');
const accountMenuBellBadge = document.getElementById('account-menu-bell-badge');
const notifyPanel = document.getElementById('notify-panel');
const notifyBackdrop = document.getElementById('notify-backdrop');
const notifyList = document.getElementById('notify-list');
const topActions = document.querySelector('.top-actions');

function paintToast(msg, kind = '') {
  if (!toastEl) return;
  const text = String(msg || '');
  const msgEl = toastEl.querySelector('.toast-msg');
  if (msgEl) msgEl.textContent = text;
  else toastEl.textContent = text;
  toastEl.classList.remove('err', 'warn', 'sticky', 'ok');
  if (kind === 'err') toastEl.classList.add('err');
  else if (kind === 'warn') toastEl.classList.add('warn');
  else toastEl.classList.add('ok');
  toastEl.classList.remove('hidden');
  toastEl.classList.remove('toast-out');
  // retrigger enter animation
  toastEl.classList.remove('toast-in');
  void toastEl.offsetWidth;
  toastEl.classList.add('toast-in');
}

function hideToast() {
  if (!toastEl || toastEl.classList.contains('hidden')) return;
  toastEl.classList.remove('toast-in');
  toastEl.classList.add('toast-out');
  clearTimeout(toast._hideAnim);
  toast._hideAnim = setTimeout(() => {
    toastEl.classList.add('hidden');
    toastEl.classList.remove('toast-out');
  }, 220);
}

function toast(msg, err = false, ms = 3200) {
  paintToast(msg, err ? 'err' : 'ok');
  clearTimeout(toast._t);
  if (ms > 0) toast._t = setTimeout(() => hideToast(), ms);
}

function toastWarn(msg, ms = 0) {
  paintToast(msg, 'warn');
  if (ms === 0) toastEl.classList.add('sticky');
  else toastEl.classList.remove('sticky');
  clearTimeout(toast._t);
  if (ms > 0) toast._t = setTimeout(() => hideToast(), ms);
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
    title: 'Approve in the LinkedIn app',
    body: 'Open LinkedIn on your phone and tap Approve. This closes automatically.',
    toast: 'Approve the sign-in in your LinkedIn app',
    notifyTitle: 'LinkedIn sign-in waiting',
    notifyBody: 'Tap Approve in your LinkedIn app',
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
    title: 'LinkedIn verification',
    body: 'Complete the next step LinkedIn shows. This popup updates automatically.',
    toast: 'Complete LinkedIn verification in the popup',
    notifyTitle: 'LinkedIn verification',
    notifyBody: 'Complete the step in the H.A.L.O. popup',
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
  const liveToken = st?.token || linkedInActiveRepairToken || '';
  if (fallback) {
    if (liveToken) {
      fallback.href = `/repair.html?token=${encodeURIComponent(liveToken)}`;
      fallback.onclick = null;
    } else {
      fallback.href = '#';
      fallback.onclick = (ev) => {
        ev.preventDefault();
        toast('Sign-in session expired — press Sign in again.', true, 6000);
      };
    }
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
              <p class="li-challenge-status" id="li-challenge-app-status"><span class="li-finish-spinner" aria-hidden="true"></span><span>Phone → LinkedIn → <strong>Approve</strong>. Keep this open.</span></p>
            </div>
            <div class="li-challenge-extra-block hidden" id="li-challenge-generic-block">
              <p class="li-challenge-status" id="li-challenge-generic-status"><span class="li-finish-spinner" aria-hidden="true"></span><span>Waiting for LinkedIn’s next step…</span></p>
            </div>
          </div>
          <p class="muted li-captcha-fallback">
            <a id="li-captcha-repair-fallback" href="#" target="_blank" rel="noopener">Open live screen</a>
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
      'position:relative;z-index:1;width:min(520px,100%);max-height:min(90vh,820px);overflow:auto;border-radius:14px;border:1px solid rgba(252,211,77,0.35);background:#1c1c1c;background-color:#1c1c1c;color:#e0e0e0;opacity:1;isolation:isolate;box-shadow:0 28px 72px rgba(0,0,0,0.65);padding:16px 18px 18px;';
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
  modal.classList.remove('is-finishing');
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
  if (!res.ok || data.ok === false) {
    const err = new Error(data.error || data.output || `HTTP ${res.status}`);
    err.data = data;
    err.status = res.status;
    throw err;
  }
  return data;
}

/** Soft green pulse when session live; static gray when not. Replaces Active/Inactive text badges. */
function sessionStatusDot(ok) {
  const live = Boolean(ok);
  return `<span class="session-status-dot${live ? ' is-live' : ''}" title="${live ? 'Session active' : 'Session inactive'}" aria-label="${live ? 'Session active' : 'Session inactive'}"></span>`;
}

function switchEl(id, checked, title, { disabled = false } = {}) {
  return `<label class="switch${disabled ? ' is-disabled' : ''}" title="${escapeAttr(title || 'Toggle')}">
    <input type="checkbox" id="${escapeAttr(id)}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''} />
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
  { label: '', ids: ['dashboard', 'crm', 'messages'], hideLabel: true },
  { label: '', ids: ['channels'], allChannels: true, hideLabel: true },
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
      'Up to 250 Network leads',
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
      'Up to 1,000 Network leads',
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
      'Up to 3,000 Network leads',
      'Priority enrich capacity',
      'Faster support SLA',
      'Onboarding call with WAFFi',
      'Custom limits on request',
    ],
  },
];
function setPageHeader(title, _subtitle = '') {
  // Visible page titles removed from the topbar — keep a11y + browser tab only.
  const label = String(title || 'H.A.L.O.').trim() || 'H.A.L.O.';
  if (titleEl) {
    titleEl.textContent = label;
    titleEl.title = label;
  }
  try {
    document.title = `${label} — H.A.L.O.`;
  } catch {
    /* ignore */
  }
  if (subtitleEl) {
    subtitleEl.textContent = '';
    subtitleEl.hidden = true;
    subtitleEl.classList.add('hidden');
  }
}

/* ── Live automation terminal (sanitized agent log) ── */
const liveTermLineEl = document.getElementById('halo-live-term-line');
const liveTermRootEl = document.getElementById('halo-live-term');
let liveTermSince = 0;
let liveTermQueue = [];
let liveTermBusy = false;
let liveTermLastText = '';
let liveTermTimer = null;
/** @type {{ setState?: (s: string) => void, destroy?: () => void } | null} */
let liveTermPixel = null;
let liveTermGreeted = false;
let liveTermPhase = 'waiting';
let liveTermLastActivityAt = 0;
let liveTermIdleShownAt = 0;
let liveTermIdleIdx = 0;

const LIVE_WAIT_COPY = {
  paused: [
    'Outreach is paused — hit Activate when you are ready',
    'Paused — no stages run until you Activate again',
  ],
  busy: [
    'Working now — hang tight',
    'Browser is busy — your cabinet is next',
    'Progress also lands in the notifications bell',
  ],
  waiting: [
    'Between cycles — Stage A / B will run on schedule',
    'Quiet for a moment — watching for the next window',
    'All good — next activity appears here and in the bell',
    'Tip: Activate nudges a run sooner if outreach is on',
  ],
};

function conversationOutboundWho() {
  const n = String(haloMe?.displayName || '').trim();
  return n || 'H.A.L.O.';
}

function liveTermGreetingText() {
  const name = String(haloMe?.displayName || '').trim();
  const hour = new Date().getHours();
  let hello = 'Good afternoon';
  if (hour >= 5 && hour < 12) hello = 'Good morning';
  else if (hour >= 12 && hour < 17) hello = 'Good afternoon';
  else if (hour >= 17 && hour < 22) hello = 'Good evening';
  else hello = 'Good night';
  return name ? `${hello}, ${name}.` : `${hello}.`;
}

function setLiveTermPixelState(state) {
  try {
    liveTermPixel?.setState?.(state);
  } catch {
    /* ignore */
  }
}

function mountLiveTermPixel() {
  const logoEl = document.getElementById('halo-live-term-logo');
  if (!logoEl || logoEl.dataset.pixelMounted === '1') return;
  const mount =
    typeof window.mountHaloTermMatrix === 'function'
      ? window.mountHaloTermMatrix
      : typeof window.mountHaloPixelLoader === 'function'
        ? window.mountHaloPixelLoader
        : null;
  if (!mount) {
    console.warn('[halo] mountHaloTermMatrix missing — check /haloTermMatrix.js');
    return;
  }
  logoEl.dataset.pixelMounted = '1';
  // Ambient 12×12 matrix — invisible until pixels light during typing
  // 31 = 16×1px cells + 15×1px gaps — guarantees identical pixel squares
  liveTermPixel = mount(logoEl, { size: 31, state: 'idle', gap: 1 });
}

function enqueueLiveTermLine(text) {
  const t = String(text || '').trim();
  if (!t || t === liveTermLastText) return;
  if (liveTermQueue[liveTermQueue.length - 1] === t) return;
  liveTermQueue.push(t);
  if (liveTermQueue.length > 40) liveTermQueue.splice(0, liveTermQueue.length - 40);
  void drainLiveTermQueue();
}

function liveTermCharDelay(text, index) {
  const len = String(text || '').length;
  // Smooth + slower typewriter; slight cadence so it does not feel mechanical
  let base = len > 90 ? 22 : len > 55 ? 28 : 36;
  if (liveTermQueue.length > 3) base = Math.max(16, base - 10);
  else if (liveTermQueue.length > 1) base = Math.max(20, base - 6);
  const ch = text[index] || '';
  if (ch === ' ') return base + 10;
  if (ch === ',' || ch === ';' || ch === ':') return base + 40;
  if (ch === '.' || ch === '!' || ch === '?') return base + 70;
  return base + Math.round(Math.sin(index / 3) * 4);
}

function setLiveTermPhaseUi(phase) {
  liveTermPhase = phase || 'waiting';
  if (!liveTermRootEl) return;
  liveTermRootEl.classList.toggle('is-waiting', liveTermPhase === 'waiting' || liveTermPhase === 'busy');
  liveTermRootEl.classList.toggle('is-paused', liveTermPhase === 'paused');
  liveTermRootEl.classList.toggle('is-busy', liveTermPhase === 'busy');
  liveTermRootEl.dataset.phase = liveTermPhase;
}

function pickLiveWaitCopy(phase, serverIdle) {
  const key = LIVE_WAIT_COPY[phase] ? phase : 'waiting';
  const pool = LIVE_WAIT_COPY[key] || LIVE_WAIT_COPY.waiting;
  if (serverIdle && liveTermIdleIdx === 0) return serverIdle;
  const msg = pool[liveTermIdleIdx % pool.length];
  liveTermIdleIdx += 1;
  return msg;
}

function maybeEnqueueIdleLine(phase, serverIdle) {
  if (liveTermBusy || liveTermQueue.length) return;
  const now = Date.now();
  // Keep real activity on screen briefly before rotating wait copy
  if (liveTermLastActivityAt && now - liveTermLastActivityAt < 12_000) return;
  if (liveTermIdleShownAt && now - liveTermIdleShownAt < 16_000) return;
  const text = pickLiveWaitCopy(phase, serverIdle);
  if (!text || text === liveTermLastText) return;
  liveTermIdleShownAt = now;
  enqueueLiveTermLine(text);
}

async function drainLiveTermQueue() {
  if (liveTermBusy || !liveTermLineEl) return;
  const next = liveTermQueue.shift();
  if (!next) return;
  liveTermBusy = true;
  setLiveTermPixelState('working');
  const prev = liveTermLineEl.textContent || '';
  if (prev && prev !== next) {
    liveTermLineEl.classList.remove('is-typing');
    liveTermLineEl.classList.add('is-escaping');
    await new Promise((r) => setTimeout(r, 480));
    liveTermLineEl.classList.remove('is-escaping');
    liveTermLineEl.style.transform = '';
  }
  liveTermLineEl.textContent = '';
  liveTermLineEl.classList.add('is-typing');
  for (let i = 0; i < next.length; i++) {
    liveTermLineEl.textContent = next.slice(0, i + 1);
    await new Promise((r) => setTimeout(r, liveTermCharDelay(next, i)));
    if (liveTermQueue.length > 3 && i > 28) {
      liveTermLineEl.textContent = next;
      break;
    }
  }
  liveTermLineEl.classList.remove('is-typing');
  liveTermLastText = next;
  liveTermBusy = false;
  if (liveTermQueue.length) {
    void drainLiveTermQueue();
  } else {
    // Soft pulse while waiting / busy; resting glyph when paused or quiet
    if (liveTermPhase === 'busy') setLiveTermPixelState('working');
    else setLiveTermPixelState('idle');
  }
}

/** Re-paint open channel page when session flips (extension Sync / repair) — no full reload. */
function softRefreshOpenChannelPage() {
  try {
    if (page === 'linkedin') {
      const ok =
        settings?.session?.ok === true &&
        !settings?.session?.needsCookieRepair &&
        settings?.cookies?.present;
      const showingLogin = Boolean(document.getElementById('li-session-form'));
      const showingActive = Boolean(document.querySelector('.ch-page .li-session-active'));
      if ((ok && showingLogin) || (!ok && showingActive && !showingLogin) || (ok && !showingActive)) {
        renderLinkedIn();
      }
      return;
    }
    if (page === 'instagram') {
      const ok = igSessionOkFromSettings(settings);
      const showingLogin = Boolean(document.querySelector('.ch-page .ch-auth, .ch-page .ig-auth'));
      const showingActive = Boolean(document.querySelector('.ch-page .li-session-active'));
      if ((ok && showingLogin) || (!ok && showingActive) || (ok && !showingActive && showingLogin)) {
        renderInstagram();
      }
      return;
    }
    if (page === 'x' || page === 'twitter') {
      const ok =
        settings?.xSessionOk === true ||
        (settings?.x?.sessionOk === true && !settings?.x?.needsCookieRepair);
      const showingLogin = Boolean(document.getElementById('x-session-form'));
      const showingActive = Boolean(document.querySelector('.ch-page .li-session-active'));
      if ((ok && showingLogin) || (!ok && showingActive) || (ok && !showingActive && showingLogin)) {
        renderX();
      }
      return;
    }
    if (page === 'telegram') {
      const ok = settings?.tgSessionOk === true || settings?.telegram?.sessionOk === true;
      const showingLogin = Boolean(document.querySelector('.tg-login-card'));
      if (ok && showingLogin) renderTelegram();
      return;
    }
    if (page === 'whatsapp') {
      const ok = settings?.waSessionOk === true || settings?.whatsapp?.sessionOk === true;
      const showingLogin = Boolean(document.querySelector('.wa-page .tg-login-card, .wa-login-card'));
      if (ok && showingLogin) renderWhatsApp();
    }
  } catch {
    /* ignore */
  }
}

/** Fingerprint for soft Messages list refresh (notes + status + order). */
function messagesInboxFingerprint(leads) {
  return (leads || [])
    .map((l) => {
      const last = messagesThreadMeta(l).last;
      return `${l.id}:${l.status || ''}:${String(l.notes || '').length}:${last?.at || ''}:${last?.side || ''}`;
    })
    .join('|');
}

/**
 * Poll open Messages / CRM Conversation thread so inbound + delivery badges appear
 * without a full page reload (not only when outbound is queued).
 */
async function pollOpenConversationNotes() {
  const lead =
    page === 'messages'
      ? messagesLead
      : page === 'crm' && crmDrawerLead && crmDrawerTab === 'conversation'
        ? crmDrawerLead
        : null;
  if (!lead?.id) return false;
  try {
    const data = await api(`/api/crm/leads/${encodeURIComponent(lead.id)}`);
    const fresh = data?.lead;
    if (!fresh?.id) return false;
    if (
      String(fresh.notes || '') === String(lead.notes || '') &&
      String(fresh.status || '') === String(lead.status || '')
    ) {
      return false;
    }
    const th = document.querySelector(
      page === 'messages'
        ? '#messages-thread-pane .halo-chat-thread'
        : '[data-crm-pane="conversation"] .halo-chat-thread'
    );
    const nearBottom = th ? th.scrollHeight - th.scrollTop - th.clientHeight < 96 : true;
    refreshConversationUi({ ...lead, ...fresh });
    if (nearBottom) {
      const th2 = document.querySelector(
        page === 'messages'
          ? '#messages-thread-pane .halo-chat-thread'
          : '[data-crm-pane="conversation"] .halo-chat-thread'
      );
      if (th2) th2.scrollTop = th2.scrollHeight;
    }
    return true;
  } catch {
    return false;
  }
}

/** @deprecated name kept for call sites — always polls notes now. */
async function pollOpenConversationDeliveries() {
  return pollOpenConversationNotes();
}

/**
 * Soft-refresh Messages inbox list for every cabinet session so new inbound
 * from Stage B inbox-sync shows up without reloading the webpage.
 */
async function pollMessagesInbox() {
  if (page !== 'messages' || messagesInboxPollBusy || messagesLoading) return;
  messagesInboxPollBusy = true;
  try {
    const params = new URLSearchParams({ limit: '200' });
    if (messagesQuery) params.set('q', messagesQuery);
    const data = await api(`/api/crm/messages?${params}`);
    const next = sortMessagesLeads(data.leads || []).filter(
      (l) => parseConversationNotes(l.notes).length > 0
    );
    if (messagesInboxFingerprint(next) === messagesInboxFingerprint(messagesLeads)) {
      // List unchanged — still refresh open thread notes (inbound mid-chat).
      await pollOpenConversationNotes();
      return;
    }
    const selectedId = messagesSelectedId;
    const th = document.querySelector('#messages-thread-pane .halo-chat-thread');
    const nearBottom = th ? th.scrollHeight - th.scrollTop - th.clientHeight < 96 : true;
    const prevScroll = th?.scrollTop || 0;
    messagesLeads = next;
    if (selectedId) {
      messagesLead = messagesLeads.find((l) => l.id === selectedId) || null;
      if (!messagesLead) messagesSelectedId = '';
    }
    paintMessagesPage();
    const th2 = document.querySelector('#messages-thread-pane .halo-chat-thread');
    if (th2) th2.scrollTop = nearBottom ? th2.scrollHeight : prevScroll;
  } catch {
    /* ignore transient */
  } finally {
    messagesInboxPollBusy = false;
  }
}

async function pollLiveTerminal() {
  try {
    const data = await api(`/api/agent/live-log?since=${liveTermSince}&limit=20`);
    if (!data?.ok) return;
    const lines = Array.isArray(data.lines) ? data.lines : [];
    const phase = data.phase || (data.idle ? 'waiting' : 'quiet');
    setLiveTermPhaseUi(phase);
    let manualDeliveryTouch = false;
    if (lines.length) {
      liveTermLastActivityAt = Date.now();
      liveTermIdleShownAt = 0;
      for (const row of lines) {
        enqueueLiveTermLine(row.text);
        if (/Manual send (OK|FAILED)/i.test(String(row.text || ''))) manualDeliveryTouch = true;
      }
      liveTermSince = Number(data.nextSince) || liveTermSince + lines.length;
    } else {
      maybeEnqueueIdleLine(phase, data.idle);
    }
    // If file grew from zero / agent restarted, jump to end once when far behind
    if (Number(data.total) > liveTermSince + 50) {
      liveTermSince = Math.max(0, Number(data.total) - 5);
    }
    // Live sidebar channel ! badges — no full page reload required.
    if (data.channels && applyChannelHealthFromLive(data.channels)) {
      renderNav();
      softRefreshOpenChannelPage();
    } else if (data.channels) {
      // Health unchanged but DOM may still show stale login after Sync.
      softRefreshOpenChannelPage();
    }
    // Live chat updates for every signed-in cabinet (no webpage reload).
    messagesInboxPollTick += 1;
    if (manualDeliveryTouch || page === 'messages' || (page === 'crm' && crmDrawerTab === 'conversation')) {
      if (page === 'messages' && (manualDeliveryTouch || messagesInboxPollTick % 2 === 0)) {
        // ~5s list refresh while on Messages; open thread every tick via pollMessagesInbox/notes.
        await pollMessagesInbox();
      } else if (manualDeliveryTouch) {
        await pollOpenConversationNotes();
      } else {
        void pollOpenConversationNotes();
      }
    }
  } catch {
    /* ignore transient */
  }
}

function startLiveTerminal() {
  if (liveTermTimer || !liveTermLineEl) return;
  mountLiveTermPixel();
  setLiveTermPhaseUi('waiting');
  if (!liveTermGreeted) {
    liveTermGreeted = true;
    enqueueLiveTermLine(liveTermGreetingText());
  }
  void pollLiveTerminal();
  liveTermTimer = setInterval(() => {
    void pollLiveTerminal();
  }, 2500);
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
      <div class="dash-donut-legend" aria-label="Network legend">${legend}</div>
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
  return '#20f888';
}

function leadScoreTooltip(breakdown) {
  if (!breakdown || typeof breakdown !== 'object') return 'ICP fit vs Target Audience (1–10)';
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
    ${!compact && !has ? '<p class="muted crm-drawer-hint">Filled after enrich vs Target Audience (Inspector).</p>' : ''}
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
  return `<div class="crm-kanban-card${props.length ? '' : ' crm-kanban-card-compact'}${isCrmPinned(lead.id) ? ' is-pinned' : ''}${leadHasAnyContact(lead) ? '' : ' is-no-contact'}" draggable="true" data-lead-id="${escapeAttr(lead.id)}" data-lead-status="${escapeAttr(lead.status)}" title="Drag to move · click to open">
    <div class="crm-kanban-card-top">
      <div class="crm-kanban-card-name">${crmLeadNameWarnHtml(lead)}${isCrmPinned(lead.id) ? '<span class="crm-pin-mark" title="Pinned" aria-hidden="true"><svg viewBox="0 0 24 24" width="12" height="12"><path fill="currentColor" d="M16 3a1 1 0 0 1 1 1v2.17l1.55.78a1 1 0 0 1 .45 1.34l-2.2 4.4V19a1 1 0 1 1-2 0v-2.31l-2.2-4.4a1 1 0 0 1 .45-1.34L15 6.17V4a1 1 0 0 1 1-1z"/></svg></span>' : ''}${escapeHtml(lead.name || 'Untitled')}</div>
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
  const icoProps =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>';
  const icoSort =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5v14M5.5 8.5 8 6l2.5 2.5M16 19V5M13.5 15.5 16 18l2.5-2.5"/></svg>';
  const icoFilter =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16l-5.5 7.2V19l-5 1.5v-7.3L4 6z"/></svg>';
  return `<div class="crm-settings-head crm-settings-head-root"><span>View settings</span></div>
    <div class="crm-settings-nav">
      <button type="button" class="crm-settings-nav-item" data-crm-settings-panel="properties">
        <span class="crm-settings-nav-ico" aria-hidden="true">${icoProps}</span>
        <span class="crm-settings-nav-title">Properties</span>
        <span class="crm-settings-nav-meta muted">${propsOn} on card</span>
        <span class="crm-settings-chevron" aria-hidden="true">›</span>
      </button>
      <button type="button" class="crm-settings-nav-item" data-crm-settings-panel="sort">
        <span class="crm-settings-nav-ico" aria-hidden="true">${icoSort}</span>
        <span class="crm-settings-nav-title">Sort</span>
        <span class="crm-settings-nav-meta muted">${escapeHtml(sortLabel)}</span>
        <span class="crm-settings-chevron" aria-hidden="true">›</span>
      </button>
      <button type="button" class="crm-settings-nav-item" data-crm-settings-panel="filter">
        <span class="crm-settings-nav-ico" aria-hidden="true">${icoFilter}</span>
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
    <div class="crm-props-dropdown hidden" id="crm-props-dropdown" role="dialog" aria-label="Network view settings">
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
  polishUiSelects(el);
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
      if (parent) polishUiSelects(parent);
    };

    const bindFilterRule = (idx) => {
      document.querySelector(`[data-crm-filter-field="${idx}"]`)?.addEventListener('change', (e) => {
        const def = crmFieldDef(e.target.value);
        const ops = CRM_FILTER_OPS[def.type] || CRM_FILTER_OPS.text;
        crmFilters[idx].field = e.target.value;
        crmFilters[idx].op = ops[0]?.id || 'contains';
        crmFilters[idx].value = '';
        const opSel = document.querySelector(`[data-crm-filter-op="${idx}"]`);
        if (opSel) {
          opSel.innerHTML = crmFilterOpOptions(crmFilters[idx].field, crmFilters[idx].op);
          polishUiSelects(opSel.closest('.halo-select')?.parentElement || opSel.parentElement);
        }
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
        <td><strong class="crm-table-name">${crmLeadNameWarnHtml(lead)}${escapeHtml(lead.name || 'Untitled')}</strong></td>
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
  {
    id: 'identity',
    label: 'General',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.2" stroke="currentColor" stroke-width="1.7"/><path d="M5.5 19c1.6-3 3.9-4.5 6.5-4.5S16.9 16 18.5 19" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  },
  {
    id: 'contact',
    label: 'Contact',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 10.5h8M8 14h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M6.5 5.5h11A1.5 1.5 0 0 1 19 7v10.5a1.5 1.5 0 0 1-1.5 1.5H11l-3.2 2.2a.6.6 0 0 1-.95-.5V19H6.5A1.5 1.5 0 0 1 5 17.5V7A1.5 1.5 0 0 1 6.5 5.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  },
  {
    id: 'fit',
    label: 'Fit',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M4.5 14.5 12 7l7.5 7.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  {
    id: 'conversation',
    label: 'Conversation',
    icon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 6.5h14A1.5 1.5 0 0 1 20.5 8v7A1.5 1.5 0 0 1 19 16.5h-6.2L9.2 19.3a.55.55 0 0 1-.9-.45V16.5H5A1.5 1.5 0 0 1 3.5 15V8A1.5 1.5 0 0 1 5 6.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  },
];

function crmDrawerMetric(label, value, extraStyle = '') {
  const v = String(value || '').trim() || '—';
  const style = extraStyle ? ` style="${escapeAttr(extraStyle)}"` : '';
  return `<div class="crm-drawer-metric"><span class="crm-drawer-metric-label">${escapeHtml(label)}</span><span class="crm-drawer-metric-val" title="${escapeAttr(v)}"${style}>${escapeHtml(crmTextPreview(v, 28))}</span></div>`;
}

function linkKindFromUrl(url) {
  let raw = String(url || '').trim();
  if (!raw) return 'website';
  // Bare hostnames ("linkedin.com/in/…") must parse as URLs or they fall through to website.
  if (!/^[a-z][a-z0-9+.-]*:/i.test(raw) && /^[a-z0-9.-]+\.[a-z]{2,}/i.test(raw)) {
    raw = `https://${raw}`;
  }
  let host = '';
  try {
    host = new URL(raw).hostname.replace(/^www\./i, '').toLowerCase();
  } catch {
    const lower = String(url || '').toLowerCase();
    if (lower.includes('linkedin.com')) return 'linkedin';
    if (lower.includes('instagram.com')) return 'instagram';
    if (lower.includes('x.com') || lower.includes('twitter.com')) return 'x';
    if (lower.includes('t.me') || lower.includes('telegram.me')) return 'telegram';
    if (lower.includes('wa.me') || lower.includes('whatsapp')) return 'whatsapp';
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
  outlook: ICONS.outlook,
  gmail:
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
  outlook: 'Outlook',
  gmail: 'Gmail',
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
  if (/\boutlook\b/i.test(raw.slice(0, 120))) return 'outlook';
  if (/\bgmail\b/i.test(raw.slice(0, 120))) return 'gmail';
  if (/\bemail\b/i.test(raw.slice(0, 120))) return 'email';
  // Historical HALO notes were LinkedIn DMs
  return 'linkedin';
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

/** Messages list: today → HH:mm; older → DD/MM/YYYY. */
function messagesListTimeLabel(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startMsg = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  if (startMsg === startToday) {
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }
  const dd = String(d.getDate()).padStart(2, '0');
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mo}/${d.getFullYear()}`;
}

/** Keep CRM + Messages in-memory copies of the same lead in sync. */
function syncLeadNotesEverywhere(lead) {
  if (!lead?.id) return;
  const id = lead.id;
  const idx = crmLeads.findIndex((l) => l.id === id);
  if (idx >= 0) crmLeads[idx] = { ...crmLeads[idx], ...lead };
  if (crmKanban && typeof crmKanban === 'object') {
    for (const st of CRM_STATUSES) {
      const list = crmKanban[st] || [];
      const i = list.findIndex((l) => l.id === id);
      if (i >= 0) list[i] = { ...list[i], ...lead };
    }
  }
  const mi = messagesLeads.findIndex((l) => l.id === id);
  if (mi >= 0) messagesLeads[mi] = { ...messagesLeads[mi], ...lead };
  if (messagesLead?.id === id) messagesLead = { ...messagesLead, ...lead };
  if (crmDrawerLead?.id === id) crmDrawerLead = { ...crmDrawerLead, ...lead };
}

function conversationChannelHint(lead) {
  const ch = String(lead?.contactChannel || '').trim().toLowerCase();
  if (CHANNEL_MSG_LABELS[ch]) return CHANNEL_MSG_LABELS[ch];
  const fromUrl = (() => {
    try {
      const u = String(lead?.url || '');
      if (/linkedin\.com\/in\//i.test(u)) return 'LinkedIn';
      if (/(?:x\.com|twitter\.com)\//i.test(u)) return 'X';
      if (/instagram\.com\//i.test(u)) return 'Instagram';
      if (/^mailto:/i.test(u) || lead?.email) return 'Email';
    } catch {
      /* ignore */
    }
    return '';
  })();
  return fromUrl || 'channel';
}

const CRM_LEAD_NO_CONTACT_ICON =
  '<svg class="crm-lead-warn-ico" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path class="crm-lead-warn-tri" fill="#f59e0b" d="M12 2.6 1.6 20.8c-.35.6.1 1.35.8 1.35h19.2c.7 0 1.15-.75.8-1.35L12 2.6z"/><path class="crm-lead-warn-bang" fill="#111827" d="M11.15 9.1h1.7v5.6h-1.7zm0 7h1.7V18h-1.7z"/></svg>';

const HALO_MSG_FAIL_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>';

/** HALO automation badge (outgoing bubbles) — robot head with antenna. */
const HALO_MSG_BOT_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 3v3"/><rect x="5" y="6" width="14" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><rect x="8.2" y="10.2" width="2.4" height="4.2" rx="0.4" fill="currentColor"/><rect x="13.4" y="10.2" width="2.4" height="4.2" rx="0.4" fill="currentColor"/></svg>';

function parseConversationNotes(notes) {
  const raw = String(notes || '').replace(/\r\n/g, '\n').trim();
  if (!raw) return [];
  const chunks = raw.split(/\n(?=\[\d{4}-\d{2}-\d{2}T[^\]]+\])/);
  const messages = [];
  const byQueue = new Map();
  for (const chunk of chunks) {
    const header = chunk.match(/^\[([^\]]+)\]\s*([\s\S]*)$/);
    if (!header) continue;
    const at = header[1];
    const body = header[2];
    const channel = inferNoteChannel(body);
    const deliveryMatch = body.match(/\bdelivery=(queued|sent|failed)\b/i);
    const delivery = deliveryMatch ? deliveryMatch[1].toLowerCase() : '';
    const queueMatch = body.match(/\bqueueId=([a-zA-Z0-9_-]+)\b/);
    const queueId = queueMatch ? queueMatch[1] : '';
    const reasonMatch = body.match(/\breason=([^|\n]+)/i);
    const failReason = reasonMatch ? reasonMatch[1].trim() : '';
    const modeMatch = body.match(/\bmode=([a-z0-9_]+)\b/i);
    const mode = modeMatch ? modeMatch[1].toLowerCase() : '';
    const hits = [];
    const re = /inbound full:|outbound full:|full message:/gi;
    let match;
    while ((match = re.exec(body))) hits.push({ kind: match[0].toLowerCase(), index: match.index, len: match[0].length });
    if (!hits.length && delivery === 'failed' && queueId && byQueue.has(queueId)) {
      const prev = byQueue.get(queueId);
      prev.delivery = 'failed';
      prev.failed = true;
      if (failReason) prev.failReason = failReason;
      continue;
    }
    for (let i = 0; i < hits.length; i++) {
      const start = hits[i].index + hits[i].len;
      const end = i + 1 < hits.length ? hits[i + 1].index : body.length;
      const text = body.slice(start, end).replace(/\s*\|\s*$/, '').trim();
      if (!text) continue;
      const side = hits[i].kind.startsWith('inbound') ? 'in' : 'out';
      // Manual Conversation compose → mode=manual; Stage A/B / ice / reply → automation.
      const automated = side === 'out' && mode !== 'manual';
      const msg = {
        side,
        at,
        text,
        channel,
        delivery: delivery || (side === 'out' ? 'sent' : ''),
        failed: delivery === 'failed',
        failReason: delivery === 'failed' ? failReason : '',
        queueId,
        mode,
        automated,
      };
      if (queueId && side === 'out') {
        const prev = byQueue.get(queueId);
        if (prev) {
          // Prefer richer later note (sent/failed with same text); drop duplicate bubble.
          prev.delivery = msg.delivery || prev.delivery;
          prev.failed = msg.failed || prev.failed;
          prev.failReason = msg.failReason || prev.failReason;
          prev.at = msg.at || prev.at;
          prev.automated = msg.automated;
          prev.mode = msg.mode || prev.mode;
          if (msg.text && msg.text.length >= String(prev.text || '').length) prev.text = msg.text;
          continue;
        }
        byQueue.set(queueId, msg);
      }
      messages.push(msg);
    }
  }
  return messages;
}

/** Brand mark for Messages / Conversation channel picker (logos, not text). */
function channelBrandIcon(ch) {
  const id = String(ch || '').toLowerCase();
  if (id === 'gmail') return ICONS.gmail || ICONS.google || CHANNEL_MSG_ICONS.email || '';
  if (id === 'outlook') return ICONS.outlook || CHANNEL_MSG_ICONS.outlook || '';
  if (id === 'email') return ICONS.email || CHANNEL_MSG_ICONS.email || '';
  if (ICONS[id]) return ICONS[id];
  return CHANNEL_MSG_ICONS[id] || '';
}

function conversationChannelPickerHtml(availableChannels, headChannel, channelSelectId) {
  const channels = (availableChannels.length ? availableChannels : [headChannel]).filter((c) =>
    CHANNEL_MSG_ICONS[c]
  );
  const current = channels.includes(headChannel) ? headChannel : channels[0] || headChannel;
  const hasAlts = channels.length > 1;
  const labelOf = (ch) => CHANNEL_MSG_LABELS[ch] || ch;
  const options = channels
    .map(
      (ch) => `<button type="button" class="halo-chat-channel-option${ch === current ? ' is-active' : ''}" role="option" data-value="${escapeAttr(ch)}" title="${escapeAttr(labelOf(ch))}" aria-label="${escapeAttr(labelOf(ch))}" aria-selected="${ch === current ? 'true' : 'false'}">
      <span class="halo-chat-channel-option-ico" aria-hidden="true">${channelBrandIcon(ch)}</span>
    </button>`
    )
    .join('');
  return `<div class="halo-chat-channel-picker${hasAlts ? ' has-alts' : ''}" data-halo-channel-picker>
    <input type="hidden" id="${escapeAttr(channelSelectId)}" class="halo-chat-channel-select" value="${escapeAttr(current)}" />
    <button type="button" class="halo-chat-head-channel" data-channel-trigger title="${escapeAttr(labelOf(current))}" aria-label="${escapeAttr(labelOf(current))}" aria-haspopup="${hasAlts ? 'listbox' : 'false'}" aria-expanded="false">
      <span class="halo-chat-channel-current-ico" aria-hidden="true">${channelBrandIcon(current)}</span>
    </button>
    ${
      hasAlts
        ? `<button type="button" class="halo-chat-channel-caret" data-channel-caret title="Other channels" aria-label="Other channels" aria-haspopup="listbox" aria-expanded="false">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="halo-chat-channel-menu" hidden role="listbox">${options}</div>`
        : ''
    }
  </div>`;
}

function bindChatChannelPickers(scope = document) {
  const root = scope || document;
  root.querySelectorAll('[data-halo-channel-picker]').forEach((picker) => {
    if (picker.dataset.bound === '1') return;
    picker.dataset.bound = '1';
    const hidden = picker.querySelector('.halo-chat-channel-select');
    const trigger = picker.querySelector('[data-channel-trigger]');
    const caret = picker.querySelector('[data-channel-caret]');
    const menu = picker.querySelector('.halo-chat-channel-menu');
    const ico = picker.querySelector('.halo-chat-channel-current-ico');
    const hasAlts = picker.classList.contains('has-alts') && menu;

    const setOpen = (open) => {
      if (!hasAlts) return;
      picker.classList.toggle('is-open', !!open);
      if (menu) menu.hidden = !open;
      trigger?.setAttribute('aria-expanded', open ? 'true' : 'false');
      caret?.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    const setChannel = (value) => {
      const ch = String(value || '').trim();
      if (!ch || !hidden) return;
      hidden.value = ch;
      if (ico) ico.innerHTML = channelBrandIcon(ch);
      const label = CHANNEL_MSG_LABELS[ch] || ch;
      if (trigger) {
        trigger.title = label;
        trigger.setAttribute('aria-label', label);
      }
      menu?.querySelectorAll('.halo-chat-channel-option').forEach((opt) => {
        const on = opt.dataset.value === ch;
        opt.classList.toggle('is-active', on);
        opt.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      hidden.dispatchEvent(new Event('change', { bubbles: true }));
    };

    const toggle = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!hasAlts) return;
      const willOpen = !picker.classList.contains('is-open');
      // Close other menus first; never leave this picker stuck open.
      closeAllSearchMenus(willOpen ? picker : null);
      setOpen(willOpen);
    };

    trigger?.addEventListener('click', (e) => {
      if (hasAlts) toggle(e);
    });
    caret?.addEventListener('click', toggle);
    menu?.querySelectorAll('.halo-chat-channel-option').forEach((opt) => {
      opt.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        setChannel(opt.dataset.value || '');
        setOpen(false);
      });
    });
  });

  if (!document._haloChannelPickerOutsideBound) {
    document._haloChannelPickerOutsideBound = true;
    document.addEventListener(
      'click',
      (e) => {
        if (e.target.closest('[data-halo-channel-picker]')) return;
        document.querySelectorAll('.halo-chat-channel-picker.is-open').forEach((picker) => {
          picker.classList.remove('is-open');
          const menu = picker.querySelector('.halo-chat-channel-menu');
          if (menu) menu.hidden = true;
          picker.querySelector('[data-channel-trigger]')?.setAttribute('aria-expanded', 'false');
          picker.querySelector('[data-channel-caret]')?.setAttribute('aria-expanded', 'false');
        });
      },
      true
    );
  }
}

function conversationChatHtml(lead, opts = {}) {
  const messages = parseConversationNotes(lead?.notes);
  const name = String(lead?.name || 'Lead').trim() || 'Lead';
  const channelLabel = conversationChannelHint(lead);
  const headline = String(lead?.headline || '').trim();
  const messagesMode = !!opts.messagesMode;
  const availableChannels = (() => {
    const list = leadContactChannelsOnCard(lead).filter((c) => CHANNEL_MSG_ICONS[c]);
    if (list.length) return list;
    // Thread already exists — allow compose on the channel used in notes.
    for (const m of messages) {
      let id = String(m.channel || '')
        .trim()
        .toLowerCase();
      if (id === 'gmail' || id === 'outlook') id = 'email';
      if (id === 'twitter') id = 'x';
      if (CHANNEL_MSG_ICONS[id] && !list.includes(id)) list.push(id);
    }
    return list;
  })();
  const headChannel = (() => {
    const raw = String(lead?.contactChannel || '').trim().toLowerCase();
    const ch = raw === 'gmail' || raw === 'outlook' ? 'email' : raw === 'twitter' ? 'x' : raw;
    if (CHANNEL_MSG_ICONS[ch] && availableChannels.includes(ch)) return ch;
    if (availableChannels.length) return availableChannels[0];
    const fromMsg = messages.find((m) => CHANNEL_MSG_ICONS[m.channel])?.channel;
    if (fromMsg) return fromMsg === 'gmail' || fromMsg === 'outlook' ? 'email' : fromMsg;
    const label = channelLabel.toLowerCase();
    if (CHANNEL_MSG_ICONS[label]) return label;
    return availableChannels[0] || 'linkedin';
  })();
  const composeId = opts.composeId || 'halo-chat-compose';
  const inputId = opts.inputId || 'halo-chat-input';
  const sendId = opts.sendId || 'halo-chat-send';
  const channelSelectId = opts.channelSelectId || 'halo-chat-channel';
  const bubbles = messages.length
    ? messages
        .map((msg) => {
          const who = msg.side === 'in' ? name : conversationOutboundWho();
          const when = chatTimeLabel(msg.at);
          const failed = msg.side === 'out' && (msg.failed || msg.delivery === 'failed');
          const failTitle = failed
            ? escapeAttr(msg.failReason || 'Message was not delivered')
            : '';
          const failHtml = failed
            ? `<span class="halo-msg-fail" title="${failTitle}" aria-label="Not delivered">${HALO_MSG_FAIL_ICON}</span>`
            : '';
          const botHtml =
            msg.side === 'out' && msg.automated
              ? `<span class="halo-msg-bot" title="Sent by HALO automation" aria-label="Sent by HALO automation">${HALO_MSG_BOT_ICON}</span>`
              : '';
          const avatar = `<span class="halo-msg-avatar" title="${escapeAttr(who)}" aria-label="${escapeAttr(who)}">${escapeHtml(messagesInitial(who))}</span>`;
          const foot = `<div class="halo-msg-foot">${botHtml}${
            when ? `<time datetime="${escapeAttr(msg.at || '')}">${escapeHtml(when)}</time>` : ''
          }</div>`;
          return `<div class="halo-msg halo-msg-${msg.side}${failed ? ' is-failed' : ''}">
        <div class="halo-msg-main">
          ${avatar}
          <div class="halo-msg-stack">
            <div class="halo-msg-row">${failHtml}<div class="halo-msg-bubble">${escapeHtml(msg.text)}</div></div>
            ${foot}
          </div>
        </div>
      </div>`;
        })
        .join('')
    : `<div class="halo-chat-empty-inline"><p>${
        availableChannels.length
          ? 'No messages yet. Pick a channel and write below.'
          : 'No contact channels on this lead — add one on the Contact tab first.'
      }</p></div>`;
  const nameHtml = messagesMode
    ? `<button type="button" class="halo-chat-head-name halo-chat-head-name-btn" data-open-lead-card="${escapeAttr(lead?.id || '')}" title="Open lead card">${escapeHtml(name)}</button>`
    : `<div class="halo-chat-head-name">${escapeHtml(name)}</div>`;
  const subHtml = messagesMode
    ? headline
      ? `<span class="halo-chat-head-sub">${escapeHtml(headline)}</span>`
      : ''
    : `<span class="halo-chat-head-sub">Manual send · any card channel</span>`;
  const headTextClass = messagesMode && !headline ? ' is-name-only' : '';
  const channelControl = availableChannels.length
    ? conversationChannelPickerHtml(availableChannels, headChannel, channelSelectId)
    : `<span class="halo-chat-head-channel is-disabled" title="No channel on card" aria-label="No channel">${channelBrandIcon('linkedin')}</span>`;
  return `<div class="halo-chat" data-lead-id="${escapeAttr(lead?.id || '')}">
    <div class="halo-chat-head">
      <div class="halo-chat-head-text${headTextClass}">
        ${nameHtml}
        ${subHtml}
      </div>
      ${channelControl}
    </div>
    <div class="halo-chat-thread">${bubbles}</div>
    <form class="halo-chat-compose" id="${escapeAttr(composeId)}" autocomplete="off">
      <textarea id="${escapeAttr(inputId)}" class="halo-chat-input" rows="1" maxlength="4000" placeholder="${availableChannels.length ? 'Message…' : 'Add a contact channel first…'}" aria-label="Message" ${availableChannels.length ? '' : 'disabled'}></textarea>
      <button type="submit" class="halo-chat-send" id="${escapeAttr(sendId)}" title="Send" aria-label="Send" ${availableChannels.length ? '' : 'disabled'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.4 20.6 21 12 3.4 3.4l-.1 6.8L15 12 3.3 13.8l.1 6.8z"/></svg>
      </button>
    </form>
  </div>`;
}


/** Equal contact fields on the lead card (visual). Backend still uses link/extra_links/email/messenger. */
const LEAD_LINK_GROUPS = [
  {
    id: 'social',
    label: 'Social',
    channels: [
      { id: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/…', inputType: 'url' },
      { id: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/…', inputType: 'url' },
      { id: 'x', label: 'X', placeholder: 'https://x.com/…', inputType: 'url' },
    ],
  },
  {
    id: 'messengers',
    label: 'Messengers',
    channels: [
      { id: 'telegram', label: 'Telegram', placeholder: 'https://t.me/… or @handle', inputType: 'text' },
      { id: 'whatsapp', label: 'WhatsApp', placeholder: 'https://wa.me/… or phone', inputType: 'text' },
    ],
  },
  {
    id: 'email',
    label: 'Email',
    channels: [
      { id: 'gmail', label: 'Gmail', placeholder: 'name@gmail.com', inputType: 'email' },
      { id: 'outlook', label: 'Outlook', placeholder: 'name@outlook.com', inputType: 'email' },
    ],
  },
  {
    id: 'website',
    label: 'Website',
    channels: [
      { id: 'website', label: 'Website', placeholder: 'https://…', inputType: 'url', multi: true },
    ],
  },
];

function leadLinkChannelDef(channelId) {
  for (const g of LEAD_LINK_GROUPS) {
    for (const c of g.channels) {
      if (c.id === channelId) return { ...c, group: g.id, groupLabel: g.label };
    }
  }
  return {
    id: 'website',
    label: 'Website',
    placeholder: 'https://…',
    inputType: 'url',
    multi: true,
    group: 'website',
    groupLabel: 'Website',
  };
}

function leadLinkChannelIcon(channelId, value) {
  if (channelId === 'outlook') return ICONS.outlook || ICONS.email;
  if (channelId === 'gmail') return ICONS.gmail || ICONS.email;
  if (channelId === 'email') return ICONS.email || linkKindIcon(value || 'mailto:x@y.z');
  if (ICONS[channelId]) return ICONS[channelId];
  return linkKindIcon(value || (channelId === 'website' ? 'https://example.com' : ''));
}

function classifyLeadLinkChannel(raw) {
  const v = String(raw || '').trim();
  if (!v) return 'website';
  if (/^mailto:/i.test(v) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
    const em = v.replace(/^mailto:/i, '');
    if (/@(outlook|hotmail|live)\./i.test(em)) return 'outlook';
    return 'gmail';
  }
  const kind = linkKindFromUrl(/^https?:\/\//i.test(v) || /^[a-z0-9.-]+\.[a-z]{2,}/i.test(v) ? v : '');
  if (kind === 'linkedin' || kind === 'x' || kind === 'instagram' || kind === 'telegram' || kind === 'whatsapp') {
    return kind;
  }
  if (v.startsWith('@') || /^t\.me\//i.test(v)) return 'telegram';
  if (/^\+?\d[\d\s()-]{6,}$/.test(v)) return 'whatsapp';
  return kind === 'website' ? 'website' : kind || 'website';
}

/** Flatten lead.url + extraLinks + email + messenger into equal visual rows. */
function leadContactRowsFromLead(lead) {
  const rows = [];
  const seen = new Set();
  const push = (channel, value) => {
    const v = String(value || '').trim();
    if (!v) return;
    const key = `${channel}|${v.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    rows.push({ channel, value: v });
  };

  const url = String(lead?.url || '').trim();
  if (url) {
    if (/^mailto:/i.test(url)) push(classifyLeadLinkChannel(url), url.replace(/^mailto:/i, ''));
    else push(classifyLeadLinkChannel(url), url);
  }
  for (const item of lead?.extraLinks || []) {
    const u = String(item?.url || '').trim();
    if (!u) continue;
    const kind = String(item?.kind || '').trim() || classifyLeadLinkChannel(u);
    if (kind === 'linkedin' || kind === 'x' || kind === 'instagram' || kind === 'telegram' || kind === 'whatsapp') {
      push(kind, u);
    } else {
      push('website', u);
    }
  }
  const email = String(lead?.email || '').trim();
  if (email) push(classifyLeadLinkChannel(email), email);

  const msgVal = String(lead?.messengerValue || '').trim();
  if (msgVal) {
    const app = String(lead?.messengerApp || '').toLowerCase();
    let ch = 'telegram';
    if (app === 'whatsapp' || app === 'telegram') ch = app;
    else {
      const k = classifyLeadLinkChannel(msgVal);
      ch = k === 'whatsapp' ? 'whatsapp' : 'telegram';
    }
    push(ch, msgVal);
  }
  return rows;
}

/** Normalize Contact-tab channel id → outbound automation id. */
function normalizeAutomationChannelId(raw) {
  const id = String(raw || '')
    .trim()
    .toLowerCase();
  if (!id) return '';
  if (id === 'gmail' || id === 'outlook') return 'email';
  if (id === 'phone') return 'whatsapp';
  return id;
}

/**
 * Channel HALO uses for automation on this card:
 * sticky contact_channel, else the only present contact channel.
 */
function resolveLeadAutomationChannel(lead = {}, rows = null) {
  const sticky = normalizeAutomationChannelId(lead?.contactChannel || lead?.contact_channel || '');
  if (sticky) return sticky;
  const present = new Set();
  const list = Array.isArray(rows) ? rows : leadContactRowsFromLead(lead);
  for (const r of list) {
    const id = normalizeAutomationChannelId(r.channel || r);
    if (id && ['linkedin', 'x', 'instagram', 'email', 'telegram', 'whatsapp'].includes(id)) {
      present.add(id);
    }
  }
  if (present.size === 1) return [...present][0];
  return '';
}

function crmLinkFieldHtml(channelId, value = '', opts = {}) {
  const def = leadLinkChannelDef(channelId);
  const v = String(value || '');
  const autoCh = normalizeAutomationChannelId(opts.automationChannel);
  const fieldCh = normalizeAutomationChannelId(def.id);
  const isAuto = Boolean(autoCh && fieldCh && autoCh === fieldCh);
  const autoLabel = CHANNEL_MSG_LABELS[autoCh] || def.label || 'this channel';
  const botBadge = isAuto
    ? `<span class="crm-link-auto-badge" title="HALO writes on ${escapeAttr(autoLabel)}">${HALO_MSG_BOT_ICON}<span>HALO uses this channel</span></span>`
    : '';
  return `<div class="crm-link-field${isAuto ? ' is-automation' : ''}" data-channel="${escapeAttr(def.id)}" data-group="${escapeAttr(def.group)}">
    <span class="crm-link-field-ico" title="${escapeAttr(def.label)}" aria-label="${escapeAttr(def.label)}">${leadLinkChannelIcon(def.id, v)}</span>
    <input type="${escapeAttr(def.inputType || 'text')}" class="crm-link-field-input" data-channel="${escapeAttr(def.id)}" value="${escapeAttr(v)}" placeholder="${escapeAttr(def.placeholder || '')}" autocomplete="off" aria-label="${escapeAttr(def.label)}" />
    <button type="button" class="crm-link-field-remove" title="Remove ${escapeAttr(def.label)}" aria-label="Remove ${escapeAttr(def.label)}">×</button>
    ${botBadge}
  </div>`;
}

function crmLinksSectionHtml(lead) {
  const rows = leadContactRowsFromLead(lead);
  const autoCh = resolveLeadAutomationChannel(lead, rows);
  const byGroup = { social: [], messengers: [], email: [], website: [] };
  for (const row of rows) {
    const def = leadLinkChannelDef(row.channel);
    const g = def.group in byGroup ? def.group : 'website';
    byGroup[g].push(row);
  }
  const groupsHtml = LEAD_LINK_GROUPS.map((g) => {
    const list = byGroup[g.id] || [];
    const body = list.length
      ? list.map((r) => crmLinkFieldHtml(r.channel, r.value, { automationChannel: autoCh })).join('')
      : '';
    return `<div class="crm-link-group${list.length ? '' : ' is-empty'}" data-link-group="${escapeAttr(g.id)}">
      <div class="crm-link-group-title">${escapeHtml(g.label)}</div>
      <div class="crm-link-group-rows">${body}</div>
    </div>`;
  }).join('');

  return `<div class="crm-links-block crm-drawer-field-wide" id="crm-links-block">
    <div class="crm-links-search-wrap">
      <input type="search" id="crm-links-search" class="crm-links-search" placeholder="Add LinkedIn, Telegram, Gmail…" autocomplete="off" />
      <div id="crm-links-picker" class="crm-links-picker" hidden role="listbox" aria-label="Add contact channel"></div>
    </div>
    <div id="crm-links-groups" class="crm-links-groups">${groupsHtml}</div>
  </div>`;
}

function collectCrmLinkRowsFromDom() {
  return [...document.querySelectorAll('#crm-links-groups .crm-link-field')].map((el) => ({
    channel: String(el.dataset.channel || '').trim(),
    group: String(el.dataset.group || '').trim(),
    value: String(el.querySelector('.crm-link-field-input')?.value || '').trim(),
  }));
}

function crmLinkRowsToBackendFields(rows) {
  const order = Array.isArray(settings?.channelContactOrder) && settings.channelContactOrder.length
    ? settings.channelContactOrder.map((x) => String(x).toLowerCase())
    : ['linkedin', 'x', 'instagram', 'email', 'telegram', 'whatsapp'];
  const rank = (ch) => {
    const i = order.indexOf(ch === 'gmail' || ch === 'outlook' ? 'email' : ch);
    return i < 0 ? 999 : i;
  };

  const social = [];
  const websites = [];
  let email = '';
  let messengerApp = '';
  let messengerValue = '';

  for (const r of rows || []) {
    const ch = String(r.channel || '').trim();
    let v = String(r.value || '').trim();
    if (!v) continue;
    if (ch === 'gmail' || ch === 'outlook' || ch === 'email') {
      v = v.replace(/^mailto:/i, '').trim();
      if (!email && v) email = v.slice(0, 200);
      continue;
    }
    if (ch === 'telegram' || ch === 'whatsapp') {
      if (!messengerApp) {
        messengerApp = ch;
        messengerValue = v.slice(0, 300);
      } else if (/^https?:\/\//i.test(v) || /^t\.me\//i.test(v) || /^wa\.me\//i.test(v)) {
        websites.push(v);
      }
      continue;
    }
    if (ch === 'linkedin' || ch === 'x' || ch === 'instagram') {
      social.push({ channel: ch, url: v });
      continue;
    }
    websites.push(v);
  }

  social.sort((a, b) => rank(a.channel) - rank(b.channel));
  const primary = social[0]?.url || '';
  const extraUrls = [
    ...social.slice(1).map((s) => s.url),
    ...websites,
  ]
    .map((u) => String(u || '').trim())
    .filter(Boolean)
    .filter((u) => {
      if (!primary) return true;
      try {
        const a = new URL(/^https?:\/\//i.test(u) ? u : `https://${u}`);
        const b = new URL(/^https?:\/\//i.test(primary) ? primary : `https://${primary}`);
        const host = (h) => h.replace(/^www\./i, '').toLowerCase();
        const path = (p) => p.replace(/\/$/, '').toLowerCase();
        return !(host(a.hostname) === host(b.hostname) && path(a.pathname) === path(b.pathname));
      } catch {
        return u !== primary;
      }
    })
    .slice(0, 12);

  return {
    url: primary,
    email,
    messengerApp,
    messengerValue,
    extraLinks: extraUrls.map((url) => ({ url })),
  };
}

function renderCrmLinksPicker(query = '') {
  const box = document.getElementById('crm-links-picker');
  if (!box) return;
  const q = String(query || '').trim().toLowerCase();
  const present = new Set(
    [...document.querySelectorAll('#crm-links-groups .crm-link-field')].map((el) => el.dataset.channel)
  );
  const parts = [];
  for (const g of LEAD_LINK_GROUPS) {
    const items = g.channels.filter((c) => {
      if (q && !`${c.label} ${c.id} ${g.label}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (!items.length) continue;
    parts.push(`<div class="crm-links-picker-group-label">${escapeHtml(g.label)}</div>`);
    for (const c of items) {
      const taken = present.has(c.id) && !c.multi;
      parts.push(`<button type="button" class="crm-links-picker-item${taken ? ' is-taken' : ''}" data-add-channel="${escapeAttr(c.id)}" ${taken ? 'disabled' : ''} role="option">
        <span class="crm-links-picker-ico" aria-hidden="true">${leadLinkChannelIcon(c.id, '')}</span>
        <span class="crm-links-picker-text">
          <strong>${escapeHtml(c.label)}</strong>
          ${taken ? '<span class="muted">Already on card</span>' : ''}
        </span>
      </button>`);
    }
  }
  box.innerHTML = parts.length
    ? parts.join('')
    : `<div class="crm-links-picker-empty muted">No matching channel</div>`;
  box.hidden = false;
}

function addCrmLinkField(channelId, value = '', { focus = true } = {}) {
  const def = leadLinkChannelDef(channelId);
  const group = document.querySelector(`#crm-links-groups .crm-link-group[data-link-group="${def.group}"]`);
  if (!group) return;
  const rows = group.querySelector('.crm-link-group-rows');
  if (!rows) return;
  if (!def.multi) {
    const existing = rows.querySelector(`.crm-link-field[data-channel="${def.id}"]`);
    if (existing) {
      const input = existing.querySelector('.crm-link-field-input');
      if (value && input && !input.value) input.value = value;
      if (focus) input?.focus();
      return;
    }
  }
  const draftRows = [
    ...collectCrmLinkRowsFromDom(),
    { channel: def.id, value: String(value || '').trim() },
  ];
  const autoCh = resolveLeadAutomationChannel(crmDrawerLead || {}, draftRows);
  rows.insertAdjacentHTML('beforeend', crmLinkFieldHtml(def.id, value, { automationChannel: autoCh }));
  group.classList.remove('is-empty');
  const row = rows.lastElementChild;
  bindCrmLinkFieldRow(row);
  refreshCrmLinkAutomationBadges();
  if (focus) row?.querySelector?.('.crm-link-field-input')?.focus();
}

function refreshCrmLinkAutomationBadges() {
  const host = document.getElementById('crm-links-groups');
  if (!host) return;
  const rows = collectCrmLinkRowsFromDom();
  const autoCh = resolveLeadAutomationChannel(crmDrawerLead || {}, rows);
  host.querySelectorAll('.crm-link-field').forEach((el) => {
    const fieldCh = normalizeAutomationChannelId(el.dataset.channel);
    const isAuto = Boolean(autoCh && fieldCh && autoCh === fieldCh);
    el.classList.toggle('is-automation', isAuto);
    el.querySelector('.crm-link-auto-badge')?.remove();
    if (!isAuto) return;
    const autoLabel = CHANNEL_MSG_LABELS[autoCh] || fieldCh;
    el.insertAdjacentHTML(
      'beforeend',
      `<span class="crm-link-auto-badge" title="HALO writes on ${escapeAttr(autoLabel)}">${HALO_MSG_BOT_ICON}<span>HALO uses this channel</span></span>`
    );
  });
}

function bindCrmLinkFieldRow(row) {
  if (!row) return;
  const input = row.querySelector('.crm-link-field-input');
  const ico = row.querySelector('.crm-link-field-ico');
  const channel = row.dataset.channel || '';
  input?.addEventListener('input', () => {
    if (ico) ico.innerHTML = leadLinkChannelIcon(channel, input.value);
    refreshCrmLinkAutomationBadges();
  });
  row.querySelector('.crm-link-field-remove')?.addEventListener('click', () => {
    const group = row.closest('.crm-link-group');
    row.remove();
    if (group && !group.querySelector('.crm-link-field')) group.classList.add('is-empty');
    refreshCrmLinkAutomationBadges();
  });
}

function bindCrmLinksPicker() {
  const search = document.getElementById('crm-links-search');
  const picker = document.getElementById('crm-links-picker');
  if (!search || !picker) return;

  const open = () => renderCrmLinksPicker(search.value);
  const close = () => {
    picker.hidden = true;
  };

  search.addEventListener('focus', open);
  search.addEventListener('click', open);
  search.addEventListener('input', () => renderCrmLinksPicker(search.value));
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      close();
      search.blur();
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const first = picker.querySelector('.crm-links-picker-item:not([disabled])');
      first?.click();
    }
  });

  picker.addEventListener('mousedown', (e) => {
    // Keep focus on search while clicking an option.
    e.preventDefault();
  });
  picker.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-add-channel]');
    if (!btn || btn.disabled) return;
    const id = btn.getAttribute('data-add-channel');
    if (!id) return;
    addCrmLinkField(id);
    search.value = '';
    close();
  });

  if (!window.__crmLinksPickerDocBound) {
    window.__crmLinksPickerDocBound = true;
    document.addEventListener(
      'click',
      (e) => {
        const wrap = document.getElementById('crm-links-block');
        const p = document.getElementById('crm-links-picker');
        if (!wrap || !p || p.hidden) return;
        if (wrap.contains(e.target)) return;
        p.hidden = true;
      },
      true
    );
  }

  document.querySelectorAll('#crm-links-groups .crm-link-field').forEach(bindCrmLinkFieldRow);
}

function extraLinkRowHtml(url) {
  return `<div class="crm-extra-link">
    <input type="url" class="crm-extra-url" value="${escapeAttr(url || '')}" placeholder="https://…" />
    <span class="crm-link-ico">${linkKindIcon(url || '')}</span>
  </div>`;
}

/** @type {{ hideConversation?: boolean, centered?: boolean }} */
let crmDrawerOpts = {};

function crmDrawerHtml(lead, opts = {}) {
  if (!lead) return '';
  const hideConversation = !!opts.hideConversation;
  const drawerTabs = hideConversation
    ? CRM_DRAWER_TABS.filter((t) => t.id !== 'conversation')
    : CRM_DRAWER_TABS;
  const allowedTabs = new Set(drawerTabs.map((t) => t.id));
  let tab = allowedTabs.has(crmDrawerTab) ? crmDrawerTab : 'identity';
  if (!allowedTabs.has(tab)) tab = 'identity';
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
  const scoreN = Number(lead.leadScore);
  const scoreVal = Number.isFinite(scoreN) ? `${Math.round(scoreN)}/10` : '—';
  const scoreColor =
    Number.isFinite(scoreN) && typeof leadScoreColor === 'function' ? leadScoreColor(Math.round(scoreN)) : '';
  const locShort = crmTextPreview(lead.location, 24) || (String(lead.timezone || '').includes('/')
    ? String(lead.timezone).split('/').pop().replace(/_/g, ' ')
    : String(lead.timezone || '').trim());
  const tabsHtml = drawerTabs
    .map(
      (t) =>
        `<button type="button" class="crm-drawer-tab${tab === t.id ? ' active' : ''}" data-crm-tab="${t.id}" role="tab" aria-selected="${tab === t.id}"><span class="crm-drawer-tab-icon" aria-hidden="true">${t.icon || ''}</span><span class="crm-drawer-tab-label">${escapeHtml(t.label)}</span></button>`
    )
    .join('');
  const drawerClass = opts.centered ? 'crm-drawer is-centered' : 'crm-drawer';
  return `<div id="crm-drawer-backdrop" class="crm-drawer-backdrop"></div>
    <aside id="crm-drawer" class="${drawerClass}" role="dialog" aria-label="Lead details">
      <header class="crm-drawer-head">
        <div class="crm-drawer-head-main">
          <div class="crm-drawer-title-row">
            <input type="text" id="crm-d-name" class="crm-drawer-name-input" value="${escapeAttr(lead.name || '')}" placeholder="Name — optional, enrich fills later" aria-label="Name" />
            <label class="crm-drawer-status-wrap" title="Status">
              <span class="sr-only">Status</span>
              <select id="crm-d-status" class="crm-drawer-status-select" aria-label="Status">${statusOpts}</select>
            </label>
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
          <div class="crm-drawer-grid">
            <label class="field">Location<input type="text" id="crm-d-location" value="${escapeAttr(lead.location || '')}" /></label>
            <label class="field">Timezone<input type="text" id="crm-d-timezone" value="${escapeAttr(lead.timezone || '')}" /></label>
            <label class="field">Headline<input type="text" id="crm-d-headline" value="${escapeAttr(lead.headline || '')}" /></label>
            <label class="field">Company<input type="text" id="crm-d-company" value="${escapeAttr(lead.company || '')}" /></label>
            <label class="field crm-drawer-field-wide crm-about-field${lead.deepResearchedAt ? ' crm-about--deep' : ''}">
              <span>${lead.deepResearchedAt ? 'DeepResearch' : 'About'}</span>
              <textarea id="crm-d-about" rows="8">${escapeHtml(lead.about || '')}</textarea>
            </label>
          </div>
        </div>
        <div class="crm-drawer-pane${tab === 'contact' ? '' : ' hidden'}" data-crm-pane="contact">
          <div class="crm-drawer-grid">
            ${crmLinksSectionHtml(lead)}
          </div>
        </div>
        <div class="crm-drawer-pane${tab === 'fit' ? '' : ' hidden'}" data-crm-pane="fit">
          <div class="crm-drawer-fit-block">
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
          </div>
          <div class="crm-drawer-fit-block">
            <h4 class="crm-drawer-section-title">Outcome</h4>
            <label class="field">Lost reason<select id="crm-d-lost-reason">${lostOpts}</select></label>
          </div>
        </div>
        ${
          hideConversation
            ? ''
            : `<div class="crm-drawer-pane${tab === 'conversation' ? '' : ' hidden'}" data-crm-pane="conversation">
          ${conversationChatHtml(lead)}
        </div>`
        }
      </div>
      <footer class="crm-drawer-foot">
        ${lead.__draft || !lead.id ? '' : '<button type="button" class="btn ghost bad" id="crm-d-delete">Delete</button>'}
        <span class="muted crm-drawer-autosave-hint">Changes save when you close</span>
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
    toast(e.message || 'Failed to load Network leads', true);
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

async function openCrmDrawer(leadOrId, opts = {}) {
  let lead = null;
  if (leadOrId && typeof leadOrId === 'object' && leadOrId.__draft) {
    lead = leadOrId;
  } else if (typeof leadOrId === 'object' && leadOrId?.id) {
    lead = leadOrId;
  } else {
    lead =
      crmLeads.find((l) => l.id === leadOrId) ||
      messagesLeads.find((l) => l.id === leadOrId) ||
      (messagesLead?.id === leadOrId ? messagesLead : null) ||
      CRM_STATUSES.flatMap((st) => crmKanban[st] || []).find((l) => l.id === leadOrId);
  }
  if (!lead) return;
  let fresh = { ...lead };
  if (lead.id && !lead.__draft) {
    try {
      const data = await api(`/api/crm/leads/${encodeURIComponent(lead.id)}`);
      if (data?.lead?.id) {
        fresh = { ...fresh, ...data.lead };
        syncLeadNotesEverywhere(fresh);
      }
    } catch {
      /* keep cached lead */
    }
  }
  crmDrawerLead = fresh;
  crmDrawerOpts = {
    hideConversation: !!opts.hideConversation,
    centered: !!opts.centered,
  };
  crmDrawerTab = 'identity';
  const slot = document.getElementById('crm-drawer-slot');
  if (!slot) return;
  slot.innerHTML = crmDrawerHtml(crmDrawerLead, crmDrawerOpts);
  bindCrmDrawerEvents();
}

function closeCrmDrawer() {
  crmDrawerLead = null;
  crmDrawerTab = 'identity';
  crmDrawerOpts = {};
  const slot = document.getElementById('crm-drawer-slot');
  if (slot) slot.innerHTML = '';
}

/** True when the card has LI/X/IG or a website — enough for Enrich. */
function crmDrawerHasEnrichableProfile(urls = []) {
  for (const raw of urls) {
    const u = String(raw || '').trim();
    if (!u) continue;
    if (/linkedin\.com\/in\//i.test(u)) return true;
    if (/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+/i.test(u)) return true;
    if (/instagram\.com\/[A-Za-z0-9._]+/i.test(u)) return true;
    const kind = linkKindFromUrl(u);
    if (kind === 'website' || kind === 'github' || kind === 'facebook' || kind === 'youtube') {
      return true;
    }
  }
  return false;
}

/** Any sendable contact on a lead row (URL / email / messenger). */
function leadHasAnyContact(lead = {}) {
  if (String(lead.email || '').trim()) return true;
  if (String(lead.messengerValue || '').trim()) return true;
  if (String(lead.url || lead.link || '').trim()) return true;
  for (const item of lead.extraLinks || []) {
    if (String(typeof item === 'string' ? item : item?.url || '').trim()) return true;
  }
  return false;
}

function leadContactChannelsOnCard(lead = {}) {
  const out = [];
  const seen = new Set();
  const push = (ch) => {
    let id = String(ch || '')
      .trim()
      .toLowerCase();
    if (id === 'twitter') id = 'x';
    // Manual send API normalizes gmail/outlook → email; keep picker in sync.
    if (id === 'gmail' || id === 'outlook') id = 'email';
    if (!id || seen.has(id)) return;
    if (!CHANNEL_MSG_ICONS[id] && id !== 'phone') return;
    seen.add(id);
    out.push(id);
  };
  const urls = [lead.url || lead.link, ...(lead.extraLinks || []).map((x) => (typeof x === 'string' ? x : x?.url))];
  for (const u of urls) {
    const raw = String(u || '').trim();
    if (!raw) continue;
    const lower = raw.toLowerCase();
    // Host substring match mirrors server channelFromUrl (survives odd URL shapes).
    if (lower.includes('linkedin.com')) {
      push('linkedin');
      continue;
    }
    if (lower.includes('instagram.com')) {
      push('instagram');
      continue;
    }
    if (lower.includes('x.com') || lower.includes('twitter.com')) {
      push('x');
      continue;
    }
    if (lower.includes('t.me') || lower.includes('telegram.me')) {
      push('telegram');
      continue;
    }
    if (lower.includes('wa.me') || lower.includes('whatsapp.com')) {
      push('whatsapp');
      continue;
    }
    if (/^mailto:/i.test(raw) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
      push('email');
      continue;
    }
    push(classifyLeadLinkChannel(raw) || linkKindFromUrl(raw));
  }
  if (String(lead.email || '').trim()) push('email');
  if (String(lead.messengerValue || '').trim()) {
    const app = String(lead.messengerApp || '').toLowerCase();
    push(app === 'whatsapp' || app === 'telegram' || app === 'phone' ? app : 'telegram');
  }
  // Sticky lane + prior thread channel keep compose enabled even if URL parse was thin.
  push(lead.contactChannel || lead.contact_channel);
  return out;
}

function crmLeadNameWarnHtml(lead) {
  if (leadHasAnyContact(lead)) return '';
  return `<span class="crm-lead-warn" title="No contact data — automation will skip this lead until you add a channel">${CRM_LEAD_NO_CONTACT_ICON}</span>`;
}

function readCrmDrawerContactSnapshot() {
  const fields = crmLinkRowsToBackendFields(collectCrmLinkRowsFromDom());
  return {
    link: fields.url || '',
    extras: (fields.extraLinks || []).map((x) => x.url),
    email: fields.email || '',
    messengerApp: fields.messengerApp || '',
    messengerValue: fields.messengerValue || '',
  };
}

/** Email / WhatsApp / Telegram / phone only — no profile or website for enrich. */
function crmDrawerIsContactOnlyThin() {
  const s = readCrmDrawerContactSnapshot();
  const urls = [s.link, ...s.extras].filter(Boolean);
  if (crmDrawerHasEnrichableProfile(urls)) return false;
  const hasMessenger =
    Boolean(s.email) ||
    Boolean(s.messengerValue) ||
    ['whatsapp', 'telegram', 'phone', 'messenger', 'viber'].includes(s.messengerApp);
  return hasMessenger;
}

async function requestCloseCrmDrawer() {
  // Draft + existing: persist on close (no Create / Save button). Empty cards allowed.
  if (crmDrawerLead) {
    const saved = await saveCrmDrawer({ closeAfter: true, quiet: true, allowEmpty: true });
    if (!saved) return;
    return;
  }
  closeCrmDrawer();
}

function bindCrmDrawerEvents() {
  document.getElementById('crm-drawer-close')?.addEventListener('click', () => {
    requestCloseCrmDrawer();
  });
  document.getElementById('crm-drawer-backdrop')?.addEventListener('click', () => {
    requestCloseCrmDrawer();
  });
  document.getElementById('crm-d-save')?.addEventListener('click', () => saveCrmDrawer());
  bindCrmLinksPicker();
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
  bindConversationCompose();
  polishUiSelects(document.getElementById('crm-drawer') || document);
}

function autosizeChatInput(el) {
  if (!el) return;
  el.style.height = 'auto';
  const max = 120;
  el.style.height = `${Math.min(max, Math.max(36, el.scrollHeight))}px`;
}

function activeConversationLead() {
  if (page === 'messages') return messagesLead;
  return crmDrawerLead;
}

function refreshConversationUi(lead) {
  if (!lead?.id) return;
  syncLeadNotesEverywhere(lead);
  if (page === 'messages') {
    const pane = document.getElementById('messages-thread-pane');
    if (pane && messagesLead?.id === lead.id) {
      pane.innerHTML = conversationChatHtml(lead, { messagesMode: true });
      bindMessagesChatHeader();
      bindConversationCompose();
      polishUiSelects(pane);
      const th = pane.querySelector('.halo-chat-thread');
      if (th) th.scrollTop = th.scrollHeight;
    }
    const row = document.querySelector(`.messages-row[data-lead-id="${CSS.escape(lead.id)}"]`);
    if (row) {
      const msgs = parseConversationNotes(lead.notes);
      const last = msgs[msgs.length - 1];
      const preview = row.querySelector('.messages-row-preview');
      if (preview && last) {
        preview.textContent = `${last.side === 'out' ? 'You: ' : ''}${last.text}`.slice(0, 80);
      }
      const when = row.querySelector('.messages-row-time');
      if (when && last?.at) when.textContent = messagesListTimeLabel(last.at);
    }
    return;
  }
  const pane = document.querySelector('[data-crm-pane="conversation"]');
  if (pane && crmDrawerLead?.id === lead.id) {
    pane.innerHTML = conversationChatHtml(lead);
    bindConversationCompose();
    polishUiSelects(pane);
    const th = pane.querySelector('.halo-chat-thread');
    if (th) th.scrollTop = th.scrollHeight;
  }
}

function bindMessagesChatHeader() {
  document.querySelectorAll('[data-open-lead-card]').forEach((btn) => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = btn.getAttribute('data-open-lead-card');
      if (!id) return;
      void openCrmDrawer(id, { hideConversation: true, centered: true });
    };
  });
}

function bindConversationCompose() {
  const form = document.getElementById('halo-chat-compose');
  const input = document.getElementById('halo-chat-input');
  const sendBtn = document.getElementById('halo-chat-send');
  const lead = activeConversationLead();
  if (!form || !input || !lead?.id || lead.__draft) {
    if (form) form.classList.add('is-disabled');
    if (input) {
      input.disabled = true;
      input.placeholder = 'Save the lead first to send messages';
    }
    if (sendBtn) sendBtn.disabled = true;
    return;
  }
  const channelSelect =
    document.getElementById('halo-chat-channel') ||
    form.closest('.halo-chat')?.querySelector('.halo-chat-channel-select');
  const hasChannel = Boolean(String(channelSelect?.value || '').trim());
  if (!hasChannel) {
    form.classList.add('is-disabled');
    input.disabled = true;
    sendBtn.disabled = true;
    input.placeholder = 'Add a contact channel first…';
    return;
  }
  form.classList.remove('is-disabled');
  input.disabled = false;
  sendBtn.disabled = false;
  autosizeChatInput(input);
  input.addEventListener('input', () => autosizeChatInput(input));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      form.requestSubmit();
    }
  });
  bindChatChannelPickers(form.closest('.halo-chat') || document);
  const syncPlaceholder = () => {
    const ch = String(channelSelect?.value || '').trim();
    const label = CHANNEL_MSG_LABELS[ch] || ch || 'channel';
    if (input && !input.disabled) input.placeholder = `Message on ${label}…`;
  };
  channelSelect?.addEventListener('change', syncPlaceholder);
  syncPlaceholder();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = String(input.value || '').trim();
    const channel = String(channelSelect?.value || '').trim();
    if (!text || sendBtn.disabled) return;
    if (!channel) {
      toast('Add a contact channel on the Contact tab first', true);
      return;
    }
    sendBtn.disabled = true;
    input.disabled = true;
    try {
      const data = await api(`/api/crm/leads/${encodeURIComponent(lead.id)}/messages`, {
        method: 'POST',
        body: JSON.stringify({ text, channel }),
      });
      if (data?.lead) {
        refreshConversationUi({ ...lead, ...data.lead });
      } else {
        input.value = '';
        autosizeChatInput(input);
      }
      // No success toast — bubble + delivery state are enough; errors still toast below.
    } catch (err) {
      toast(err.message || 'Send failed', true);
      input.disabled = false;
      sendBtn.disabled = false;
      input.focus();
      return;
    }
    input.disabled = false;
    sendBtn.disabled = false;
  });
}

/** Merge a patched lead into local Network state without a full refetch (no Loading flash). */
function mergeLeadIntoCrmLocal(id, patch = {}) {
  if (!id) return;
  let st = patch.status;
  if (st === 'Proposal 1️⃣' || st === 'Proposal 1') st = 'Lead😴';
  if (st === 'Proposal 2️⃣' || st === 'Proposal 2') st = 'Conversation 💬';
  if (st && !CRM_STATUSES.includes(st)) st = undefined;
  const nextPatch = st ? { ...patch, status: st } : { ...patch };

  const idx = crmLeads.findIndex((l) => l.id === id);
  if (idx >= 0) crmLeads[idx] = { ...crmLeads[idx], ...nextPatch };

  if (!crmKanban || typeof crmKanban !== 'object') return;
  let found = null;
  let fromStatus = null;
  for (const col of CRM_STATUSES) {
    const list = crmKanban[col] || [];
    const i = list.findIndex((l) => l.id === id);
    if (i < 0) continue;
    found = { ...list[i], ...nextPatch };
    fromStatus = col;
    if (st && st !== col) {
      list.splice(i, 1);
      crmKanban[col] = list;
      crmKanban[st] = crmKanban[st] || [];
      crmKanban[st].push(found);
    } else {
      list[i] = found;
    }
    break;
  }
  if (found && fromStatus) {
    for (const col of CRM_STATUSES) {
      crmKanbanTotals[col] = (crmKanban[col] || []).length;
    }
  }
}

async function saveCrmDrawer(opts = {}) {
  const closeAfter = opts.closeAfter !== false;
  const quiet = !!opts.quiet;
  const allowEmpty = !!opts.allowEmpty;
  const linkFields = crmLinkRowsToBackendFields(collectCrmLinkRowsFromDom());
  const link = String(linkFields.url || '').trim();
  const patch = {
    name: document.getElementById('crm-d-name')?.value || '',
    url: link,
    status: document.getElementById('crm-d-status')?.value || 'Lead😴',
    location: document.getElementById('crm-d-location')?.value || '',
    timezone: document.getElementById('crm-d-timezone')?.value || '',
    email: linkFields.email || '',
    headline: document.getElementById('crm-d-headline')?.value || '',
    company: document.getElementById('crm-d-company')?.value || '',
    about: document.getElementById('crm-d-about')?.value || '',
    extraLinks: linkFields.extraLinks || [],
    lostReason: document.getElementById('crm-d-lost-reason')?.value || '',
    messengerApp: linkFields.messengerApp || '',
    messengerValue: linkFields.messengerValue || '',
  };
  const email = String(patch.email || '').trim();
  const hasMessenger = Boolean(String(patch.messengerValue || '').trim());
  const hasExtras = (patch.extraLinks || []).length > 0;
  const isDraft = Boolean(crmDrawerLead?.__draft || !crmDrawerLead?.id);
  const hasAnyContact = Boolean(link || email || hasMessenger || hasExtras);
  const thinOnly = !crmDrawerHasEnrichableProfile([link, ...(patch.extraLinks || []).map((x) => x.url || x)]) &&
    (email || hasMessenger);
  try {
    if (isDraft) {
      const data = await api('/api/crm/leads', {
        method: 'POST',
        body: JSON.stringify({
          ...patch,
          name: String(patch.name || '').trim() || 'New lead',
          status: 'Lead😴',
          url: link,
          processingAt: crmDrawerLead?.processingAt || new Date().toISOString(),
        }),
      });
      closeCrmDrawer();
      if (!hasAnyContact) {
        toast('Lead saved with no contacts — automation will skip it until you add a channel');
      } else if (thinOnly) {
        toast('Lead saved — email/messenger only; enrich needs a profile or website link');
      }
      if (quiet) {
        if (data.lead?.id) {
          const lead = { ...data.lead, status: data.lead.status || 'Lead😴' };
          if (CRM_STATUSES.includes(lead.status)) {
            if (!crmKanban || typeof crmKanban !== 'object') crmKanban = {};
            for (const st of CRM_STATUSES) crmKanban[st] = crmKanban[st] || [];
            crmKanban[lead.status] = [
              lead,
              ...(crmKanban[lead.status] || []).filter((l) => l.id !== lead.id),
            ];
            for (const st of CRM_STATUSES) {
              crmKanbanTotals[st] = (crmKanban[st] || []).length;
            }
          }
          crmLeads = [lead, ...crmLeads.filter((l) => l.id !== lead.id)];
        }
        paintCrmLeadsPanel();
        void api('/api/notion/counts')
          .then((c) => {
            counts = c;
          })
          .catch(() => {});
        return true;
      }
      counts = await api('/api/notion/counts').catch(() => counts);
      await fetchCrmLeads();
      if (hasAnyContact && !thinOnly) {
        toast('Lead created as Lead😴 — automation can process when a channel is ready');
      }
      return true;
    }
    const leadId = crmDrawerLead.id;
    const merged = { ...crmDrawerLead, ...patch, id: leadId };
    await api(`/api/crm/leads/${leadId}`, { method: 'PATCH', body: JSON.stringify(patch) });
    mergeLeadIntoCrmLocal(leadId, patch);
    syncLeadNotesEverywhere(merged);
    if (closeAfter) closeCrmDrawer();
    // Quiet autosave-on-close: keep kanban / Messages on screen — no Loading… full refetch.
    if (quiet) {
      if (page === 'messages') paintMessagesPage();
      else paintCrmLeadsPanel();
      void api('/api/notion/counts')
        .then((c) => {
          counts = c;
        })
        .catch(() => {});
      return true;
    }
    counts = await api('/api/notion/counts').catch(() => counts);
    await fetchCrmLeads();
    toast('Lead saved');
    return true;
  } catch (e) {
    toast(e.message, true);
    return false;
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

  bindCrmAddLeadMenu();
}

function openCrmDraftLead() {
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
    contactChannel: '',
    processingAt: new Date().toISOString(),
  });
}

function setCrmAddLeadMenuOpen(on) {
  const wrap = document.getElementById('crm-add-lead-wrap');
  const menu = document.getElementById('crm-add-lead-menu');
  const btn = document.getElementById('crm-add-lead');
  wrap?.classList.toggle('is-open', !!on);
  menu?.classList.toggle('hidden', !on);
  btn?.setAttribute('aria-expanded', on ? 'true' : 'false');
}

function setCrmImportModalOpen(on) {
  const modal = document.getElementById('crm-import-modal');
  if (!modal) return;
  modal.classList.toggle('hidden', !on);
  modal.setAttribute('aria-hidden', on ? 'false' : 'true');
  if (!on) {
    const input = document.getElementById('crm-import-file');
    if (input) input.value = '';
    document.getElementById('crm-import-file-name')?.classList.add('hidden');
    document.getElementById('crm-import-preview')?.classList.add('hidden');
    const run = document.getElementById('crm-import-run');
    if (run) {
      run.disabled = true;
      run.dataset.payload = '';
    }
  }
}

/** @type {{ filename: string, mime: string, contentBase64?: string, text?: string } | null} */
let crmImportPayload = null;

function bindCrmAddLeadMenu() {
  const btn = document.getElementById('crm-add-lead');
  if (!btn || btn.dataset.bound === '1') return;
  btn.dataset.bound = '1';

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !document.getElementById('crm-add-lead-wrap')?.classList.contains('is-open');
    setCrmAddLeadMenuOpen(open);
  });
  document.getElementById('crm-add-lead-one')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setCrmAddLeadMenuOpen(false);
    openCrmDraftLead();
  });
  document.getElementById('crm-add-lead-import')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setCrmAddLeadMenuOpen(false);
    setCrmImportModalOpen(true);
  });
  document.addEventListener('click', (e) => {
    const wrap = document.getElementById('crm-add-lead-wrap');
    if (!wrap?.classList.contains('is-open')) return;
    if (wrap.contains(e.target)) return;
    setCrmAddLeadMenuOpen(false);
  });

  document.querySelectorAll('[data-crm-import-close]').forEach((el) => {
    el.addEventListener('click', () => setCrmImportModalOpen(false));
  });

  const drop = document.getElementById('crm-import-drop');
  const fileInput = document.getElementById('crm-import-file');
  drop?.addEventListener('click', () => fileInput?.click());
  drop?.addEventListener('dragover', (e) => {
    e.preventDefault();
    drop.classList.add('is-drag');
  });
  drop?.addEventListener('dragleave', () => drop.classList.remove('is-drag'));
  drop?.addEventListener('drop', (e) => {
    e.preventDefault();
    drop.classList.remove('is-drag');
    const f = e.dataTransfer?.files?.[0];
    if (f) void loadCrmImportFile(f);
  });
  fileInput?.addEventListener('change', () => {
    const f = fileInput.files?.[0];
    if (f) void loadCrmImportFile(f);
  });
  document.getElementById('crm-import-run')?.addEventListener('click', () => void runCrmImport());
}

async function loadCrmImportFile(file) {
  const nameEl = document.getElementById('crm-import-file-name');
  const preview = document.getElementById('crm-import-preview');
  const run = document.getElementById('crm-import-run');
  if (!file || !run) return;
  const filename = file.name || 'upload.csv';
  const mime = file.type || '';
  const lower = filename.toLowerCase();
  try {
    if (/\.json$/i.test(lower) || /\.csv$/i.test(lower) || mime.includes('json') || mime.includes('csv')) {
      const text = await file.text();
      crmImportPayload = { filename, mime, text };
    } else {
      const buf = await file.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let bin = '';
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) {
        bin += String.fromCharCode(...bytes.subarray(i, i + chunk));
      }
      crmImportPayload = { filename, mime, contentBase64: btoa(bin) };
    }
    if (nameEl) {
      nameEl.textContent = `${filename} · ${Math.round(file.size / 1024)} KB`;
      nameEl.classList.remove('hidden');
    }
    if (preview) {
      preview.textContent = 'Ready to import. Channel priority from the sidebar order will assign Link / Email / contact channel.';
      preview.classList.remove('hidden');
    }
    run.disabled = false;
  } catch (e) {
    toast(e.message || 'Could not read file', true);
    crmImportPayload = null;
    run.disabled = true;
  }
}

async function runCrmImport() {
  if (!crmImportPayload) return;
  const run = document.getElementById('crm-import-run');
  if (run) run.disabled = true;
  try {
    const data = await api('/api/crm/leads/import', {
      method: 'POST',
      body: JSON.stringify(crmImportPayload),
    });
    setCrmImportModalOpen(false);
    crmImportPayload = null;
    const errN = (data.errors || []).length;
    toast(
      `Imported ${data.created || 0} lead(s)` +
        (data.skipped ? `, skipped ${data.skipped}` : '') +
        (errN ? ` (${errN} notes)` : '')
    );
    await fetchCrmLeads();
    paintCrmLeadsPanel();
  } catch (e) {
    toast(e.message || 'Import failed', true);
    if (run) run.disabled = false;
  }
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
  // Channel problems use the priority square (!) — not a second badge on the label.
  if (CHANNEL_DEFS.some((c) => c.id === id)) return '';
  return '';
}

function renderNav() {
  const byId = Object.fromEntries(NAV.map((n) => [n.id, n]));
  const integrationsProblem = settings?.integrationsHasProblem === true;
  const channelOrder = readChannelNavOrder();
  const channelsCollapsed = readChannelsCollapsed();
  navEl.innerHTML = NAV_GROUPS.map((g) => {
    const hubIds = g.ids || [];
    let activeChannelIds = [];
    let inactiveChannelIds = [];
    if (g.allChannels) {
      const seen = new Set();
      for (const id of channelOrder) {
        if (!byId[id] || hubIds.includes(id) || seen.has(id)) continue;
        seen.add(id);
        if (channelNavIsActive(id)) activeChannelIds.push(id);
        else inactiveChannelIds.push(id);
      }
      for (const c of CHANNEL_DEFS) {
        if (seen.has(c.id) || !byId[c.id]) continue;
        if (channelNavIsActive(c.id)) activeChannelIds.push(c.id);
        else inactiveChannelIds.push(c.id);
      }
    }
    const showInactive = g.allChannels && !channelsCollapsed;
    const childIds = g.allChannels
      ? [...activeChannelIds, ...(showInactive ? inactiveChannelIds : [])]
      : [];
    const showCollapseChevron = g.allChannels && inactiveChannelIds.length > 0;
    const healthyChildIds = activeChannelIds.filter((id) => !channelNavHasProblem(id));
    const ids = [...hubIds, ...childIds];
    const items = ids
      .map((id) => byId[id])
      .filter(Boolean)
      .map((n) => {
        const inactive = CHANNEL_DEFS.some((c) => c.id === n.id) && !channelNavIsActive(n.id);
        const channelWarn = !inactive && channelNavHasProblem(n.id);
        const profileWarn = n.id === 'profile' && integrationsProblem;
        const warn = channelWarn || profileWarn;
        const badge = profileWarn ? navProblemDot('Credentials need attention') : '';
        const isChannelChild = CHANNEL_DEFS.some((c) => c.id === n.id);
        const childClass = isChannelChild ? ' nav-item-channel-child' : '';
        const isHub = n.id === 'channels';
        // Never nest <button> inside <button> — browser ejects the chevron onto its own row.
        const inner = `<span class="nav-ico">${ICONS[n.id] || ICONS.channels || ''}</span><span class="label-text">${n.label}</span>${badge}`;
        if (isHub) {
          const collapseBtn = showCollapseChevron
            ? `<button type="button" class="nav-channels-collapse${channelsCollapsed ? ' is-collapsed' : ''}" data-channels-collapse title="${channelsCollapsed ? 'Show inactive channels' : 'Hide inactive channels'}" aria-label="${channelsCollapsed ? 'Show inactive channels' : 'Hide inactive channels'}" aria-expanded="${channelsCollapsed ? 'false' : 'true'}"><span class="nav-channels-chevron" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" xmlns="http://www.w3.org/2000/svg"><path class="nav-channels-chevron-stem" d="M8 3.25v9.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path class="nav-channels-chevron-head" d="M4.4 8.9 8 12.4l3.6-3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>`
            : '';
          return `<div class="nav-channels-hub-row">
      <button type="button" class="nav-item ${page === n.id ? 'active' : ''} nav-item-channels-hub" data-page="${n.id}" title="${escapeAttr(n.title)}">${inner}</button>
      ${collapseBtn}
    </div>`;
        }
        if (isChannelChild) {
          const problem = !inactive && channelNavHasProblem(n.id);
          const prioRank = inactive || problem ? 0 : healthyChildIds.indexOf(n.id) + 1;
          const prioTotal = healthyChildIds.length;
          const prioBadge = inactive
            ? ''
            : problem
              ? navPriorityProblemBadgeHtml(channelNavProblemTitle(n.id))
              : prioRank > 0
                ? navPriorityBadgeHtml(prioRank, Math.max(1, prioTotal))
                : '';
          const grip = inactive ? '' : navDragGripHtml();
          const inactiveClass = inactive ? ' nav-channel-row-inactive' : '';
          const inactiveBtnClass = inactive ? ' nav-item-channel-inactive' : '';
          return `<div class="nav-channel-row${inactiveClass}" draggable="false" data-channel-id="${escapeAttr(n.id)}" data-channel-active="${inactive ? '0' : '1'}">
      ${grip}
      <button type="button" class="nav-item ${page === n.id ? 'active' : ''}${warn ? ' nav-item-warn' : ''}${childClass}${inactiveBtnClass}" data-page="${n.id}" title="${escapeAttr(n.title)}">${inner}</button>
      ${prioBadge}
    </div>`;
        }
        return `<button type="button" class="nav-item ${page === n.id ? 'active' : ''}${warn ? ' nav-item-warn' : ''}" data-page="${n.id}" title="${escapeAttr(n.title)}">${inner}</button>`;
      })
      .join('');
    if (!items) return '';
    const labelHtml =
      g.hideLabel || !g.label ? '' : `<div class="nav-group-label">${g.label}</div>`;
    return `<div class="nav-group${g.allChannels ? ' nav-group-channels' : ''}">${labelHtml}${items}</div>`;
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
      touchRecentChannel(page);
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
  bindChannelNavDrag();

  const brain = byId.brain;
  if (navBrainSlot && brain) {
    const wantActive = page === 'brain';
    // Keep the glow node alive across renderNav() — recreating it restarts brain-glow-spin.
    let glow = navBrainSlot.querySelector('.sidebar-brain-glow');
    let btn = navBrainSlot.querySelector('[data-page="brain"]');
    if (!glow || !btn) {
      navBrainSlot.innerHTML = `<div class="sidebar-brain-glow${wantActive ? ' active' : ''}">
      <button type="button" class="sidebar-brain-btn${wantActive ? ' active' : ''}" data-page="brain" title="${escapeAttr(brain.title)}">
        <span class="nav-ico">${ICONS.brain}</span>
        <span class="label-text">${escapeHtml(brain.label)}</span>
      </button>
    </div>`;
      glow = navBrainSlot.querySelector('.sidebar-brain-glow');
      btn = navBrainSlot.querySelector('[data-page="brain"]');
    } else {
      glow.classList.toggle('active', wantActive);
      btn.classList.toggle('active', wantActive);
      btn.title = brain.title;
      const label = btn.querySelector('.label-text');
      if (label) label.textContent = brain.label;
    }
    if (btn) {
      btn.onclick = () => {
        page = 'brain';
        setNavOpen(false);
        render();
      };
    }
  }
}

function bindChannelNavDrag() {
  const group = navEl.querySelector('.nav-group-channels');
  if (!group) return;
  const rows = () => [...group.querySelectorAll('.nav-channel-row[data-channel-id]')];
  const activeRows = () => rows().filter((r) => r.dataset.channelActive !== '0');
  if (!activeRows().length) return;

  let dragRow = null;
  let originOrder = null;

  const persistDomOrder = () => {
    const activeIds = activeRows()
      .map((r) => r.dataset.channelId || '')
      .filter(Boolean);
    const inactiveIds = readChannelNavOrder().filter((id) => !channelNavIsActive(id));
    for (const c of CHANNEL_DEFS) {
      if (!channelNavIsActive(c.id) && !inactiveIds.includes(c.id)) inactiveIds.push(c.id);
    }
    const ids = [...activeIds, ...inactiveIds];
    if (ids.length) void persistChannelNavOrderToServer(ids);
  };

  const clearDragUi = () => {
    group.classList.remove('is-channel-sorting');
    rows().forEach((r) => {
      r.classList.remove('is-dragging', 'is-drag-over');
      r.draggable = false;
    });
  };

  /** Live insert among active rows only — inactive stay pinned at the bottom. */
  const placeDragRow = (clientY) => {
    if (!dragRow) return;
    const others = activeRows().filter((r) => r !== dragRow);
    let insertBeforeEl = null;
    for (const r of others) {
      const box = r.getBoundingClientRect();
      const mid = box.top + box.height / 2;
      if (clientY < mid) {
        insertBeforeEl = r;
        break;
      }
    }
    const firstInactive = rows().find((r) => r.dataset.channelActive === '0');
    if (insertBeforeEl) {
      if (dragRow.nextElementSibling !== insertBeforeEl) {
        group.insertBefore(dragRow, insertBeforeEl);
      }
    } else if (firstInactive) {
      if (dragRow.nextElementSibling !== firstInactive) {
        group.insertBefore(dragRow, firstInactive);
      }
    } else {
      const last = others[others.length - 1];
      if (last && dragRow.previousElementSibling !== last) {
        group.appendChild(dragRow);
      }
    }
    refreshChannelPriorityBadges(group);
  };

  activeRows().forEach((row) => {
    const grip = row.querySelector('.nav-drag-grip');
    if (!grip) return;

    // Only the grip arms drag — click the label still navigates; items never leave the list.
    grip.addEventListener('pointerdown', (e) => {
      if (e.button != null && e.button !== 0) return;
      row.draggable = true;
      const disarm = () => {
        if (dragRow !== row) row.draggable = false;
        window.removeEventListener('pointerup', disarm);
        window.removeEventListener('pointercancel', disarm);
      };
      window.addEventListener('pointerup', disarm);
      window.addEventListener('pointercancel', disarm);
    });

    row.addEventListener('dragstart', (e) => {
      if (!row.draggable) {
        e.preventDefault();
        return;
      }
      dragRow = row;
      originOrder = rows().map((r) => r.dataset.channelId || '');
      row.classList.add('is-dragging');
      group.classList.add('is-channel-sorting');
      try {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', row.dataset.channelId || '');
        const ghost = row.cloneNode(true);
        ghost.classList.add('nav-channel-drag-ghost');
        ghost.setAttribute('aria-hidden', 'true');
        ghost.style.cssText = `position:absolute;top:-9999px;left:-9999px;width:${row.getBoundingClientRect().width}px;opacity:0.92;pointer-events:none;`;
        document.body.appendChild(ghost);
        e.dataTransfer.setDragImage(ghost, 20, 12);
        requestAnimationFrame(() => ghost.remove());
      } catch {
        /* ignore */
      }
    });

    row.addEventListener('dragend', () => {
      const next = rows().map((r) => r.dataset.channelId || '');
      const changed = Boolean(dragRow) && originOrder && next.join(',') !== originOrder.join(',');
      clearDragUi();
      dragRow = null;
      originOrder = null;
      if (changed) {
        persistDomOrder();
        renderNav();
      }
    });
  });

  group.addEventListener('dragover', (e) => {
    if (!dragRow) return;
    // Constrain reorder to the channel list bounds — ignore Y outside the group.
    const box = group.getBoundingClientRect();
    if (e.clientY < box.top || e.clientY > box.bottom) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    try {
      e.dataTransfer.dropEffect = 'move';
    } catch {
      /* ignore */
    }
    placeDragRow(e.clientY);
  });

  group.addEventListener('drop', (e) => {
    if (!dragRow) return;
    e.preventDefault();
    const box = group.getBoundingClientRect();
    if (e.clientY >= box.top && e.clientY <= box.bottom) placeDragRow(e.clientY);
  });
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

const SIDEBAR_COLLAPSED_KEY = 'halo_sidebar_collapsed';

function readSidebarCollapsed() {
  try {
    return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1';
  } catch {
    return false;
  }
}

function writeSidebarCollapsed(on) {
  try {
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, on ? '1' : '0');
  } catch {
    /* ignore */
  }
}

function syncSidebarCollapseUi() {
  const sidebar = document.getElementById('sidebar');
  const btn = document.getElementById('btn-sidebar-collapse');
  const desktop = window.innerWidth > 900;
  const collapsed = desktop && readSidebarCollapsed();
  if (sidebar) sidebar.classList.toggle('is-collapsed', collapsed);
  document.body.classList.toggle('sidebar-collapsed', collapsed);
  if (btn) {
    btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    btn.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
    btn.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
  }
}

function bindSidebarCollapse() {
  const btn = document.getElementById('btn-sidebar-collapse');
  if (!btn || btn.dataset.bound === '1') {
    syncSidebarCollapseUi();
    return;
  }
  btn.dataset.bound = '1';
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.innerWidth <= 900) return;
    writeSidebarCollapsed(!readSidebarCollapsed());
    syncSidebarCollapseUi();
  });
  syncSidebarCollapseUi();
}

function updateBell() {
  const n = notifications.unread || 0;
  const label = n > 99 ? '99+' : String(n);
  if (bellBadge) {
    if (n > 0) {
      bellBadge.textContent = label;
      bellBadge.classList.remove('hidden');
    } else {
      bellBadge.classList.add('hidden');
    }
  }
  if (accountMenuBellBadge) {
    if (n > 0) {
      accountMenuBellBadge.textContent = label;
      accountMenuBellBadge.classList.remove('hidden');
    } else {
      accountMenuBellBadge.classList.add('hidden');
    }
  }
}

function stageAIntervalHours() {
  const val = Number(settings?.stageA?.intervalValue);
  const unit = String(settings?.stageA?.intervalUnit || 'hours');
  if (!Number.isFinite(val) || val <= 0) return 48;
  if (unit === 'minutes') return val / 60;
  if (unit === 'days') return val * 24;
  return val;
}

/** User-facing intake max (native live + silent external fill under the hood). */
function leadSearchCapsForInterval() {
  const hours = stageAIntervalHours();
  if (hours < 24) return { linkedin: 20, x: 12, instagram: 8 };
  if (hours < 48) return { linkedin: 30, x: 20, instagram: 12 };
  if (hours < 96) return { linkedin: 40, x: 25, instagram: 18 };
  return { linkedin: 50, x: 30, instagram: 24 };
}

function capLeadSearchRun(channel, raw) {
  const caps = leadSearchCapsForInterval();
  const hard = caps[channel] ?? 10;
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  return Math.max(0, Math.min(Math.round(n), hard));
}

function accountInitial() {
  const name = String(haloMe?.displayName || haloMe?.email || '').trim();
  if (!name) return '?';
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 1).toUpperCase();
}

function syncAccountAvatarUi() {
  const img = document.getElementById('account-avatar-img');
  const fallback = document.getElementById('account-avatar-fallback');
  const btn = document.getElementById('btn-account');
  const adminItem = document.getElementById('account-menu-admin');
  const menuImg = document.getElementById('account-menu-avatar-img');
  const menuFallback = document.getElementById('account-menu-avatar-fallback');
  const menuName = document.getElementById('account-menu-name');
  const menuEmail = document.getElementById('account-menu-email');
  const url = String(haloMe?.avatarUrl || '').trim();
  if (fallback) fallback.textContent = accountInitial();
  if (menuFallback) menuFallback.textContent = accountInitial();
  if (img) {
    if (url) {
      img.src = url;
      img.classList.remove('hidden');
      img.onerror = () => {
        img.classList.add('hidden');
        img.removeAttribute('src');
      };
    } else {
      img.classList.add('hidden');
      img.removeAttribute('src');
    }
  }
  if (menuImg) {
    if (url) {
      menuImg.src = url;
      menuImg.classList.remove('hidden');
      menuImg.onerror = () => {
        menuImg.classList.add('hidden');
        menuImg.removeAttribute('src');
      };
    } else {
      menuImg.classList.add('hidden');
      menuImg.removeAttribute('src');
    }
  }
  if (btn) {
    const title = String(haloMe?.displayName || haloMe?.email || 'Account').trim();
    btn.title = title;
    btn.setAttribute('aria-label', `${title} menu`);
  }
  if (menuName) menuName.textContent = String(haloMe?.displayName || 'Account').trim() || 'Account';
  if (menuEmail) menuEmail.textContent = String(haloMe?.email || 'Signed in').trim() || 'Signed in';
  if (adminItem) {
    const admin = haloMe?.isWaffiAdmin === true;
    adminItem.classList.toggle('hidden', !admin);
    adminItem.hidden = !admin;
  }
}

let accountMenuOpen = false;

function setAccountMenuOpen(open) {
  accountMenuOpen = !!open;
  const menu = document.getElementById('account-menu');
  const btn = document.getElementById('btn-account');
  if (menu) {
    menu.classList.toggle('hidden', !accountMenuOpen);
    menu.hidden = !accountMenuOpen;
  }
  if (btn) btn.setAttribute('aria-expanded', accountMenuOpen ? 'true' : 'false');
}

function openProfileFromAccount(section) {
  page = 'profile';
  openProfileTile = section || '';
  if (section) {
    try {
      history.replaceState(null, '', `#profile-${section}`);
    } catch {
      /* ignore */
    }
  } else if (/^#?(profile-)?(general|integrations|billing|admin)$/.test(location.hash || '')) {
    history.replaceState(null, '', location.pathname + location.search);
  }
  setNotifyOpen(false);
  setAccountMenuOpen(false);
  setNavOpen(false);
  render();
}

async function uploadAccountAvatarFile(file) {
  if (!file) return;
  if (!/^image\/(png|jpeg|jpg|webp)$/i.test(file.type || '')) {
    toast('Use a PNG, JPG, or WebP image', true);
    return;
  }
  if (file.size > 2.5 * 1024 * 1024) {
    toast('Image too large (max 2.5MB)', true);
    return;
  }
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read image'));
    reader.readAsDataURL(file);
  });
  const data = await api('/api/auth/avatar', {
    method: 'POST',
    body: JSON.stringify({ image: dataUrl, mimeType: file.type || 'image/jpeg' }),
  });
  if (!data?.ok) throw new Error(data?.error || 'Upload failed');
  if (haloMe) haloMe.avatarUrl = data.avatarUrl;
  syncAccountAvatarUi();
  toast('Photo updated');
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

function applyChannelFlagsLocally(channels) {
  if (!channels || typeof channels !== 'object') return;
  settings.channels = { ...(settings.channels || {}), ...channels };
}

function bindSwitchAutosave() {
  const stageA = document.getElementById('stageA');
  const chLi = document.getElementById('ch-linkedin');
  const chX = document.getElementById('ch-x');
  const chIg = document.getElementById('ch-instagram');
  const chEmail = document.getElementById('ch-email');
  const chTg = document.getElementById('ch-telegram');
  const chWa = document.getElementById('ch-whatsapp');

  const persistAndRefresh = async (patch, { refreshPage = true } = {}) => {
    const ok = await persistSwitches(patch);
    if (!ok) return false;
    if (refreshPage) render();
    else renderNav();
    return true;
  };

  const channelPatch = () => ({
    linkedin: chLi ? chLi.checked : settings.channels?.linkedin,
    x: chX ? chX.checked : settings.channels?.x,
    instagram: chIg ? chIg.checked : settings.channels?.instagram,
    email: chEmail ? chEmail.checked : settings.channels?.email,
    telegram: chTg ? chTg.checked : settings.channels?.telegram,
    whatsapp: chWa ? chWa.checked : settings.channels?.whatsapp,
  });

  if (stageA) {
    stageA.onchange = async () => {
      const aOn = stageA.checked;
      const running = isCampaignRunning();
      const patch = { stageAEnabled: aOn, channels: channelPatch() };
      if (running) patch.stageBEnabled = true;
      settings.stageA.enabled = aOn;
      if (running) settings.stageB.enabled = true;
      await persistAndRefresh(patch);
    };
  }

  const onChannel = async (e) => {
    const el = e?.currentTarget;
    const rawId = String(el?.id || '').replace(/^ch-/, '');
    if (el?.checked && !channelToggleCanArm(rawId)) {
      el.checked = false;
      toast('Connect this channel first', true);
      return;
    }
    const prev = { ...(settings.channels || {}) };
    const channels = channelPatch();
    // Optimistic: nav leaves gray / returns to inactive immediately — no top-bar Save.
    applyChannelFlagsLocally(channels);
    renderNav();
    if (el?.closest?.('.ch-toggle')) {
      const badge = el.closest('.ch-toggle')?.querySelector('.badge, .badge.off');
      const on = !!el.checked;
      if (badge) {
        badge.className = on ? 'badge' : 'badge off';
        badge.textContent = on ? 'on' : 'off';
      }
    }
    const ok = await persistSwitches({ channels });
    if (!ok) {
      applyChannelFlagsLocally(prev);
      if (el) el.checked = !!prev[el.id?.replace(/^ch-/, '')];
      renderNav();
      return;
    }
    // Full page refresh keeps badges / session cards in sync with server settings.
    if (
      page === 'dashboard' ||
      page === 'linkedin' ||
      page === 'instagram' ||
      page === 'x' ||
      page === 'email' ||
      page === 'gmail' ||
      page === 'outlook' ||
      page === 'telegram' ||
      page === 'whatsapp'
    ) {
      render();
    } else {
      renderNav();
    }
  };
  [chLi, chX, chIg, chEmail, chTg, chWa].forEach((el) => {
    if (el) el.onchange = onChannel;
  });
}

function dashChannelsStripHtml() {
  const order = readChannelNavOrder();
  const active = order
    .map((id) => CHANNEL_DEFS.find((c) => c.id === id))
    .filter((c) => c && channelNavIsActive(c.id));
  const n = active.length;
  const logos = n
    ? `<div class="dash-ch-stack" role="list" aria-label="Active channels">${active
        .map((c, idx) => {
          const problem = channelNavHasProblem(c.id);
          const title = problem ? `${c.label} — ${channelNavProblemTitle(c.id)}` : c.label;
          const opacity = n > 1 ? Math.max(0.4, 1 - (idx * 0.6) / (n - 1)) : 1;
          return `<span class="dash-ch-logo${problem ? ' is-warn' : ''}" role="listitem" title="${escapeAttr(title)}" aria-label="${escapeAttr(title)}" style="--dash-ch-o:${opacity.toFixed(2)};z-index:${n - idx}">
            <span class="dash-ch-logo-ico" aria-hidden="true">${ICONS[c.id] || ''}</span>
            ${problem ? '<span class="dash-ch-logo-warn" aria-hidden="true">!</span>' : ''}
          </span>`;
        })
        .join('')}</div>`
    : `<span class="dash-ch-empty" title="No channels connected — connect one to start outreach" aria-label="No channels connected">+</span>`;
  return `<div class="dash-channels-strip card">
    <div class="dash-channels-strip-main">
      <h3 class="dash-section-label">Channels</h3>
      ${n ? `<span class="dash-ch-count" title="${n} active">${n}</span>` : ''}
      ${logos}
    </div>
    <button type="button" class="btn ghost btn-sm dash-channels-open-btn" id="goto-channels" title="Open Channels page">Manage <span aria-hidden="true">→</span></button>
  </div>`;
}

function bindDashChannelsStrip() {
  const goto = document.getElementById('goto-channels');
  if (goto) {
    goto.onclick = () => {
      page = 'channels';
      render();
    };
  }
}

function infoTip(text) {
  const t = String(text || '').trim();
  if (!t) return '';
  return `<span class="info-tip" tabindex="0">
    <span class="info-tip-ico" aria-hidden="true">i</span>
    <span class="info-tip-bubble" role="tooltip">${escapeHtml(t)}</span>
  </span>`;
}

function currentBrainOutcomeId() {
  return normalizeBrainOutcomeId(settings?.brain?.outcome) || 'meeting';
}

/** Outcome-aware copy for Simple Dashboard funnel + KPIs. Meeting is fully designed; others are presets. */
function outcomeDashboardPreset(outcomeId) {
  const id = normalizeBrainOutcomeId(outcomeId) || 'meeting';
  const meta = BRAIN_OUTCOMES.find((o) => o.id === id) || BRAIN_OUTCOMES[0];
  const presets = {
    meeting: {
      winLabel: 'Meetings booked',
      winHint: 'Active ✅ — lead accepted a concrete slot / call',
      chatLabel: 'In conversation',
      decidedLabel: 'Win among closed',
      decidedHint: 'Active ÷ (Active + Lost). Real CRM statuses — not a predicted close rate.',
      stages: [
        { key: 'Lead😴', label: 'Invited', sub: 'Waiting / enrich' },
        { key: 'Conversation 💬', label: 'In talk', sub: 'Thread open' },
        { key: 'Active ✅', label: 'Booked', sub: 'Meeting secured', win: true },
        { key: 'Lost❌', label: 'Lost', sub: 'Closed out' },
      ],
      analyticsLabels: {
        active: 'Meetings booked',
        conversation: 'In conversation',
        winRate: 'Win among closed %',
      },
    },
    conversion: {
      winLabel: 'Yes won',
      winHint: 'Active ✅ — explicit yes to your CTA',
      chatLabel: 'In conversation',
      decidedLabel: 'Win among closed',
      decidedHint: 'Active ÷ (Active + Lost) from CRM statuses.',
      stages: [
        { key: 'Lead😴', label: 'Queued', sub: 'Outreach pending' },
        { key: 'Conversation 💬', label: 'Pitching', sub: 'Thread open' },
        { key: 'Active ✅', label: 'Yes', sub: 'CTA accepted', win: true },
        { key: 'Lost❌', label: 'Lost', sub: 'Closed out' },
      ],
      analyticsLabels: {
        active: 'Yes won',
        conversation: 'Pitching',
        winRate: 'Win among closed %',
      },
    },
    qualification: {
      winLabel: 'Qualified',
      winHint: 'Active ✅ — checklist answered',
      chatLabel: 'Qualifying',
      decidedLabel: 'Qualified among closed',
      decidedHint: 'Active ÷ (Active + Lost) from CRM statuses.',
      stages: [
        { key: 'Lead😴', label: 'To qualify', sub: 'Not asked yet' },
        { key: 'Conversation 💬', label: 'Asking', sub: 'Collecting answers' },
        { key: 'Active ✅', label: 'Qualified', sub: 'Fit confirmed', win: true },
        { key: 'Lost❌', label: 'Lost', sub: 'Closed out' },
      ],
      analyticsLabels: {
        active: 'Qualified',
        conversation: 'Qualifying',
        winRate: 'Qualified among closed %',
      },
    },
    insight: {
      winLabel: 'Insights in',
      winHint: 'Active ✅ — substantive answer captured',
      chatLabel: 'Asking',
      decidedLabel: 'Insight among closed',
      decidedHint: 'Active ÷ (Active + Lost) from CRM statuses.',
      stages: [
        { key: 'Lead😴', label: 'To ask', sub: 'Not contacted' },
        { key: 'Conversation 💬', label: 'Asking', sub: 'Waiting on answer' },
        { key: 'Active ✅', label: 'Answered', sub: 'Insight captured', win: true },
        { key: 'Lost❌', label: 'Lost', sub: 'Closed out' },
      ],
      analyticsLabels: {
        active: 'Insights captured',
        conversation: 'Asking',
        winRate: 'Insight among closed %',
      },
    },
    introduction: {
      winLabel: 'Intros secured',
      winHint: 'Active ✅ — concrete intro / referral given',
      chatLabel: 'Asking',
      decidedLabel: 'Intro among closed',
      decidedHint: 'Active ÷ (Active + Lost) from CRM statuses.',
      stages: [
        { key: 'Lead😴', label: 'To ask', sub: 'Not asked yet' },
        { key: 'Conversation 💬', label: 'Asking', sub: 'Intro requested' },
        { key: 'Active ✅', label: 'Intro', sub: 'Referral secured', win: true },
        { key: 'Lost❌', label: 'Lost', sub: 'Closed out' },
      ],
      analyticsLabels: {
        active: 'Intros secured',
        conversation: 'Asking',
        winRate: 'Intro among closed %',
      },
    },
    custom: {
      winLabel: 'Goal met',
      winHint: 'Active ✅ — your custom Active rules fired',
      chatLabel: 'In conversation',
      decidedLabel: 'Win among closed',
      decidedHint: 'Active ÷ (Active + Lost) from CRM statuses.',
      stages: [
        { key: 'Lead😴', label: 'Lead', sub: 'In pipeline' },
        { key: 'Conversation 💬', label: 'Chat', sub: 'Thread open' },
        { key: 'Active ✅', label: 'Won', sub: 'Custom goal', win: true },
        { key: 'Lost❌', label: 'Lost', sub: 'Closed out' },
      ],
      analyticsLabels: {
        active: 'Goal met',
        conversation: 'In conversation',
        winRate: 'Win among closed %',
      },
    },
  };
  const preset = presets[id] || presets.meeting;
  return {
    id,
    label: meta.label,
    oneLiner: meta.oneLiner,
    ...preset,
  };
}

function applyOutcomeAnalyticsLabels(metrics) {
  const labels = outcomeDashboardPreset(currentBrainOutcomeId()).analyticsLabels || {};
  return (metrics || []).map((m) => {
    const next = labels[m.id];
    return next ? { ...m, label: next } : m;
  });
}

let goalHeadlineTimer = null;
let goalHeadlineInFlight = false;

/**
 * Ask Cohere for a 3–5 word personalized dashboard goal title from Master + outcome.
 * No-ops if Master is empty. Debounced; persists via /api/brain/goal-headline.
 */
function refreshGoalHeadline(opts = {}) {
  const masterPrompt = String(
    opts.masterPrompt ??
      document.getElementById('brain-user-prompt')?.value ??
      settings?.brain?.userPrompt ??
      ''
  ).trim();
  if (!masterPrompt || masterPrompt === MASTER_HELP_CMD || masterPrompt.length < 24) return;
  const outcomeId = normalizeBrainOutcomeId(
    opts.outcome ?? document.getElementById('brain-outcome')?.value ?? settings?.brain?.outcome
  );
  if (!outcomeId) return;
  const outcomeLabel =
    BRAIN_OUTCOMES.find((o) => o.id === outcomeId)?.label || outcomeId;
  const delay = opts.immediate ? 0 : 600;
  if (goalHeadlineTimer) clearTimeout(goalHeadlineTimer);
  goalHeadlineTimer = setTimeout(async () => {
    if (goalHeadlineInFlight) return;
    goalHeadlineInFlight = true;
    try {
      const data = await api('/api/brain/goal-headline', {
        method: 'POST',
        body: JSON.stringify({ masterPrompt, outcome: outcomeId, outcomeLabel }),
      });
      if (data?.goalHeadline && settings?.brain) {
        settings.brain.goalHeadline = data.goalHeadline;
        const titleEl = document.getElementById('dash-outcome-title');
        if (titleEl) titleEl.textContent = data.goalHeadline;
      }
    } catch {
      /* soft fail — keep previous / default label */
    } finally {
      goalHeadlineInFlight = false;
    }
  }, delay);
}

function dashOutcomeHeroHtml(counts = {}) {
  const preset = outcomeDashboardPreset(currentBrainOutcomeId());
  const lead = Number(counts['Lead😴']) || 0;
  const chat = Number(counts['Conversation 💬']) || 0;
  const active = Number(counts['Active ✅']) || 0;
  const lost = Number(counts['Lost❌']) || 0;
  const decided = active + lost;
  const winPct = decided > 0 ? Math.round((active / decided) * 1000) / 10 : null;
  const total = preset.stages.reduce((sum, st) => sum + (Number(counts[st.key]) || 0), 0);
  const stages = preset.stages
    .map((st) => {
      const n = Number(counts[st.key]) || 0;
      const color = crmStatusColor(st.key);
      const share = total ? Math.round((n / total) * 100) : 0;
      return `<button type="button" class="dash-funnel-step${st.win ? ' is-win' : ''}" role="listitem" data-dash-status="${escapeAttr(st.key)}" title="${escapeAttr(`${st.label} · ${st.sub} · ${st.key} · ${n} — open in Network`)}" style="--dash-step-color:${color}">
        <span class="dash-funnel-label"><span class="dash-funnel-dot" aria-hidden="true"></span>${escapeHtml(st.label)}</span>
        <span class="dash-funnel-figure">
          <strong class="dash-funnel-val">${n}</strong>
          ${total ? `<span class="dash-funnel-share">${share}%</span>` : ''}
        </span>
      </button>`;
    })
    .join('');
  const leadColor = crmStatusColor('Lead😴');
  const chatColor = crmStatusColor('Conversation 💬');
  const openTotal = lead + chat;
  const bar = preset.stages
    .map((st) => {
      const n = Number(counts[st.key]) || 0;
      if (!total || !n) return '';
      return `<span class="dash-funnel-bar-seg" style="flex:${n};--dash-step-color:${crmStatusColor(st.key)}"></span>`;
    })
    .join('');

  const decidedTitle = `${preset.decidedHint} ${decided ? `${active} of ${decided} closed.` : 'No closed leads yet.'}`;
  const openTitle = `Open pipeline · ${lead} invited · ${chat} in talk`;
  const goalTitle =
    String(settings?.brain?.goalHeadline || '')
      .replace(/\s+/g, ' ')
      .trim() || preset.label;

  return `<section class="dash-outcome-hero card" aria-labelledby="dash-outcome-title">
    <div class="dash-outcome-hero-top">
      <div class="dash-outcome-copy" title="${escapeAttr(`Campaign goal · ${goalTitle} — ${preset.oneLiner}`)}">
        <span class="dash-outcome-badge" aria-hidden="true">${outcomeIconSvg(preset.id)}</span>
        <h2 id="dash-outcome-title" class="dash-outcome-title">${escapeHtml(goalTitle)}</h2>
      </div>
      <div class="dash-outcome-actions">
        <button type="button" class="dash-outcome-link" id="goto-crm" title="Open Network page">Network <span aria-hidden="true">→</span></button>
        <button type="button" class="dash-outcome-link" id="goto-brain" title="Open Agent outcome settings">Agent <span aria-hidden="true">→</span></button>
      </div>
    </div>
    <div class="dash-funnel-wrap">
      <div class="dash-funnel" role="list">${stages}</div>
      <div class="dash-funnel-bar${total ? '' : ' is-empty'}" aria-hidden="true">${bar}</div>
    </div>
    <div class="dash-kpi-row">
      <div class="dash-kpi dash-kpi-primary" title="${escapeAttr(preset.winHint)}">
        <span class="dash-kpi-label">${escapeHtml(preset.winLabel)}</span>
        <strong class="dash-kpi-value">${active}</strong>
      </div>
      <div class="dash-kpi" title="${escapeAttr(`${preset.chatLabel} · Conversation 💬`)}">
        <span class="dash-kpi-label">${escapeHtml(preset.chatLabel)}</span>
        <strong class="dash-kpi-value">${chat}</strong>
      </div>
      <div class="dash-kpi" title="${escapeAttr(decidedTitle)}">
        <span class="dash-kpi-label">${escapeHtml(preset.decidedLabel)}</span>
        <strong class="dash-kpi-value">${winPct == null ? '—' : `${winPct}%`}</strong>
        <span class="dash-kpi-meter" aria-hidden="true"><i style="width:${winPct == null ? 0 : Math.min(100, winPct)}%"></i></span>
      </div>
      <div class="dash-kpi" title="${escapeAttr(openTitle)}">
        <span class="dash-kpi-label">Open pipeline</span>
        <strong class="dash-kpi-value">${openTotal}</strong>
        <span class="dash-kpi-meter is-split" aria-hidden="true">${
          openTotal
            ? `<i style="flex:${lead};background:${leadColor}"></i><i style="flex:${chat};background:${chatColor}"></i>`
            : ''
        }</span>
      </div>
    </div>
  </section>`;
}

function bindDashOutcomeHero() {
  const gotoCrm = document.getElementById('goto-crm');
  if (gotoCrm) {
    gotoCrm.onclick = () => {
      page = 'crm';
      render();
    };
  }
  const gotoBrain = document.getElementById('goto-brain');
  if (gotoBrain) {
    gotoBrain.onclick = () => {
      page = 'brain';
      render();
    };
  }
  view.querySelectorAll('[data-dash-status]').forEach((btn) => {
    btn.onclick = () => {
      const st = btn.getAttribute('data-dash-status') || '';
      crmStatusFilter = st;
      page = 'crm';
      render();
    };
  });
}

function renderDashboard() {
  const c = counts?.counts || {};
  const preset = outcomeDashboardPreset(currentBrainOutcomeId());
  setPageHeader('Dashboard', preset.label);
  titleEl.title = 'Overview';
  view.innerHTML = `
    <div class="dash-simple">
      ${dashOutcomeHeroHtml(c)}
      ${dashChannelsStripHtml()}
      <div class="card analytics-canvas" id="analytics-canvas">
        <div class="analytics-toolbar">
          <div class="analytics-tabs" role="tablist">
            <button type="button" class="analytics-tab active" data-tab="pipeline">Pipeline</button>
            <button type="button" class="analytics-tab" data-tab="rates">Rates</button>
            <button type="button" class="analytics-tab" data-tab="lost" title="Lost reasons">Lost</button>
            <button type="button" class="analytics-tab" data-tab="outreach">Outreach</button>
            <button type="button" class="analytics-tab" data-tab="health">Session</button>
          </div>
          <div class="analytics-controls">
            <select id="analytics-range" title="Timeframe">
              <optgroup label="Hours">
                <option value="1h">1h</option>
                <option value="6h">6h</option>
                <option value="12h">12h</option>
                <option value="24h">24h</option>
              </optgroup>
              <optgroup label="Days">
                <option value="3d">3 days</option>
                <option value="7d">7 days</option>
                <option value="14d">14 days</option>
                <option value="30d" selected>30 days</option>
                <option value="60d">60 days</option>
                <option value="90d">90 days</option>
              </optgroup>
              <optgroup label="Longer">
                <option value="180d">6 months</option>
                <option value="365d">1 year</option>
                <option value="all">All time</option>
              </optgroup>
              <optgroup label="Custom">
                <option value="custom">Custom…</option>
              </optgroup>
            </select>
            <select id="analytics-bucket" title="Interval">
              <option value="auto" selected>Auto</option>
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
          <div class="analytics-note" id="analytics-note"></div>
        </div>
      </div>
    </div>
  `;
  bindDashOutcomeHero();
  bindDashChannelsStrip();
  bindAnalyticsCanvas();
}

function gsSettingCard({ title, desc, controlHtml, extraHtml = '', badge = '' }) {
  return `<article class="gs-card">
    <div class="gs-card-row">
      <div class="gs-card-main">
        <div class="gs-card-title-row">
          <h4 class="gs-card-title">${escapeHtml(title)}</h4>
          ${badge ? `<span class="gs-card-badge">${escapeHtml(badge)}</span>` : ''}
        </div>
        ${desc ? `<p class="gs-card-desc">${escapeHtml(desc)}</p>` : ''}
      </div>
      <div class="gs-card-ctrl">${controlHtml}</div>
    </div>
    ${extraHtml ? `<div class="gs-card-extra">${extraHtml}</div>` : ''}
  </article>`;
}

function renderOutreachControlsHtml(s) {
  const aOn = !!s?.stageA?.enabled;
  const aVal = s?.stageA?.intervalValue ?? 48;
  const aUnit = s?.stageA?.intervalUnit || 'hours';
  const silenceDays = s?.silenceBusinessDays ?? 2;
  const silenceWeekends = s?.silenceSkipWeekends !== false;
  return `
    <div class="gs-stack outreach-controls" id="outreach-controls">
      ${gsSettingCard({
        title: 'Find leads',
        desc: 'Invites and People search cadence',
        controlHtml: switchEl('stageA', aOn, 'Find leads'),
        extraHtml: `<div class="interval-row outreach-interval" title="Find leads interval">
            <input type="number" id="stageAValue" min="1" step="1" value="${escapeAttr(String(aVal))}" aria-label="Find leads interval" />
            ${unitSelect('stageAUnit', aUnit)}
          </div>`,
      })}
      ${gsSettingCard({
        title: 'Silence',
        desc: 'Business days without a reply before Lost',
        controlHtml: switchEl('silenceWeekends', silenceWeekends, 'Skip weekends when counting silence days'),
        extraHtml: `<label class="gs-inline-field" title="Silence business days">
            <span class="gs-inline-label">Days</span>
            <input type="number" id="silenceDays" min="1" step="1" value="${escapeAttr(String(silenceDays))}" aria-label="Silence business days" />
          </label>`,
      })}
    </div>`;
}

function bindOutreachControls() {
  const stageA = document.getElementById('stageA');
  const silenceWeekends = document.getElementById('silenceWeekends');
  const silenceDays = document.getElementById('silenceDays');
  const stageAValue = document.getElementById('stageAValue');
  const stageAUnit = document.getElementById('stageAUnit');

  const persist = async (patch, toastMsg) => {
    const ok = await persistSwitches(patch);
    if (!ok) return false;
    syncCampaignButton();
    if (toastMsg) toast(toastMsg);
    return true;
  };

  if (stageA) {
    stageA.onchange = async () => {
      const aOn = stageA.checked;
      // Messaging stays tied to Activate/Pause (stage B). Keep it on while outreach is running.
      const running = isCampaignRunning();
      const patch = { stageAEnabled: aOn };
      if (running) patch.stageBEnabled = true;
      settings.stageA.enabled = aOn;
      if (running) settings.stageB.enabled = true;
      const ok = await persist(patch, aOn ? 'Find leads on' : 'Find leads off');
      if (!ok) {
        stageA.checked = settings.stageA.enabled;
        return;
      }
      const host = document.getElementById('outreach-controls');
      if (host?.parentElement) {
        const tmp = document.createElement('div');
        tmp.innerHTML = renderOutreachControlsHtml(settings);
        const next = tmp.firstElementChild;
        if (next) {
          host.replaceWith(next);
          bindOutreachControls();
        }
      }
    };
  }

  if (silenceWeekends) {
    silenceWeekends.onchange = async () => {
      const on = silenceWeekends.checked;
      settings.silenceSkipWeekends = on;
      const ok = await persist({ silenceSkipWeekends: on }, on ? 'Weekends skipped in silence' : 'Weekends count in silence');
      if (!ok) silenceWeekends.checked = !on;
    };
  }

  const saveIntervals = async () => {
    const patch = {};
    if (stageAValue && stageAUnit) {
      patch.stageAIntervalValue = stageAValue.value;
      patch.stageAIntervalUnit = stageAUnit.value;
    }
    if (silenceDays) patch.silenceBusinessDays = silenceDays.value;
    if (!Object.keys(patch).length) return;
    const ok = await persist(patch, 'Outreach timing saved');
    if (ok && settings) {
      if (patch.stageAIntervalValue != null) {
        settings.stageA.intervalValue = Number(patch.stageAIntervalValue) || settings.stageA.intervalValue;
        settings.stageA.intervalUnit = patch.stageAIntervalUnit;
      }
      if (patch.silenceBusinessDays != null) {
        settings.silenceBusinessDays = Number(patch.silenceBusinessDays) || settings.silenceBusinessDays;
      }
    }
  };

  [stageAValue, stageAUnit, silenceDays].forEach((el) => {
    if (!el) return;
    el.addEventListener('change', () => { saveIntervals().catch(() => {}); });
  });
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
    const metrics = applyOutcomeAnalyticsLabels(data.metrics || []);
    const series = { ...data, metrics };
    analyticsState.series = series;
    if (data.from) analyticsState.from = data.from;
    if (data.to) analyticsState.to = data.to;
    if (!Object.keys(analyticsState.enabled).length) {
      analyticsState.enabled = defaultEnabledMetrics(analyticsState.tab, metrics);
    }
    if (metricsEl) {
      metricsEl.innerHTML = metrics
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
    if (noteEl) {
      noteEl.classList.remove('is-error');
      noteEl.innerHTML = data.note ? infoTip(data.note) : '';
    }
    drawAnalyticsChart(series);
  } catch (e) {
    if (noteEl) {
      noteEl.classList.add('is-error');
      noteEl.textContent = e.message;
    }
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

/** Single Master prompt — ice / reply / closing live as ## sections inside it (or built-in fallbacks). */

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
  const scopes = [view, document].filter(Boolean);
  const seen = new Set();
  for (const scope of scopes) {
    scope.querySelectorAll('.brain-search-multi.is-open, .halo-select.is-open, .brain-outcome-picker.is-open, .halo-chat-channel-picker.is-open').forEach((el) => {
      if (seen.has(el) || el === except) return;
      seen.add(el);
      el.classList.remove('is-open');
      const menu =
        el.querySelector('.brain-search-multi-menu') ||
        el.querySelector('.halo-select-menu') ||
        el.querySelector('.brain-outcome-picker-menu') ||
        el.querySelector('.halo-chat-channel-menu');
      const trigger =
        el.querySelector('.brain-search-multi-input') ||
        el.querySelector('.halo-select-trigger') ||
        el.querySelector('.brain-outcome-picker-trigger') ||
        el.querySelector('[data-channel-trigger]');
      const caret = el.querySelector('[data-channel-caret]');
      if (menu) menu.hidden = true;
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (caret) caret.setAttribute('aria-expanded', 'false');
    });
  }
}

/** Wrap remaining native <select> in glass halo-select (keeps native select for value/change). */
function enhanceNativeSelects(scope = document) {
  const root = scope || document;
  root.querySelectorAll('select').forEach((sel) => {
    if (!sel || sel.dataset.haloEnhanced === '1') return;
    if (sel.multiple || Number(sel.size || 1) > 1) return;
    if (sel.classList.contains('halo-chat-channel-select')) return;
    if (sel.closest('.halo-select')) return;
    if (sel.dataset.haloSkipEnhance === '1') return;

    sel.dataset.haloEnhanced = '1';
    const wrap = document.createElement('div');
    wrap.className = 'halo-select halo-select-enhanced';
    if (sel.classList.contains('crm-settings-select-narrow')) wrap.classList.add('is-narrow');
    sel.parentNode?.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    sel.classList.add('halo-select-native-hidden');

    const labelEl = document.createElement('span');
    labelEl.className = 'halo-select-label';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'halo-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML =
      '<svg class="halo-select-chevron" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path fill="currentColor" d="M6 8L1 3h10z"/></svg>';
    trigger.insertBefore(labelEl, trigger.firstChild);

    const menu = document.createElement('div');
    menu.className = 'halo-select-menu';
    menu.hidden = true;
    menu.setAttribute('role', 'listbox');

    const rebuildMenu = () => {
      const parts = [];
      const walk = (nodes) => {
        for (const node of nodes) {
          if (node.tagName === 'OPTGROUP') {
            parts.push(
              `<div class="halo-select-group">${escapeHtml(node.label || '')}</div>`
            );
            walk(node.children);
            continue;
          }
          if (node.tagName !== 'OPTION') continue;
          const value = String(node.value ?? '');
          const text = String(node.textContent || '').trim() || value || '—';
          if (node.disabled && !value) {
            parts.push(`<div class="halo-select-group">${escapeHtml(text)}</div>`);
            continue;
          }
          const on = sel.value === value;
          parts.push(
            `<button type="button" class="halo-select-option${on ? ' is-active' : ''}${node.disabled ? ' is-disabled' : ''}" role="option" data-value="${escapeAttr(value)}" aria-selected="${on ? 'true' : 'false'}" ${node.disabled ? 'disabled' : ''}>${escapeHtml(text)}</button>`
          );
        }
      };
      walk(sel.children);
      menu.innerHTML = parts.join('') || '<div class="halo-select-group">No options</div>';
      const cur = sel.selectedOptions?.[0];
      labelEl.textContent = String(cur?.textContent || sel.value || 'Select…').trim() || 'Select…';
      menu.querySelectorAll('.halo-select-option').forEach((opt) => {
        opt.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (opt.disabled) return;
          const value = opt.dataset.value || '';
          sel.value = value;
          labelEl.textContent = opt.textContent.trim() || value;
          menu.querySelectorAll('.halo-select-option').forEach((o) => {
            const active = o === opt;
            o.classList.toggle('is-active', active);
            o.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          closeAllSearchMenus();
          sel.dispatchEvent(new Event('input', { bubbles: true }));
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        };
      });
    };

    rebuildMenu();
    wrap.insertBefore(trigger, sel);
    wrap.appendChild(menu);

    trigger.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (sel.disabled) return;
      const open = !wrap.classList.contains('is-open');
      closeAllSearchMenus(open ? wrap : null);
      wrap.classList.toggle('is-open', open);
      menu.hidden = !open;
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) rebuildMenu();
    };

    sel.addEventListener('change', () => {
      const cur = sel.selectedOptions?.[0];
      labelEl.textContent = String(cur?.textContent || sel.value || 'Select…').trim() || 'Select…';
      menu.querySelectorAll('.halo-select-option').forEach((opt) => {
        const on = opt.dataset.value === sel.value;
        opt.classList.toggle('is-active', on);
        opt.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    });

    // If options are rewritten in-place, refresh labels next open.
    const mo = new MutationObserver(() => {
      if (!wrap.classList.contains('is-open')) {
        const cur = sel.selectedOptions?.[0];
        labelEl.textContent = String(cur?.textContent || sel.value || 'Select…').trim() || 'Select…';
      }
    });
    mo.observe(sel, { childList: true, subtree: true, characterData: true });
  });
}

function initHaloSelects(scope = view) {
  const root = scope || view;
  root.querySelectorAll('.halo-select').forEach((el) => {
    // Enhanced wrappers bind themselves in enhanceNativeSelects.
    if (el.classList.contains('halo-select-enhanced')) return;
    const trigger = el.querySelector('.halo-select-trigger');
    const menu = el.querySelector('.halo-select-menu');
    const hidden = el.querySelector('input[type="hidden"]');
    const labelEl = el.querySelector('.halo-select-label');
    if (!trigger || !menu || !hidden) return;

    const setValue = (value, label) => {
      hidden.value = value;
      if (labelEl) labelEl.textContent = label;
      menu.querySelectorAll('.halo-select-option').forEach((opt) => {
        const on = opt.dataset.value === value;
        opt.classList.toggle('is-active', on);
        opt.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      hidden.dispatchEvent(new Event('change', { bubbles: true }));
    };

    trigger.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const open = !el.classList.contains('is-open');
      closeAllSearchMenus(open ? el : null);
      el.classList.toggle('is-open', open);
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

function polishUiSelects(scope = document) {
  enhanceNativeSelects(scope);
  initHaloSelects(scope);
  bindChatChannelPickers(scope);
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
      if (
        e.target.closest(
          '.brain-search-multi, .halo-select, .brain-outcome-picker, .halo-chat-channel-picker'
        )
      ) {
        return;
      }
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
  polishUiSelects(view);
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
  const timezone =
    root.querySelector('#book-tz')?.value?.trim() ||
    document.getElementById('outcome-book-tz')?.value?.trim() ||
    ensureBrainBookingDraft().timezone ||
    'UTC';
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
  // Keep timezone from the Outcome tile (or draft) — modal is availability-only.
  const inlineTz = String(document.getElementById('outcome-book-tz')?.value || '').trim();
  if (inlineTz) draft.timezone = inlineTz;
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
          <h3 id="book-call-title">Book a meeting — availability</h3>
          <p class="muted book-call-sub">Paint half-hour blocks you’re free (${escapeHtml(draft.timezone || 'UTC')}). Empty day = free 24h · full day = busy. Click or drag.</p>
        </div>
        <button type="button" class="btn ghost btn-sm" data-book-close title="Close">×</button>
      </header>
      <div class="book-call-body">
        <input type="hidden" id="book-tz" value="${escapeAttr(draft.timezone || 'UTC')}" />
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
  modal.querySelector('#book-call-save')?.addEventListener('click', () => {
    brainBookingDraft = validateBookingClient(collectBookingFromModal(modal)).schedule;
    if (activateOnSave) {
      const hidden = document.getElementById('brain-outcome');
      if (hidden) hidden.value = 'meeting';
      syncBrainOutcomePickerUi('meeting');
    }
    closeBookCallModal();
    toast('Availability saved — click Save changes in the top bar to persist the weekly schedule');
    renderBrain();
  });
}


function highlightBrainJump(key) {
  const map = {
    prompt: 'brain-sec-instructions',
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
  clearTimeout(highlightBrainJump._t);
  highlightBrainJump._t = setTimeout(() => {
    el.classList.remove('brain-panel-highlight');
    if (step) step.classList.remove('is-jump');
  }, 1600);
}

function masterPromptInitialValue(raw) {
  return String(raw || '');
}

/** Single-span glow — per-letter inline-block shifts caret vs transparent textarea. */
function helpWriteCmdHtml(cmd) {
  return `<span class="help-write-cmd">${escapeHtml(cmd)}</span>`;
}

function syncMasterPromptHighlight(opts = {}) {
  const ta = document.getElementById('brain-user-prompt');
  const hl = document.getElementById('brain-user-prompt-hl');
  const ghost = document.getElementById('brain-user-prompt-ghost');
  if (!ta || !hl) return;
  const v = ta.value;
  const empty = !v.trim();
  const cmd = MASTER_HELP_CMD;
  const wrap = ta.closest('.master-prompt-wrap');
  const showCaret = opts.showCaret === true;
  const waiting = opts.waiting === true;
  wrap?.classList.toggle('is-empty', empty && !waiting && !opts.typing);
  ghost?.classList.toggle('hidden', !empty || waiting || opts.typing);
  if (waiting) {
    hl.innerHTML = `<span class="master-prompt-wait" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span>`;
    ta.classList.remove('is-help-write');
  } else if (empty) {
    hl.innerHTML = '';
    ta.classList.remove('is-help-write');
  } else if (v.startsWith(cmd)) {
    const rest = v.slice(cmd.length);
    hl.innerHTML = `${helpWriteCmdHtml(cmd)}${escapeHtml(rest)}${showCaret ? '<span class="master-prompt-type-caret" aria-hidden="true"></span>' : ''}`;
    ta.classList.add('is-help-write');
  } else {
    hl.innerHTML = `${escapeHtml(v)}${showCaret ? '<span class="master-prompt-type-caret" aria-hidden="true"></span>' : ''}`;
    ta.classList.remove('is-help-write');
  }
  hl.scrollTop = ta.scrollTop;
  if (showCaret) hl.scrollTop = hl.scrollHeight;
}

function acceptMasterHelpWriteGhost() {
  const ta = document.getElementById('brain-user-prompt');
  if (!ta || ta.value.trim()) return false;
  ta.value = `${MASTER_HELP_CMD} `;
  syncMasterPromptHighlight();
  const pos = ta.value.length;
  ta.setSelectionRange(pos, pos);
  return true;
}

function masterPromptWait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function typeMasterPromptResult(ta, text) {
  const full = String(text || '');
  const wrap = ta.closest('.master-prompt-wrap');
  wrap?.classList.add('is-typing');
  ta.value = '';
  ta.classList.add('is-typewriting');
  syncMasterPromptHighlight({ typing: true, showCaret: true });
  // Chunk a bit for long prompts so it finishes in ~2.5–4s
  const len = full.length;
  const step = len > 900 ? 4 : len > 400 ? 3 : len > 180 ? 2 : 1;
  for (let i = 0; i <= len; i += step) {
    const at = Math.min(len, i);
    ta.value = full.slice(0, at);
    syncMasterPromptHighlight({ typing: true, showCaret: true });
    ta.scrollTop = ta.scrollHeight;
    await masterPromptWait(step === 1 ? 16 + (at % 5) * 3 : 12 + (at % 7));
  }
  if (ta.value !== full) {
    ta.value = full;
    syncMasterPromptHighlight({ typing: true, showCaret: true });
  }
  await masterPromptWait(280);
  ta.classList.remove('is-typewriting');
  wrap?.classList.remove('is-typing');
  syncMasterPromptHighlight();
  const end = ta.value.length;
  ta.setSelectionRange(end, end);
}

async function runMasterHelpWrite() {
  const ta = document.getElementById('brain-user-prompt');
  if (!ta) return;
  const v = ta.value;
  if (!v.startsWith(MASTER_HELP_CMD)) {
    toast('Type /help me write then your brief, and press Enter', true);
    return;
  }
  const brief = v.slice(MASTER_HELP_CMD.length).trim();
  if (brief.length < 8) {
    toast('Add a short brief after /help me write, then press Enter', true);
    return;
  }
  const wrap = ta.closest('.master-prompt-wrap');
  const hl = document.getElementById('brain-user-prompt-hl');
  wrap?.classList.add('is-generating', 'is-sending');
  ta.disabled = true;
  ghostHideDuringGenerate();
  try {
    await masterPromptWait(320);
    wrap?.classList.remove('is-sending');
    ta.value = '';
    syncMasterPromptHighlight({ waiting: true });
    wrap?.classList.add('is-waiting');

    const data = await api('/api/brain/help-write', {
      method: 'POST',
      body: JSON.stringify({ brief }),
    });
    wrap?.classList.remove('is-waiting');
    if (hl) hl.innerHTML = '';
    await typeMasterPromptResult(ta, data.prompt || '');
    toast('Master prompt drafted — review and Save');
    refreshGoalHeadline({ masterPrompt: ta.value, immediate: true });
  } catch (e) {
    wrap?.classList.remove('is-sending', 'is-waiting', 'is-typing');
    ta.value = `${MASTER_HELP_CMD} ${brief}`;
    syncMasterPromptHighlight();
    toast(e.message || 'Could not generate prompt', true);
  } finally {
    ta.disabled = false;
    ta.classList.remove('is-typewriting');
    wrap?.classList.remove('is-generating', 'is-sending', 'is-waiting', 'is-typing');
    ta.focus();
  }
}

function ghostHideDuringGenerate() {
  document.getElementById('brain-user-prompt-ghost')?.classList.add('hidden');
}

function bindMasterPromptHelp() {
  const ta = document.getElementById('brain-user-prompt');
  if (!ta) return;
  syncMasterPromptHighlight();
  ta.addEventListener('input', () => syncMasterPromptHighlight());
  ta.addEventListener('scroll', () => {
    const hl = document.getElementById('brain-user-prompt-hl');
    if (hl) hl.scrollTop = ta.scrollTop;
  });
  ta.addEventListener('keydown', (e) => {
    if (ta.disabled) {
      e.preventDefault();
      return;
    }
    // Empty field: Tab accepts the ghost "/help me write" hint.
    if (e.key === 'Tab' && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey) {
      if (!ta.value.trim()) {
        e.preventDefault();
        acceptMasterHelpWriteGhost();
      }
      return;
    }
    if (e.key !== 'Enter' || e.shiftKey) return;
    // Help mode only: Enter drafts via Cohere. Shift+Enter = newline in the brief.
    if (!ta.value.startsWith(MASTER_HELP_CMD)) return;
    e.preventDefault();
    runMasterHelpWrite();
  });
}

function renderBrain() {
  const b = settings.brain || {};
  const st = b.analysisState || {};
  const notesEmpty = !String(b.strategyNotes || '').trim();
  const outcome = normalizeBrainOutcomeId(b.outcome);
  const ns = strategyNotesStatus(b, st, notesEmpty);
  const preview = notesPreviewLine(b.strategyNotes);
  const masterVal = masterPromptInitialValue(b.userPrompt);

  setPageHeader('Agent');
  titleEl.title = 'Agent';
  view.innerHTML = `
    <div class="brain-page">
      <section class="brain-hero brain-hero-portrait" title="Target Audience">
        ${clientPortraitSnapshotHtml(b.portrait)}
      </section>

      <div class="brain-grid">
        <section class="brain-panel brain-panel-prompts" id="brain-sec-instructions" title="Master prompt">
          <header class="brain-panel-head brain-panel-head-compact">
            <h3 class="brain-panel-title">${brainIco('prompt')} Master prompt ${brainInfoIcon('Ice · reply · closing. Empty: Tab → brief → Enter')}</h3>
          </header>
          <div class="master-prompt-wrap${String(masterVal || '').trim() ? '' : ' is-empty'}">
            <div id="brain-user-prompt-hl" class="master-prompt-highlight" aria-hidden="true"></div>
            <div id="brain-user-prompt-ghost" class="master-prompt-ghost${String(masterVal || '').trim() ? ' hidden' : ''}" aria-hidden="true"><span class="help-write-ghost-cmd">/help me write</span><span class="help-write-ghost-tab"> Tab</span></div>
            <textarea id="brain-user-prompt" class="textarea-brain textarea-brain-mode master-prompt-input" rows="16" spellcheck="true" title="Master prompt — Tab accepts /help me write, then brief + Enter" placeholder="">${escapeHtml(masterVal)}</textarea>
          </div>
        </section>

        <div class="brain-outcome-column" id="brain-sec-sales">
          <section class="brain-panel brain-panel-sales" title="Outcome">
            <header class="brain-panel-head brain-panel-head-compact">
              <h3 class="brain-panel-title">${brainIco('sales')} Outcome ${brainInfoIcon('Rules for Active ✅ / Lost❌')}</h3>
            </header>
            <div class="brain-outcome-tile">
              <div class="field brain-outcome-select-field">
                ${brainOutcomePickerHtml(outcome)}
              </div>
              <div id="brain-outcome-body" class="brain-outcome-body">${brainOutcomeBodyHtml(outcome, b)}</div>
            </div>
          </section>
        </div>

        <section class="brain-panel brain-panel-learn is-compact" id="brain-sec-learning" title="Learning">
          <div class="brain-learn-compact brain-learn-compact-flat">
            <div class="brain-learn-compact-main">
              <span class="brain-learn-compact-label">${brainIco('notes')} Learning</span>
              ${switchEl('brainAnalysis', !!b.analysisEnabled, 'Run analysis on interval')}
              <span class="brain-learn-every" title="Every" aria-hidden="true">${BRAIN_REPEAT_ICON}</span>
              <input type="number" id="brainIntervalValue" class="brain-learn-interval-input" min="1" step="1" value="${escapeAttr(String(Math.max(1, Number(b.analysisIntervalValue) || 7)))}" title="Every N days" aria-label="Analysis interval in days" />
              <span class="brain-learn-unit">days</span>
              <input type="hidden" id="brainIntervalUnit" value="days" />
            </div>
            <details class="brain-notes-details brain-notes-details-compact">
              <summary class="brain-notes-summary" title="${escapeAttr(ns.title)}">
                <span class="brain-notes-summary-left">
                  <span>Notes</span>
                  <span class="brain-live-badge brain-live-${ns.kind}" title="${escapeAttr(ns.title)}">
                    <span class="brain-live-dot" aria-hidden="true"></span>
                    ${escapeHtml(ns.label)}
                  </span>
                </span>
                <span class="brain-notes-preview muted">${escapeHtml(preview)}</span>
              </summary>
              <pre class="strategy-notes-pre strategy-notes-collapsible">${escapeHtml(b.strategyNotes || '(empty)')}</pre>
            </details>
            <span class="brain-last-run${st.lastRunAt ? '' : ' is-never'}" title="Last run">${BRAIN_CLOCK_ICON}${st.lastRunAt ? escapeHtml(String(st.lastRunAt).slice(0, 16).replace('T', ' ')) : 'Never'}</span>
          </div>
        </section>
      </div>
    </div>
  `;

  bindBrainOutcomeControls();

  view.querySelectorAll('#brain-open-sales-full, [data-portrait-empty]').forEach((el) => {
    el.addEventListener('click', () => {
      page = 'brain-sales';
      render();
    });
  });

  bindMasterPromptHelp();
  bindBrainLearningControls();
}

function bindBrainLearningControls() {
  const sw = document.getElementById('brainAnalysis');
  const interval = document.getElementById('brainIntervalValue');
  if (!sw && !interval) return;

  const persistLearn = async () => {
    const enabled = Boolean(document.getElementById('brainAnalysis')?.checked);
    const days = Math.max(1, Number(document.getElementById('brainIntervalValue')?.value) || 7);
    try {
      const data = await api('/api/settings', {
        method: 'POST',
        body: JSON.stringify({
          brainAnalysisEnabled: enabled,
          brainAnalysisIntervalValue: String(days),
          brainAnalysisIntervalUnit: 'days',
        }),
      });
      if (data?.settings) {
        settings = data.settings;
        if (settings.brain) {
          /* keep local brain slice fresh for re-render */
        }
      }
      toast(enabled ? `Learning on — every ${days}d` : 'Learning paused', false, 3200);
    } catch (e) {
      toast(e.message || 'Could not save Learning', true);
      // Revert visual to server state
      if (settings?.brain && sw) sw.checked = !!settings.brain.analysisEnabled;
    }
  };

  sw?.addEventListener('change', () => {
    void persistLearn();
  });
  interval?.addEventListener('change', () => {
    void persistLearn();
  });
}

function outcomeIconSvg(kind) {
  const common =
    'xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  if (kind === 'meeting') {
    return `<svg ${common}><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`;
  }
  if (kind === 'conversion') {
    return `<svg ${common}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
  }
  if (kind === 'qualification') {
    return `<svg ${common}><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`;
  }
  if (kind === 'insight') {
    return `<svg ${common}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
  }
  if (kind === 'introduction') {
    return `<svg ${common}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
  }
  return `<svg ${common}><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/></svg>`;
}

const BRAIN_SVG_ATTRS =
  'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const BRAIN_REPEAT_ICON = `<svg ${BRAIN_SVG_ATTRS} width="13" height="13"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>`;
const BRAIN_CLOCK_ICON = `<svg ${BRAIN_SVG_ATTRS} width="12" height="12"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`;
const PORTRAIT_FACET_ICONS = {
  Roles: `<svg ${BRAIN_SVG_ATTRS} width="12" height="12"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>`,
  Industries: `<svg ${BRAIN_SVG_ATTRS} width="12" height="12"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 10h1M14 10h1M9 14h1M14 14h1"/></svg>`,
  Size: `<svg ${BRAIN_SVG_ATTRS} width="12" height="12"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>`,
  Stage: `<svg ${BRAIN_SVG_ATTRS} width="12" height="12"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  Regions: `<svg ${BRAIN_SVG_ATTRS} width="12" height="12"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/></svg>`,
  Buyer: `<svg ${BRAIN_SVG_ATTRS} width="12" height="12"><path d="M12 2l3 6 6 .9-4.5 4.4 1 6.2L12 16.6 6.5 19.5l1-6.2L3 8.9 9 8z"/></svg>`,
};

/** Compact "Active when …" chip — full rule text lives in the tooltip. */
function outcomeRuleChipHtml(short, full, { polarity = 'active' } = {}) {
  const mark = polarity === 'lost' ? '✕' : '✓';
  return `<div class="brain-outcome-rule is-${polarity}" title="${escapeAttr(full || short)}">
    <span class="brain-outcome-rule-mark" aria-hidden="true">${mark}</span>
    <span class="brain-outcome-rule-text">${escapeHtml(short)}</span>
  </div>`;
}

function portraitSnapshotChip(label) {
  const t = String(label || '').trim();
  if (!t) return '';
  return `<span class="brain-portrait-snap-chip">${escapeHtml(t)}</span>`;
}

function portraitFacetHtml(label, values, { max = 3 } = {}) {
  const list = (Array.isArray(values) ? values : [values]).map((v) => String(v || '').trim()).filter(Boolean);
  if (!list.length) return '';
  const shown = list.slice(0, max).map(portraitSnapshotChip).join('');
  const more = list.length > max ? `<span class="brain-portrait-snap-chip is-more">+${list.length - max}</span>` : '';
  return `<div class="brain-portrait-facet">
    <span class="brain-portrait-facet-label">${PORTRAIT_FACET_ICONS[label] || ''}${escapeHtml(label)}</span>
    <div class="brain-portrait-facet-chips">${shown}${more}</div>
  </div>`;
}

function clientPortraitSnapshotHtml(rawPortrait) {
  const p = normalizePortraitFromSettings(rawPortrait);
  const facets = [
    portraitFacetHtml('Roles', p.roles, { max: 3 }),
    portraitFacetHtml('Industries', p.industries, { max: 2 }),
    portraitFacetHtml('Size', p.companySize ? [p.companySize] : []),
    portraitFacetHtml('Stage', p.stage ? [p.stage] : []),
    portraitFacetHtml('Regions', p.regions, { max: 2 }),
    portraitFacetHtml('Buyer', p.decisionMaker, { max: 1 }),
  ].filter(Boolean);
  const hasCore = facets.length > 0 || p.need || p.painPoints?.length;
  return `
    <div class="brain-portrait-snap is-visual">
      <div class="brain-portrait-snap-head">
        <div class="brain-portrait-mark" aria-hidden="true">${CLIENT_SILHOUETTE_ICON}</div>
        <div class="brain-portrait-snap-copy">
          <h3 class="brain-hero-title">Target Audience</h3>
          ${facets.length ? `<span class="brain-portrait-snap-count" title="Facets set">${facets.length}/6</span>` : ''}
        </div>
        <button type="button" class="btn outline-accent brain-portrait-open-btn" id="brain-open-sales-full" title="Edit Target Audience, People search, Smart Timing">
          <span>Edit</span>
        </button>
      </div>
      ${
        hasCore
          ? `<div class="brain-portrait-facets">${facets.join('')}</div>
            ${p.need ? `<blockquote class="brain-portrait-snap-need" title="${escapeAttr(p.need)}">${escapeHtml(p.need)}</blockquote>` : ''}`
          : `<button type="button" class="brain-portrait-snap-empty" data-portrait-empty title="Set roles, industries, and regions">
              <span class="brain-portrait-snap-empty-plus" aria-hidden="true">+</span>
              <span>Define audience</span>
            </button>`
      }
    </div>`;
}

function brainOutcomePickerTriggerInner(meta) {
  if (!meta) {
    return `<span class="brain-outcome-picker-placeholder">Choose an outcome…</span>`;
  }
  // Closed trigger stays compact — full tile copy lives in the dropdown options.
  return `<span class="brain-outcome-picker-ico">${outcomeIconSvg(meta.icon || meta.id)}</span>
    <span class="brain-outcome-picker-text">
      <strong>${escapeHtml(meta.label)}</strong>
    </span>`;
}

function brainOutcomePickerHtml(selectedId) {
  const cur = BRAIN_OUTCOMES.find((o) => o.id === selectedId) || null;
  return `<div class="brain-outcome-picker${cur ? ' has-value' : ''}" id="brain-outcome-picker">
    <input type="hidden" id="brain-outcome" value="${escapeAttr(selectedId || '')}" />
    <button type="button" class="brain-outcome-picker-trigger" aria-haspopup="listbox" aria-expanded="false" aria-label="Desired outcome">
      ${brainOutcomePickerTriggerInner(cur)}
      <svg class="brain-outcome-picker-chevron" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path fill="currentColor" d="M6 8L1 3h10z"/></svg>
    </button>
    <div class="brain-outcome-picker-menu" hidden role="listbox">
      ${BRAIN_OUTCOMES.map(
        (o) => `<button type="button" class="brain-outcome-picker-option${o.id === selectedId ? ' is-active' : ''}" role="option" data-value="${escapeAttr(o.id)}" aria-selected="${o.id === selectedId ? 'true' : 'false'}">
          <span class="brain-outcome-picker-ico">${outcomeIconSvg(o.icon || o.id)}</span>
          <span class="brain-outcome-picker-text">
            <strong>${escapeHtml(o.label)}</strong>
            <span class="muted">${escapeHtml(o.oneLiner)}</span>
          </span>
        </button>`
      ).join('')}
    </div>
  </div>`;
}

function syncBrainOutcomePickerUi(selectedId) {
  const root = document.getElementById('brain-outcome-picker');
  const hidden = document.getElementById('brain-outcome');
  if (!root || !hidden) return;
  const id = normalizeBrainOutcomeId(selectedId);
  hidden.value = id;
  const meta = BRAIN_OUTCOMES.find((o) => o.id === id) || null;
  const trigger = root.querySelector('.brain-outcome-picker-trigger');
  if (trigger) {
    const chevron = trigger.querySelector('.brain-outcome-picker-chevron');
    trigger.innerHTML = `${brainOutcomePickerTriggerInner(meta)}${chevron ? chevron.outerHTML : ''}`;
  }
  root.classList.toggle('has-value', Boolean(meta));
  root.querySelectorAll('.brain-outcome-picker-option').forEach((opt) => {
    const on = opt.dataset.value === id;
    opt.classList.toggle('is-active', on);
    opt.setAttribute('aria-selected', on ? 'true' : 'false');
  });
}

function listEditorHtml(field, items, placeholder) {
  const rows = (items?.length ? items : ['']).map(
    (v, i) => `
    <div class="brain-list-row" data-list-row="${escapeAttr(field)}">
      <input type="text" data-list-field="${escapeAttr(field)}" data-list-idx="${i}" value="${escapeAttr(v)}" placeholder="${escapeAttr(placeholder)}" />
      <button type="button" class="btn ghost btn-sm" data-list-remove="${escapeAttr(field)}" data-list-idx="${i}" title="Remove">×</button>
    </div>`
  );
  return `
    <div class="brain-list-editor" data-list-editor="${escapeAttr(field)}">
      ${rows.join('')}
      <button type="button" class="btn ghost btn-sm" data-list-add="${escapeAttr(field)}">+ Add point</button>
    </div>`;
}

function customBlockHtml(polarity, block, idx) {
  const type = block?.type || 'after_first_outbound';
  const join = block?.joinWithPrevious === 'or' ? 'or' : 'and';
  const typeOpts = CUSTOM_BLOCK_TYPE_OPTS.map(
    (t) => `<option value="${t.id}" ${type === t.id ? 'selected' : ''}>${escapeHtml(t.label)}</option>`
  ).join('');
  let extra = '';
  if (type === 'after_nth_inbound' || type === 'after_nth_outbound') {
    extra = `<label class="field brain-custom-extra"><span class="field-label">N</span><input type="number" min="1" max="20" data-custom-n value="${Number(block?.n) || 2}" /></label>`;
  } else if (type === 'message_contains') {
    extra = `<label class="field brain-custom-extra"><span class="field-label">Phrases (comma-separated)</span><input type="text" data-custom-phrases value="${escapeAttr((block?.phrases || []).join(', '))}" placeholder="not interested, unsubscribe" /></label>
      <label class="field brain-custom-extra"><span class="field-label">Scope</span>
        <select data-custom-scope><option value="inbound" ${block?.scope !== 'any' ? 'selected' : ''}>Inbound</option><option value="any" ${block?.scope === 'any' ? 'selected' : ''}>Any message</option></select>
      </label>`;
  } else if (type === 'no_reply_within') {
    extra = `<label class="field brain-custom-extra"><span class="field-label">Days</span><input type="number" min="1" max="90" data-custom-days value="${Number(block?.days) || 14}" /></label>`;
  } else if (type === 'llm_condition') {
    extra = `<label class="field brain-custom-extra"><span class="field-label">Criterion</span><textarea rows="2" data-custom-prompt placeholder="e.g. Lead confirmed they will introduce us to a named VC partner">${escapeHtml(block?.prompt || '')}</textarea></label>`;
  } else if (type === 'after_first_outbound') {
    extra = outcomeRuleChipHtml('Active on first send · no auto-reply', 'Lead becomes Active right after the first ice send — Stage B will not auto-reply.');
  }
  return `
    <div class="brain-custom-block" data-custom-polarity="${escapeAttr(polarity)}" data-custom-idx="${idx}">
      ${
        idx > 0
          ? `<div class="brain-custom-join"><select data-custom-join aria-label="Join with previous">
              <option value="and" ${join === 'and' ? 'selected' : ''}>AND</option>
              <option value="or" ${join === 'or' ? 'selected' : ''}>OR</option>
            </select></div>`
          : ''
      }
      <div class="brain-custom-block-main">
        <label class="field"><span class="field-label">If / after</span>
          <select data-custom-type>${typeOpts}</select>
        </label>
        ${extra}
        <button type="button" class="btn ghost btn-sm" data-custom-remove title="Remove block">Remove</button>
      </div>
    </div>`;
}

function customRulesHtml(polarity, list) {
  const blocks = list?.blocks?.length ? list.blocks : [];
  return `
    <div class="brain-custom-rules" data-custom-rules="${escapeAttr(polarity)}">
      <div class="brain-portrait-field-label">${polarity === 'active' ? 'Active ✅ when' : 'Lost❌ when'}</div>
      <div class="brain-custom-blocks">${blocks.map((b, i) => customBlockHtml(polarity, b, i)).join('') || '<p class="muted brain-custom-empty">No blocks yet</p>'}</div>
      <button type="button" class="btn ghost btn-sm" data-custom-add="${escapeAttr(polarity)}">+ Add block</button>
    </div>`;
}

function brainOutcomeBodyHtml(outcome, brain) {
  const id = normalizeBrainOutcomeId(outcome);
  if (!id) {
    return `<p class="brain-outcome-empty" title="Pick an outcome to configure when leads become Active or Lost">↑ Pick an outcome</p>`;
  }

  if (id === 'meeting') {
    const draft = ensureBrainBookingDraft();
    const complete = bookingCompleteFromDraft();
    const meetSaved = String(settings.googleCalendar?.meetUrl || '').trim();
    const { opts: tzOpts, selected: tzSelected } = resolveBookingTimezoneOption(draft.timezone);
    return `
      ${outcomeRuleChipHtml('Slot accepted', 'Active when the lead accepts a concrete slot. Soft “yes to a call” stays Conversation.')}
      <label class="field"><span class="field-label">Your timezone</span>
        <select id="outcome-book-tz" class="book-tz-select" aria-label="Timezone for availability">
          ${tzOpts
            .map(
              (tz) =>
                `<option value="${escapeAttr(tz.value)}" ${tz.value === tzSelected ? 'selected' : ''}>${escapeHtml(tz.label)}</option>`
            )
            .join('')}
        </select>
      </label>
      <label class="field" title="Google Meet room URL">
        <span class="field-label">Room link <span class="muted">(optional)</span></span>
        <input type="url" id="outcome-book-meet" placeholder="Paste your Google Meet room link" value="${escapeAttr(meetSaved)}" autocomplete="off" />
      </label>
      <div class="brain-meeting-actions">
        <button type="button" class="btn" data-book-settings>${BOOK_EDIT_ICON} Weekly availability</button>
        ${complete
          ? '<span class="brain-status-chip is-ok" title="Weekly availability set"><i aria-hidden="true"></i>Ready</span>'
          : '<span class="brain-status-chip is-warn" title="Set weekly availability before Save"><i aria-hidden="true"></i>Availability needed</span>'}
      </div>`;
  }
  if (id === 'conversion') {
    const c = brain?.conversion || {};
    return `
      <label class="field"><span class="field-label">What “yes” means</span>
        <input type="text" id="outcome-conversion-yes" value="${escapeAttr(c.yesMeans || '')}" placeholder="e.g. Confirm RSVP to the May 12 webinar" />
      </label>
      <label class="field"><span class="field-label">CTA / offer link <span class="muted">(optional)</span></span>
        <input type="url" id="outcome-conversion-url" value="${escapeAttr(c.ctaUrl || '')}" placeholder="https://…" />
      </label>
      <label class="field"><span class="field-label">Offer / CTA copy hints <span class="muted">(optional)</span></span>
        <textarea id="outcome-conversion-hints" rows="2" placeholder="Discount, event name, deadline…">${escapeHtml(c.offerHints || '')}</textarea>
      </label>`;
  }
  if (id === 'qualification') {
    const items = brain?.qualification?.checklist?.length ? brain.qualification.checklist : [''];
    return `
      ${outcomeRuleChipHtml('Every point answered', 'Active when every point is answered in the thread.')}
      <div class="brain-portrait-field-label">Checklist points</div>
      ${listEditorHtml('qualification', items, 'e.g. Budget range / decision maker?')}`;
  }
  if (id === 'insight') {
    const items = brain?.insight?.topics?.length ? brain.insight.topics : [''];
    return `
      ${outcomeRuleChipHtml('Substantive answer', 'HALO decides whether the lead’s answer is substantive enough.')}
      <div class="brain-portrait-field-label">Topics / points to learn</div>
      ${listEditorHtml('insight', items, 'e.g. Why did you churn?')}`;
  }
  if (id === 'introduction') {
    const intro = brain?.introduction || {};
    return `
      <label class="field"><span class="field-label">Who / what you want</span>
        <input type="text" id="outcome-intro-want" value="${escapeAttr(intro.want || '')}" placeholder="e.g. Angel/VC who invests in B2B SaaS" />
      </label>
      <label class="field"><span class="field-label">What counts as a real intro <span class="muted">(optional)</span></span>
        <input type="text" id="outcome-intro-hint" value="${escapeAttr(intro.realIntroHint || '')}" placeholder="Name + email, or clear commit to introduce" />
      </label>`;
  }
  if (id === 'custom') {
    const custom = brain?.custom || { active: { blocks: [] }, lost: { blocks: [] } };
    return `
      ${outcomeRuleChipHtml('AND / OR blocks', 'Build Active and Lost rules with AND/OR blocks. Structural triggers can mark Active without waiting for a reply.')}
      ${customRulesHtml('active', custom.active)}
      ${customRulesHtml('lost', custom.lost)}`;
  }
  return '';
}

/** Keep empty rows — editor Add/Remove need stable indices. */
function collectListField(field) {
  return [...document.querySelectorAll(`input[data-list-field="${CSS.escape(field)}"]`)].map((el) =>
    String(el.value || '').trim()
  );
}

function setupGuideIsOpen() {
  const root = document.getElementById('onboarding-root');
  return Boolean(root && !root.classList.contains('hidden') && root.getAttribute('aria-hidden') !== 'true');
}

function currentOutcomeId() {
  const brainEl = document.getElementById('brain-outcome');
  const guideOpen = setupGuideIsOpen();
  // On Agent page ignore leftover .ob-outcome-item.is-active from a closed guide.
  if (brainEl && !guideOpen) {
    return (
      normalizeBrainOutcomeId(brainEl.value) ||
      normalizeBrainOutcomeId(settings?.brain?.outcome) ||
      ''
    );
  }
  return (
    normalizeBrainOutcomeId(brainEl?.value) ||
    (guideOpen
      ? normalizeBrainOutcomeId(document.querySelector('.ob-outcome-item.is-active')?.dataset?.obOutcome)
      : '') ||
    normalizeBrainOutcomeId(settings?.brain?.outcome) ||
    ''
  );
}

function outcomeBodyHost() {
  const guide = document.getElementById('ob-outcome-body');
  const brain = document.getElementById('brain-outcome-body');
  // Closed guide keeps #ob-outcome-body in the DOM — never prefer it over the Agent tile.
  if (setupGuideIsOpen() && guide) return guide;
  return brain || guide || null;
}

function collectCustomRules(polarity) {
  const root = document.querySelector(`[data-custom-rules="${CSS.escape(polarity)}"]`);
  if (!root) return { blocks: [] };
  const blocks = [...root.querySelectorAll('.brain-custom-block')].map((el) => {
    const type = el.querySelector('[data-custom-type]')?.value || 'llm_condition';
    const joinWithPrevious = el.querySelector('[data-custom-join]')?.value === 'or' ? 'or' : 'and';
    const block = { type, joinWithPrevious };
    if (type === 'after_nth_inbound' || type === 'after_nth_outbound') {
      block.n = Number(el.querySelector('[data-custom-n]')?.value) || 2;
    }
    if (type === 'message_contains') {
      block.phrases = String(el.querySelector('[data-custom-phrases]')?.value || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      block.scope = el.querySelector('[data-custom-scope]')?.value === 'any' ? 'any' : 'inbound';
    }
    if (type === 'no_reply_within') {
      block.days = Number(el.querySelector('[data-custom-days]')?.value) || 14;
    }
    if (type === 'llm_condition') {
      block.prompt = String(el.querySelector('[data-custom-prompt]')?.value || '').trim();
    }
    return block;
  });
  return { blocks };
}

function snapshotOutcomeFormIntoBrain() {
  if (!settings.brain) settings.brain = {};
  const outcome = currentOutcomeId();
  if (outcome) settings.brain.outcome = outcome;
  if (outcome === 'meeting') {
    const draft = ensureBrainBookingDraft();
    const tz = String(document.getElementById('outcome-book-tz')?.value || '').trim();
    if (tz) draft.timezone = tz;
    const meetUrl = String(document.getElementById('outcome-book-meet')?.value || '').trim();
    if (!settings.googleCalendar) settings.googleCalendar = {};
    settings.googleCalendar.meetUrl = meetUrl;
    settings.googleCalendar.ready = Boolean(meetUrl);
  }
  if (outcome === 'conversion') {
    settings.brain.conversion = {
      yesMeans: document.getElementById('outcome-conversion-yes')?.value || '',
      ctaUrl: document.getElementById('outcome-conversion-url')?.value || '',
      offerHints: document.getElementById('outcome-conversion-hints')?.value || '',
    };
  }
  if (outcome === 'qualification') {
    settings.brain.qualification = { checklist: collectListField('qualification') };
  }
  if (outcome === 'insight') {
    settings.brain.insight = { topics: collectListField('insight') };
  }
  if (outcome === 'introduction') {
    settings.brain.introduction = {
      want: document.getElementById('outcome-intro-want')?.value || '',
      realIntroHint: document.getElementById('outcome-intro-hint')?.value || '',
    };
  }
  if (outcome === 'custom') {
    settings.brain.custom = {
      active: collectCustomRules('active'),
      lost: collectCustomRules('lost'),
    };
  }
}

function refreshOutcomeBody({ skipSnapshot = false } = {}) {
  // skipSnapshot when caller already mutated settings.brain from the live DOM —
  // a fresh snapshot would read the old inputs and wipe the mutation.
  if (!skipSnapshot) snapshotOutcomeFormIntoBrain();
  if (!settings.brain) settings.brain = {};
  const outcome = currentOutcomeId();
  const body = outcomeBodyHost();
  if (!body) return;
  body.innerHTML = brainOutcomeBodyHtml(outcome, settings.brain || {});
  wireOutcomeBodyControls();
  polishUiSelects(body);
}

function wireOutcomeBodyControls() {
  const host = outcomeBodyHost() || document;
  host.querySelector('[data-book-settings]')?.addEventListener('click', (e) => {
    e.preventDefault();
    openBookCallSettingsModal({ activateOnSave: true });
  });
  host.querySelector('#outcome-book-tz')?.addEventListener('change', () => {
    const tz = String(host.querySelector('#outcome-book-tz')?.value || '').trim();
    if (tz) ensureBrainBookingDraft().timezone = tz;
  });
  host.querySelector('#outcome-book-meet')?.addEventListener('change', () => {
    const meetUrl = String(host.querySelector('#outcome-book-meet')?.value || '').trim();
    if (!settings.googleCalendar) settings.googleCalendar = {};
    settings.googleCalendar.meetUrl = meetUrl;
    settings.googleCalendar.ready = Boolean(meetUrl);
  });

  host.querySelectorAll('[data-list-add]').forEach((btn) => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!settings.brain) settings.brain = {};
      snapshotOutcomeFormIntoBrain();
      const field = btn.getAttribute('data-list-add');
      if (field === 'qualification') {
        const list = collectListField('qualification');
        list.push('');
        settings.brain.qualification = { checklist: list };
      } else if (field === 'insight') {
        const list = collectListField('insight');
        list.push('');
        settings.brain.insight = { topics: list };
      }
      refreshOutcomeBody({ skipSnapshot: true });
    };
  });
  host.querySelectorAll('[data-list-remove]').forEach((btn) => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!settings.brain) settings.brain = {};
      snapshotOutcomeFormIntoBrain();
      const field = btn.getAttribute('data-list-remove');
      const idx = Number(btn.getAttribute('data-list-idx'));
      if (field === 'qualification') {
        const list = collectListField('qualification');
        list.splice(idx, 1);
        settings.brain.qualification = { checklist: list.length ? list : [''] };
      } else if (field === 'insight') {
        const list = collectListField('insight');
        list.splice(idx, 1);
        settings.brain.insight = { topics: list.length ? list : [''] };
      }
      refreshOutcomeBody({ skipSnapshot: true });
    };
  });

  host.querySelectorAll('[data-custom-add]').forEach((btn) => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      snapshotOutcomeFormIntoBrain();
      const polarity = btn.getAttribute('data-custom-add');
      if (!settings.brain.custom) settings.brain.custom = { active: { blocks: [] }, lost: { blocks: [] } };
      if (!settings.brain.custom[polarity]) settings.brain.custom[polarity] = { blocks: [] };
      settings.brain.custom[polarity].blocks.push({
        type: polarity === 'lost' ? 'message_contains' : 'after_first_inbound',
        joinWithPrevious: 'and',
        phrases: polarity === 'lost' ? ['not interested'] : undefined,
      });
      refreshOutcomeBody({ skipSnapshot: true });
    };
  });
  host.querySelectorAll('[data-custom-remove]').forEach((btn) => {
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const block = btn.closest('.brain-custom-block');
      const polarity = block?.getAttribute('data-custom-polarity');
      const idx = Number(block?.getAttribute('data-custom-idx'));
      snapshotOutcomeFormIntoBrain();
      if (settings.brain.custom?.[polarity]?.blocks) {
        settings.brain.custom[polarity].blocks.splice(idx, 1);
      }
      refreshOutcomeBody({ skipSnapshot: true });
    };
  });
  host.querySelectorAll('[data-custom-type]').forEach((sel) => {
    sel.onchange = () => {
      snapshotOutcomeFormIntoBrain();
      refreshOutcomeBody({ skipSnapshot: true });
    };
  });
}

function bindBrainOutcomePicker() {
  const root = document.getElementById('brain-outcome-picker');
  if (!root) return;
  const trigger = root.querySelector('.brain-outcome-picker-trigger');
  const menu = root.querySelector('.brain-outcome-picker-menu');
  if (!trigger || !menu) return;

  const close = () => {
    root.classList.remove('is-open');
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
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

  menu.querySelectorAll('.brain-outcome-picker-option').forEach((opt) => {
    opt.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = normalizeBrainOutcomeId(opt.dataset.value);
      syncBrainOutcomePickerUi(id);
      close();
      if (id === 'meeting' && !bookingCompleteFromDraft()) {
        openBookCallSettingsModal({ activateOnSave: true });
      }
      refreshOutcomeBody();
      refreshGoalHeadline({ outcome: id });
    };
  });
}

function bindBrainOutcomeControls() {
  bindBrainOutcomePicker();
  wireOutcomeBodyControls();
}

function renderBrainSales() {
  const b = settings.brain || {};
  const portrait = normalizePortraitFromSettings(b.portrait);
  const liSearch = normalizeLinkedInSearchFromSettings(b.linkedInSearch);
  const st = b.smartTiming || {
    enabled: false,
    windowStart: 9,
    windowEnd: 17,
  };

  setPageHeader('Target Audience', 'Who you target · LinkedIn search · when to send');
  titleEl.title = 'Target Audience';
  view.innerHTML = `
    <div class="brain-sales-page">
      <div class="brain-sales-page-bar">
        <button type="button" class="btn ghost btn-sm" id="brain-sales-back" title="Back to Agent">← Agent</button>
        <p class="muted brain-sales-page-hint">Audience filters, People search, and Smart Timing. Outcome lives on the Agent page.</p>
      </div>
      <div class="brain-sales-stack">
        <section class="brain-panel brain-sales-section">
          <header class="brain-panel-head brain-panel-head-compact">
            <p class="brain-sales-kicker">1 · When to send</p>
            <h3 class="brain-panel-title">Smart Timing</h3>
          </header>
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
        </section>

        <section class="brain-panel brain-sales-section">
          <header class="brain-panel-head brain-panel-head-compact">
            <p class="brain-sales-kicker">2 · Who</p>
            <h3 class="brain-panel-title">Target Audience</h3>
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
              ${portraitField('Industry', 'Keywords matched in People search.', `<input type="text" id="brain-li-industry" class="input-compact" value="${escapeAttr(liSearch.industryKeywords)}" placeholder="e.g. Software, Marketing" />`)}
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
  bindSwitchAutosave();
  initPortraitForm();
}

function messagesThreadMeta(lead) {
  const msgs = parseConversationNotes(lead?.notes);
  const last = msgs.length ? msgs[msgs.length - 1] : null;
  return { msgs, last };
}

function messagesInitial(name) {
  const s = String(name || '?').trim();
  if (!s) return '?';
  const parts = s.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return s.slice(0, 2).toUpperCase();
}

function sortMessagesLeads(leads) {
  return [...(leads || [])].sort((a, b) => {
    const la = messagesThreadMeta(a).last?.at || '';
    const lb = messagesThreadMeta(b).last?.at || '';
    return String(lb).localeCompare(String(la));
  });
}

async function fetchMessagesLeads() {
  messagesLoading = true;
  try {
    const params = new URLSearchParams({ limit: '200' });
    if (messagesQuery) params.set('q', messagesQuery);
    const data = await api(`/api/crm/messages?${params}`);
    messagesLeads = sortMessagesLeads(data.leads || []).filter(
      (l) => parseConversationNotes(l.notes).length > 0
    );
    if (messagesSelectedId) {
      messagesLead = messagesLeads.find((l) => l.id === messagesSelectedId) || null;
      if (!messagesLead) messagesSelectedId = '';
    }
  } catch (e) {
    messagesLeads = [];
    toast(e.message || 'Failed to load messages', true);
  } finally {
    messagesLoading = false;
  }
}

function paintMessagesPage() {
  const list = messagesLeads;
  const rows = list.length
    ? list
        .map((lead) => {
          const { last } = messagesThreadMeta(lead);
          const name = String(lead.name || 'Lead').trim() || 'Lead';
          const active = lead.id === messagesSelectedId ? ' is-active' : '';
          const preview = last
            ? `${last.side === 'out' ? 'You: ' : ''}${last.text}`
            : 'No messages';
          const when = last?.at ? messagesListTimeLabel(last.at) : '';
          return `<button type="button" class="messages-row${active}" data-lead-id="${escapeAttr(lead.id)}">
            <span class="messages-row-avatar" aria-hidden="true">${escapeHtml(messagesInitial(name))}</span>
            <span class="messages-row-main">
              <span class="messages-row-top">
                <span class="messages-row-name">${escapeHtml(name)}</span>
                <span class="messages-row-time">${escapeHtml(when)}</span>
              </span>
              <span class="messages-row-preview">${escapeHtml(preview.slice(0, 96))}</span>
            </span>
          </button>`;
        })
        .join('')
    : `<div class="messages-list-empty">${
        messagesLoading
          ? 'Loading…'
          : messagesQuery
            ? 'No matching conversations'
            : 'No conversations yet'
      }</div>`;

  const thread = messagesLead
    ? conversationChatHtml(messagesLead, { messagesMode: true })
    : `<div class="messages-thread-empty">
        <div class="messages-thread-empty-copy">
          <p>Select a chat</p>
          <span class="muted">Pick a lead on the left to open the thread</span>
        </div>
      </div>`;

  view.innerHTML = `<div class="messages-page">
    <aside class="messages-list-pane">
      <div class="messages-list-search">
        <form class="messages-search-form" autocomplete="off" onsubmit="return false;">
          <input type="text" class="messages-autofill-trap" name="username" tabindex="-1" aria-hidden="true" autocomplete="username" value="" />
          <input type="text" id="messages-search" name="halo-messages-filter-q" role="searchbox" placeholder="Search" value="${escapeAttr(messagesQuery)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" readonly aria-label="Search conversations" />
        </form>
      </div>
      <div class="messages-list-scroll" id="messages-list-scroll">${rows}</div>
    </aside>
    <section class="messages-thread-pane" id="messages-thread-pane">${thread}</section>
  </div>
  <div id="crm-drawer-slot"></div>`;

  const search = document.getElementById('messages-search');
  if (search) {
    const unlock = () => search.removeAttribute('readonly');
    search.addEventListener('focus', unlock);
    search.addEventListener('mousedown', unlock);
  }
  let searchTimer = null;
  search?.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(async () => {
      messagesQuery = String(search.value || '').trim();
      await fetchMessagesLeads();
      paintMessagesPage();
    }, 280);
  });

  document.querySelectorAll('.messages-row[data-lead-id]').forEach((btn) => {
    btn.onclick = () => {
      messagesSelectedId = btn.dataset.leadId || '';
      messagesLead = messagesLeads.find((l) => l.id === messagesSelectedId) || null;
      paintMessagesPage();
    };
  });

  if (messagesLead) {
    bindMessagesChatHeader();
    bindConversationCompose();
    const th = document.querySelector('#messages-thread-pane .halo-chat-thread');
    if (th) th.scrollTop = th.scrollHeight;
  }
  polishUiSelects(view);
}

async function renderMessages() {
  const s = settings;
  setPageHeader('Messages', 'Lead conversations');
  titleEl.title = 'Messages';
  document.body.classList.add('is-messages-page');
  if (!crmInAppEnabled(s)) {
    view.innerHTML = `<div class="card"><p class="muted">Connect Supabase Network to see conversations.</p>
      <button type="button" class="btn" id="messages-goto-crm">Open Network</button></div>`;
    document.getElementById('messages-goto-crm')?.addEventListener('click', () => {
      page = 'crm';
      render();
    });
    return;
  }
  // Warm the empty-state doodle before paint (weak networks).
  try {
    const warm = new Image();
    warm.decoding = 'async';
    warm.src = '/messages-empty-doodle.jpg?v=20261130vi42';
  } catch (_) { /* ignore */ }
  view.innerHTML = `<div class="messages-page"><aside class="messages-list-pane"><div class="messages-list-empty">Loading…</div></aside><section class="messages-thread-pane"><div class="messages-thread-empty"><p>Loading…</p></div></section></div>`;
  await fetchMessagesLeads();
  // Keep right pane empty until the user picks a chat.
  if (messagesSelectedId) {
    messagesLead = messagesLeads.find((l) => l.id === messagesSelectedId) || null;
    if (!messagesLead) messagesSelectedId = '';
  }
  paintMessagesPage();
}

function renderCrm() {
  const s = settings;
  const inApp = crmInAppEnabled(s);

  if (!s.notionConfigured) {
    setPageHeader('Network', 'Connect Supabase to track leads');
    titleEl.title = 'Network setup';
    view.innerHTML = `
      <div class="card card-hero" title="Connect Supabase Network">
        <h3>Connect Supabase Network</h3>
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
    setPageHeader('Network', 'Kanban pipeline · drag cards to change status');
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
          <div class="crm-add-lead-wrap" id="crm-add-lead-wrap">
            <button type="button" class="btn primary btn-sm" id="crm-add-lead" title="Add lead" aria-expanded="false" aria-haspopup="true">Add Lead</button>
            <div class="crm-add-lead-menu hidden" id="crm-add-lead-menu" role="menu">
              <button type="button" class="crm-add-lead-item" id="crm-add-lead-one" role="menuitem">
                <span>One lead</span>
              </button>
              <button type="button" class="crm-add-lead-item" id="crm-add-lead-import" role="menuitem">
                <span>Import file</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div id="crm-leads-root"><div class="crm-loading">Loading leads…</div></div>
      <div id="crm-drawer-slot"></div>
      <div id="crm-import-modal" class="crm-import-modal hidden" aria-hidden="true">
        <div class="crm-import-backdrop" data-crm-import-close></div>
        <div class="crm-import-panel" role="dialog" aria-modal="true" aria-labelledby="crm-import-title">
          <header class="crm-import-head">
            <h3 id="crm-import-title">Import leads</h3>
            <button type="button" class="ob-close" data-crm-import-close aria-label="Close">×</button>
          </header>
          <p class="muted crm-import-lede">CSV, JSON, or Excel (.xlsx / .xls). Columns like Instagram, LinkedIn, Email, Phone are detected automatically. Up to 500 rows → <strong>Lead😴</strong>.</p>
          <label class="crm-import-drop" id="crm-import-drop">
            <input type="file" id="crm-import-file" accept=".csv,.json,.xlsx,.xls,text/csv,application/json,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden />
            <span class="crm-import-drop-title">Drop a file or click to browse</span>
            <span class="muted crm-import-drop-sub">.csv · .json · .xlsx · .xls</span>
          </label>
          <p class="crm-import-file-name muted hidden" id="crm-import-file-name"></p>
          <pre class="crm-import-preview muted hidden" id="crm-import-preview"></pre>
          <div class="crm-import-actions">
            <button type="button" class="btn ghost" data-crm-import-close>Cancel</button>
            <button type="button" class="btn primary" id="crm-import-run" disabled>Import to Lead😴</button>
          </div>
        </div>
      </div>`;
    bindCrmToolbar();
    document.getElementById('crm-clear-filter')?.addEventListener('click', () => {
      crmStatusFilter = '';
      crmPage = 1;
      renderCrm();
    });
    fetchCrmLeads();
    return;
  }

  setPageHeader('Network', 'Connect Supabase to manage leads');
  titleEl.title = 'Network';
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
  if (id === 'gmail') {
    if (s.gmail?.connected) {
      return s.channels?.email
        ? '<span class="badge">enabled</span>'
        : '<span class="badge">gmail</span>';
    }
    return '<span class="badge off">connect</span>';
  }
  if (id === 'outlook') {
    if (s.outlook?.connected) {
      return s.channels?.email
        ? '<span class="badge">enabled</span>'
        : '<span class="badge">outlook</span>';
    }
    return '<span class="badge off">connect</span>';
  }
  if (id === 'email') {
    if (s.gmail?.connected || s.outlook?.connected) {
      return s.channels?.email
        ? '<span class="badge">enabled</span>'
        : '<span class="badge">email</span>';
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
  if (id === 'gmail') {
    const ok = Boolean(s.gmail?.connected);
    return { ok, label: ok ? 'Connected' : 'Not connected' };
  }
  if (id === 'outlook') {
    const ok = Boolean(s.outlook?.connected);
    return { ok, label: ok ? 'Connected' : 'Not connected' };
  }
  if (id === 'email') {
    const ok = Boolean(s.gmail?.connected || s.outlook?.connected);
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
  const blocks = CHANNEL_PAGE_GROUPS.map((g, idx) => {
    const list = CHANNEL_DEFS.filter((c) => c.group === g.id);
    if (!list.length) return '';
    const sep = idx > 0 ? '<div class="channels-split" role="separator" aria-hidden="true"></div>' : '';
    return `${sep}
    <section class="channels-block" aria-labelledby="channels-${escapeAttr(g.id)}-title">
      <h2 id="channels-${escapeAttr(g.id)}-title" class="channels-split-title">${escapeHtml(g.label)}</h2>
      <div class="channels-grid">${list.map(tile).join('')}</div>
    </section>`;
  }).join('');
  view.innerHTML = `<div class="channels-page channels-page-minimal">${blocks}</div>`;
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
  setPageHeader('LinkedIn', 'Session · prospecting');
  titleEl.title = 'LinkedIn channel';
  touchRecentChannel('linkedin');

  const signInForm = ok
    ? ''
    : `<form id="li-session-form" class="li-session-form ch-auth" autocomplete="on">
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
                <label class="field" for="li-email-code">Verification code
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
                <a id="li-repair-link" href="#" target="_blank" rel="noopener">Open repair page</a>
              </p>
            </div>
          </div>
        </form>`;

  const sessionCard = `<div class="card ch-card ch-session-card${ok ? ' li-session-active' : ' li-session-inactive'}">
      <div class="ch-card-head">
        <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.linkedin}</span>
        <div class="ch-card-head-text">
          <h3>Session ${sessionStatusDot(ok)}</h3>
          ${chSessionMeta(
            ok
              ? [`${s.cookies.count} cookies`, sess.updatedAt ? `verified ${sess.updatedAt}` : '']
              : [sess.reason ? `Reason: ${sess.reason}` : 'Sign in to continue']
          )}
        </div>
        ${chHeadActions({
          switchId: 'ch-linkedin',
          enabled: s.channels.linkedin,
          title: 'Enable LinkedIn channel',
          channelKey: 'linkedin',
        })}
      </div>
      ${signInForm}
    </div>`;

  const expireOn = s.linkedin.connectAcceptExpire !== false;
  const portraitOn = !!s.linkedin.portraitProspecting;
  const outboundCard = `<div class="card ch-card ch-settings-card" title="Stage A prospecting">
      <div class="ch-card-head">
        <div class="ch-card-head-text">
          <h3>Prospecting</h3>
        </div>
      </div>
      <div class="ch-settings-body">
        <div class="ch-row">
          <span class="ch-row-label">Portrait invites</span>
          ${switchEl('portraitProspecting', portraitOn, 'Send connection invites from Brain portrait search')}
        </div>
        ${chQuotaField({
          id: 'connectInvitesPerRun',
          value: s.linkedin.connectMaxPerRun ?? 15,
          min: 0,
          max: leadSearchCapsForInterval().linkedin,
          disabled: !portraitOn,
          label: LEADS_PER_CYCLE_LABEL,
          title: '0 = process CRM only, no new invites',
        })}
        <div class="field-warn ch-quota-warn" id="connectInvitesWarn" role="status"></div>
        ${chExpireBlock({
          switchId: 'connectAcceptExpire',
          enabled: expireOn,
          daysId: 'connectAcceptWaitDays',
          daysValue: Number(s.linkedin.connectAcceptWaitDays ?? 21) || 21,
          daysDisabled: !(portraitOn && expireOn),
        })}
      </div>
    </div>`;

  const dangerZone = chDangerZoneHtml({
    channelId: 'linkedin',
    disconnectId: 'btn-ch-disconnect-linkedin',
    label: 'LinkedIn',
    show: channelHasLinkedSession('linkedin', s),
  });

  view.innerHTML = `
    <div class="ch-page">
      ${sessionCard}
      ${channelTrustStripHtml('linkedin')}
      <div class="ch-grid">
        ${extensionPromoCard({ platform: 'linkedin' })}
        ${outboundCard}
      </div>
      ${dangerZone}
    </div>
  `;
  bindSwitchAutosave();
  bindConnectInvitesWarn();
  bindConnectInvitesAutosave();
  bindConnectAcceptExpireControls();
  bindPortraitProspectingToggle();
  bindLinkedInSessionForm();
  bindExtensionPromo('linkedin');
  bindChannelTrustStrip();
  bindChannelDisconnect('btn-ch-disconnect-linkedin', 'linkedin', () => renderLinkedIn());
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
  setPageHeader('Instagram', 'Session · outbound');
  titleEl.title = 'Instagram channel';
  touchRecentChannel('instagram');

  const sessionCard = `<div class="card ch-card ch-session-card${ok ? ' li-session-active' : ''}">
      <div class="ch-card-head">
        <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.instagram}</span>
        <div class="ch-card-head-text">
          <h3>Session ${sessionStatusDot(ok)}</h3>
          ${chSessionMeta(
            ok
              ? [`${ig.cookies?.count || 0} cookies`, ig.session?.updatedAt ? `verified ${ig.session.updatedAt}` : '']
              : ['Sync with HALO Session Sync']
          )}
        </div>
        ${chHeadActions({
          switchId: 'ch-instagram',
          enabled: !!s.channels?.instagram,
          title: 'Enable Instagram channel',
          channelKey: 'instagram',
        })}
      </div>
    </div>`;

  const expireOn = ig.acceptExpire !== false;
  const outboundCard = `<div class="card ch-card ch-settings-card" title="Outbound">
      <div class="ch-card-head">
        <div class="ch-card-head-text"><h3>Outbound</h3></div>
      </div>
      <div class="ch-settings-body">
        ${chQuotaField({
          id: 'igLeadsPerRun',
          value: Number(ig.leadsPerRun ?? 3) || 3,
          min: 0,
          max: leadSearchCapsForInterval().instagram,
          label: NEW_LEADS_PER_STAGE_A_LABEL,
        })}
        ${chExpireBlock({
          switchId: 'igAcceptExpire',
          enabled: expireOn,
          daysId: 'igAcceptWaitDays',
          daysValue: Number(ig.acceptWaitDays ?? 21) || 21,
          daysDisabled: !expireOn,
        })}
      </div>
    </div>`;

  const dangerZone = chDangerZoneHtml({
    channelId: 'instagram',
    disconnectId: 'btn-ch-disconnect-instagram',
    label: 'Instagram',
    show: channelHasLinkedSession('instagram', s),
  });

  view.innerHTML = `<div class="ch-page">
    ${sessionCard}
    ${channelTrustStripHtml('instagram')}
    <div class="ch-grid">
      ${extensionPromoCard({ platform: 'instagram' })}
      ${outboundCard}
    </div>
    ${dangerZone}
  </div>`;
  bindSwitchAutosave();
  bindIgAcceptExpireControls();
  bindIgLeadsAutosave();
  bindExtensionPromo('instagram');
  bindChannelTrustStrip();
  bindChannelDisconnect('btn-ch-disconnect-instagram', 'instagram', () => renderInstagram());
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
  setPageHeader('X', 'Session · outbound');
  titleEl.title = 'X channel';

  const signInForm = ok
    ? ''
    : `<form id="x-session-form" class="li-session-form ch-auth" autocomplete="on">
          <label class="field" for="x-username">Email or username
            <input id="x-username" name="username" type="text" autocomplete="username" autocorrect="off" autocapitalize="off" spellcheck="false" required />
          </label>
          <div class="row section-actions">
            <button type="submit" class="btn primary" id="x-signin-btn"><span class="btn-spinner" aria-hidden="true"></span><span class="btn-label">Sign in</span></button>
          </div>
          <p class="muted" id="x-session-status" role="status"></p>
        </form>`;

  const sessionCard = `<div class="card ch-card ch-session-card ${ok ? 'li-session-active' : 'li-session-inactive'}">
      <div class="ch-card-head">
        <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.x}</span>
        <div class="ch-card-head-text">
          <h3>Session ${sessionStatusDot(ok)}</h3>
          ${chSessionMeta(
            ok
              ? [`${cookies.count || 0} cookies`, sess.updatedAt ? `verified ${sess.updatedAt}` : '']
              : [sess.reason ? `Reason: ${sess.reason}` : 'Sign in to continue']
          )}
        </div>
        ${chHeadActions({
          switchId: 'ch-x',
          enabled: s.channels.x,
          title: 'Enable X channel',
          channelKey: 'x',
        })}
      </div>
      ${signInForm}
    </div>`;

  const outboundCard = `<div class="card ch-card ch-settings-card" title="Outbound">
      <div class="ch-card-head">
        <div class="ch-card-head-text"><h3>Outbound</h3></div>
      </div>
      <div class="ch-settings-body">
        ${chQuotaField({
          id: 'xLeadsPerRun',
          value: Number.isFinite(Number(s.x?.leadsPerRun)) ? Number(s.x.leadsPerRun) : 5,
          min: 0,
          max: leadSearchCapsForInterval().x,
          label: NEW_LEADS_PER_STAGE_A_LABEL,
          title: '0 turns search off',
        })}
      </div>
    </div>`;

  const needsPin = s.x?.needsPasscode === true;
  const pinSet = s.x?.passcodeSet === true;
  const showPasscodeCard = needsPin || !pinSet;
  const pinInvalid = needsPin && s.x?.passcodeReason === 'pin_invalid';
  const passcodeCard = showPasscodeCard
    ? `<div class="card ch-card${needsPin ? ' x-passcode-needed' : ''}" id="x-passcode-card">
      <div class="ch-card-head">
        <div class="ch-card-head-text">
          <h3>Chat passcode ${needsPin ? `<span class="badge bad">${pinInvalid ? 'Incorrect' : 'Required'}</span>` : ''}</h3>
          ${needsPin || !pinSet ? chSessionMeta([pinInvalid ? 'Saved PIN failed — enter the correct 4 digits' : 'Required for encrypted X Chat']) : ''}
        </div>
      </div>
      <div class="ch-settings-body ch-passcode-body">
        <label class="field" for="x-chat-passcode">
          <span class="field-label">Passcode</span>
          <input id="x-chat-passcode" type="password" inputmode="numeric" maxlength="4" autocomplete="one-time-code" placeholder="${pinSet ? '••••' : '4 digits'}" />
        </label>
        <div class="row section-actions">
          <button type="button" class="btn primary" id="x-passcode-save">Save</button>
        </div>
        <p class="muted" id="x-passcode-status" role="status"></p>
      </div>
    </div>`
    : '';

  const dangerZone = chDangerZoneHtml({
    channelId: 'x',
    disconnectId: 'btn-ch-disconnect-x',
    label: 'X',
    show: channelHasLinkedSession('x', s),
  });

  view.innerHTML = `
    <div class="ch-page">
      ${sessionCard}
      ${channelTrustStripHtml('x')}
      <div class="ch-grid">
        ${extensionPromoCard({ platform: 'x' })}
        ${outboundCard}
      </div>
      ${passcodeCard}
      ${dangerZone}
    </div>
  `;
  bindSwitchAutosave();
  bindXLeadsAutosave();
  bindXSessionForm();
  if (showPasscodeCard) bindXPasscodeForm();
  bindExtensionPromo('x');
  bindChannelTrustStrip();
  bindChannelDisconnect('btn-ch-disconnect-x', 'x', () => renderX());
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
      'position:relative;z-index:1;width:min(440px,100%);max-height:min(90vh,720px);overflow:auto;border-radius:14px;border:1px solid rgba(252,211,77,0.35);background:#1c1c1c;color:#e0e0e0;box-shadow:0 28px 72px rgba(0,0,0,0.65);padding:16px 18px 18px;';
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
    // Invalidate any in-flight poll from a prior attempt (avoids false "Invalid repair token").
    linkedInLoginPollGen += 1;
    if (linkedInLoginPoll) {
      clearTimeout(linkedInLoginPoll);
      linkedInLoginPoll = null;
    }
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
      const liveHref = activeLoginToken
        ? `/repair.html?token=${encodeURIComponent(activeLoginToken)}`
        : res.repairUrl || res.url || '';
      if (repairLink && liveHref) repairLink.href = liveHref;
      const fallback = document.getElementById('li-captcha-repair-fallback');
      if (fallback && activeLoginToken) {
        fallback.href = `/repair.html?token=${encodeURIComponent(activeLoginToken)}`;
      }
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

function isSetupGuideChannelsOpen() {
  try {
    return window.HaloOnboarding?.isOpenOnChannels?.() === true;
  } catch {
    return false;
  }
}

function notifyLinkedInLoginSuccessFromGuide() {
  try {
    document.dispatchEvent(new CustomEvent('halo-manual-login-done', { detail: { channel: 'linkedin' } }));
  } catch {
    /* ignore */
  }
}

function pollLinkedInLogin(token, challengeEls = {}, opts = {}) {
  if (linkedInLoginPoll) clearTimeout(linkedInLoginPoll);
  const pollGen = ++linkedInLoginPollGen;
  if (token) linkedInActiveRepairToken = token;
  const statusEl = challengeEls.statusEl || document.getElementById('li-session-status');
  const bannerEl = challengeEls.bannerEl || document.getElementById('li-session-challenge-banner');
  const repairLink = challengeEls.repairLink || document.getElementById('li-repair-link');
  const loadingBtn =
    challengeEls.loadingBtn || document.getElementById('li-signin-btn') || null;
  const els = { statusEl, bannerEl, repairLink, loadingBtn };
  const btn = loadingBtn;
  const codeBtn = document.getElementById('li-code-submit-btn');
  let pollN = 0;
  const isCurrent = () => pollGen === linkedInLoginPollGen;
  const allowPollHere = () => page === 'linkedin' || isSetupGuideChannelsOpen() || opts.fromGuide === true;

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

  const finishOk = async (msg) => {
    linkedInChallengeAlerted = false;
    hideLinkedInChallengeUI(els);
    clearLoading();
    if (statusEl && msg) statusEl.textContent = msg;
    toast('LinkedIn session Active');
    try {
      const data = await api('/api/settings');
      settings = data.settings;
      if (settings.notifications) notifications = settings.notifications;
      updateBell();
    } catch {
      /* ignore */
    }
    if (isSetupGuideChannelsOpen() || opts.fromGuide === true) {
      notifyLinkedInLoginSuccessFromGuide();
      return;
    }
    render();
  };

  const tick = async () => {
    if (!isCurrent()) return;
    if (!allowPollHere()) {
      linkedInLoginPoll = null;
      stopLinkedInTitleAlert();
      return;
    }
    try {
      pollN++;
      const st = await api('/api/linkedin/session/login/status?token=' + encodeURIComponent(token));
      if (!isCurrent()) return;
      st.token = token;
      try {
        const data = await api('/api/settings');
        if (!isCurrent()) return;
        if (data.settings?.session?.ok === true && data.settings?.cookies?.present) {
          settings = data.settings;
          if (settings.notifications) notifications = settings.notifications;
          updateBell();
          await finishOk('Session restored.');
          return;
        }
      } catch {
        /* ignore */
      }
      if (!isCurrent()) return;
      if (st.status === 'captured' || st.liAtCaptured) {
        await finishOk('Session restored.');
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
        if (kind === 'app_approval' || kind === 'generic') {
          startLinkedInTitleAlert();
          const modal = document.getElementById('li-captcha-modal');
          const finishing = linkedInChallengeAlerted && pollN >= 4;
          modal?.classList.toggle('is-finishing', finishing);
          // After the first paint, nudge copy so an already-approved phone tap doesn't look stuck.
          if (finishing) {
            const title = document.getElementById('li-captcha-modal-title');
            const copy = document.getElementById('li-captcha-modal-body');
            const appStatus = document.getElementById('li-challenge-app-status');
            if (title) title.textContent = 'Finishing LinkedIn sign-in…';
            if (copy) {
              copy.textContent =
                'Waiting for LinkedIn to hand over the session after Approve. Keep this open — do not close personal LinkedIn tabs for this account.';
            }
            if (appStatus) {
              appStatus.innerHTML =
                '<span class="li-finish-spinner" aria-hidden="true"></span><span>Collecting session after Approve…</span>';
            }
            if (statusEl) statusEl.textContent = 'Approved? Finishing LinkedIn session…';
          }
        } else {
          stopLinkedInTitleAlert();
          document.getElementById('li-captcha-modal')?.classList.remove('is-finishing');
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
      } else {
        // Challenge cleared (or never shown) — never leave Approve/captcha popup hanging.
        if (document.body.classList.contains('li-captcha-modal-open')) {
          hideLinkedInChallengeUI(els);
        }
        if (statusEl) {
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
            statusEl.textContent =
              st.status === 'running' || st.status === 'starting' || st.status === 'awaiting_user'
                ? 'Signing in on server…'
                : 'Status: ' + (st.status || '…');
          }
        }
      }
    } catch (e) {
      if (!isCurrent()) return;
      const msg = String(e?.message || e || '');
      // Don't paint transient fetch blips onto the page behind the captcha modal.
      if (/failed to fetch|networkerror|load failed/i.test(msg)) {
        if (!document.body.classList.contains('li-captcha-modal-open') && statusEl) {
          /* keep last status */
        }
      } else if (/Invalid repair token|Sign-in session ended/i.test(msg)) {
        // Dead token for THIS poll only — ignore if a newer Sign in already replaced us.
        if (!isCurrent()) return;
        const payload = e?.data || {};
        const credMsg = payload.lastSignInError || '';
        if (/wrong email or password/i.test(credMsg)) {
          linkedInChallengeAlerted = false;
          hideLinkedInChallengeUI(els);
          stopLinkedInTitleAlert();
          dismissLinkedInChallengeToast();
          if (statusEl) statusEl.textContent = credMsg;
          toast(credMsg, true, 8000);
          clearLoading();
          linkedInLoginPoll = null;
          return;
        }
        // Longer grace: docker run often lags behind status=starting (false "Invalid repair token" on first click).
        if (pollN <= 25) {
          if (statusEl && pollN >= 2) statusEl.textContent = 'Starting remote Chromium…';
          linkedInLoginPoll = setTimeout(tick, 800);
          return;
        }
        linkedInChallengeAlerted = false;
        hideLinkedInChallengeUI(els);
        stopLinkedInTitleAlert();
        const tip = 'Sign-in session expired — press Sign in again.';
        if (statusEl) statusEl.textContent = tip;
        toast(tip, true, 8000);
        clearLoading();
        linkedInLoginPoll = null;
        linkedInActiveRepairToken = '';
        return;
      } else if (statusEl) {
        statusEl.textContent = msg;
      }
    }
    if (!isCurrent()) return;
    const challengeOpen = document.body.classList.contains('li-captcha-modal-open');
    linkedInLoginPoll = setTimeout(tick, challengeOpen ? 800 : 1200);
  };
  tick();
}

function bindConnectInvitesWarn() {
  const input = document.getElementById('connectInvitesPerRun');
  const warn = document.getElementById('connectInvitesWarn');
  if (!input || !warn) return;
  const refresh = () => {
    const n = Number(input.value);
    const maxUser = leadSearchCapsForInterval().linkedin;
    const high = Number.isFinite(n) && n > maxUser;
    warn.classList.toggle('field-warn--high', high);
    warn.textContent = high ? `Max for your Find leads interval is ${maxUser}.` : '';
  };
  input.addEventListener('input', refresh);
  refresh();
}

/** LinkedIn page — "New invites per Stage A". */
function bindConnectInvitesAutosave() {
  const inputs = [document.getElementById('connectInvitesPerRun')].filter(Boolean);
  if (!inputs.length) return;

  const updateWarn = (raw) => {
    const n = Number(raw);
    const warn = document.getElementById('connectInvitesWarn');
    if (!warn) return;
    const maxUser = leadSearchCapsForInterval().linkedin;
    const high = Number.isFinite(n) && n > maxUser;
    warn.classList.toggle('field-warn--high', high);
    warn.textContent = high ? `Max for your Find leads interval is ${maxUser}.` : '';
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
    return capLeadSearchRun('linkedin', trimmed);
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

/** X page — "New leads per Stage A". 0 disables search. */
function bindXLeadsAutosave() {
  const inputs = [document.getElementById('xLeadsPerRun')].filter(Boolean);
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
    return capLeadSearchRun('x', trimmed);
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

/** Instagram page — leads per Stage A. */
function bindIgLeadsAutosave() {
  const inputs = [document.getElementById('igLeadsPerRun')].filter(Boolean);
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
    return capLeadSearchRun('instagram', trimmed);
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

async function renderFaq() {
  setPageHeader('FAQ', 'Browse by topic');
  titleEl.title = 'FAQ';

  const FAQ_CAT_META = {
    'Getting started': {
      tone: 'start',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M5 19V6.8A1.8 1.8 0 0 1 6.8 5H12v14H6.8A1.8 1.8 0 0 1 5 17.2V19Zm7 0V5h5.2A1.8 1.8 0 0 1 19 6.8v10.4A1.8 1.8 0 0 1 17.2 19H12Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    },
    CRM: {
      tone: 'crm',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.2" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 9.5h17M9 9.5v10" stroke="currentColor" stroke-width="1.5"/></svg>',
    },
    LinkedIn: {
      tone: 'linkedin',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" stroke-width="1.5"/><path d="M8 10.5V16M8 7.8v.2M12 16v-3.4c0-1.2.8-2.1 2-2.1s2 .9 2 2.1V16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    },
    Account: {
      tone: 'account',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><circle cx="12" cy="8.2" r="3.1" stroke="currentColor" stroke-width="1.5"/><path d="M5.5 18.2c1.6-2.4 3.8-3.6 6.5-3.6s4.9 1.2 6.5 3.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    },
    'Stage A': {
      tone: 'stage-a',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M12 8v4l2.5 1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    'Stage B': {
      tone: 'stage-b',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M5 7.5h14v9.2a1.8 1.8 0 0 1-1.8 1.8H6.8A1.8 1.8 0 0 1 5 16.7V7.5Z" stroke="currentColor" stroke-width="1.5"/><path d="M8 7.5V6.2A2.2 2.2 0 0 1 10.2 4h3.6A2.2 2.2 0 0 1 16 6.2V7.5" stroke="currentColor" stroke-width="1.5"/></svg>',
    },
    Dashboard: {
      tone: 'dash',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M4.5 4.5h6.2v6.2H4.5V4.5Zm8.8 0H19.5v9.2h-6.2V4.5ZM4.5 13.3h6.2v6.2H4.5v-6.2Zm8.8 3h6.2v3.2h-6.2v-3.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    },
    Channels: {
      tone: 'channels',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M4.2 10.2h3.1l9.4-5.1v13.8l-9.4-5.1H4.2a1.5 1.5 0 0 1-1.5-1.5v-2.1c0-.83.67-1.5 1.5-1.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    },
    Integrations: {
      tone: 'integrations',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><circle cx="8.2" cy="14.5" r="3.1" stroke="currentColor" stroke-width="1.5"/><path d="M11 12.3 19 4.3M16.3 4.4h2.7v2.7M14.7 7l2.1 2.1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    'Sales Brain': {
      tone: 'brain',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M9.2 8.2a2.8 2.8 0 0 1 5.6 0c1.5.4 2.5 1.7 2.5 3.3 0 1.4-.8 2.6-2 3.1v2.1H8.7v-2.1c-1.2-.5-2-1.7-2-3.1 0-1.6 1-2.9 2.5-3.3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.5 16.7h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    },
    Help: {
      tone: 'help',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M9.8 9.4a2.3 2.3 0 0 1 4.4.9c0 1.4-2.2 1.7-2.2 3.1M12 16.6h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    },
  };
  const faqCatMeta = (cat) =>
    FAQ_CAT_META[cat] || {
      tone: 'generic',
      ico: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M9.8 9.4a2.3 2.3 0 0 1 4.4.9c0 1.4-2.2 1.7-2.2 3.1M12 16.6h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    };

  view.innerHTML = `
    <div class="faq-page">
      <section class="faq-hero" aria-label="FAQ search">
        <div class="faq-hero-copy">
          <p class="faq-hero-kicker">Knowledge base</p>
          <h2 class="faq-hero-title">Find answers fast</h2>
        </div>
        <form class="faq-search-form" autocomplete="off" onsubmit="return false;">
          <input type="text" class="faq-autofill-trap" name="username" tabindex="-1" aria-hidden="true" autocomplete="username" value="" />
          <label class="faq-search-shell" for="faq-search">
            <span class="faq-search-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none"><circle cx="11" cy="11" r="6.25" stroke="currentColor" stroke-width="1.5"/><path d="m16 16 3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></span>
            <input type="text" id="faq-search" class="faq-search" name="halo-faq-filter-q" role="searchbox" placeholder="Search topics…" value="" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-lpignore="true" data-1p-ignore="true" data-bwignore="true" data-form-type="other" readonly aria-label="Search FAQ" />
          </label>
        </form>
      </section>
      <div class="faq-chips" id="faq-chips" role="tablist" aria-label="FAQ categories"></div>
      <div class="faq-sections" id="faq-grid">
        <p class="faq-empty muted" id="faq-loading">Loading topics…</p>
      </div>
      <p class="faq-empty muted hidden" id="faq-empty">No topics match that search.</p>
      <div id="faq-modal" class="faq-modal hidden" aria-hidden="true">
        <div class="faq-modal-backdrop" data-faq-close></div>
        <div class="faq-modal-panel" role="dialog" aria-modal="true" aria-labelledby="faq-modal-title">
          <header class="faq-modal-head">
            <div class="faq-modal-head-main">
              <span class="faq-modal-ico" id="faq-modal-ico" aria-hidden="true"></span>
              <div>
                <p class="faq-modal-cat" id="faq-modal-cat"></p>
                <h3 id="faq-modal-title"></h3>
              </div>
            </div>
            <button type="button" class="ob-close" data-faq-close aria-label="Close">×</button>
          </header>
          <div class="faq-modal-body" id="faq-modal-body"></div>
        </div>
      </div>
    </div>`;

  let tiles = [];
  try {
    const data = await api('/api/faq');
    tiles = Array.isArray(data.tiles) ? data.tiles : [];
  } catch (e) {
    const loading = document.getElementById('faq-loading');
    if (loading) loading.textContent = e.message || 'Failed to load FAQ';
    return;
  }

  if (!tiles.length) {
    const loading = document.getElementById('faq-loading');
    if (loading) loading.textContent = 'No FAQ topics available yet.';
    return;
  }

  const cats = [];
  const byCat = new Map();
  for (const t of tiles) {
    const cat = String(t.cat || 'Help');
    if (!byCat.has(cat)) {
      byCat.set(cat, []);
      cats.push(cat);
    }
    byCat.get(cat).push(t);
  }

  const tileHtml = (t) => {
    const setup = !!t.openSetup;
    return `<button type="button" class="faq-tile${setup ? ' is-setup' : ''}" role="listitem" data-faq-id="${escapeAttr(t.id)}" data-faq-cat="${escapeAttr(t.cat)}" data-faq-keys="${escapeAttr(`${t.cat} ${t.q} ${t.short} ${t.keywords || ''}`)}" title="${escapeAttr(t.short || t.q)}" aria-haspopup="${setup ? 'false' : 'dialog'}">
      <span class="faq-tile-copy">
        <span class="faq-tile-q">${escapeHtml(t.q)}</span>
        ${setup ? '<span class="faq-tile-badge">Guide</span>' : ''}
      </span>
      <span class="faq-tile-go" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    </button>`;
  };

  const chips = document.getElementById('faq-chips');
  if (chips) {
    chips.innerHTML =
      `<button type="button" class="faq-chip is-active" data-faq-chip="all" role="tab" aria-selected="true">All</button>` +
      cats
        .map((cat) => `<button type="button" class="faq-chip" data-faq-chip="${escapeAttr(cat)}" role="tab" aria-selected="false">${escapeHtml(cat)}</button>`)
        .join('');
  }

  const grid = document.getElementById('faq-grid');
  if (grid) {
    grid.innerHTML = cats
      .map((cat) => {
        const meta = faqCatMeta(cat);
        const list = byCat.get(cat) || [];
        return `<section class="faq-section" data-faq-section="${escapeAttr(cat)}">
          <header class="faq-section-head">
            <span class="faq-section-ico faq-tone-${escapeAttr(meta.tone)}" aria-hidden="true">${meta.ico}</span>
            <h3 class="faq-section-title">${escapeHtml(cat)}</h3>
            <span class="faq-section-count">${list.length}</span>
          </header>
          <div class="faq-grid" role="list">${list.map(tileHtml).join('')}</div>
        </section>`;
      })
      .join('');
  }

  const byId = Object.fromEntries(tiles.map((t) => [t.id, t]));
  const modal = document.getElementById('faq-modal');
  let activeChip = 'all';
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
    const meta = faqCatMeta(t.cat);
    const ico = document.getElementById('faq-modal-ico');
    if (ico) {
      ico.className = `faq-modal-ico faq-tone-${meta.tone}`;
      ico.innerHTML = meta.ico;
    }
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
    const words = q ? q.split(/\s+/).filter(Boolean) : [];
    let visible = 0;
    view.querySelectorAll('.faq-section').forEach((section) => {
      const cat = section.dataset.faqSection || '';
      const catOk = activeChip === 'all' || activeChip === cat;
      let sectionVisible = 0;
      section.querySelectorAll('.faq-tile').forEach((btn) => {
        const hay = String(btn.dataset.faqKeys || '').toLowerCase();
        const textOk = !words.length || words.every((w) => hay.includes(w));
        const show = catOk && textOk;
        btn.classList.toggle('hidden', !show);
        if (show) {
          visible++;
          sectionVisible++;
        }
      });
      section.classList.toggle('hidden', sectionVisible === 0);
    });
    empty?.classList.toggle('hidden', visible > 0);
  };

  chips?.querySelectorAll('[data-faq-chip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeChip = btn.dataset.faqChip || 'all';
      chips.querySelectorAll('[data-faq-chip]').forEach((el) => {
        const on = el === btn;
        el.classList.toggle('is-active', on);
        el.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      filterTiles();
    });
  });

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
  filterTiles();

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
const supportFabWrap = document.getElementById('support-fab-wrap');
const supportFab = document.getElementById('btn-support-fab');
const supportFabMenu = document.getElementById('support-fab-menu');
const supportFabDot = document.getElementById('support-fab-dot');
const supportFabFaqBtn = document.getElementById('btn-support-fab-faq');
const supportFabChatBtn = document.getElementById('btn-support-fab-chat');

let supportOpen = false;
let supportFabMenuOpen = false;
let supportWorkspaceId = '';
let supportRagPaused = false;
/** @type {EventSource | null} */
let supportEs = null;
let supportPollTimer = null;
let supportBadgeTimer = null;
const supportSeenIds = new Set();

function setSupportFabUnread(on) {
  supportFabDot?.classList.toggle('hidden', !on);
  if (haloMe) haloMe.userUnreadSupport = !!on;
}

function setSupportRagPaused(paused, until = null) {
  supportRagPaused = !!paused;
  const subEl = document.getElementById('support-sub');
  if (!subEl || !supportOpen) return;
  if (supportRagPaused) {
    let untilLabel = '';
    try {
      if (until) {
        untilLabel = ` · until ${new Date(until).toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
        })}`;
      }
    } catch {
      /* ignore */
    }
    subEl.textContent = `Human support${untilLabel}`;
  } else {
    subEl.textContent = 'Instant FAQ help · Talk to a person anytime';
  }
}

async function refreshSupportFabBadge() {
  try {
    const data = await api('/api/support/status');
    setSupportFabUnread(data.unreadFromSupport === true);
    if (typeof data.ragPaused === 'boolean') {
      setSupportRagPaused(data.ragPaused, data.ragPausedUntil || null);
    }
  } catch {
    /* ignore when signed out */
  }
}

function supportBubbleWho(m) {
  if (m.author === 'bot') return 'HALO Help';
  if (m.author === 'support') return 'Support';
  return 'You';
}

function supportBubbleClass(m) {
  return m.author === 'user' ? 'user' : m.author === 'bot' ? 'support bot' : 'support';
}

function supportEscalateHtml(m) {
  if (m.author !== 'bot' || supportRagPaused) return '';
  // Confirmation line after escalate has no button.
  if (/paused for 24 hours/i.test(String(m.body || ''))) return '';
  return `<button type="button" class="support-escalate" data-support-escalate="${escapeAttr(m.id || '')}">Talk to a person</button>`;
}

function showSupportTyping() {
  if (!supportMessagesEl) return;
  hideSupportTyping();
  const empty = supportMessagesEl.querySelector('.support-empty');
  if (empty) empty.remove();
  supportMessagesEl.insertAdjacentHTML(
    'beforeend',
    `<div class="support-bubble support bot support-typing" id="support-typing" aria-label="HALO Help is typing">
      <span class="support-typing-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="s-meta">HALO Help · typing…</span>
    </div>`
  );
  supportMessagesEl.scrollTop = supportMessagesEl.scrollHeight;
}

function hideSupportTyping() {
  document.getElementById('support-typing')?.remove();
}

function appendOptimisticSupportUser(body, imagePending) {
  if (!supportMessagesEl) return '';
  const tempId = `temp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const empty = supportMessagesEl.querySelector('.support-empty');
  if (empty) empty.remove();
  const text = body ? `<div>${escapeHtml(body)}</div>` : '';
  const media =
    imagePending?.previewUrl
      ? `<img class="support-bubble-media" src="${escapeAttr(imagePending.previewUrl)}" alt="" />`
      : '';
  supportMessagesEl.insertAdjacentHTML(
    'beforeend',
    `<div class="support-bubble user is-pending" data-id="${escapeAttr(tempId)}" data-author="user" data-optimistic="1">
      ${media}${text}
      <span class="s-meta">You · just now</span>
    </div>`
  );
  supportMessagesEl.scrollTop = supportMessagesEl.scrollHeight;
  return tempId;
}

function removeOptimisticSupportUser(tempId) {
  if (!tempId || !supportMessagesEl) return;
  supportMessagesEl.querySelectorAll('[data-optimistic="1"]').forEach((el) => {
    if (el.getAttribute('data-id') === tempId) el.remove();
  });
}

function wireSupportEscalateButtons(root = supportMessagesEl) {
  root?.querySelectorAll('[data-support-escalate]').forEach((btn) => {
    if (btn.dataset.wired === '1') return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      try {
        const data = await api('/api/support/escalate', { method: 'POST', body: '{}' });
        setSupportRagPaused(true, data.until || null);
        supportMessagesEl
          ?.querySelectorAll('.support-escalate')
          .forEach((b) => b.remove());
        if (data.message) appendSupportMessage(data.message);
        toast('WAFFi team notified — they will reply here.');
      } catch (e) {
        toast(e.message || 'Could not reach human support', true);
        btn.disabled = false;
      }
    });
  });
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

let supportFabHoverCloseTimer = null;

function setSupportFabMenuOpen(on) {
  const next = !!on;
  if (next === supportFabMenuOpen) return;
  supportFabMenuOpen = next;
  supportFab?.setAttribute('aria-expanded', supportFabMenuOpen ? 'true' : 'false');
  if (!supportFabMenu || !supportFabWrap) return;
  if (supportFabMenuOpen) {
    if (supportFabHoverCloseTimer) {
      clearTimeout(supportFabHoverCloseTimer);
      supportFabHoverCloseTimer = null;
    }
    supportFabMenu.hidden = false;
    // next frame so opacity/translate transition runs
    requestAnimationFrame(() => supportFabWrap.classList.add('is-menu-open'));
  } else {
    supportFabWrap.classList.remove('is-menu-open');
    window.setTimeout(() => {
      if (!supportFabMenuOpen) supportFabMenu.hidden = true;
    }, 220);
  }
}

function toggleSupportFabMenu() {
  pulseSupportFab();
  setSupportFabMenuOpen(!supportFabMenuOpen);
}

/** Hover opens FAQ/Chat immediately; leave closes after a short grace (touch still uses click). */
function bindSupportFabHover() {
  if (!supportFabWrap) return;
  supportFabWrap.addEventListener('mouseenter', () => {
    if (supportOpen) return;
    if (supportFabHoverCloseTimer) {
      clearTimeout(supportFabHoverCloseTimer);
      supportFabHoverCloseTimer = null;
    }
    setSupportFabMenuOpen(true);
  });
  supportFabWrap.addEventListener('mouseleave', () => {
    if (supportFabHoverCloseTimer) clearTimeout(supportFabHoverCloseTimer);
    supportFabHoverCloseTimer = window.setTimeout(() => {
      supportFabHoverCloseTimer = null;
      if (!supportOpen) setSupportFabMenuOpen(false);
    }, 160);
  });
}

function goFaqFromSupportFab() {
  setSupportFabMenuOpen(false);
  page = 'faq';
  setNavOpen(false);
  setNotifyOpen(false);
  render();
}

function supportAttachmentUrl(m, workspaceId = '') {
  if (!m?.attachment?.url && !m?.id) return '';
  const base = m.attachment?.url || `/api/support/attachment/${m.id}`;
  const ws = String(workspaceId || supportWorkspaceId || adminSelectedWs || '').trim();
  if (!ws) return base;
  return `${base}${base.includes('?') ? '&' : '?'}workspaceId=${encodeURIComponent(ws)}`;
}

function parseSupportActionsFromBody(body) {
  const raw = String(body || '');
  const m = raw.match(/<!--halo:actions:(\{[\s\S]*?\})-->\s*$/);
  if (!m) return { text: raw.trim(), actions: null };
  let actions = null;
  try {
    actions = JSON.parse(m[1]);
  } catch {
    actions = null;
  }
  return { text: raw.replace(/<!--halo:actions:(\{[\s\S]*?\})-->\s*$/, '').trim(), actions };
}

function openHaloSetupGuideFromSupport() {
  const guide = window.HaloOnboarding;
  if (guide && typeof guide.reopen === 'function') guide.reopen();
  else if (guide && typeof guide.open === 'function') guide.open();
  else if (typeof window.haloOpenSetupGuide === 'function') window.haloOpenSetupGuide();
  else toast('Setup guide is unavailable — refresh the page.', true, 3500);
}

function supportSessionActionsHtml(actions) {
  if (!actions || typeof actions !== 'object') return '';
  const open = String(actions.openExtension || '').trim();
  const confirm = actions.suggestConfirm === true;
  const setup = actions.openSetupGuide === true;
  if (!open && !confirm && !setup) return '';
  const setupBtn = setup
    ? `<button type="button" class="btn outline-accent btn-sm" data-support-open-setup>Open starting guide</button>`
    : '';
  const openBtn = open
    ? `<button type="button" class="btn outline-accent btn-sm" data-support-open-ext="${escapeAttr(open)}">Open extension</button>`
    : '';
  const confirmBtn = confirm
    ? `<button type="button" class="btn ghost btn-sm" data-support-confirm-session="${escapeAttr(open || 'linkedin')}">I restored the session</button>`
    : '';
  return `<div class="support-session-actions">${setupBtn}${openBtn}${confirmBtn}</div>`;
}

/** Safe light markdown → HTML (bot/support bubbles). Escapes first, then formats. */
function supportMarkdownToHtml(raw) {
  let s = escapeHtml(String(raw || ''));
  // fenced code blocks
  s = s.replace(/```([\s\S]*?)```/g, (_m, code) => `<pre class="support-md-pre"><code>${code.trim()}</code></pre>`);
  // inline code
  s = s.replace(/`([^`\n]+)`/g, '<code class="support-md-code">$1</code>');
  // bold / italic
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  // links [label](https://...) or in-app [label](halo:setup|halo:faq)
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  s = s.replace(
    /\[([^\]]+)\]\((halo:[a-z0-9_-]+)\)/gi,
    '<a href="#" class="support-md-deep" data-support-deep="$2">$1</a>'
  );
  // bullet lists
  s = s.replace(/(?:^|\n)((?:[ \t]*[-*][ \t]+.+(?:\n|$))+)/g, (block) => {
    const items = block
      .trim()
      .split(/\n/)
      .map((line) => line.replace(/^[ \t]*[-*][ \t]+/, '').trim())
      .filter(Boolean)
      .map((item) => `<li>${item}</li>`)
      .join('');
    return `\n<ul class="support-md-list">${items}</ul>\n`;
  });
  // numbered lists
  s = s.replace(/(?:^|\n)((?:[ \t]*\d+\.[ \t]+.+(?:\n|$))+)/g, (block) => {
    const items = block
      .trim()
      .split(/\n/)
      .map((line) => line.replace(/^[ \t]*\d+\.[ \t]+/, '').trim())
      .filter(Boolean)
      .map((item) => `<li>${item}</li>`)
      .join('');
    return `\n<ol class="support-md-list">${items}</ol>\n`;
  });
  // paragraphs / line breaks
  s = s
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/\n/g, '<br />');
  if (!s.startsWith('<ul') && !s.startsWith('<ol') && !s.startsWith('<pre')) {
    s = `<p>${s}</p>`;
  }
  return s.replace(/<p>\s*<\/p>/g, '');
}

function supportMessageBodyHtml(m, workspaceId = '') {
  const parsed = parseSupportActionsFromBody(m.body || '');
  const useMd = m.author === 'bot' || m.author === 'support';
  const text = parsed.text
    ? `<div class="support-md">${useMd ? supportMarkdownToHtml(parsed.text) : escapeHtml(parsed.text)}</div>`
    : '';
  const media = m.attachment
    ? `<a href="${escapeAttr(supportAttachmentUrl(m, workspaceId))}" target="_blank" rel="noopener noreferrer">
        <img class="support-bubble-media" src="${escapeAttr(supportAttachmentUrl(m, workspaceId))}" alt="${escapeAttr(m.attachment.name || 'image')}" loading="lazy" />
      </a>`
    : '';
  const actions =
    m.author === 'bot' && !supportRagPaused ? supportSessionActionsHtml(parsed.actions) : '';
  return `${media}${text}${actions}`;
}

function wireSupportSessionActionButtons(root = supportMessagesEl) {
  root?.querySelectorAll('[data-support-deep]').forEach((el) => {
    if (el.dataset.wired === '1') return;
    el.dataset.wired = '1';
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const deep = String(el.getAttribute('data-support-deep') || '').toLowerCase();
      if (deep === 'halo:setup' || deep === 'halo:setup-guide') {
        openHaloSetupGuideFromSupport();
        return;
      }
      if (deep === 'halo:faq') {
        page = 'faq';
        closeSupportChat();
        render();
      }
    });
  });
  root?.querySelectorAll('[data-support-open-setup]').forEach((btn) => {
    if (btn.dataset.wired === '1') return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', () => openHaloSetupGuideFromSupport());
  });
  root?.querySelectorAll('[data-support-open-ext]').forEach((btn) => {
    if (btn.dataset.wired === '1') return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', () => {
      const platform = btn.getAttribute('data-support-open-ext') || 'linkedin';
      openHaloExtension(platform);
      toast('Look for the HALO icon in the toolbar — Sync, then close the personal tab.');
    });
  });
  root?.querySelectorAll('[data-support-confirm-session]').forEach((btn) => {
    if (btn.dataset.wired === '1') return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      const platform = btn.getAttribute('data-support-confirm-session') || 'linkedin';
      const label =
        platform === 'x' ? 'X' : platform === 'instagram' ? 'Instagram' : 'LinkedIn';
      try {
        // Refresh settings so RAG sees the latest session status on the next reply.
        const data = await api('/api/settings');
        if (data?.settings) settings = data.settings;
        if (supportInput) {
          supportInput.value = `I restored the ${label} session — please re-check status.`;
        }
        await sendSupportChatMessage();
      } catch (e) {
        toast(e.message || 'Could not confirm session', true);
        btn.disabled = false;
      }
    });
  });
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
      '<p class="support-empty">Ask anything about H.A.L.O. — instant FAQ help replies here. Tap <strong>Talk to a person</strong> under a reply for the WAFFi team.</p>';
    return;
  }
  supportMessagesEl.innerHTML = list
    .map((m) => {
      const who = supportBubbleWho(m);
      const cls = supportBubbleClass(m);
      return `<div class="support-bubble ${cls}" data-id="${escapeAttr(m.id || '')}" data-author="${escapeAttr(m.author || '')}">
        ${supportMessageBodyHtml(m, supportWorkspaceId)}
        ${supportEscalateHtml(m)}
        <span class="s-meta">${escapeHtml(who)} · ${escapeHtml(formatSupportTime(m.createdAt))}</span>
      </div>`;
    })
    .join('');
  wireSupportEscalateButtons();
  wireSupportSessionActionButtons();
  supportMessagesEl.scrollTop = supportMessagesEl.scrollHeight;
}

function appendSupportMessage(m) {
  if (!m?.id || supportSeenIds.has(m.id) || !supportMessagesEl) return;
  supportSeenIds.add(m.id);
  const empty = supportMessagesEl.querySelector('.support-empty');
  if (empty) empty.remove();
  // Drop optimistic user bubble once the real row lands (SSE or POST).
  if (m.author === 'user') {
    supportMessagesEl.querySelectorAll('[data-optimistic="1"]').forEach((el) => el.remove());
  }
  if (m.author === 'bot' || m.author === 'support') hideSupportTyping();
  const who = supportBubbleWho(m);
  const cls = supportBubbleClass(m);
  const typing = document.getElementById('support-typing');
  const html = `<div class="support-bubble ${cls}" data-id="${escapeAttr(m.id)}" data-author="${escapeAttr(m.author || '')}">
      ${supportMessageBodyHtml(m, supportWorkspaceId)}
      ${supportEscalateHtml(m)}
      <span class="s-meta">${escapeHtml(who)} · ${escapeHtml(formatSupportTime(m.createdAt))}</span>
    </div>`;
  if (typing) typing.insertAdjacentHTML('beforebegin', html);
  else supportMessagesEl.insertAdjacentHTML('beforeend', html);
  wireSupportEscalateButtons();
  wireSupportSessionActionButtons();
  supportMessagesEl.scrollTop = supportMessagesEl.scrollHeight;
  if ((m.author === 'support' || m.author === 'bot') && supportOpen) {
    api('/api/support/mark-read', { method: 'POST', body: '{}' }).catch(() => {});
    setSupportFabUnread(false);
  } else if ((m.author === 'support' || m.author === 'bot') && !supportOpen) {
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
  if (titleEl) titleEl.textContent = 'Support';

  supportOpen = true;
  setSupportFabMenuOpen(false);
  supportPanel?.classList.remove('hidden');
  supportBackdrop?.classList.remove('hidden');
  supportFabWrap?.classList.add('is-chat-open');
  supportFab?.classList.add('is-chat-open');
  setNotifyOpen(false);
  setNavOpen(false);
  setSupportRagPaused(false);

  api('/api/support/mark-read', { method: 'POST', body: '{}' })
    .then(() => setSupportFabUnread(false))
    .catch(() => {});

  try {
    const data = await api('/api/support/messages');
    setSupportRagPaused(data.ragPaused === true, data.ragPausedUntil || null);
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
  supportFabWrap?.classList.remove('is-chat-open');
  supportFab?.classList.remove('is-chat-open');
  stopSupportLive();
}

async function sendSupportChatMessage(e) {
  e?.preventDefault?.();
  const body = String(supportInput?.value || '').trim();
  const pendingSnap = supportPendingImage
    ? {
        mime: supportPendingImage.mime,
        name: supportPendingImage.name,
        base64: supportPendingImage.base64,
        previewUrl: supportPendingImage.previewUrl,
      }
    : null;
  const image = pendingSnap
    ? { mime: pendingSnap.mime, name: pendingSnap.name, base64: pendingSnap.base64 }
    : null;
  if (!body && !image) return;
  const btn = document.getElementById('btn-support-send');
  if (btn) btn.disabled = true;
  if (supportInput) supportInput.value = '';
  resizeSupportInput();
  clearSupportPendingImage();
  const tempId = appendOptimisticSupportUser(body, pendingSnap);
  const expectBot = !supportRagPaused;
  if (expectBot) showSupportTyping();
  try {
    const data = await api('/api/support/messages', {
      method: 'POST',
      body: JSON.stringify({ body, image }),
    });
    removeOptimisticSupportUser(tempId);
    if (data.message) appendSupportMessage(data.message);
    if (typeof data.ragPaused === 'boolean') {
      setSupportRagPaused(data.ragPaused);
    }
    if (data.botMessage) {
      hideSupportTyping();
      appendSupportMessage(data.botMessage);
    } else {
      hideSupportTyping();
    }
  } catch (err) {
    hideSupportTyping();
    removeOptimisticSupportUser(tempId);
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
  setPageHeader('Telegram', 'Messengers');
  titleEl.title = 'Telegram channel';

  const sessionCard = `<div class="card ch-card ch-session-card${ok ? ' li-session-active' : ''}">
      <div class="ch-card-head">
        <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.telegram}</span>
        <div class="ch-card-head-text">
          <h3>Session ${sessionStatusDot(ok)}</h3>
          ${chSessionMeta(
            ok
              ? [authKind === 'storage' ? 'localStorage' : authKind, tg.session?.updatedAt || '']
              : ['Sign in with phone']
          )}
        </div>
        ${chHeadActions({
          switchId: 'ch-telegram',
          enabled: !!s.channels?.telegram,
          title: 'Enable Telegram channel',
          channelKey: 'telegram',
        })}
      </div>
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
    : `<div class="card ch-card ch-settings-card tg-login-card">
        <div class="ch-card-head">
          <div class="ch-card-head-text"><h3>Sign in</h3></div>
        </div>
        <div class="ch-settings-body">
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
        </div>
      </div>`;

  const advancedCard = `<details class="card ch-card tg-advanced-card">
      <summary>Advanced — paste Web A storage</summary>
      <textarea id="tg-cookie-paste" placeholder='{"dc2_auth_key":"..."} or storageState JSON'></textarea>
      <div class="row section-actions">
        <button type="button" class="btn primary" id="tg-cookie-apply">Save session</button>
      </div>
      <p class="muted" id="tg-cookie-status" role="status"></p>
    </details>`;

  const dangerZone = chDangerZoneHtml({
    channelId: 'telegram',
    disconnectId: 'btn-ch-disconnect-telegram',
    label: 'Telegram',
    show: channelHasLinkedSession('telegram', s),
  });

  view.innerHTML = `<div class="ch-page tg-page">${sessionCard}${channelTrustStripHtml('telegram')}${loginCard}${ok ? '' : advancedCard}${dangerZone}</div>`;
  bindSwitchAutosave();
  bindTelegramLogin();
  bindChannelDisconnect('btn-ch-disconnect-telegram', 'telegram', () => renderTelegram());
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
  setPageHeader('WhatsApp', 'Messengers');
  titleEl.title = 'WhatsApp channel';

  const sessionCard = `<div class="card ch-card ch-session-card${ok ? ' li-session-active' : ''}">
      <div class="ch-card-head">
        <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.whatsapp}</span>
        <div class="ch-card-head-text">
          <h3>Session ${sessionStatusDot(ok)}</h3>
          ${chSessionMeta(ok ? ['Active', wa.session?.updatedAt || ''] : ['QR or linking code'])}
        </div>
        ${chHeadActions({
          switchId: 'ch-whatsapp',
          enabled: !!s.channels?.whatsapp,
          title: 'Enable WhatsApp channel',
          channelKey: 'whatsapp',
        })}
      </div>
    </div>`;

  const loginCard = ok
    ? ''
    : `<div class="card ch-card ch-settings-card tg-login-card">
        <div class="ch-card-head">
          <div class="ch-card-head-text"><h3>Sign in</h3></div>
        </div>
        <div class="ch-settings-body">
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
        </div>
      </div>`;

  const dangerZone = chDangerZoneHtml({
    channelId: 'whatsapp',
    disconnectId: 'btn-ch-disconnect-whatsapp',
    label: 'WhatsApp',
    show: channelHasLinkedSession('whatsapp', s),
  });

  view.innerHTML = `<div class="ch-page tg-page">${sessionCard}${channelTrustStripHtml('whatsapp')}${loginCard}${dangerZone}</div>`;
  bindSwitchAutosave();
  bindWhatsAppLogin();
  bindChannelDisconnect('btn-ch-disconnect-whatsapp', 'whatsapp', () => renderWhatsApp());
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

/** @param {'gmail'|'outlook'|'email'} focus */
function renderEmail(focus = 'email') {
  const kind = focus === 'outlook' ? 'outlook' : focus === 'gmail' ? 'gmail' : 'email';
  touchRecentChannel(kind === 'email' ? 'gmail' : kind);
  const s = settings || {};
  const g = s.gmail || {};
  const o = s.outlook || {};
  const gConnected = Boolean(g.connected);
  const oConnected = Boolean(o.connected);
  const gOauthOk = g.oauthConfigured !== false;
  const oOauthOk = o.oauthConfigured !== false;

  const showGmail = kind === 'email' || kind === 'gmail';
  const showOutlook = kind === 'email' || kind === 'outlook';

  if (kind === 'outlook') {
    setPageHeader('Outlook', 'Microsoft mailbox');
    titleEl.title = 'Outlook channel';
  } else if (kind === 'gmail') {
    setPageHeader('Gmail', 'Google mailbox');
    titleEl.title = 'Gmail channel';
  } else {
    setPageHeader('Email', 'Email');
    titleEl.title = 'Email channel';
  }

  const cards = [];

  if (showGmail) {
    const meta = gConnected
      ? [g.email || 'Google account', g.connectedAt ? `since ${g.connectedAt}` : '']
      : ['Connect Google to send'];
    const connectAction = gConnected
      ? ''
      : `<button type="button" class="btn primary" id="btn-gmail-connect" ${gOauthOk ? '' : 'disabled'}>
          ${ICONS.google || ''} Connect Google
        </button>`;
    cards.push(`<div class="card ch-card ch-session-card${gConnected ? ' li-session-active' : ''}">
        <div class="ch-card-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.gmail || ICONS.google}</span>
          <div class="ch-card-head-text">
            <h3>Gmail ${sessionStatusDot(gConnected)}</h3>
            ${chSessionMeta(meta)}
          </div>
          ${
            kind === 'gmail'
              ? chHeadActions({
                  switchId: 'ch-email',
                  enabled: !!s.channels?.email,
                  title: 'Enable Email outreach (Gmail + Outlook)',
                  channelKey: 'email',
                })
              : ''
          }
        </div>
        ${connectAction ? `<div class="row section-actions">${connectAction}</div>` : ''}
        ${!gOauthOk ? '<p class="muted ch-meta">Owner must configure Google OAuth on the VPS first.</p>' : ''}
      </div>`);
  }

  if (showOutlook) {
    const meta = oConnected
      ? [o.email || 'Microsoft account', o.connectedAt ? `since ${o.connectedAt}` : '']
      : ['Connect Outlook to send'];
    const connectAction = oConnected
      ? ''
      : `<button type="button" class="btn primary" id="btn-outlook-connect" ${oOauthOk ? '' : 'disabled'}>
          Connect Outlook
        </button>`;
    cards.push(`<div class="card ch-card ch-session-card${oConnected ? ' li-session-active' : ''}">
        <div class="ch-card-head">
          <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.outlook}</span>
          <div class="ch-card-head-text">
            <h3>Outlook ${sessionStatusDot(oConnected)}</h3>
            ${chSessionMeta(meta)}
          </div>
          ${
            kind === 'outlook'
              ? chHeadActions({
                  switchId: 'ch-email',
                  enabled: !!s.channels?.email,
                  title: 'Enable Email outreach (Gmail + Outlook)',
                  channelKey: 'email',
                })
              : ''
          }
        </div>
        ${connectAction ? `<div class="row section-actions">${connectAction}</div>` : ''}
        ${!oOauthOk ? '<p class="muted ch-meta">Owner must configure Microsoft OAuth on the VPS first.</p>' : ''}
      </div>`);
  }

  if (kind === 'email') {
    cards.unshift(`<div class="card ch-card">
      <div class="ch-card-head">
        <span class="li-brand-icon brand-mark" aria-hidden="true">${ICONS.email}</span>
        <div class="ch-card-head-text">
          <h3>Email outreach</h3>
          ${chSessionMeta(['Arms Gmail + Outlook send/reply'])}
        </div>
        ${chHeadActions({
          switchId: 'ch-email',
          enabled: !!s.channels?.email,
          title: 'Enable Email channel',
          channelKey: 'email',
        })}
      </div>
    </div>`);
  }

  const trustKey = kind === 'gmail' ? 'gmail' : kind === 'outlook' ? 'outlook' : 'email';
  const dangerItems =
    kind === 'gmail'
      ? [{ channelId: 'gmail', disconnectId: 'btn-gmail-disconnect', label: 'Gmail', show: gConnected }]
      : kind === 'outlook'
        ? [{ channelId: 'outlook', disconnectId: 'btn-outlook-disconnect', label: 'Outlook', show: oConnected }]
        : [
            { channelId: 'gmail', disconnectId: 'btn-gmail-disconnect', label: 'Gmail', show: gConnected },
            { channelId: 'outlook', disconnectId: 'btn-outlook-disconnect', label: 'Outlook', show: oConnected },
          ];
  const dangerZone = chDangerZoneHtml(dangerItems);

  // Trust / policy copy sits under the session cards — same order as LinkedIn / X / IG / TG / WA.
  view.innerHTML = `<div class="ch-page">${cards.join('')}${channelTrustStripHtml(trustKey)}${dangerZone}</div>`;
  bindSwitchAutosave();

  const connectBtn = document.getElementById('btn-gmail-connect');
  if (connectBtn) {
    connectBtn.onclick = () => {
      window.location.href = '/api/email/google/start?redirect=1';
    };
  }
  bindChannelDisconnect('btn-gmail-disconnect', 'gmail', () => renderEmail(kind));
  bindChannelDisconnect('btn-outlook-disconnect', 'outlook', () => renderEmail(kind));
  bindChannelDisconnect('btn-ch-disconnect-email', 'email', () => renderEmail(kind));
  const outlookConnect = document.getElementById('btn-outlook-connect');
  if (outlookConnect) {
    outlookConnect.onclick = () => {
      window.location.href = '/api/email/microsoft/start?redirect=1';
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

function renderLlmIntegrationsBody(items) {
  const byKey = Object.fromEntries(items.map((it) => [it.key, it]));
  const api = byKey.OPENAI_API_KEY_OVERRIDE;
  const health = settings.brainLlmHealth || {};
  const runtimeFail = health.copywriter?.ok === false;
  const problem = api?.problem || (runtimeFail ? health.copywriter?.error : null);
  const platformReady = settings?.llmRolesConfigured !== false;

  const overrideCard = api
    ? `<article class="llm-role-card llm-role-copywriter${problem ? ' llm-role-error' : ''}" data-llm-role="openai">
      <header class="llm-role-head">
        <span class="llm-role-ico" aria-hidden="true">${LLM_ROLE_ICONS.copywriter || ''}</span>
        <div class="llm-role-head-copy">
          <h4 class="llm-role-title">OpenAI override ${llmInfoIcon(
            'Optional. Leave empty to use the included H.A.L.O. OpenAI key (never shown here). Paste your own key only if you want billing on your OpenAI account.'
          )}</h4>
          <p class="llm-role-sub muted">Optional — platform key stays hidden; paste only your own override</p>
        </div>
        ${problem ? llmWarnIcon(problem) : ''}
      </header>
      ${problem ? `<div class="secret-problem">${escapeHtml(problem)}</div>` : ''}
      ${llmKeyField(api, 'Your OpenAI API key (override)')}
    </article>`
    : '';

  const statusLine = platformReady
    ? `<p class="llm-intro muted">H.A.L.O. Brain is included: <strong>OpenAI</strong> writes ice &amp; replies; lighter models handle research, scoring, and Master-prompt help. Platform keys are never shown — override is optional.</p>`
    : `<p class="llm-intro muted secret-problem">Platform Brain is not fully configured on the server yet. Contact WAFFi if Activate stays blocked.</p>`;

  const hiddenKeys = new Set(['OPENAI_API_KEY', 'OPENAI_API_KEY_OVERRIDE', 'OPENAI_MODEL']);
  const extras = items.filter((it) => !hiddenKeys.has(it.key));

  return `${statusLine}
    <div class="llm-roles-stack">${overrideCard}</div>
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
  if (meta) meta.content = next === 'light' ? '#f2f4f7' : '#0e0e0e';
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
    general: ['Settings', ''],
    integrations: ['Integrations', 'API keys, LLM, Telegram'],
    billing: ['Billing', 'Plans & subscription'],
    admin: ['Admin', 'HALO cabinets, leads, and support inbox'],
  };
  if (section && titles[section]) setPageHeader(titles[section][0], titles[section][1]);
  else setPageHeader('Settings', 'Account, billing, and integrations');
  titleEl.title = section && titles[section] ? titles[section][1] || titles[section][0] : 'Account, billing, and integrations';
  view.innerHTML = `<div class="card"><p class="muted">Loading account…</p></div>`;
  fetch('/api/auth/me', { credentials: 'same-origin' })
    .then((r) => r.json())
    .then((me) => {
      if (!me?.ok) {
        view.innerHTML = `<div class="card"><p class="muted">Sign in required. <a href="/dashboard/login">Sign in</a></p></div>`;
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
          location.href = '/dashboard/login';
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
        const lostReviveOn = settings?.lostReviveEnabled !== false;
        if (section === 'general') {
          const accountRows = [
            ['Name', displayName || '—'],
            ['Email', t.email || '—'],
            ['Company', t.company || '—'],
            ['Workspace', t.workspaceId || '—'],
            ['Role', t.role || 'user'],
          ]
            .map(
              ([k, v]) => `<div class="gs-kv-row">
                <span class="gs-kv-key">${escapeHtml(k)}</span>
                <span class="gs-kv-val" title="${escapeAttr(String(v))}">${
                  k === 'Workspace' ? `<code>${escapeHtml(String(v))}</code>` : escapeHtml(String(v))
                }</span>
              </div>`
            )
            .join('');
          const avatarUrl = String(t.avatarUrl || haloMe?.avatarUrl || '').trim();
          const avatarInitial = (() => {
            const n = String(displayName || t.email || '').trim();
            if (!n) return '?';
            const parts = n.split(/\s+/).filter(Boolean);
            if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
            return n.slice(0, 1).toUpperCase();
          })();
          view.innerHTML = `
            <div class="profile-page profile-page-general">
              ${backBtn}
              <section class="gs-section" aria-labelledby="profile-account-h">
                <h3 id="profile-account-h" class="gs-section-title">Account</h3>
                <div class="gs-stack">
                  <article class="gs-card gs-card-static">
                    <div class="gs-avatar-row">
                      <div class="gs-avatar-preview" aria-hidden="true">
                        ${
                          avatarUrl
                            ? `<img class="gs-avatar-img" src="${escapeAttr(avatarUrl)}" alt="" width="56" height="56" decoding="async" />`
                            : `<span class="gs-avatar-fallback">${escapeHtml(avatarInitial)}</span>`
                        }
                      </div>
                      <div class="gs-avatar-meta">
                        <div class="gs-avatar-title">Profile photo</div>
                        <div class="gs-avatar-hint muted">Shown on the account button. Google photo is used when you sign in with Google.</div>
                        <div class="gs-avatar-actions">
                          <button type="button" class="btn ghost" id="btn-profile-avatar-change">Change photo</button>
                          <input type="file" id="profile-avatar-file" class="hidden" accept="image/png,image/jpeg,image/webp" hidden />
                        </div>
                      </div>
                    </div>
                    <div class="gs-kv-list">${accountRows}</div>
                  </article>
                </div>
              </section>
              <section class="gs-section" aria-labelledby="profile-appearance-h">
                <h3 id="profile-appearance-h" class="gs-section-title">Appearance</h3>
                <div class="gs-stack">
                  ${gsSettingCard({
                    title: 'Theme',
                    desc: 'Light or dark dashboard',
                    controlHtml: themeToggleBtnHtml(),
                  })}
                </div>
              </section>
              <section class="gs-section" aria-labelledby="profile-outreach-h">
                <h3 id="profile-outreach-h" class="gs-section-title">Outreach</h3>
                ${renderOutreachControlsHtml(settings)}
              </section>
              <section class="gs-section" aria-labelledby="profile-conversation-h">
                <h3 id="profile-conversation-h" class="gs-section-title">Conversation</h3>
                <div class="gs-stack">
                  ${gsSettingCard({
                    title: 'Revive Lost leads',
                    desc: 'If a Lost lead writes back, reopen Conversation and reply',
                    controlHtml: switchEl('set-lost-revive', lostReviveOn, 'Revive Lost leads who write back'),
                  })}
                </div>
              </section>
              <div class="gs-footer">
                <button type="button" class="btn danger gs-signout" id="btn-logout-cabinet">
                  <span>Sign out</span>
                  <svg class="gs-signout-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M10 4a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0V6H6v12h3v-2a1 1 0 1 1 2 0v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5zm5.3 3.3a1 1 0 0 1 1.4 0l4 4a1 1 0 0 1 0 1.4l-4 4a1 1 0 1 1-1.4-1.4L17.58 13H10a1 1 0 1 1 0-2h7.58l-2.28-2.3a1 1 0 0 1 0-1.4z"/></svg>
                </button>
              </div>
              <section class="gs-danger-account" aria-labelledby="profile-delete-account-h">
                <h3 id="profile-delete-account-h" class="gs-danger-account-title">Delete account</h3>
                <p class="muted gs-danger-account-hint">Permanently deletes this cabinet, leads, and saved channel sessions. This cannot be undone.</p>
                <button type="button" class="btn danger gs-delete-account" id="btn-delete-account">Delete account</button>
              </section>
            </div>`;
          document.getElementById('btn-profile-back')?.addEventListener('click', () => openProfileSection(''));
          wireBillingAndLogout();
          document.getElementById('btn-delete-account')?.addEventListener('click', async () => {
            const typed = window.prompt(
              'Type DELETE to permanently remove this account and all its data.'
            );
            if (String(typed || '').trim().toUpperCase() !== 'DELETE') {
              if (typed != null) toast('Account not deleted', true);
              return;
            }
            if (!window.confirm('Delete this account forever? You will be signed out immediately.')) return;
            const btn = document.getElementById('btn-delete-account');
            if (btn) btn.disabled = true;
            try {
              await api('/api/account/delete', {
                method: 'POST',
                body: JSON.stringify({ confirm: 'DELETE' }),
              });
              toast('Account deleted');
              location.href = '/dashboard/login';
            } catch (err) {
              if (btn) btn.disabled = false;
              toast(err?.message || 'Could not delete account', true);
            }
          });
          document.getElementById('btn-profile-avatar-change')?.addEventListener('click', () => {
            document.getElementById('profile-avatar-file')?.click();
          });
          document.getElementById('profile-avatar-file')?.addEventListener('change', async (e) => {
            const file = e.target?.files?.[0];
            e.target.value = '';
            if (!file) return;
            try {
              await uploadAccountAvatarFile(file);
              if (haloMe) {
                /* keep avatar on tenant object used by this page */
              }
              openProfileSection('general');
            } catch (err) {
              toast(err?.message || 'Upload failed', true);
            }
          });
          const themeBtn = document.getElementById('btn-theme-toggle');
          if (themeBtn) {
            themeBtn.onclick = () => {
              const next = getHaloTheme() === 'light' ? 'dark' : 'light';
              applyHaloTheme(next);
              toast(next === 'light' ? 'Light theme on' : 'Dark theme on');
            };
          }
          bindOutreachControls();
          const reviveEl = document.getElementById('set-lost-revive');
          if (reviveEl) {
            reviveEl.addEventListener('change', async () => {
              const on = reviveEl.checked;
              try {
                const data = await api('/api/settings', {
                  method: 'POST',
                  body: JSON.stringify({ lostReviveEnabled: on }),
                });
                if (data?.settings) settings = data.settings;
                toast(on ? 'Lost leads will re-enter the flow' : 'Lost leads stay Lost');
              } catch (err) {
                reviveEl.checked = !on;
                toast(err.message || 'Could not save', true);
              }
            });
          }
          return;
        }
        const billingBody = billingPlansMarkup({ status, leads, limit, trialEnded });
        const body =
          section === 'billing'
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
          ${tileBtn('general', 'Settings', ICONS.general, 'Account, theme, and outreach defaults')}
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
  const who =
    m.author === 'support' ? 'You (support)' : m.author === 'bot' ? 'HALO Help (FAQ bot)' : 'User';
  const cls = m.author === 'user' ? 'user' : m.author === 'bot' ? 'support bot' : 'support';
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

  const groupsHtml = groupNames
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

  const apiTokenCard = `
    <section class="integ-section halo-api-token-card" data-group="Halo API">
      <div class="integ-section-head">
        <span class="integ-section-left">
          <span class="integ-group-title">Halo API</span>
          <span class="muted integ-count">AI agents</span>
        </span>
      </div>
      <div class="integ-body">
        <p class="muted" style="margin:0 0 12px;line-height:1.45">
          Personal Bearer token for Cursor, Claude, Antigravity, and similar tools.
          Scoped to <code>/api/v1</code> only — CRM leads and safe cabinet switches.
          Cannot touch infrastructure, secrets, or other cabinets. Actions appear in this CRM.
        </p>
        <div id="halo-api-token-status" class="muted">Loading…</div>
        <div class="row section-actions" style="margin-top:12px;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn primary" id="btn-halo-api-mint">Generate token</button>
          <button type="button" class="btn ghost" id="btn-halo-api-revoke" hidden>Revoke</button>
          <button type="button" class="btn ghost" id="btn-halo-api-copy" hidden>Copy token</button>
        </div>
        <pre id="halo-api-token-once" class="halo-api-token-once hidden" aria-live="polite"></pre>
        <p class="hint" style="margin-top:10px">Docs: <code>GET /api/v1</code> with <code>Authorization: Bearer …</code></p>
      </div>
    </section>`;

  return groupsHtml + apiTokenCard;
}


async function wireHaloApiTokenUi(root) {
  const statusEl = root.querySelector('#halo-api-token-status');
  const onceEl = root.querySelector('#halo-api-token-once');
  const mintBtn = root.querySelector('#btn-halo-api-mint');
  const revokeBtn = root.querySelector('#btn-halo-api-revoke');
  const copyBtn = root.querySelector('#btn-halo-api-copy');
  if (!statusEl || !mintBtn) return;
  let lastToken = '';
  const paint = async () => {
    try {
      const st = await api('/api/cabinet/api-token');
      if (st.configured) {
        statusEl.innerHTML = `Active · <code>${escapeHtml(st.prefix || 'halo_v1.…')}</code>${st.createdAt ? ` · created ${escapeHtml(st.createdAt)}` : ''}`;
        if (revokeBtn) revokeBtn.hidden = false;
      } else {
        statusEl.textContent = 'No token yet — generate one to connect an AI agent.';
        if (revokeBtn) revokeBtn.hidden = true;
        if (copyBtn) copyBtn.hidden = true;
        lastToken = '';
      }
    } catch (e) {
      statusEl.textContent = e.message || 'Could not load token status';
    }
  };
  mintBtn.onclick = async () => {
    if (statusEl.textContent.includes('Active') && !confirm('Replace the existing API token? Agents using the old one will stop working.')) return;
    mintBtn.disabled = true;
    try {
      const data = await api('/api/cabinet/api-token', { method: 'POST', body: '{}' });
      lastToken = data.token || '';
      if (onceEl) {
        onceEl.classList.remove('hidden');
        onceEl.textContent = lastToken;
      }
      if (copyBtn) copyBtn.hidden = !lastToken;
      toast(data.warning || 'Token created — copy it now');
      await paint();
    } catch (e) {
      toast(e.message || 'Generate failed', true);
    } finally {
      mintBtn.disabled = false;
    }
  };
  if (revokeBtn) {
    revokeBtn.onclick = async () => {
      if (!confirm('Revoke this Halo API token?')) return;
      try {
        await api('/api/cabinet/api-token', { method: 'DELETE' });
        if (onceEl) {
          onceEl.textContent = '';
          onceEl.classList.add('hidden');
        }
        lastToken = '';
        if (copyBtn) copyBtn.hidden = true;
        toast('API token revoked');
        await paint();
      } catch (e) {
        toast(e.message || 'Revoke failed', true);
      }
    };
  }
  if (copyBtn) {
    copyBtn.onclick = async () => {
      if (!lastToken) {
        toast('Generate a new token to copy — the full value is shown only once', true);
        return;
      }
      try {
        await navigator.clipboard.writeText(lastToken);
        toast('Copied');
      } catch (e) {
        toast(e.message || 'Copy failed', true);
      }
    };
  }
  await paint();
}

function wireIntegrationsUi(root = view) {
  root.querySelector('#btn-supabase-connect-open')?.addEventListener('click', () => {
    if (root.querySelector('#btn-supabase-connect-open')?.disabled) return;
    window.HaloSupabaseConnect?.openConnect();
  });

  void wireHaloApiTokenUi(root);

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

  // Outreach controls live in Settings → General (autosaved); also collect if present
  {
    const master = document.getElementById('master');
    const stageA = document.getElementById('stageA');
    const stageB = document.getElementById('stageB');
    if (master) patch.masterEnabled = master.checked;
    if (stageA) patch.stageAEnabled = stageA.checked;
    if (stageB) patch.stageBEnabled = stageB.checked;
    const av = document.getElementById('stageAValue');
    const au = document.getElementById('stageAUnit');
    if (av && au) {
      patch.stageAIntervalValue = av.value;
      patch.stageAIntervalUnit = au.value;
    }
    const sd = document.getElementById('silenceDays');
    const sw = document.getElementById('silenceWeekends');
    if (sd) patch.silenceBusinessDays = sd.value;
    if (sw) patch.silenceSkipWeekends = sw.checked;
  }

  if (page === 'brain' || page === 'brain-sales') {
    const booking = ensureBrainBookingDraft();
    if (page === 'brain') snapshotOutcomeFormIntoBrain();
    const outcomeVal =
      normalizeBrainOutcomeId(document.getElementById('brain-outcome')?.value) ||
      normalizeBrainOutcomeId(settings.brain?.outcome) ||
      'meeting';
    if (outcomeVal === 'meeting' && !validateBookingClient(booking).ok) {
      toast('Complete Book a meeting availability for every weekday first', true);
      if (page === 'brain') openBookCallSettingsModal({ activateOnSave: true });
      return null;
    }
    let userPrompt =
      page === 'brain'
        ? document.getElementById('brain-user-prompt')?.value ?? settings.brain?.userPrompt ?? ''
        : settings.brain?.userPrompt ?? '';
    if (String(userPrompt).trim() === MASTER_HELP_CMD) userPrompt = '';
    patch.brain = {
      userPrompt,
      portrait: collectPortraitFromDom(),
      linkedInSearch:
        page === 'brain-sales' ? collectLinkedInSearchFromDom() : settings.brain?.linkedInSearch,
      outcome: outcomeVal,
      conversion: settings.brain?.conversion,
      qualification: settings.brain?.qualification,
      insight: settings.brain?.insight,
      introduction: settings.brain?.introduction,
      custom: settings.brain?.custom,
      searchUrlOverride: '',
      booking,
      smartTiming:
        page === 'brain-sales'
          ? {
              enabled: document.getElementById('smartTimingEnabled')?.checked === true,
              windowStart: Number(document.getElementById('smartTimingWindowStart')?.value ?? 9),
              windowEnd: Number(document.getElementById('smartTimingWindowEnd')?.value ?? 17),
            }
          : settings.brain?.smartTiming || { enabled: false, windowStart: 9, windowEnd: 17 },
    };
    if (page === 'brain') {
      const ba = document.getElementById('brainAnalysis');
      if (ba) patch.brainAnalysisEnabled = ba.checked;
      const bv = document.getElementById('brainIntervalValue');
      if (bv) {
        patch.brainAnalysisIntervalValue = String(Math.max(1, Number(bv.value) || 7));
        patch.brainAnalysisIntervalUnit = 'days';
      }
      if (outcomeVal === 'meeting') {
        const meetUrl = String(
          document.getElementById('outcome-book-meet')?.value ?? settings.googleCalendar?.meetUrl ?? ''
        ).trim();
        patch.integrations.GOOGLE_MEET_URL = meetUrl;
        if (!meetUrl) patch.removeIntegrationKeys.push('GOOGLE_MEET_URL');
      }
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

  if (page === 'x') {
    const ch = document.getElementById('ch-x');
    if (ch) patch.channels.x = ch.checked;
  }
  if (page === 'telegram') {
    const ch = document.getElementById('ch-telegram');
    if (ch) patch.channels.telegram = ch.checked;
  }
  if (page === 'whatsapp') {
    const ch = document.getElementById('ch-whatsapp');
    if (ch) patch.channels.whatsapp = ch.checked;
  }
  if (page === 'email' || page === 'gmail' || page === 'outlook') {
    const ch = document.getElementById('ch-email');
    if (ch) patch.channels.email = ch.checked;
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

function isCampaignRunning() {
  // Messaging is tied to Activate/Pause (stage B), not the old Master = A∧B.
  return Boolean(settings?.stageB?.enabled);
}

function pageNeedsManualSave() {
  return page === 'brain' || page === 'brain-sales' || page === 'profile';
}

function formatCampaignRemaining(remainingMs) {
  const ms = Number(remainingMs);
  if (!Number.isFinite(ms) || ms <= 0) return null;
  if (ms >= 60 * 60 * 1000) {
    const h = Math.max(1, Math.ceil(ms / (60 * 60 * 1000)));
    return `${h}h`;
  }
  const m = Math.max(1, Math.ceil(ms / 60_000));
  return `${m}m`;
}

function campaignRemainingMsNow() {
  const sched = settings?.campaignSchedule;
  if (!sched || sched.phase !== 'running_window') return null;
  if (sched.runUntil) {
    const until = Date.parse(sched.runUntil);
    if (Number.isFinite(until)) return Math.max(0, until - Date.now());
  }
  return Number.isFinite(sched.remainingMs) ? sched.remainingMs : null;
}

let campaignRemainTimer = null;
function ensureCampaignRemainTimer() {
  if (campaignRemainTimer) return;
  campaignRemainTimer = setInterval(() => {
    if (!isCampaignRunning()) return;
    syncCampaignButton();
  }, 15000);
}

function setCampaignPanelOpen(open) {
  const panel = document.getElementById('campaign-panel');
  const btn = document.getElementById('btn-campaign');
  if (!panel || !btn) return;
  const on = !!open;
  panel.classList.toggle('hidden', !on);
  panel.hidden = !on;
  btn.setAttribute('aria-expanded', on ? 'true' : 'false');
  if (on) syncCampaignPanelFields();
}

function syncCampaignPanelFields() {
  const mode =
    document.querySelector('input[name="campaign-mode"]:checked')?.value || 'until_stop';
  const win = document.getElementById('campaign-window-fields');
  const go = document.getElementById('campaign-panel-go');
  const showWin = mode === 'window';
  if (win) {
    win.classList.toggle('hidden', !showWin);
    win.hidden = !showWin;
  }
  const fromMode =
    document.querySelector('input[name="campaign-from"]:checked')?.value || 'now';
  const fromAt = document.getElementById('campaign-from-at');
  if (fromAt) {
    fromAt.disabled = fromMode !== 'later';
    if (fromMode === 'later' && !fromAt.value) {
      const d = new Date(Date.now() + 60 * 60 * 1000);
      fromAt.value = toDatetimeLocalValue(d);
    }
  }
  const untilAt = document.getElementById('campaign-until-at');
  if (untilAt && !untilAt.value) {
    const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
    untilAt.value = toDatetimeLocalValue(d);
  }
  if (go) {
    go.textContent =
      showWin && fromMode === 'later' ? 'Schedule' : 'Start';
  }
  const cancel = document.getElementById('campaign-panel-cancel');
  const scheduled = settings?.campaignSchedule?.phase === 'scheduled';
  if (cancel) {
    cancel.classList.toggle('hidden', !scheduled);
    cancel.hidden = !scheduled;
  }
}

function toDatetimeLocalValue(date) {
  const d = date instanceof Date ? date : new Date(date);
  if (!Number.isFinite(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function datetimeLocalToIso(value) {
  const raw = String(value || '').trim();
  if (!raw) return null;
  const t = Date.parse(raw);
  return Number.isFinite(t) ? new Date(t).toISOString() : null;
}

function syncCampaignButton() {
  const btn = document.getElementById('btn-campaign');
  if (!btn) return;
  const running = isCampaignRunning();
  const sched = settings?.campaignSchedule || {};
  const scheduled = !running && sched.phase === 'scheduled';
  btn.classList.toggle('is-activate', !running);
  btn.classList.toggle('is-pause', running);
  const label = btn.querySelector('.btn-campaign-label');
  if (label && !btn.classList.contains('is-loading')) {
    if (running) {
      const rem = formatCampaignRemaining(campaignRemainingMsNow());
      label.textContent = rem ? `Pause · ${rem}` : 'Pause';
      ensureCampaignRemainTimer();
    } else if (scheduled) {
      label.textContent = 'Scheduled';
    } else {
      label.textContent = 'Activate';
    }
  }
  if (running) {
    const rem = formatCampaignRemaining(campaignRemainingMsNow());
    btn.title = rem
      ? `Pause outreach — auto-pauses in ${rem}`
      : 'Pause outreach — automation stops until you Activate again';
    btn.setAttribute('aria-label', rem ? `Pause outreach, ${rem} left` : 'Pause outreach');
  } else if (scheduled) {
    const when = sched.runFrom ? new Date(sched.runFrom).toLocaleString() : '';
    btn.title = when
      ? `Scheduled to start ${when} — click to change or cancel via Pause after start`
      : 'Outreach is scheduled';
    btn.setAttribute('aria-label', 'Scheduled outreach');
  } else {
    btn.title = 'Activate outreach — choose until pause or a time window';
    btn.setAttribute('aria-label', 'Activate outreach');
  }
}

function updateCampaignChrome() {
  if (!topActions) return;
  const hide = page === 'faq' || page === 'channels' || page === 'messages';
  topActions.classList.toggle('no-campaign', hide);
  const savePage = document.getElementById('btn-save-page');
  if (savePage) {
    const show = !hide && pageNeedsManualSave();
    savePage.hidden = !show;
    savePage.classList.toggle('hidden', !show);
  }
  syncCampaignButton();
}

/** Persist current page fields (Agent / Settings). Used by Save changes. */
async function save({ restart = false } = {}) {
  const savePageBtn = document.getElementById('btn-save-page');
  const campaignBtn = document.getElementById('btn-campaign');
  const loadingBtn = savePageBtn || campaignBtn;
  loadingBtn?.classList.add('is-loading');
  if (savePageBtn) savePageBtn.disabled = true;
  if (campaignBtn) campaignBtn.disabled = true;
  try {
    const patch = collectPatch();
    if (!patch) return;
    const data = await api('/api/settings', { method: 'POST', body: JSON.stringify(patch) });
    settings = data.settings;
    brainBookingDraft = normalizeBookingClient(settings.brain?.booking);
    if (settings.notifications) notifications = settings.notifications;
    updateBell();
    if (restart) {
      try {
        const r = await api('/api/agent/restart', { method: 'POST', body: '{}' });
        toast(
          r.hint ? `Saved — running now. ${r.hint}` : 'Saved — running now.',
          false,
          8000
        );
        refreshNotifications().catch(() => {});
      } catch (e) {
        toast(`Saved — could not force a run: ${e.message}`.slice(0, 160), true, 7000);
      }
    } else toast('Saved — next cycle will use these settings');
    if (page === 'brain' || page === 'brain-sales') {
      refreshGoalHeadline({
        masterPrompt: settings?.brain?.userPrompt,
        outcome: settings?.brain?.outcome,
        immediate: true,
      });
    }
    render();
  } catch (e) {
    toast(e.message, true, 6000);
  } finally {
    loadingBtn?.classList.remove('is-loading');
    if (savePageBtn) savePageBtn.disabled = false;
    if (campaignBtn) campaignBtn.disabled = false;
  }
}

async function activateOutreach(campaignSchedule = { kind: 'until_stop' }) {
  if (settings?.llmRolesConfigured === false) {
    toast(
      'Platform Brain is not ready yet (OpenAI + Gemini + Cohere on the server). Contact WAFFi before activating.',
      true,
      7000
    );
    page = 'profile';
    openProfileTile = 'integrations';
    location.hash = '#profile-integrations';
    openIntegrationGroups.LLM = true;
    render();
    return;
  }
  const btn = document.getElementById('btn-campaign');
  const label = btn?.querySelector('.btn-campaign-label');
  btn?.classList.add('is-loading');
  if (btn) btn.disabled = true;
  if (label) label.textContent = 'Activating…';
  setCampaignPanelOpen(false);
  try {
    const patch = collectPatch();
    if (!patch) return;
    patch.campaignSchedule = campaignSchedule || { kind: 'until_stop' };
    patch._masterSource = true;
    const data = await api('/api/settings', { method: 'POST', body: JSON.stringify(patch) });
    settings = data.settings;
    brainBookingDraft = normalizeBookingClient(settings.brain?.booking);
    if (settings.notifications) notifications = settings.notifications;
    updateBell();
    const plan = data.settings?._campaignSchedulePlan || {};
    if (plan.scheduled) {
      const when = plan.runFrom ? new Date(plan.runFrom).toLocaleString() : 'the scheduled time';
      toast(`Scheduled — outreach will start ${when}. You’ll get a notification.`, false, 7500);
      enqueueLiveTermLine(`Outreach scheduled — starts ${when}`);
      setLiveTermPhaseUi('waiting');
      refreshNotifications().catch(() => {});
      render();
      return;
    }
    try {
      const r = await api('/api/agent/restart', { method: 'POST', body: '{}' });
      const untilHint = plan.runUntil
        ? ` Auto-pauses ${new Date(plan.runUntil).toLocaleString()}.`
        : '';
      toast(
        r.hint
          ? `Activated — running now.${untilHint} Watch the live line + bell. ${r.hint}`
          : `Activated — running now.${untilHint} Watch the live line + notifications bell.`,
        false,
        8000
      );
      enqueueLiveTermLine('Outreach activated — running enabled stages now');
      setLiveTermPhaseUi('busy');
      liveTermLastActivityAt = Date.now();
      refreshNotifications().catch(() => {});
    } catch {
      toast('Activated — outreach is on; the next cycle will run. Watch the live line + bell.', false, 6500);
      enqueueLiveTermLine('Outreach on — waiting for the next cycle');
      setLiveTermPhaseUi('waiting');
    }
    render();
  } catch (e) {
    toast(e.message, true, 6000);
  } finally {
    btn?.classList.remove('is-loading');
    if (btn) btn.disabled = false;
    syncCampaignButton();
  }
}

async function pauseOutreach() {
  const btn = document.getElementById('btn-campaign');
  const label = btn?.querySelector('.btn-campaign-label');
  btn?.classList.add('is-loading');
  if (btn) btn.disabled = true;
  if (label) label.textContent = 'Pausing…';
  setCampaignPanelOpen(false);
  try {
    const ok = await persistSwitches({
      masterEnabled: false,
      stageAEnabled: false,
      stageBEnabled: false,
      _masterSource: true,
      clearCampaignSchedule: true,
    });
    if (!ok) return;
    toast('Paused — outreach stopped. Activate anytime to continue.');
    enqueueLiveTermLine('Paused — outreach stopped until you Activate');
    setLiveTermPhaseUi('paused');
    liveTermLastActivityAt = Date.now();
    render();
  } finally {
    btn?.classList.remove('is-loading');
    if (btn) btn.disabled = false;
    syncCampaignButton();
  }
}

function readCampaignPanelSchedule() {
  const mode =
    document.querySelector('input[name="campaign-mode"]:checked')?.value || 'until_stop';
  if (mode !== 'window') return { kind: 'until_stop' };
  const fromMode =
    document.querySelector('input[name="campaign-from"]:checked')?.value || 'now';
  const untilIso = datetimeLocalToIso(document.getElementById('campaign-until-at')?.value);
  if (!untilIso) {
    toast('Pick an end date and time', true);
    return null;
  }
  if (fromMode === 'now') {
    return { kind: 'window', from: 'now', until: untilIso };
  }
  const fromIso = datetimeLocalToIso(document.getElementById('campaign-from-at')?.value);
  if (!fromIso) {
    toast('Pick a start date and time', true);
    return null;
  }
  return { kind: 'window', from: fromIso, until: untilIso };
}

async function onCampaignPanelGo() {
  const schedule = readCampaignPanelSchedule();
  if (!schedule) return;
  await activateOutreach(schedule);
}

async function onCampaignButtonClick() {
  if (isCampaignRunning()) {
    await pauseOutreach();
    return;
  }
  const panel = document.getElementById('campaign-panel');
  const open = panel && !panel.classList.contains('hidden') && !panel.hidden;
  setCampaignPanelOpen(!open);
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
  updateCampaignChrome();
}

function consumeGmailOAuthQuery() {
  try {
    const u = new URL(window.location.href);
    const gmail = u.searchParams.get('gmail');
    const outlook = u.searchParams.get('outlook');
    if (!gmail && !outlook) return;
    const msg = u.searchParams.get('msg') || '';
    const email = u.searchParams.get('email') || '';
    u.searchParams.delete('gmail');
    u.searchParams.delete('outlook');
    u.searchParams.delete('msg');
    u.searchParams.delete('email');
    history.replaceState({}, '', u.pathname + u.search + u.hash);
    if (gmail === 'connected') {
      toast(email ? `Gmail connected: ${email}` : 'Gmail connected');
      refreshNotifications().catch(() => {});
    } else if (gmail === 'error') {
      toast(msg || 'Google sign-in failed', true);
    }
    if (outlook === 'connected') {
      toast(email ? `Outlook connected: ${email}` : 'Outlook connected');
      refreshNotifications().catch(() => {});
    } else if (outlook === 'error') {
      toast(msg || 'Outlook sign-in failed', true);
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
  document.body.classList.toggle('is-messages-page', page === 'messages');
  renderNav();
  const accountBtn = document.getElementById('btn-account');
  if (accountBtn) {
    accountBtn.classList.toggle('is-active', page === 'profile');
    if (page === 'profile') accountBtn.setAttribute('aria-current', 'page');
    else accountBtn.removeAttribute('aria-current');
  }
  syncAccountAvatarUi();
  setNotifyOpen(notifyOpen);
  updateSaveVisibility();
  if (page === 'dashboard') renderDashboard();
  else if (page === 'crm') renderCrm();
  else if (page === 'messages') void renderMessages();
  else if (page === 'channels') renderChannels();
  else if (page === 'linkedin') renderLinkedIn();
  else if (page === 'instagram') renderInstagram();
  else if (page === 'email') renderEmail('email');
  else if (page === 'gmail') renderEmail('gmail');
  else if (page === 'outlook') renderEmail('outlook');
  else if (page === 'x') renderX();
  else if (page === 'telegram') renderTelegram();
  else if (page === 'whatsapp') renderWhatsApp();
  else if (page === 'integrations') renderIntegrations();
  else if (page === 'profile') renderProfile();
  else if (page === 'brain') renderBrain();
  else if (page === 'brain-sales') renderBrainSales();
  else if (page === 'faq') renderFaq();
  polishUiSelects(document);
}

async function boot() {
  applyHaloTheme(getHaloTheme());
  consumeGmailOAuthQuery();
  document.getElementById('btn-save-page')?.addEventListener('click', () => save({ restart: false }));
  document.getElementById('btn-campaign')?.addEventListener('click', (e) => {
    e.stopPropagation();
    void onCampaignButtonClick();
  });
  document.getElementById('campaign-panel-close')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setCampaignPanelOpen(false);
  });
  document.getElementById('campaign-panel-go')?.addEventListener('click', (e) => {
    e.stopPropagation();
    void onCampaignPanelGo();
  });
  document.getElementById('campaign-panel-cancel')?.addEventListener('click', async (e) => {
    e.stopPropagation();
    const ok = await persistSwitches({
      masterEnabled: false,
      stageAEnabled: false,
      stageBEnabled: false,
      _masterSource: true,
      clearCampaignSchedule: true,
    });
    if (!ok) return;
    setCampaignPanelOpen(false);
    toast('Schedule cancelled');
    enqueueLiveTermLine('Scheduled activate cancelled');
    render();
  });
  document.getElementById('campaign-panel')?.addEventListener('click', (e) => e.stopPropagation());
  document.querySelectorAll('input[name="campaign-mode"], input[name="campaign-from"]').forEach((el) => {
    el.addEventListener('change', () => syncCampaignPanelFields());
  });
  document.addEventListener('click', (e) => {
    const wrap = document.getElementById('campaign-wrap');
    if (!wrap || wrap.contains(e.target)) return;
    setCampaignPanelOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setCampaignPanelOpen(false);
  });
  document.getElementById('btn-account')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setAccountMenuOpen(!accountMenuOpen);
  });
  document.getElementById('account-menu')?.addEventListener('click', (e) => e.stopPropagation());
  document.querySelectorAll('[data-account-action]').forEach((el) => {
    el.addEventListener('click', async () => {
      const action = el.getAttribute('data-account-action');
      if (action === 'notifications') {
        setAccountMenuOpen(false);
        setNotifyOpen(true);
        return;
      }
      if (action === 'general' || action === 'integrations' || action === 'billing' || action === 'admin') {
        openProfileFromAccount(action);
        return;
      }
      if (action === 'logout') {
        setAccountMenuOpen(false);
        await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
        location.href = '/dashboard/login';
      }
    });
  });
  document.addEventListener('click', () => setAccountMenuOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setAccountMenuOpen(false);
  });
  if (notifyBackdrop) notifyBackdrop.onclick = () => setNotifyOpen(false);
  const closeBtn = document.getElementById('btn-notify-close');
  if (closeBtn) closeBtn.onclick = () => setNotifyOpen(false);
  document.getElementById('btn-support-close')?.addEventListener('click', () => closeSupportChat());
  supportBackdrop?.addEventListener('click', () => closeSupportChat());
  bindSupportFabHover();
  supportFab?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (supportOpen) {
      closeSupportChat();
      return;
    }
    // Desktop: hover already reveals FAQ/Chat. Click keeps toggle for touch / keyboard.
    toggleSupportFabMenu();
  });
  supportFabFaqBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    goFaqFromSupportFab();
  });
  supportFabChatBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    pulseSupportFab();
    openSupportChat();
  });
  document.addEventListener('click', (e) => {
    if (!supportFabMenuOpen) return;
    if (supportFabWrap?.contains(e.target)) return;
    setSupportFabMenuOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && supportFabMenuOpen) setSupportFabMenuOpen(false);
  });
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
  bindSidebarCollapse();
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setNavOpen(false);
      setNotifyOpen(false);
      closeSupportChat();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setNavOpen(false);
    syncSidebarCollapseUi();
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
    syncChannelOrderFromSettings(settings);
    // First visit: push local order to server if cabinet has none yet.
    if (!Array.isArray(settings.channelContactOrder) || !settings.channelContactOrder.length) {
      void persistChannelNavOrderToServer(readChannelNavOrder());
    }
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
        if (haloMe && me.isWaffiAdmin) haloMe.isWaffiAdmin = true;
        syncAccountAvatarUi();
        setSupportFabUnread(me.tenant?.userUnreadSupport === true);
        if (haloMe?.workspaceId) {
          const want = `/dashboard/${encodeURIComponent(haloMe.workspaceId)}`;
          if (location.pathname !== want) {
            history.replaceState(null, '', want + location.search + location.hash);
          }
        }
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
    // OAuth / repair deep-links use ?page=outlook|gmail|linkedin — apply once, then strip
    // so a normal reload does not stick on that channel forever.
    const pageParam = new URLSearchParams(location.search).get('page');
    if (pageParam && NAV.some((n) => n.id === pageParam)) page = pageParam;
    try {
      const u = new URL(window.location.href);
      if (u.searchParams.has('page')) {
        u.searchParams.delete('page');
        const q = u.searchParams.toString();
        history.replaceState({}, '', u.pathname + (q ? `?${q}` : '') + u.hash);
      }
    } catch {
      /* ignore */
    }
    render();
    startLiveTerminal();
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

/** Bridge for the interactive first-run setup guide (onboarding.js). */
window.HaloSetupGuide = {
  getSettings: () => settings,
  goalHeadline: () =>
    String(settings?.brain?.goalHeadline || '')
      .replace(/\s+/g, ' ')
      .trim(),
  storeUrl: HALO_CHROME_STORE_URL,
  extensionInstalled: () => haloExtensionInstalled(),
  openExtension: (platform) => openHaloExtension(platform),
  toast: (msg, err = false, ms = 3200) => toast(msg, err, ms),
  /**
   * In-tile Manual login from the setup guide (LinkedIn).
   * Challenges (captcha / PIN / app approve) reuse the existing popup modal.
   */
  async startLinkedInManualLogin({ username, password, statusEl, loadingBtn } = {}) {
    const user = String(username || '').trim();
    const pass = String(password || '');
    if (!user || !pass) throw new Error('Enter email/phone and password.');
    if (window.__haloLiGuideLoginBusy) {
      throw new Error('Sign in already in progress…');
    }
    window.__haloLiGuideLoginBusy = true;
    linkedInChallengeAlerted = false;
    linkedInCaptchaUserChecked = false;
    linkedInLoginPollGen += 1;
    if (linkedInLoginPoll) {
      clearTimeout(linkedInLoginPoll);
      linkedInLoginPoll = null;
    }
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
    ensureLinkedInCaptchaModalOnBody();
    bindLinkedInCaptchaNativeControls(() => linkedInActiveRepairToken);
    if (loadingBtn) {
      loadingBtn.disabled = true;
      loadingBtn.classList.add('is-loading');
    }
    if (statusEl) statusEl.textContent = 'Starting remote Chromium…';
    try {
      const res = await api('/api/linkedin/session/login', {
        method: 'POST',
        body: JSON.stringify({ username: user, password: pass }),
      });
      linkedInActiveRepairToken = res.token || '';
      if (statusEl) statusEl.textContent = 'Signing in on remote Chromium…';
      const fallback = document.getElementById('li-captcha-repair-fallback');
      if (fallback && linkedInActiveRepairToken) {
        fallback.href = `/repair.html?token=${encodeURIComponent(linkedInActiveRepairToken)}`;
      }
      pollLinkedInLogin(res.token, { statusEl, loadingBtn, bannerEl: null, repairLink: null }, { fromGuide: true });
      return { token: res.token || '' };
    } catch (err) {
      const raw = String(err?.message || err || '');
      if (/Invalid repair token/i.test(raw)) {
        const tip = 'Sign-in did not start — press Sign in again.';
        if (statusEl) statusEl.textContent = tip;
        throw new Error(tip);
      }
      throw err;
    } finally {
      window.__haloLiGuideLoginBusy = false;
    }
  },
  /** After soft-dock from setup guide — land on the channel connect UI. */
  focusConnect(channelId, method) {
    const id = String(channelId || '').toLowerCase();
    const m = String(method || '').toLowerCase();
    const allowed = new Set(['linkedin', 'instagram', 'x', 'gmail', 'outlook', 'telegram', 'whatsapp']);
    if (!allowed.has(id)) return;
    page = id;
    setNavOpen(false);
    setNotifyOpen(false);
    render();
    requestAnimationFrame(() => {
      const selectors =
        m === 'password'
          ? ['#li-signin-btn', '#x-signin-btn', '#li-login-email', '#x-login-email', 'input[type="password"]']
          : m === 'phone'
            ? ['#tg-phone', '#tg-start', 'input[type="tel"]']
            : m === 'qr'
              ? ['#wa-start', '#wa-show-phone-code', '#wa-qr']
              : [];
      for (const sel of selectors) {
        const el = document.querySelector(sel);
        if (el) {
          try {
            el.scrollIntoView({ block: 'center', behavior: 'smooth' });
          } catch {
            /* ignore */
          }
          if (typeof el.focus === 'function' && el.tabIndex !== -1) {
            try {
              el.focus({ preventScroll: true });
            } catch {
              try {
                el.focus();
              } catch {
                /* ignore */
              }
            }
          }
          break;
        }
      }
    });
  },
  async refreshSettings() {
    const data = await api('/api/settings');
    settings = data.settings;
    syncCampaignButton();
    return settings;
  },
  openChannel(id) {
    const allowed = new Set(['linkedin', 'instagram', 'x', 'gmail', 'outlook', 'email', 'telegram', 'whatsapp', 'channels']);
    if (!allowed.has(id)) return;
    page = id;
    setNavOpen(false);
    setNotifyOpen(false);
    render();
  },
  async savePatch(patch) {
    const data = await api('/api/settings', { method: 'POST', body: JSON.stringify(patch || {}) });
    settings = data.settings;
    brainBookingDraft = normalizeBookingClient(settings.brain?.booking);
    syncCampaignButton();
    return settings;
  },
  /** Outcome detail markup reused from Agent (meeting schedule, conversion fields, …). */
  outcomeBodyHtml(outcomeId) {
    return brainOutcomeBodyHtml(outcomeId, settings.brain || {});
  },
  snapshotOutcome() {
    snapshotOutcomeFormIntoBrain();
    return settings.brain || {};
  },
  wireOutcomeBody() {
    wireOutcomeBodyControls();
    const body = outcomeBodyHost();
    if (body) polishUiSelects(body);
  },
  async helpWrite(brief) {
    return api('/api/brain/help-write', {
      method: 'POST',
      body: JSON.stringify({ brief: String(brief || '') }),
    });
  },
  refreshGoalHeadline(opts) {
    refreshGoalHeadline(opts || {});
  },
  /** Full-color channel marks used across the dashboard (for setup guide rows). */
  channelIconSvg(id) {
    const key = String(id || '').toLowerCase();
    if (key === 'linkedin') return ICONS.linkedin;
    if (key === 'instagram') return ICONS.instagram;
    if (key === 'x') return ICONS.x;
    if (key === 'telegram') return ICONS.telegram;
    if (key === 'whatsapp') return ICONS.whatsapp;
    if (key === 'gmail') return ICONS.gmail || ICONS.email;
    if (key === 'email') return ICONS.email;
    if (key === 'outlook') return ICONS.outlook;
    return '';
  },
  /** Activate without depending on the current page's collectPatch(). Accepts campaignSchedule fork. */
  async activate(campaignSchedule = { kind: 'until_stop' }) {
    if (settings?.llmRolesConfigured === false) {
      const err = new Error('Platform Brain is not ready yet — contact WAFFi.');
      err.code = 'LLM_KEYS';
      throw err;
    }
    const schedule =
      campaignSchedule && typeof campaignSchedule === 'object'
        ? campaignSchedule
        : { kind: 'until_stop' };
    const data = await api('/api/settings', {
      method: 'POST',
      body: JSON.stringify({
        campaignSchedule: schedule,
        _masterSource: true,
      }),
    });
    settings = data.settings;
    brainBookingDraft = normalizeBookingClient(settings.brain?.booking);
    syncCampaignButton();
    const plan = data.settings?._campaignSchedulePlan || {};
    if (plan.scheduled) {
      const when = plan.runFrom ? new Date(plan.runFrom).toLocaleString() : 'the scheduled time';
      toast(`Scheduled — outreach will start ${when}.`, false, 7500);
      enqueueLiveTermLine(`Outreach scheduled — starts ${when}`);
      setLiveTermPhaseUi('waiting');
      refreshNotifications().catch(() => {});
      return settings;
    }
    const untilHint = plan.runUntil
      ? ` Auto-pauses ${new Date(plan.runUntil).toLocaleString()}.`
      : '';
    try {
      await api('/api/agent/restart', { method: 'POST', body: '{}' });
      toast(`Activated — running now.${untilHint}`, false, 7000);
      enqueueLiveTermLine('Outreach activated — running enabled stages now');
      setLiveTermPhaseUi('busy');
      liveTermLastActivityAt = Date.now();
      refreshNotifications().catch(() => {});
    } catch {
      toast(`Activated — next cycle will run.${untilHint}`, false, 6500);
      enqueueLiveTermLine('Outreach on — waiting for the next cycle');
      setLiveTermPhaseUi('waiting');
    }
    return settings;
  },
  isRunning: () => isCampaignRunning(),
};

boot();
