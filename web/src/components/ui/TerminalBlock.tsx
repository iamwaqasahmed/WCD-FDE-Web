export function TerminalBlock({ text }: { text: string }) {
  return (
    <pre className="mono scroll-on-ink overflow-x-auto overflow-y-hidden rounded-xl bg-ink p-4 text-sm leading-relaxed whitespace-pre-wrap text-paper">{text}</pre>
  );
}
