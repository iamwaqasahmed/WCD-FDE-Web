import fs from "fs";
import path from "path";
import { runPython } from "./python";
import { repoRoot } from "./paths";

const seedFile = path.join(process.cwd(), ".data", "assessment-seed");
const stampFile = path.join(process.cwd(), ".data", "assessment-seed.built");
const simulation = path.join(repoRoot, "problem_simulation");

function assessmentSeed(): string {
  if (process.env.ALWAHA_ASSESSMENT_SEED) return process.env.ALWAHA_ASSESSMENT_SEED;
  fs.mkdirSync(path.dirname(seedFile), { recursive: true });
  if (fs.existsSync(seedFile)) return fs.readFileSync(seedFile, "utf8").trim();
  const seed = String(100000 + Math.floor(Math.random() * 800000));
  fs.writeFileSync(seedFile, `${seed}\n`, "utf8");
  return seed;
}

function assessmentEnv(): NodeJS.ProcessEnv {
  return { ...process.env, ALWAHA_ASSESSMENT_SEED: assessmentSeed() };
}

function assessmentRoot(): string {
  return path.join(simulation, "build", "assessment");
}

function packPath(release: string): string {
  return release === "rel-w1d1"
    ? path.join(assessmentRoot(), "pack")
    : path.join(assessmentRoot(), release, "pack");
}

export async function ensureAssessmentRelease(release: string): Promise<{ ok: boolean; output: string }> {
  const env = assessmentEnv();
  const seed = assessmentSeed();
  const truth = path.join(assessmentRoot(), "truth");
  const stamped = fs.existsSync(stampFile) ? fs.readFileSync(stampFile, "utf8").trim() : "";
  const stale = !fs.existsSync(truth) || stamped !== seed;
  if (stale) {
    fs.rmSync(assessmentRoot(), { recursive: true, force: true });
    const built = await runPython(["-m", "alwaha.worldbuild", "--profile", "assessment"], simulation, 180_000, env);
    if (built.code !== 0) return { ok: false, output: built.output };
    fs.writeFileSync(stampFile, `${seed}\n`, "utf8");
  }
  if (!fs.existsSync(packPath(release))) {
    const releaseBuild = await runPython(
      ["-m", "alwaha.build", "--profile", "assessment", "--release", release],
      simulation,
      180_000,
      env,
    );
    if (releaseBuild.code !== 0) return { ok: false, output: releaseBuild.output };
  }
  return { ok: true, output: "" };
}

export function assessmentCheckEnv(): NodeJS.ProcessEnv {
  return assessmentEnv();
}
