export function SavedMark({ show, className = "text-pine" }: { show: boolean; className?: string }) {
  return (
    <span className={`inline-flex min-w-14 text-sm font-semibold ${className}`} aria-live="polite">
      {show ? "Saved" : ""}
    </span>
  );
}
