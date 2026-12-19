import fs from "fs";
import path from "path";

const webRoot = process.cwd();
const source = path.resolve(webRoot, "..", "Version 02");
const target = path.join(webRoot, "course-mirror");
const include = ["Week 01", "Week 02", "Week 03", "Week 04", "case", "learning", "data"];

function skip(src) {
  const base = path.basename(src);
  return base !== "__pycache__" && base !== ".venv" && base !== "node_modules";
}

if (!fs.existsSync(source)) {
  const ready = fs.existsSync(target) && fs.readdirSync(target).length > 0;
  if (ready) {
    console.log("Course mirror is already in the project.");
    process.exit(0);
  }
  console.error("Version 02 was not found beside the web folder, and there is no course mirror to deploy.");
  process.exit(1);
}

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });
for (const name of include) {
  const from = path.join(source, name);
  if (!fs.existsSync(from)) continue;
  fs.cpSync(from, path.join(target, name), { recursive: true, filter: skip });
}
console.log("Mirrored the readable course into web/course-mirror.");
