import type { HintRung } from "./types";

export function hints(where: string): HintRung[] {
  return [
    {
      label: "Read the miss",
      text: "The check names the file or the relationship. It does not name the value that would pass.",
    },
    {
      label: "Reopen the lab",
      text: where,
    },
    {
      label: "Use the finish table",
      text: "The finish chapter lists the line you saw and the chapter to go back to. Leave the solution closed.",
    },
  ];
}
