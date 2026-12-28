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
        <p className="mt-5 text-sm text-ink-soft">Retrieve the decision before you reveal the standard.</p>
      )}
    </div>
  );
}
