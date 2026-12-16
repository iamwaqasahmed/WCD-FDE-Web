import { ButtonLink } from "@/components/ui/Button";
import { coursePath } from "@/content/routes";

export function StartCourseCard({ begun }: { begun: boolean }) {
  return (
    <div className="course-glass rise rounded-2xl p-6 sm:p-7">
      <p className="text-sm font-semibold tracking-[0.12em] text-gold-bright uppercase">The course</p>
      <p className="serif mt-2 text-2xl leading-tight text-on-pine">Self-paced, one day at a time</p>
      <p className="mt-2 text-sm leading-relaxed text-on-pine-body">
        Twenty days. Each day opens when the one before it passes. Your place is kept on the course page.
      </p>
      <ButtonLink href={coursePath} variant="light" className="mt-5">
        {begun ? "Continue the course" : "Start the course"}
      </ButtonLink>
    </div>
  );
}
