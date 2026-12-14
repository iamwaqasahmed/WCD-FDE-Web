export function sliceChapter(text: string, part?: "before" | "from"): string {
  const marker = "## How the replacement works";
  if (!part) return text;
  const at = text.indexOf(marker);
  if (at < 0) return text;
  const sliced = part === "before" ? text.slice(0, at).trim() : text.slice(at).trim();
  return sliced || text;
}

export function resolveHref(fromFile: string, href: string): string | null {
  if (!href || href.startsWith("#") || /^[a-z]+:/i.test(href)) return null;
  const clean = href.split("#")[0];
  if (!clean) return null;
  const stack = fromFile.split("/").slice(0, -1);
  for (const part of clean.split("/")) {
    if (part === "..") stack.pop();
    else if (part !== "." && part !== "") stack.push(part);
  }
  return stack.join("/");
}
