export function AccountMenuTrigger({
  label,
  open,
  panelId,
  onToggle,
}: {
  label: string;
  open: boolean;
  panelId: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className="focus-ring inline-flex min-h-11 max-w-40 items-center gap-1.5 rounded-full border border-line bg-paper-raised py-1.5 pr-2 pl-2 text-sm font-semibold text-ink hover:border-pine/40 sm:pr-2.5"
      aria-label={label}
      aria-expanded={open}
      aria-controls={panelId}
      aria-haspopup="menu"
      onClick={onToggle}
    >
      <span className="grid size-6 place-items-center rounded-full bg-pine-mist text-[0.7rem] font-bold text-pine">
        {label.slice(0, 1).toUpperCase()}
      </span>
      <span className="hidden truncate sm:inline">{label}</span>
      <span className="hidden sm:inline">
        <Chevron open={open} />
      </span>
    </button>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-3.5 shrink-0 ${open ? "rotate-180" : ""}`} aria-hidden>
      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
