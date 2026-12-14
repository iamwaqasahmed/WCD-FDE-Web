import { FileButton } from "../../shell/FileButton";

export function PacketList({ files, onOpen }: { files: string[]; onOpen: (file: string) => void }) {
  return (
    <div className="rounded-2xl border border-line bg-paper-raised p-3 shadow-quiet">
      <p className="px-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Packet</p>
      <ul className="mt-2 max-h-80 overflow-y-auto">
        {files.length === 0 ? <li className="px-2 py-1 text-sm text-ink-soft">No packet files.</li> : null}
        {files.map((file) => (
          <li key={file}>
            <FileButton label={file} onClick={() => onOpen(file)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
