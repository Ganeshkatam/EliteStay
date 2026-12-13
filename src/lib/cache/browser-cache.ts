import { APP_VERSION } from '@/config/version';

const CACHE_PREFIX = 'elitestay:cache:v1:';
const DEFAULT_TTL_MS = 2 * 60 * 1000; // 2 minutes fresh
const DEFAULT_SWR_MS = 10 * 60 * 1000; // 10 minutes stale-while-revalidate

interface CacheEnvelope<T> {
  data: T;
  cachedAt: number;
  ttlMs: number;
  swrMs: number;
  version: string;
}

export interface BrowserCacheOptions {
  ttlMs?: number;
  swrMs?: number;
}

export interface BrowserCacheLookup<T> {
  data: T;
  isStale: boolean;
}

const memoryFallback = new Map<string, CacheEnvelope<unknown>>();

function buildKey(key: string): string {
  return `${CACHE_PREFIX}${key}`;
}

function evictOldestEntries(count = 5): void {
  if (typeof window === 'undefined') return;
  try {
    const entries: { key: string; cachedAt: number }[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const storageKey = window.localStorage.key(i);
      if (!storageKey || !storageKey.startsWith(CACHE_PREFIX)) continue;
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) continue;
      try {
        const parsed = JSON.parse(raw) as Partial<CacheEnvelope<unknown>>;
        entries.push({
          key: storageKey,
          cachedAt: typeof parsed.cachedAt === 'number' ? parsed.cachedAt : 0,
        });
      } catch {
        entries.push({ key: storageKey, cachedAt: 0 });
      }
    }
    entries.sort((a, b) => a.cachedAt - b.cachedAt);
    for (const item of entries.slice(0, count)) {
      window.localStorage.removeItem(item.key);
      memoryFallback.delete(item.key);
    }
  } catch {
    // Ignore storage access errors
  }
}

export const BrowserCache = {
  get<T>(key: string, now = Date.now()): BrowserCacheLookup<T> | null {
    const fullKey = buildKey(key);
    let envelope: CacheEnvelope<T> | undefined = memoryFallback.get(fullKey) as
      CacheEnvelope<T> | undefined;

    if (!envelope && typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(fullKey);
        if (raw) {
          envelope = JSON.parse(raw) as CacheEnvelope<T>;
          memoryFallback.set(fullKey, envelope);
        }
      } catch {
        return null;
      }
    }

    if (!envelope) return null;

    if (envelope.version !== APP_VERSION) {
      this.remove(key);
      return null;
    }

    const age = now - envelope.cachedAt;
    if (age > envelope.ttlMs + envelope.swrMs) {
      this.remove(key);
      return null;
    }

    return {
      data: envelope.data,
      isStale: age > envelope.ttlMs,
    };
  },

  set<T>(
    key: string,
    data: T,
    options: BrowserCacheOptions = {},
    now = Date.now()
  ): void {
    const fullKey = buildKey(key);
    const envelope: CacheEnvelope<T> = {
      data,
      cachedAt: now,
      ttlMs: options.ttlMs ?? DEFAULT_TTL_MS,
      swrMs: options.swrMs ?? DEFAULT_SWR_MS,
      version: APP_VERSION,
    };

    memoryFallback.set(fullKey, envelope);

    if (typeof window !== 'undefined') {
      const serialized = JSON.stringify(envelope);
      try {
        window.localStorage.setItem(fullKey, serialized);
      } catch {
        // Evict oldest cache entries on QuotaExceededError and retry once
        evictOldestEntries(5);
        try {
          window.localStorage.setItem(fullKey, serialized);
        } catch {
          // Ignore if still full
        }
      }
    }
  },

  remove(key: string): void {
    const fullKey = buildKey(key);
    memoryFallback.delete(fullKey);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(fullKey);
      } catch {
        // Ignore storage errors
      }
    }
  },

  clear(prefix = ''): void {
    const targetPrefix = buildKey(prefix);
    for (const k of Array.from(memoryFallback.keys())) {
      if (k.startsWith(targetPrefix)) {
        memoryFallback.delete(k);
      }
    }
    if (typeof window !== 'undefined') {
      try {
        const toDelete: string[] = [];
        for (let i = 0; i < window.localStorage.length; i++) {
          const storageKey = window.localStorage.key(i);
          if (storageKey && storageKey.startsWith(targetPrefix)) {
            toDelete.push(storageKey);
          }
        }
        toDelete.forEach((k) => window.localStorage.removeItem(k));
      } catch {
        // Ignore storage errors
      }
    }
  },

  async fetchSWR<T>(
    key: string,
    fetcher: () => Promise<T>,
    options: BrowserCacheOptions & { onRevalidate?: (fresh: T) => void } = {}
  ): Promise<T> {
    const cached = this.get<T>(key);

    if (cached && !cached.isStale) {
      return cached.data;
    }

    if (cached && cached.isStale) {
      // Serve stale data immediately and revalidate in the background
      void fetcher()
        .then((fresh) => {
          this.set(key, fresh, options);
          options.onRevalidate?.(fresh);
        })
        .catch(() => {
          // Keep stale data on network failure
        });
      return cached.data;
    }

    const fresh = await fetcher();
    this.set(key, fresh, options);
    return fresh;
  },
};
