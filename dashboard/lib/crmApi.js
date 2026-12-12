/**
 * Dashboard-side Supabase CRM (reads .env via APP_ROOT).
 * Pass workspaceId to scope to a cabinet; default WORKSPACE_ID / `default`.
 */
import { createClient } from '@supabase/supabase-js';
import { readEnvFile } from './env.js';

export const CRM_STATUSES = [
  'Lead😴',
  'Conversation 💬',
  'Active ✅',
  'Lost❌',
];

export function crmBackend(env = readEnvFile()) {
  return String(env.CRM_BACKEND || 'notion').trim().toLowerCase() === 'supabase'
    ? 'supabase'
    : 'notion';
}

export function supabaseConfigured(env = readEnvFile()) {
  return Boolean(
    (env.SUPABASE_URL || '').trim() && (env.SUPABASE_SERVICE_ROLE_KEY || '').trim()
  );
}

function client(env = readEnvFile()) {
  const url = (env.SUPABASE_URL || '').trim();
  const key = (env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!url || !key) throw new Error('Supabase credentials missing');
  return createClient(url, key, { auth: { persistSession: false } });
}

function ws(env = readEnvFile(), workspaceId) {
  if (workspaceId != null && String(workspaceId).trim()) return String(workspaceId).trim();
  return String(env.WORKSPACE_ID || 'default').trim() || 'default';
}

function extraLinkKind(url) {
  let host = '';
  try {
    host = new URL(url).hostname.replace(/^www\./i, '').toLowerCase();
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

function rowToLead(row) {
  return {
    id: row.id,
    name: String(row.name || '').trim(),
    url: String(row.link || '').trim(),
    msg: String(row.ice_breaker || ''),
    location: String(row.location || '').trim(),
    timezone: String(row.timezone || '').trim(),
    email: String(row.email || '').trim(),
    lostReason: String(row.lost_reason || '').trim(),
    messengerApp: String(row.messenger_app || '').trim(),
    messengerValue: String(row.messenger_value || '').trim(),
    leadScore: row.lead_score == null || row.lead_score === '' ? null : Number(row.lead_score),
    scoreBreakdown:
      row.score_breakdown && typeof row.score_breakdown === 'object' ? row.score_breakdown : null,
    processingAt: row.processing_at || null,
    status: (() => {
      const raw = String(row.status || '').trim();
      if (raw === 'Proposal 1️⃣' || raw === 'Proposal 1') return 'Lead😴';
      if (raw === 'Proposal 2️⃣' || raw === 'Proposal 2') return 'Conversation 💬';
      return raw;
    })(),
    notes: String(row.notes || ''),
    contactChannel: String(row.contact_channel || '').trim(),
    headline: String(row.headline || '').trim(),
    company: String(row.company || '').trim(),
    about: String(row.about || '').trim(),
    extraLinks: Array.isArray(row.extra_links)
      ? row.extra_links
          .map((item) => ({
            url: String(item?.url || '').trim(),
            kind: String(item?.kind || 'website').trim() || 'website',
          }))
          .filter((item) => item.url)
      : [],
    deepResearchedAt: row.deep_researched_at || null,
  };
}

export async function countByStatus(env = readEnvFile(), workspaceId) {
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const counts = {};
  for (const status of CRM_STATUSES) {
    const { count, error } = await sb
      .from('leads')
      .select('*', { count: 'exact', head: true })
      .eq('workspace_id', workspace)
      .eq('status', status);
    if (error) throw new Error(error.message);
    counts[status] = count || 0;
  }
  return { ok: true, counts, cachedAt: new Date().toISOString(), workspaceId: workspace };
}

/** Aggregate Lost❌ leads by `lost_reason` for the analytics chart. */
export async function countLostReasons(env = readEnvFile(), workspaceId) {
  if (crmBackend(env) !== 'supabase' || !supabaseConfigured(env)) {
    return { ok: true, counts: {}, total: 0, workspaceId: ws(env, workspaceId) };
  }
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const counts = {};
  let from = 0;
  const pageSize = 1000;
  for (;;) {
    const { data, error } = await sb
      .from('leads')
      .select('lost_reason')
      .eq('workspace_id', workspace)
      .eq('status', 'Lost❌')
      .range(from, from + pageSize - 1);
    if (error) throw new Error(error.message);
    const rows = data || [];
    for (const row of rows) {
      const key = String(row.lost_reason || '').trim() || 'unset';
      counts[key] = (counts[key] || 0) + 1;
    }
    if (rows.length < pageSize) break;
    from += pageSize;
  }
  const total = Object.values(counts).reduce((s, n) => s + n, 0);
  return { ok: true, counts, total, workspaceId: workspace };
}

export async function listLeadsPage(
  { status, q, page = 1, limit = 50, workspaceId } = {},
  env = readEnvFile()
) {
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const pageSize = Math.min(Math.max(Number(limit) || 50, 1), 200);
  const pageNum = Math.max(Number(page) || 1, 1);
  const from = (pageNum - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = sb
    .from('leads')
    .select('*', { count: 'exact' })
    .eq('workspace_id', workspace)
    .order('updated_at', { ascending: false })
    .range(from, to);

  if (status) query = query.eq('status', status);
  const needle = String(q || '').trim();
  if (needle) {
    const safe = needle.replace(/[%_,]/g, '');
    if (safe) {
      query = query.or(
        `name.ilike.%${safe}%,link.ilike.%${safe}%,ice_breaker.ilike.%${safe}%,location.ilike.%${safe}%,email.ilike.%${safe}%,messenger_value.ilike.%${safe}%,notes.ilike.%${safe}%`
      );
    }
  }

  const { data, error, count } = await query;
  if (error) {
    // PostgREST 416 when page is past the end — return empty instead of failing the CRM UI.
    if (/not satisfiable|PGRST103/i.test(error.message || '')) {
      return {
        ok: true,
        leads: [],
        total: typeof count === 'number' ? count : 0,
        page: pageNum,
        limit: pageSize,
        workspaceId: workspace,
      };
    }
    throw new Error(error.message);
  }
  return {
    ok: true,
    leads: (data || []).map(rowToLead),
    total: count || 0,
    page: pageNum,
    limit: pageSize,
    workspaceId: workspace,
  };
}

export async function getLead(id, env = readEnvFile(), workspaceId) {
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const { data, error } = await sb
    .from('leads')
    .select('*')
    .eq('id', id)
    .eq('workspace_id', workspace)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? rowToLead(data) : null;
}

/** Append a stamped line to lead.notes (manual Conversation / Messages send). */
export async function appendLeadNote(id, text, env = readEnvFile(), workspaceId) {
  const lead = await getLead(id, env, workspaceId);
  if (!lead?.id) throw new Error('Lead not found');
  const stamp = new Date().toISOString();
  const body = String(text || '').trim() || '(empty note)';
  const chunk = `[${stamp}] ${body}`;
  const notes = lead.notes ? `${lead.notes}\n${chunk}` : chunk;
  return patchLead(id, { notes }, env, workspaceId);
}

/**
 * Leads that have at least one parsed chat note (inbound/outbound/full message).
 * Used by the Messages inbox page.
 */
export async function listMessageThreads(
  { q = '', limit = 200, workspaceId } = {},
  env = readEnvFile()
) {
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const pageSize = Math.min(Math.max(Number(limit) || 200, 1), 300);
  // Active chats only — Lost / Lead / outside inbox noise stay out of Messages.
  const { data, error } = await sb
    .from('leads')
    .select('*')
    .eq('workspace_id', workspace)
    .in('status', ['Conversation 💬', 'Active ✅', 'Proposal 2️⃣'])
    .or(
      'notes.ilike.%outbound full:%,notes.ilike.%inbound full:%,notes.ilike.%full message:%'
    )
    .order('updated_at', { ascending: false })
    .limit(pageSize);
  if (error) throw new Error(error.message);

  let leads = (data || []).map(rowToLead);
  const needle = String(q || '').trim().toLowerCase();
  if (needle) {
    leads = leads.filter((lead) => {
      const hay = [lead.name, lead.url, lead.notes, lead.email]
        .map((v) => String(v || '').toLowerCase())
        .join('\n');
      return hay.includes(needle);
    });
  }
  return {
    ok: true,
    leads,
    workspaceId: workspace,
  };
}

export async function patchLead(id, fields, env = readEnvFile(), workspaceId) {
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const patch = {};
  if (fields.name != null) patch.name = String(fields.name).trim().slice(0, 200);
  if (fields.url != null) patch.link = String(fields.url).trim();
  if (fields.status != null) patch.status = String(fields.status);
  if (fields.msg != null) patch.ice_breaker = String(fields.msg);
  if (fields.notes != null) patch.notes = String(fields.notes);
  if (fields.contactChannel != null || fields.contact_channel != null) {
    patch.contact_channel = String(fields.contactChannel ?? fields.contact_channel ?? '')
      .trim()
      .slice(0, 32);
  }
  if (fields.location != null) patch.location = String(fields.location).trim().slice(0, 300);
  if (fields.timezone != null) patch.timezone = String(fields.timezone).trim().slice(0, 64);
  if (fields.email != null) patch.email = String(fields.email).trim().slice(0, 200);
  if (fields.lostReason != null) patch.lost_reason = String(fields.lostReason).trim().slice(0, 64);
  if (fields.messengerApp != null) patch.messenger_app = String(fields.messengerApp).trim().slice(0, 32);
  if (fields.messengerValue != null) {
    patch.messenger_value = String(fields.messengerValue).trim().slice(0, 300);
  }
  if (fields.headline != null) patch.headline = String(fields.headline).trim().slice(0, 300);
  if (fields.company != null) patch.company = String(fields.company).trim().slice(0, 200);
  if (fields.about != null) patch.about = String(fields.about).slice(0, 8000);
  if (fields.extraLinks != null) {
    const list = Array.isArray(fields.extraLinks) ? fields.extraLinks : [];
    patch.extra_links = list
      .map((item) => {
        const url = String(item?.url || item || '').trim().slice(0, 400);
        return url ? { url, kind: extraLinkKind(url) } : null;
      })
      .filter(Boolean)
      .slice(0, 12);
  }
  const { data, error } = await sb
    .from('leads')
    .update(patch)
    .eq('id', id)
    .eq('workspace_id', workspace)
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return rowToLead(data);
}

export async function createLead(fields, env = readEnvFile(), workspaceId) {
  const link = String(fields.url || fields.link || '').trim();
  if (!link || !/linkedin\.com\/in\//i.test(link)) {
    throw new Error('LinkedIn profile Link is required (https://www.linkedin.com/in/…)');
  }
  const nowIso = fields.processingAt || fields.processing_at || new Date().toISOString();
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const { data, error } = await sb
    .from('leads')
    .insert({
      workspace_id: workspace,
      name: String(fields.name || '').trim().slice(0, 200) || 'New lead',
      link,
      status: fields.status || 'Lead😴',
      ice_breaker: String(fields.msg || fields.ice_breaker || ''),
      notes: '',
      processing_at: nowIso,
    })
    .select('*')
    .single();
  if (error) throw new Error(error.message);
  return rowToLead(data);
}

export async function deleteLead(id, env = readEnvFile(), workspaceId) {
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const { error } = await sb.from('leads').delete().eq('id', id).eq('workspace_id', workspace);
  if (error) throw new Error(error.message);
  return { ok: true };
}

function normalizeIdList(ids) {
  return [...new Set((ids || []).map(String).filter(Boolean))];
}

export async function bulkPatchLeads(ids, fields, env = readEnvFile(), workspaceId) {
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const idList = normalizeIdList(ids);
  if (!idList.length) throw new Error('No leads selected');

  const patch = {};
  if (fields.status != null) {
    const status = String(fields.status);
    if (!CRM_STATUSES.includes(status)) throw new Error('Invalid status');
    patch.status = status;
  }
  if (!Object.keys(patch).length) throw new Error('Nothing to update');

  const { data, error } = await sb
    .from('leads')
    .update(patch)
    .eq('workspace_id', workspace)
    .in('id', idList)
    .select('*');
  if (error) throw new Error(error.message);
  return { ok: true, updated: (data || []).map(rowToLead), count: (data || []).length };
}

export async function bulkDeleteLeads(ids, env = readEnvFile(), workspaceId) {
  const sb = client(env);
  const workspace = ws(env, workspaceId);
  const idList = normalizeIdList(ids);
  if (!idList.length) throw new Error('No leads selected');
  const { error } = await sb.from('leads').delete().eq('workspace_id', workspace).in('id', idList);
  if (error) throw new Error(error.message);
  return { ok: true, count: idList.length };
}

export async function validateSupabaseCredentials(url, serviceRoleKey) {
  const sb = createClient(url.trim(), serviceRoleKey.trim(), {
    auth: { persistSession: false },
  });
  const { error } = await sb.from('leads').select('id', { count: 'exact', head: true }).limit(1);
  if (error) {
    if (/does not exist|relation.*leads/i.test(error.message)) {
      throw new Error('leads table not found — run the H.A.L.O. SQL schema in Supabase SQL Editor first');
    }
    throw new Error(error.message);
  }
  return true;
}
