import React from 'react';

const CHUNK_RELOAD_STORAGE_KEY = 'ca_chunk_reload_at';
const CHUNK_RELOAD_COOLDOWN_MS = 15_000;
const CHUNK_RETRY_DELAY_MS = 300;

const CHUNK_ERROR_PATTERNS = [
  'failed to fetch dynamically imported module',
  'importing a module script failed',
  'error loading dynamically imported module',
  'chunkloaderror',
  'loading chunk',
  'unable to preload css',
];

export function isChunkLoadError(error: unknown): boolean {
  const message =
    error instanceof Error
      ? `${error.name} ${error.message}`
      : typeof error === 'string'
        ? error
        : '';
  const lower = message.toLowerCase();
  return CHUNK_ERROR_PATTERNS.some((pattern) => lower.includes(pattern));
}

export function reloadOnceForChunkError(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;
  const now = Date.now();
  try {
    const raw = window.sessionStorage.getItem(CHUNK_RELOAD_STORAGE_KEY);
    const lastReloadAt = raw ? Number(raw) : 0;
    if (Number.isFinite(lastReloadAt) && now - lastReloadAt < CHUNK_RELOAD_COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(CHUNK_RELOAD_STORAGE_KEY, String(now));
  } catch {
    // Ignore sessionStorage errors in private mode
  }
  window.location.reload();
  return true;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function lazyWithRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>
): React.LazyExoticComponent<T> {
  return React.lazy(async () => {
    try {
      return await factory();
    } catch {
      await new Promise((resolve) => window.setTimeout(resolve, CHUNK_RETRY_DELAY_MS));
      try {
        return await factory();
      } catch (retryErr) {
        if (isChunkLoadError(retryErr) && reloadOnceForChunkError()) {
          // Keep Suspense fallback visible while the browser reloads
          return new Promise<{ default: T }>(() => {});
        }
        throw retryErr;
      }
    }
  });
}
