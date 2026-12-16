export function StepSegments({
  steps,
  activeId,
  done,
}: {
  steps: { id: string }[];
  activeId: string | null;
  done: string[];
}) {
  const count = steps.length;
  const number = Math.max(1, steps.findIndex((step) => step.id === activeId) + 1);
  return (
    <div role="img" aria-label={`Step ${number} of ${count}`} className="flex gap-1 px-4 pb-2 lg:px-5">
      {steps.map((step) => {
        const active = step.id === activeId;
        const finished = done.includes(step.id);
        const tone = active ? "bg-gold-bright" : finished ? "bg-pine" : "bg-white/20";
        return <span key={step.id} className={`h-1 min-w-0 flex-1 transition-colors duration-150 ${tone}`} />;
      })}
    </div>
  );
}
