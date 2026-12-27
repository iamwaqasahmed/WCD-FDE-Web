export type StoryBlock =
  | { kind: "prose"; text: string }
  | { kind: "artifact"; id: string; label: string }
  | { kind: "dossier"; id: string; label: string }
  | { kind: "choice"; id: string }
  | { kind: "topics"; ids: string[] }
  | { kind: "map" }
  | { kind: "timeline" }
  | { kind: "if"; choiceId: string; option: string; blocks: StoryBlock[] };

const marker =
  /\[\[(artifact|dossier|choice|topics|map|timeline|if|endif)(?::([^\]]+))?\]\]/g;

export function parseStory(text: string): StoryBlock[] {
  return parseRange(text, 0, text.length).blocks;
}

function parseRange(text: string, start: number, end: number): { blocks: StoryBlock[]; cursor: number } {
  const blocks: StoryBlock[] = [];
  let cursor = start;
  marker.lastIndex = start;

  while (cursor < end) {
    marker.lastIndex = cursor;
    const match = marker.exec(text);
    if (!match || match.index >= end) {
      pushProse(blocks, text.slice(cursor, end));
      return { blocks, cursor: end };
    }
    pushProse(blocks, text.slice(cursor, match.index));
    const kind = match[1];
    const payload = match[2] ?? "";
    cursor = match.index + match[0].length;

    if (kind === "endif") return { blocks, cursor };
    if (kind === "if") {
      const [choiceId, option] = payload.split("=");
      const inner = parseRange(text, cursor, end);
      blocks.push({
        kind: "if",
        choiceId: (choiceId ?? "").trim(),
        option: (option ?? "").trim(),
        blocks: inner.blocks,
      });
      cursor = inner.cursor;
      continue;
    }
    if (kind === "artifact") {
      const [id, label] = splitLabel(payload);
      blocks.push({ kind: "artifact", id, label });
      continue;
    }
    if (kind === "dossier") {
      const [id, label] = splitLabel(payload);
      blocks.push({ kind: "dossier", id, label });
      continue;
    }
    if (kind === "choice") {
      blocks.push({ kind: "choice", id: payload.trim() });
      continue;
    }
    if (kind === "topics") {
      blocks.push({
        kind: "topics",
        ids: payload
          .split(",")
          .map((id) => id.trim())
          .filter(Boolean),
      });
      continue;
    }
    if (kind === "map") blocks.push({ kind: "map" });
    if (kind === "timeline") blocks.push({ kind: "timeline" });
  }

  return { blocks, cursor };
}

function pushProse(blocks: StoryBlock[], text: string) {
  const clean = text.replace(/^\n+/, "").replace(/\n+$/, "");
  if (clean.trim()) blocks.push({ kind: "prose", text: clean });
}

function splitLabel(payload: string): [string, string] {
  const cut = payload.indexOf("|");
  if (cut < 0) return [payload.trim(), payload.trim()];
  return [payload.slice(0, cut).trim(), payload.slice(cut + 1).trim()];
}
