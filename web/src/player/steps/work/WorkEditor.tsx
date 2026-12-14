import type { KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { SavedMark } from "@/components/ui/SavedMark";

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
    <div className="overflow-hidden rounded-2xl border border-line bg-paper-raised shadow-quiet">
      <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2">
        <p className="truncate text-sm font-semibold">{file || "Choose a work file"}</p>
        <div className="flex items-center gap-2">
          <SavedMark show={saved} />
          <Button type="button" disabled={!file} onClick={onSave}>
            Save
          </Button>
        </div>
      </div>
      <textarea
        className="mono min-h-80 w-full resize-y bg-transparent px-3 py-3 text-sm leading-6 outline-none disabled:text-ink-soft"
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
