export type CheckResultRow = {
  which: string;
  release: string;
  code: number;
  output: string;
};

export function checkCommand(check: { which: string; release?: string }): string {
  return `alwaha.check ${check.which}${check.release ? ` --release ${check.release}` : ""}`;
}

export function firstOutputLine(output: string, code: number): string {
  const line = output
    .split(/\r?\n/)
    .map((item) => item.trim())
    .find(Boolean);
  return line ?? `No output, exit ${code}.`;
}
