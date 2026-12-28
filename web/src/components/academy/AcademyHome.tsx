"use client";

import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { RuntimeNotice } from "@/components/simulation/RuntimeNotice";
import { ButtonLink } from "@/components/ui/Button";
import { productList, products, professionLine, schoolPath, siteName } from "@/content/products";
import { startPath } from "@/content/routes";

export function AcademyHome() {
  const { begun, continueId } = useCourseCatalog();
  const continueHref = continueId ? `/lessons/${continueId}` : products.rehearsal.startHref;
  const supporting = productList.filter((product) => product.id !== "rehearsal");

  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="overview" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Self-paced · Guest or signed in</p>
        <h1 className="serif mt-3 text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
          Practice one fictional client engagement
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{professionLine}</p>
        <p className="mt-3 text-ink-soft">
          The required path is the Simulated Rehearsal: twenty mornings with the fictional Al-Waha Health Cluster in
          Saudi Arabia. Topics are the library. Cards are retrieval practice. Story is optional reading. {schoolPath}
        </p>
        <p className="mt-3 text-ink-soft">
          This is not a real client, a team, a job, or a certificate. A guest can begin now. An account keeps the same
          place on another device. Sale is closed.
        </p>
        <div className="mt-5">
          <RuntimeNotice />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <ButtonLink href={begun ? continueHref : products.rehearsal.startHref}>
            {begun ? "Continue the rehearsal" : "Start Day 1"}
          </ButtonLink>
          <ButtonLink href={startPath} variant="quiet">
            Start here
          </ButtonLink>
        </div>

        <section className="mt-12 border-y border-line py-6">
          <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">{products.rehearsal.roleLabel}</p>
          <h2 className="serif mt-2 text-2xl text-ink">{products.rehearsal.job}</h2>
          <p className="mt-2 text-ink-soft">{products.rehearsal.promise}</p>
          <p className="mt-2 text-sm text-ink-soft">{products.rehearsal.limit}</p>
          <p className="mt-2 text-sm text-ink">{products.rehearsal.time}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <ButtonLink href={products.rehearsal.href}>Open {products.rehearsal.name}</ButtonLink>
            <ButtonLink href={products.rehearsal.startHref} variant="quiet">
              {products.rehearsal.startLabel}
            </ButtonLink>
          </div>
        </section>

        <ol className="mt-4 divide-y divide-line border-b border-line">
          {supporting.map((product) => (
            <li key={product.id} className="py-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">{product.roleLabel}</p>
              <h2 className="serif mt-2 text-2xl text-ink">{product.job}</h2>
              <p className="mt-2 text-ink-soft">{product.promise}</p>
              <p className="mt-2 text-sm text-ink-soft">{product.limit}</p>
              <p className="mt-2 text-sm text-ink">{product.time}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ButtonLink href={product.href}>Open {product.name}</ButtonLink>
                <ButtonLink href={product.startHref} variant="quiet">
                  {product.startLabel}
                </ButtonLink>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-ink-soft">
          {siteName} keeps the rehearsal as the course. The other surfaces support that path. They do not replace it.
        </p>
        <p className="mt-4">
          <Link href={startPath} className="font-semibold text-pine hover:underline">
            Not sure where to begin? Start here
          </Link>
        </p>
      </main>
      <CourseFooter href={startPath} label="Start here" />
    </div>
  );
}
