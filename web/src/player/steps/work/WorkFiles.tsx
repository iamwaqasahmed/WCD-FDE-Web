import type { WorkStep } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";
import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { FileButton } from "../../shell/FileButton";

export function WorkFiles({
  files,
  selected,
  unsaved,
  fresh,
  prepare,
  log,
  onFresh,
  onCreate,
  onOpen,
  onPrepare,
  prepareEnabled = true,
}: {
  files: string[];
  selected: string;
  unsaved: boolean;
  fresh: string;
  prepare: WorkStep["prepare"];
  log: string;
  onFresh: (value: string) => void;
  onCreate: () => void;
  onOpen: (file: string) => void;
  onPrepare: (index: number) => void;
  prepareEnabled?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-line bg-paper-raised p-3 shadow-quiet">
      {prepare.length ? (
        <div className="mb-3 flex flex-wrap gap-2">
          {prepare.map((action) => (
            <Button
              key={action.index}
              type="button"
              variant="quiet"
              disabled={!prepareEnabled}
              onClick={() => onPrepare(action.index)}
            >
              {action.label}
            </Button>
          ))}
        </div>
      ) : null}
      {log ? (
        <div className="mb-3">
          <TerminalBlock text={log} tone="desk" />
        </div>
      ) : null}
      <p className="px-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Work files</p>
      <ul className="mt-2 max-h-72 overflow-y-auto">
        {files.length === 0 ? <li className="px-2 py-1 text-sm text-ink-soft">No files yet.</li> : null}
        {files.map((file) => (
          <li key={file}>
            <FileButton
              label={file}
              selected={file === selected}
              mark={file === selected && unsaved ? "Unsaved" : undefined}
              onClick={() => onOpen(file)}
            />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex gap-2">
        <TextInput placeholder="notes/example.md" value={fresh} onChange={(event) => onFresh(event.target.value)} />
        <Button type="button" variant="quiet" onClick={onCreate}>
          New
        </Button>
      </div>
    </div>
  );
}
