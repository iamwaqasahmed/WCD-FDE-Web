import { ButtonLink } from "@/components/ui/Button";

export function StartCourseCard({ begun, href }: { begun: boolean; href: string }) {
  return (
    <div className="course-glass rise rounded-2xl p-6 sm:p-7">
      <p className="text-sm font-semibold tracking-[0.16em] text-gold-bright uppercase">The course</p>
      <p className="serif mt-2 text-2xl leading-tight text-on-pine">Self-paced, one day at a time</p>
      <p className="mt-2 text-sm leading-relaxed text-on-pine-body">
        Twenty days. Each day opens when the one before it passes. Sign in and your place is kept with your account.
      </p>
      <ButtonLink href={href} variant="light" className="mt-5">
        {begun ? "Continue the course" : "Start the course"}
      </ButtonLink>
    </div>
  );
}
