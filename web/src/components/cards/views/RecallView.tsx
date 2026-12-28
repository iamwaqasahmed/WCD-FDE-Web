export function RecallView({
  prompt,
  answer,
  revealed,
}: {
  prompt: string;
  answer?: string | null;
  revealed: boolean;
}) {
  return (
    <div>
      <p className="text-lg leading-relaxed text-ink">{prompt}</p>
      {revealed ? (
        <p className="mt-5 border-t border-line pt-4 text-ink">{answer}</p>
      ) : (
        <p className="mt-8 text-center text-sm text-ink-soft">Hold the decision in mind, then turn the card.</p>
      )}
    </div>
  );
}
