/**
 * Lowest-priority outbound queue for manual Conversation sends (LI / X / IG).
 * Email is sent immediately via Gmail OAuth and never enters this file.
 * One Chromium owner at a time — agent drains only when cycle.lock is free.
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { dataRoot } from './dataRoot.js';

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
    workspaceId: String(job.workspaceId || '').trim() || 'default',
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

/** Next queued job (does not mutate). */
export function peekManualSend(opts = {}) {
  const file = manualSendQueuePath(opts.root || dataRoot());
  return readQueue(file).items.find((i) => i.status === 'queued') || null;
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

export function pendingManualSendCount(opts = {}) {
  return listManualSendQueue(opts).filter((i) => i.status === 'queued').length;
}
