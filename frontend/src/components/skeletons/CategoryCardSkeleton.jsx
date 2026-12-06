import { SkeletonBlock } from './SkeletonBlock';

export default function CategoryCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.08)] overflow-hidden"
    >
      <div className="aspect-[4/3] bg-linen relative overflow-hidden">
        <SkeletonBlock className="w-full h-full" />
        <div className="absolute top-3.5 left-3.5 h-6 w-24 bg-ivory/90 border border-hairline px-2 py-1 flex items-center">
          <SkeletonBlock className="h-2.5 w-full" />
        </div>
      </div>

      <div className="p-6 flex items-end justify-between gap-4">
        <div className="flex-1 space-y-2.5">
          <SkeletonBlock className="h-7 w-2/3" />
          <SkeletonBlock className="h-3 w-full" />
          <SkeletonBlock className="h-3 w-4/5" />
        </div>
        <SkeletonBlock className="h-3.5 w-24 shrink-0" />
      </div>
    </div>
  );
}
