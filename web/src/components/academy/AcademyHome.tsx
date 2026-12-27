"use client";

import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { ButtonLink } from "@/components/ui/Button";
import { products, professionLine, siteName } from "@/content/products";
import { startPath } from "@/content/routes";
import { ProductCard } from "./ProductCard";

export function AcademyHome() {
  const { begun, continueId } = useCourseCatalog();
  const continueHref = continueId ? `/lessons/${continueId}` : "/simulation";

  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="overview" />
      <section className="course-hero text-paper">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
          <p className="text-sm font-semibold text-gold-bright">Self-paced · Guest or signed in · {siteName}</p>
          <h1 className="serif mt-4 max-w-3xl text-4xl leading-[1.05] tracking-tight text-on-pine sm:text-5xl">
            Become a forward deployed engineer
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-pine-body">{professionLine}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-on-pine-body">
            Three ways to learn. Topics you can open in any order. A novel you follow from the first sentence to the
            last handover. A simulated rehearsal you continue day by day. Everything is open while this site is in
            testing.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href={startPath} variant="light">
              Start here
            </ButtonLink>
            {begun ? (
              <ButtonLink href={continueHref} variant="inverse">
                Continue the rehearsal
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </section>
      <main className="mx-auto grid max-w-7xl gap-6 px-6 py-12 lg:grid-cols-3 lg:px-8">
        <ProductCard product={products.topics} />
        <ProductCard product={products.story} />
        <ProductCard product={products.rehearsal} />
      </main>
      <section className="border-t border-line bg-paper-2/70">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <h2 className="serif text-3xl text-ink">Three products, one profession</h2>
          <p className="mt-3 max-w-3xl text-ink-soft">
            Use Topics to look something up. Use Story to follow one engagement from the first morning to handover. Use
            Simulated Rehearsal to read how the world works and then do the twenty days. A guest can open all three. An
            account keeps the same place across browsers.
          </p>
        </div>
      </section>
      <CourseFooter href={startPath} label="Start here" />
    </div>
  );
}
