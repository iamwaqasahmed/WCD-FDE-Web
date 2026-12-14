export function SavedMark({ show }: { show: boolean }) {
  return (
    <span className="inline-flex min-w-14 text-sm font-semibold text-pine" aria-live="polite">
      {show ? "Saved" : ""}
    </span>
  );
}
