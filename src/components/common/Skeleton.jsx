export default function Skeleton({ className = '', lines = 1, circle = false }) {
  if (circle) {
    return <div className={`animate-pulse bg-white/5 rounded-full ${className}`} />;
  }
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`animate-pulse bg-white/5 rounded-lg h-4 ${
            i === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full'
          } ${className}`}
        />
      ))}
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-6 space-y-4 animate-pulse">
      <div className="h-5 bg-white/5 rounded-lg w-2/3" />
      <div className="space-y-2">
        <div className="h-3 bg-white/5 rounded-lg w-full" />
        <div className="h-3 bg-white/5 rounded-lg w-5/6" />
      </div>
      <div className="flex gap-2">
        <div className="h-6 bg-white/5 rounded-lg w-16" />
        <div className="h-6 bg-white/5 rounded-lg w-20" />
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="h-10 bg-white/5 rounded-lg" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-14 bg-white/[0.02] rounded-lg" />
      ))}
    </div>
  );
}
