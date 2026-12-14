import { learningOutcomes } from "@/content/course-marketing";

export function CourseOutcomes() {
  return (
    <section id="outcomes" className="scroll-mt-20 border-t border-line bg-paper-2/70 py-14 lg:py-16" aria-labelledby="outcomes-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">What you will deliver</p>
        <h2 id="outcomes-heading" className="serif mt-2 max-w-2xl text-3xl leading-tight text-ink sm:text-4xl">
          Outcomes built in the open, one check at a time
        </h2>
        <ul className="stagger mt-8 grid gap-4 md:grid-cols-3">
          {learningOutcomes.map((item, index) => (
            <li key={item.title} className="rounded-2xl border border-line bg-paper-raised p-5 shadow-quiet">
              <span className="flex size-9 items-center justify-center rounded-full bg-pine-mist text-sm font-bold text-pine">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}