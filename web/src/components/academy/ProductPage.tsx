import type { ReactNode } from "react";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { ButtonLink } from "@/components/ui/Button";
import type { ProductContract } from "@/content/products";
import type { SiteSection } from "@/content/routes";

export function ProductPage({
  product,
  current,
  children,
}: {
  product: ProductContract;
  current: SiteSection;
  children?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current={current} />
      <main className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{product.name}</p>
        <h1 className="serif mt-2 text-4xl text-ink">{product.job}</h1>
        <dl className="mt-8 grid gap-5">
          <Fact label="Who it is for" value={product.audience} />
          <Fact label="What you can do after" value={product.promise} />
          <Fact label="What it does not promise" value={product.limit} />
          <Fact label="Time" value={product.time} />
          <Fact label="Free sample" value={product.sample} />
        </dl>
        <div className="mt-8 flex flex-wrap gap-2">
          <ButtonLink href={product.sampleHref}>Open the sample</ButtonLink>
          <ButtonLink href="/pricing" variant="quiet">
            See pricing
          </ButtonLink>
        </div>
        {children}
      </main>
      <CourseFooter href={product.href} label={product.name} />
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-gold">{label}</dt>
      <dd className="mt-1 text-ink-soft">{value}</dd>
    </div>
  );
}
