import type { Metadata } from "next";
import Link from "next/link";
import { ProductPage } from "@/components/academy/ProductPage";
import { bookMovements } from "@/content/book-path";
import { lecturePath } from "@/content/lectures";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "The Book — Forward Deployed Engineering",
  description: "One sequential argument from arrival to handover.",
};

export default function BookPage() {
  return (
    <ProductPage product={products.book} current="book">
      <section className="mt-12">
        <h2 className="serif text-2xl text-ink">Nine movements</h2>
        <p className="mt-2 text-ink-soft">
          Read the front matter, then the chapters in order. A core read is 35 to 50 minutes. Later chapters stay open.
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
                  Open the first chapter
                </Link>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-6">
          <Link href="/lectures" className="font-semibold text-pine">
            Open the book contents
          </Link>
        </p>
      </section>
    </ProductPage>
  );
}
