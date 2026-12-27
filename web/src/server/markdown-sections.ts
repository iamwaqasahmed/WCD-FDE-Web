export type MarkdownSection = {
  n: number | null;
  heading: string;
  body: string;
};

export function splitSections(text: string): { lead: string; sections: MarkdownSection[] } {
  const lines = text.split(/\r?\n/);
  const lead: string[] = [];
  const sections: MarkdownSection[] = [];
  let current: MarkdownSection | null = null;

  for (const line of lines) {
    const match = line.match(/^##\s+(.+)$/);
    if (!match) {
      if (current) current.body += `${line}\n`;
      else lead.push(line);
      continue;
    }
    if (current) sections.push(current);
    const heading = match[1].trim();
    const numbered = heading.match(/^(\d+)\.\s+/);
    current = { n: numbered ? Number(numbered[1]) : null, heading, body: "" };
  }
  if (current) sections.push(current);
  return { lead: lead.join("\n").trim(), sections };
}

export function joinSections(lead: string, sections: MarkdownSection[]): string {
  const parts = [lead, ...sections.map((section) => `## ${section.heading}\n${section.body}`.trim())];
  return parts.filter(Boolean).join("\n\n");
}

export function hideInstructorSpine(text: string): string {
  const { lead, sections } = splitSections(text);
  return joinSections(
    lead,
    sections.filter((section) => section.n !== 16 && !/instructor slide spine/i.test(section.heading)),
  );
}

export function keepNumberedSections(text: string, numbers: number[]): string {
  const { lead, sections } = splitSections(text);
  const wanted = new Set(numbers);
  const kept = sections.filter((section) => section.n !== null && wanted.has(section.n));
  return joinSections(lead, kept.length > 0 ? kept : sections);
}

export function sectionHeadings(text: string): { id: string; label: string; n: number | null }[] {
  return splitSections(text).sections.map((section) => ({
    id: headingSlug(section.heading),
    label: section.heading,
    n: section.n,
  }));
}

export function headingSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
