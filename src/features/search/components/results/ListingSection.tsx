'use client';

import { useEffect, useRef, useState } from 'react';
import { ListingCardData } from '@/features/listings/types';
import { ListingCard } from '@/features/guest/discovery/shared/components/ListingCard';
import { ListingCardSkeleton } from '@/components/ui/listing-card-skeleton';
import { SPACING } from '@/config/spacing';
import { SearchViewMode } from '../../types';
import { useSearchUI } from '../../context/SearchProvider';
import { cn } from '@/lib/utils';

const INITIAL_BATCH_SIZE = 6;
const BATCH_INCREMENT = 6;

interface ListingSectionProps {
  listings: ListingCardData[];
  viewMode?: SearchViewMode;
}

function ProgressiveListingGrid({
  listings,
  viewMode,
  isSearching,
}: {
  listings: ListingCardData[];
  viewMode: SearchViewMode;
  isSearching: boolean;
}) {
  const [visibleCount, setVisibleCount] = useState(() =>
    Math.min(INITIAL_BATCH_SIZE, listings.length)
  );
  const sentinelRef = useRef<HTMLDivElement>(null);

  const hasMore = visibleCount < listings.length;
  const visibleListings = listings.slice(0, visibleCount);
  const remainingCount = Math.min(3, listings.length - visibleCount);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + BATCH_INCREMENT, listings.length)
          );
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, listings.length]);

  const gridClasses =
    viewMode === SearchViewMode.LIST
      ? 'grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 w-full'
      : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 w-full';

  return (
    <div className="relative w-full">
      <div
        className={cn(
          gridClasses,
          'transition-opacity duration-200',
          isSearching ? 'opacity-55 pointer-events-none' : 'opacity-100'
        )}
        style={{ gap: SPACING.SEARCH_LAYOUT.cardGap }}
      >
        {visibleListings.map((listing, index) => (
          <ListingCard
            key={listing.publicId}
            listing={listing}
            priority={index < 4}
          />
        ))}

        {hasMore &&
          Array.from({ length: remainingCount }).map((_, idx) => (
            <ListingCardSkeleton key={`pending-${idx}`} />
          ))}
      </div>

      {hasMore && <div ref={sentinelRef} className="h-6 w-full" aria-hidden />}
    </div>
  );
}

export function ListingSection({
  listings,
  viewMode = SearchViewMode.SPLIT,
}: ListingSectionProps) {
  const { isSearching } = useSearchUI();
  const listingsKey = listings.map((l) => l.publicId).join(',');

  return (
    <ProgressiveListingGrid
      key={listingsKey}
      listings={listings}
      viewMode={viewMode}
      isSearching={isSearching}
    />
  );
}
