/** HALO first-run setup guide — Outcome → Master → Audience → Channels → Activate */
(function () {
  const STORAGE_KEY = 'halo_setup_guide_dismissed';
  const MASTER_HELP_CMD = '/help me write';
  const EXT_CHANNELS = new Set(['linkedin', 'instagram', 'x']);
  const STORE_FALLBACK =
    'https://chromewebstore.google.com/detail/cgbjcifpmebahlljeahogglleianiemh/preview?hl=ru&authuser=0';

  /* Keep audience chips compact — must fit the guide card without scrolling. */
  const GUIDE_ROLES = ['Founder', 'CEO', 'Agency owner', 'Coach', 'Consultant', 'Operator', 'Creator'];
  const GUIDE_INDUSTRIES = [
    'SaaS',
    'Agency',
    'Coaching / Consulting',
    'E-commerce',
    'Real estate',
    'Professional services',
  ];
  const GUIDE_REGIONS = ['USA', 'Canada', 'UK', 'Europe', 'North America', 'Remote', 'Global'];
  const GUIDE_COMPANY_SIZE = [
    { id: 'solo', label: 'Solo' },
    { id: '2_10', label: '2–10' },
    { id: '11_50', label: '11–50' },
    { id: '51_200', label: '51–200' },
    { id: '200_plus', label: '200+' },
  ];
  const GUIDE_DECISION_MAKER = ['Founder', 'CEO', 'Marketing lead', 'Ops / COO', 'Product lead'];
  const GUIDE_URGENCY = [
    { id: 'exploring', label: 'Exploring' },
    { id: 'active', label: 'Active project' },
    { id: 'asap', label: 'ASAP' },
  ];
  const GUIDE_PAIN_POINTS = [
    'Low leads',
    'Manual admin',
    'No website',
    'Outdated site',
    'Need app / dashboard',
    'Unclear offer',
  ];
  const GUIDE_OUTCOMES = [
    { id: 'meeting', label: 'Book a meeting', hint: 'Slots & calendar' },
    { id: 'conversion', label: 'Get a yes', hint: 'CTA / offer' },
    { id: 'qualification', label: 'Qualify the lead', hint: 'Checklist' },
    { id: 'insight', label: 'Learn from them', hint: 'Topics' },
    { id: 'introduction', label: 'Get an intro', hint: 'Who you want' },
  ];
  /** Manual login kind per channel (password / phone / QR under one Manual chip). */
  const MANUAL_KIND = {
    linkedin: 'password',
    x: 'password',
    telegram: 'phone',
    whatsapp: 'qr',
  };

  const GUIDE_CHANNELS = [
    { id: 'linkedin', label: 'LinkedIn', page: 'linkedin', icon: 'in', methods: ['manual', 'extension'] },
    { id: 'instagram', label: 'Instagram', page: 'instagram', icon: 'ig', methods: ['extension'] },
    { id: 'x', label: 'X', page: 'x', icon: 'x', methods: ['manual', 'extension'] },
    { id: 'gmail', label: 'Gmail', page: 'gmail', icon: 'em', methods: ['oauth'] },
    { id: 'outlook', label: 'Outlook', page: 'outlook', icon: 'ol', methods: ['oauth'] },
    { id: 'telegram', label: 'Telegram', page: 'telegram', icon: 'tg', methods: ['manual'] },
    { id: 'whatsapp', label: 'WhatsApp', page: 'whatsapp', icon: 'wa', methods: ['manual'] },
  ];

  /** Monochrome Google "G" for the Extension chip (inherits button color). */
  const GOOGLE_G_MONO =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" opacity=".85"/><path fill="currentColor" d="M5.84 14.09A6.97 6.97 0 0 1 5.48 12c0-.72.13-1.43.36-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.39l3.66-2.84z" opacity=".7"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" opacity=".55"/></svg>';

  /** Monochrome login mark for the Manual chip. */
  const LOGIN_MONO =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10.5 3.75a.75.75 0 0 1 .75-.75h7A2.75 2.75 0 0 1 21 5.75v12.5A2.75 2.75 0 0 1 18.25 21h-7a.75.75 0 0 1 0-1.5h7c.69 0 1.25-.56 1.25-1.25V5.75c0-.69-.56-1.25-1.25-1.25h-7a.75.75 0 0 1-.75-.75z"/><path fill="currentColor" d="M3.22 12.53a.75.75 0 0 1 0-1.06l3.5-3.5a.75.75 0 1 1 1.06 1.06L5.81 11.25H14.5a.75.75 0 0 1 0 1.5H5.81l1.97 1.97a.75.75 0 1 1-1.06 1.06l-3.5-3.5z"/></svg>';

  const METHOD_META = {
    manual: {
      title: 'Connect manually in this tile',
      label: 'Manual',
      svg: LOGIN_MONO,
    },
    password: {
      title: 'Sign in with email & password on the VPS',
      label: 'Password',
      svg: LOGIN_MONO,
    },
    extension: {
      title: 'Sync session via HALO Chrome extension',
      label: 'Extension',
      svg: GOOGLE_G_MONO,
    },
    oauth: {
      title: 'Connect with OAuth',
      label: 'OAuth',
      svg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.9V19h-2v-2.1A6 6 0 0 1 6.1 13H4v-2h2.1A6 6 0 0 1 11 4.1V2h2v2.1A6 6 0 0 1 17.9 11H20v2h-2.1A6 6 0 0 1 13 16.9zM12 8a4 4 0 1 0 4 4 4 4 0 0 0-4-4z"/></svg>',
    },
    phone: {
      title: 'Sign in with phone number',
      label: 'Phone',
      svg: LOGIN_MONO,
    },
    qr: {
      title: 'Link with QR or phone code',
      label: 'QR',
      svg: LOGIN_MONO,
    },
  };

  const CONNECTED_HTML =
    '<span class="ob-ch-done" title="Connected" aria-label="Connected"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.2 16.6 4.8 12.2l1.4-1.4 3 3 8-8 1.4 1.4z"/></svg></span>';

  const STEPS = [
    { id: 'outcome', kicker: '1 · Goal', title: 'Pick your outcome', highlight: 'outcome' },
    { id: 'master', kicker: '2 · Voice', title: 'Master prompt', highlight: 'Master' },
    { id: 'audience', kicker: '3 · Audience', title: 'Who to find', highlight: 'find' },
    { id: 'channels', kicker: '4 · Channels', title: 'Connect channels', highlight: 'channels' },
    { id: 'summary', kicker: '5 · Go live', title: 'Launch', highlight: 'Launch' },
  ];

  const TIPS = {
    outcome: { tone: 'outcome', line: '' },
    master: { tone: 'master', line: 'Who you are. What you sell. What never to say.' },
    audience: { tone: 'audience', line: 'People worth a first note — not a wider net.' },
    channels: { tone: 'channels', line: 'One live inbox is enough to start. Add more later.' },
    launch: { tone: 'launch', line: '' },
  };

  let step = 0;
  let open = false;
  let dismissing = false;
  let docked = false;
  let channelPoll = null;
  let persistQueue = Promise.resolve();
  let skipBtn;
  let draft = {
    outcome: 'conversion',
    userPrompt: '',
    roles: [],
    industries: [],
    regions: [],
    companySize: '',
    decisionMaker: [],
    stage: '',
    budget: '',
    urgency: '',
    painPoints: [],
    linkedinSignals: [],
    need: '',
    greenFlags: '',
    channels: { linkedin: true },
    _hydrated: false,
  };

  let root,
    backdrop,
    card,
    kickerEl,
    titleEl,
    dotsEl,
    nextBtn,
    backBtn,
    closeBtn,
    plane,
    progressEl,
    interactiveEl,
    errorEl,
    dock,
    dockResume;

  function wait(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function bridge() {
    return window.HaloSetupGuide || null;
  }

  function settingsSnap() {
    return bridge()?.getSettings?.() || null;
  }

  function storeUrl() {
    return bridge()?.storeUrl || STORE_FALLBACK;
  }

  function channelConnected(id, s) {
    if (!s) return false;
    if (id === 'linkedin') return s.linkedinSessionOk === true;
    if (id === 'instagram') return s.igSessionOk === true || s.instagram?.sessionOk === true;
    if (id === 'x') return s.xSessionOk === true || s.x?.sessionOk === true;
    if (id === 'gmail') return Boolean(s.gmail?.connected);
    if (id === 'outlook') return Boolean(s.outlook?.connected);
    if (id === 'email') return Boolean(s.gmail?.connected || s.outlook?.connected);
    if (id === 'telegram') return Boolean(s.telegram?.sessionOk || s.channels?.telegram);
    if (id === 'whatsapp') return Boolean(s.whatsapp?.sessionOk || s.channels?.whatsapp);
    return false;
  }

  /** Fingerprint so a re-sync of an already-green channel still triggers the ✓ blink. */
  function channelSessionStamp(id, s) {
    if (!s) return '';
    const ok = channelConnected(id, s) ? '1' : '0';
    if (id === 'linkedin') {
      return `${ok}:${s.session?.updatedAt || s.linkedin?.session?.updatedAt || ''}`;
    }
    if (id === 'instagram') {
      return `${ok}:${s.igSession?.updatedAt || s.instagram?.session?.updatedAt || ''}`;
    }
    if (id === 'x') {
      return `${ok}:${s.xSession?.updatedAt || s.x?.session?.updatedAt || ''}`;
    }
    if (id === 'gmail') return `${ok}:${s.gmail?.email || s.gmail?.updatedAt || ''}`;
    if (id === 'outlook') return `${ok}:${s.outlook?.email || s.outlook?.updatedAt || ''}`;
    if (id === 'telegram') return `${ok}:${s.telegram?.status || s.telegram?.session?.updatedAt || ''}`;
    if (id === 'whatsapp') return `${ok}:${s.whatsapp?.status || s.whatsapp?.session?.updatedAt || ''}`;
    return ok;
  }

  /** channelId → stamp at the moment the user started a connect/sync attempt */
  const awaitingBlink = new Map();

  function armConnectedBlink(chId) {
    const id = String(chId || '').trim();
    if (!id) return;
    awaitingBlink.set(id, channelSessionStamp(id, settingsSnap()));
  }

  function anyConnected(s) {
    return GUIDE_CHANNELS.some((ch) => channelConnected(ch.id, s));
  }

  function showError(msg) {
    if (!errorEl) return;
    const t = String(msg || '').trim();
    errorEl.textContent = t;
    errorEl.classList.toggle('hidden', !t);
  }

  function tipPanel(key) {
    const tip = TIPS[key];
    if (!tip) return '';
    const line = tip.line
      ? `<p class="ob-tip-line">${escapeHtml(tip.line)}</p>`
      : '';
    return `<aside class="ob-tip ob-tip--${escapeHtml(tip.tone)}" aria-hidden="true">
      <div class="ob-tip-veil"></div>
      ${line}
    </aside>`;
  }

  function channelIcon(ch) {
    const fromDash = bridge()?.channelIconSvg?.(ch.id) || '';
    if (fromDash) {
      return `<span class="ob-ch-ico ob-ch-ico--brand" data-ico="${escapeHtml(ch.icon)}" aria-hidden="true">${fromDash}</span>`;
    }
    return `<span class="ob-ch-ico" data-ico="${escapeHtml(ch.icon)}" aria-hidden="true"></span>`;
  }

  function chipRow(field, options, selected, { multi = true } = {}) {
    const selList = multi
      ? (Array.isArray(selected) ? selected : []).map(String)
      : [selected].filter(Boolean).map(String);
    const sel = new Set(selList);
    return `<div class="ob-chip-row" data-ob-field="${escapeHtml(field)}" data-multi="${multi ? '1' : '0'}">
      ${options
        .map((opt) => {
          const id = typeof opt === 'string' ? opt : String(opt.id || '');
          const label = typeof opt === 'string' ? opt : String(opt.label || opt.id || '');
          const on = sel.has(id);
          return `<button type="button" class="ob-chip${on ? ' is-active' : ''}" data-value="${escapeHtml(id)}" aria-pressed="${on ? 'true' : 'false'}">${escapeHtml(label)}</button>`;
        })
        .join('')}
    </div>`;
  }

  function readChips(field) {
    const row = interactiveEl?.querySelector(`[data-ob-field="${field}"]`);
    if (!row) return [];
    return [...row.querySelectorAll('.ob-chip.is-active')].map((b) => b.dataset.value).filter(Boolean);
  }

  function readChipOne(field) {
    return readChips(field)[0] || '';
  }

  function bindChips() {
    interactiveEl?.querySelectorAll('.ob-chip-row').forEach((row) => {
      const multi = row.dataset.multi !== '0';
      row.querySelectorAll('.ob-chip').forEach((btn) => {
        btn.onclick = () => {
          if (!multi) {
            row.querySelectorAll('.ob-chip.is-active').forEach((el) => {
              if (el === btn) return;
              el.classList.remove('is-active');
              el.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('is-active');
            btn.setAttribute('aria-pressed', 'true');
            return;
          }
          btn.classList.toggle('is-active');
          btn.setAttribute('aria-pressed', btn.classList.contains('is-active') ? 'true' : 'false');
        };
      });
    });
  }

  function renderOutcomePanel(s) {
    const outcome = draft.outcome || s?.brain?.outcome || 'conversion';
    const bodyHtml = bridge()?.outcomeBodyHtml?.(outcome) || '<p class="muted">Pick an outcome</p>';
    // Left = list only; right tip is full-bleed with glass settings on top (no caption)
    return `<div class="ob-split ob-split--tip">
      <div class="ob-pane ob-pane--wide ob-pane--outcome-list">
        <ul class="ob-outcome-list" role="listbox" aria-label="Outcomes">
          ${GUIDE_OUTCOMES.map((o) => {
            const on = o.id === outcome;
            return `<li>
              <button type="button" class="ob-outcome-item${on ? ' is-active' : ''}" data-ob-outcome="${escapeHtml(o.id)}" role="option" aria-selected="${on ? 'true' : 'false'}">
                <span class="ob-outcome-label">${escapeHtml(o.label)}</span>
                <span class="ob-outcome-hint">${escapeHtml(o.hint)}</span>
              </button>
            </li>`;
          }).join('')}
        </ul>
      </div>
      <aside class="ob-tip ob-tip--outcome ob-tip--outcome-live" aria-label="Outcome settings">
        <div class="ob-tip-photo" aria-hidden="true"></div>
        <div class="ob-tip-veil" aria-hidden="true"></div>
        <div class="ob-outcome-glass">
          <div class="ob-outcome-detail" id="ob-outcome-body">${bodyHtml}</div>
        </div>
      </aside>
    </div>`;
  }

  function renderMasterPanel(s) {
    const prompt = draft.userPrompt || s?.brain?.userPrompt || '';
    const empty = !String(prompt).trim();
    return `<div class="ob-split ob-split--tip">
      <div class="ob-pane ob-pane--wide">
        <div class="master-prompt-wrap ob-master-wrap${empty ? ' is-empty' : ''}">
          <div id="ob-master-prompt-hl" class="master-prompt-highlight" aria-hidden="true"></div>
          <div id="ob-master-prompt-ghost" class="master-prompt-ghost${empty ? '' : ' hidden'}" aria-hidden="true"><span class="help-write-ghost-cmd">/help me write</span><span class="help-write-ghost-tab"> Tab</span></div>
          <textarea id="ob-master-prompt" class="textarea-brain master-prompt-input" rows="12" spellcheck="true" title="Master prompt — Tab accepts /help me write, then brief + Enter" placeholder="">${escapeHtml(prompt)}</textarea>
        </div>
      </div>
      ${tipPanel('master')}
    </div>`;
  }

  function renderAudiencePanel() {
    return `<div class="ob-split ob-split--tip">
      <div class="ob-pane ob-pane--wide ob-audience">
        <div class="ob-field-block">
          <span class="field-label">Roles</span>
          ${chipRow('roles', GUIDE_ROLES, draft.roles)}
        </div>
        <div class="ob-field-block">
          <span class="field-label">Industries</span>
          ${chipRow('industries', GUIDE_INDUSTRIES, draft.industries)}
        </div>
        <div class="ob-field-block">
          <span class="field-label">Regions</span>
          ${chipRow('regions', GUIDE_REGIONS, draft.regions)}
        </div>
        <div class="ob-audience-pair">
          <div class="ob-field-block">
            <span class="field-label">Company size</span>
            ${chipRow('companySize', GUIDE_COMPANY_SIZE, draft.companySize, { multi: false })}
          </div>
          <div class="ob-field-block">
            <span class="field-label">Urgency</span>
            ${chipRow('urgency', GUIDE_URGENCY, draft.urgency, { multi: false })}
          </div>
        </div>
        <div class="ob-field-block">
          <span class="field-label">Decision maker</span>
          ${chipRow('decisionMaker', GUIDE_DECISION_MAKER, draft.decisionMaker)}
        </div>
        <div class="ob-field-block">
          <span class="field-label">Pain points</span>
          ${chipRow('painPoints', GUIDE_PAIN_POINTS, draft.painPoints)}
        </div>
      </div>
      ${tipPanel('audience')}
    </div>`;
  }

  /** In-tile Manual login state (LinkedIn password flow first). */
  let manualUi = null; // { channelId, phase: 'login'|'password'|'busy', username }

  function channelMethodButtons(ch) {
    const methods = Array.isArray(ch.methods) ? ch.methods : [];
    return `<span class="ob-ch-actions" role="group" aria-label="Connect ${escapeHtml(ch.label)}">
      ${methods
        .map((method) => {
          const meta = METHOD_META[method] || { title: method, label: method, svg: '' };
          const labeled = method === 'extension' || method === 'manual';
          const cls = labeled ? 'ob-ch-method ob-ch-method--chip' : 'ob-ch-method';
          const labelText = method === 'extension' ? 'Extension' : method === 'manual' ? 'Manual' : '';
          const inner = labeled
            ? `<span class="ob-ch-method-ico" aria-hidden="true">${meta.svg}</span><span class="ob-ch-method-label">${escapeHtml(labelText)}</span>`
            : meta.svg;
          return `<button type="button" class="${cls}" data-ob-ch-connect="${escapeHtml(ch.id)}" data-ob-ch-page="${escapeHtml(ch.page)}" data-ob-ch-method="${escapeHtml(method)}" title="${escapeHtml(meta.title)}" aria-label="${escapeHtml(ch.label)} — ${escapeHtml(meta.label)}">${inner}</button>`;
        })
        .join('')}
    </span>`;
  }

  function supportsInTileManual(chId) {
    return chId === 'linkedin' && MANUAL_KIND[chId] === 'password';
  }

  function manualFormHtml(ch) {
    const phase = manualUi?.phase || 'login';
    const user = manualUi?.username || '';
    const busy = phase === 'busy';
    const cancel =
      '<button type="button" class="ob-ch-manual-cancel" data-ob-manual-cancel title="Back" aria-label="Back to connect options">×</button>';
    if (phase === 'password' || phase === 'busy') {
      return `<span class="ob-ch-trail ob-ch-trail--manual" data-ob-manual-trail="${escapeHtml(ch.id)}">
        <form class="ob-ch-manual" data-ob-manual="${escapeHtml(ch.id)}" data-phase="password" autocomplete="on">
          ${cancel}
          <div class="ob-ch-manual-field">
            <input class="ob-ch-manual-input" name="password" type="password" autocomplete="current-password" placeholder="Password" required ${busy ? 'disabled' : ''} />
            <button type="button" class="ob-ch-manual-pass-toggle" data-ob-pass-toggle aria-label="Show password" title="Show password" ${busy ? 'disabled' : ''}>
              <svg class="eye-open" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" d="M2.7 12s3.4-6.5 9.3-6.5S21.3 12 21.3 12 17.9 18.5 12 18.5 2.7 12 2.7 12Z"/>
                <circle cx="12" cy="12" r="2.85" stroke="currentColor" stroke-width="1.75"/>
              </svg>
              <svg class="eye-off" viewBox="0 0 24 24" fill="none" aria-hidden="true" hidden>
                <path stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" d="M3.2 3.2 20.8 20.8"/>
                <path stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" d="M9.9 5.3A10.2 10.2 0 0 1 12 5.5c5.9 0 9.3 6.5 9.3 6.5a16.7 16.7 0 0 1-3.5 4.1"/>
                <path stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" d="M6.6 6.7C4.2 8.3 2.7 12 2.7 12S6.1 18.5 12 18.5c1.4 0 2.7-.3 3.9-.8"/>
                <path stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" d="M10.4 10.5a2.85 2.85 0 0 0 3.2 3.2"/>
              </svg>
            </button>
            <button type="submit" class="ob-ch-manual-go${busy ? ' is-loading' : ''}" ${busy ? 'disabled' : ''}>
              <span class="ob-ch-manual-spin" aria-hidden="true"></span>
              <span class="ob-ch-manual-go-label">Sign in</span>
            </button>
          </div>
        </form>
        <span class="ob-ch-manual-status" role="status"></span>
      </span>`;
    }
    return `<span class="ob-ch-trail ob-ch-trail--manual" data-ob-manual-trail="${escapeHtml(ch.id)}">
      <form class="ob-ch-manual" data-ob-manual="${escapeHtml(ch.id)}" data-phase="login" autocomplete="on">
        ${cancel}
        <label class="ob-ch-manual-field">
          <input class="ob-ch-manual-input" name="username" type="text" autocomplete="username" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Email or phone" value="${escapeHtml(user)}" required />
          <button type="submit" class="ob-ch-manual-go"><span class="ob-ch-manual-go-label">Next</span></button>
        </label>
      </form>
    </span>`;
  }

  function channelTrailHtml(ch, s) {
    if (channelConnected(ch.id, s)) return `<span class="ob-ch-trail">${CONNECTED_HTML}</span>`;
    if (manualUi?.channelId === ch.id) return manualFormHtml(ch);
    return `<span class="ob-ch-trail">${channelMethodButtons(ch)}</span>`;
  }

  function paintChannelTrail(chId) {
    const ch = GUIDE_CHANNELS.find((c) => c.id === chId);
    if (!ch || !interactiveEl) return;
    const row = interactiveEl.querySelector(`[data-ob-channel="${chId}"]`);
    const trail = row?.querySelector('.ob-ch-trail, [data-ob-manual-trail]');
    if (!row) return;
    row.classList.toggle('is-manual', Boolean(manualUi?.channelId === chId));
    const html = channelTrailHtml(ch, settingsSnap());
    if (trail) trail.outerHTML = html;
    else {
      const name = row.querySelector('.ob-ch-name');
      if (name) name.insertAdjacentHTML('afterend', html);
    }
    if (manualUi?.channelId === chId) bindManualForm(chId);
    else bindChannelConnectButtons();
  }

  function clearManualUi(chId) {
    if (chId && manualUi?.channelId !== chId) return;
    const id = manualUi?.channelId;
    manualUi = null;
    if (id) paintChannelTrail(id);
  }

  function startManualInTile(chId) {
    manualUi = { channelId: chId, phase: 'login', username: '' };
    paintChannelTrail(chId);
    const input = interactiveEl?.querySelector(`[data-ob-manual="${chId}"] input[name="username"]`);
    try {
      input?.focus({ preventScroll: true });
    } catch {
      input?.focus?.();
    }
  }

  function bindManualForm(chId) {
    const form = interactiveEl?.querySelector(`form[data-ob-manual="${chId}"]`);
    if (!form) return;
    const cancel = interactiveEl.querySelector(`[data-ob-manual-trail="${chId}"] [data-ob-manual-cancel]`);
    if (cancel) {
      cancel.onclick = (e) => {
        e.preventDefault();
        clearManualUi(chId);
      };
    }
    const passToggle = form.querySelector('[data-ob-pass-toggle]');
    if (passToggle) {
      passToggle.onclick = (e) => {
        e.preventDefault();
        const input = form.querySelector('input[name="password"]');
        if (!input) return;
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        const open = passToggle.querySelector('.eye-open');
        const off = passToggle.querySelector('.eye-off');
        if (open) open.hidden = show;
        if (off) off.hidden = !show;
        passToggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        passToggle.title = show ? 'Hide password' : 'Show password';
      };
    }
    form.onsubmit = async (e) => {
      e.preventDefault();
      const phase = form.dataset.phase || 'login';
      const statusEl = interactiveEl.querySelector(`[data-ob-manual-trail="${chId}"] .ob-ch-manual-status`);
      if (phase === 'login') {
        const username = String(form.username?.value || '').trim();
        if (!username) {
          if (statusEl) statusEl.textContent = 'Enter email or phone.';
          return;
        }
        manualUi = { channelId: chId, phase: 'password', username };
        paintChannelTrail(chId);
        const pass = interactiveEl?.querySelector(`[data-ob-manual="${chId}"] input[name="password"]`);
        try {
          pass?.focus({ preventScroll: true });
        } catch {
          pass?.focus?.();
        }
        return;
      }

      const password = String(form.password?.value || '');
      const username = String(manualUi?.username || '').trim();
      if (!username || !password) {
        if (statusEl) statusEl.textContent = 'Enter password.';
        return;
      }
      if (chId !== 'linkedin' || !bridge()?.startLinkedInManualLogin) {
        if (statusEl) statusEl.textContent = 'Manual login unavailable — try Extension.';
        return;
      }
      manualUi = { channelId: chId, phase: 'busy', username };
      const go = form.querySelector('.ob-ch-manual-go');
      if (go) {
        go.disabled = true;
        go.classList.add('is-loading');
      }
      form.querySelector('input[name="password"]')?.setAttribute('disabled', 'disabled');
      try {
        await bridge().startLinkedInManualLogin({
          username,
          password,
          statusEl,
          loadingBtn: go,
        });
      } catch (err) {
        const msg = err?.message || String(err);
        if (statusEl) statusEl.textContent = msg;
        bridge()?.toast?.(msg, true);
        manualUi = { channelId: chId, phase: 'password', username };
        paintChannelTrail(chId);
        const status2 = interactiveEl.querySelector(`[data-ob-manual-trail="${chId}"] .ob-ch-manual-status`);
        if (status2) status2.textContent = msg;
      }
    };
  }

  function renderChannelsPanel(s) {
    return `<div class="ob-split ob-split--tip">
      <div class="ob-pane ob-pane--wide">
        <ul class="ob-channel-list">
          ${GUIDE_CHANNELS.map((ch) => {
            const ok = channelConnected(ch.id, s);
            const manual = !ok && manualUi?.channelId === ch.id;
            return `<li class="ob-channel-row${ok ? ' is-connected' : ''}${manual ? ' is-manual' : ''}" data-ob-channel="${escapeHtml(ch.id)}">
              ${channelIcon(ch)}
              <span class="ob-ch-name">${escapeHtml(ch.label)}</span>
              ${channelTrailHtml(ch, s)}
            </li>`;
          }).join('')}
        </ul>
      </div>
      ${tipPanel('channels')}
    </div>`;
  }

  /** Soft blink on the green ✓ for ~3s after a channel just flips connected. */
  function blinkConnectedMark(row) {
    const done = row?.querySelector?.('.ob-ch-done');
    if (!done) return;
    done.classList.remove('is-blink');
    clearTimeout(done._blinkTimer);
    // Double rAF so the browser drops the previous animation before restarting.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        void done.offsetWidth;
        done.classList.add('is-blink');
        done._blinkTimer = setTimeout(() => done.classList.remove('is-blink'), 3000);
      });
    });
  }

  /** Patch only the ✓ / connect chips — no full step re-render (guide stays put). */
  function syncChannelRows() {
    if (!interactiveEl || STEPS[step]?.id !== 'channels') return;
    const s = settingsSnap();
    let rebound = false;
    GUIDE_CHANNELS.forEach((ch) => {
      const row = interactiveEl.querySelector(`[data-ob-channel="${ch.id}"]`);
      if (!row) return;
      const ok = channelConnected(ch.id, s);
      const was = row.classList.contains('is-connected');
      const stamp = channelSessionStamp(ch.id, s);
      const armed = awaitingBlink.has(ch.id);
      const stampChanged = armed && stamp !== awaitingBlink.get(ch.id);
      const justConnected = !was && ok;
      const shouldBlink = ok && (justConnected || stampChanged);
      if (ok && manualUi?.channelId === ch.id) manualUi = null;
      if (ok === was) {
        if (shouldBlink) {
          awaitingBlink.delete(ch.id);
          blinkConnectedMark(row);
        }
        return;
      }
      row.classList.toggle('is-connected', ok);
      row.classList.toggle('is-manual', Boolean(!ok && manualUi?.channelId === ch.id));
      const trail = row.querySelector('.ob-ch-trail, [data-ob-manual-trail]');
      if (trail) {
        trail.outerHTML = channelTrailHtml(ch, s);
        rebound = true;
      }
      if (shouldBlink) {
        awaitingBlink.delete(ch.id);
        blinkConnectedMark(row);
      } else if (!ok) {
        awaitingBlink.delete(ch.id);
      }
    });
    if (rebound) {
      if (manualUi?.channelId) bindManualForm(manualUi.channelId);
      bindChannelConnectButtons();
    }
  }

  function bindChannelConnectButtons() {
    interactiveEl?.querySelectorAll('[data-ob-ch-connect]').forEach((btn) => {
      btn.onclick = () =>
        connectChannel(btn.dataset.obChConnect, btn.dataset.obChPage, btn.dataset.obChMethod);
    });
  }

  function launchGoalTitle(s) {
    const fromBrain = String(s?.brain?.goalHeadline || bridge()?.goalHeadline?.() || '')
      .replace(/\s+/g, ' ')
      .trim();
    if (fromBrain) return fromBrain;
    const outcome = draft.outcome || s?.brain?.outcome || 'conversion';
    return GUIDE_OUTCOMES.find((o) => o.id === outcome)?.label || 'Launch';
  }

  function toDatetimeLocalValue(date) {
    const d = date instanceof Date ? date : new Date(date);
    if (!Number.isFinite(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(
      d.getMinutes()
    )}`;
  }

  function datetimeLocalToIso(value) {
    const raw = String(value || '').trim();
    if (!raw) return null;
    const t = Date.parse(raw);
    return Number.isFinite(t) ? new Date(t).toISOString() : null;
  }

  /** Same fork as topbar Activate: until_stop | timed window. */
  function readObActivateSchedule() {
    const mode =
      interactiveEl?.querySelector('input[name="ob-campaign-mode"]:checked')?.value || 'until_stop';
    if (mode !== 'window') return { kind: 'until_stop' };
    const fromMode =
      interactiveEl?.querySelector('input[name="ob-campaign-from"]:checked')?.value || 'now';
    const untilIso = datetimeLocalToIso(interactiveEl?.querySelector('#ob-campaign-until')?.value);
    if (!untilIso) {
      showError('Pick an end date and time');
      return null;
    }
    if (fromMode === 'now') return { kind: 'window', from: 'now', until: untilIso };
    const fromIso = datetimeLocalToIso(interactiveEl?.querySelector('#ob-campaign-from-at')?.value);
    if (!fromIso) {
      showError('Pick a start date and time');
      return null;
    }
    if (Date.parse(fromIso) >= Date.parse(untilIso)) {
      showError('End time must be after start');
      return null;
    }
    return { kind: 'window', from: fromIso, until: untilIso };
  }

  function syncObActivateForkUi() {
    const mode =
      interactiveEl?.querySelector('input[name="ob-campaign-mode"]:checked')?.value || 'until_stop';
    const win = interactiveEl?.querySelector('#ob-campaign-window');
    const showWin = mode === 'window';
    if (win) {
      win.classList.toggle('hidden', !showWin);
      win.hidden = !showWin;
      win.setAttribute('aria-hidden', showWin ? 'false' : 'true');
    }
    const fromMode =
      interactiveEl?.querySelector('input[name="ob-campaign-from"]:checked')?.value || 'now';
    const fromAt = interactiveEl?.querySelector('#ob-campaign-from-at');
    if (fromAt) {
      fromAt.disabled = fromMode !== 'later';
      if (fromMode === 'later' && !fromAt.value) {
        fromAt.value = toDatetimeLocalValue(new Date(Date.now() + 60 * 60 * 1000));
      }
    }
    const untilAt = interactiveEl?.querySelector('#ob-campaign-until');
    if (untilAt && !untilAt.value) {
      untilAt.value = toDatetimeLocalValue(new Date(Date.now() + 24 * 60 * 60 * 1000));
    }
    const startLabel = showWin && fromMode === 'later' ? 'Schedule' : 'Start';
    if (STEPS[step]?.id === 'summary' && nextBtn && !nextBtn.disabled) {
      nextBtn.textContent = startLabel;
      nextBtn.setAttribute('aria-label', `${startLabel} outreach`);
    }
  }

  function renderSummaryPanel(s) {
    const connected = GUIDE_CHANNELS.filter((ch) => channelConnected(ch.id, s)).map((c) => c.label);
    const prompt = String(draft.userPrompt || s?.brain?.userPrompt || '').trim();
    const hasMaster = prompt.length > 24;
    const hasAudience = draft.roles.length > 0;
    const hasChannel = connected.length > 0;
    const outcome = draft.outcome || s?.brain?.outcome;
    const checks = [
      { ok: Boolean(outcome), label: 'Outcome' },
      { ok: hasMaster, label: 'Master' },
      { ok: hasAudience, label: 'Audience' },
      { ok: hasChannel, label: 'Channel' },
    ];
    const allOk = checks.every((c) => c.ok);
    const goal = launchGoalTitle(s);
    const untilDefault = toDatetimeLocalValue(new Date(Date.now() + 24 * 60 * 60 * 1000));
    return `<div class="ob-split ob-split--tip">
      <div class="ob-pane ob-pane--wide">
        <div class="ob-launch ob-launch--minimal${allOk ? ' is-armed' : ''}">
          <h3 class="ob-launch-goal">${escapeHtml(goal)}</h3>
          <ul class="ob-launch-status" aria-label="Setup checklist">
            ${checks
              .map(
                (c) => `<li class="ob-launch-status-item${c.ok ? ' is-ok' : ''}">
                <span class="ob-launch-status-dot" aria-hidden="true"></span>
                <span>${escapeHtml(c.label)}</span>
              </li>`
              )
              .join('')}
          </ul>
          <div class="ob-activate-schedule">
            <div class="ob-activate-fork" role="radiogroup" aria-label="How long to run outreach">
              <label class="ob-activate-tile">
                <input type="radio" name="ob-campaign-mode" value="until_stop" checked />
                <span class="ob-activate-tile-face">
                  <span class="ob-activate-tile-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M7 5h3.2v14H7V5zm6.8 0H17v14h-3.2V5z"/></svg>
                  </span>
                  <span class="ob-activate-tile-copy">
                    <span class="ob-activate-tile-title">Until I pause</span>
                    <span class="ob-activate-tile-hint">Runs until you hit Pause</span>
                  </span>
                </span>
              </label>
              <label class="ob-activate-tile">
                <input type="radio" name="ob-campaign-mode" value="window" />
                <span class="ob-activate-tile-face">
                  <span class="ob-activate-tile-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M7 3h2v2h6V3h2v2h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2V3zm12 8H5v8h14v-8zm0-2V7H5v2h14z"/></svg>
                  </span>
                  <span class="ob-activate-tile-copy">
                    <span class="ob-activate-tile-title">Time window</span>
                    <span class="ob-activate-tile-hint">Auto-pauses at the end time</span>
                  </span>
                </span>
              </label>
            </div>
            <div id="ob-campaign-window" class="ob-activate-window hidden" hidden aria-hidden="true">
              <div class="ob-activate-field ob-activate-field--from">
                <span class="ob-activate-field-label">From</span>
                <div class="ob-activate-from-row">
                  <label class="ob-activate-chip"><input type="radio" name="ob-campaign-from" value="now" checked /> Now</label>
                  <label class="ob-activate-chip"><input type="radio" name="ob-campaign-from" value="later" /> Later</label>
                </div>
                <input type="datetime-local" id="ob-campaign-from-at" class="ob-activate-dt" disabled />
              </div>
              <div class="ob-activate-field ob-activate-field--until">
                <span class="ob-activate-field-label">Until</span>
                <input type="datetime-local" id="ob-campaign-until" class="ob-activate-dt" value="${escapeHtml(untilDefault)}" />
              </div>
            </div>
          </div>
        </div>
      </div>
      ${tipPanel('launch')}
    </div>`;
  }

  function hydrateDraftFromSettings(s, { force = false } = {}) {
    if (!s) return;
    if (draft._hydrated && !force) return;
    if (s.brain?.outcome) draft.outcome = String(s.brain.outcome);
    if (s.brain?.userPrompt != null) draft.userPrompt = String(s.brain.userPrompt || '');
    const p = s.brain?.portrait || {};
    if (Array.isArray(p.roles) && p.roles.length) draft.roles = p.roles.map(String);
    if (Array.isArray(p.industries) && p.industries.length) draft.industries = p.industries.map(String).slice(0, 6);
    if (Array.isArray(p.regions) && p.regions.length) draft.regions = p.regions.map(String).slice(0, 6);
    if (p.companySize) draft.companySize = String(p.companySize);
    if (Array.isArray(p.decisionMaker) && p.decisionMaker.length) draft.decisionMaker = p.decisionMaker.map(String);
    if (p.stage) draft.stage = String(p.stage);
    if (p.budget) draft.budget = String(p.budget);
    if (p.urgency) draft.urgency = String(p.urgency);
    if (Array.isArray(p.painPoints) && p.painPoints.length) draft.painPoints = p.painPoints.map(String);
    if (Array.isArray(p.linkedinSignals) && p.linkedinSignals.length) {
      draft.linkedinSignals = p.linkedinSignals.map(String);
    }
    if (p.need) draft.need = String(p.need);
    if (p.greenFlags) draft.greenFlags = String(p.greenFlags);
    const ch = s.channels || {};
    GUIDE_CHANNELS.forEach((c) => {
      if (c.id === 'gmail' || c.id === 'outlook') {
        if (ch.email === true) draft.channels[c.id] = true;
        return;
      }
      if (typeof ch[c.id] === 'boolean') draft.channels[c.id] = ch[c.id];
    });
    draft._hydrated = true;
  }

  function captureDraftFromDom() {
    const s = STEPS[step];
    if (!s) return;
    if (s.id === 'outcome') {
      const active = interactiveEl?.querySelector('.ob-outcome-item.is-active');
      if (active?.dataset.obOutcome) draft.outcome = active.dataset.obOutcome;
      try {
        bridge()?.snapshotOutcome?.();
      } catch {
        /* ignore */
      }
    }
    if (s.id === 'master') {
      draft.userPrompt = interactiveEl?.querySelector('#ob-master-prompt')?.value || '';
    }
    if (s.id === 'audience') {
      draft.roles = readChips('roles');
      draft.industries = readChips('industries');
      draft.regions = readChips('regions');
      draft.companySize = readChipOne('companySize');
      draft.decisionMaker = readChips('decisionMaker');
      draft.urgency = readChipOne('urgency');
      draft.painPoints = readChips('painPoints');
    }
    if (s.id === 'channels') {
      GUIDE_CHANNELS.forEach((ch) => {
        if (channelConnected(ch.id, settingsSnap())) draft.channels[ch.id] = true;
      });
    }
  }

  function snapshotDraft() {
    return {
      outcome: draft.outcome,
      userPrompt: draft.userPrompt,
      roles: [...(draft.roles || [])],
      industries: [...(draft.industries || [])],
      regions: [...(draft.regions || [])],
      companySize: draft.companySize || '',
      decisionMaker: [...(draft.decisionMaker || [])],
      stage: draft.stage || '',
      budget: draft.budget || '',
      urgency: draft.urgency || '',
      painPoints: [...(draft.painPoints || [])],
      linkedinSignals: [...(draft.linkedinSignals || [])],
      need: draft.need || '',
      greenFlags: draft.greenFlags || '',
      channels: { ...(draft.channels || {}) },
    };
  }

  async function persistStep(opts = {}) {
    const b = bridge();
    if (!b?.savePatch) return true;
    const s = opts.stepId ? STEPS.find((x) => x.id === opts.stepId) : STEPS[step];
    if (!s) return true;
    if (!opts.draftSnap) captureDraftFromDom();
    const d = opts.draftSnap || draft;
    const cur = settingsSnap()?.brain || {};

    if (s.id === 'outcome') {
      const outcome = d.outcome || 'conversion';
      if (!opts.draftSnap) b.snapshotOutcome?.();
      const brain = settingsSnap()?.brain || cur;
      try {
        await b.savePatch({
          brain: {
            ...brain,
            outcome,
            userPrompt: d.userPrompt || brain.userPrompt || '',
            portrait: brain.portrait || cur.portrait || {},
          },
          ...(outcome === 'meeting' && settingsSnap()?.googleCalendar?.meetUrl
            ? { integrations: { GOOGLE_MEET_URL: settingsSnap().googleCalendar.meetUrl } }
            : {}),
        });
      } catch (e) {
        const msg = String(e?.message || e || '');
        if (/book a meeting|availability|schedule/i.test(msg) && outcome === 'meeting') {
          throw new Error('Set weekly availability for Book a meeting — or pick another outcome.');
        }
        throw e;
      }
      return true;
    }

    if (s.id === 'master') {
      let prompt = d.userPrompt || '';
      if (prompt.trim() === MASTER_HELP_CMD) prompt = '';
      await b.savePatch({
        brain: {
          ...cur,
          outcome: d.outcome || cur.outcome || 'conversion',
          userPrompt: prompt,
          portrait: cur.portrait || {},
        },
      });
      return true;
    }

    if (s.id === 'audience') {
      await b.savePatch({
        brain: {
          ...cur,
          outcome: d.outcome || cur.outcome || 'conversion',
          userPrompt: d.userPrompt || cur.userPrompt || '',
          portrait: {
            ...(cur.portrait || {}),
            roles: d.roles,
            industries: d.industries,
            regions: d.regions,
            companySize: d.companySize || '',
            decisionMaker: d.decisionMaker || [],
            stage: d.stage || '',
            budget: d.budget || '',
            urgency: d.urgency || '',
            painPoints: d.painPoints || [],
            linkedinSignals: d.linkedinSignals || [],
            need: d.need || '',
            greenFlags: d.greenFlags || '',
          },
        },
      });
      return true;
    }

    if (s.id === 'channels') {
      const enabled = {};
      GUIDE_CHANNELS.forEach((ch) => {
        if (ch.id === 'gmail' || ch.id === 'outlook') return;
        enabled[ch.id] = channelConnected(ch.id, settingsSnap()) || d.channels[ch.id] === true;
      });
      // Gmail + Outlook share CHANNEL_EMAIL_ENABLED
      enabled.email =
        channelConnected('gmail', settingsSnap()) ||
        channelConnected('outlook', settingsSnap()) ||
        d.channels.gmail === true ||
        d.channels.outlook === true ||
        d.channels.email === true;
      if (!Object.values(enabled).some(Boolean)) enabled.linkedin = true;
      draft.channels = {
        ...enabled,
        gmail: channelConnected('gmail', settingsSnap()) || d.channels.gmail === true,
        outlook: channelConnected('outlook', settingsSnap()) || d.channels.outlook === true,
      };
      await b.savePatch({ channels: { ...enabled } });
      return true;
    }

    return true;
  }

  function syncObMasterHighlight(opts = {}) {
    const ta = document.getElementById('ob-master-prompt');
    const hl = document.getElementById('ob-master-prompt-hl');
    const ghost = document.getElementById('ob-master-prompt-ghost');
    if (!ta || !hl) return;
    const v = ta.value;
    const empty = !v.trim();
    const wrap = ta.closest('.master-prompt-wrap');
    const waiting = opts.waiting === true;
    wrap?.classList.toggle('is-empty', empty && !waiting && !opts.typing);
    ghost?.classList.toggle('hidden', !empty || waiting || opts.typing);
    if (waiting) {
      hl.innerHTML = `<span class="master-prompt-wait" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span>`;
      ta.classList.remove('is-help-write');
    } else if (empty) {
      hl.innerHTML = '';
      ta.classList.remove('is-help-write');
    } else if (v.startsWith(MASTER_HELP_CMD)) {
      const rest = v.slice(MASTER_HELP_CMD.length);
      hl.innerHTML = `<span class="help-write-cmd">${escapeHtml(MASTER_HELP_CMD)}</span>${escapeHtml(rest)}${opts.showCaret ? '<span class="master-prompt-type-caret" aria-hidden="true"></span>' : ''}`;
      ta.classList.add('is-help-write');
    } else {
      hl.innerHTML = `${escapeHtml(v)}${opts.showCaret ? '<span class="master-prompt-type-caret" aria-hidden="true"></span>' : ''}`;
      ta.classList.remove('is-help-write');
    }
    hl.scrollTop = ta.scrollTop;
  }

  async function typeObMasterResult(ta, text) {
    const full = String(text || '');
    const wrap = ta.closest('.master-prompt-wrap');
    wrap?.classList.add('is-typing');
    ta.value = '';
    ta.classList.add('is-typewriting');
    syncObMasterHighlight({ typing: true, showCaret: true });
    const len = full.length;
    const chunk = len > 900 ? 4 : len > 400 ? 3 : len > 180 ? 2 : 1;
    for (let i = 0; i <= len; i += chunk) {
      const at = Math.min(len, i);
      ta.value = full.slice(0, at);
      syncObMasterHighlight({ typing: true, showCaret: true });
      ta.scrollTop = ta.scrollHeight;
      await wait(chunk === 1 ? 16 : 12);
    }
    ta.value = full;
    syncObMasterHighlight({ typing: true, showCaret: true });
    await wait(200);
    ta.classList.remove('is-typewriting');
    wrap?.classList.remove('is-typing');
    syncObMasterHighlight();
  }

  async function runObHelpWrite() {
    const ta = document.getElementById('ob-master-prompt');
    if (!ta) return;
    const v = ta.value;
    if (!v.startsWith(MASTER_HELP_CMD)) return;
    const brief = v.slice(MASTER_HELP_CMD.length).trim();
    if (brief.length < 8) {
      showError('Add a short brief after /help me write, then press Enter');
      return;
    }
    const wrap = ta.closest('.master-prompt-wrap');
    wrap?.classList.add('is-generating', 'is-sending');
    ta.disabled = true;
    showError('');
    try {
      await wait(200);
      wrap?.classList.remove('is-sending');
      ta.value = '';
      syncObMasterHighlight({ waiting: true });
      wrap?.classList.add('is-waiting');
      const data = await bridge()?.helpWrite?.(brief);
      wrap?.classList.remove('is-waiting');
      if (!data?.ok && data?.error) throw new Error(data.error);
      await typeObMasterResult(ta, data?.prompt || '');
      draft.userPrompt = ta.value;
      bridge()?.refreshGoalHeadline?.({
        masterPrompt: ta.value,
        outcome: draft.outcome || settingsSnap()?.brain?.outcome,
        immediate: true,
      });
    } catch (e) {
      wrap?.classList.remove('is-sending', 'is-waiting', 'is-typing');
      ta.value = `${MASTER_HELP_CMD} ${brief}`;
      syncObMasterHighlight();
      showError(e?.message || 'Could not generate prompt');
    } finally {
      ta.disabled = false;
      wrap?.classList.remove('is-generating', 'is-sending', 'is-waiting', 'is-typing');
      ta.focus();
    }
  }

  function bindMasterHelp() {
    const ta = document.getElementById('ob-master-prompt');
    if (!ta) return;
    syncObMasterHighlight();
    ta.addEventListener('input', () => syncObMasterHighlight());
    ta.addEventListener('scroll', () => {
      const hl = document.getElementById('ob-master-prompt-hl');
      if (hl) hl.scrollTop = ta.scrollTop;
    });
    ta.addEventListener('keydown', (e) => {
      if (ta.disabled) {
        e.preventDefault();
        return;
      }
      if (e.key === 'Tab' && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey && !ta.value.trim()) {
        e.preventDefault();
        ta.value = `${MASTER_HELP_CMD} `;
        syncObMasterHighlight();
        const pos = ta.value.length;
        ta.setSelectionRange(pos, pos);
        return;
      }
      if (e.key === 'Enter' && !e.shiftKey && ta.value.startsWith(MASTER_HELP_CMD)) {
        e.preventDefault();
        void runObHelpWrite();
      }
    });
  }

  function selectOutcome(id) {
    captureDraftFromDom();
    draft.outcome = id;
    const snap = settingsSnap();
    if (snap?.brain) snap.brain.outcome = id;
    const body = document.getElementById('ob-outcome-body');
    if (body) {
      body.innerHTML = bridge()?.outcomeBodyHtml?.(id) || '';
      bridge()?.wireOutcomeBody?.();
    }
    interactiveEl?.querySelectorAll('.ob-outcome-item').forEach((btn) => {
      const on = btn.dataset.obOutcome === id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    captureDraftFromDom();
    queuePersist('outcome', snapshotDraft());
    bridge()?.refreshGoalHeadline?.({
      outcome: id,
      masterPrompt: draft.userPrompt || settingsSnap()?.brain?.userPrompt,
    });
  }

  function queuePersist(stepId, draftSnap) {
    const id = stepId || STEPS[step]?.id;
    const snap = draftSnap || snapshotDraft();
    persistQueue = persistQueue
      .then(async () => {
        try {
          await persistStep({ stepId: id, draftSnap: snap });
        } catch (e) {
          // Soft fail — only surface if user is still on a step that cares
          if (STEPS[step]?.id === id || STEPS[step]?.id === 'summary') {
            showError(e?.message || 'Could not save this step');
          }
        }
      })
      .catch(() => {});
    return persistQueue;
  }

  async function flushPersist() {
    try {
      await persistQueue;
    } catch {
      /* ignore */
    }
  }

  let channelFocusHandler = null;
  let channelSyncHandler = null;

  function stopChannelPoll() {
    if (channelPoll) {
      clearInterval(channelPoll);
      channelPoll = null;
    }
    if (channelFocusHandler) {
      window.removeEventListener('focus', channelFocusHandler);
      document.removeEventListener('visibilitychange', channelFocusHandler);
      channelFocusHandler = null;
    }
    if (channelSyncHandler) {
      document.removeEventListener('halo-session-sync-ready', channelSyncHandler);
      channelSyncHandler = null;
    }
  }

  async function refreshChannelConnectionState() {
    if (!open || STEPS[step]?.id !== 'channels') return;
    try {
      await bridge()?.refreshSettings?.();
      syncChannelRows();
    } catch {
      /* ignore */
    }
  }

  function startChannelPoll() {
    stopChannelPoll();
    channelPoll = setInterval(() => {
      if (!open || STEPS[step]?.id !== 'channels') {
        stopChannelPoll();
        return;
      }
      refreshChannelConnectionState();
    }, 1000);
    channelFocusHandler = () => {
      if (document.visibilityState === 'hidden') return;
      refreshChannelConnectionState();
    };
    channelSyncHandler = () => refreshChannelConnectionState();
    window.addEventListener('focus', channelFocusHandler);
    document.addEventListener('visibilitychange', channelFocusHandler);
    document.addEventListener('halo-session-sync-ready', channelSyncHandler);
    refreshChannelConnectionState();
  }

  function connectChannel(chId, pageId, method) {
    captureDraftFromDom();
    draft.channels[chId] = true;
    const m = String(method || '').trim().toLowerCase();
    const page = pageId || GUIDE_CHANNELS.find((c) => c.id === chId)?.page || chId;

    // Extension: stay in the guide. openExtension owns all toasts (success/error/version).
    if (m === 'extension' || (!m && EXT_CHANNELS.has(chId))) {
      armConnectedBlink(chId);
      if (bridge()?.extensionInstalled?.()) {
        bridge().openExtension?.(chId);
      } else {
        window.open(storeUrl(), '_blank', 'noopener,noreferrer');
        bridge()?.toast?.(
          'Chrome Web Store opened — install HALO Session Sync, then click Extension again on this tile.',
          false,
          6500
        );
      }
      refreshChannelConnectionState();
      return;
    }

    if (m === 'oauth') {
      const url =
        chId === 'outlook'
          ? '/api/email/microsoft/start?redirect=1'
          : '/api/email/google/start?redirect=1';
      window.open(url, '_blank', 'noopener,noreferrer');
      bridge()?.toast?.('Finish OAuth in the new tab — this guide stays open and ✓ flips when connected.', false, 5200);
      refreshChannelConnectionState();
      return;
    }

    // Manual: LinkedIn password stays in-tile; other channels still soft-dock for now.
    const manualKind = m === 'manual' ? MANUAL_KIND[chId] || 'password' : m;
    if (m === 'manual' && supportsInTileManual(chId)) {
      startManualInTile(chId);
      return;
    }
    if (manualKind === 'password' || manualKind === 'phone' || manualKind === 'qr') {
      bridge()?.toast?.(
        manualKind === 'password'
          ? 'Finish Sign in on the channel page, then Back to guide — ✓ will be ready.'
          : manualKind === 'phone'
            ? 'Enter your phone on the channel page, then Back to guide.'
            : 'Scan the QR (or linking code), then Back to guide.',
        false,
        5200
      );
      dockGuide(page);
      bridge()?.focusConnect?.(chId, manualKind);
      return;
    }

    dockGuide(page);
  }

  function placeTipBleed() {
    const card = root?.querySelector('.onboarding-card');
    const body = root?.querySelector('.onboarding-body-guide');
    if (!card || !body) return;
    // Full-card tip (top→bottom, flush right) so footer buttons / glass can sit ON the visual
    card.querySelectorAll(':scope > .ob-tip').forEach((el) => el.remove());
    body.querySelectorAll(':scope > .ob-tip').forEach((el) => el.remove());
    const tip = interactiveEl?.querySelector('.ob-tip');
    if (tip) {
      card.appendChild(tip);
      card.classList.add('has-tip-bleed');
      body.classList.add('has-tip-bleed');
      const outcomeLive = tip.classList.contains('ob-tip--outcome-live');
      card.classList.toggle('has-outcome-bleed', outcomeLive);
      body.classList.toggle('has-outcome-bleed', outcomeLive);
    } else {
      card.classList.remove('has-tip-bleed', 'has-outcome-bleed');
      body.classList.remove('has-tip-bleed', 'has-outcome-bleed');
    }
  }

  function bindInteractive() {
    interactiveEl?.querySelectorAll('[data-ob-outcome]').forEach((btn) => {
      btn.onclick = () => selectOutcome(btn.dataset.obOutcome);
    });
    bindChannelConnectButtons();
    if (manualUi?.channelId && STEPS[step]?.id === 'channels') bindManualForm(manualUi.channelId);
    if (STEPS[step]?.id === 'summary') {
      interactiveEl
        ?.querySelectorAll('input[name="ob-campaign-mode"], input[name="ob-campaign-from"]')
        .forEach((el) => {
          el.addEventListener('change', () => syncObActivateForkUi());
        });
      syncObActivateForkUi();
    }
    bindChips();
    if (STEPS[step]?.id === 'outcome') bridge()?.wireOutcomeBody?.();
    if (STEPS[step]?.id === 'master') bindMasterHelp();
    if (STEPS[step]?.id === 'channels') startChannelPoll();
    else stopChannelPoll();
    placeTipBleed();
  }

  function renderStep() {
    const s = STEPS[step];
    if (!s) return;
    showError('');
    kickerEl.textContent = s.kicker;
    kickerEl.setAttribute('data-step', String(step + 1));
    titleEl.innerHTML = s.title.replace(
      s.highlight,
      `<span class="ob-highlight"><span class="ob-highlight-bar"></span><span class="ob-highlight-text">${escapeHtml(s.highlight)}</span></span>`
    );

    const snap = settingsSnap();
    hydrateDraftFromSettings(snap);

    let html = '';
    if (s.id === 'outcome') html = renderOutcomePanel(snap);
    else if (s.id === 'master') html = renderMasterPanel(snap);
    else if (s.id === 'audience') html = renderAudiencePanel();
    else if (s.id === 'channels') html = renderChannelsPanel(snap);
    else if (s.id === 'summary') html = renderSummaryPanel(snap);

    if (interactiveEl) {
      interactiveEl.hidden = false;
      interactiveEl.innerHTML = html;
      bindInteractive();
    }

    dotsEl.innerHTML = STEPS.map(
      (_, i) => `<span class="ob-dot${i === step ? ' active' : i < step ? ' done' : ''}" aria-hidden="true"></span>`
    ).join('');
    if (progressEl) progressEl.style.width = `${((step + 1) / STEPS.length) * 100}%`;
    if (backBtn) backBtn.classList.toggle('hidden', step === 0);
    if (skipBtn) skipBtn.classList.toggle('hidden', step !== 0);
    nextBtn.classList.remove('hidden');
    if (s.id === 'summary') {
      nextBtn.textContent = 'Start';
      nextBtn.setAttribute('aria-label', 'Start outreach');
    } else {
      nextBtn.textContent = 'Next';
      nextBtn.setAttribute('aria-label', 'Next step');
    }
  }

  function resetPlane() {
    if (!plane) return;
    plane.classList.remove('flying', 'folding');
    plane.classList.add('hidden');
    plane.style.removeProperty('left');
    plane.style.removeProperty('top');
    plane.style.removeProperty('opacity');
    plane.style.removeProperty('transform');
    plane.style.removeProperty('--px');
    plane.style.removeProperty('--py');
    plane.style.removeProperty('--rot');
    plane.style.removeProperty('--sc');
    plane.setAttribute('aria-hidden', 'true');
  }

  function showDock(visible) {
    if (!dock) return;
    dock.classList.toggle('hidden', !visible);
    dock.setAttribute('aria-hidden', visible ? 'false' : 'true');
    docked = visible;
  }

  function dockGuide(pageId) {
    hideInstant();
    showDock(true);
    bridge()?.openChannel?.(pageId);
  }

  async function resumeFromDock() {
    showDock(false);
    try {
      await bridge()?.refreshSettings?.();
    } catch {
      /* ignore */
    }
    open = true;
    root.classList.remove('hidden');
    root.setAttribute('aria-hidden', 'false');
    card.classList.remove('onboarding-fold-away');
    backdrop?.classList.remove('onboarding-backdrop-out');
    renderStep();
  }

  function show() {
    if (dismissing) return;
    step = 0;
    open = true;
    draft._hydrated = false;
    showDock(false);
    root.classList.remove('hidden');
    root.setAttribute('aria-hidden', 'false');
    card.classList.remove('onboarding-fold-away');
    backdrop?.classList.remove('onboarding-backdrop-out');
    resetPlane();
    void (async () => {
      try {
        await bridge()?.refreshSettings?.();
      } catch {
        /* guide still works with empty snap */
      }
      hydrateDraftFromSettings(settingsSnap(), { force: true });
      renderStep();
      nextBtn?.focus();
    })();
  }

  function hideInstant() {
    open = false;
    stopChannelPoll();
    root.classList.add('hidden');
    root.setAttribute('aria-hidden', 'true');
  }

  function paperEase(u) {
    const a = 1 - Math.pow(1 - u, 1.55);
    return a * (0.55 + 0.45 * (1 - Math.pow(1 - u, 2.8)));
  }

  function buildPaperPath(sx, sy, tx, ty) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const m = Math.min(48, W * 0.05, H * 0.05);
    return [
      { x: sx, y: sy },
      { x: sx + Math.max(120, W * 0.18), y: Math.max(m + 20, sy - H * 0.28) },
      { x: Math.min(W - m, W * 0.72), y: Math.max(m + 16, H * 0.1) },
      { x: W * 0.42, y: Math.max(m + 28, H * 0.07) },
      { x: Math.max(m + 20, W * 0.16), y: H * 0.38 },
      { x: (tx + Math.max(m + 20, W * 0.16)) * 0.5, y: (ty + H * 0.38) * 0.55 },
      { x: tx, y: ty },
    ];
  }

  function catmullRom(p0, p1, p2, p3, t) {
    const t2 = t * t;
    const t3 = t2 * t;
    return {
      x:
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
      y:
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
    };
  }

  function samplePath(points, u) {
    const clamped = Math.max(0, Math.min(1, u));
    const segCount = points.length - 1;
    const segT = clamped * segCount;
    const seg = Math.min(segCount - 1, Math.floor(segT));
    const localT = segT - seg;
    const p0 = points[Math.max(0, seg - 1)];
    const p1 = points[seg];
    const p2 = points[seg + 1];
    const p3 = points[Math.min(points.length - 1, seg + 2)];
    const pos = catmullRom(p0, p1, p2, p3, localT);
    const ahead = catmullRom(p0, p1, p2, p3, Math.min(1, localT + 0.04));
    const headingDeg = (Math.atan2(ahead.y - pos.y, ahead.x - pos.x) * 180) / Math.PI + 180;
    const noseLift = -14 * Math.sin(Math.PI * Math.min(1, clamped * 1.15)) * (1 - clamped * 0.55);
    const flutter = Math.sin(clamped * Math.PI * 2.4) * 7 * (1 - clamped * 0.65);
    return { x: pos.x, y: pos.y, angle: headingDeg + noseLift + flutter };
  }

  function placePlane(x, y, angleDeg, scale, opacity) {
    if (!plane) return;
    plane.style.setProperty('--px', `${x}px`);
    plane.style.setProperty('--py', `${y}px`);
    plane.style.setProperty('--rot', `${angleDeg}deg`);
    plane.style.setProperty('--sc', String(scale));
    plane.style.opacity = String(opacity);
  }

  async function dismissWithPlane() {
    if (dismissing || (!open && !docked)) return;
    dismissing = true;
    stopChannelPoll();
    showDock(false);
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }

    const helpFab =
      document.getElementById('btn-support-fab') || document.getElementById('support-fab-wrap');
    const start = (nextBtn || closeBtn || card)?.getBoundingClientRect?.() || {
      left: window.innerWidth * 0.5,
      top: window.innerHeight * 0.55,
      width: 40,
      height: 40,
    };
    const end = helpFab?.getBoundingClientRect() || {
      left: window.innerWidth - 50,
      top: window.innerHeight - 50,
      width: 56,
      height: 56,
    };

    const sx = start.left + start.width / 2;
    const sy = start.top + start.height / 2;
    const tx = end.left + end.width / 2;
    const ty = end.top + end.height / 2;

    if (open) {
      card.classList.add('onboarding-fold-away');
      backdrop?.classList.add('onboarding-backdrop-out');
    }

    try {
      if (plane && open) {
        const path = buildPaperPath(sx, sy, tx, ty);
        const first = samplePath(path, 0);
        placePlane(first.x, first.y, first.angle, 1.15, 1);
        plane.classList.remove('hidden');
        plane.setAttribute('aria-hidden', 'false');
        plane.classList.add('flying');
        void plane.offsetWidth;

        const dur = 2600;
        const t0 = performance.now();
        await new Promise((resolve) => {
          function frame(now) {
            const u = Math.min(1, (now - t0) / dur);
            const along = paperEase(u);
            const sample = samplePath(path, along);
            const airspeed = Math.max(0.18, 1 - along * 0.72);
            placePlane(sample.x, sample.y, sample.angle, 1.12 * airspeed + 0.28, 1 - Math.pow(along, 2.4) * 0.2);
            if (u < 1) requestAnimationFrame(frame);
            else resolve();
          }
          requestAnimationFrame(frame);
        });

        plane.classList.add('folding');
        helpFab?.classList.add('support-fab-kinetic-hit');
        setTimeout(() => helpFab?.classList.remove('support-fab-kinetic-hit'), 700);
        await wait(320);
      }
    } finally {
      hideInstant();
      resetPlane();
      dismissing = false;
    }
  }

  async function validateAndAdvance() {
    showError('');
    const s = STEPS[step];
    captureDraftFromDom();

    // Channels gate must be checked before leaving (needs live connection state)
    if (s.id === 'channels') {
      const fresh = settingsSnap();
      if (!anyConnected(fresh)) {
        showError('Connect at least one channel, then continue.');
        renderStep();
        return;
      }
    }

    if (s.id === 'summary') {
      await flushPersist();
      try {
        await persistStep({ stepId: 'summary', draftSnap: snapshotDraft() });
        await bridge()?.refreshSettings?.();
      } catch (e) {
        showError(e?.message || 'Could not save');
        return;
      }
      const fresh = settingsSnap();
      if (!anyConnected(fresh)) {
        showError('Connect a channel before activating.');
        return;
      }
      if (fresh?.llmRolesConfigured === false) {
        showError('Add LLM API keys in Settings → Integrations first.');
        return;
      }
      const schedule = readObActivateSchedule();
      if (!schedule) return;
      const busyLabel = schedule.kind === 'window' && schedule.from !== 'now' ? 'Scheduling…' : 'Starting…';
      try {
        nextBtn.disabled = true;
        if (skipBtn) skipBtn.disabled = true;
        nextBtn.textContent = busyLabel;
        await flushPersist();
        await bridge()?.activate?.(schedule);
      } catch (e) {
        showError(e?.message || 'Could not activate');
        nextBtn.disabled = false;
        if (skipBtn) skipBtn.disabled = false;
        syncObActivateForkUi();
        return;
      } finally {
        nextBtn.disabled = false;
        if (skipBtn) skipBtn.disabled = false;
      }
      void dismissWithPlane();
      return;
    }

    // Instant page change — save in background
    const leavingId = s.id;
    if (leavingId === 'outcome') {
      try {
        bridge()?.snapshotOutcome?.();
      } catch {
        /* ignore */
      }
    }
    const snap = snapshotDraft();
    queuePersist(leavingId, snap);
    step += 1;
    renderStep();
  }

  function next() {
    void validateAndAdvance();
  }

  function back() {
    if (step <= 0) return;
    captureDraftFromDom();
    showError('');
    step -= 1;
    renderStep();
  }

  function bind() {
    root = document.getElementById('onboarding-root');
    if (!root) return;
    backdrop = root.querySelector('.onboarding-backdrop');
    card = root.querySelector('.onboarding-card');
    kickerEl = root.querySelector('.ob-kicker');
    titleEl = root.querySelector('.ob-title');
    dotsEl = root.querySelector('.ob-dots');
    nextBtn = root.querySelector('.ob-next');
    backBtn = root.querySelector('.ob-back');
    skipBtn = root.querySelector('.ob-skip');
    closeBtn = root.querySelector('.ob-close');
    progressEl = root.querySelector('.ob-progress-bar');
    interactiveEl = root.querySelector('#ob-interactive');
    errorEl = root.querySelector('#ob-step-error');
    plane = document.getElementById('onboarding-plane');
    dock = document.getElementById('onboarding-dock');
    dockResume = document.getElementById('ob-dock-resume');

    nextBtn?.addEventListener('click', next);
    backBtn?.addEventListener('click', back);
    skipBtn?.addEventListener('click', () => void dismissWithPlane());
    closeBtn?.addEventListener('click', () => void dismissWithPlane());
    backdrop?.addEventListener('click', () => void dismissWithPlane());
    dockResume?.addEventListener('click', () => void resumeFromDock());
    document.addEventListener('keydown', (e) => {
      if (docked && e.key === 'Escape') void resumeFromDock();
      if (!open) return;
      if (e.key === 'Escape') void dismissWithPlane();
      if (e.key === 'Enter' && document.activeElement === nextBtn) next();
    });
    document.addEventListener('halo-session-sync-ready', () => {
      if (open && STEPS[step]?.id === 'channels') syncChannelRows();
    });
    document.addEventListener('halo-manual-login-done', () => {
      if (!open || STEPS[step]?.id !== 'channels') return;
      manualUi = null;
      refreshChannelConnectionState();
    });
  }

  function shouldAutoOpen() {
    try {
      return localStorage.getItem(STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  }

  window.HaloOnboarding = {
    open: show,
    isOpenOnChannels: () => Boolean(open && STEPS[step]?.id === 'channels'),
    reopen() {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* ignore */
      }
      show();
    },
  };
  window.haloOpenSetupGuide = () => window.HaloOnboarding.reopen();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      bind();
      const tryOpen = () => {
        if (shouldAutoOpen()) show();
      };
      if (window.HaloSetupGuide) tryOpen();
      else setTimeout(tryOpen, 400);
    });
  } else {
    bind();
    if (shouldAutoOpen()) {
      if (window.HaloSetupGuide) show();
      else setTimeout(() => show(), 400);
    }
  }
})();
