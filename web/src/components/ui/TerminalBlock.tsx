export function TerminalBlock({ text, tone = "ink" }: { text: string; tone?: "ink" | "desk" }) {
  const surface =
    tone === "desk"
      ? "border border-editor-line bg-editor text-ink"
      : "scroll-on-ink bg-terminal text-on-terminal";
  return (
    <pre className={`mono overflow-x-auto overflow-y-hidden rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap ${surface}`}>
      {text}
    </pre>
  );
}
