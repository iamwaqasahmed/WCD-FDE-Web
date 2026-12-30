import { MovedPage } from "@/components/course/MovedPage";

export default function CourseMovedPage() {
  return (
    <MovedPage
      current="rehearsal"
      title="The course is the Simulated Rehearsal"
      body="The old Course address now opens the rehearsal. Twenty mornings with the fictional Al-Waha Health Cluster are the required path."
      href="/simulation"
      label="Open Simulated Rehearsal"
    />
  );
}
