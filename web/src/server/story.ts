import { findTopic } from "@/content/topics";
import {
  findMovement,
  neighborMovements,
  storyMovements,
  storySubtitle,
  storyTitle,
  type StoryMovement,
} from "@/content/story";
import { parseStory, type StoryBlock } from "./story-parse";
import { listStoryDir, readStoryFile, storyBody, storyFileExists, storyHeading } from "./story-paths";

export type StoryChoiceOption = {
  id: string;
  label: string;
};

export type StoryChoice = {
  id: string;
  prompt: string;
  options: StoryChoiceOption[];
};

export type StoryArtifact = {
  id: string;
  title: string;
  text: string;
};

export type StoryTopicPointer = {
  id: string;
  slug: string;
  title: string;
};

export type StoryHomePayload = {
  title: string;
  subtitle: string;
  opening: string;
  movements: StoryMovement[];
};

export type StoryPayload = {
  movement: StoryMovement;
  recap: string;
  blocks: StoryBlock[];
  notebook: string;
  artifacts: Record<string, StoryArtifact>;
  dossiers: Record<string, StoryArtifact>;
  choices: Record<string, StoryChoice>;
  topics: Record<string, StoryTopicPointer>;
  map: string;
  timeline: string;
  previous: StoryMovement | null;
  next: StoryMovement | null;
};

export function storyHomePayload(): StoryHomePayload {
  const opening = storyFileExists("bible/sample-opening.md")
    ? storyBody(readStoryFile("bible/sample-opening.md"))
    : "";
  return { title: storyTitle, subtitle: storySubtitle, opening, movements: storyMovements };
}

export function storyPayload(slug: string): StoryPayload | { error: string; status: number } {
  const movement = findMovement(slug);
  if (!movement) return { error: "Unknown story page.", status: 404 };
  const folder = `movements/${movement.folder}`;
  const spine = storyBody(readStoryFile(`${folder}/spine.md`));
  const recap = storyFileExists(`${folder}/recap.md`) ? storyBody(readStoryFile(`${folder}/recap.md`)).trim() : "";
  const notebook = storyFileExists(`${folder}/notebook.md`)
    ? storyBody(readStoryFile(`${folder}/notebook.md`))
    : "";
  const artifacts = readNamedFiles(`${folder}/artifacts`);
  const dossiers = readNamedFiles("dossiers");
  const choices = readChoices(`${folder}/choice.json`);
  const blocks = parseStory(spine);
  return {
    movement: { ...movement, title: storyHeading(readStoryFile(`${folder}/spine.md`), movement.title) },
    recap,
    blocks,
    notebook,
    artifacts,
    dossiers,
    choices,
    topics: topicIndex(blocks),
    map: storyFileExists("map/nour.md") ? storyBody(readStoryFile("map/nour.md")) : "",
    timeline: storyFileExists("map/incident.md") ? storyBody(readStoryFile("map/incident.md")) : "",
    ...neighborMovements(slug),
  };
}

function readNamedFiles(dir: string): Record<string, StoryArtifact> {
  const files = listStoryDir(dir).filter((name) => name.endsWith(".md"));
  const out: Record<string, StoryArtifact> = {};
  for (const name of files) {
    const id = name.replace(/\.md$/, "");
    const raw = readStoryFile(`${dir}/${name}`);
    out[id] = { id, title: storyHeading(raw, id), text: storyBody(raw) };
  }
  return out;
}

function readChoices(rel: string): Record<string, StoryChoice> {
  if (!storyFileExists(rel)) return {};
  const parsed = JSON.parse(readStoryFile(rel)) as StoryChoice | StoryChoice[];
  const list = Array.isArray(parsed) ? parsed : [parsed];
  return Object.fromEntries(list.map((choice) => [choice.id, choice]));
}

function topicIndex(blocks: StoryBlock[]): Record<string, StoryTopicPointer> {
  const ids = new Set<string>();
  collectTopics(blocks, ids);
  const out: Record<string, StoryTopicPointer> = {};
  for (const id of ids) {
    const topic = findTopic(id.toLowerCase());
    if (!topic) continue;
    out[id.toLowerCase()] = { id: topic.id ?? id, slug: topic.slug, title: topic.title };
  }
  return out;
}

function collectTopics(blocks: StoryBlock[], ids: Set<string>) {
  for (const block of blocks) {
    if (block.kind === "topics") block.ids.forEach((id) => ids.add(id));
    if (block.kind === "if") collectTopics(block.blocks, ids);
  }
}
