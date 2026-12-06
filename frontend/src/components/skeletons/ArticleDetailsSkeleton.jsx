import { SkeletonBlock, SkeletonRegion } from './SkeletonBlock';

export default function ArticleDetailsSkeleton() {
  return (
    <SkeletonRegion label="Loading journal essay" className="bg-ivory py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <SkeletonBlock className="h-3.5 w-36" />

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="h-3 w-20" />
            <SkeletonBlock className="h-3 w-28" />
          </div>
          <div className="space-y-2.5">
            <SkeletonBlock className="h-10 w-full" />
            <SkeletonBlock className="h-10 w-3/4" />
          </div>
          <SkeletonBlock className="h-3.5 w-36" />
        </div>

        <div className="aspect-[16/10] bg-linen border border-hairline overflow-hidden">
          <SkeletonBlock className="w-full h-full" />
        </div>

        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, pIdx) => (
            <div key={pIdx} className="space-y-2">
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-11/12" />
              <SkeletonBlock className="h-4 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonRegion>
  );
}
