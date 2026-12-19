import { spawn } from "child_process";
import path from "path";
import { repoRoot } from "./paths";

const simulation = path.join(repoRoot, "problem_simulation");

export type PythonResult = {
  code: number;
  output: string;
};

function pythonBin(): string {
  if (process.env.PYTHON_BIN) return process.env.PYTHON_BIN;
  return process.platform === "win32" ? "python" : "python3";
}

export function runPython(args: string[], cwd: string, timeoutMs: number): Promise<PythonResult> {
  if (process.env.VERCEL) {
    return Promise.resolve({
      code: 1,
      output:
        "Checks, interviews, prepare, and steering run where Python 3.12 is installed. Your place in the course and your saved work stay with this account.",
    });
  }
  return new Promise((resolve) => {
    const child = spawn(pythonBin(), args, {
      cwd,
      windowsHide: true,
      env: {
        ...process.env,
        PYTHONIOENCODING: "utf-8",
        PYTHONUTF8: "1",
      },
    });
    let output = "";
    const take = (chunk: Buffer) => {
      output += chunk.toString("utf8");
      if (output.length > 20_000) output = output.slice(0, 20_000);
    };
    const timer = setTimeout(() => {
      child.kill();
      resolve({ code: 1, output: `${output}\nThe command timed out.` });
    }, timeoutMs);
    child.stdout.on("data", take);
    child.stderr.on("data", take);
    child.on("error", (error) => {
      clearTimeout(timer);
      resolve({
        code: 1,
        output: `Python could not be started. Install Python 3.12 and open this site from the web folder.\n${error.message}`,
      });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve({ code: code ?? 1, output });
    });
  });
}

export function runCheck(
  which: string,
  work: string,
  release?: string,
): Promise<PythonResult> {
  const args = ["-m", "alwaha.check", which, "--work", work, "--profile", "practice"];
  if (release) args.push("--release", release);
  return runPython(args, simulation, 180_000);
}

export function runInterview(persona: string, script: string): Promise<PythonResult> {
  return runPython(
    ["-m", "alwaha.interview", "--persona", persona, "--script", script],
    simulation,
    30_000,
  );
}

export function runPrepare(student: string, args: string[]): Promise<PythonResult> {
  return runPython(["prepare_work.py", ...args], student, 60_000);
}

const STEERING = new Set([
  "alwaha.demo.readout",
  "alwaha.demo.ain",
  "alwaha.demo.brief",
  "alwaha.demo.benefit",
]);

export function runSteering(moduleName: string): Promise<PythonResult> {
  if (!STEERING.has(moduleName)) {
    return Promise.resolve({ code: 1, output: "That steering page is not available." });
  }
  return runPython(["-m", moduleName, "--profile", "practice"], simulation, 30_000);
}
