import { Button } from "@/components/ui/Button";
import { SelectInput, TextInput } from "@/components/ui/Field";
import { Panel } from "@/components/ui/Panel";
import type { NoteKind, NoteRow } from "./notes";

export function InterviewNotes({
  rows,
  onChange,
  onAdd,
}: {
  rows: NoteRow[];
  onChange: (index: number, patch: Partial<NoteRow>) => void;
  onAdd: () => void;
}) {
  return (
    <Panel className="p-5">
      <h3 className="serif text-2xl">Notes</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        A claim is their sentence. A request is what you will do next. A fact is something you can point at in a file you already hold.
      </p>
      <div className="mt-4 grid gap-3">
        {rows.map((row, index) => (
          <div key={index} className="grid gap-2 rounded-xl border border-line bg-paper-raised p-3">
            <TextInput aria-label="Who" value={row.who} onChange={(event) => onChange(index, { who: event.target.value })} />
            <TextInput
              aria-label="Their words"
              value={row.words}
              placeholder="Their words"
              onChange={(event) => onChange(index, { words: event.target.value })}
            />
            <SelectInput aria-label="Kind" value={row.kind} onChange={(event) => onChange(index, { kind: event.target.value as NoteKind })}>
              <option value="claim">claim</option>
              <option value="request">request</option>
              <option value="fact">fact</option>
            </SelectInput>
          </div>
        ))}
      </div>
      <Button className="mt-3" type="button" variant="quiet" onClick={onAdd}>
        Add a row
      </Button>
    </Panel>
  );
}
