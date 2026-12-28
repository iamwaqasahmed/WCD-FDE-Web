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

export async function ensureAssessmentRelease(release: string): Promise<{ ok: boolean; output: string }> {
  const env = assessmentEnv();
  const seed = assessmentSeed();
  const truth = path.join(simulation, "build", "assessment", "truth");
  const stamped = fs.existsSync(stampFile) ? fs.readFileSync(stampFile, "utf8").trim() : "";
  if (!fs.existsSync(truth) || stamped !== seed) {
    const built = await runPython(["-m", "alwaha.worldbuild", "--profile", "assessment"], simulation, 180_000, env);
    if (built.code !== 0) return { ok: false, output: built.output };
    fs.writeFileSync(stampFile, `${seed}\n`, "utf8");
  }
  const pack =
    release === "rel-w1d1"
      ? path.join(simulation, "build", "assessment", "pack")
      : path.join(simulation, "build", "assessment", release, "pack");
  if (!fs.existsSync(pack)) {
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
