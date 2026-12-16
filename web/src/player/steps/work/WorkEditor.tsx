import type { KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { SavedMark } from "@/components/ui/SavedMark";

const frame = "border-[rgb(238_241_244/0.12)] bg-[var(--color-desk)] text-[var(--color-desk-ink)]";

export function WorkEditor({
  file,
  text,
  saved,
  onChange,
  onSave,
}: {
  file: string;
  text: string;
  saved: boolean;
  onChange: (value: string) => void;
  onSave: () => void;
}) {
  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.metaKey || event.ctrlKey) && event.key === "s") {
      event.preventDefault();
      if (file) onSave();
    }
  }

  return (
    <div className={`overflow-hidden rounded-2xl border shadow-quiet ${frame}`}>
      <div className="flex items-center justify-between gap-3 border-b border-[rgb(238_241_244/0.12)] px-3 py-2">
        <p className={`truncate text-sm font-semibold ${file ? "" : "text-[var(--color-desk-muted)]"}`}>
          {file || "Choose a work file"}
        </p>
        <div className="flex shrink-0 items-center gap-2">
          {file && !saved ? <UnsavedMark /> : null}
          {file && saved ? <SavedMark show className="text-[var(--color-desk-pass)]" /> : null}
          <Button type="button" variant="inverse" className="hover:border-gold-bright" disabled={!file} onClick={onSave}>
            Save
          </Button>
        </div>
      </div>
      <textarea
        className="mono min-h-80 w-full resize-y bg-[var(--color-desk-well)] px-3 py-3 text-sm leading-6 text-[var(--color-desk-ink)] outline-none placeholder:text-[var(--color-desk-muted)] disabled:text-[var(--color-desk-muted)]"
        value={text}
        disabled={!file}
        aria-label={file || "Work file"}
        placeholder={file ? "" : "Choose a work file from the list."}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={onKeyDown}
      />
    </div>
  );
}

function UnsavedMark() {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-desk-hint)]">
      <span className="size-2 rounded-full bg-gold-bright" aria-hidden />
      Unsaved
    </span>
  );
}
