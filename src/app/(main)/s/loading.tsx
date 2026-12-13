import { Skeleton } from '@/components/ui/skeleton';
import { ListingCardSkeleton } from '@/components/ui/listing-card-skeleton';

export default function SearchLoading() {
  return (
    <div className="min-h-screen bg-white">
      {/* Search Filter Toolbar Skeleton */}
      <div className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-md px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Skeleton className="h-9 w-40 rounded-full" />
            <Skeleton className="h-9 w-28 rounded-full" />
            <Skeleton className="h-9 w-32 rounded-full" />
            <Skeleton className="h-9 w-24 rounded-full hidden sm:block" />
            <Skeleton className="h-9 w-28 rounded-full hidden md:block" />
          </div>

          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-28 rounded-full" />
            <Skeleton className="h-9 w-20 rounded-full hidden md:block" />
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Results Pane */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Skeleton className="h-6 w-52 rounded-lg" />
                <Skeleton className="h-4 w-36 rounded-md" />
              </div>
              <Skeleton className="h-8 w-28 rounded-full hidden sm:block" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <ListingCardSkeleton key={i} imageAspect="4/3" />
              ))}
            </div>
          </div>

          {/* Right Map Pane */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-5">
            <div className="sticky top-20 h-[calc(100vh-6.5rem)] rounded-2xl border border-slate-200/80 bg-slate-50 overflow-hidden relative p-4 flex flex-col justify-between">
              <div className="flex justify-center pt-1">
                <Skeleton className="h-9 w-44 rounded-full" />
              </div>

              <div className="flex flex-col items-center justify-center gap-2.5">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-3.5 w-28 rounded-md" />
              </div>

              <div className="flex justify-end gap-1.5">
                <Skeleton className="h-8 w-8 rounded-lg" />
                <Skeleton className="h-8 w-8 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
