import { ButtonLink } from "@/components/ui/Button";
import { lecturesPath } from "@/content/routes";

export function StartCourseCard({ begun, href }: { begun: boolean; href: string }) {
  return (
    <div className="course-glass rise rounded-2xl p-6 sm:p-7">
      <p className="text-sm font-semibold tracking-[0.16em] text-gold-bright uppercase">The course</p>
      <p className="serif mt-2 text-2xl leading-tight text-on-pine">Self-paced, one day at a time</p>
      <p className="mt-2 text-sm leading-relaxed text-on-pine-body">
        Twenty days. Each day opens when the one before it passes. Continue as a guest, or sign in to keep your place across browsers.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <ButtonLink href={href} variant="light">
          {begun ? "Continue the course" : "Start the course"}
        </ButtonLink>
        <ButtonLink href={lecturesPath} variant="inverse">
          Lecture notes
        </ButtonLink>
      </div>
    </div>
  );
}
