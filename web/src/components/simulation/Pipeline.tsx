import { FactTable } from "./FactTable";
import { RecordSection, RecordSubhead, RecordText } from "./RecordSection";
import type { FactTableData } from "@/content/simulation/table";

const programs = [
  {
    mark: "01",
    title: "The closed world",
    command: "python -m alwaha.worldbuild",
    text: "Writes the population, the faults, the corpus, and the datasets the answers are computed from. Students never receive this tree.",
  },
  {
    mark: "02",
    title: "This morning’s pack",
    command: "python -m alwaha.build --release",
    text: "Writes the files for one course day, and adds that day’s gold beside the gold already there. This is the folder a student opens.",
  },
];

const steps: FactTableData = {
  caption: "What each command writes, and what it leaves in place",
  columns: [
    { key: "step", label: "Step" },
    { key: "command", label: "Command" },
    { key: "writes", label: "Writes" },
    { key: "keeps", label: "Leaves in place" },
  ],
  rows: [
    {
      step: "Closed world",
      command: "python -m alwaha.worldbuild --profile practice",
      writes: "problem_simulation/build/practice/world, then a fingerprint",
      keeps: "Every pack under Version 02/data. The writer refuses a path inside data/.",
    },
    {
      step: "Day 1",
      command: "python -m alwaha.build --profile practice --release rel-w1d1",
      writes: "Version 02/data/rel-w1d1, and a new truth folder",
      keeps: "Nothing in truth. This is the only release that deletes the truth folder first.",
    },
    {
      step: "Day 2",
      command: "python -m alwaha.build --profile practice --release rel-w1d2",
      writes: "Version 02/data/rel-w1d2, approach_gold.json, and sample_metrics.json",
      keeps: "The day 1 pack, personas.json, and the watermark",
    },
    {
      step: "Each later day",
      command: "python -m alwaha.build --profile practice --release rel-…",
      writes: "That morning's pack, one gold file, and that day's fingerprint",
      keeps: "Every earlier pack and every earlier gold file",
    },
  ],
};

export function Pipeline({ part }: { part: "morning" | "next" }) {
  return (
    <>
      {part === "morning" ? (
      <RecordSection id="pipeline" title="How a day is generated">
        <RecordText>
          Two Python programs produce the world. Both live in <code>problem_simulation</code> and run as modules of the <code>alwaha</code> package. Both start by loading a profile: a name, an integer seed, and a population. Practice is seed <code>20270110</code> and 60,000 people. Every random draw uses that seed, so a second run with the same profile writes the same bytes. Each command prints a fingerprint of what it wrote. A changed fingerprint, with the same seed, means the generator itself changed.
        </RecordText>
        <RecordText>
          The setup chapter of a day runs the second program. The morning a student opens is the output of that command, shared by everyone on the practice profile, which is why the check can expect one set of files.
        </RecordText>
        <ul className="grid gap-3 lg:grid-cols-2">
          {programs.map((program) => (
            <li key={program.mark} className="rounded-2xl border border-line bg-paper-raised p-5 shadow-quiet">
              <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">{program.mark}</p>
              <p className="serif mt-2 text-2xl text-ink">{program.title}</p>
              <p className="mt-3 font-mono text-sm text-pine">{program.command}</p>
              <p className="mt-3 text-sm leading-relaxed">{program.text}</p>
            </li>
          ))}
        </ul>
        <FactTable table={steps} />

        <RecordSubhead id="worldbuild">The closed world</RecordSubhead>
        <RecordText>
          <code>python -m alwaha.worldbuild --profile practice</code> enters <code>alwaha/worldbuild.py</code>. That module loads the profile and calls <code>write_world</code> in <code>alwaha/world_write.py</code>. The writer deletes <code>problem_simulation/build/practice/world</code> and builds it again, in a fixed order: people, specialty need, referrals and bookings, the roster, the sessions, the Ain nightly file, travel minutes, staff behavior, one fault record per system, the corpus, then the closed datasets. Partitioned message and audit streams are written only when the volume flag is on. The function returns the fingerprint.
        </RecordText>
        <RecordText>
          This tree is the world the gold is computed from. It is not a morning pack. Students work from the packs. The truth directory, beside this tree, holds the answers the checks read. <code>problem_simulation/design</code> is the specification the writers were built from. Where a design note describes a longer history than the writer emits, the sections further down say what the code writes today.
        </RecordText>

        <RecordSubhead id="dispatcher">The morning dispatcher</RecordSubhead>
        <RecordText>
          <code>python -m alwaha.build --profile practice --release rel-w1d1</code> enters <code>alwaha/build.py</code>. That file is a dispatcher. The release id selects one write function. An unknown id stops before any directory is created. On the practice profile the pack path is <code>Version 02/data/&lt;release&gt;</code>. Every other profile writes its pack under <code>problem_simulation/build</code>, so a team world or the assessment world never lands in the published data tree. All twenty releases of one profile share a single truth directory, <code>problem_simulation/build/&lt;profile&gt;/truth</code>.
        </RecordText>
        <RecordText>
          A write function clears only its own pack, writes that morning&apos;s files from the seed, adds gold into the shared truth directory, writes a one-page note, and stores a fingerprint. The note names the sender, the case date, and every file in the pack. The pedagogical point of the morning, the design it is meant to overturn, stays in the release schedule further down. It is not copied into the note the student reads.
        </RecordText>

        <RecordSubhead id="day-1">Day 1, 10 January 2027</RecordSubhead>
        <RecordText>
          Day 1 is <code>alwaha/release/write.py</code>, function <code>write_release</code>, release <code>rel-w1d1</code>. It is the root of the truth folder, so it is the only release that deletes that folder before writing. Rebuilding day 1 throws away the gold from later days. Those days have to be built again afterwards. Their packs, under <code>data/</code>, are separate directories and stay where they are until you rebuild each one.
        </RecordText>
        <RecordText>
          The pack is the kickoff. It contains the note from the digital office, a card for each of the twelve people, a watermarked development credential that says the full history is not included, the access-request form, a sample referral letter, the zone page, the stage-gate policy, the assistant-use rule, and a starter project. The persona card shows the name, the role, the opening line, and the goals. It does not show the facts that appear only when a question reaches them.
        </RecordText>
        <RecordText>
          The truth side of the same run writes <code>personas.json</code>, <code>canary.txt</code>, and <code>fingerprint.txt</code>. The persona file holds the interview tree, the facts a question can open, and the claims a careless interview would accept. <code>python -m alwaha.interview --persona &lt;id&gt; --script questions.txt</code> prints the answer to the question that was asked. It prints no score. The day 1 check later scores whether the required facts were reached. The watermark string is stored here and scanned for. The student is told that watermarked records exist.
        </RecordText>
        <RecordText>
          The writer stops in three cases: the starter template is missing, the corpus facts disagree with each other, or the starter&apos;s copy of the assistant-use rule differs from the corpus document. Day 1 will not publish a pack whose policy file has drifted.
        </RecordText>

        <RecordSubhead id="day-2">Day 2, 11 January 2027</RecordSubhead>
        <RecordText>
          Day 2 is <code>alwaha/release/day2.py</code>, function <code>write_day2</code>, release <code>rel-w1d2</code>. It calls <code>reset</code> on its own pack and <code>mkdir</code> on the truth directory. The day 1 pack and <code>personas.json</code> stay. This is the pattern every later morning follows.
        </RecordText>
        <RecordText>
          The pack is the first set of numbers. <code>claim_figures(profile.seed)</code> produces the figures in the leader extracts: the dashboard, the vendor note, the access costs, and the sponsor&apos;s ask. The same seed writes the sample tables for letters, messages, did-not-attend, monthly demand, and prices. After those files are on disk, <code>measure_pack</code> reads them and stores the measurements in <code>sample_metrics.json</code>. The approach check requires the measured cell in the student&apos;s table to match that file. The families that fit each problem are a fixed map in <code>approach_gold.json</code>. A failed check prints a sentence about the gap and leaves the family name in the gold file.
        </RecordText>
        <RecordText>
          Day 2 is the reason the sponsor sentence is not enough. The extracts and the samples are the evidence. The gold remembers which technique fits which cause, and which number the seed actually wrote, so a student who copied a figure from somewhere else fails the measurement even when the prose sounds right.
        </RecordText>

        <RecordSubhead id="later-days">Day 3 through day 20</RecordSubhead>
        <RecordText>
          Every remaining morning is a module under <code>alwaha/release/</code>. The module exports <code>RELEASE</code> and a write function. <code>build.py</code> calls that function. The pages and the gold function usually live under <code>alwaha/engagement/</code>. Week 2 Day 1, for example, is <code>alwaha/release/w2d1.py</code> calling <code>alwaha/engagement/w2d1.py</code>. Its case date is 17 January 2027. Its note says his-wadi has moved to FHIR v2. It does not edit the day 1 persona file or the day 2 samples. A client written against the old field names fails the new journey check, and the earlier packs are still the earlier mornings.
        </RecordText>
        <RecordText>
          The Twenty mornings chapter lists every case date, what arrives, and which earlier design that arrival overturns. Read that last column as the reason the morning exists. The week moves from a proof, to putting the assistant in the cluster, to making the answers right, to running it under attack, load, and a site failure. The last morning, <code>rel-w4d5</code> on 4 February 2027, asks for the contact center, the warehouse feed, and HR. Ramadan hours begin on 8 February, the Monday after the rehearsal ends.
        </RecordText>
        <RecordText>
          Alongside the packs, three other programs use the same profile. <code>python -m alwaha.serve</code> is the cluster while a solution is running: stateful stand-ins for the hospitals, the referral platform, sign-in, and the gateway. <code>python -m alwaha.audit --profile practice --score</code> checks that the generated world still matches its own rules. <code>python -m unittest discover -s tests</code>, run from <code>problem_simulation</code>, is the generator&apos;s own test suite. The demos under <code>alwaha.demo</code> print an effect a facilitator can read aloud, and they keep the cause in the gold.
        </RecordText>
      </RecordSection>
      ) : null}

      {part === "next" ? (
      <RecordSection id="extend" title="Adding the next day">
        <RecordText>
          A new morning is a new release id, a case date on the business calendar, and the same contract the existing writers follow. Sunday to Thursday are working days. Friday and Saturday are the weekend. The Eid closure, 10–12 March 2027, is already on the calendar the SLA clock uses. The assessment profile shifts dates, so a chapter that hardcodes a Gregorian offset will fail on that seed. Quote the release id in the chapter. Leave counts, prices, and dates of birth as something the team measures in the pack.
        </RecordText>
        <RecordText>
          The files to add, in order:
        </RecordText>
        <ol className="grid max-w-3xl gap-3">
          <li className="flex gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3">
            <span className="serif text-xl text-gold">1</span>
            <p>
              A module <code>alwaha/release/&lt;id&gt;.py</code> with <code>RELEASE</code> and a write function. Clear only the new pack. Open the truth directory with <code>mkdir(parents=True, exist_ok=True)</code>. Leave <code>reset</code> on the truth folder to day 1.
            </p>
          </li>
          <li className="flex gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3">
            <span className="serif text-xl text-gold">2</span>
            <p>
              The pages and a <code>gold(profile)</code> function under <code>alwaha/engagement/</code>. Gold may read the seed. Gold is written under <code>truth/</code>, never into the pack.
            </p>
          </li>
          <li className="flex gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3">
            <span className="serif text-xl text-gold">3</span>
            <p>
              The id in the dispatcher in <code>alwaha/build.py</code>, and in the known set in <code>alwaha/paths.py</code>. An id missing from either file will not build.
            </p>
          </li>
          <li className="flex gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3">
            <span className="serif text-xl text-gold">4</span>
            <p>
              A grader under <code>alwaha/check/</code>, and a branch in <code>alwaha/check/__main__.py</code>. If the gold file is missing, exit with <code>Build &lt;id&gt; first.</code> A miss is a sentence. The sentence leaves the answer in the gold file.
            </p>
          </li>
          <li className="flex gap-3 rounded-xl border border-line bg-paper-raised px-4 py-3">
            <span className="serif text-xl text-gold">5</span>
            <p>
              The student chapters for that day, and the command in the setup chapter: <code>python -m alwaha.build --profile practice --release &lt;id&gt;</code>.
            </p>
          </li>
        </ol>
        <RecordText>
          Build the new release twice. The fingerprint must match. Run the new check against a finished work folder and against an empty one. Rebuild day 1 only when you mean to clear truth. After that clear, build each later release again, because their gold files were in the folder day 1 deletes.
        </RecordText>
      </RecordSection>
      ) : null}
    </>
  );
}
