import fs from "fs";
import path from "path";

const dir = path.join(process.cwd(), ".progress");

function fileFor(lessonId: string): string | null {
  if (!/^w\d\d-d\d\d$/.test(lessonId)) return null;
  return path.join(dir, `${lessonId}.json`);
}

export function hasPassed(lessonId: string): boolean {
  const file = fileFor(lessonId);
  return Boolean(file && fs.existsSync(file));
}

export function passedIds(): Set<string> {
  if (!fs.existsSync(dir)) return new Set();
  return new Set(
    fs
      .readdirSync(dir)
      .filter((name) => /^w\d\d-d\d\d\.json$/.test(name))
      .map((name) => name.replace(/\.json$/, "")),
  );
}

export function writePass(lessonId: string, lines: string[]): void {
  const file = fileFor(lessonId);
  if (!file) return;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    file,
    JSON.stringify({ lessonId, passedAt: new Date().toISOString(), lines }, null, 2),
    "utf8",
  );
}

export function clearPass(lessonId: string): void {
  const file = fileFor(lessonId);
  if (file && fs.existsSync(file)) fs.unlinkSync(file);
}
