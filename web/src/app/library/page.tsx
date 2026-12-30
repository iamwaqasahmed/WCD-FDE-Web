import { MovedPage } from "@/components/course/MovedPage";

export default function LibraryMovedPage() {
  return (
    <MovedPage
      current="topics"
      title="The library is Topics"
      body="The old Library address now opens Topics. Topics are lookup. The course is the Simulated Rehearsal."
      href="/topics"
      label="Open Topics"
    />
  );
}
