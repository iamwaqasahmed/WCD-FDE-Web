# T01 — What a forward deployed engineer is

This topic is about **the operating model of a forward deployed engineer**. The decision it trains is: whether a piece of work, a posting, or an engagement is judged by one client's production outcome, what to refuse when the title and the work disagree, and what evidence would change that judgment.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **forward deployed engineer** embeds with one client, owns a production outcome, and leaves something the client can run. The operating model is one client, many capabilities, and a production outcome. A **product engineer** builds one capability that many customers will use. The jobs can share tools. They differ in who the work is for, and in what "done" means.

This topic trains a decision for the first morning of an engagement, and again when reading a job posting. The decision has four parts.

1. Name the client, the production outcome, and the people who will run the system after you leave.
2. Refuse work that stops at a recommendation, a demo, a technical win, or a billed specification when the engagement asked for a path the client can operate.
3. Treat success as three tests together: **adoption**, a **moved outcome**, and a **rerunnable evaluation**.
4. Name the evidence that would change the decision: a held file, a measurement you hold, a posting sentence about accountability, or a client constraint that makes the requested path impossible.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. The sponsor sentence that opens an engagement is a claim. The title on a 2026 posting is a snapshot. The operating model is the subject.

The topic is done when you can sit with a client, or read a posting, and say what you will do, what you will refuse, and what evidence would change the decision. Nearby roles are taught in [T02](T02-nearby-roles.md). This topic holds the operating model those titles are tested against.

## 2. Why an FDE needs it

Enterprise AI work fails in ordinary ways. A model looks capable on a benchmark. A demo travels a long way before anyone asks whether the client's work can use it. A sponsor sentence becomes the plan. A proof of concept is treated as a deployment. A delighted account sends nothing home. Those failures are solved by an operating model that names the client, the outcome, the measurement, and the handover.

Without that model, a practitioner may behave as a product engineer on a client site, shipping a general capability, or as a consultant, leaving when the recommendation is handed over. Both can be skilled work. This course trains the production outcome the client can keep running.

The model also protects later decisions. Discovery without an outcome becomes an org-chart tour. Measurement without a baseline becomes a demo score. Construction without a handover becomes a system that dies when the engineer leaves. Field work without a **field pattern** — a reusable lesson sent back so the next engagement starts further ahead — becomes a services engagement.

RAND's 2024 interviews with experienced AI practitioners ranked misunderstanding of intent and purpose as a leading reported cause of AI-project failure. That finding is interview evidence. Quote no failure-rate slogan from it. The request that arrives is usually a solution. Treat it as a hypothesis. Then embed, learn the floor, build a working path, measure, and leave the client able to run it.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. State the operating model: one client, many capabilities, a production outcome, and a system the client can run.
2. Distinguish a forward deployed engineer from a product engineer by who the work is for and by what "done" means.
3. Explain **embed, build, measure, and hand over** as the four movements of the field job.
4. Define the **deployment gap** and say why a capable model or a fluent demo leaves the gap open.
5. Explain **gravel road then highway**: ship a rough working path for this client, then help decide what should be generalized.
6. Read a 2026 posting by accountability, path, embed, success, and field pattern, treating the title as a snapshot.
7. Define success as adoption, a moved operational outcome, and an evaluation the client can rerun.
8. Separate a claim, a request, and a fact on an arrival morning, and keep a sponsor sentence marked as a claim.
9. Write a one-page operating-model note a later reader can act on without the author.
10. Name the evidence that would change a role judgment, and name the weak move a junior engineer makes instead.

## 4. Prerequisites

None. This is the first core topic in the profession cluster.

Readers who need the floor for technical English may open [P01](P01-technical-english.md) first. P01 is optional. The rest of this topic defines its terms on first use.

Nearby roles, the engagement lifecycle, and outcome metrics are later topics: [T02](T02-nearby-roles.md), [T03](T03-engagement-lifecycle.md), and [T04](T04-outcome-metrics.md). You can read this topic without them.

## 5. Mental model

Hold six pictures. They are the operating model in a form you can carry into a client room.

**One client, many capabilities.** Palantir's 8 April 2019 account of Dev and Delta is the cleanest public statement of the split. A **Dev** owns a platform component deployed to many customers. A **Delta**, Palantir's name for a Forward Deployed Software Engineer, supports one customer and measures success as impact on that customer's goal. At a municipal permit desk those capabilities may include completeness of an application, status of an inspection, citation of a circular that is **in force** — a document whose status, dates, and site make it the rule today — and a write that a named officer still owns. Unpack the jobs. Name users as people.

**Embed, build, measure, hand over.** Embedding means working inside the client's systems, constraints, calendar, and floor. Building means writing and configuring a path that runs in those systems. Measuring means scoring that path against a named clock, a **baseline** — the simple score a heavier method has to beat — and an evaluation the client can rerun. Handing over means leaving artifacts, owners, and a rerunnable evaluation so a later reader can operate the path without the author. A recommendation can be handed over as a document. A deployed system has to keep running.

**The deployment gap.** OpenAI's 22 October 2026 essay, *What FDE means at OpenAI*, names the deployment gap as the distance between what models appear capable of and what people can reliably use to do their work. A model can score well on a benchmark and still fail under the client's variables, constraints, identity rules, and systems of record. The missing piece may be a product, or a working path: a query, a rule, a workflow, a human approval, a zone the data may enter, or an evaluation the floor trusts. The field job starts in that gap.

**Gravel road, then highway.** Bob McGrew, in a 2025 Y Combinator conversation on the FDE playbook, describes the field engineer as filling the gap between what the product does and what the customer needs. The engineer builds a rough working path — a gravel road — for this client. Product and platform work later generalizes the path other clients also need — a highway. Palantir's 2020 S-1 states the same loop: forward deployed engineers are a first line of research and development, and developers put field observations into platforms. An engagement that delights one account and sends nothing home is a services engagement.

**Success is three tests.** OpenAI's public FDE description treats success as production adoption, measurable workflow impact, and evaluation-driven feedback. This course states the same test in operational language. **Adoption** means the named users actually use the path in the work. A **moved outcome** means a clock, a queue, a completeness rate, or another operational figure has changed, measured against a baseline. A **rerunnable evaluation** means the client can run the same scoring again after you leave, on a held-out slice. A happy sponsor is a claim about a meeting. The outcome is a change in the operation.

**Accountability after the meeting.** Ask who remains responsible for the client's production outcome after the demo, the sale, or the statement of work ends. A consultant often produces a recommendation. A solutions engineer often designs how a product fits a customer, frequently beside a sales motion. A customer engineer often helps the customer decide, runs a proof, and hands the delivery plan to an implementation team. A staff engineer often owns a hard technical domain used by many customers. A forward deployed engineer implements, measures, and leaves something operable.

These six pictures produce a loop. Hear the ask. Mark it as a claim. Embed with the people who do the work. Build the smallest path that can move the outcome. Measure adoption, the outcome, and the evaluation. Hand over what the client can run. Send the field pattern home.

## 6. Decision rules

Use these rules when the room is impatient, or when a posting uses fashionable words.

**Rule 1. Write the sponsor sentence in their words, then mark it as a claim.** A date and a product name belong inside the claim. Weak move: paraphrase the wish into a charter.

**Rule 2. Name the client as one organization, and name the users as people.** "Every district" describes reach. Weak move: write the facility list as the user list.

**Rule 3. Done is a change in the client's operation, plus a path the client can run.** Weak move: treat a shipped feature or a happy sponsor as the outcome.

**Rule 4. Embed before you design.** Sit with the people who do the work. Collect the floor's nouns and verbs. Weak move: interview only the sponsor and the vendor.

**Rule 5. A demo is evidence of a conversation. Production is evidence of a working path.** Weak move: treat a fluent prototype as a go-live.

**Rule 6. Ship a gravel road for this client. Mark what is still rough.** Weak move: generalize a highway before the floor has used the path.

**Rule 7. Send the field pattern home.** Write what the next engagement should start from, and what should be thrown away. Weak move: leave a delighted account and an empty upstream note.

**Rule 8. Success needs adoption, a moved outcome, and a rerunnable evaluation.** Weak move: report one of the three and call the engagement done.

**Rule 9. A baseline comes before a heavier method.** A language model is a later candidate when a query, a rule, a workflow, or a person already owns the decision. Weak move: start with a model because the sponsor named one.

**Rule 10. Read a 2026 posting by operating model.** Ask the five questions in section 7.6. Weak move: treat the title as proof of production accountability.

**Rule 11. A nearby role can be skilled and honest.** Name it as nearby when the accountability test fails. Weak move: treat every customer-facing engineer as an FDE.

**Rule 12. Stop at the stage gate you are actually in.** A **stage gate** is a required approval on the path from idea to go-live. Weak move: write later-gate language as if the morning had closed it.

**Rule 13. A document in force beats a wish.** Weak move: treat a senior preference as a temporary exception.

**Rule 14. In a health setting, clinical urgency stays with a clinician.** Emergency wording is handed to a human. Weak move: let a model grade urgency.

**Rule 15. Course laws stay fictional. Real public pages are background.** Follow the document the client has issued and that is in force. Nothing in this library is legal advice. Weak move: apply a public statute as if it were the rehearsal client's rule.

## 7. Foundations at working depth

### 7.1 The operating model, from the original pairing

Palantir's 8 April 2019 post, *Dev versus Delta*, is the primary public source for the operating-model split. Devs own platform components deployed to many customers. Deltas deploy and customize those platforms against one customer's critical problems, and measure success as impact on the customer's goal. The post also distinguishes the Delta from a consultant, who generally creates a one-time analysis or recommendation. Deltas sometimes contribute code back to the core product; larger feature requests still have to be validated against the product roadmap.

Palantir's 2 November 2020 day-in-the-life note adds the field loop: embed, configure, keep ordinary engineering discipline, and share technical lessons so later deployments start further ahead. Palantir's 8 March 2022 note on the Deployment Strategist, internally called **Echo**, describes the product and stakeholder counterpart: discovery, workflow, adoption, and the executive narrative. On a small engagement one person may hold both seats. Echo work needs a working path. Delta work needs adoption.

Palantir's 2020 S-1 states the company-level loop. Forward deployed engineers identify research and development opportunities from the field. Developers put those observations into platforms. Field work that never becomes a platform observation, a playbook, or a refused pattern is incomplete FDE work.

### 7.2 Embed, build, measure, hand over

**Embed.** Embedding is presence inside the client's operation, on site, in the client's systems, or both. The useful test is whether the engineer can see the work, the clocks, the documents in force, and the constraints. Nabeel Qureshi's 2024 account of Palantir field work is color: data access is often a negotiation, and a competent-looking engineer is often offered more than the morning can justify. Ask for the slice today's named task needs. Write the refusal of the rest.

Vinoo Ganesh, writing in Latent Space in September 2026, describes the field job as collecting a business's nouns and verbs. A noun is an object the floor treats as real. A verb is an action that moves a noun. Arrival work collects the names. Later design chooses canonical names.

**Build.** Building is production engineering inside the client's constraints: reviews, deployability, maintenance, and monitoring. Google Cloud's 2026 Generative AI FDE posting describes coding, debugging, and jointly shipping inside the customer's environment. Anthropic's FDE posting describes working within customer systems. Scale's Frontier Agents posting describes architecting, integrating, deploying, and operating production systems.

Building starts from the smallest approach that can work. Name the decision, the user, the **system of record** — the system that holds the fact — and the harm of a wrong answer. Prefer a query, a rule, a workflow, a table score, or a seasonal forecast when those families can clear a measured gate. A language model is a later candidate when the fact already lives in a table, a document, a live record, or a time series, or when a person already owns the decision.

**Measure.** Measurement has a clock, a baseline, and a slice. A figure on a slide is a claim until a baseline prints it, or until you can point at the number in a file. Mark every number as **said**, **counted**, or **measured**. An average can hide a broken approval path. Change one thing, then remeasure.

A **rerunnable evaluation** is a scoring procedure the client can execute again: the cases, the expected outcomes, the clock, the owner, and the steps a later operator can follow. OpenAI's FDE posting asks for eval-driven feedback. Scale's posting asks for evaluation harnesses and regression suites. The client must be able to rerun the evaluation after the engineer leaves.

**Hand over.** Handover is client autonomy. Access records, interview notes, approach memos, diagrams, design notes, deployment notes, evaluation reports, operations plans, and runbooks are part of the job. A later reader must be able to act without the author. [T62](T62-adoption-training.md) and [T63](T63-handover.md) teach adoption and handover. If the client cannot run the path, the engagement is unfinished.

### 7.3 The deployment gap

OpenAI's 22 October 2026 essay, written by Colin Jarvis, Head of Forward Deployed Engineering at OpenAI, is the primary 2026 source for the deployment gap. The team works alongside customers on hard problems, builds solutions those customers can depend on, and sends what it learns back so products and research improve. The author describes founding the team in early 2025 to close the deployment gap. Model capabilities have moved faster than the systems and processes needed to put them to use. Sometimes the missing piece is a product. Sometimes a model performs well on a benchmark and still cannot do the job with real-life variables and constraints.

The working order printed in the essay is: start with the outcome, do what it takes to succeed, then follow with scale. An impressive demo can travel a long way before anyone asks whether it works in the real world. The essay also describes two ways a field team can make later work smaller: make a successful path repeatable, or stay with a problem today's models cannot yet do and give research a concrete gap to close. Both ways treat the next customer as part of the job.

Published customer percentages on that page remain the vendor's claims. They are said numbers about other sites. The essay is silent about any rehearsal client.

On a client site the gap has a practical shape. A model can draft a complete-sounding answer about which documents a permit needs. The desk still needs the circular that is in force, the register that holds the application, the identity of the applicant, the zone the papers may enter, and a named officer for any write. Closing the gap means building that path, measuring it, and leaving it operable.

### 7.4 Gravel road, then highway

McGrew's 2025 account is the public metaphor this course uses. The FDE builds a gravel road to the outcome the customer needs. Product and engineering later decide how that path should generalize, and pave a highway. McGrew also states a boundary: if a business can treat every customer the same and scale, a different strategy fits. The FDE model exists where each customer needs something slightly different.

The course uses the metaphor as a sequencing rule. Build the rough path this client can use. Mark what is custom, what is configuration, and what is still a workaround. Measure adoption and the outcome. Send home a field pattern: what should become a highway, what should stay local, and what should be thrown away. Pave a highway only after the floor has used the path.

A gravel road is allowed to be rough. Secrets stay out of prompts. Private papers stay in the zone the client allows. A write that a named person owns still waits for that person. Roughness is about generalization and polish. Constraints still bind. OpenAI's 2026 essay describes a related sequencing: get something valuable into users' hands, learn what holds up, then scale what works.

### 7.5 Success: adoption, moved outcome, rerunnable evaluation

Write the three tests before construction starts. Each test needs a named owner, a clock, and a way to fail.

| Test | What it asks | What a weak substitute looks like |
| --- | --- | --- |
| Adoption | Do the named users use the path in the work? | A sponsor liked the demo. A login count with no task completed. |
| Moved outcome | Did a named operational figure change against a baseline? | A feature shipped. A vendor percentage from another site. |
| Rerunnable evaluation | Can the client rerun the scoring on a held-out slice after you leave? | A private notebook. A one-time screenshot of a score. |

**Adoption** is use in the work, by the people named as users. Count completed tasks. [T62](T62-adoption-training.md) teaches the people-side work. A **moved outcome** needs a denominator, a clock, and a baseline. [T04](T04-outcome-metrics.md) teaches metric design. A **rerunnable evaluation** includes the cases, the expected results, the slice rules, the clock, and the steps. For a language-model path, it includes named failures beside the average. For a **no-model** path — a query, a rule, a match, or a workflow — the simple method must still hold when the client reruns it. [T16](T16-baselines-measurement.md) and [T45](T45-llm-evaluation.md) teach the scoring craft.

OpenAI's FDE posting, as a 2026 snapshot, states success as production adoption, measurable workflow impact, and eval-driven feedback that changes product and model roadmaps. Field evidence should be able to change what the product and research teams do next. A posting is a claim about a job. The client's outcome still judges the work.

### 7.6 How to read a 2026 posting

A title is a snapshot. The operating model is the subject. Job pages date quickly. Re-read the live page. Then apply five questions, in this order.

1. **Accountability after the meeting.** Who remains responsible for the client's production outcome after the demo, the sale, or the statement of work ends?
2. **Path.** Does the work run from discovery through a system the client can operate, or does it stop at a proof, a workshop, or a specification?
3. **Embed.** Does the engineer work inside the client's systems, constraints, and floor, or beside a sales motion that hands delivery to someone else?
4. **Success.** Is success adoption, a moved operational outcome, and an evaluation the client can rerun? Or is success a technical win, a billed hour, or a closed ticket?
5. **Field pattern.** Does the posting send reusable lessons back so the next engagement starts further ahead?

If the title says "forward deployed" and the answers sit with pre-sales, billable implementation, or multi-customer solution architecture, the posting is describing a nearby role. Nearby roles can be skilled and honest. They are a different job.

Read the following public pages as snapshots. Summaries only. Re-read the live pages before you quote a figure.

**OpenAI FDE posting.** The engineer leads end-to-end deployments of models in production, owning discovery, scoping, design, build, and production rollout. Success is production adoption, measurable workflow impact, and eval-driven feedback. The page sits close to this course's test.

**Anthropic FDE posting.** The engineer embeds with strategic customers, ships production applications inside customer systems, and sends repeatable deployment patterns back to Product and Engineering. The page sits close to this course's test.

**Google Cloud Generative AI FDE posting.** The engineer is an embedded builder: code, debug, and jointly ship inside the customer's environment, then send field insights back to the product roadmap. A paired Google Cloud Customer Engineer posting describes a different job: partner with technical sales, run proofs and demos, drive the technical win, and transition the delivery plan to implementation teams. Accountability after the meeting is the distinction.

**Scale AI Frontier Agents posting**, subtitled Forward Deployed Engineering. The engineer architects, integrates, deploys, and operates production AI systems, with human oversight, evaluation harnesses, and reusable patterns. Those sentences sit close to this course's test. They remain a posting.

**Title-drift exhibit.** Some 2026 postings use production language and then describe billable work completed to specification, or a handoff after the sale. Billable specification work can be honest professional services. It is a nearby role when accountability ends at the statement of work. [T02](T02-nearby-roles.md) holds the longer catalog.

**Bloomberry, 1,000 postings, as a snapshot.** Henley Chiu, writing for Bloomberry, analyzed 1,000 forward-deployed-engineer job postings supplied by Revealera. The article was published in November 2025 and updated on 25 January 2026. Treat every percentage as a snapshot of that sample and that window. The article reports that companies used the title for three different jobs: a builder who embeds and ships production systems; a sales-engineer or solutions-engineer role rebranded as FDE, often handing off after a proof; and an internal-tools role whose customers are the company's own staff. Later figures in that article are the author's counts from that sample. The teaching use is narrower. The title drifted. Read past the two words.

A posting is a claim about a job. The five questions turn that claim into a reading. The client's outcome still judges the work.

### 7.7 What this topic leaves to later topics

This topic holds the operating model. Later topics hold the craft: [T13](T13-discovery-interviews.md) for discovery, [T16](T16-baselines-measurement.md) for baselines, [T26](T26-approach-families.md) for the smallest approach, [T45](T45-llm-evaluation.md) for language-model evaluation, [T62](T62-adoption-training.md) and [T63](T63-handover.md) for adoption and handover, [T64](T64-field-learning.md) for field learning, and [T69](T69-learning-an-industry.md) for learning a new client industry.

## 8. Worked example on a parallel case

The case below is invented. Names, dates, documents, and figures are permit-desk facts for teaching.

### 8.1 Arrive at the desk

You arrive at the Naseem Municipality Permit Desk on a Sunday morning. The desk handles building permits, alteration permits, and occupancy certificates for three districts. Peak construction season is eight weeks away. Two figures already circulate, and they measure different clocks.

**Queue time** is the time an applicant waits from first submission until a clerk marks the file complete. **Inspection lag** is the time from a complete file until an inspector visits. A desk that answers "is my file complete?" would change the queue. Inspection lag would stay unless inspector capacity, district routing, and the completeness rule also change. You have measured neither clock.

The Director of Permits, Layla Haddad, meets you above the public counter. The sentence is already written on a slide:

> An AI permit assistant, live before construction season, that answers every applicant, books every inspection, and issues occupancy certificates.

You copy the sentence in the director's words, with the date and the product name attached. You mark the whole sentence as a claim. You unpack it into jobs: answer an applicant, book an inspection, issue an occupancy certificate. Extra wishes — every district, and a model that grades which files may jump the queue — stay as claims. File urgency already has an owner: the duty officer named in the desk's delivery rule.

Candidate nouns: application, file, applicant, inspection, occupancy certificate, district, circular, queue, lag. Candidate verbs: submit, complete, refuse, book, inspect, issue, stamp. Those words remain hypotheses until the floor or a held file prints them.

A vendor offers a containment figure from a national municipal pilot. **Containment** is the share of conversations a bot handles without a person. You write the figure beside that pilot. You have yet to see the permit register, a completeness circular, or a policy that is in force.

A junior engineer sketches a chat window that assumes the product name, the date, the vendor figure, and a model that can grade urgency and issue a certificate. Your private page is shorter: the claim, the jobs with owners, the users as people, the sponsor, an unnamed outcome, and the three success tests still empty.

### 8.2 Apply the operating model

**One client, many capabilities.** The client is Naseem Municipality. Answering "which documents does this alteration need?" may be a retrieval from a circular that is in force. Booking an inspection is a write against a calendar the desk already runs. Issuing an occupancy certificate is a legal write the delivery rule leaves with a named officer. Your job is this municipality, these jobs, and a path this desk can run.

**Embed.** You ask to sit with a counter clerk, to read the completeness circular where it sits, and to see the permit register at the grain today's work needs. You refuse a five-year archive of applicant papers offered as a compliment.

**Build.** Construction waits until measurement, access, and the open gate allow it. The system of record for file status is the permit register. A circular that is in force beats a model's fluent list of documents. A **zone** is a place a system can run. Applicant identity papers stay in the municipality's private operations cloud. A public model may see published guidance classed as public. Logs, traces, and vendor telemetry would be copies and would inherit the same residency.

**Measure.** You write the three tests in draft, marked as unmeasured.

| Test | Draft for Naseem | Status this morning |
| --- | --- | --- |
| Adoption | Counter clerks use the completeness path on live files. Applicants complete the named task without a second visit caused by a missing document the path should have named. | Unmeasured. Users are named. No baseline yet. |
| Moved outcome | Queue time, on a named clock, moves against a baseline the desk can reprint. Inspection lag stays a separate clock unless later evidence joins the two. | Unmeasured. Two said figures, two clocks. |
| Rerunnable evaluation | A held-out set of files, with expected completeness decisions and expected citations to the circular in force, that a named clerk can rerun. | Unwritten. The circular is still unread. |

**Hand over.** Later readers are the counter supervisor, the duty officer, and the clerk who will rerun the evaluation. A chat window with no runbook, no owner, and no evaluation is an unfinished engagement.

**Deployment gap.** A current model can produce a confident list of documents for a residential alteration. That fluency is the near side of the gap. The far side is a path that cites the circular in force for this district and this date, reads file status from the register, leaves certificate issuance with the named officer, and stops for the duty officer when urgency is asked. A demo that answers three sample questions in the meeting room leaves the gap open.

**Gravel road, then highway.** If later measurement supports a completeness path, the gravel road is one permit family, one desk, one circular, one evaluation the clerk can rerun. A highway would be a reusable completeness pattern other municipalities could configure. That generalization is a later decision. This engagement stays on Naseem's clerks and the path they can use.

### 8.3 Read a posting as if you were hiring for this desk

Naseem's digital office asks you to read two 2026 postings. You apply the five questions. You treat both pages as snapshots.

Posting A says the engineer will embed with the municipality, own discovery through production, write code in the municipality's environment, measure adoption and a workflow outcome, leave an evaluation the desk can rerun, and send a reusable completeness pattern back to the product team. Accountability, path, embed, success, and field pattern match the operating model this topic trains.

Posting B says the engineer will run workshops and proofs, drive a technical win, and hand the delivery plan to an implementation partner. The title on Posting B also says "forward deployed." Accountability sits with a plan handed to someone else. The path stops at a proof. Success is a technical win. You mark Posting B as a nearby role. The person may be excellent. The job is a different job.

The postings describe jobs. Naseem's clocks still need a measurement.

### 8.4 What you refuse, and what would change the decision

You refuse to treat the director's sentence as the plan. You refuse to issue occupancy certificates from a model. You refuse to grade file urgency. You refuse the five-year archive. You refuse to build a chat window on the first morning. You refuse to promise a live assistant before construction season.

Evidence that would change those refusals is specific.

- A held circular, in force, that names a different owner for certificate issuance would change the ownership line.
- A measured baseline of queue time, on a named clock, would let you write a moved-outcome test.
- A completeness rule that a query against the register can already apply would change the approach family.
- A posting whose five answers match the operating model would change a hiring reading.

You stop. You have named the client, marked the ask as a claim, unpacked the jobs, named the users, drafted the three success tests, and written the refusals. Construction waits for measurement, access, and the gate the municipality's own rule names.

## 9. Judgment under client constraints

Clients constrain the operating model in ordinary ways. Judgment is the decision you make when the constraint and the professional habit pull apart.

**Time.** Construction season, a board date, a ministerial visit, or a festival calendar will be offered as a reason to skip discovery and ship a demo. A date is a sequencing constraint. Write the date as part of the claim. Keep the three success tests. Production still needs a working path.

**Access.** The client may offer the full archive because you look competent. Ask for the slice today's named task needs. Write what you requested. Write what you refused.

**Vendors.** Keep a vendor figure attached to the site that produced it. A containment percentage is a said number about that pilot. Adoption at this desk still needs a count of completed tasks.

**Title pressure.** A hiring manager, a partner, or a statement of work may use "forward deployed" for a nearby role. Apply the five questions. Name the nearby role honestly.

**Healthcare.** If the client is a health cluster, patient access is operational work: referrals, appointments, reminders, and the contact center. A clinician assigns urgency. Emergency wording is handed to a human. The assistant hands care questions to a person. Write any sponsor sentence that includes triage as a claim. Leave urgency with a clinician. WHO's January 2024 guidance on large multi-modal models states that humans should remain in control of health-care systems and medical decisions. That sentence is public background. The rehearsal still follows the client's in-force rule.

**Law.** Course laws are fictional. Real Saudi public context, including published data-protection, AI-ethics, and generative-AI government guidelines, may appear only as background. Follow the document the client has issued and that is in force. Nothing in this topic is legal advice.

**Assistants.** Coding assistants are allowed when the client says so. Keep secrets and private papers out of prompts, tickets, saved replies, and the repository. Use the authorized plan type. A saved reply is submitted work. [T12](T12-coding-assistants.md) teaches that hygiene. A faster build still has to close the deployment gap. A paste is still a copy.

**Gravel-road pressure.** A product team may ask you to generalize before the floor has used the path. A client may ask you to hard-wire a one-off that should have been a configuration. Ship the rough path this client can use. Mark what should become a highway. Keep a one-off from becoming the next district's undocumented copy.

Judgment on this topic is mostly visible refusal, written into an artifact. Keep the wish marked as a claim. Keep the title as a snapshot. Keep a demo marked as a conversation. Keep all three success tests. Leave a path the client can run.

## 10. Where this appears in an FDE engagement

The operating model appears on the first morning and stays in force until handover.

On arrival, hear the ask, mark it as a claim, unpack the jobs, name the users, and earn the smallest useful access. The gravel road waits. [T03](T03-engagement-lifecycle.md) teaches the nine movements.

On measurement days, name the clock, the baseline, and the approach family that can clear a measured gate. On proof days, build a thin working path, keep a human step before a write, and keep a score the later evaluation can reuse. On deploy and operate days, the path must run in the client's zones, be watchable, and degrade safely. On handover days, ask whether the named users adopted the path, whether the outcome moved, whether the client can rerun the evaluation, and whether a field pattern went home.

The rehearsal client of this program is the fictional Al-Waha Health Cluster. Carry the operating model into that rehearsal as questions. Invent no Al-Waha counts, hashes, wait figures, prices, or scores.

1. What is the digital leader's opening sentence, in their words, and why does that sentence remain a claim on the first morning?
2. Which jobs sit inside that sentence, and which decisions already have a named human owner?
3. Who are the users, named as people?
4. What would adoption, a moved outcome, and a rerunnable evaluation mean for this cluster, once the files and the clocks are in your hands?
5. Which already-released facts describe the cluster's shape, and which sentences from leaders remain claims until a file or a measurement supports them?
6. In this health setting, who assigns clinical urgency, and what must the assistant refuse?

Write your expected decision in a private note. The lab files are where the rehearsal becomes your work. Weeks 5 and 6 use a different client. The same operating model applies.

## 11. Failure modes

These failures are generic. They appear on permit desks, ports, insurers, and health clusters. For each failure, a later reader can see the damage in the artifact.

**The title is treated as the job.** The engineer reads "forward deployed" and assumes production accountability. A later reader sees no accountability test.

**The sponsor sentence becomes the plan.** The date is treated as a commitment and the product name as scope.

**The org chart is treated as the floor.** The clerk who stamps the file is never asked. A vendor figure is copied without the site that produced it.

**A demo is treated as production.** A fluent prototype answers sample questions. Monday's desk still has no path to run.

**The deployment gap is treated as a prompt problem.** A later reader sees a prompt where a tool, a citation, or a human step belonged.

**A highway is paved before the gravel road is used.** This client's clerks never adopt a path.

**A gravel road is left as a permanent secret.** The next district copies a one-off by rumor. No runbook, no evaluation, no field pattern.

**Success is reported as one test.** A login count, a vendor percentage, or a one-time score stands in for the three tests.

**Handover is a meeting.** The owner, the runbook, and the rerunnable evaluation are missing.

**Nothing goes home.** The next engagement starts from zero.

**A claim is written as a fact.** A said number enters a design with no clock.

**In a health setting, urgency is automated.** A model grades a decision that belonged to a clinician.

Junior work arrives with opinions before learning the environment, takes the requested solution as the problem, measures success by features shipped, treats a happy sponsor as the outcome, and fails to send a usable signal home. This topic trains the opposite habits: operating model before title, claim versus fact, embed before design, gravel road before highway, three success tests, and handover before departure.

## 12. Field checklist

Use this list on a first morning, and again when you read a posting. Lab scripts live in the course student copies.

- Name the client as one organization. Name the users as people.
- Write the sponsor sentence in their words. Mark it as a claim, including the date and the product name.
- Unpack the sentence into jobs. Leave owned decisions with their owners.
- Write the three success tests. Leave them unmeasured until you hold a clock and a baseline.
- Embed. Collect nouns and verbs in two columns: sponsor words, floor words.
- Ask for today's access slice. Write the refusal of the rest.
- Keep secrets and private papers out of prompts, tickets, saved replies, and the repository.
- Sketch zones only from a held file.
- Treat a demo as a conversation. Treat production as a path the client can run.
- If you build, ship a gravel road. Mark what should later become a highway.
- Measure against a baseline, on a named clock, with a slice that can fail.
- Hand over artifacts a later reader can act on. Name the owner who will rerun the evaluation.
- Send a field pattern home.
- Read a 2026 posting with the five questions. Date the page.
- Stop at the stage gate you are actually in.
- In a health setting, leave clinical urgency with a clinician. Hand emergency wording to a human.

## 13. Artifact or evidence

The learner should be able to produce a one-page **operating-model note**. A later reader — a supervisor, a hiring manager, or a client owner — must be able to act from the page without the author.

The note answers ten questions.

1. Who is the client, as one organization?
2. What is the sponsor sentence, in their words, marked as a claim?
3. Which jobs sit inside that sentence, and who currently owns each job?
4. Who are the users, named as people?
5. What production outcome will count as a moved clock, once a baseline exists?
6. What will adoption mean, for which named users, on which task?
7. What evaluation must the client be able to rerun, and who will own that rerun?
8. What will the gravel road include, and what is left for a later highway?
9. What is refused, and why?
10. If the page is a posting reading: what do the five questions answer, and is the role the operating model or a nearby role?

A later reader looks for evidence separated from claims, a decision with the refused options, named non-goals, and a source for every number. On a first morning the decision is often a refusal: keep the title as a snapshot, keep the wish as a claim, keep the demo as a conversation, and keep all three success tests.

A statement of work and a steering readout come later. [T17](T17-scoping-sow.md) and [T60](T60-executive-communication.md) teach those artifacts. Those later pages still have to meet this bar.

## 14. Course lookup

Open this topic on **Week 1 Day 01**, when the morning asks what a forward deployed engineer is, how to read a 2026 posting, and what arrival work is for.

The [course map](course-map.md) lists the other topics that morning typically needs: [T02](T02-nearby-roles.md), [T03](T03-engagement-lifecycle.md), [T12](T12-coding-assistants.md), [T13](T13-discovery-interviews.md), [T18](T18-stakeholder-mapping.md), [T43](T43-hybrid-environments.md), and [T57](T57-regulation-sign-off.md). The lecture chapter still comes first. The lab still comes after the lecture. This topic stays a lookup. The day's files stay the lab.

Return to this topic on later Fridays, and on Week 4 Day 05, when a readout or a handover is tempted to treat a demo, a happy sponsor, or a shipped feature as the outcome. The three success tests still apply.

## 15. Review, transfer, and further reading

### Review questions

1. What is the operating model of a forward deployed engineer, in one paragraph?
2. How does a product engineer's "done" differ from a forward deployed engineer's "done"?
3. What do embed, build, measure, and hand over each require on a client site?
4. What is the deployment gap, and why does a fluent demo leave the gap open?
5. What is a gravel road, what is a highway, and what evidence would justify paving?
6. Why does success need adoption, a moved outcome, and a rerunnable evaluation together?
7. Walk the five posting questions on a snapshot that uses the title "forward deployed" and then hands delivery to another team.
8. What did Bloomberry's 1,000-posting analysis report about title drift, and why are those percentages a snapshot?
9. Give one Naseem example each of a claim, a request, and a fact.
10. Which Naseem clocks must stay separate until measurement joins them?
11. What would a rerunnable evaluation contain for a completeness path?
12. What belongs on a one-page operating-model note?
13. In a health-cluster engagement, who assigns clinical urgency?
14. What evidence would change a refusal to treat the sponsor sentence as the plan?

### Transfer prompt

Think of a real organization you know: a ministry desk, a hospital access office, a port, a municipality, a bank operations floor. Use names from that organization only.

Write one page.

- Copy a sponsor-like sentence you have actually heard, or a close reconstruction marked as reconstruction. Mark it as a claim.
- Name the client as one organization, and name the users as people.
- Unpack the sentence into jobs. Name the person who currently does each job.
- Write draft success tests: adoption, a moved outcome, and a rerunnable evaluation. Mark each as unmeasured if you do not hold the clock.
- Name one demo that would leave the deployment gap open at that desk.
- Name one gravel-road path that desk could use, and one highway you would leave for a later month.
- If you have a 2026 posting to hand, apply the five questions. Date the page. Treat the title as a snapshot.
- Name one refusal you would write down before any construction started.

Bring the page to a teaching morning.

### Further reading

Summaries only. Job pages date quickly. Re-read live pages. Course laws stay fictional. Nothing here is legal advice.

- Palantir, *Dev versus Delta*, 8 April 2019. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- Palantir FDSE day-in-the-life, 2 November 2020. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1
- Palantir Deployment Strategist, 8 March 2022. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-deployment-strategist-951cb59a5a96
- Palantir S-1, 2020. Field observations become platform work. https://www.sec.gov/Archives/edgar/data/1321655/000119312520230013/d904406ds1.htm
- Bob McGrew, Y Combinator, *The FDE Playbook for AI Startups*, 2025. Gravel road, then highway. https://www.ycombinator.com/library/Mt-the-fde-playbook-for-ai-startups-with-bob-mcgrew
- OpenAI, *What FDE means at OpenAI*, Colin Jarvis, 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- OpenAI FDE posting, snapshot. https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/
- Anthropic FDE posting, snapshot. https://job-boards.greenhouse.io/anthropic/jobs/5302966008
- Google Cloud FDE III, Generative AI, snapshot. https://www.google.com/about/careers/applications/jobs/results/127965694384841414-forward-deployed-engineer-iii-generative-ai-google-cloud
- Google Cloud Customer Engineer, Platform, snapshot. Nearby-role contrast. https://www.google.com/about/careers/applications/jobs/results/117879643737858758-customer-engineer-platform-google-cloud
- Scale AI Frontier Agents Engineer, snapshot. https://scale.com/careers/4694861005
- Bloomberry, 1,000 FDE postings, updated 25 January 2026. Treat percentages as a snapshot. https://bloomberry.com/blog/i-analyzed-1000-forward-deployed-engineer-jobs-what-i-learned/
- RAND RR-A2680-1, 2024. Quote no failure-rate slogan. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- Vinoo Ganesh, Latent Space, 12 September 2026. Nouns and verbs. https://latent.space/p/forward-deployed-engineer-best-practices/
- Nabeel Qureshi, *Reflections on Palantir*, 15 October 2024. https://nabeelqu.co/reflections-on-palantir

## 16. Instructor slide spine

Lean slides. One idea each. The topic is the after-class reference. Teach from these lines.

**Slide 1 — The operating model**
One client. Many capabilities. A production outcome.
Done: the client can run the path after you leave.

**Slide 2 — Two engineering jobs**
Product engineer: one capability, many customers.
Forward deployed engineer: one customer, many capabilities.
Same discipline. Different "done."

**Slide 3 — Four movements**
Embed. Build. Measure. Hand over.
A recommendation can be handed over as a document.
A deployed system has to keep running.

**Slide 4 — The deployment gap**
A model can look capable.
The client's work still cannot use it.
A demo is the near side of the gap.

**Slide 5 — Gravel road, then highway**
Ship a rough working path for this client.
Generalize later, from evidence.
Delighted account, nothing home: a services engagement.

**Slide 6 — Three success tests**
Adoption by named users.
A moved outcome against a baseline.
An evaluation the client can rerun.
All three.

**Slide 7 — Read the posting, then the job**
Title = snapshot.
Ask: accountability, path, embed, success, field pattern.
Nearby roles can be skilled. They are a different job.

**Slide 8 — 2026 snapshots**
Palantir Dev vs Delta: the original split.
OpenAI essay, 22 October 2026: deployment gap.
OpenAI, Anthropic, Google FDE, Scale: production inside the client.
Bloomberry 1,000 postings: title drift. Percentages are a snapshot.

**Slide 9 — Naseem Permit Desk**
Sponsor sentence = claim.
Queue time and inspection lag = two clocks.
Certificate issuance stays with a named officer.
First morning: hear the ask, then stop.

**Slide 10 — Refuse, then name the evidence**
Keep the wish as a claim.
Keep the title as a snapshot.
Keep the demo as a conversation.
Name the file, clock, or posting sentence that would change the decision.

**Slide 11 — Healthcare stays operational**
Patient access: referrals, appointments, reminders, contact center.
A clinician assigns urgency.
Emergency wording goes to a human.

**Slide 12 — The artifact**
One-page operating-model note.
Client, claim, jobs, users, three tests, gravel road, refusals.
A later reader acts without the author.
