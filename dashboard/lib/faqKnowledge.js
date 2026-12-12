/**
 * Single source of truth for the dashboard FAQ page and Support RAG bot.
 * Keep answers accurate, cabinet-facing, and free of internal ops secrets.
 */

/** @typedef {{ id: string, cat: string, q: string, short: string, keywords?: string, openSetup?: boolean, body: string }} FaqTile */

/** @type {FaqTile[]} */
export const FAQ_TILES = [
  {
    id: 'setup',
    cat: 'Getting started',
    q: 'First-time setup',
    short: 'LinkedIn + LLM keys — that\'s enough',
    keywords: 'setup onboarding first time start guide linkedin keys llm welcome',
    openSetup: true,
    body: '',
  },
  {
    id: 'what-is-halo',
    cat: 'Getting started',
    q: 'What does H.A.L.O. do?',
    short: 'Automated outreach + CRM + replies',
    keywords: 'what is halo product overview automation crm outreach',
    body: `<p><strong>H.A.L.O.</strong> (Headless Automated Lead Operator) runs cold outreach for your cabinet: find and invite leads, enrich profiles, send first messages, reply in threads, and keep everything in the Network CRM.</p>
      <ul>
        <li><strong>Find leads</strong> (Stage A) — connection invites, accept detection, enrich, ice-breaker.</li>
        <li><strong>Messaging</strong> (Stage B) — inbox watch, LLM replies, silence / Lost paths, book-a-meeting when configured.</li>
        <li><strong>Network</strong> — kanban/table CRM with lead cards (General · Contact · Fit · Conversation).</li>
        <li><strong>Messages</strong> — Telegram-style inbox synced with Conversation notes.</li>
        <li><strong>Brain / Agent</strong> — Master prompt, Target Audience, outcome (e.g. Book a meeting).</li>
      </ul>
      <p>Channels: LinkedIn (core), plus optional X, Instagram, Gmail, Outlook, Telegram, WhatsApp when you connect a session and enable the channel toggle.</p>`,
  },
  {
    id: 'statuses',
    cat: 'CRM',
    q: 'CRM statuses',
    short: 'Lead → Conversation → Active / Lost',
    keywords: 'crm status pipeline lead conversation active lost proposal',
    body: `<ul>
        <li><strong>Lead😴</strong> — invite sent / waiting, or accepted and still in enrich + ice (before first DM).</li>
        <li><strong>Conversation 💬</strong> — ice DM already sent; Stage B watches the thread.</li>
        <li><strong>Active ✅</strong> — sales outcome met (e.g. a concrete meeting slot accepted).</li>
        <li><strong>Lost❌</strong> — declined, dead thread, or silence path.</li>
      </ul>
      <p>Older Proposal labels may still appear in legacy data; new automation uses the statuses above. Edit <strong>Name</strong> and <strong>Status</strong> in the lead-card header — changes save when you close the card.</p>`,
  },
  {
    id: 'lead-card',
    cat: 'CRM',
    q: 'Lead card tabs',
    short: 'General · Contact · Fit · Conversation',
    keywords: 'lead card drawer tabs general contact fit conversation name status',
    body: `<ul>
        <li><strong>Header</strong> — editable Name + Status; Score, last contact, and place as a light meta line.</li>
        <li><strong>General</strong> — location, timezone, headline, company, About (or DeepResearch after second-pass enrich).</li>
        <li><strong>Contact</strong> — equal channel fields (Social / Messengers / Email / Website) with search picker. Mapped to Link, extra links, email, messengers via contact priority — no manual “contact channel” field.</li>
        <li><strong>Fit</strong> — ICP lead score gauge + Lost reason.</li>
        <li><strong>Conversation</strong> — chat thread + compose (same notes as Messages).</li>
      </ul>
      <p>Field edits <strong>auto-save on close</strong>. New empty cards can close as “New lead” / Lead😴 without a Create button.</p>`,
  },
  {
    id: 'add-lead',
    cat: 'CRM',
    q: 'Add Lead & import',
    short: 'One lead drawer or CSV / Excel / JSON',
    keywords: 'add lead import csv excel json file manual lead',
    body: `<p>Network toolbar <strong>Add Lead</strong> → <strong>One lead</strong> (drawer) or <strong>Import file</strong> (CSV / JSON / Excel, up to 500 rows).</p>
      <p>Import maps columns and URLs automatically. Contact priority picks the best healthy profile Link; others go to extra links. Already-connected LinkedIn links enrich + ice on the next Stage A; Connect-available links can spend invite budget.</p>`,
  },
  {
    id: 'messages-page',
    cat: 'CRM',
    q: 'Messages page',
    short: 'Inbox synced with Conversation',
    keywords: 'messages inbox thread chat network conversation sync',
    body: `<p>Left nav <strong>Messages</strong> is a two-pane inbox (thread list + chat). Manual sends write the same CRM notes as the lead card Conversation tab — they stay in sync.</p>
      <p>Chat header shows the active channel as a <strong>logo</strong>; if the lead has more than one contact channel, a small chevron opens a logo-only picker. Send sits to the <strong>left</strong> of the compose field.</p>
      <p>Timestamps: today → time; older → date. Name in the chat header opens the Network lead card (without Conversation tab). Robot badge on a bubble means automation sent it; your typed sends are manual.</p>`,
  },
  {
    id: 'crm-overview-bot',
    cat: 'CRM',
    q: 'Ask Help for a lead DB overview',
    short: 'Headphones bot can summarize your pipeline',
    keywords:
      'crm overview pipeline lead database counts how many leads lost conversation active bot help headphones обзор база лидов сколько',
    rag: true,
    body: `<p>In headphones Support chat, ask HALO Help for a live overview of <strong>your</strong> cabinet CRM — for example “how many leads do I have?”, “overview of my pipeline”, or “who is in Conversation”.</p>
      <p>The bot reads status counts (Lead😴 / Conversation 💬 / Active ✅ / Lost❌), top Lost reasons, and a few recent names per column. It can also look up a lead by name when you ask “about lead …”.</p>
      <p>It only sees this cabinet’s data (never another user’s). For edits, open <strong>Network</strong> / Messages; for deeper debugging tap Talk to a person.</p>`,
  },
  {
    id: 'session',
    cat: 'LinkedIn',
    q: 'Session died?',
    short: 'Re-sign in; do not browse in parallel',
    keywords: 'session linkedin login cookie died inactive sign in green',
    body: `<p>Open <strong>LinkedIn</strong> in the dashboard and sign in again (email/password + app approval if asked).</p>
      <p><strong>Do not</strong> open that LinkedIn account in your personal browser after the session is active (Sign in / Session Sync) or while Stage A/B / manual DMs run — parallel use is the #1 way to kill <code>li_at</code>.</p>
      <p>When the session dies, Find leads / Messaging pause until you restore it. After a healthy Sign in, stages that were on resume.</p>`,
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
        <li>After Sign in or Session Sync activates the session, <strong>close the LinkedIn tab in your browser immediately</strong> and leave it closed.</li>
      </ul>`,
  },
  {
    id: 'session-sync',
    cat: 'LinkedIn',
    q: 'HALO Session Sync extension',
    short: 'Push a healthy browser session to HALO',
    keywords: 'chrome extension session sync cookies store add to chrome open extension privacy',
    body: `<p><strong>HALO Session Sync</strong> (Chrome) can push LinkedIn / X / Instagram session cookies into your cabinet after a normal browser login. Use it when dashboard Sign in is stuck on ID verification or you already have a clean personal login.</p>
      <ul>
        <li>Install from the Chrome Web Store link on the LinkedIn / X / Instagram pages (Add to Chrome), or tap <strong>Open extension</strong> once installed.</li>
        <li>Stay signed into <a href="https://halo.waffiweb.com/" target="_blank" rel="noopener">halo.waffiweb.com</a> in that browser, then Sync.</li>
        <li><strong>Close the personal LinkedIn / X / IG tab immediately after sync</strong> so you do not kill the VPS session.</li>
        <li>Privacy: <a href="/extension-privacy.html" target="_blank" rel="noopener">extension-privacy.html</a> — what Sync sends, where it is stored, how to Pause / revoke.</li>
      </ul>`,
  },
  {
    id: 'session-restore-support',
    cat: 'LinkedIn',
    q: 'Restore a dead session with Support',
    short: 'Open extension → Sync → confirm green',
    keywords:
      'session restore support chat rag open extension sync confirm linkedin x instagram dead inactive privacy',
    body: `<p>If LinkedIn / X / Instagram shows inactive or Sync failed:</p>
      <ol>
        <li>Open that <strong>channel page</strong> in HALO.</li>
        <li>In your personal Chrome, log into that network normally if needed.</li>
        <li>Tap <strong>Open extension</strong> (or the button under a Support reply) → <strong>Sync</strong>.</li>
        <li>Confirm the channel card shows Connected / green. Then tell Support “session restored” so Help can re-check status.</li>
      </ol>
      <p>Support Help can read whether a session looks alive or dead and can open the extension. It <strong>cannot</strong> log into your account or write cookies for you. Use top-bar <strong>Pause</strong> anytime to stop outreach while you fix a session.</p>`,
  },
  {
    id: 'session-privacy',
    cat: 'Account',
    q: 'Session privacy &amp; trust',
    short: 'What Sync stores; how to revoke',
    keywords: 'privacy trust cookies session vps pause logout sell password',
    body: `<p>Sync sends <strong>your</strong> session cookies to <strong>your</strong> cabinet on the HALO VPS so the agent can message as you. We do not sell that data. The extension never asks for your LinkedIn/X/IG password.</p>
      <p>Revoke: top-bar <strong>Pause</strong>, disable the channel, extension Log out / uninstall, or replace the session with a new Sign in / Sync. Full policy: <a href="/extension-privacy.html" target="_blank" rel="noopener">Privacy</a>.</p>`,
  },
  {
    id: 'acceptance',
    cat: 'Stage A',
    q: 'How accepts are detected',
    short: 'Profile link first, then My Network',
    keywords: 'acceptance accept connect lead sleep my connections profile link manual lead',
    body: `<p>Each Stage A opens each <strong>Lead😴</strong> CRM <strong>Link</strong> and reads Connect / Pending / Message on the profile card. Accepted → stay <strong>Lead😴</strong> and run enrich + ice, then move to <strong>Conversation 💬</strong>.</p>
      <p>If some remain unchecked, My Connections (Recently added) is a fallback (scroll capped). Manual <strong>Add Lead</strong> (one lead or file import) with a Link works the same: already connected → enrich/ice next run; Connect still available → invite sent (uses invite budget).</p>`,
  },
  {
    id: 'stage-a',
    cat: 'Stage A',
    q: 'Stage A not sending?',
    short: 'Session, toggle, enrich, limits',
    keywords: 'stage a ice dm send enrich invite limit find leads',
    body: `<ul>
        <li>LinkedIn session must be green.</li>
        <li><strong>Find leads</strong> (Stage A) on in <strong>Settings → General → Outreach</strong>; LinkedIn channel on; top-bar not Paused.</li>
        <li>Lead must be messageable <strong>Lead😴</strong> (accepted) with a real ice-breaker.</li>
        <li>Invite caps live on the <strong>LinkedIn</strong> channel page (<strong>New invites per Stage A</strong>). LinkedIn daily limits still apply. <strong>0</strong> invites = CRM drain only (accept / enrich / ice), no new invites.</li>
      </ul>
      <p>After X / Instagram are enabled, Stage A can also run those channels after LinkedIn work finishes (session / cookies required per channel).</p>`,
  },
  {
    id: 'stage-b',
    cat: 'Stage B',
    q: 'Stage B / inbox',
    short: 'Unread replies; ads skipped',
    keywords: 'stage b inbox reply silence unread messaging',
    body: `<p><strong>Messaging</strong> (Stage B) checks existing chats on your interval (minimum 6 minutes). Real lead replies get LLM answers; sponsored / Recruiter InMail request rows are skipped.</p>
      <p>If idle: confirm <strong>Messaging</strong> is on under <strong>Settings → General → Outreach</strong>, session is alive, and there are Conversation 💬 leads with threads. Silence (same Outreach section) controls when quiet threads go Lost.</p>`,
  },
  {
    id: 'apify',
    cat: 'Stage A',
    q: 'Apify / enrich',
    short: 'Included with HALO — no setup',
    keywords: 'apify enrich quota token scrape profile deepresearch about',
    body: `<p>Stage A enrich uses a shared Apify pool for profile context, location, email (if available), and ice-breaker inputs. You do not configure Apify tokens.</p>
      <p>A <strong>second research pass</strong> is built into Enrich (no premium toggle): after the main Link is researched, extra links discovered on the card can be researched automatically before score + ice. When that pass adds facts, About may show as <strong>DeepResearch</strong>.</p>
      <p>If enrich fails with quota errors, use Support chat (Talk to a person if instant help is not enough).</p>`,
  },
  {
    id: 'lead-score',
    cat: 'Stage A',
    q: 'Lead score (ICP fit)',
    short: '1–10 vs Target Audience',
    keywords: 'lead score icp fit inspector portrait target audience quality',
    body: `<p>After enrich, each lead gets a <strong>1–10 ICP score</strong> against Brain <strong>Target Audience</strong> (Inspector LLM, with a deterministic fallback). See the gauge on the lead card <strong>Fit</strong> tab and on kanban cards when Score is enabled.</p>
      <p>Lead Quality settings can bias who gets invites / ice. Score is revised when useful reply signals appear.</p>`,
  },
  {
    id: 'save-restart',
    cat: 'Dashboard',
    q: 'Activate vs Pause',
    short: 'Activate = run · Pause = stop',
    keywords: 'save restart apply settings cycle pause activate outreach',
    body: `<p><strong>Activate</strong> turns outreach on and asks HALO to run soon (saves any pending Agent/Settings fields on the current page too).</p>
      <p><strong>Pause</strong> stops outreach until you Activate again.</p>
      <p>Most switches autosave. On Agent / Settings you may also see <strong>Save changes</strong> for the form on that page.</p>`,
  },
  {
    id: 'dash-outcome',
    cat: 'Dashboard',
    q: 'Dashboard goal & funnel',
    short: 'Metrics follow Agent Outcome',
    keywords: 'dashboard funnel outcome meeting booked kpi win rate analytics simple',
    body: `<p>The Dashboard top block follows your Agent <strong>Outcome</strong> (e.g. Book a meeting). Funnel steps are real CRM statuses: Lead → Conversation → Active → Lost.</p>
      <ul>
        <li><strong>Meetings booked</strong> (or Yes / Qualified / …) = count in <strong>Active ✅</strong> — not a predicted close rate.</li>
        <li><strong>Win among closed</strong> = Active ÷ (Active + Lost) from those statuses only.</li>
        <li>Click a funnel step to open Network filtered to that status. Channels strip and analytics sit below.</li>
      </ul>`,
  },

  {
    id: 'channels',
    cat: 'Channels',
    q: 'Channels & contact priority',
    short: 'Toggle, reorder, healthy first',
    keywords: 'channels priority order linkedin x instagram email telegram whatsapp nav',
    body: `<p>Left nav <strong>Channels</strong> lists every channel (LinkedIn, X, Instagram, Gmail, Outlook, Telegram, WhatsApp). The grip reorders <strong>contact priority</strong> for multi-channel leads (saved per cabinet).</p>
      <ul>
        <li><strong>Connect first</strong> — the Channel toggle stays locked off until that channel has a linked session (cookies / OAuth / Web login).</li>
        <li><strong>Active</strong> = connected <em>and</em> channel toggle ON (autosaved). Inactive channels sit faded at the bottom.</li>
        <li>Unhealthy but enabled channels show <strong>!</strong> and are skipped for ranking / enrich / import until healthy.</li>
        <li>On enrich/import, the highest-priority healthy profile URL becomes CRM Link; others → extra links.</li>
        <li>Outbound ice prefers <code>contact_channel</code> when set; a lead reply can lock the thread to that channel.</li>
      </ul>`,
  },
  {
    id: 'channel-x',
    cat: 'Channels',
    q: 'X (Twitter)',
    short: 'Session + People search in Stage A',
    keywords: 'x twitter session passcode dm people search',
    body: `<p>Enable <strong>X</strong> under Channels, connect a healthy X session (dashboard Sign in or Session Sync). Stage A can run X People search after LinkedIn work. Chat passcode prompts must be unlocked on the X page when encrypted Chat asks for a PIN.</p>
      <p>Manual X DMs and Conversation notes use the same Messages / lead-card compose path when the lead’s channel is X.</p>`,
  },
  {
    id: 'channel-ig',
    cat: 'Channels',
    q: 'Instagram',
    short: 'Session, accepts, outbound',
    keywords: 'instagram ig session cookies dm accept outbound',
    body: `<p>Enable Instagram, sync/connect a session (extension can help with IG cookies). Stage A can expire/accept and send IG outbound after LI/X when the channel is on. Keep personal IG logged out of that account while the agent runs, same parallel-use rule as LinkedIn.</p>`,
  },
  {
    id: 'channel-email',
    cat: 'Channels',
    q: 'Gmail & Outlook',
    short: 'Separate Email channels — Connect then enable',
    keywords: 'email gmail outlook microsoft oauth connect send mail graph',
    body: `<p>Under Channels → <strong>Email</strong> you get two tiles: <strong>Gmail</strong> and <strong>Outlook</strong>.</p>
      <ul>
        <li><strong>Gmail</strong> — Connect Google (Gmail API send + read).</li>
        <li><strong>Outlook</strong> — Connect Outlook (Microsoft Graph Mail.Send + Mail.Read). Work or personal Microsoft accounts.</li>
      </ul>
      <p>Tokens stay in your cabinet. The shared Email outreach toggle unlocks only after at least one mailbox is connected. Compose from Messages / Conversation routes to the matching connected mailbox.</p>`,
  },
  {
    id: 'channel-tg-wa',
    cat: 'Channels',
    q: 'Telegram & WhatsApp',
    short: 'Contact channels via Web sessions',
    keywords: 'telegram whatsapp wa web session phone code cookies',
    body: `<p><strong>Telegram</strong> and <strong>WhatsApp</strong> are contact channels: sign in on their dashboard pages (phone + code / Web session). They do not run LinkedIn-style Stage A invite search. Use them when a lead’s preferred contact is TG/WA and the session is healthy.</p>`,
  },
  {
    id: 'llm-keys',
    cat: 'Integrations',
    q: 'Which API keys do I need?',
    short: 'Three LLM roles — Apify included',
    keywords: 'llm gemini cohere api key researcher copywriter inspector integrations openrouter',
    body: `<p>Settings → Integrations → <strong>LLM</strong>: Researcher, Copywriter, and Inspector each need an API key (they can share the same key / provider).</p>
      <p><strong>Apify</strong> profile enrich and shared CRM hosting are provided by HALO — you do not paste Apify or Supabase credentials.</p>
      <p>Optional: Telegram Chat ID for your own phone alerts. Brain Master “/help me write” uses a platform Cohere key — cabinets do not paste that.</p>`,
  },
  {
    id: 'telegram',
    cat: 'Integrations',
    q: 'Telegram alerts',
    short: 'Start bot → paste Chat ID',
    keywords: 'telegram bot chat id notify waffi alerts',
    body: `<p>Open <a href="https://t.me/notioncalen_bot" target="_blank" rel="noopener">@notioncalen_bot</a>, tap <strong>Start</strong>, paste Chat ID under Settings → Integrations → Telegram, then Save.</p>
      <p>Alerts cover session issues, unread leads, connect summaries for <em>your</em> cabinet, and similar. Support chat has its own path (instant FAQ help vs human handoff).</p>`,
  },
  {
    id: 'halo-api',
    cat: 'Integrations',
    q: 'Halo API token',
    short: 'Profile → Integrations for agents',
    keywords: 'api token halo_v1 cabinet integrations agents',
    body: `<p>Profile → Integrations → <strong>Halo API</strong> mints a cabinet token (<code>halo_v1.…</code>) for workspace-scoped CRM / safe settings via <code>/api/v1</code>. Revoke anytime. Do not share the token publicly.</p>`,
  },
  {
    id: 'book-a-call',
    cat: 'Sales Brain',
    q: 'Book a meeting outcome',
    short: 'Slots → Active; calendar invite link',
    keywords: 'book a meeting call calendar meet google availability slot active outcome',
    body: `<p>Outcome <strong>Book a meeting</strong> (Brain → Outcome) opens availability. Paint half-hour blocks you’re free — empty day = free 24h, full day = busy.</p>
      <p>When a lead wants a call, the brain proposes only precomputed slots in the <strong>lead’s timezone</strong>. Soft “yes to a call” stays Conversation 💬. After they accept a concrete slot → <strong>Active ✅</strong>.</p>
      <p>Optional <strong>Google Meet room URL</strong> lives in the availability popup. After accept, the lead gets a calendar invite link.</p>
      <p>Other outcomes (Get a yes, Qualify, Learn, Intro, Custom) use the same Active/Lost idea with different settings.</p>`,
  },
  {
    id: 'brain',
    cat: 'Sales Brain',
    q: 'Brain & Master prompt',
    short: 'One Master field steers copy',
    keywords: 'brain sales portrait outcome prompts learning master help me write',
    body: `<p><strong>Outcome</strong> steers Active/Lost. <strong>Target Audience</strong> (silhouette) holds who you reach and People search filters.</p>
      <p>Edit a single <strong>Master prompt</strong> in Brain. Put ice / reply / closing rules as markdown sections <code>## Ice breaker</code>, <code>## Reply</code>, <code>## Closing follow-up</code> (or rely on built-in fallbacks). Empty Master shows a ghost <code>/help me write</code> — Tab accepts it, type a brief, Enter drafts a full Master via Cohere.</p>
      <p>Learning notes improve future copy from CRM outcomes.</p>`,
  },
  {
    id: 'live-terminal',
    cat: 'Dashboard',
    q: 'Live terminal in the top bar',
    short: 'Friendly one-line activity',
    keywords: 'live terminal activity log topbar typewriter',
    body: `<p>The top-bar live line shows sanitized automation activity (stages, connects, sends) as a short typewriter. It is read-only status — not a chat.</p>
      <p>When quiet, it rotates gentle wait copy (between cycles / browser busy / paused) so a pause does not look like a dead product. Proof of progress also lands in the <strong>notifications bell</strong> and Network.</p>`,
  },

  {
    id: 'notifications',
    cat: 'Dashboard',
    q: 'Notifications bell',
    short: 'Per-cabinet inbox in the dashboard',
    keywords: 'notifications bell unread telegram alerts',
    body: `<p>The bell lists alerts for <strong>your cabinet</strong> (session, unread LinkedIn, brain analysis, etc.). Open an item or Read all to clear unread.</p>
      <p>Optional Telegram copy uses your Chat ID. Support FAQ-bot replies stay in the headphones chat and do not create bell/Telegram noise until you request a human.</p>`,
  },
  {
    id: 'billing',
    cat: 'Account',
    q: 'Trial, plans & billing',
    short: 'Profile plans; Stripe checkout',
    keywords: 'billing stripe trial plan subscription payment leads limit',
    body: `<p>New cabinets start on a <strong>trial</strong> with a lead limit shown in Profile / plans. Paid plans unlock higher limits and support tiers as listed on the pricing cards.</p>
      <p>Checkout uses Stripe; manage status from Profile. Past-due or canceled subscriptions may pause automation until billing is fixed.</p>`,
  },
  {
    id: 'google-signin',
    cat: 'Account',
    q: 'Google Sign-In',
    short: 'Same Google client as Gmail Connect',
    keywords: 'google sign in login register verify email',
    body: `<p>You can register with email verification (link + code) or use <strong>Google Sign-In</strong> on the login page. Email must be verified before a password cabinet can sign in.</p>
      <p>Landing always stays public at halo.waffiweb.com; your cabinet lives under <code>/dashboard/…</code> after login.</p>`,
  },
  {
    id: 'support',
    cat: 'Help',
    q: 'Support chat & instant help',
    short: 'FAQ bot first · Talk to a person anytime',
    keywords: 'support chat help headphones fab message faq rag bot human',
    body: `<p>Tap the headphones button (bottom-right) → <strong>Chat</strong>. By default an <strong>instant help</strong> bot answers from this FAQ only (same answers as the FAQ page).</p>
      <ul>
        <li>Green bubbles are yours; help replies sit on the other side.</li>
        <li>Under each bot reply, <strong>Talk to a person</strong> pauses the bot for 24 hours and notifies the WAFFi team — then this chat works like classic human support.</li>
        <li>The same menu’s <strong>FAQ</strong> opens the searchable topic grid / setup guide.</li>
      </ul>`,
  },
  {
    id: 'cabinets',
    cat: 'Account',
    q: 'What is a cabinet?',
    short: 'Your isolated HALO workspace',
    keywords: 'cabinet workspace tenant multi account',
    body: `<p>Each signup is a <strong>cabinet</strong> (workspace): its own CRM leads, Brain, channel sessions, notifications, and support thread. Settings and sessions do not mix with other cabinets.</p>
      <p>LinkedIn automation for non-WAFFi cabinets runs when that cabinet is eligible (session + stages on); the dashboard always shows your own cabinet’s data only.</p>`,
  },
];

export function htmlToPlain(html) {
  return String(html || '')
    .replace(/<\s*br\s*\/?\s*>/gi, '\n')
    .replace(/<\/\s*p\s*>/gi, '\n\n')
    .replace(/<\/\s*li\s*>/gi, '\n')
    .replace(/<\s*li[^>]*>/gi, '• ')
    .replace(/<\/\s*(ol|ul)\s*>/gi, '\n')
    .replace(/<\s*\/?\s*strong\s*>/gi, '')
    .replace(/<\s*\/?\s*em\s*>/gi, '')
    .replace(/<\s*a[^>]*>/gi, '')
    .replace(/<\/\s*a\s*>/gi, '')
    .replace(/<\s*code[^>]*>/gi, '')
    .replace(/<\/\s*code\s*>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Documents for Cohere Chat RAG (`documents[].data`). */
export function faqDocumentsForRag() {
  return FAQ_TILES.filter((t) => t.body || t.openSetup).map((t) => {
    const text = t.openSetup
      ? 'Open the in-app First-time setup / starting guide with the markdown link [starting guide](halo:setup) (or headphones → FAQ → First-time setup). It walks through LinkedIn session and LLM keys. Prefer that halo:setup link in answers so the operator can open the guide in one click. FAQ page link: [FAQ](halo:faq).'
      : htmlToPlain(t.body);
    const clipped = text.length > 1800 ? `${text.slice(0, 1800)}…` : text;
    return {
      id: t.id,
      data: {
        title: t.q,
        category: t.cat,
        summary: t.short,
        text: clipped,
      },
    };
  });
}

export function listFaqTiles() {
  return FAQ_TILES.map((t) => ({
    id: t.id,
    cat: t.cat,
    q: t.q,
    short: t.short,
    keywords: t.keywords || '',
    openSetup: !!t.openSetup,
    body: t.body || '',
  }));
}
