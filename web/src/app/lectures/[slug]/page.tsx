import { MovedPage } from "@/components/course/MovedPage";

export default function LectureSlugMovedPage() {
  return (
    <MovedPage
      current="story"
      title="Lectures are no longer a student path"
      body="The old lecture notes are archived. Optional narrative reading is Story. The course is the Simulated Rehearsal."
      href="/story"
      label="Open Story"
    />
  );
}
