import { Suspense } from 'react';
import { GuestService } from '@/features/guest/services/guest.service';
import { GuestHomeWorkspace } from '@/features/guest/discovery/home/components/GuestHomeWorkspace';
import { HomeHero } from '@/features/guest/discovery/home/components/HomeHero';
import { Container } from '@/components/layout/Container';
import { Skeleton } from '@/components/ui/skeleton';
import { ListingCardSkeleton } from '@/components/ui/listing-card-skeleton';
import { observeServerComponent } from '@/lib/observability/instrumentation/react-observer';

function HomeFeedFallback() {
  return (
    <div className="flex flex-col pb-16 pt-0 gap-6 w-full">
      <HomeHero />
      <Container className="py-2">
        <Skeleton className="h-6 w-48 rounded-lg mb-4" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-[116px] rounded-2xl border border-slate-200/70 bg-white p-4 flex flex-col justify-between"
            >
              <Skeleton className="h-9 w-9 rounded-xl" />
              <Skeleton className="h-4 w-20 rounded-md" />
            </div>
          ))}
        </div>
      </Container>
      <Container className="py-2">
        <Skeleton className="h-6 w-56 rounded-lg mb-4" />
        <div className="flex overflow-hidden gap-6 pb-6 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          {Array.from({ length: 5 }).map((_, i) => (
            <ListingCardSkeleton
              key={i}
              className="shrink-0 w-[70vw] sm:w-[240px] md:w-[220px] lg:w-[200px]"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}

async function HomeContent() {
  const viewModel = await GuestService.getHomeData();
  return <GuestHomeWorkspace viewModel={viewModel} />;
}

export default async function HomePage() {
  return observeServerComponent('HomePage', async () => {
    return (
      <div className="flex min-h-screen flex-col">
        <Suspense fallback={<HomeFeedFallback />}>
          <HomeContent />
        </Suspense>
      </div>
    );
  });
}
