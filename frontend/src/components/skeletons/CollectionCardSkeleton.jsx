import { SkeletonBlock } from './SkeletonBlock';

export default function CollectionCardSkeleton({ reversed = false }) {
  return (
    <article
      aria-hidden="true"
      className="grid grid-cols-1 lg:grid-cols-12 bg-alabaster border border-hairline shadow-[0_6px_24px_-10px_rgba(20,19,17,0.09)] overflow-hidden"
    >
      <div className={`lg:col-span-6 aspect-[16/11] bg-linen ${reversed ? 'lg:order-2' : ''}`}>
        <SkeletonBlock className="w-full h-full" />
      </div>

      <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <SkeletonBlock className="h-3 w-32" />
          <SkeletonBlock className="h-9 w-4/5" />
          <SkeletonBlock className="h-4 w-3/5" />
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-full" />
            <SkeletonBlock className="h-3.5 w-11/12" />
            <SkeletonBlock className="h-3.5 w-2/3" />
          </div>

          <ul className="pt-2 space-y-2.5">
            {Array.from({ length: 3 }).map((_, i) => (
              <li key={i} className="flex items-center gap-2.5">
                <SkeletonBlock className="h-4 w-4 shrink-0" />
                <SkeletonBlock className="h-3 w-48" />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SkeletonBlock className="h-11 w-56" />
        </div>
      </div>
    </article>
  );
}
