export function ProgressBar({
  value,
  max,
  label,
  rounded = true,
  tone = "stage",
  compact = false,
  className = "",
}: {
  value: number;
  max: number;
  label: string;
  rounded?: boolean;
  tone?: "stage" | "chrome";
  compact?: boolean;
  className?: string;
}) {
  const safeMax = max <= 0 ? 0 : max;
  const current = Math.min(Math.max(value, 0), safeMax);
  const pct = safeMax === 0 ? 0 : Math.round((current / safeMax) * 100);
  const radius = rounded ? "rounded-full" : "";
  const track = tone === "chrome" ? "bg-white/20" : "bg-paper-2";
  const fill = tone === "chrome" ? "bg-gold-bright" : "bg-pine-fill";

  return (
    <div
      className={className}
      role="progressbar"
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-label={label}
    >
      <div className={`${compact ? "h-1" : "h-1.5"} overflow-hidden ${track} ${radius}`}>
        <div className={`progress-fill h-full ${fill} ${radius}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
