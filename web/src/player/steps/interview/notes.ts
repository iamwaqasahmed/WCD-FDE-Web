export type NoteKind = "claim" | "request" | "fact";

export type NoteRow = { who: string; words: string; kind: NoteKind };

export function notesFile(persona: string) {
  return `interviews/${persona}.notes.md`;
}

export function renderNotes(rows: NoteRow[]): string {
  const body = rows
    .filter((row) => row.words.trim())
    .map((row) => `| ${row.who} | ${row.words.trim().replace(/\|/g, "/")} | ${row.kind} |`)
    .join("\n");
  return `| Who | Their words | Kind |\n| --- | --- | --- |\n${body}\n`;
}

export function parseNotes(text: string, persona: string): NoteRow[] {
  return text
    .split(/\r?\n/)
    .filter((line) => line.startsWith("|") && !line.includes("---") && !line.includes("Who"))
    .map((line) => {
      const cells = line
        .split("|")
        .map((cell) => cell.trim())
        .filter(Boolean);
      const kind = cells[2] === "request" || cells[2] === "fact" || cells[2] === "claim" ? cells[2] : "claim";
      return { who: cells[0] ?? persona, words: cells[1] ?? "", kind };
    });
}
