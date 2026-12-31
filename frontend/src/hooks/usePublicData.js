import { useEffect, useSyncExternalStore } from 'react';
import api from '../services/api';

const FRESH_FOR = 60_000;
const RETRY_AFTER = 10_000;
const MAX_ENTRIES = 80;
const pending = { data: undefined, loading: true, error: null };
const disabled = { ...pending, loading: false };
const cache = new Map();
const listeners = new Set();

function notify() {
  listeners.forEach(listener => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function load(url, maxAge) {
  const existing = cache.get(url);
  if (existing?.request || (existing?.snapshot.data !== undefined && Date.now() - existing.updatedAt < maxAge)) {
    return;
  }
  if (existing?.retryAt > Date.now()) return;

  const entry = {
    snapshot: existing?.snapshot.data === undefined ? pending : existing.snapshot,
    updatedAt: existing?.updatedAt ?? 0,
  };
  cache.delete(url);
  cache.set(url, entry);
  notify();
  entry.request = api.get(url)
    .then(({ data }) => {
      entry.snapshot = { data, loading: false, error: null };
      entry.updatedAt = Date.now();
    })
    .catch(error => {
      entry.snapshot = { data: entry.snapshot.data, loading: false, error };
      entry.retryAt = Date.now() + RETRY_AFTER;
    })
    .finally(() => {
      entry.request = null;
      if (cache.get(url) !== entry) return;
      for (const [key, cached] of cache) {
        if (cache.size <= MAX_ENTRIES) break;
        if (!cached.request && key !== url) cache.delete(key);
      }
      notify();
    });
}

api.interceptors.response.use(response => {
  const { method, headers } = response.config;
  if (method !== 'get' && headers.has('Authorization')) {
    cache.clear();
    notify();
  }
  return response;
});

export default function usePublicData(path, { params, maxAge = FRESH_FOR } = {}) {
  const search = new URLSearchParams(params).toString();
  const url = path && (search ? `${path}?${search}` : path);
  const empty = url ? pending : disabled;
  const snapshot = useSyncExternalStore(
    subscribe,
    () => cache.get(url)?.snapshot ?? empty,
    () => empty,
  );

  useEffect(() => {
    if (url) load(url, maxAge);
  }, [url, maxAge]);

  return snapshot;
}
