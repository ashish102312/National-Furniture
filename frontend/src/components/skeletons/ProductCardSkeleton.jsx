import { SkeletonBlock } from './SkeletonBlock';

export default function ProductCardSkeleton({ variant = 'grid' }) {
  if (variant === 'list') {
    return (
      <article
        aria-hidden="true"
        className="bg-alabaster border border-hairline flex flex-col sm:flex-row overflow-hidden"
      >
        <div className="sm:w-72 h-56 sm:h-auto shrink-0 bg-linen relative overflow-hidden">
          <SkeletonBlock className="w-full h-full" />
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <SkeletonBlock className="h-3 w-28" />
                <SkeletonBlock className="h-3 w-20" />
              </div>
              <SkeletonBlock className="h-3 w-20" />
            </div>

            <SkeletonBlock className="h-7 w-3/4" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-3 w-full" />
              <SkeletonBlock className="h-3 w-5/6" />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <SkeletonBlock className="h-6 w-24 border border-hairline" />
              <SkeletonBlock className="h-6 w-28 border border-hairline" />
              <SkeletonBlock className="h-3 w-32" />
            </div>

            <SkeletonBlock className="h-3 w-56" />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-hairline">
            <div className="flex items-baseline gap-2.5">
              <SkeletonBlock className="h-6 w-24" />
              <SkeletonBlock className="h-3.5 w-16" />
            </div>
            <SkeletonBlock className="h-9 w-28" />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      aria-hidden="true"
      className="bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.08)] flex flex-col overflow-hidden"
    >
      <div className="aspect-[4/3] bg-linen relative overflow-hidden">
        <SkeletonBlock className="w-full h-full" />
        <div className="absolute top-3.5 right-3.5 h-6 w-24 bg-ivory/90 border border-hairline px-2 py-1 flex items-center">
          <SkeletonBlock className="h-2.5 w-full" />
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <SkeletonBlock className="h-2.5 w-28" />
            <SkeletonBlock className="h-2.5 w-20" />
          </div>

          <div className="space-y-1.5">
            <SkeletonBlock className="h-6 w-11/12" />
            <SkeletonBlock className="h-6 w-2/3" />
          </div>

          <SkeletonBlock className="h-3 w-28" />
        </div>

        <div className="pt-3 border-t border-line flex items-baseline gap-2.5">
          <SkeletonBlock className="h-5 w-24" />
          <SkeletonBlock className="h-3.5 w-16" />
        </div>
      </div>
    </article>
  );
}
