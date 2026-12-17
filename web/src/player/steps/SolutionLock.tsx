export function SolutionLock({ passed }: { passed: boolean }) {
  const text = passed
    ? "The solution is open on this day. It stays closed until you choose it."
    : "The solution unlocks when these checks pass.";
  return <p className="text-sm leading-relaxed text-ink-soft">{text}</p>;
}
