/**
 * Lowest-priority outbound queue for manual Conversation sends (LI / X / IG).
 * Email is sent immediately via Gmail OAuth and never enters this file.
 * One Chromium owner at a time — agent drains only when cycle.lock is free.
 *
 * Queues live per cabinet:
 *   default → <platformRoot>/manual_send_queue.json
 *   others  → <platformRoot>/halo-tenants/<workspaceId>/manual_send_queue.json
 * Stage M peeks across every cabinet on equal footing (oldest queued wins).
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { dataRoot } from './dataRoot.js';

const TENANTS_DIRNAME = 'halo-tenants';
const DEFAULT_WORKSPACE = 'default';

/** Agent / VPS platform root (always /app), ignoring a mid-job TENANT_DATA_ROOT. */
export function platformRoot() {
  return process.cwd();
}

export function manualSendQueuePath(root = dataRoot()) {
  return path.join(root, 'manual_send_queue.json');
}

function readQueue(file) {
  try {
    if (!fs.existsSync(file)) return { items: [] };
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    return { items: Array.isArray(raw?.items) ? raw.items : [] };
  } catch {
    return { items: [] };
  }
}

function writeQueue(file, items) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify({ items, updatedAt: new Date().toISOString() }, null, 2));
  fs.renameSync(tmp, file);
}

/**
 * Every cabinet root that may own a manual queue (default + halo-tenants/*).
 * @returns {{ workspaceId: string, root: string }[]}
 */
export function listCabinetQueueRoots(opts = {}) {
  const base = path.resolve(opts.platformRoot || platformRoot());
  const out = [{ workspaceId: DEFAULT_WORKSPACE, root: base }];
  const tenantsDir = path.join(base, TENANTS_DIRNAME);
  let names = [];
  try {
    names = fs.readdirSync(tenantsDir);
  } catch {
    return out;
  }
  for (const name of names) {
    const ws = String(name || '').trim();
    if (!ws || ws === DEFAULT_WORKSPACE) continue;
    const root = path.join(tenantsDir, ws);
    try {
      if (!fs.statSync(root).isDirectory()) continue;
    } catch {
      continue;
    }
    out.push({ workspaceId: ws, root });
  }
  return out;
}

/**
 * @param {object} job
 * @param {{ root?: string }} [opts]
 */
export function enqueueManualSend(job, opts = {}) {
  const file = manualSendQueuePath(opts.root || dataRoot());
  const q = readQueue(file);
  const id = String(job.id || crypto.randomBytes(8).toString('hex'));
  const item = {
    id,
    leadId: String(job.leadId || '').trim(),
    workspaceId: String(job.workspaceId || '').trim() || DEFAULT_WORKSPACE,
    channel: String(job.channel || '').trim().toLowerCase(),
    text: String(job.text || '').trim(),
    leadUrl: String(job.leadUrl || '').trim(),
    leadName: String(job.leadName || '').trim(),
    status: 'queued',
    createdAt: new Date().toISOString(),
    attempts: 0,
    lastError: '',
  };
  if (!item.leadId || !item.text || !item.channel) {
    throw new Error('manual send requires leadId, channel, text');
  }
  q.items.push(item);
  writeQueue(file, q.items);
  return item;
}

/** Next queued job in one cabinet root (does not mutate). */
export function peekManualSend(opts = {}) {
  const file = manualSendQueuePath(opts.root || dataRoot());
  return readQueue(file).items.find((i) => i.status === 'queued') || null;
}

/**
 * Oldest queued job across all cabinets (default + every halo-tenants/*).
 * @returns {{ job: object, root: string, workspaceId: string } | null}
 */
export function peekManualSendGlobal(opts = {}) {
  let best = null;
  for (const cab of listCabinetQueueRoots(opts)) {
    const job = peekManualSend({ root: cab.root });
    if (!job) continue;
    const t = Date.parse(job.createdAt || '') || 0;
    if (!best || t < best.t) {
      best = {
        job,
        root: cab.root,
        workspaceId: String(job.workspaceId || cab.workspaceId || DEFAULT_WORKSPACE).trim() || cab.workspaceId,
        t,
      };
    }
  }
  return best
    ? { job: best.job, root: best.root, workspaceId: best.workspaceId }
    : null;
}

export function listManualSendQueue(opts = {}) {
  const file = manualSendQueuePath(opts.root || dataRoot());
  return readQueue(file).items;
}

export function markManualSend(id, patch = {}, opts = {}) {
  const file = manualSendQueuePath(opts.root || dataRoot());
  const q = readQueue(file);
  const idx = q.items.findIndex((i) => i.id === id);
  if (idx < 0) return null;
  q.items[idx] = { ...q.items[idx], ...patch, updatedAt: new Date().toISOString() };
  writeQueue(file, q.items);
  return q.items[idx];
}

/** Drop finished / failed older than keepMs (default 7d). */
export function pruneManualSendQueue(opts = {}) {
  const keepMs = Number(opts.keepMs || 7 * 24 * 60 * 60 * 1000);
  const file = manualSendQueuePath(opts.root || dataRoot());
  const q = readQueue(file);
  const cutoff = Date.now() - keepMs;
  const next = q.items.filter((i) => {
    if (i.status === 'queued' || i.status === 'sending') return true;
    const t = Date.parse(i.updatedAt || i.createdAt || '') || 0;
    return t >= cutoff;
  });
  if (next.length !== q.items.length) writeQueue(file, next);
  return next.length;
}

export function pruneAllManualSendQueues(opts = {}) {
  let n = 0;
  for (const cab of listCabinetQueueRoots(opts)) {
    n += pruneManualSendQueue({ ...opts, root: cab.root });
  }
  return n;
}

/** Re-queue items stuck in `sending` after agent restart / crash. */
export function requeueStuckManualSends(opts = {}) {
  const maxAgeMs = Number(opts.maxAgeMs || 10 * 60 * 1000);
  let n = 0;
  for (const cab of listCabinetQueueRoots(opts)) {
    for (const it of listManualSendQueue({ root: cab.root })) {
      if (it.status !== 'sending') continue;
      const age = Date.now() - (Date.parse(it.updatedAt || it.createdAt || '') || 0);
      if (age < maxAgeMs) continue;
      markManualSend(
        it.id,
        { status: 'queued', lastError: 'requeued_after_stuck_sending' },
        { root: cab.root }
      );
      n += 1;
      console.log(
        `Manual send ${it.id} (${cab.workspaceId}): re-queued after stuck sending (${Math.round(age / 1000)}s)`
      );
    }
  }
  return n;
}

export function pendingManualSendCount(opts = {}) {
  return listManualSendQueue(opts).filter((i) => i.status === 'queued').length;
}

/** Queued jobs across every cabinet. */
export function pendingManualSendCountGlobal(opts = {}) {
  return listCabinetQueueRoots(opts).reduce(
    (n, cab) => n + pendingManualSendCount({ root: cab.root }),
    0
  );
}
