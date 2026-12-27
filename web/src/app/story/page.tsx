import type { Metadata } from "next";
import Link from "next/link";
import { ProductPage } from "@/components/academy/ProductPage";
import { bookMovements } from "@/content/book-path";
import { lecturePath } from "@/content/lectures";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "Story — Forward Deployed Engineering",
  description: "The story of one forward deployed engineer, from arrival to handover.",
};

export default function StoryPage() {
  return (
    <ProductPage product={products.story} current="story">
      <section className="mt-12">
        <h2 className="serif text-2xl text-ink">One engagement, told in order</h2>
        <p className="mt-3 text-ink-soft">
          You arrive with a sponsor sentence that sounds like a product. You do not treat it as the plan. You earn
          access, measure what is actually true, prove a thin slice, connect the systems the client already runs, and
          leave something the client can operate. The chapters follow that sequence. Parallel cases carry the method.
          Al-Waha stays a set of questions, so the rehearsal can still be discovered.
        </p>
        <p className="mt-3 text-ink-soft">
          Read the preface, then Chapter 1. Later chapters stay open. A core read is enough if you want the movement of
          the story. The full chapter is there when you want the remaining depth.
        </p>
        <ol className="mt-5 grid gap-3">
          {bookMovements.map((movement, index) => (
            <li key={movement.id} className="rounded-xl border border-line bg-paper-raised px-4 py-3">
              <p className="font-semibold text-ink">
                {index + 1}. {movement.title}
              </p>
              <p className="mt-1 text-sm text-ink-soft">{movement.line}</p>
              <p className="mt-2 text-sm">
                <Link href={lecturePath(movement.slugs[0])} className="font-semibold text-pine">
                  Open this movement
                </Link>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-6">
          <Link href="/lectures" className="font-semibold text-pine">
            Open the story contents
          </Link>
        </p>
      </section>
    </ProductPage>
  );
}
