export function FileButton({
  label,
  selected = false,
  mark,
  onClick,
}: {
  label: string;
  selected?: boolean;
  mark?: string;
  onClick: () => void;
}) {
  const name = [label, selected ? "selected" : "", mark ?? ""].filter(Boolean).join(", ");
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={selected || mark ? name : undefined}
      className={`focus-ring flex w-full min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors duration-200 ${
        selected ? "bg-pine-mist font-semibold text-pine" : "text-ink hover:bg-paper-2"
      }`}
    >
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {mark ? <span className="shrink-0 text-xs font-semibold text-gold">{mark}</span> : null}
    </button>
  );
}
