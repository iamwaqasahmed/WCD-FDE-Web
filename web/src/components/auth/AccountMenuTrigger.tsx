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
      className="focus-ring inline-flex min-h-9 max-w-40 items-center gap-1.5 rounded-full bg-pine-mist py-1.5 pr-2.5 pl-3 text-sm font-semibold text-pine"
      aria-expanded={open}
      aria-controls={panelId}
      aria-haspopup="menu"
      onClick={onToggle}
    >
      <span className="truncate">{label}</span>
      <Chevron open={open} />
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
