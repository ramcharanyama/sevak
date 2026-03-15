export function SkeletonCard({ className = '' }) {
  return (
    <div className={`bg-card rounded-2xl p-4 ${className}`}>
      <div className="flex gap-3">
        <div className="skeleton w-14 h-14 rounded-xl flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-3/4 rounded-lg" />
          <div className="skeleton h-3 w-1/2 rounded-lg" />
          <div className="skeleton h-3 w-2/3 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonProviderCard({ className = '' }) {
  return (
    <div className={`bg-card rounded-2xl overflow-hidden ${className}`}>
      <div className="skeleton w-full h-32" />
      <div className="p-3 space-y-2">
        <div className="skeleton h-4 w-3/4 rounded-lg" />
        <div className="skeleton h-3 w-1/2 rounded-lg" />
        <div className="skeleton h-8 w-full rounded-xl mt-2" />
      </div>
    </div>
  );
}

export function SkeletonList({ count = 4 }) {
  return (
    <div className="space-y-3 px-4">
      {Array(count).fill(0).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonText({ lines = 3 }) {
  return (
    <div className="space-y-2">
      {Array(lines).fill(0).map((_, i) => (
        <div
          key={i}
          className="skeleton h-3 rounded-lg"
          style={{ width: `${Math.random() * 40 + 50}%` }}
        />
      ))}
    </div>
  );
}
