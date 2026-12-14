import { howItWorks } from "@/content/course-marketing";

export function CourseHowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 py-14 lg:py-16" aria-labelledby="how-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">How it works</p>
        <h2 id="how-heading" className="serif mt-2 max-w-xl text-3xl leading-tight text-ink sm:text-4xl">
          A professional rhythm for self-paced depth
        </h2>
        <ol className="how-it-works-steps stagger relative mt-10 grid gap-6 md:grid-cols-3">
          {howItWorks.map((item) => (
            <li key={item.step} className="relative">
              <p className="mono text-xs font-medium text-pine">{item.step}</p>
              <h3 className="mt-2 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}