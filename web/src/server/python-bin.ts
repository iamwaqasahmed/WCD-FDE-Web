import { spawnSync } from "child_process";

export type PythonBin = {
  command: string;
  prefix: string[];
  version: string;
};

const cache: { value: PythonBin | null | undefined } = { value: undefined };

function candidates(): { command: string; prefix: string[] }[] {
  const listed: { command: string; prefix: string[] }[] = [];
  if (process.env.PYTHON_BIN) listed.push({ command: process.env.PYTHON_BIN, prefix: [] });
  if (process.platform === "win32") {
    listed.push(
      { command: "py", prefix: ["-3.12"] },
      { command: "python", prefix: [] },
      { command: "py", prefix: [] },
      { command: "python3", prefix: [] },
    );
  } else {
    listed.push(
      { command: "python3", prefix: [] },
      { command: "python", prefix: [] },
    );
  }
  return listed;
}

function readVersion(command: string, prefix: string[]): string | null {
  const result = spawnSync(command, [...prefix, "--version"], {
    encoding: "utf8",
    windowsHide: true,
    timeout: 4000,
  });
  if (result.error || result.status !== 0) return null;
  const text = `${result.stdout ?? ""}${result.stderr ?? ""}`.trim();
  const match = text.match(/Python (\d+)\.(\d+)/);
  if (!match) return null;
  const major = Number(match[1]);
  const minor = Number(match[2]);
  if (major !== 3 || minor < 12) return null;
  return text;
}

export function resolvePythonBin(): PythonBin | null {
  if (cache.value !== undefined) return cache.value;
  for (const candidate of candidates()) {
    const version = readVersion(candidate.command, candidate.prefix);
    if (version) {
      cache.value = { command: candidate.command, prefix: candidate.prefix, version };
      return cache.value;
    }
  }
  cache.value = null;
  return null;
}
