import type { Metadata } from "next";
import { StoryHome } from "@/components/story/StoryHome";
import { storyHomePayload } from "@/server/story";

export const metadata: Metadata = {
  title: "Live Before Ramadan — Story",
  description: "One forward deployed engineer, from the first sentence to the last handover.",
};

export default function StoryPage() {
  return <StoryHome home={storyHomePayload()} />;
}
