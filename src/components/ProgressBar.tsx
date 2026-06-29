export default function ProgressBar({ pct, className = '' }: { pct: number; className?: string }) {
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-bone-200 ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-agave-600 to-amber-gold transition-all duration-700 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
      />
    </div>
  );
}
