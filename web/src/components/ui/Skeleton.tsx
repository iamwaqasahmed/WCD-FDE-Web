export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton rounded-xl bg-paper-2 ${className}`} />;
}
