export function TerminalBlock({ text, tone = "ink" }: { text: string; tone?: "ink" | "desk" }) {
  const surface =
    tone === "desk"
      ? "scroll-on-ink bg-[var(--color-desk-well)] text-[var(--color-desk-ink)]"
      : "scroll-on-ink bg-ink text-paper";
  return (
    <pre className={`mono overflow-x-auto overflow-y-hidden rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap ${surface}`}>
      {text}
    </pre>
  );
}
