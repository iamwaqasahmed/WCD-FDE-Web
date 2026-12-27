import { learnerChapters, type ChapterId } from "./chapters";

const beats = [
  {
    when: "Before you arrive",
    title: "The world is already written",
    text: "A profile is a seed and a population. Practice uses seed 20270110 and 60,000 invented people. That seed writes the hospitals, the faults, the documents, and the answers. You do not receive that tree. You receive the morning.",
  },
  {
    when: "10 January 2027",
    title: "Day 1 is a person and a rule",
    text: "The first pack is the kickoff: twelve people you can interview, a watermarked credential, and the rule for a coding assistant. The writer refuses to finish if that rule disagrees with the copy in the corpus. You still do not have the history.",
  },
  {
    when: "11 January 2027",
    title: "Day 2 is the evidence",
    text: "The digital leader asked for a virtual front desk, live before Ramadan. Day 2 is where that sentence meets numbers: extracts, samples, and a measurement stored beside the answer. A figure copied from somewhere else fails, even when the prose sounds right.",
  },
  {
    when: "Each morning after",
    title: "A new file, and yesterday stays",
    text: "Day 3 through day 20 follow day 2. Each release adds a pack and a gold file. It does not rewrite a file an earlier day already graded. A design that was sound on Monday can fail on Thursday, because Thursday’s pack did not exist yet.",
  },
  {
    when: "4 February 2027",
    title: "The rehearsal stops",
    text: "The last morning asks for the contact center, the warehouse feed, and HR. Ramadan hours begin on 8 February, the Monday after. Weeks 5 and 6 are a real client. This world is the practice for that deployment, and it ends when the rehearsal ends.",
  },
];

export function Overview({ onOpen }: { onOpen: (id: ChapterId) => void }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold tracking-[0.16em] text-gold uppercase">The rehearsal</p>
      <h2 className="serif mt-2 text-3xl leading-tight text-ink">A rehearsal for being placed with one client</h2>
      <p className="mt-4 text-lg leading-relaxed text-ink-soft">
        Weeks 5 and 6 of this program are a real client. Weeks 1 to 4 are the rehearsal, so the course generates a client you can meet on a laptop: no real patient record, and no real hospital outage. The client is the Al-Waha Health Cluster, a fictional health system in Saudi Arabia. The work is patient access.
      </p>
      <p className="mt-4 leading-relaxed text-ink-soft">
        Forward-deployed engineering, here, means you are placed with that one client and you hold the whole job. You find the real problem, choose a method that fits it, build the assistant, put it inside the client’s constraints, and change the design when the next file arrives. Most AI courses stop at building an agent. This one continues through reliability, cost, security, and a deploy the client can actually run.
      </p>
      <ol className="mt-8 border-l border-line">
        {beats.map((beat) => (
          <li key={beat.when} className="relative pb-8 pl-6 last:pb-0">
            <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full border-2 border-gold bg-paper" aria-hidden />
            <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">{beat.when}</p>
            <p className="serif mt-1 text-xl text-ink">{beat.title}</p>
            <p className="mt-2 leading-relaxed text-ink-soft">{beat.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 text-sm font-semibold tracking-[0.14em] text-gold uppercase">Read it in chapters</p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {learnerChapters.slice(1).map((chapter, index) => (
          <li key={chapter.id}>
            <button
              type="button"
              onClick={() => onOpen(chapter.id)}
              className="focus-ring h-full w-full rounded-2xl border border-line bg-paper-raised px-4 py-4 text-left shadow-quiet hover:border-gold"
            >
              <span className="text-[0.65rem] font-semibold tracking-[0.16em] text-gold">
                {String(index + 2).padStart(2, "0")}
              </span>
              <span className="mt-1 block font-semibold text-ink">{chapter.label}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{chapter.line}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
