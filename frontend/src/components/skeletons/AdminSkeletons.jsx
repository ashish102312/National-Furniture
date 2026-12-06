import { SkeletonBlock, SkeletonRegion } from './SkeletonBlock';

export function AdminKpiGridSkeleton({ count = 4 }) {
  return (
    <SkeletonRegion
      label="Loading dashboard metrics"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="p-5 bg-alabaster border border-hairline space-y-3">
          <div className="flex items-center justify-between">
            <SkeletonBlock className="h-3 w-28" />
            <SkeletonBlock className="h-4 w-4" />
          </div>
          <SkeletonBlock className="h-8 w-20" />
        </div>
      ))}
    </SkeletonRegion>
  );
}

export function AdminTableRowsSkeleton({ rows = 5, cols = 5, label = 'Loading records' }) {
  return (
    <>
      <tr className="sr-only" role="status" aria-busy="true" aria-label={label}>
        <td colSpan={cols}>{label}</td>
      </tr>
      {Array.from({ length: rows }).map((_, rIdx) => (
        <tr key={rIdx} aria-hidden="true">
          {Array.from({ length: cols }).map((__, cIdx) => (
            <td key={cIdx} className="p-4">
              <div className="space-y-1.5">
                <SkeletonBlock className={`h-4 ${cIdx === 0 ? 'w-40' : 'w-24'}`} />
                {cIdx === 0 && <SkeletonBlock className="h-3 w-24" />}
              </div>
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export function AdminSessionSkeleton() {
  return (
    <SkeletonRegion
      label="Verifying admin session"
      className="min-h-screen bg-ivory flex flex-col lg:flex-row"
    >
      <aside className="lg:w-64 bg-charcoal text-ivory flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-white/10 space-y-2">
            <div className="h-3 w-20 bg-white/15" />
            <div className="h-7 w-36 bg-white/20" />
            <div className="h-3 w-44 bg-white/10" />
          </div>
          <div className="p-4 space-y-2">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-9 w-full bg-white/10" />
            ))}
          </div>
        </div>
        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="h-7 w-32 bg-white/10" />
          <div className="h-7 w-24 bg-white/10" />
        </div>
      </aside>

      <main className="flex-1 p-6 lg:p-10 space-y-8">
        <div className="pb-5 border-b border-hairline space-y-2">
          <SkeletonBlock className="h-3 w-28" />
          <SkeletonBlock className="h-9 w-64" />
        </div>
        <AdminKpiGridSkeleton count={4} />
        <div className="bg-alabaster border border-hairline p-6 space-y-4">
          <SkeletonBlock className="h-6 w-56" />
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, idx) => (
              <SkeletonBlock key={idx} className="h-10 w-full" />
            ))}
          </div>
        </div>
      </main>
    </SkeletonRegion>
  );
}
