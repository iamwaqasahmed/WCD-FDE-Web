import fs from "fs";
import path from "path";

const webRoot = process.cwd();
const source = path.resolve(webRoot, "..", "Version 02");
const target = path.join(webRoot, "course-mirror");
const lectureSource = path.resolve(webRoot, "..", "Lecture Notes");
const lectureTarget = path.join(webRoot, "lecture-mirror");
const storySource = path.resolve(webRoot, "..", "Story");
const storyTarget = path.join(webRoot, "story-mirror");
const topicSource = path.resolve(webRoot, "..", "Topics");
const topicTarget = path.join(webRoot, "topic-mirror");
const include = ["Week 01", "Week 02", "Week 03", "Week 04", "case", "learning", "data"];

function skip(src) {
  const base = path.basename(src);
  return base !== "__pycache__" && base !== ".venv" && base !== "node_modules" && base !== "Solution_Copy";
}

function mirrorCourse() {
  if (!fs.existsSync(source)) {
    const ready = fs.existsSync(target) && fs.readdirSync(target).length > 0;
    if (ready) {
      console.log("Course mirror is already in the project.");
      return;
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
}

function mirrorLectures() {
  if (!fs.existsSync(lectureSource)) {
    const ready = fs.existsSync(lectureTarget) && fs.readdirSync(lectureTarget).length > 0;
    if (ready) {
      console.log("Lecture mirror is already in the project.");
      return;
    }
    console.error("Lecture Notes was not found beside the web folder, and there is no lecture mirror to deploy.");
    process.exit(1);
  }

  fs.rmSync(lectureTarget, { recursive: true, force: true });
  fs.mkdirSync(lectureTarget, { recursive: true });
  for (const entry of fs.readdirSync(lectureSource, { withFileTypes: true })) {
    if (!skip(path.join(lectureSource, entry.name))) continue;
    fs.cpSync(path.join(lectureSource, entry.name), path.join(lectureTarget, entry.name), {
      recursive: true,
      filter: skip,
    });
  }
  console.log("Mirrored the lecture notes into web/lecture-mirror.");
}

function mirrorTopics() {
  if (!fs.existsSync(topicSource)) {
    const ready = fs.existsSync(topicTarget) && fs.readdirSync(topicTarget).length > 0;
    if (ready) {
      console.log("Topic mirror is already in the project.");
      return;
    }
    console.error("Topics was not found beside the web folder, and there is no topic mirror to deploy.");
    process.exit(1);
  }

  fs.rmSync(topicTarget, { recursive: true, force: true });
  fs.mkdirSync(topicTarget, { recursive: true });
  for (const entry of fs.readdirSync(topicSource, { withFileTypes: true })) {
    if (!skip(path.join(topicSource, entry.name))) continue;
    fs.cpSync(path.join(topicSource, entry.name), path.join(topicTarget, entry.name), {
      recursive: true,
      filter: skip,
    });
  }
  console.log("Mirrored the topics into web/topic-mirror.");
}

function mirrorStory() {
  if (!fs.existsSync(storySource)) {
    const ready = fs.existsSync(storyTarget) && fs.readdirSync(storyTarget).length > 0;
    if (ready) {
      console.log("Story mirror is already in the project.");
      return;
    }
    console.error("Story was not found beside the web folder, and there is no story mirror to deploy.");
    process.exit(1);
  }

  fs.rmSync(storyTarget, { recursive: true, force: true });
  fs.mkdirSync(storyTarget, { recursive: true });
  for (const entry of fs.readdirSync(storySource, { withFileTypes: true })) {
    if (!skip(path.join(storySource, entry.name))) continue;
    fs.cpSync(path.join(storySource, entry.name), path.join(storyTarget, entry.name), {
      recursive: true,
      filter: skip,
    });
  }
  console.log("Mirrored the story into web/story-mirror.");
}

mirrorCourse();
mirrorLectures();
mirrorTopics();
mirrorStory();
