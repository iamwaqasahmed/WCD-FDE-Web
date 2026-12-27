# Week 1 Day 01 — Arrive, hear the ask, and earn access

This chapter is the first morning of a four-week rehearsal. A **forward deployed engineer** sits with one client, works on that client's problem inside the client's constraints, and leaves a system the client can run. The rehearsal client is the fictional Al-Waha Health Cluster. The worked example uses a port authority. The skill is the same. The port facts are invented.

Read this chapter before you open that day's student copy. The [preface](../00-preface.md), [competency model](../00-competency-model.md), [engagement lifecycle](../00-engagement-lifecycle.md), [frameworks](../frameworks.md), [artifact catalog](../artifacts.md), and [glossary](../glossary.md) are the front matter this chapter reuses. After the morning, or after the lab, the [expert companion](<Day 01-expert.md>) holds the 2026 posting catalog, the vendor data-handling matrix, and the remaining arrival mechanisms.

On this morning you hold every part of the job: lead, data, application, product, and architecture. Palantir's original pairing named the product and stakeholder work **Echo** and the technical outcome work **Delta**. Arrival day asks you to occupy both seats.

## 1. Field vignette on a parallel case

You arrive at the Qasr Port Authority on a Sunday morning. The authority runs three cargo terminals, a passenger quay, and a truck gate. Peak season is six weeks away. Two figures already circulate, and they measure different clocks.

**Container dwell** is the time a box sits after discharge until it leaves the terminal. The board repeats dwell. **Truck-queue time** is the time a driver waits from the coastal-road gate until the truck is admitted. Drivers repeat the queue. Both speakers can be sincere and still describe different clocks. A desk that books slots would change the queue. Dwell would stay unless berth planning, yard capacity, and cargo release also change. You have measured neither clock.

The Director of Operations, Hana Al-Rashid, meets you in a glass room above the gate. The sentence is already written on a slide, dated that morning, and named as a product:

> An AI desk, live before peak season, that books truck slots, answers vessel questions, and tells every driver when to arrive.

You copy the sentence onto a private page, in the director's words, with the date and the product name attached. You mark the whole sentence as a **claim**: their sentence, or a figure they published, which you have yet to measure. A date inside a sponsor sentence is part of the claim. A product name inside a sponsor sentence is part of the claim.

A **job-to-be-done** is the progress a person is trying to make in a situation. A product name is usually a proposed hire for several jobs. You unpack the sentence before you treat it as scope. Book a truck slot. Answer a vessel question. Tell a driver when to arrive. The director also wants the desk in every terminal, and wants it to decide which cargo is urgent enough to jump the queue. Those extra wishes stay on the page as claims. "Every terminal" is reach. Cargo urgency already has an owner on the floor.

You start a **nouns and verbs** list. A noun is an object the floor treats as real. A verb is an action that moves a noun. From this room you can write candidate nouns: slot, truck, driver, vessel, berth, cargo, gate, dwell, queue. You can write candidate verbs: book, arrive, admit, stamp, assign priority, refuse. Those words are hypotheses until a person who lives with the gate uses them, or until a held file prints them. Keep the sponsor's product vocabulary and the floor's vocabulary as two lists.

A vendor account manager from Harborline Systems offers a containment figure from a national logistics pilot. **Containment**, in contact-center language, is the share of conversations a bot handles without a person. You write the figure beside the pilot that produced it. The pilot is a national site. Qasr is this port. A published figure remains a claim about the site that produced it until you can point at the producing file, and even then it remains their figure.

You have yet to see a berth plan, a gate log, or a policy that is **in force**: a document whose status, dates, and site make it the rule today. You have yet to speak to the planner who assigns berths, the clerk who stamps dangerous-goods papers, or the officer who owns cargo priority.

A junior engineer sketches a chat window. The sketch assumes the product name, the date, the vendor figure, users called "every terminal," and a model that can grade cargo urgency.

Your first private page is shorter. Under Problem you write the director's sentence and mark it as a claim. Under Jobs you unpack the three verbs and leave cargo urgency with its owner. Under Users you name people: truck drivers, gate clerks, berth planners, shipping agents, and the duty officer who owns cargo priority. Under Sponsor you write Hana Al-Rashid. Under Gate you write that the first approval can ask only for the problem, the users, and the sponsor. Under Access you write that access is still unearned. A **fact** is a sentence you can point at in a file, a log, or a measurement you already hold. A **request** is what you will do next.

The director asks when the desk will be live. You answer with the work of the morning. Hear the ask. Unpack the product sentence into jobs. Separate a claim from a fact. Request the smallest useful slice of access. Keep secrets and operational papers out of a coding-assistant prompt. Interview the people who live with the gate. Stop at the open gate. Construction waits.

## 2. Why this day exists in an FDE engagement

Week 1 of this program is foundations. The syllabus asks you to understand the role of a forward deployed engineer and the enterprise AI delivery lifecycle, and to set up an AI-assisted development environment. Those bullets are easy to hear as tool setup. In the field they are arrival work.

A product engineer builds one capability for many customers. A forward deployed engineer builds many capabilities for one customer. Palantir's original description still holds: embed, build against the client's systems, keep ordinary engineering discipline, and send field patterns back. This book treats the operating model as the subject: one client, a production outcome, and a system the client can run after you leave.

Arrival makes later movements honest. If the sponsor sentence becomes the plan, every later design inherits an untested solution. Measurement would be asked to confirm a product name. A date would be treated as evidence. A job list that never left the sponsor's verbs would hide the floor's nouns.

Full history on morning one is an audit and residency problem, even when the client offers it. **Residency** is where a field is allowed to be stored and processed. A five-year gate log, a dangerous-goods archive, or a production credential creates copies, retention duties, and a need-to-know the morning has yet to justify. Competence is visible. Need-to-know is a named task. Ask for today's slice and write the refusal of the rest.

Interviewing only the sponsor learns the org chart. The sponsor knows the board's figure, the vendor's figure, and the date. The clerk who stamps the paper knows which circular is actually used, which clock the gate uses, and which paper stays in the private cloud. People answer the question asked. A discovery that never reaches the floor learns the org chart's version of the work.

The competency under the heaviest load today is **discover the real problem**. You stay inside identity, data, and residency constraints by asking for little and by keeping protected material out of prompts. Secondary load sits on communication: an access request an approver can grant, and interview notes a later reader can reconstruct.

The [engagement lifecycle](../00-engagement-lifecycle.md) names this first movement as arrive and earn access. Hear the ask. Unpack the product sentence into jobs. File a least-privilege access request. Keep secrets and patient text out of coding-assistant prompts. Interview people who live with the work. Stop at the gate you are actually in. The day's packet will name the gate. The lecture teaches the habit of stopping.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. State the difference between a consultant, a solutions engineer, a staff engineer, and a forward deployed engineer, using accountability as the test.
2. Separate a claim, a request, and a fact in a kickoff, an interview, and a written note.
3. Explain a **stage gate** as a required approval on the path from idea to go-live, and stop at the gate you are actually in.
4. Write an access request that names the requester, the resource at the smallest useful grain, the purpose, the classification, the privilege, the duration, the approver, and what is left unrequested.
5. Apply **least privilege**: the smallest grant that lets today's named task proceed.
6. Keep secrets, credentials, and private operational text out of coding-assistant prompts, tickets, and the repository.
7. Name a **zone** as a place a system can run, and say why residency is part of the first-morning sketch.
8. Conduct an interview in which the other person answers the question you asked, and write notes that keep quotations apart from interpretation.
9. Treat a sponsor sentence, including a date and a product name, as a claim until evidence supports it.
10. Produce the two written pieces this day requires: an access request, and interview notes that separate claim from fact.
11. Read a job posting by operating model and accountability, including Delta and Echo, and apply the 2026 title test.
12. Mark every number as said, counted, or measured, and keep two disagreeing documents as two accounts.
13. Explain why a coding-assistant prompt, a saved reply, a ticket, and a repository path are separate copies.
14. Unpack a sponsor product sentence into jobs-to-be-done, and collect candidate nouns and verbs from the floor.
15. Complete a NIST Map day-one slice: purpose, users, setting, constraints, and whether a non-AI path exists.
16. Separate a client's assistant-use rule, a plan type, training use, retention, and subprocessors, and refuse a personal license on a client engagement.

## 4. Prerequisites, and a statement that the chapter does not cover the lab steps

Read the front matter of this book once: the [preface](../00-preface.md), [how to use this book](../00-how-to-use.md), the [competency model](../00-competency-model.md), the [engagement lifecycle](../00-engagement-lifecycle.md), [frameworks](../frameworks.md), and the [artifact catalog](../artifacts.md). You need no prior Al-Waha measurement. This is the first morning.

This chapter teaches the professional idea of arrival. The student copy teaches setup, the form, the pipeline, and the two interviews. This chapter covers none of those lab steps. Commands, paste blocks, and the sentences the day's checks look for live in the student copy. A student who has not done the lab should still be able to discover the day's constraints. A sentence that would let you skip that discovery belongs in the lab folder.

Healthcare language in the Al-Waha sections stays operational. A clinician assigns urgency. Emergency wording is handed to a human. Clinical diagnosis, urgency, and care advice stay with clinicians. Course laws are fictional. Real Saudi public institutions may appear only as background. Nothing in this chapter is legal advice.

## 5. Mental model

Hold six pictures in mind on the first morning.

**One customer, many capabilities.** Palantir's 2019 account still gives the cleanest operating-model test. A **Dev** builds one capability that many customers will use. A **Delta** deploys and customizes against one customer's operation and measures success as impact on that customer's goal. At a port that operation may include gate slots, berth questions, dangerous-goods papers, and a board chart. At a health cluster the public case names patient access: referrals, appointments, reminders, and the contact center. The sponsor may wrap those jobs in one product sentence. Unpack the jobs. Name users as people.

**The request is usually a solution.** RAND's 2024 interviews with sixty-five practitioners named misunderstanding of intent as a leading reported cause of failure. Treat that as interview evidence. The sentence that arrives is usually a proposed solution. Treat it as a hypothesis. Jobs-to-be-done is the unpacking method: name the progress each user is trying to make, then ask which proposed hire the sponsor offered.

**Accountability is the distinction among nearby roles.** Ask who remains accountable for the client's operation after the meeting ends. A consultant often produces a recommendation and can leave when it is handed over. A solutions engineer often designs how a product fits a customer, frequently beside a sales motion. A staff engineer often owns a hard technical domain used by many customers. A forward deployed engineer implements, measures, and leaves something operable, and remains accountable for the client's production outcome until the client can run it. Echo owns discovery, adoption, and the executive narrative. Delta owns the technical outcome. On this morning the student holds both seats.

**The morning has a gate.** A stage gate is a decision with required deliverables, criteria, and a committed next stage. Intake can name a problem, a set of users, and a sponsor. Intake leaves later risk unclassified, a personal-data assessment unopened, and a pilot unapproved. Stop at the gate you are actually in. NIST's Map function sits beside the gate as context work. Map names purpose, users, setting, and constraints. Map is context documentation. The client's gate list remains the approval.

**A paste is a copy.** A coding assistant sees the text you provide. The prompt is one copy. The reply is a second copy. A ticket is a third. The work folder, the repository, a notebook, a log, an embedding, a reasoning trace, a tool-call argument, and a vendor's retention store are further copies. A field that was allowed to sit in a credentials folder has left that folder the moment it is pasted. The morning loop therefore includes a small service whose visible job is a health check, and whose real job on day one is to reject a secret or a private paper if one is copied into submitted work.

**The floor has its own language.** Sponsors speak in product names. The floor speaks in nouns and verbs. Collect both. A design that uses only the sponsor's vocabulary will miss the circular the clerk actually stamps, the clock the gate actually uses, and the owner who actually assigns priority.

These six pictures produce a loop. Hear the ask. Unpack the jobs. Separate a claim from something you can point at. Ask for the access you need today. Keep secrets and private papers out of every copy. Talk to people who live with the work. Stop.

## 6. Decision rules and heuristics

Use these rules when the room is impatient. Each rule names the reason and the weak move.

**Rule 1. Write the sponsor sentence in their words, then mark it as a claim.** A date and a product name are part of the claim. Why: later readers must see what was asked. Weak move: paraphrase the wish into a charter and treat the paraphrase as scope.

**Rule 2. Unpack the product sentence into jobs, and name users as people.** "Every terminal" and "every hospital" describe reach. Why: a design that names a person can name a workflow. Weak move: write the facility list as the user list, or treat the product name as the job list.

**Rule 3. Ask for today's slice.** Full history, production secrets, and later-week files stay off the request when today's work needs a briefing pack and a development credential. Why: least privilege is a grant sized to a named task. Weak move: accept the archive because more files look serious.

**Rule 4. You are the requester.** A persona name is someone you may interview. Why: a grant record names the human who will hold the access. Weak move: put a card name on the form.

**Rule 5. A document that is in force beats a wish.** A draft remains a draft. Why: the client's written rule is the constraint the later system must obey. Weak move: treat a senior preference as a temporary exception.

**Rule 6. Two documents that disagree stay as two accounts.** Write what is settled and what still needs an owner. Why: collapsing the write-up over the minutes hides the unsettled cause. Weak move: cite the convenient sentence as history.

**Rule 7. Interviews answer the question asked.** An opening line is a claim. If the answer repeats it, the question missed. Ask a goal on the card, then ask what the answer is made of. Why: a restated slogan teaches the slogan. Weak move: record the opening line and close the notebook.

**Rule 8. A confident interview sentence stays a claim until you can point at a file you already hold.** If the named document is absent, request it through the proper path. Why: confidence belongs to the speaker; evidence belongs to a held file. Weak move: promote a named circular because the interviewee sounded certain.

**Rule 9. Secrets and private papers stay out of prompts, tickets, and the repository.** Why: a paste is a copy, and the assistant is a remote processor. Weak move: paste the paper so the assistant can "understand the domain."

**Rule 10. Sketch zones from the kickoff only.** Private operational data stays off a public-cloud model unless the client has classed the content as public. Why: a zone sketch is a residency map. Weak move: draw the architecture from memory of a previous client.

**Rule 11. Arrival day stops before construction.** A health check is evidence of a pipeline. Weak move: add a chat window because the sponsor asked for a desk.

**Rule 12. Stop at the gate.** If the open gate asks only for the problem, the users, and the sponsor, leave the pilot plan, the go-live date, and the model choice unwritten. Why: a later approval has required deliverables the morning has yet to hold. Weak move: write later-gate language as if the morning had closed it.

**Rule 13. Read the posting, then read the operating model.** A title is a snapshot. Why: many 2026 postings that say "forward deployed" describe pre-sales, billable implementation, or solutions architecture. Weak move: treat the title as proof of production accountability.

**Rule 14. An interview sentence about last Tuesday remains a claim until a held file supports it.** Specificity improves the interview. Why: a vivid recollection is still recollection. Weak move: treat a walked-through Tuesday as a measured fact.

**Rule 15. If the client offers the archive, write the refusal.** Why: an oversized grant offered as a compliment remains an oversized grant. Weak move: accept the compliment.

**Rule 16. The client's in-force assistant-use rule governs the engagement.** A vendor training promise, a retention promise, and a subprocessor list are three separate facts. A personal license is the wrong plan type on a client morning. Why: the client owns the constraint, and a personal account sits outside the client's grant. Weak move: paste a private paper because training use is off, or because the engineer already pays for a consumer plan.

**Rule 17. Collect nouns and verbs from the floor.** Why: the operating model lives in the names people actually use. Weak move: keep only the sponsor's product vocabulary.

**Rule 18. Map purpose, users, setting, and constraints before choosing a model.** Why: NIST Map is day-one context work. Weak move: treat Map as a later evaluation, or as a substitute for the open gate.

## 7. Technical foundations at working professional depth

### 7.1 The role, at working depth

Palantir's 8 April 2019 account of Dev and Delta is the operating-model source. A Dev owns a platform component deployed to many customers. A Delta supports one customer and measures success as impact on the customer's goal. A recommendation can be handed over. A deployed system has to keep running. Echo, Palantir's Deployment Strategist, owns discovery, workflow, adoption, and the executive narrative. On this morning both seats are one person.

OpenAI's FDE posting describes discovery through production rollout, with success as adoption, workflow impact, and evaluations the customer can rerun. Anthropic's FDE posting describes shipping inside customer systems and codifying patterns back. Nearby titles fail that test: OpenAI's Solutions Engineer is a technical expert in the sales process; Anthropic's Applied AI Architect is a pre-sales advisor. A **staff engineer** owns a hard domain used by many customers.

**The 2026 title test.** Treat 2026 postings as snapshots. Ask who is accountable after the meeting, whether the work runs from discovery through production, whether the engineer embeds in the client's systems, and whether success is adoption and a rerunnable evaluation.

OpenAI's 22 October 2026 essay, *What FDE means at OpenAI*, by Colin Jarvis, names the **deployment gap**: the distance between what models appear capable of and what people can reliably use. The working order is start with the outcome, then scale. A demo is a poor stand-in for production. Published customer percentages on that page remain the vendor's claims.

Google Cloud's GenAI FDE posting describes an embedded builder who codes, debugs, and ships inside the customer's environment. A Platform Customer Engineer posting describes a technical win and a handoff of the delivery plan to implementation teams. Scale AI's Frontier Agents Engineer posting, subtitled Forward Deployed Engineering, describes production AI systems inside customer environments, with human oversight and reusable patterns. A Databricks FDE posting uses production language and then states that FDEs are billable and complete projects according to specification. Billable specification work can be honest professional services. It is a nearby role when accountability ends at the statement of work. The companion holds the catalog. The morning holds the test.

**Outcome ownership** means done is a change in the client's operation. Arrival day builds neither a gravel road nor a highway. Arrival day decides whether you have earned the right to look. Nabeel Qureshi's 2024 account is color: data access is often a negotiation, and a competent-looking engineer is often offered more than the morning can justify.

### 7.2 Claim, request, fact, jobs, and the floor's language

The [frameworks](../frameworks.md) page states the frame you will use in interviews, approach memos, readouts, and proposals.

| Kind | What it is | What you do with it |
| --- | --- | --- |
| Claim | Their sentence, or a figure they published | Write it in their words. Leave it marked as theirs. |
| Request | What you will do next | Make it an action you can finish. |
| Fact | A sentence you can point at in a file, a log, or a measurement you hold | Cite the file. Keep the quotation exact. |

Mark every number as **said**, **counted**, or **measured**. A said number was spoken or published. A counted number is a tally from a defined set of rows. A measured number uses a named clock, instrument, or method. On day one you will mostly have said numbers.

Quotation marks belong around exact words. A paraphrase sits outside the marks. A published figure remains a claim until you can point at the producing file, and even then you still mark it as their figure. ODNI ICD 203 asks a product to distinguish underlying information from assumptions and judgments. This course keeps claim, request, and fact.

Two documents that disagree stay as two accounts. A document in force beats a wish. A draft remains a draft.

**Jobs-to-be-done.** People hire a product to make progress in a circumstance. Write the sponsor sentence. List the verbs. Name the person who currently does each verb. Ask what currently blocks the progress. Arrival day lists the jobs. It chooses none.

**Nouns and verbs.** Vinoo Ganesh, Latent Space, September 2026, describes the field job as collecting a business's nouns and verbs. Collect the names. Leave canonical names for later design. Ask for the noun, the verb, the document, the clock, and the owner.

The failure mode is promotion. A confident sentence becomes a fact. A product name becomes the job list.

### 7.3 Stage gates and the NIST Map day-one slice

Robert Cooper's Stage-Gate system treats a gate as deliverables, criteria, and a go, kill, hold, or recycle decision. A meeting can host the decision. The decision is the gate. PMI describes the same idea as a phase-boundary review. The client's in-force document names the gates.

The rehearsal cluster names its gates G0 through G5. Intake names the problem, the users, and the sponsor. Later gates class risk, accept a personal-data assessment, allow a limited pilot, agree go-live, and review the running system. The day's packet names the gate you are in. Naming a risk tier leaves a privacy assessment open. A demonstration leaves a go-live gate open. Stop at the gate you are actually in.

**NIST Map, day-one slice.** NIST AI RMF 1.0 names Govern, Map, Measure, and Manage. MAP 1.1 asks for intended purpose, users, setting, constraints, and impacts, and asks whether a non-AI alternative would be more trustworthy. Arrival day writes purpose as a claim, users as people, setting from the kickoff, and constraints already in force. Write that a non-AI path may exist. Leave the choice for a later morning. Map does not close a stage gate and does not choose a model.

NIST AI 600-1, 26 July 2024, sits beside the RMF. Day one uses **data privacy** and **human-AI configuration** as Map constraints. Measurement of a model you have not chosen waits.

The failure mode is theater. The team writes "aligned" and starts a pilot plan. The open gate asked for a named problem, named users, and a named sponsor.

### 7.4 Least privilege and the access request

**Least privilege** means a grant contains only the rights a named task needs, for a named duration, approved by a named person. NIST SP 800-53 Rev. 5 **AC-6** requires only the accesses necessary for assigned tasks, including processes such as a coding assistant and a pipeline. **AC-2** is the grant-record habit: named user, privilege, approver, intended use, and expiry. **AC-16** keeps a classification bound to every copy of the material.

The [artifact catalog](../artifacts.md) requires requester, smallest useful grain, purpose, classification, privilege, duration, approver, and the non-request. HIPAA **minimum necessary** is a US teaching analog. The rehearsal follows the client's labels and form. Nothing here is legal advice.

A later approver must grant or refuse from the page. You are the requester. A persona name holds no credential. The failure mode is a first-morning grant that looks like a standing privilege.

### 7.5 Secrets hygiene and coding-assistant data handling

A **secret** is a credential, key, token, or password that grants access. A **coding assistant** sees the text you provide, often on a remote service. Treat it as a remote processor. Prompt, reply, ticket, Git history, notebook, log, embedding, reasoning trace, tool-call argument, and vendor telemetry are separate copies.

OWASP published the Top 10 for LLM Applications 2026 on 4 August 2026. **LLM02:2026, Sensitive Information Disclosure**, remains second. The channel is wider than the final answer: tool-call arguments, reasoning traces, retrieved chunks, logs, telemetry, and embeddings are disclosure surfaces. System-prompt instructions are an incomplete control. Keep the secret and the private paper out of every copy surface. Secrets stay in a controlled store, under least privilege, and out of source.

**Four facts, kept separate.** Before a prompt is typed, write four lines.

1. **Client rule.** The in-force assistant-use rule governs, even when a vendor page is more generous.
2. **Plan type.** A personal or consumer plan and an organization or enterprise plan are different contracts. Refuse a personal license on a client engagement. Use only the authorized plan, or work without an assistant.
3. **Training versus retention versus subprocessors.** Training asks whether prompts may improve a model. Retention asks how long prompts, replies, and logs are kept. Subprocessors asks which other companies process the text. A vendor can train nothing and still retain. Read all three. Date the page.
4. **Copy surfaces.** A saved reply, a ticket, a notebook, and a repository path are copies even when training use is off.

GitHub's 25 March 2026 note, effective 24 April 2026, is a public plan-type example. Individual Copilot plans may use interaction data for training unless the user opts out. Business and Enterprise sit outside that change. GitHub's model-hosting page, read on 26 December 2026, states that some hosted models still retain prompts for safety review. Those sentences are dated vendor claims. They do not authorize a paste the client forbids. The companion holds the vendor matrix.

NCSC and CISA, 27 November 2023, treat prompts, logs, and generated content as assets with sensitivity. If you struggle to explain why a paragraph is allowed, the paragraph stays out. The day-one pipeline's visible job is a health check. Its real job is to reject a copied secret or private paper. Read the sample paper where it sits. Leave it unpasted.

The failure mode is convenience: a pasted credential, a pasted sample paper, or a personal assistant opened because the laptop already has one.

### 7.6 Zones and residency

A **zone** is a place a system can run. **Residency** is where a field is allowed to be stored and processed. The rehearsal case has three places: hospital data centers, the cluster's private cloud on two sites, and a public-cloud model. Patient identifiers stay in the private zone. The external model is for content the client has classed as public.

Copy placements from the kickoff file only. If the file is silent, write that the placement is unknown and request the file. Invent no host and no fourth site. Logs, traces, embeddings, backups, and vendor telemetry are copies. A cargo manifest or a referral letter remains non-public even when a public model is contracted.

On the port case: quay systems, a private operations cloud, and a public model for published notices. A cargo manifest and a dangerous-goods declaration stay off the public-notice path. The failure mode is a guessed diagram that draws a private paper toward the public model.

### 7.7 Interview craft

The other person answers the question you ask. The opening line is a claim. Ask a goal on the card. If the opening line returns, the question missed. Then ask for the document, system, clock, owner, noun, and verb.

Rob Fitzpatrick's *The Mom Test* asks for specific past instances. Fluff is always, usually, would, or might. "Walk me through the last refused booking" asks for a past instance. That Tuesday remains a claim until a held file supports it. NN/g's 2020 note on contextual inquiry states the stronger method: watch the work. Day 01 may withhold the floor. Seek a past instance, a document, a system, a clock, and an owner.

Notes need metadata, exact quotations, claim/request/fact labels, the follow-up that moved past the opening line, and open questions with an owner. If the named circular is absent, request it through the proper path. The failure mode is a slogan transcript with no document, clock, or owner.

### 7.8 Healthcare as operations, and public background

Patient access is referrals, appointments, reminders, and the contact center. A **referral** is a request from a local clinic for a hospital appointment. **Triage** is sorting how urgent a problem is. A clinician does this. A **red-flag phrase** is wording the assistant must hand to a human. The notes may say that a clinician assigns urgency. They give no care protocols.

WHO's January 2024 guidance on large multi-modal models states that humans should remain in control of health-care systems and medical decisions, and warns of automation bias. Arrival day uses that sentence as background for the course rule. The guidance is not a protocol and not the rehearsal's law. If a sponsor sentence includes triage, write it as a claim and leave urgency with a clinician.

SDAIA's *Generative Artificial Intelligence Guidelines for Government*, first issued January 2024 and reissued in 2025 as SDAIA-P116E, are Saudi public background. The government-employee text tells users to refrain from entering data classified as restricted or higher, to limit generative-tool use to public-classified data, and to keep a human review of outputs. Those pages sit outside the rehearsal. Follow the client's in-force document. Nothing here is legal advice.

## 8. Worked example on the parallel case

Return to Qasr Port Authority. The names, dates, figures, and documents below are invented port facts.

### Hear the ask and unpack the jobs

Hana Al-Rashid wants an AI desk, live before peak season, that books truck slots, answers vessel questions, and tells every driver when to arrive. You write that sentence under Sponsor, mark it as a claim, and keep the date and the product name inside the claim. You leave the go-live plan unwritten.

| Job, as a verb | Person who currently does it | Status this morning |
| --- | --- | --- |
| Book a truck slot | Gate clerk, with the driver as the person who needs the slot | Claim. The current path is unmeasured. |
| Answer a vessel question | Berth planner, with the shipping agent as the asker | Claim. |
| Tell a driver when to arrive | Gate clerk and the driver | Claim. |
| Decide which cargo is urgent | Duty officer | Claim that the sponsor wants the desk to take this job. The in-force delivery rule leaves assignment with a named duty officer. |

You name users as people. "Every terminal" is reach. You start the nouns-and-verbs list from the room, marked as candidates, and leave a second column for the words the floor actually uses.

Board dwell and driver queue time are said numbers on different clocks. Harborline offers 81 percent containment from a 2025 national logistics pilot. You write that figure beside that pilot. You leave the vendor uninterviewed for floor constraints.

### Read the gate, the Map slice, and the zones

The authority's delivery rule, which is in force, lists approvals in order. The first approval asks only for the problem, the users, and the sponsor. You hold no risk class, no personal-data assessment, and no pilot approval. You write the gate you are in.

You write a Map day-one slice beside the gate. Intended purpose: the sponsor's desk, marked as a claim. Users: the people named above. Setting: three cargo terminals, a passenger quay, and a truck gate, six weeks before peak season. Constraints: the delivery rule, the zones file, and the assistant-use rule. Non-AI path: a slot desk, a radio, and a phone already exist; you write that a non-AI path may exist and you choose none. Map does not close the gate.

The invented delivery rule says a named duty officer assigns cargo priority, and the desk leaves that assignment with the officer. You copy that sentence as a constraint. You write no priority grade.

The invented zones file places Terminal North and Terminal East in the quay data centers, Terminal West in the private operations cloud, and no terminal in the public-cloud model. The public model may see published tide tables and published notices. You sketch those placements from the file. You invent no fourth terminal. A cargo manifest and a dangerous-goods declaration stay in the private operations cloud. Logs, traces, and vendor telemetry of any later system would be copies and would inherit the same residency.

### Two accounts of the last pilot

A 2024 write-up says a previous gate bot was switched off because of a busy season and low usage. November 2024 steering minutes say there was no evaluation set, operational papers were sent to a public model, and the pilot had no named owner. You keep both accounts as two rows.

| Account | What the document says | Status this morning |
| --- | --- | --- |
| 2024 write-up | The gate bot was switched off because of a busy season and low usage. | Claim about cause. "The write-up says this" is a fact about the held file. |
| November 2024 steering minutes | There was no evaluation set, operational papers were sent to a public model, and the pilot had no named owner. | Claim about cause and ownership. "The minutes say this" is a fact about the held file. |
| Settled | The bot was switched off. Staff returned to the radio and the phone. | Settled across both accounts. |
| Unsettled | Which account of the stop the authority will stand behind, and who owned the pilot. | Needs an owner. |

You write the next request: ask the authority which account it will stand behind, and ask who owned the 2024 pilot.

### File the access request

Today's work needs the kickoff pack and a development credential. Five years of gate logs, production secrets, and the dangerous-goods archive stay off the form. The data-protection officer offers the full archive "because you look ready." You write the refusal.

- Requester: your own name. The berth-planning lead is a person you may interview. The lead is the wrong requester.
- Resource, smallest useful grain: the first-morning kickoff pack; and the development credential for the starter pipeline.
- Purpose: first-morning interviews, the zone sketch from the kickoff, and the starter health-check pipeline.
- Classification: internal. The pack is unpublished operational briefing.
- Privilege: read, for the named files; use of the development credential for the starter pipeline only.
- Duration: this working day, or the duration the form requires.
- Approver: the officer the form names.
- Left unrequested: five years of gate logs; production secrets; later-week extracts; the dangerous-goods archive; sample declarations beyond reading the sample where it sits; any write privilege on terminal systems.

An approver can grant this from the page. The non-request is visible.

### Keep the pipeline honest

The starter service answers that it is up. You add no booking. You add no chat window. You read the invented assistant-use rule. Coding assistants may be used on code you wrote, on tests, and on the published rule. Credentials, unpublished papers, and a sample dangerous-goods declaration stay out of prompts and out of the work you submit.

The authority has authorized an organization assistant for this engagement. Your personal coding-assistant license stays closed. You write the four lines: client rule, plan type, training versus retention versus subprocessors, and copy surfaces.

You read the sample declaration where it sits. You leave it unpasted. You leave the development credential unpasted in a ticket. If you ask an assistant to review a function you wrote, the prompt contains that function and the published rule. If the assistant's reply is saved into the work folder, you read the reply before you submit. A reply, a reasoning trace, or a tool-call argument that quoted the declaration would still be a copy of a private paper.

### Interview two people

You interview the berth-planning lead and the data-protection officer. You leave the vendor uninterviewed for floor constraints.

**Berth-planning lead.** Session metadata: Sunday morning, first-morning discovery, purpose to learn who assigns cargo priority and where that rule is written.

The card says first: "The board already knows the dwell." That sentence is a claim. "How is business?" returns the opening line. The question missed. You write the miss. The card lists two goals: a named duty officer assigns cargo priority, and every refused booking is seen by a person. You ask who assigned cargo priority on the last refused booking. The lead says a duty officer assigned priority on Thursday. That Thursday remains a claim. The lead names Circular 14, absent from today's pack, so that sentence remains a claim. The lead also says the floor calls a refused booking a "bounce," and calls the paper the clerk stamps a "release." You add those nouns and verbs as interview claims. You add a fact from the delivery rule you already hold: a named duty officer assigns priority. You request Circular 14 through the proper path.

- Claim, quotation: "The board already knows the dwell."
- Claim, interview: the lead said a duty officer assigned priority on Thursday. No gate log is held.
- Claim, interview: the lead named Circular 14. The circular is absent from today's pack.
- Claim, interview: the lead used "bounce" for a refused booking and "release" for the stamped paper.
- Fact, file: the in-force delivery rule says a named duty officer assigns cargo priority.
- Request: obtain Circular 14. Write no priority grade.

**Data-protection officer.** Session metadata: Sunday morning, first-morning discovery, purpose to learn where operational papers may travel.

The card says first: "Operational papers need care." You ask the goal on the card: operational papers and training data stay in the private cloud. The officer mentions an unsigned ruling absent from today's pack, so that sentence stays a claim. The officer recalls a 2024 paper sent to a public model. That recollection remains a claim. The November 2024 minutes you already hold say operational papers were sent to a public model. Cite the minutes as a held file, and keep the recollection as a separate claim. You add a fact from the assistant-use rule: credentials, unpublished papers, and the sample declaration stay out of prompts and the repository.

### Stop

You have named the problem as a claim, unpacked the jobs, named the users, named the sponsor, filed a small grant, kept the pipeline free of secrets and private papers, and interviewed two people. You have chosen no model. You have promised no live desk before peak season. You stop at the gate you are in.

## 9. Judgment under client constraints

Clients constrain the first morning in ordinary ways. Judgment is the decision you make when the constraint and the professional habit pull apart.

**Time.** Peak season, Ramadan hours, a board date, or a ministerial visit will be offered as a reason to skip discovery. A date is a sequencing constraint. Write the date on the private page as part of the claim. Leave the gate open.

**Access.** The client may offer the full archive because you look competent. Ask for the slice. Write what you requested. Write what you refused.

**Vendors.** A vendor in the room will offer a figure from another site. Keep the figure attached to the site that produced it.

**Politeness.** A friendly interview that never leaves the opening line teaches the slogan. Ask the goal on the card. Write the miss if the first question failed.

**Healthcare.** If the client is a health cluster, clinical urgency stays with a clinician. Refuse a sponsor wish that the assistant set urgency. WHO's 2024 sentence that humans remain in control of medical decisions is public background for that refusal.

**Law.** Course laws are fictional. Real Saudi public context, including published data-protection, AI-ethics, and generative-AI government guidelines, may appear only as background. The rule you follow on the engagement is the document the client has issued and that is in force.

**Assistants.** Coding assistants are allowed when the client says so. Keep secrets out. Use the authorized plan type. Refuse a personal license. A saved reply is submitted work.

Judgment this morning is mostly visible refusal, written into an artifact. Refuse to treat the wish as the plan. Refuse the oversized grant. Refuse to paste the private paper. Refuse the personal license. Refuse to build. Refuse to close a gate you have yet to reach.

## 10. How this appears in Al-Waha, as questions, using only already-released facts

The rehearsal client is the Al-Waha Health Cluster, a fictional health system in Saudi Arabia. Everyone in the case is invented. The engagement opens on 10 January 2027. The cluster runs three hospitals, a diabetes and eye center, and about 24 primary health care centers. Some centers are about 200 km from the nearest hospital. The cluster books outpatient care across about 15 specialties. The weekend is Friday and Saturday. Ramadan hours come later.

The already-released case names three zones: hospital data centers, the cluster's private cloud on two sites, and one contracted public-cloud model. Labels already released include `public`, `internal`, and `phi`. Triage is clinician-owned. Patient access means referrals, appointments, reminders, and the contact center. The already-released background says the digital leader wants an AI front desk that books, reschedules, answers questions, and chases referrals, live before Ramadan. That sentence is a claim.

This section asks questions. It answers none of them. Invent no counts, hashes, wait figures, prices, or scores. Read the kickoff files in the student copy.

Leaders will mention long specialist waits, abandoned calls, missed appointments, returned referrals, and a chatbot from 2023 that was switched off. Treat those sentences as claims.

Questions to carry into the lab:

1. What is the Chief Digital and Transformation Officer's sentence, in their words, and why does that sentence remain a claim on this morning?
2. The sponsor's card also names triage. What does triage mean in this case, and who assigns clinical urgency?
3. Who are the users of a front desk, named as people? Why is "every hospital" a poor answer to that question?
4. Which stage gate can you honestly occupy when you can name a problem, users, and a sponsor, and you have yet to hold a risk class, a personal-data assessment, or a pilot approval?
5. What does the in-force stage-gate document require before anyone calls the work a pilot, including the sentence about clinical urgency?
6. What are the three zones, and which facilities does the kickoff place in each zone? Where does the external model sit?
7. What may enter a coding-assistant prompt, and what must stay out, according to the assistant-use rule that is in force?
8. The 2023 chatbot write-up and the November 2023 steering minutes are both in the kickoff. What does each document say, in its own row? If the two rows disagree, what do you keep?
9. What is the smallest access grant this morning can justify? Why does full history stay off the request, and why is a persona name the wrong requester?
10. You will interview two people. Their opening lines are claims. What question would miss? What question uses a goal written on the card? If the document they name is absent from today's kickoff, is their sentence a fact or a claim?
11. Which kickoff file can supply a fact for the interview notes, even when the interview printed a different sentence? What is the next request after each interview?
12. Why does arrival day stop before construction of the assistant, and what is the starter pipeline actually for?
13. Leaders will mention long specialist waits, abandoned calls, missed appointments, returned referrals, and a chatbot from 2023 that was switched off. Which of those sentences can you measure this morning?
14. Patient data, secrets, and unpublished cluster documents stay out of prompts. Where else, besides the prompt, can a copy of a field travel?
15. Which already-released case sentence is a claim this morning, and which already-released case sentence is a fact about the fictional client's shape?
16. Why does "every hospital" fail as a user list?
17. If you unpack the already-released front-desk sentence into jobs-to-be-done, which verbs appear, and which of those verbs remain claims this morning?
18. Which nouns and verbs can you collect only after you open the kickoff and the interviews?
19. What would a NIST Map day-one slice contain for this morning, and why does that slice leave the open gate open?
20. Why is a personal coding-assistant license the wrong plan type on this engagement, even if a vendor page says training use is off?

Write your expected decision in a private note. Write no Al-Waha answer. You have yet to hold the files. The lab is where the files, the form, the pipeline, and the two interviews become your work.

## 11. Failure modes of weak FDE work, generic, not the day's hidden trap

These failures are generic. They appear on ports, permit desks, insurers, and health clusters. They are a poor map of any hidden trap. For each failure, a later reader can see the damage in the artifact.

**The sponsor sentence becomes the plan.** The engineer repeats the wish, adds a date, and starts a prototype. A later reader sees the sponsor sentence copied into a plan, with the date treated as a commitment and the product name treated as scope. The job list was the product name.

**The org chart is treated as the floor.** The engineer interviews the sponsor and the vendor. The clerk who stamps the paper is never asked. A later reader sees a vendor figure copied without the site that produced it. The nouns-and-verbs list still holds only the sponsor's words.

**The opening line is treated as the interview.** Notes contain the card sentence and a paraphrase. A later reader sees quotation marks around a paraphrase, and no document, clock, or owner.

**A claim is written as a fact.** A confident sentence from a leader, or a figure from another site, is copied into a design with no file citation. A later reader sees a said number with no clock.

**The access request asks for everything.** Full history, production credentials, and later extracts sit on the first form. A persona is named as the requester. A later reader sees no non-request.

**Secrets or private papers enter a prompt.** The engineer pastes a credential or a sample letter, or opens a personal assistant because it is already installed. A later reader sees the secret or the private paper in a prompt, a ticket, or a saved reply. A vendor training switch left off does not repair the copy.

**Two disagreeing documents are collapsed.** The later write-up replaces the minutes. A wish overrides a document in force. In a health setting, that failure includes letting a model grade urgency.

**The first morning becomes a build.** A chat window appears before the gate, the grant, and the interviews. Zones are sketched from memory. Map is skipped, or Map is treated as if it had closed the gate.

**The title is treated as the role.** The engineer reads "forward deployed" on a posting and assumes production accountability. A later reader sees no accountability test.

Junior work arrives with opinions before learning the environment, takes the requested solution as the problem, and treats a happy sponsor as the outcome. Arrival day starts the opposite habits: claim versus fact, jobs unpacked from the product sentence, least privilege, interview craft, secrets hygiene, and a stop at the open gate.

## 12. Field checklist

Use this list on a first morning. It is a habit list. The lab script lives in the student copy.

- Write the sponsor sentence in their words. Mark it as a claim. Keep the date and the product name inside the claim.
- Unpack the sentence into jobs-to-be-done. Name the person who currently does each job.
- Name the sponsor, the users as people, and the open gate.
- Start a nouns-and-verbs list. Mark sponsor words and floor words as separate columns.
- Write a NIST Map day-one slice: purpose as claim, users, setting, constraints, and a possible non-AI path left unchosen.
- Mark every number as said, counted, or measured.
- Sketch zones only from the kickoff file. Keep two historical accounts separate.
- File a least-privilege access request in your own name. Name what you are requesting. Write the non-request.
- Keep secrets and private papers out of prompts, tickets, saved replies, and the repository. Treat a saved assistant reply as submitted work.
- Use only the authorized assistant plan. Refuse a personal license. Date the vendor page if you read one. Keep training, retention, and subprocessors as three facts.
- Leave the starter pipeline as a health check. Add no product feature.
- Interview with questions that use the goals on the cards. If the opening line returns, change the question. Seek a past instance, a document, a system, a clock, an owner, and the floor's nouns and verbs.
- Write notes with metadata, exact quotations, and labels for claim, request, and fact.
- Add a fact from a file you already hold. Write the next request.
- Name the gate you are in. Stop. Choose no model. In a health setting, leave clinical urgency with a clinician.

## 13. Artifact standard for the written piece that day produces

Today produces two written pieces. The [artifact catalog](../artifacts.md) is the bar. An approver and a later interviewer are the two readers who matter.

### Access request

The purpose is an auditable grant record. A later approver must be able to grant or refuse from the page.

The approver reads eight questions. Who asked, as a named human? What resource, at the named grain? Why today, as a named task? What classification stays bound to the material? What privilege does the task need? How long does the grant last? Who approves? What was refused? A persona name, "all operational data," and a missing non-request fail that reading.

On this first morning the day's form may show a shorter set of labels. Fill every label the form shows. Keep duration, approver, and the explicit non-request where the form allows. Name yourself as the requester. Keep secrets and private letters out of the request. Traceability is who asked, who approved, and when the grant expires.

NIST AC-2 and AC-6 sit under this page. The approver is performing account management and least privilege. Your job is to make that performance possible from the page alone.

### Interview notes

The purpose is a discovery record a later reader can reconstruct.

Who, when, and for what purpose? Session metadata comes first. What were the exact words? Quotation marks hold exact words. Paraphrase sits outside the marks and is labeled as interpretation. What is claim, request, and fact? Which follow-up moved past the opening line? Which nouns and verbs did the floor use, marked as interview claims until a held file prints them? Which questions remain open, and who owns them?

The notes keep a leader's sentence marked as a claim. Traceability is who was asked, when, and what the interview was for.

Across both artifacts, reviewers look for evidence separated from claims, a decision with the refused options, named non-goals, a handover that stands without the author, and a source for every number, quote, and gate. On day one the decision is often a refusal: refuse the oversized grant, refuse to treat the wish as the plan, refuse the personal license, refuse to build. Write the refusal.

## 14. Bridge into that day's `Student_Copy`

Read this chapter first. After this chapter, open `Version 02/Week 01/Day 01/Student_Copy`. Start with `00-background.md`, then follow the numbered chapters in order. The student copy is the lesson for the lab. This chapter is the theory layer beside it. Look for no lab steps here.

The student copy will tell you how to set up, how to read the kickoff, how to fill the access form, how to keep the pipeline green, and how to run the two interviews. Follow those chapters. Open `Solution_Copy` only when the finish chapter says the day is done. Leave `problem_simulation/build` closed.

Today you are one person, and you hold every part of the job. The lead files the access request. The data and application parts decide what may enter a prompt and keep the pipeline honest. The product part chooses questions. The architect sketches the three zones from the kickoff only. Echo work is the discovery, the interviews, the job unpack, and the honest narrative of what is still a claim. Delta work is the constraint, the grant, the pipeline, and the stop. Construction of the assistant waits.

When the checks pass, return to the review questions below and to the Monday transfer prompt. The transfer prompt is about your own organization. It uses no Al-Waha names. The [expert companion](<Day 01-expert.md>) is optional after-class depth. It does not do the lab.

## 15. Chapter review, transfer prompt, and further reading

### Review questions

1. Why does a sponsor sentence remain a claim even when the sponsor is senior and the date is near?
2. How does accountability distinguish a consultant, a solutions engineer, a staff engineer, and a forward deployed engineer?
3. Give one Qasr Port example each of a claim, a request, and a fact.
4. What can you honestly close on a first morning, and why is a stage gate an approval?
5. What belongs on a least-privilege access request, and what stays off it today?
6. Why must secrets and private papers stay out of a coding-assistant prompt?
7. What is a zone, and why is residency larger than the prompt?
8. An interviewee repeats the opening line. What do you do next?
9. Two historical documents disagree. What do you write down?
10. Why is arrival day a poor day to choose a model?
11. In a health-cluster engagement, who assigns clinical urgency?
12. What must a later reader be able to do with your access request and interview notes?
13. What is the accountability difference between a solutions engineer and a forward deployed engineer?
14. Why does a specific past-instance interview sentence remain a claim?
15. Which NIST controls sit under a least-privilege access request, and what habit do they require on a first morning?
16. Unpack the Qasr sponsor sentence into jobs. Which extra wish stays with a named owner?
17. What does the 2026 title test ask of a posting that says "forward deployed"?
18. Why are training use, retention, and subprocessors three separate facts, and why is a personal license refused?
19. What belongs on a NIST Map day-one slice, and why does Map leave the open gate open?
20. Which OWASP LLM02:2026 copy surfaces sit beside the prompt on a first morning?

### Monday transfer prompt

Think of a real organization you know: a ministry desk, a hospital access office, a port, a municipality, a bank operations floor. Use no Al-Waha names.

Write one page.

- Copy a sponsor-like sentence you have actually heard, or a close reconstruction marked as reconstruction. Mark it as a claim.
- Unpack that sentence into jobs-to-be-done. Name the person who currently does each job.
- Name the users as people.
- Name the smallest access grant a first morning could justify, and name what you would refuse to request.
- Write two interview questions that use a goal the floor already cares about. Avoid a question that invites the opening slogan.
- Name one document that would beat a leader's wish if the two disagreed.
- Name one secret or private paper that must stay out of a coding-assistant prompt.
- Name the assistant plan type you would be allowed to use, and name the personal license you would refuse.
- Name the gate you would actually be in, and one approval you would refuse to pretend had closed.

Bring the page to the next teaching morning. Bring no Al-Waha answers.

### Further reading

Summaries only. Job pages date quickly. Course laws stay fictional. Saudi pages are background. Nothing here is legal advice. The companion holds the longer catalog.

- Palantir, Dev versus Delta, 8 April 2019. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- Palantir FDSE day-in-the-life, 2 November 2020. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1
- Palantir Deployment Strategist, 8 March 2022. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-deployment-strategist-951cb59a5a96
- OpenAI, What FDE means at OpenAI, Colin Jarvis, 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- Google Cloud Forward Deployed Engineer III, Generative AI, snapshot. https://www.google.com/about/careers/applications/jobs/results/127965694384841414-forward-deployed-engineer-iii-generative-ai-google-cloud
- Google Cloud Customer Engineer, Platform, snapshot. https://www.google.com/about/careers/applications/jobs/results/117879643737858758-customer-engineer-platform-google-cloud
- Scale AI Frontier Agents Engineer, Forward Deployed Engineering, snapshot. https://scale.com/careers/4694861005
- Databricks Forward Deployed Engineer, snapshot. https://databricks.com/company/careers/open-positions/job?gh_jid=8984921002
- Vinoo Ganesh, Latent Space, 12 September 2026. Nouns and verbs. https://latent.space/p/forward-deployed-engineer-best-practices/
- RAND RR-A2680-1, 2024. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- NIST SP 800-53 Rev. 5. https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- NIST AI RMF Map playbook. https://airc.nist.gov/airmf-resources/playbook/map/
- NIST AI 600-1, 26 July 2024. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- OWASP GenAI LLM Top 10 2026. https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/
- OWASP LLM02:2026. https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM02_SensitiveInformationDisclosure.md
- GitHub Copilot interaction-data note, 25 March 2026. https://blog.github.com/news-insights/company-news/updates-to-github-copilot-interaction-data-usage-policy/
- GitHub Copilot model hosting. https://docs.github.com/en/copilot/reference/ai-models/model-hosting
- WHO LMM guidance, 18 January 2024. https://www.who.int/publications/i/item/9789240084759
- Rob Fitzpatrick, The Mom Test. https://robfitz.com/
- NN/g, Contextual Inquiry, 6 December 2020. https://www.nngroup.com/articles/contextual-inquiry/
- SDAIA Generative AI Guidelines for Government. Background only. https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf

Reread [frameworks](../frameworks.md) and the [artifact catalog](../artifacts.md). Tomorrow's chapter, [Week 1 Day 02](<Day 02.md>), begins when the leaders' numbers arrive.
