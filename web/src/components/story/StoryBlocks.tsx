"use client";

import Link from "next/link";
import type { StoryBlock } from "@/server/story-parse";
import type { StoryPayload } from "@/server/story";
import { StoryChoice } from "./StoryChoice";
import { StoryDisclosure } from "./StoryDisclosure";
import { StoryMarkdown } from "./StoryMarkdown";

export function StoryBlocks({
  blocks,
  page,
  choices,
  onChoose,
}: {
  blocks: StoryBlock[];
  page: StoryPayload;
  choices: Record<string, string>;
  onChoose: (choiceId: string, option: string) => void;
}) {
  return (
    <>
      {blocks.map((block, index) => (
        <StoryBlockView
          key={`${block.kind}-${index}`}
          block={block}
          page={page}
          choices={choices}
          onChoose={onChoose}
        />
      ))}
    </>
  );
}

function StoryBlockView({
  block,
  page,
  choices,
  onChoose,
}: {
  block: StoryBlock;
  page: StoryPayload;
  choices: Record<string, string>;
  onChoose: (choiceId: string, option: string) => void;
}) {
  if (block.kind === "prose") return <StoryMarkdown text={block.text} />;
  if (block.kind === "if") {
    if (choices[block.choiceId] !== block.option) return null;
    return <StoryBlocks blocks={block.blocks} page={page} choices={choices} onChoose={onChoose} />;
  }
  if (block.kind === "artifact") {
    const artifact = page.artifacts[block.id];
    if (!artifact) return null;
    return (
      <StoryDisclosure label={block.label}>
        <p className="story-kicker">{artifact.title}</p>
        <StoryMarkdown text={artifact.text} />
      </StoryDisclosure>
    );
  }
  if (block.kind === "dossier") {
    const dossier = page.dossiers[block.id];
    if (!dossier) return null;
    return (
      <StoryDisclosure label={block.label}>
        <p className="story-kicker">{dossier.title}</p>
        <StoryMarkdown text={dossier.text} />
      </StoryDisclosure>
    );
  }
  if (block.kind === "choice") {
    const choice = page.choices[block.id];
    if (!choice) return null;
    return <StoryChoice choice={choice} selected={choices[choice.id]} onChoose={(option) => onChoose(choice.id, option)} />;
  }
  if (block.kind === "map") {
    return (
      <StoryDisclosure label="the Nour map">
        <StoryMarkdown text={page.map} />
      </StoryDisclosure>
    );
  }
  if (block.kind === "timeline") {
    return (
      <StoryDisclosure label="the incident timeline">
        <StoryMarkdown text={page.timeline} />
      </StoryDisclosure>
    );
  }
  if (block.kind === "topics") {
    const pointers = block.ids
      .map((id) => page.topics[id.toLowerCase()])
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
    if (!pointers.length) return null;
    return (
      <aside className="story-topics">
        <p>Optional topics this sitting uses. The story still stands if you skip them.</p>
        <ul>
          {pointers.map((topic) => (
            <li key={topic.slug}>
              <Link href={`/topics/${topic.slug}`} className="focus-ring">
                {topic.id} {topic.title}
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    );
  }
  return null;
}
