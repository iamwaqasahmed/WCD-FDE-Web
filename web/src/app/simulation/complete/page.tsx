import type { Metadata } from "next";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Simulation complete — Forward Deployed Engineering",
  description: "What the twenty mornings practiced, and what to do next.",
};

export default function SimulationCompletePage() {
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="simulation" />
      <main className="mx-auto max-w-3xl px-6 py-12 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Al-Waha Simulation</p>
        <h1 className="serif mt-2 text-4xl text-ink">Twenty mornings, one engagement</h1>
        <p className="mt-3 text-lg text-ink-soft">
          You practiced discovery, measurement, a thin slice, integration, evaluation, hardening, and handover against
          simulated files and checks. This is not a certificate, and it is not a real client.
        </p>
        <ul className="mt-6 grid gap-2 text-ink">
          <li>You treated sponsor sentences as claims.</li>
          <li>You measured before you chose a heavier method.</li>
          <li>You built inside identity, data, and residency constraints.</li>
          <li>You left artifacts a later reader can use.</li>
        </ul>
        <p className="mt-6 text-ink-soft">
          Next: reread the matching book chapters, transfer the method to your own organization, or open a library topic
          you still cannot decide.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <ButtonLink href="/book">Open the book</ButtonLink>
          <ButtonLink href="/topics" variant="quiet">
            Open the library
          </ButtonLink>
          <ButtonLink href="/path" variant="quiet">
            Complete Path
          </ButtonLink>
        </div>
      </main>
      <CourseFooter href="/simulation" label="Simulation home" />
    </div>
  );
}
