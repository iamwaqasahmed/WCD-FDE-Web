import Link from "next/link";
import { courseTagline } from "@/content/course-marketing";
import { lecturesPath, simulationPath, topicsPath } from "@/content/routes";

export function CourseHero() {
  return (
    <div className="rise max-w-3xl lg:max-w-none">
      <p className="inline-flex items-center gap-2 text-sm font-semibold text-gold-bright">
        <span className="size-1.5 rounded-full bg-gold-bright" aria-hidden />
        Self-paced · Forward deployed engineering
      </p>
      <h1 className="serif mt-4 text-4xl leading-[1.05] tracking-tight text-on-pine sm:text-5xl lg:text-[3.25rem]">
        Al-Waha Health Cluster
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-on-pine-body">{courseTagline}</p>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-on-pine-body">
        <Link href={simulationPath} className="focus-ring-light font-semibold text-gold-bright">
          The simulation
        </Link>{" "}
        explains the client and how the world is built.{" "}
        <Link href={lecturesPath} className="focus-ring-light font-semibold text-gold-bright">
          The lecture notes
        </Link>{" "}
        are the chapter you read before each lab.{" "}
        <Link href={topicsPath} className="focus-ring-light font-semibold text-gold-bright">
          Topics
        </Link>{" "}
        are the independent library you can open at any time.
      </p>
    </div>
  );
}