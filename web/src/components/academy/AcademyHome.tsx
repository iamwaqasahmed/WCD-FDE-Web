"use client";

import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { ButtonLink } from "@/components/ui/Button";
import { products, professionLine, siteName } from "@/content/products";
import { pathPath, startPath } from "@/content/routes";
import { ProductCard } from "./ProductCard";

export function AcademyHome() {
  const { begun, continueId } = useCourseCatalog();
  const continueHref = continueId ? `/lessons/${continueId}` : "/simulation";

  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="overview" />
      <section className="course-hero text-paper">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <p className="text-sm font-semibold text-gold-bright">Self-paced · {siteName}</p>
          <h1 className="serif mt-4 max-w-3xl text-4xl leading-[1.05] tracking-tight text-on-pine sm:text-5xl">
            Become a forward deployed engineer
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-pine-body">{professionLine}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href={startPath} variant="light">
              Start here
            </ButtonLink>
            <ButtonLink href={pathPath} variant="inverse">
              Complete Path
            </ButtonLink>
            {begun ? (
              <ButtonLink href={continueHref} variant="inverse">
                Continue the simulation
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </section>
      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-12 lg:grid-cols-2 lg:px-8">
        <ProductCard product={products.library} />
        <ProductCard product={products.book} />
        <ProductCard product={products.simulation} />
        <ProductCard product={products.complete} featured />
      </main>
      <section className="border-t border-line bg-paper-2/70">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <h2 className="serif text-3xl text-ink">Three ways to learn, one profession</h2>
          <p className="mt-3 max-w-3xl text-ink-soft">
            Use the library to look up a topic. Use the book to follow the whole argument. Use the simulation to do the
            work. Complete Path is the apprenticeship that holds all three. A library reader is never forced into the
            simulation. A book reader is never blocked by a lab check.
          </p>
        </div>
      </section>
      <CourseFooter href={startPath} label="Start here" />
    </div>
  );
}
