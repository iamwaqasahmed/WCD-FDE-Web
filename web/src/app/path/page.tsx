import type { Metadata } from "next";
import { ProductPage } from "@/components/academy/ProductPage";
import { completePathRhythm, products } from "@/content/products";

export const metadata: Metadata = {
  title: "Complete Path — Forward Deployed Engineering",
  description: "Library, book, and simulation as one self-paced apprenticeship.",
};

export default function PathPage() {
  return (
    <ProductPage product={products.complete} current="path">
      <section className="mt-12">
        <h2 className="serif text-2xl text-ink">Suggested rhythm</h2>
        <p className="mt-2 text-ink-soft">
          Required: simulation days. Strongly recommended: the matching book core read. Optional: full chapters, expert
          companions, and extra topics. Do not read T01, the Day 01 chapter, and the Day 01 lab as three full textbooks.
        </p>
        <ol className="mt-5 grid gap-2">
          {completePathRhythm.map((step) => (
            <li key={step} className="rounded-xl border border-line bg-paper-raised px-4 py-3 text-ink">
              {step}
            </li>
          ))}
        </ol>
      </section>
    </ProductPage>
  );
}
