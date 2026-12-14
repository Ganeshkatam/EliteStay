import { describe, it, expect, vi, beforeEach } from 'vitest';
import { searchListings } from '@/features/listings/api/queries';
import {
  SEARCH_DEFAULTS,
  type SearchFilters,
} from '@/features/search/lib/search-params';
import * as accommodationTypes from '@/features/search/lib/accommodation-types';
import * as supabaseServer from '@/lib/supabase/server';

function makeFilters(overrides: Partial<SearchFilters> = {}): SearchFilters {
  return {
    ...SEARCH_DEFAULTS,
    ...overrides,
  };
}

describe('Strict Search Results', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns empty results when accommodationType does not resolve to a valid ID', async () => {
    vi.spyOn(
      accommodationTypes,
      'resolveAccommodationTypeId'
    ).mockResolvedValue(null);
    const rpcMock = vi.fn();
    vi.spyOn(supabaseServer, 'createClient').mockResolvedValue({
      rpc: rpcMock,
    } as never);

    const res = await searchListings(
      makeFilters({ accommodationType: 'non-existent-type' })
    );

    expect(res.data).toEqual([]);
    expect(res.total).toBe(0);
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it('returns empty results when minPrice exceeds maxPrice', async () => {
    const rpcMock = vi.fn();
    vi.spyOn(supabaseServer, 'createClient').mockResolvedValue({
      rpc: rpcMock,
    } as never);

    const res = await searchListings(
      makeFilters({ minPrice: 30000, maxPrice: 10000 })
    );

    expect(res.data).toEqual([]);
    expect(res.total).toBe(0);
    expect(rpcMock).not.toHaveBeenCalled();
  });

  it('returns empty results when map bounding box is inverted', async () => {
    const rpcMock = vi.fn();
    vi.spyOn(supabaseServer, 'createClient').mockResolvedValue({
      rpc: rpcMock,
    } as never);

    const res = await searchListings(
      makeFilters({ minLat: 20, maxLat: 10, minLng: 70, maxLng: 80 })
    );

    expect(res.data).toEqual([]);
    expect(res.total).toBe(0);
    expect(rpcMock).not.toHaveBeenCalled();
  });
});
