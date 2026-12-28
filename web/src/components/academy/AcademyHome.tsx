"use client";

import Link from "next/link";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { useCourseCatalog } from "@/components/course/use-catalog";
import { ButtonLink } from "@/components/ui/Button";
import { productList, professionLine, siteName } from "@/content/products";
import { startPath } from "@/content/routes";

export function AcademyHome() {
  const { begun, continueId } = useCourseCatalog();
  const continueHref = continueId ? `/lessons/${continueId}` : "/simulation";

  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="overview" />
      <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">Self-paced · Guest or signed in</p>
        <h1 className="serif mt-3 text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
          Become a forward deployed engineer
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{professionLine}</p>
        <p className="mt-3 text-ink-soft">
          Four ways to learn. Topics you can open in any order. A novel you follow from the first sentence to the last
          handover. A simulated rehearsal you continue day by day. Cards that keep the decisions available. A guest can
          begin now. An account keeps the same place on another device.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <ButtonLink href={startPath}>Start here</ButtonLink>
          {begun ? (
            <ButtonLink href={continueHref} variant="quiet">
              Continue the rehearsal
            </ButtonLink>
          ) : null}
        </div>
        <ol className="mt-12 divide-y divide-line border-y border-line">
          {productList.map((product, index) => (
            <li key={product.id} className="py-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
                {String(index + 1).padStart(2, "0")} · {product.name}
              </p>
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
          Use Topics to look something up. Use Story to follow one engagement. Use Simulated Rehearsal to do the twenty
          days. Use Cards to keep the decisions available. None of the four replaces the others. {siteName} keeps them
          side by side.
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
