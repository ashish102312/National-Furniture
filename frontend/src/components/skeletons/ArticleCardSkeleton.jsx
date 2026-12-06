import { SkeletonBlock } from './SkeletonBlock';

export default function ArticleCardSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="bg-alabaster border border-hairline shadow-[0_4px_20px_-8px_rgba(20,19,17,0.07)] flex flex-col overflow-hidden"
    >
      <div className="aspect-[16/10] bg-linen overflow-hidden">
        <SkeletonBlock className="w-full h-full" />
      </div>

      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="h-3 w-20" />
          </div>
          <div className="space-y-2">
            <SkeletonBlock className="h-7 w-11/12" />
            <SkeletonBlock className="h-7 w-3/4" />
          </div>
          <div className="space-y-1.5">
            <SkeletonBlock className="h-3.5 w-full" />
            <SkeletonBlock className="h-3.5 w-5/6" />
          </div>
        </div>

        <div className="pt-4 border-t border-hairline flex items-center justify-between">
          <SkeletonBlock className="h-3 w-28" />
          <SkeletonBlock className="h-3 w-24" />
        </div>
      </div>
    </article>
  );
}
