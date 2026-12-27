import type { Metadata } from "next";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { GradeRecord } from "@/components/simulation/GradeRecord";
import { Pipeline } from "@/components/simulation/Pipeline";

export const metadata: Metadata = {
  title: "How this world is built — Al-Waha Simulation",
  description: "Facilitator notes. Not part of the learner path.",
};

export default function SimulationBuildPage() {
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="simulation" />
      <main className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Facilitator appendix</p>
        <h1 className="serif mt-2 text-4xl text-ink">How this world is built</h1>
        <p className="mt-3 text-lg text-ink-soft">
          This page is for people who maintain the rehearsal. It is not required to do a morning.
        </p>
        <div className="mt-8">
          <Pipeline part="morning" />
          <GradeRecord />
          <Pipeline part="next" />
        </div>
      </main>
      <CourseFooter href="/simulation" label="Simulation home" />
    </div>
  );
}
