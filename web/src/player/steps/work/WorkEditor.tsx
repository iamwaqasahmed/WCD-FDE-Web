import type { KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { SavedMark } from "@/components/ui/SavedMark";

const frame = "editor-well border-editor-line bg-editor text-ink";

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
      <div className="flex items-center justify-between gap-3 border-b border-editor-line px-3 py-2">
        <p className={`truncate text-sm font-semibold ${file ? "text-ink" : "text-editor-muted"}`}>
          {file || "Choose a work file"}
        </p>
        <div className="flex shrink-0 items-center gap-2">
          {file && !saved ? <UnsavedMark /> : null}
          {file && saved ? <SavedMark show /> : null}
          <Button type="button" variant="quiet" disabled={!file} onClick={onSave}>
            Save
          </Button>
        </div>
      </div>
      <textarea
        className="mono min-h-80 w-full resize-y bg-editor px-3 py-3 text-base leading-6 text-ink outline-none placeholder:text-editor-muted disabled:text-editor-muted"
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
    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
      <span className="size-2 rounded-full bg-gold" aria-hidden />
      Unsaved
    </span>
  );
}
