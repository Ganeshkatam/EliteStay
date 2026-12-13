import { Skeleton } from './skeleton';
import { cn } from '@/lib/utils';

interface ListingCardSkeletonProps {
  className?: string;
  imageAspect?: 'square' | '4/3';
}

export function ListingCardSkeleton({
  className,
  imageAspect = 'square',
}: ListingCardSkeletonProps) {
  return (
    <div className={cn('flex flex-col gap-2.5', className)}>
      <Skeleton
        className={cn(
          'w-full rounded-2xl',
          imageAspect === '4/3' ? 'aspect-4/3' : 'aspect-square'
        )}
      />
      <div className="space-y-1.5 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-4 w-3/4 rounded-md" />
          <Skeleton className="h-3.5 w-10 rounded-md" />
        </div>
        <Skeleton className="h-3.5 w-1/2 rounded-md" />
        <Skeleton className="h-4 w-2/5 rounded-md mt-1" />
      </div>
    </div>
  );
}
