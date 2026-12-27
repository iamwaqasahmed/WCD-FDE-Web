import type { Metadata } from "next";
import { CourseFooter } from "@/components/course/CourseFooter";
import { SiteMenu } from "@/components/course/SiteMenu";
import { productList, simulationRuntime } from "@/content/products";
import { simulationRuntimeState } from "@/server/runtime";

export const metadata: Metadata = {
  title: "Pricing — Forward Deployed Engineering",
  description: "Four offers. Enrollment stays closed until checkout is live.",
};

export default function PricingPage() {
  const runtime = simulationRuntimeState();
  return (
    <div className="min-h-screen bg-paper">
      <SiteMenu current="pricing" />
      <main className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">Pricing</p>
        <h1 className="serif mt-2 text-4xl text-ink">Four offers</h1>
        <p className="mt-3 text-lg text-ink-soft">
          Enrollment is closed. There is no checkout on this site yet. Samples stay free. Complete Path is the premium
          bundle. Standalone products sit below it. Final prices will be published here before enrollment opens.
        </p>
        {!runtime.checksAvailable ? (
          <p className="mt-4 rounded-2xl border border-line bg-gold-soft px-4 py-3 text-ink">
            {simulationRuntime.hostedBlocked}
          </p>
        ) : (
          <p className="mt-4 rounded-2xl border border-line bg-paper-raised px-4 py-3 text-ink-soft">
            {simulationRuntime.localReady} Simulation and Complete Path still stay closed for sale until enrollment opens.
          </p>
        )}
        <div className="mt-8 grid gap-4">
          {productList.map((product) => (
            <article key={product.id} className="rounded-2xl border border-line bg-paper-raised px-5 py-5">
              <h2 className="serif text-2xl text-ink">{product.name}</h2>
              <p className="mt-2 text-ink-soft">{product.promise}</p>
              <p className="mt-2 text-sm text-ink">{product.sample}</p>
              <p className="mt-3 text-sm font-semibold text-lock">Enrollment closed</p>
            </article>
          ))}
        </div>
      </main>
      <CourseFooter href="/" label="Academy home" />
    </div>
  );
}
