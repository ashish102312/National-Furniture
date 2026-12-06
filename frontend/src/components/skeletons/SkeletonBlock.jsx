export function SkeletonBlock({ className = '' }) {
  return <div aria-hidden="true" className={`skeleton-shimmer ${className}`} />;
}

export function SkeletonRegion({ label = 'Loading content', className = '', children }) {
  return (
    <div role="status" aria-busy="true" aria-label={label} className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
