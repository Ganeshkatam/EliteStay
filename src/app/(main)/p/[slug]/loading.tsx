import { Skeleton } from '@/components/ui/skeleton';

export default function PropertyDetailLoading() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-16 rounded-md" />
          <span className="text-slate-300">/</span>
          <Skeleton className="h-4 w-24 rounded-md" />
          <span className="text-slate-300">/</span>
          <Skeleton className="h-4 w-36 rounded-md" />
        </div>

        {/* Title & Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-8 w-80 sm:w-96 rounded-lg" />
            <div className="flex items-center gap-3">
              <Skeleton className="h-4 w-28 rounded-md" />
              <Skeleton className="h-4 w-44 rounded-md" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-24 rounded-lg" />
            <Skeleton className="h-9 w-24 rounded-lg" />
          </div>
        </div>

        {/* 5-Photo Bento Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 h-[300px] sm:h-[380px] md:h-[440px]">
          <Skeleton className="md:col-span-2 h-full rounded-xl" />
          <div className="hidden md:grid md:col-span-2 grid-cols-2 grid-rows-2 gap-2.5 h-full">
            <Skeleton className="h-full rounded-xl" />
            <Skeleton className="h-full rounded-xl" />
            <Skeleton className="h-full rounded-xl" />
            <Skeleton className="h-full rounded-xl" />
          </div>
        </div>

        {/* Content Split: Details (Left) + Booking Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-2">
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <div className="space-y-2">
                <Skeleton className="h-6 w-48 rounded-md" />
                <Skeleton className="h-4 w-64 rounded-md" />
              </div>
              <Skeleton className="h-14 w-14 rounded-full shrink-0" />
            </div>

            <div className="space-y-4 pb-6 border-b border-slate-100">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-start gap-4">
                  <Skeleton className="h-6 w-6 rounded-md shrink-0 mt-1" />
                  <div className="space-y-1.5 w-full">
                    <Skeleton className="h-4 w-40 rounded-md" />
                    <Skeleton className="h-3.5 w-full max-w-md rounded-md" />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pb-6 border-b border-slate-100">
              <Skeleton className="h-5 w-36 rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-11/12 rounded-md" />
              <Skeleton className="h-4 w-4/5 rounded-md" />
            </div>

            <div className="space-y-4">
              <Skeleton className="h-5 w-44 rounded-md" />
              <div className="grid grid-cols-2 gap-4">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton className="h-5 w-5 rounded-md" />
                    <Skeleton className="h-4 w-32 rounded-md" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 xl:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
              <div className="flex items-baseline justify-between">
                <Skeleton className="h-8 w-36 rounded-lg" />
                <Skeleton className="h-4 w-20 rounded-md" />
              </div>

              <div className="rounded-xl border border-slate-200 divide-y divide-slate-200">
                <div className="grid grid-cols-2 divide-x divide-slate-200">
                  <div className="p-3 space-y-1.5">
                    <Skeleton className="h-3 w-16 rounded" />
                    <Skeleton className="h-4 w-24 rounded" />
                  </div>
                  <div className="p-3 space-y-1.5">
                    <Skeleton className="h-3 w-16 rounded" />
                    <Skeleton className="h-4 w-24 rounded" />
                  </div>
                </div>
                <div className="p-3 space-y-1.5">
                  <Skeleton className="h-3 w-20 rounded" />
                  <Skeleton className="h-4 w-32 rounded" />
                </div>
              </div>

              <Skeleton className="h-12 w-full rounded-xl" />

              <div className="space-y-2.5 pt-2">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-32 rounded" />
                  <Skeleton className="h-4 w-16 rounded" />
                </div>
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-24 rounded" />
                  <Skeleton className="h-4 w-14 rounded" />
                </div>
                <div className="flex justify-between pt-3 border-t border-slate-100">
                  <Skeleton className="h-5 w-20 rounded" />
                  <Skeleton className="h-5 w-20 rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
