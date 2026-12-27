import { ButtonLink } from "@/components/ui/Button";
import type { ProductContract } from "@/content/products";

export function ProductCard({ product, featured = false }: { product: ProductContract; featured?: boolean }) {
  return (
    <article className={`rounded-2xl border px-5 py-5 ${featured ? "border-pine bg-pine-mist" : "border-line bg-paper-raised"}`}>
      <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">{product.name}</p>
      <h2 className="serif mt-2 text-2xl text-ink">{product.job}</h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{product.promise}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{product.limit}</p>
      <p className="mt-3 text-sm text-ink">{product.time}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <ButtonLink href={product.href}>Open {product.name}</ButtonLink>
        <ButtonLink href={product.sampleHref} variant="quiet">
          Free sample
        </ButtonLink>
      </div>
    </article>
  );
}
