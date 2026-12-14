export function FileButton({
  label,
  selected = false,
  onClick,
}: {
  label: string;
  selected?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`focus-ring w-full truncate rounded-lg px-2 py-1.5 text-left text-sm transition-colors duration-200 ${
        selected ? "bg-pine-mist font-semibold text-pine" : "text-ink hover:bg-paper-2"
      }`}
    >
      {label}
    </button>
  );
}
