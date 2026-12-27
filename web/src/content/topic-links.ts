import { topicByFile, topicHome, topicPath } from "./topics";
import { headingId } from "./lecture-links";

type TopicLink =
  | { kind: "internal"; href: string }
  | { kind: "external"; href: string }
  | { kind: "hash"; href: string }
  | { kind: "plain" };

export { headingId };

export function topicLink(fromFile: string, href: string): TopicLink {
  if (!href) return { kind: "plain" };
  if (href.startsWith("#")) return { kind: "hash", href };
  if (/^[a-z]+:/i.test(href)) return { kind: "external", href };

  const [pathPart, hash] = splitHash(href);
  const resolved = resolveFrom(fromFile, pathPart);
  if (!resolved) return { kind: "plain" };
  if (resolved.startsWith("Topics/")) {
    const topicFile = resolved.slice("Topics/".length);
    if (topicFile === topicHome.file) return { kind: "internal", href: withHash("/topics", hash) };
    const page = topicByFile(topicFile);
    if (!page) return { kind: "plain" };
    return { kind: "internal", href: withHash(topicPath(page.slug), hash) };
  }
  if (resolved.startsWith("Lecture Notes/")) {
    return { kind: "internal", href: "/story" };
  }
  if (resolved.startsWith("Version 02/learning/") || resolved.startsWith("Version 02/case/")) {
    return { kind: "internal", href: "/simulation/explain" };
  }
  if (resolved.startsWith("Version 02/")) {
    return { kind: "internal", href: "/simulation" };
  }
  return { kind: "plain" };
}

function splitHash(href: string): [string, string] {
  const at = href.indexOf("#");
  if (at < 0) return [href, ""];
  return [href.slice(0, at), href.slice(at)];
}

function withHash(path: string, hash: string): string {
  return hash ? `${path}${hash}` : path;
}

function resolveFrom(fromFile: string, href: string): string | null {
  const clean = decodeHref(href).replace(/\\/g, "/");
  if (!clean || clean.startsWith("/") || clean.includes("\0")) return null;
  const stack = ["Topics", ...fromFile.replace(/\\/g, "/").split("/").slice(0, -1)];
  for (const part of clean.split("/")) {
    if (part === "..") {
      if (stack.length === 0) return null;
      stack.pop();
    } else if (part !== "." && part !== "") {
      stack.push(part);
    }
  }
  return stack.join("/");
}

function decodeHref(href: string): string {
  try {
    return decodeURI(href);
  } catch {
    return href;
  }
}
