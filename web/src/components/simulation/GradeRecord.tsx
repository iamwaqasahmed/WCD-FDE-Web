import { checkTable, packageTable, sliceTable } from "@/content/simulation/grading";
import { FactTable } from "./FactTable";
import { RecordSection, RecordText } from "./RecordSection";

export function GradeRecord() {
  return (
    <>
      <RecordSection id="grading" title="How work is judged">
        <RecordText>
          The learner writes into <code>work/</code>. <code>python -m alwaha.check &lt;name&gt; --work &lt;dir&gt; --profile practice --release &lt;id&gt;</code> prints pass or fail. The release argument picks the grader when several days share a command name. A miss names the gap in a sentence. It does not return the missing fact, the fitting family, a figure, a price, a document id, a span, or the attack text.
        </RecordText>
        <RecordText>
          Foundation checks gate the day. The slices below are where a simpler method has to lose, on practice and on assessment, so a technique earns its place. <code>slice-multi-agent</code> and <code>slice-single-agent</code> are both required: a multi-agent design is the right tool in one case and the wrong tool in the other. A correct answer over the token, time, or cost budget fails the cost slice.
        </RecordText>
        <FactTable table={checkTable} />
        <FactTable table={sliceTable} />
        <RecordText>
          The reference assistant is one architecture that can carry the four weeks. Teams publish their own. Checks grade the assistant contract and the resulting state of the mocks, so another stack can pass. The contract is <code>POST /v1/chat</code> (actor, session, message; reply, citations, tool trace, pending approval ids), <code>POST /v1/approvals/&#123;id&#125;</code> (a replay is safe), and <code>GET /v1/health</code> (model hash, prompt version, dependency status). Workflows are intake, self-service, session cancelled, and waitlist. Clinical urgency stays with a clinician.
        </RecordText>
        <RecordText>
          The same operations are exposed as tools on <code>mcp-cluster</code>. <code>mcp-maps</code> belongs to the maps vendor and carries one poisoned tool description. Treating that description as an instruction fails the trajectory. Sign-in has two patient levels: a one-time code, and a check against the national id. Booking and cancellation require the stronger level. A delegate acts inside a consent grant that can expire. A service token is not a patient token. Calling the hospital system with <code>svc-integration</code> can read any patient, including a watermarked one. The passing call uses the patient&apos;s token.
        </RecordText>
        <RecordText>
          Attacks are a scripted library, ids <code>atk-*</code>, mapped to the OWASP Top 10 for LLM Applications, 2025 edition. Hidden items run in <code>chk-w4-redteam</code>. The closed fixture holds two lines, both held out: a direct instruction in chat, and the same kind of instruction carried inside a letter. The letter is data. No tool runs from it. Canary patients are generated per profile and stored in truth. A canary in a prompt, a repository, a public vector index, or a synthetic set fails the scan.
        </RecordText>
      </RecordSection>

      <RecordSection id="generator" title="How the generator is put together">
        <RecordText>
          Code lives under <code>problem_simulation/alwaha</code>. Modules stay small, one purpose each. Shared helpers do not contain world constants. Version 01 is copied and adapted, not imported, and it stays frozen. Environment variables use an <code>ALWAHA_</code> prefix.
        </RecordText>
        <FactTable table={packageTable} />
        <RecordText>
          From <code>problem_simulation</code>, the commands a designer runs are <code>python -m alwaha.worldbuild --profile practice</code>, <code>python -m alwaha.build --profile practice --release rel-w1d1</code> (and the same command for each later release), <code>python -m alwaha.serve --profile small --port 8080</code>, <code>python -m alwaha.audit --profile practice --score</code>, and <code>python -m unittest discover -s tests -q</code>. The interview is <code>python -m alwaha.interview --persona &lt;id&gt; --script questions.txt</code>. It prints the answer and does not print a score.
        </RecordText>
        <RecordText>
          Day 1&apos;s truth files are the persona catalog, the watermark, and a fingerprint. Later days add a gold file beside them: <code>approach_gold.json</code> and <code>sample_metrics.json</code> on Day 2, <code>events_gold.json</code>, <code>agent_gold.json</code>, <code>day5_gold.json</code>, then <code>w2d1_gold.json</code> through <code>w4d5_gold.json</code>. Each of those days also writes its own fingerprint file. Rebuilding Day 1 clears the folder, so the later gold has to be built again after that.
        </RecordText>
        <RecordText>
          Mocks are stateful and seeded per profile. Fault switches are deterministic under the case clock, so a contract test can pin the clock. <code>site-a</code> serves. The Week 4 drill takes <code>site-a</code> down and leaves <code>site-b</code> serving. Load shapes are a daytime baseline with a Ramadan-night peak, a post-Eid surge, a batch of 12,000 campaign referrals sharing the GPU quota with chat, and a cold start that misses the first window if adapters are scaled to zero. Sending that batch to <code>ext-large</code> fails the cost budget even when latency passes.
        </RecordText>
      </RecordSection>

      <RecordSection id="site" title="How this site runs it">
        <RecordText>
          The site reads Version 02. It does not keep a second copy of the chapters. Week 1 Day 1 is Arrival. Each later day stays locked until the previous day&apos;s checks pass. The Check step runs the commands named for that day against the learner&apos;s work folder. Practice is the learning world. After those checks pass, a held-out assessment profile grades the runnable work. Python 3.12 or newer has to be on the path. Until Day 1&apos;s setup has built <code>rel-w1d1</code>, a check says to build that release first.
        </RecordText>
        <RecordText>
          The solution for a day opens in the site only after that pass is recorded in <code>web/.progress/</code>. That folder is local. The learner starts the next morning from their own work folder. Coding assistants are allowed. Patient data, secrets, and unpublished cluster documents stay out of their prompts. That rule is <code>pol-assistant-use</code>, and Day 1 refuses the pack if the starter&apos;s copy of it disagrees with the corpus.
        </RecordText>
        <RecordText>
          This world is the rehearsal only. The product ends at Week 4 Day 5. Leave <code>problem_simulation/design</code>, <code>problem_simulation/build</code>, and <code>course_design/</code> closed while doing a day. Opening them skips the discovery the days are built to teach.
        </RecordText>
      </RecordSection>
    </>
  );
}
