export function ProgressRing({
  value,
  max,
  label,
  size = "md",
  tone = "light",
}: {
  value: number;
  max: number;
  label: string;
  size?: "sm" | "md" | "lg";
  tone?: "light" | "dark";
}) {
  const safeMax = max <= 0 ? 1 : max;
  const current = Math.min(Math.max(value, 0), safeMax);
  const pct = current / safeMax;
  const r = 52;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct);
  const dim = size === "sm" ? "size-20" : size === "lg" ? "size-36" : "size-28";
  const track = tone === "light" ? "stroke-white/20" : "stroke-paper-2";
  const fill = tone === "light" ? "stroke-gold-bright" : "stroke-pine";

  return (
    <span role="img" aria-label={label} className={`relative inline-flex shrink-0 items-center justify-center ${dim}`}>
      <svg viewBox="0 0 128 128" className="size-full -rotate-90" aria-hidden>
        <circle cx="64" cy="64" r={r} fill="none" className={track} strokeWidth="10" />
        <circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          className={`progress-fill ${fill}`}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span
        className={`absolute inset-0 flex flex-col items-center justify-center tabular-nums ${
          size === "lg" ? "text-lg" : "text-sm"
        } font-semibold ${tone === "light" ? "text-on-pine" : "text-ink"}`}
      >
        <span className="leading-none">{Math.round(pct * 100)}%</span>
        {size === "lg" ? <span className="mt-0.5 text-xs font-medium text-on-pine-soft">complete</span> : null}
      </span>
    </span>
  );
}