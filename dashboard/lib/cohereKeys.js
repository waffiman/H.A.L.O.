/**
 * Shared Cohere API key cascade for agent + dashboard.
 * Env (any of):
 *   COHERE_API_KEYS=key1,key2,key3
 *   COHERE_API_KEY / CO_API_KEY
 *   COHERE_API_KEY_2 … COHERE_API_KEY_8
 * On trial/quota/auth failures, try the next key and stick to the first that works.
 */

let cohereKeyCursor = 0;

function readBag(envBag, key) {
  if (envBag && Object.prototype.hasOwnProperty.call(envBag, key) && envBag[key] != null) {
    return String(envBag[key]);
  }
  return process.env[key];
}

/** @param {Record<string, string>|undefined} envBag — optional .env object (dashboard) */
export function listCohereApiKeys(envBag = undefined) {
  const out = [];
  const push = (raw) => {
    const v = String(raw || '').trim();
    if (v && !out.includes(v)) out.push(v);
  };

  const csv = readBag(envBag, 'COHERE_API_KEYS') || '';
  for (const part of String(csv).split(/[,;\n\r\t]+/)) push(part);

  push(readBag(envBag, 'COHERE_API_KEY'));
  push(readBag(envBag, 'CO_API_KEY'));
  for (let i = 2; i <= 8; i += 1) push(readBag(envBag, `COHERE_API_KEY_${i}`));
  return out;
}

export function hasCohereApiKey(envBag = undefined) {
  return listCohereApiKeys(envBag).length > 0;
}

export function isCohereRetryableKeyError(status, errText) {
  const code = Number(status) || 0;
  if (code === 401 || code === 403 || code === 429) return true;
  return /trial key|1000 API calls|rate limit|too many requests|invalid api key|quota|credit|payment|billing/i.test(
    String(errText || '')
  );
}

/**
 * Call fn(apiKey, index) trying each configured key from the sticky cursor.
 * Throw from fn with { status } / message matching isCohereRetryableKeyError to rotate.
 * @template T
 * @param {(apiKey: string, index: number) => Promise<T>} fn
 * @param {Record<string, string>|undefined} envBag
 * @returns {Promise<T>}
 */
export async function withCohereApiKey(fn, envBag = undefined) {
  const keys = listCohereApiKeys(envBag);
  if (!keys.length) {
    const err = new Error('COHERE_API_KEY missing');
    err.code = 'COHERE_NO_KEYS';
    throw err;
  }
  const n = keys.length;
  let lastErr = null;
  for (let i = 0; i < n; i += 1) {
    const idx = (cohereKeyCursor + i) % n;
    const key = keys[idx];
    try {
      const result = await fn(key, idx);
      cohereKeyCursor = idx;
      return result;
    } catch (e) {
      lastErr = e;
      const status = e?.status || e?.httpStatus || 0;
      const msg = e?.message || String(e);
      if (!isCohereRetryableKeyError(status, msg)) throw e;
      console.warn(`[cohere] key #${idx + 1}/${n} failed (${String(msg).slice(0, 140)}); trying next`);
    }
  }
  throw lastErr || new Error('All Cohere API keys failed');
}
