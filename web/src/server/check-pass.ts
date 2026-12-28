export function checkPassed(code: number, output: string): boolean {
  if (code !== 0) return false;
  const lines = output
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.some((line) => / failed\.$/.test(line))) return false;
  const last = lines[lines.length - 1] ?? "";
  return /^chk-[a-z0-9-]+ passed\.$/.test(last);
}
