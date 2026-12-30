import { MovedPage } from "@/components/course/MovedPage";

export default function BookMovedPage() {
  return (
    <MovedPage
      current="story"
      title="The Story is Live Before Ramadan"
      body="The old Book address now opens Story. Story is optional reading. The course is the Simulated Rehearsal."
      href="/story"
      label="Open Story"
    />
  );
}
