import { describe, it, expect, beforeEach, vi } from 'vitest';
import { BrowserCache } from '@/lib/cache/browser-cache';

describe('BrowserCache (localStorage + SWR)', () => {
  beforeEach(() => {
    BrowserCache.clear();
    window.localStorage.clear();
  });

  it('stores and retrieves fresh entries without marking them stale', () => {
    const now = 1_000_000;
    BrowserCache.set(
      'test-key',
      { items: [1, 2, 3] },
      { ttlMs: 5000, swrMs: 10000 },
      now
    );

    const hit = BrowserCache.get<{ items: number[] }>('test-key', now + 2000);
    expect(hit).toEqual({ data: { items: [1, 2, 3] }, isStale: false });
  });

  it('marks entries as stale inside the SWR window and evicts after ttl + swr', () => {
    const now = 1_000_000;
    BrowserCache.set('swr-key', 'v1', { ttlMs: 5000, swrMs: 10000 }, now);

    const staleHit = BrowserCache.get<string>('swr-key', now + 7000);
    expect(staleHit).toEqual({ data: 'v1', isStale: true });

    const expired = BrowserCache.get<string>('swr-key', now + 16000);
    expect(expired).toBeNull();
  });

  it('serves stale data immediately and revalidates in background via fetchSWR', async () => {
    const now = Date.now();
    BrowserCache.set(
      'home-section:pg',
      ['old'],
      { ttlMs: -1, swrMs: 60_000 },
      now
    );

    const fetcher = vi.fn().mockResolvedValue(['fresh']);
    const onRevalidate = vi.fn();

    const result = await BrowserCache.fetchSWR('home-section:pg', fetcher, {
      ttlMs: 60_000,
      swrMs: 60_000,
      onRevalidate,
    });

    expect(result).toEqual(['old']);
    expect(fetcher).toHaveBeenCalledTimes(1);

    await vi.waitFor(() => {
      expect(onRevalidate).toHaveBeenCalledWith(['fresh']);
    });

    const updated = BrowserCache.get<string[]>('home-section:pg');
    expect(updated?.data).toEqual(['fresh']);
    expect(updated?.isStale).toBe(false);
  });

  it('clears entries by prefix', () => {
    BrowserCache.set('home-section:pg', [1]);
    BrowserCache.set('other:item', [2]);

    BrowserCache.clear('home-section:');

    expect(BrowserCache.get('home-section:pg')).toBeNull();
    expect(BrowserCache.get('other:item')?.data).toEqual([2]);
  });
});
