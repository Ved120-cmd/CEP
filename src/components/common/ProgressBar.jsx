export default function ProgressBar({ value = 0, max = 100, color, className = '', showLabel = false }) {
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);

  const barColor =
    color ||
    (pct > 50
      ? 'bg-gradient-to-r from-red-500 to-rose-500 shadow-red-500/30'
      : pct > 20
      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 shadow-amber-500/30'
      : 'bg-gradient-to-r from-emerald-500 to-green-500 shadow-emerald-500/30');

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out shadow-sm ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className={`text-xs font-bold tabular-nums min-w-[2.5rem] text-right ${
          pct > 50 ? 'text-red-400' : pct > 20 ? 'text-amber-400' : 'text-emerald-400'
        }`}>
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}
