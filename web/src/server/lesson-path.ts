import path from "path";
import { repoRoot } from "./paths";

export function lessonIdFromRel(rel: string): string | null {
  const clean = rel.replace(/\\/g, "/");
  const week = /^Week (\d\d)\/Day (\d\d)(?:\/|$)/i.exec(clean);
  if (week) return `w${week[1]}-d${week[2]}`;
  const pack = /^data\/rel-w(\d)d(\d)(?:\/|$)/i.exec(clean);
  if (pack) return `w0${pack[1]}-d0${pack[2]}`;
  return null;
}

export function lessonIdFromAbs(abs: string): string | null {
  const rel = path.relative(repoRoot, abs).split(path.sep).join("/");
  return lessonIdFromRel(rel);
}
