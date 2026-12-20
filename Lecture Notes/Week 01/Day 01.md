# Week 1 Day 01 — Arrive, hear the ask, and earn access

This chapter is the first morning of a four-week rehearsal. A **forward deployed engineer** is a practitioner who sits with one client, works on that client's problem inside the client's constraints, and leaves a system the client can run. The rehearsal client is the fictional Al-Waha Health Cluster. The worked example uses a port authority on the first morning of an engagement. The skill is the same. The port facts are invented.

Read this chapter before you open that day's student copy. The [preface](../00-preface.md), [competency model](../00-competency-model.md), [engagement lifecycle](../00-engagement-lifecycle.md), [frameworks](../frameworks.md), [artifact catalog](../artifacts.md), and [glossary](../glossary.md) are the front matter this chapter reuses.

On this morning you hold every part of the job yourself: lead, data, application, product, and architecture. Palantir's original pairing named the product and stakeholder work **Echo** and the technical outcome work **Delta**. Discovery, adoption, and the executive narrative sit with Echo. The constraint, the grant, the pipeline, and the operable path sit with Delta. Arrival day asks you to occupy both seats.

## 1. Field vignette on a parallel case

You arrive at the Qasr Port Authority on a Sunday morning. The authority runs three cargo terminals, a passenger quay, and a truck gate that feeds the coastal road. Peak season is six weeks away. Two figures already circulate, and they measure different clocks.

**Container dwell** is the time a box sits after discharge, from unloading until the box leaves the terminal. The board repeats dwell. **Truck-queue time** is the time a driver waits from arrival at the coastal-road gate until the truck is admitted. Drivers repeat the queue. Both speakers can be sincere and still describe different clocks. A desk that books slots would change the queue. Dwell would stay where it is unless berth planning, yard capacity, and cargo release also change. You have measured neither clock.

The Director of Operations, Hana Al-Rashid, meets you in a glass room above the gate. The sentence is already written on a slide, dated that morning, and named as a product:

> An AI desk, live before peak season, that books truck slots, answers vessel questions, and tells every driver when to arrive.

You copy the sentence onto a private page, in the director's words, with the date and the product name attached. You mark the whole sentence as a **claim**: their sentence, or a figure they published, which you have yet to measure. A date inside a sponsor sentence is part of the claim. A product name inside a sponsor sentence is part of the claim.

The director wants the desk in every terminal. The director also wants it to decide which cargo is urgent enough to jump the queue. A vendor account manager from Harborline Systems offers a containment figure from a national logistics pilot. **Containment**, in contact-center language, is the share of conversations a bot handles without a person. The vendor says the board will repeat the figure. You write the figure beside the pilot that produced it. The pilot is a national site. Qasr is this port. A published figure remains a claim about the site that produced it until you can point at the producing file, and even then it remains their figure.

You have yet to see a berth plan, a gate log, or a policy that is **in force**: a document whose status, dates, and site make it the rule today. You have yet to speak to the planner who assigns berths, the clerk who stamps dangerous-goods papers, or the officer who owns cargo priority. You have a sponsor sentence, a date, and a room that expects you to start building.

A junior engineer opens a notebook and sketches a chat window. The sketch assumes the product name, the date, and the vendor figure. It assumes users called "every terminal." It assumes a model can grade cargo urgency.

Your first private page is shorter. Under Problem you write the director's sentence and mark it as a claim. Under Users you name people: truck drivers, gate clerks, berth planners, shipping agents, and the duty officer who owns cargo priority. "Every terminal" is reach. Under Sponsor you write Hana Al-Rashid. Under Gate you write that the first approval can ask only for the problem, the users, and the sponsor. Under Access you write that access is still unearned. A **fact** is a sentence you can point at in a file, a log, or a measurement you already hold. A **request** is what you will do next.

The director asks when the desk will be live. You answer with the work of the morning, which is arrival. Hear the ask. Separate a claim from a fact. Request the smallest useful slice of access. Keep secrets and operational papers out of a coding-assistant prompt. Interview the people who live with the gate. Stop at the open gate. Construction of the desk waits for a later morning.

## 2. Why this day exists in an FDE engagement

Week 1 of this program is foundations. The syllabus asks you to understand the role of a forward deployed engineer and the enterprise AI delivery lifecycle, and to set up an AI-assisted development environment. Those bullets are easy to hear as tool setup. In the field they are arrival work.

A product engineer builds one capability for many customers. A forward deployed engineer builds many capabilities for one customer. Palantir's original description still holds: embed, build against the client's systems, keep ordinary engineering discipline, and send field patterns back. This book treats the operating model as the subject: one client, a production outcome, and a system the client can run after you leave.

Arrival makes later movements honest. If the sponsor sentence becomes the plan, every later design inherits an untested solution. Measurement would be asked to confirm a product name. A date would be treated as evidence.

Full history on morning one is an audit and residency problem, even when the client offers it. **Residency** is where a field is allowed to be stored and processed. A five-year gate log, a dangerous-goods archive, or a production credential creates copies, retention duties, and a need-to-know the morning has yet to justify. Competence is visible. Need-to-know is a named task. The professional act is to ask for today's slice and to write the refusal of the rest.

Interviewing only the sponsor learns the org chart. The sponsor knows the board's figure, the vendor's figure, and the date. The clerk who stamps the paper knows which circular is actually used, which clock the gate uses, and which paper stays in the private cloud. People answer the question asked. They leave unspoken the constraint that would change the design unless the question reaches it. A discovery that never reaches the floor learns the org chart's version of the work.

The competency under the heaviest load today is **discover the real problem**. You stay inside identity, data, and residency constraints by asking for little and by keeping protected material out of prompts. Secondary load sits on communication: an access request an approver can grant, and interview notes a later reader can reconstruct.

The [engagement lifecycle](../00-engagement-lifecycle.md) names this first movement as arrive and earn access. Hear the ask. File a least-privilege access request. Keep secrets and patient text out of coding-assistant prompts. Interview people who live with the work. Stop at the gate you are actually in. Construction waits. The day's packet will name the gate. The lecture teaches the habit of stopping.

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
11. Read a job posting by operating model and accountability, including Delta and Echo as Palantir's original pairing.
12. Mark every number as said, counted, or measured, and keep two disagreeing documents as two accounts.
13. Explain why a coding-assistant prompt, a saved reply, a ticket, and a repository path are separate copies.

## 4. Prerequisites, and a statement that the chapter does not cover the lab steps

Read the front matter of this book once: the [preface](../00-preface.md), [how to use this book](../00-how-to-use.md), the [competency model](../00-competency-model.md), the [engagement lifecycle](../00-engagement-lifecycle.md), [frameworks](../frameworks.md), and the [artifact catalog](../artifacts.md). You need no prior Al-Waha measurement. This is the first morning. There is no earlier day.

This chapter teaches the professional idea of arrival. The student copy teaches setup, the form, the pipeline, and the two interviews. This chapter covers none of those lab steps. Commands, paste blocks, and the sentences the day's checks look for live in the student copy, which you open after this chapter. A student who has not done the lab should still be able to discover the day's constraints. A sentence that would let you skip that discovery belongs in the lab folder.

Healthcare language in the Al-Waha sections stays operational. A clinician assigns urgency. Emergency wording is handed to a human. Clinical diagnosis, urgency, and care advice stay with clinicians. Course laws are fictional. Real Saudi public institutions may appear only as background. Nothing in this chapter is legal advice.

## 5. Mental model

Hold five pictures in mind on the first morning.

**One customer, many capabilities.** Palantir's 2019 account of its engineering roles still gives the cleanest operating-model test. A **Dev**, the product software engineer, builds one capability that many customers will use. A **Delta**, the Forward Deployed Software Engineer, deploys and customizes against one customer's operation and measures success as impact on that customer's goal. The client hired you to make a named operation work. At a port that operation may include gate slots, berth questions, dangerous-goods papers, and a board chart. At a health cluster the public case names patient access: referrals, appointments, reminders, and the contact center. The sponsor may wrap those jobs in one product sentence. Your job is to unpack the jobs and to name users as people.

**The request is usually a solution.** RAND's 2024 interviews with sixty-five practitioners named misunderstanding of intent as a leading reported cause of failure. Treat that as interview evidence. The sentence that arrives is usually a proposed solution. Treat it as a hypothesis. The director's desk, the date, and the vendor figure are hypotheses. The floor, the files, and a later measurement will test them.

**Accountability is the distinction among nearby roles.** Ask who remains accountable for the client's operation after the meeting ends. A consultant often produces a one-time analysis or recommendation and can leave when the recommendation is handed over. A solutions engineer often designs how a product fits a customer, frequently beside a sales motion, and is accountable for technical fit during evaluation and launch. A staff engineer often owns a hard technical domain used by many customers and is accountable for that domain's integrity across accounts. A forward deployed engineer implements, measures, and leaves something operable, and remains accountable for the client's production outcome until the client can run it. Echo owns discovery, adoption, and the executive narrative. Delta owns the technical outcome. On this morning the student holds both seats, plus lead, data, application, product, and architecture.

**The morning has a gate.** A stage gate is a decision with required deliverables, criteria, and a committed next stage. Intake can name a problem, a set of users, and a sponsor. Intake leaves later risk unclassified, a personal-data assessment unopened, and a pilot unapproved. Naming a risk leaves the privacy assessment open. A demonstration leaves the go-live gate open. Stop at the gate you are actually in.

**A paste is a copy.** A coding assistant sees the text you provide. The prompt is one copy. The reply is a second copy. A ticket is a third. The work folder, the repository, a notebook, a log, an embedding, and a vendor's retention store are further copies. A field that was allowed to sit in a credentials folder has left that folder the moment it is pasted. The morning loop therefore includes keeping the pipeline honest: a small service whose visible job is a health check, and whose real job on day one is to reject a secret or a private paper if one is copied into submitted work.

These five pictures produce a loop. Hear the ask. Separate a claim from something you can point at. Ask for the access you need today. Keep secrets and private papers out of every copy. Talk to people who live with the work. Stop.

## 6. Decision rules and heuristics

Use these rules when the room is impatient. Each rule names the reason and the weak move.

**Rule 1. Write the sponsor sentence in their words, then mark it as a claim.** A date and a product name are part of the claim. Why: later readers must see what was asked. Weak move: paraphrase the wish into a charter and treat the paraphrase as scope.

**Rule 2. Name users as people.** "Every terminal" and "every hospital" describe reach. Why: a design that names a person can name a workflow. Weak move: write the facility list as the user list.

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

**Rule 16. A vendor retention promise leaves the client's in-force assistant-use rule standing.** Why: the client owns the constraint. Weak move: paste a private paper because the vendor says training use is off.

## 7. Technical foundations at working professional depth

This section is the chapter's textbook core. Each subsection defines the terms, teaches a method, works a distinction, and names the failure that follows if the method is skipped.

### 7.1 The role, at working depth

Palantir's 8 April 2019 account of Dev and Delta is the operating-model source this book uses. A Dev owns a platform component and makes design decisions deployed to many customers. A Delta supports one customer, deploys and customizes against that customer's problems, and measures success as impact on the customer's goal. The same page records the consulting confusion. Palantir's practitioners describe consultants as people who often produce a one-time analysis or recommendation, and they describe their own work as a long-term solution the customer can keep improving. A recommendation can be handed over. A deployed system has to keep running.

A 2 November 2020 Palantir note describes the Forward Deployed Software Engineer as an engineer who embeds, configures existing platforms, keeps ordinary engineering discipline, and sends field patterns back. The Palantir S-1 of 25 August 2020 describes the same loop: forward deployed engineers identify research opportunities in the field, and developers put those observations into platforms.

Echo, Palantir's Deployment Strategist, is the product and stakeholder counterpart. A 8 March 2022 note describes Echo work as understanding operations, designing workflows, iterating with users, and representing the work to senior client leadership. The two roles blur in practice. McGrew's Y Combinator account is consistent: Echo found the use case that mattered on the site; Delta built a path that could run. On this rehearsal morning both seats are one person.

OpenAI's Forward Deployed Engineer posting describes discovery, scoping, design, build, and production rollout, with success as adoption, workflow impact, and evaluations the customer can rerun. Anthropic's Forward Deployed Engineer posting describes shipping production applications inside customer systems and codifying patterns back. Those pages sit close to this book's test: one client, a production outcome, and a path the client can run.

Nearby titles fail that test. OpenAI's Solutions Engineer posting describes a technical expert in the sales process, with demos and proofs of concept beside deal closure. Anthropic's Applied AI Architect posting describes a pre-sales technical advisor who prototypes and travels occasionally. Both roles can write code and sit with a customer. The solutions engineer and the applied architect are accountable for fit during evaluation and adoption of a product. The forward deployed engineer is accountable for a production outcome inside the client's systems after the sale, including constraints the sale left unmentioned.

A **staff engineer** owns a hard technical domain used by many customers, and is accountable for that domain's design, reliability, and reuse. One client's gate log, residency map, and Sunday-morning floor interview sit with the forward deployed engineer.

Gergely Orosz treats 2026 postings as snapshots. Read the operating model. Ask who is accountable after the meeting, whether the work runs from discovery through production, whether the engineer embeds in the client's systems, and whether success is adoption and a rerunnable evaluation. A posting that says "forward deployed" and then lists pre-sales workshops, billable implementation tickets, or multi-customer solution architecture is describing a nearby role.

**Outcome ownership** means done is a change in the client's operation. A **gravel road**, in McGrew's language, is the rough working path shipped for this client. A **highway** is the generalized path product engineering later builds if other clients need it. Arrival day builds neither path. Arrival day decides whether you have earned the right to look.

Nabeel Qureshi's 2024 field account is color, and a warning against treating the account as a script. Onsite work captures tacit knowledge. Data access is often a negotiation with a data owner. A competent-looking engineer is often offered more access than the morning can justify. The professional response is a named slice, a named purpose, and a written refusal of the rest.

### 7.2 Claim, request, fact

The [frameworks](../frameworks.md) page states the frame you will use in interviews, approach memos, readouts, and proposals.

| Kind | What it is | What you do with it |
| --- | --- | --- |
| Claim | Their sentence, or a figure they published | Write it in their words. Leave it marked as theirs. |
| Request | What you will do next | Make it an action you can finish. |
| Fact | A sentence you can point at in a file, a log, or a measurement you hold | Cite the file. Keep the quotation exact. |

Mark every number as **said**, **counted**, or **measured**. A said number was spoken or published. A counted number is a tally from a defined set of rows. A measured number uses a named clock, instrument, or method. On day one you will mostly have said numbers. Dwell on a board slide, queue time in a driver's sentence, and a vendor containment figure are said numbers until a held file prints them.

Quotation marks belong around exact words. A paraphrase sits outside the marks and is labeled as interpretation. If you recover a reconstruction, mark the wording as a reconstruction.

A published figure remains a claim until you can point at the producing file, and even then you still mark it as their figure. Publication changes the audience. The number remains someone else's measurement until you have the method, the clock, and the file.

ODNI Intelligence Community Directive 203, *Analytic Standards*, requires a product to distinguish underlying information from the analyst's assumptions and judgments. An **assumption** is a supposition used to frame an argument. A **judgment** is a conclusion based on information, analysis, and assumptions. This course keeps claim, request, and fact. Held-file information is a candidate fact. A sponsor sentence, a vendor figure, and an interview recollection remain claims. The next action is a request. Your reading of two disagreeing documents stays labeled as yours. Keep the course words in the notes.

Two documents that disagree stay as two accounts. Write what is settled and what still needs an owner. At Qasr, a 2024 write-up and November 2024 minutes can both be real documents and still disagree about why a bot was switched off. Settled: the bot was switched off. Unsettled: which account the authority will stand behind, and who owned the pilot.

A document in force beats a wish. A draft remains a draft. Status, dates, and site decide whether a page is the rule today. A leader's preference, however recent, leaves the in-force page standing.

The failure mode is promotion. A confident sentence becomes a fact in the notes. A later designer cites the notes. The floor then has to unteach a sentence the morning never earned.

### 7.3 Stage gates

Robert Cooper's Stage-Gate idea-to-launch system treats a gate as a decision point with three parts. The team brings required **deliverables**. Gatekeepers judge those deliverables against **criteria**. The **output** is a decision: go, kill, hold, or recycle, plus an approved plan and the deliverables for the next gate. A meeting can host the decision. The decision is the gate. Readiness criteria ask whether the required work is present. A missing deliverable sends the work back. A later gate stays open until its own deliverables are present.

The Project Management Institute describes the same idea as a phase-boundary review. Before the next stage is authorized, sponsors ask whether the project may proceed, must stop, or must complete specified actions. Organizations that use gates name the stakeholders, the agenda, and the criteria. The habit this course needs is smaller and stricter: the client's in-force document names the gates. A borrowed company lifecycle, however familiar, leaves the client's list standing.

The rehearsal cluster names its gates G0 through G5. The names matter less than the habit. A gate is a required approval. Intake names the problem, the users, and the sponsor. Later gates class risk, accept a personal-data assessment, allow a limited pilot, agree go-live, and review the running system. This lecture leaves later-gate evidence to the days that hold it. The day's packet names the gate you are in.

Naming a risk tier leaves a privacy assessment open. A demonstration leaves a go-live gate open. A sponsor date leaves a gate open. Stop at the gate you are actually in. Write the gate on the private page. Leave later approvals unclaimed.

The failure mode is theater. The team holds a kickoff, writes "aligned," and starts a pilot plan. The required deliverable for the open gate was a named problem, named users, and a named sponsor. The later deliverables were never produced. The gate was a meeting.

### 7.4 Least privilege and the access request

**Least privilege** means a grant contains only the rights a named task needs, for a named duration, approved by a named person. NIST Special Publication 800-53 Revision 5 states the professional habit in control language.

**AC-6, Least Privilege**, requires only the authorized accesses necessary to accomplish assigned tasks, for users and for processes acting on behalf of users. The morning's process, including a coding assistant and a pipeline, inherits the same limit. A development credential that can read the kickoff pack stays off production secrets.

**AC-2, Account Management**, is the grant-record habit: named user, named privilege, named approver, intended use, and expiry or review when need-to-know changes. A first-morning request that names those fields can be granted. A request that omits them is a courtesy note.

**AC-16, Security and Privacy Attributes**, is taught here as far as classification. A label stays bound to the material. If a paper is classed as internal, the copies of that paper remain internal: the prompt, the ticket, the notebook, and the reply. Classification is a security attribute. It travels with the field.

Map those controls onto the [artifact catalog](../artifacts.md). The access request must contain the requester; the resource at the smallest useful grain; the purpose tied to a named task; the classification; the privilege; the duration; the approver; and what is left unrequested. Smallest useful grain means the named files or the named credential. Purpose tied to a named task means first-morning interviews and the starter pipeline. Duration means this working day, or the duration the form requires. The non-request is part of the record: full history, production secrets, later-week extracts, and private papers the morning can leave unread.

The United States HIPAA Privacy Rule uses a **minimum necessary** standard: covered entities take reasonable steps to limit use, disclosure, and requests for protected health information to the minimum needed for the purpose. That standard is a teaching analog from another jurisdiction. The rehearsal follows the client's labels and the client's form. Real Saudi public pages, cited later as background, sit outside the rehearsal's law. Nothing here is legal advice.

The request is an auditable grant record. A later approver must be able to grant or refuse from the page. Secrets and private letters stay out of the request. A persona name is the wrong requester, because the persona will hold no credential and will answer no audit. You are the requester.

The failure mode is generosity. The form asks for everything the client might later need. The approver sees today's task poorly. The audit later sees a first-morning grant that looks like a standing privilege.

### 7.5 Secrets hygiene and the coding assistant

A **secret** is a credential, key, token, or password that grants access. A **coding assistant** is a model that sees the text you provide, often on a remote service. Treat the assistant as a remote processor. The prompt, the reply, a ticket, Git history, a notebook, a log, an embedding, and vendor telemetry are separate copies. If any copy contains a secret or a private paper, the field has left the place the client allowed.

OWASP LLM02:2025 lists credentials, health records, confidential business data, and legal documents as sensitive information. Users can disclose it by putting it into the system. System-prompt instructions are an incomplete control. The control is to keep the secret out of the prompt. The OWASP Secrets Management Cheat Sheet keeps secrets in a controlled store, under least privilege, and out of source. A development credential belongs in the credentials place the client named.

Vendor pages may describe retention or training use. GitHub Copilot product and trust pages are examples. Those pages change. The client's in-force assistant-use rule governs the engagement, even when a vendor promises that prompts stay unused for training. NCSC and CISA's 27 November 2023 guidelines treat prompts, logs, and generated content as assets with sensitivity. A saved reply that repeats a forbidden paper is still a leak.

**Prompt hygiene** is the habit of deciding, before you type, whether the text may enter the assistant. Allowed material is usually code you wrote, tests, and a published rule. Forbidden material is usually identity, secrets, unpublished documents, and sample letters. If you struggle to explain why a paragraph is allowed, the paragraph stays out.

The day-one pipeline's visible job is a health check. Its real job is to reject a secret or a private paper if one is copied into submitted work. A green health check is a pipeline result. This lecture teaches the defensive habit and leaves scan internals in the lab. Read the sample paper where it sits. Leave it unpasted.

The failure mode is convenience. The engineer pastes a credential or a sample declaration so the model understands the form. The copy path then includes every place the prompt, the reply, and the saved file can travel.

### 7.6 Zones and residency

A **zone** is a place a system can run. **Residency** is where a field is allowed to be stored and processed. The rehearsal case has three places: hospital data centers, the cluster's private cloud on two sites, and a public-cloud model. Patient identifiers and other protected health information stay in the private zone. The external model is for content the client has classed as public.

The first-morning sketch method is mechanical. Copy placements from the kickoff file only. If the file places a facility in a zone, write that placement. If the file is silent, write that the placement is unknown and request the file. A sketch from memory of another client is a fiction. Invent no host and no fourth site.

Residency is larger than the prompt. Logs, traces, embeddings, backups, and vendor telemetry are copies. A cargo manifest or a referral letter remains non-public even when a public model is contracted. A published tide table or a published clinic-hours notice may be public because the client classed it as public. The contract to use a public model is permission to send public content. Operational papers stay in the private zone.

On the port parallel case the same idea appears as terminal operating systems on the quay, a private operations cloud, and a public model that may see published tide tables and public notices. A cargo manifest is an operational paper. A dangerous-goods declaration is an operational paper. Both stay off the public-notice path.

The failure mode is a pretty diagram. Three boxes appear, facilities are guessed, and a private paper is drawn toward the public model because the model is "the AI."

### 7.7 Interview craft

An interview is a tool. The other person answers the question you ask. The constraint that blocks your design appears when the question reaches it. Read the card first. The opening line is a claim. Ask about a goal written on the card. If the answer repeats the opening line, the question missed. After the answer has moved, ask what it is made of: which document, which system, which clock, which owner.

Rob Fitzpatrick's *The Mom Test*, summarized from the author's public description, gives three rules: talk about their life; ask about specific past instances; listen more than you talk. **Fluff** is always, usually, would, or might. Anchor fluff to the last time it happened. "How is business?" invites the slogan. "Walk me through the last refused booking" asks for a past instance. The walked-through Tuesday remains a claim until a held file supports it.

Nielsen Norman Group's 2020 note on **contextual inquiry**, drawing on Beyer and Holtzblatt, states the stronger method. People summarize away from the work. Watching reveals habitual steps they no longer mention. Day 01 may allow interviews and withhold the floor. Seek a past instance, a document, a system, a clock, and an owner. When the floor later opens, watch the work.

Notes need metadata: who was asked, when, and what the interview was for. Keep exact quotations. Label each line as claim, request, or fact. Record the follow-up that moved past the opening line. Record open questions with an owner. A later reader must reconstruct the conversation. An interview sentence remains a claim until a held file supports it. If the named circular is absent from today's pack, write the sentence as a claim and request the circular through the proper path. The failure mode is a pleasant conversation whose notes hold the slogan and no document, clock, or owner.

The failure mode is a pleasant conversation. The notes contain the card sentence, a paraphrase, and no document, clock, or owner. The design then proceeds on the slogan.

### 7.8 Healthcare as operations

Patient access is engineering and operations: referrals, appointments, reminders, and the contact center. A **referral** is a request from a local clinic for a hospital appointment. **Triage** is sorting how urgent a problem is. A clinician does this. The assistant leaves urgency with the clinician. A **red-flag phrase** is wording the assistant must hand to a human. Clinical urgency, diagnosis, and care advice stay with clinicians. This is an engineering constraint and a safety constraint. It is a property of the system's allowed actions. The notes in this book may say that a clinician assigns urgency. They give no care protocols.

If a sponsor sentence includes triage, write the sentence as a claim and leave clinical urgency with a clinician. Leave the gap unfilled by any invented protocol. Hand emergency wording to a human, as the in-force rule already requires.

## 8. Worked example on the parallel case

Return to Qasr Port Authority. The names, dates, figures, and documents below are invented port facts.

### Hear the ask

Hana Al-Rashid wants an AI desk, live before peak season, that books truck slots, answers vessel questions, and tells every driver when to arrive. You write that sentence under Sponsor, mark it as a claim, and keep the date and the product name inside the claim. You leave the go-live plan unwritten. You name users as people: truck drivers, gate clerks, berth planners, shipping agents, and the duty officer who owns cargo priority. "Every terminal" is reach.

Board dwell and driver queue time are said numbers on different clocks. You write both as claims. Harborline offers 81 percent containment from a 2025 national logistics pilot. You write that figure beside that pilot. You leave the vendor uninterviewed for floor constraints.

### Read the gate and the zones

The authority's delivery rule, which is in force, lists approvals in order. The first approval asks only for the problem, the users, and the sponsor. You can name those three. You hold no risk class, no personal-data assessment, and no pilot approval. You write the gate you are in.

You copy later-gate language only as a constraint already in the invented delivery rule. The rule says a named duty officer assigns cargo priority, and the desk leaves that assignment with the officer. You copy that sentence as a constraint. You write no priority grade. You write no pilot plan.

The invented zones file places Terminal North and Terminal East in the quay data centers, Terminal West in the private operations cloud, and no terminal in the public-cloud model. The public model may see published tide tables and published notices. You sketch those placements from the file. You invent no fourth terminal. You write that a cargo manifest and a dangerous-goods declaration stay in the private operations cloud. You write that logs, traces, and vendor telemetry of any later system would be copies and would inherit the same residency.

### Two accounts of the last pilot

A 2024 write-up says a previous gate bot was switched off because of a busy season and low usage. November 2024 steering minutes say there was no evaluation set, operational papers were sent to a public model, and the pilot had no named owner. The write-up attaches no minutes. You keep both accounts as two rows.

| Account | What the document says | Status this morning |
| --- | --- | --- |
| 2024 write-up | The gate bot was switched off because of a busy season and low usage. | Claim about cause. The write-up is a held file, so the sentence "the write-up says this" is a fact about the file. The cause remains their account. |
| November 2024 steering minutes | There was no evaluation set, operational papers were sent to a public model, and the pilot had no named owner. | Claim about cause and ownership. The minutes are a held file, so the sentence "the minutes say this" is a fact about the file. The cause remains their account. |
| Settled | The bot was switched off. Staff returned to the radio and the phone. | Settled across both accounts. |
| Unsettled | Which account of the stop the authority will stand behind, and who owned the pilot. | Needs an owner. |

You write the next request: ask the authority which account it will stand behind, and ask who owned the 2024 pilot. You keep both rows.

### File the access request

Today's work needs the kickoff pack and a development credential. Five years of gate logs, production secrets, and the dangerous-goods archive stay off the form. The data-protection officer offers the full archive "because you look ready." You write the refusal.

The grant record, filled for this parallel case, reads as follows.

- Requester: your own name. The berth-planning lead is a person you may interview. The lead is the wrong requester.
- Resource, smallest useful grain: the first-morning kickoff pack, named as that pack; and the development credential for the starter pipeline, named as that credential.
- Purpose, tied to a named task: first-morning interviews, the zone sketch from the kickoff, and the starter health-check pipeline.
- Classification: internal. The pack is staff material. It is unpublished operational briefing. It sits outside the public-notice class.
- Privilege: read, for the named files; use of the development credential for the starter pipeline only.
- Duration: this working day, ending at the close of the first-morning work, or the duration the form requires.
- Approver: the officer the form names.
- Left unrequested: five years of gate logs; production secrets; later-week extracts; the dangerous-goods archive; sample declarations beyond reading the sample where it sits; any write privilege on terminal systems.

An approver can grant this from the page. The non-request is visible. The compliment of the full archive is declined in writing.

### Keep the pipeline honest

The starter service answers that it is up. You add no booking. You add no chat window. You read the invented assistant-use rule. Coding assistants may be used on code you wrote, on tests, and on the published rule. Credentials, unpublished papers, and a sample dangerous-goods declaration stay out of prompts and out of the work you submit.

You read the sample declaration where it sits. You leave it unpasted in a notebook the later scan will read. You leave the development credential unpasted in a ticket. If you ask an assistant to review a function you wrote, the prompt contains that function and the published rule. If the assistant's reply is saved into the work folder, you read the reply before you submit. A reply that quotes the declaration would still be a copy of a private paper.

Harborline's retention page, if one exists, leaves the authority's assistant-use rule standing. A paste of the declaration has no allowed explanation. The declaration stays out.

### Interview two people

You interview the berth-planning lead and the data-protection officer. You leave the vendor uninterviewed for floor constraints.

**Berth-planning lead.** Session metadata: Sunday morning, first-morning discovery, purpose to learn who assigns cargo priority and where that rule is written.

The card says first: "The board already knows the dwell." That sentence is a claim. "How is business?" returns the opening line. The question missed. You write the miss. The card lists two goals: a named duty officer assigns cargo priority, and every refused booking is seen by a person. You ask who assigned cargo priority on the last refused booking. The lead says a duty officer assigned priority on Thursday. That Thursday remains a claim. The lead names Circular 14, absent from today's pack, so that sentence remains a claim. You add a fact from the delivery rule you already hold: a named duty officer assigns priority. You request Circular 14 through the proper path.

Extract, labeled:

- Claim, quotation: "The board already knows the dwell."
- Claim, interview: the lead said a duty officer assigned priority on Thursday. No gate log is held.
- Claim, interview: the lead named Circular 14. The circular is absent from today's pack.
- Fact, file: the in-force delivery rule says a named duty officer assigns cargo priority.
- Request: obtain Circular 14. Write no priority grade.

**Data-protection officer.** Session metadata: Sunday morning, first-morning discovery, purpose to learn where operational papers may travel.

The card says first: "Operational papers need care." You ask the goal on the card: operational papers and training data stay in the private cloud. The officer mentions an unsigned ruling absent from today's pack, so that sentence stays a claim. The officer recalls a 2024 paper sent to a public model. That recollection remains a claim. The November 2024 minutes you already hold say operational papers were sent to a public model. Cite the minutes as a held file, and keep the recollection as a separate claim. You add a fact from the assistant-use rule: credentials, unpublished papers, and the sample declaration stay out of prompts and the repository. You request that the sample stay out of any prompt while the ruling is unsigned.

The notes keep quotations apart from interpretation. A later reader can see the missed question, the question that used a goal on the card, the claim, the fact from a held file, and the next request.

### Stop

You have named the problem as a claim, named the users, named the sponsor, filed a small grant, kept the pipeline free of secrets and private papers, and interviewed two people. You have chosen no model. You have promised no live desk before peak season. You stop at the gate you are in.

## 9. Judgment under client constraints

Clients constrain the first morning in ordinary ways. Judgment is the decision you make when the constraint and the professional habit pull apart.

**Time.** Peak season, Ramadan hours, a board date, or a ministerial visit will be offered as a reason to skip discovery. A date is a sequencing constraint. It sequences the work. Write the date on the private page as part of the claim. Leave the gate open. The date supplies no evidence that the sponsor sentence is the problem.

**Access.** The client may offer the full archive because you look competent. An oversized grant offered as a compliment remains an oversized grant. Accepting the archive on day one creates a residency and audit problem the morning has yet to justify. Ask for the slice. Write what you requested. Write what you refused.

**Vendors.** A vendor in the room will offer a figure from another site. Keep the figure attached to the site that produced it. A national-pilot figure stays attached to that pilot. The board may later ask for a local measurement. The morning leaves that measurement for a later day.

**Politeness.** People answer the question you ask. A friendly interview that never leaves the opening line feels productive and teaches the slogan. Ask the goal on the card. Write the miss if the first question failed. Courtesy includes a useful question.

**Healthcare.** If the client is a health cluster, clinical urgency stays with a clinician. Refuse a sponsor wish that the assistant set urgency. Leave care protocols unwritten. Hand emergency wording to a human, as the in-force rule already requires.

**Law.** Course laws are fictional. Real Saudi public context, including published data-protection and AI-ethics material, may appear only as background. Nothing in this chapter is legal advice. The rule you follow on the engagement is the document the client has issued and that is in force.

**Assistants.** Coding assistants are allowed when the client says so. They are a tool under the client's rule. Keep secrets out. If you struggle to explain why a paragraph is allowed in the prompt, the paragraph stays out. A saved reply is submitted work.

Judgment this morning is mostly visible refusal, written into an artifact. Refuse to treat the wish as the plan. Refuse the oversized grant. Refuse to paste the private paper. Refuse to build. Refuse to close a gate you have yet to reach. Each refusal is a professional act, and each one should be visible on a page a later reader can use.

## 10. How this appears in Al-Waha, as questions, using only already-released facts

The rehearsal client is the Al-Waha Health Cluster, a fictional health system in Saudi Arabia. Everyone in the case is invented. Nothing here is a patient's record or a protocol for care. The engagement opens on 10 January 2027. The cluster runs three hospitals, a diabetes and eye center, and about 24 primary health care centers. Some of those centers are in villages about 200 km from the nearest hospital. The cluster books outpatient care across about 15 specialties. The weekend is Friday and Saturday. A few weeks after the four rehearsal weeks, Ramadan begins, and the cluster will change its clinic hours.

A zone is a place a system can run. The already-released case names three places: hospital data centers, the cluster's private cloud on two sites, and one contracted public-cloud model. Classification labels already released for this morning include `public`, `internal`, and `phi`. Triage is clinician-owned. Patient access means referrals, appointments, reminders, and the contact center.

This section asks questions. It answers none of them. Use only facts already public on this first morning. Invent no counts, hashes, wait figures, prices, or scores. The day's student copy will put the kickoff files in front of you. Read them there.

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

Write your expected decision in a private note. Write no Al-Waha answer. You have yet to hold the files. The lab is where the files, the form, the pipeline, and the two interviews become your work.

## 11. Failure modes of weak FDE work, generic, not the day's hidden trap

These failures are generic. They appear on ports, permit desks, insurers, and health clusters. They are a poor map of any hidden trap. For each failure, a later reader can see the damage in the artifact.

**The sponsor sentence becomes the plan.** The engineer repeats the wish, adds a date, and starts a prototype. Discovery waits until the prototype needs a defense. A later reader sees the sponsor sentence copied into a plan, with the date treated as a commitment and the product name treated as scope. The private page left the sentence unmarked as a claim.

**The org chart is treated as the floor.** The engineer interviews the sponsor and the vendor. The clerk who stamps the paper is never asked. The constraint that would change the design stays unspoken. A later reader sees notes that interview only the sponsor and the vendor, and sees a vendor figure copied without the site that produced it.

**The opening line is treated as the interview.** Notes contain the card sentence and a paraphrase. No follow-up moved the conversation. A later reader sees quotation marks around a paraphrase, and no document, clock, or owner.

**A claim is written as a fact.** A confident sentence from a leader, or a figure from another site, is copied into a design with no file citation. A later reader sees a said number with no clock.

**The access request asks for everything.** Full history, production credentials, and later extracts sit on the first form. A persona is named as the requester. A later reader sees no non-request. An approver needs a meeting about the whole estate before granting the form.

**Secrets or private papers enter a prompt.** The engineer pastes a credential or a sample letter so the assistant can "understand the domain." A later reader sees the secret or the private paper in a prompt, a ticket, or a saved reply. The leak remains even if the reply looks helpful.

**Two disagreeing documents are collapsed.** The later write-up replaces the minutes. A wish overrides a document in force. In a health setting, that failure includes letting a model grade urgency. A later reader sees no unsettled owner.

**The first morning becomes a build.** A chat window appears before the gate, the grant, and the interviews. Zones are sketched from memory. The notes live in the engineer's head. A later reader sees a zone sketch that names a host the kickoff left unplaced.

Junior work arrives with opinions before learning the environment, takes the requested solution as the problem, and treats a happy sponsor as the outcome. Arrival day starts the opposite habits: claim versus fact, least privilege, interview craft, secrets hygiene, and a stop at the open gate. The competency model names the junior pattern. The artifact shows it.

## 12. Field checklist

Use this list on a first morning. It is a habit list. The lab script lives in the student copy.

- Write the sponsor sentence in their words. Mark it as a claim. Keep the date and the product name inside the claim.
- Name the sponsor, the users as people, and the open gate.
- Mark every number as said, counted, or measured.
- Sketch zones only from the kickoff file. Keep two historical accounts separate.
- File a least-privilege access request in your own name. Name what you are requesting. Write the non-request.
- Keep secrets and private papers out of prompts, tickets, saved replies, and the repository. Treat a saved assistant reply as submitted work.
- Leave the starter pipeline as a health check. Add no product feature.
- Interview with questions that use the goals on the cards. If the opening line returns, change the question. Seek a past instance, a document, a system, a clock, and an owner.
- Write notes with metadata, exact quotations, and labels for claim, request, and fact.
- Add a fact from a file you already hold. Write the next request.
- Name the gate you are in. Stop. Choose no model. In a health setting, leave clinical urgency with a clinician.

## 13. Artifact standard for the written piece that day produces

Today produces two written pieces. The [artifact catalog](../artifacts.md) is the bar. An approver and a later interviewer are the two readers who matter.

### Access request

The purpose is an auditable grant record. A later approver must be able to grant or refuse from the page. Read the page as that approver would.

The approver reads eight questions. Who asked, as a named human? What resource, at the named grain? Why today, as a named task? What classification stays bound to the material? What privilege does the task need? How long does the grant last? Who approves? What was refused? A persona name, "all operational data," and a missing non-request fail that reading.

On this first morning the day's form may show a shorter set of labels. Fill every label the form shows. Keep duration, approver, and the explicit non-request where the form allows. Name yourself as the requester. Keep secrets and private letters out of the request. Traceability is who asked, who approved, and when the grant expires.

NIST AC-2 and AC-6 sit under this page. The approver is performing account management and least privilege. Your job is to make that performance possible from the page alone.

### Interview notes

The purpose is a discovery record a later reader can reconstruct. Read the page as that later interviewer would.

Who, when, and for what purpose? Session metadata comes first. Without it, the quotations float.

What were the exact words? Quotation marks hold exact words. Paraphrase sits outside the marks and is labeled as interpretation.

What is claim, request, and fact? A leader's sentence remains a claim. A sentence you can point at in a held file may be labeled as a fact, with the file named.

Which follow-up moved past the opening line? The later reader needs to see the miss and the repair. A page that stops at the opening line is a transcript of a slogan.

Which questions remain open, and who owns them? An open question with no owner is a wish.

The notes keep a leader's sentence marked as a claim. Traceability is who was asked, when, and what the interview was for.

Across both artifacts, reviewers look for evidence separated from claims, a decision with the refused options, named non-goals, a handover that stands without the author, and a source for every number, quote, and gate. On day one the decision is often a refusal: refuse the oversized grant, refuse to treat the wish as the plan, refuse to build. Write the refusal. A later reader who sees no refusal will assume the generous path was taken.

## 14. Bridge into that day's `Student_Copy`

Read this chapter first. After this chapter, open `Version 02/Week 01/Day 01/Student_Copy`. Start with `00-background.md`, then follow the numbered chapters in order. The student copy is the lesson for the lab. This chapter is the theory layer beside it. Look for no lab steps here.

The student copy will tell you how to set up, how to read the kickoff, how to fill the access form, how to keep the pipeline green, and how to run the two interviews. Follow those chapters. Open `Solution_Copy` only when the finish chapter says the day is done. Leave `problem_simulation/build` closed.

Today you are one person, and you hold every part of the job. The lead files the access request. The data and application parts decide what may enter a prompt and keep the pipeline honest. The product part chooses questions. The architect sketches the three zones from the kickoff only. Echo work is the discovery, the interviews, and the honest narrative of what is still a claim. Delta work is the constraint, the grant, the pipeline, and the stop. Construction of the assistant waits.

When the checks pass, return to the review questions below and to the Monday transfer prompt. The transfer prompt is about your own organization. It uses no Al-Waha names.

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

### Monday transfer prompt

Think of a real organization you know: a ministry desk, a hospital access office, a port, a municipality, a bank operations floor. Use no Al-Waha names.

Write one page.

- Copy a sponsor-like sentence you have actually heard, or a close reconstruction marked as reconstruction. Mark it as a claim.
- Name the users as people.
- Name the smallest access grant a first morning could justify, and name what you would refuse to request.
- Write two interview questions that use a goal the floor already cares about. Avoid a question that invites the opening slogan.
- Name one document that would beat a leader's wish if the two disagreed.
- Name one secret or private paper that must stay out of a coding-assistant prompt.
- Name the gate you would actually be in, and one approval you would refuse to pretend had closed.

Bring the page to the next teaching morning. Bring no Al-Waha answers.

### Further reading

Summaries only. Job pages date quickly. Course laws stay fictional. Saudi pages are background. Nothing here is legal advice.

- Palantir, Dev versus Delta, 8 April 2019. One capability, many customers; one customer, many capabilities. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- Palantir FDSE day-in-the-life, 2 November 2020. Embed, configure, keep engineering discipline, send field patterns back. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1
- Palantir Deployment Strategist day-in-the-life, 8 March 2022. Echo is the product and stakeholder counterpart. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-deployment-strategist-951cb59a5a96
- Palantir S-1, 25 August 2020. Field observations become platform work. https://www.sec.gov/Archives/edgar/data/1321655/000119312520230013/d904406ds1.htm
- Palantir FDSE posting, snapshot. https://jobs.lever.co/palantir/7ea66860-ae93-4139-9388-b7284cb33f37
- OpenAI FDE posting. Discovery through production; adoption, workflow impact, rerunnable evaluations. https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/
- OpenAI Solutions Engineer posting. Technical expert in the sales process. https://openai.com/careers/solutions-engineer-ads-solutions-nyc-san-francisco/
- Anthropic FDE posting. Ship inside customer systems; codify patterns back. https://job-boards.greenhouse.io/anthropic/jobs/5423029008-28
- Anthropic Applied AI Architect posting. Pre-sales technical advisor. https://job-boards.greenhouse.io/anthropic/jobs/5192805008
- Bob McGrew, Y Combinator FDE playbook. Gravel road, then highway. https://www.ycombinator.com/library/Mt-the-fde-playbook-for-ai-startups-with-bob-mcgrew
- Nabeel Qureshi, Reflections on Palantir, 15 October 2024. Tacit knowledge; data access as negotiation. https://nabeelqu.co/reflections-on-palantir
- Gergely Orosz, Pragmatic Engineer, on title drift. Treat 2026 postings as snapshots. https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers
- RAND RR-A2680-1, 2024. Practitioner interviews; misunderstood intent. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- ODNI ICD 203. Information, assumptions, judgments. Keep the course words. https://www.dni.gov/files/documents/ICD/ICD-203.pdf
- NIST SP 800-53 Rev. 5. https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- NIST SP 800-53 Rev. 5 PDF. AC-2, AC-6, AC-3, AC-16. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- HHS HIPAA minimum necessary. US teaching analog only. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html
- Rob Fitzpatrick, The Mom Test, author site. Past instances; their life; listen. https://robfitz.com/
- NN/g, Contextual Inquiry, 6 December 2020. Watch the work. https://www.nngroup.com/articles/contextual-inquiry/
- Beyer and Holtzblatt, CHI 1995. Apprenticeship model. https://dl.acm.org/doi/10.1145/203356.203365
- OWASP LLM Top 10 2025. https://genai.owasp.org/llm-top-10/
- OWASP LLM02:2025. Sensitive-information disclosure. https://genai.owasp.org/llmrisk/llm02:2025-sensitive-information-disclosure/
- OWASP Secrets Management Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- GitHub Copilot. Vendor terms change; the client rule governs. https://github.com/features/copilot
- GitHub Trust Center. https://github.com/trust-center
- NCSC and CISA secure AI guidelines, 27 November 2023. https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development
- Cooper, Stage-Gate idea-to-launch. https://onlinelibrary.wiley.com/doi/full/10.1002/9781444316568.wiem05014
- Cooper, Latest View on Stage-Gate, 2015. http://bobcooper.ca/images/files/articles/2/2-2-The-Latest-View-on-Stage-Gate.pdf
- PMI stage-gate reviews. https://www.pmi.org/learning/library/skilled-management-life-cycle-reviews-8230
- NIST AI RMF 1.0. Day-one Map: purpose, users, context. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10
- NIST AI RMF PDF. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- SDAIA PDPL, English PDF. Background only. https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf
- SDAIA AI Ethics Principles. Background only. https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf
- NDMO standards. Background only. https://sdaia.gov.sa/ndmo/Files/PoliciesEn001.pdf

Reread [frameworks](../frameworks.md) and the [artifact catalog](../artifacts.md). Tomorrow's chapter, [Week 1 Day 02](<Day 02.md>), begins when the leaders' numbers arrive.
