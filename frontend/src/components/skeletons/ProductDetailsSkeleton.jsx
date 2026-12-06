import { SkeletonBlock, SkeletonRegion } from './SkeletonBlock';
import ProductCardSkeleton from './ProductCardSkeleton';

export default function ProductDetailsSkeleton() {
  return (
    <SkeletonRegion label="Loading piece details" className="bg-ivory">
      <div className="wrap py-10 lg:py-14">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2">
          <SkeletonBlock className="h-3.5 w-20" />
          <SkeletonBlock className="h-3.5 w-3" />
          <SkeletonBlock className="h-3.5 w-28" />
          <SkeletonBlock className="h-3.5 w-3" />
          <SkeletonBlock className="h-3.5 w-48" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery Skeleton */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] bg-linen border border-line overflow-hidden">
              <SkeletonBlock className="w-full h-full" />
              <div className="absolute bottom-4 right-4 h-8 w-20 bg-paper/90 border border-line" />
            </div>

            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="aspect-[4/3] border border-line bg-linen overflow-hidden">
                  <SkeletonBlock className="w-full h-full" />
                </div>
              ))}
            </div>
          </div>

          {/* Specifications & Commission Panel Skeleton */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-paper border border-line p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <SkeletonBlock className="h-3.5 w-32" />
                <SkeletonBlock className="h-6 w-24 border border-line" />
              </div>

              <div className="space-y-2.5">
                <SkeletonBlock className="h-9 w-11/12" />
                <SkeletonBlock className="h-9 w-3/4" />
                <div className="flex items-center gap-3 pt-1">
                  <SkeletonBlock className="h-3 w-24" />
                  <SkeletonBlock className="h-3 w-36" />
                </div>
              </div>

              <div className="pt-4 border-t border-line space-y-2">
                <div className="flex items-baseline gap-3">
                  <SkeletonBlock className="h-8 w-32" />
                  <SkeletonBlock className="h-4 w-20" />
                  <SkeletonBlock className="h-5 w-24" />
                </div>
                <SkeletonBlock className="h-3 w-72 max-w-full" />
              </div>

              <div className="space-y-2">
                <SkeletonBlock className="h-3.5 w-full" />
                <SkeletonBlock className="h-3.5 w-11/12" />
                <SkeletonBlock className="h-3.5 w-4/5" />
              </div>

              {/* Finish Swatches */}
              <div className="space-y-2.5 pt-1">
                <SkeletonBlock className="h-3 w-40" />
                <div className="flex flex-wrap gap-2">
                  <SkeletonBlock className="h-9 w-28 border border-line" />
                  <SkeletonBlock className="h-9 w-28 border border-line" />
                  <SkeletonBlock className="h-9 w-24 border border-line" />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-3">
                <div className="flex gap-3">
                  <SkeletonBlock className="h-12 w-28 border border-line" />
                  <SkeletonBlock className="h-12 flex-1" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <SkeletonBlock className="h-10 w-full border border-line" />
                  <SkeletonBlock className="h-10 w-full border border-line" />
                </div>
              </div>
            </div>

            {/* Delivery & Specs Box */}
            <div className="bg-paper border border-line divide-y divide-line">
              <div className="p-4 space-y-2">
                <SkeletonBlock className="h-3 w-28" />
                <SkeletonBlock className="h-3.5 w-3/4" />
              </div>
              <div className="p-4 space-y-2">
                <SkeletonBlock className="h-3 w-36" />
                <SkeletonBlock className="h-3.5 w-5/6" />
              </div>
            </div>
          </div>
        </div>

        {/* Related Pieces Skeleton */}
        <div className="mt-16 pt-14 border-t border-line">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <SkeletonBlock className="h-3 w-32" />
              <SkeletonBlock className="h-8 w-64" />
            </div>
            <SkeletonBlock className="h-3.5 w-20" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}
