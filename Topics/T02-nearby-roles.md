# T02 — Nearby roles

This topic is about **nearby roles**: skilled jobs that sit beside a forward deployed engineer and are often mistaken for the same job. The decision it trains is: after the meeting ends, who remains accountable for the client's production outcome, and who owns the running system. What to do is read accountability. What to refuse is treating a title, a demo, a recommendation, or a closed statement of work as proof that the running system has an owner. Evidence that would change the decision is a named person who can operate, repair, and stand behind the system after the visitors leave.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **forward deployed engineer** embeds with one client, owns a production outcome, and leaves something the client can run. That sentence, from [T01](T01-forward-deployed-engineer.md), is the operating model. This topic trains the reading that protects it.

Nearby roles share rooms, tools, and vocabulary with that operating model. A **product engineer** builds one capability for many customers. A **consultant** analyzes and recommends. A **solutions engineer** designs how a product fits a customer, often beside a sales motion. A **customer engineer** often helps the customer decide, then hands delivery to an implementation team. A **deployment strategist** is the product and stakeholder counterpart to the forward deployed engineer in Palantir's original pairing. **Professional services** delivers billable work, often to a written specification. Each of those jobs can be honest, skilled, and necessary. Each of them can also appear under a 2026 title that says "forward deployed."

The decision this topic trains is a reading of **accountability after the meeting**. Ask who remains responsible for the client's operation when the demo is over, the sale is closed, the recommendation is handed over, or the statement of work is marked complete. Ask **who owns the running system** on an ordinary Tuesday: who is paged, who can restore service, who can explain a wrong status, and who the clerk calls when the path fails. If those answers sit with a nearby role, the room is describing nearby work. If those answers sit with a person who will leave, and with nobody who can run the system, the engagement has a hole.

A title is a snapshot. The operating model is the subject. Nearby roles are a different job. They become a lesser job only when someone pretends they already own a production outcome they will not remain with.

## 2. Why an FDE needs it

A forward deployed engineer spends the engagement in rooms that already contain nearby roles: a sponsor with a product sentence, a vendor with a demo, a consultant with last year's recommendation, a customer engineer with a proof, professional services with a statement of work, and a product engineer with a multi-customer capability. If those seats are collapsed, three failures follow. The engineer copies a nearby motion and the operation stays where it was. After a successful meeting, nobody can name who owns the running system. Handover leaves a path only the engineer can operate, or a path the client cannot run.

Week 1 of this program asks the student to understand the role. That understanding is incomplete if it stops at the forward deployed engineer's own sentence. The student also has to read the other people in the room, and the 2026 postings that reuse the fashionable words. OpenAI's public FDE description treats success as adoption, workflow impact, and evaluations the customer can rerun. Nearby postings often stop at a technical win, a handoff, or a billed specification. Read the accountability.

The competency under load is communication to operators and executives, with a secondary load on leaving artifacts the client can run. An executive needs to hear who owns the outcome. An operator needs to hear who owns the running system. A later reader of the engagement file needs both names.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define product engineer, consultant, solutions engineer, customer engineer, deployment strategist, and professional services, using the course meanings.
2. Apply the accountability-after-the-meeting test to a person, a posting, a statement of work, and a kickoff room.
3. Name who owns the running system, and distinguish that ownership from who recommended, who demonstrated, who sold, and who billed.
4. Read a 2026 posting that says "forward deployed" and decide whether the operating model is this book's test or a nearby role.
5. Explain Palantir's Delta and Echo pairing, and say which seat owns discovery and adoption and which seat owns the technical outcome.
6. Separate a technical win, a proof, a recommendation, a closed specification, and a production outcome the client can run.
7. Write a role-and-accountability page that a later reader can use without the author.
8. Refuse to treat a nearby role as the forward deployed engineer, and refuse to treat the forward deployed engineer as a permanent owner of a system the client should run.

## 4. Prerequisites

Read [T01 — What a forward deployed engineer is](T01-forward-deployed-engineer.md) first. T01 states the operating model: one client, a production outcome, and a system the client can run. This topic assumes that model and trains the nearby-role reading around it.

You also need the course words in the [glossary](glossary.md). A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **stage gate** is a required approval on the path from idea to go-live. **Outcome ownership** means done is a change in the client's operation. A **field pattern** is a reusable lesson sent back so the next engagement starts further ahead.

No lab file is required to read this topic. Course lookup is named in section 14.

## 5. Mental model

Hold five pictures.

**Accountability after the meeting.** A meeting can produce a recommendation, a demo, a proof, a signed order, or a closed ticket. Those products can be valuable. They are incomplete as a test of the forward deployed role. The test starts when the visitors stand up. Who is still responsible if the client's Tuesday operation fails? Who has to return? Who can leave?

**Who owns the running system.** A running system has operators, a restore path, a named on-call person, and a clerk who knows whom to call. Ownership of that system is an operational fact. Authorship of a slide, a demo, or a statement of work is a different fact. On a healthy engagement the client eventually owns the running system. During the engagement the forward deployed engineer remains accountable for the production outcome until that client ownership is real. A nearby role often owns a different object: a recommendation, a fit design, a proof, a specification, or a platform capability.

**One customer, many capabilities, beside one capability, many customers.** Palantir's 8 April 2019 account still gives the cleanest split. A product engineer, called a Dev in that account, owns a platform component deployed to many customers. A forward deployed engineer, called a Delta, supports one customer and measures success as impact on that customer's goal. The gravel road is the rough working path for this client. The highway is the later generalization other clients also need. Product engineering builds the highway. Field work that never sends a pattern home is a services engagement.

**Delta and Echo.** Palantir's original pairing named two seats. Delta is the Forward Deployed Software Engineer: technical outcome, configuration, engineering discipline in the field. Echo is the Deployment Strategist: discovery, workflow, adoption, and the executive narrative. The 8 March 2022 account states that both roles mix product, engineering, and strategy. The pairing still supplies the vocabulary. One person may hold both seats. Either way, someone still owns the running technical system, and someone still owns adoption and the stakeholder narrative.

**Nearby is a different job.** A consultant can write a recommendation the client later ignores, and still have done consultant work well. A solutions engineer can design a fit and still leave implementation to another team. A customer engineer can run a proof and hand the delivery plan onward. Professional services can complete a specification with care. A product engineer can ship a capability many customers use. The forward deployed test asks a further question: after those jobs have done their work, who remains accountable for this client's production outcome, and who owns the running system?

These five pictures produce a reading habit. Hear the title. Read the object each person owns. Ask what happens after the meeting. Name the owner of the running system. Write the names.

## 6. Decision rules

Use these rules when a title, a posting, or a room is ambiguous. Each rule names the reason and the weak move.

**Rule 1. Read accountability after the meeting before you trust the title.** A 2026 posting can say "forward deployed" and still describe pre-sales, billable implementation, or multi-customer solution architecture. Why: the title has drifted. Weak move: treat the two fashionable words as proof of production accountability.

**Rule 2. Name the object each person owns.** A recommendation, a fit design, a proof, a specification, a platform capability, and a running system are different objects. Why: ownership of one object is a poor substitute for ownership of another. Weak move: write "the team owns delivery" and leave the object unnamed.

**Rule 3. Ask who owns the running system on an ordinary Tuesday.** Name the person who is paged, the person who can restore service, and the person the clerk calls. Why: a demo owner and a Tuesday owner are often different people. Weak move: treat the person who presented the demo as the owner of production.

**Rule 4. A recommendation can be handed over. A deployed system has to keep running.** Palantir's 2019 Delta account makes that distinction in public. Why: consultant work ends at a product the client can accept or ignore. Weak move: leave a slide and call the operation changed.

**Rule 5. A technical win is a sales-cycle result.** A solutions engineer or a customer engineer may design the fit, run a proof, and help the customer decide. Why: the sale, or the decision to proceed, is a real milestone. Weak move: treat the technical win as go-live, or as evidence that the client can run the system.

**Rule 6. A handoff of the delivery plan is a nearby-role marker.** Google Cloud's public Customer Engineer language, read as a dated snapshot, includes transitioning the final delivery plan to implementation teams. Why: the handoff sentence names where accountability moves. Weak move: ignore the handoff because the same person also wrote prototype code.

**Rule 7. Billable work completed to specification can be professional services of high quality.** Read the commercial sentence. Then read whether accountability ends at the statement of work. Why: a specification can omit a constraint the floor still lives with. Weak move: treat a closed statement of work as a changed operation, or treat billable work as automatically dishonest.

**Rule 8. A product engineer owns a capability used by many customers.** A missing platform feature may later become highway work. Why: one client's gravel road is a poor place to pretend the platform already exists. Weak move: ask the product engineer to become the Tuesday owner of one insurer's desk, or hard-wire a one-client path and call it the platform.

**Rule 9. Deployment strategist work is counterpart work.** Discovery, workflow, adoption, and the executive narrative sit with Echo in Palantir's pairing. Why: a running system nobody adopts is an unused system. Weak move: treat Echo as a substitute for Delta, or treat Delta as a substitute for the floor's adoption.

**Rule 10. The client owns the running system after a real handover.** The forward deployed engineer remains accountable until the client can operate, repair, and evaluate the path. Why: outcome ownership includes leaving something operable. Weak move: remain the permanent owner, or leave before a named client owner exists.

**Rule 11. Nearby roles can share the room.** Name each seat. Write what each seat will still own next month. Why: a kickoff that collapses every visitor into "the vendor" hides the later hole. Weak move: interview only the sponsor and treat every other visitor as interchangeable.

**Rule 12. Evidence that would change a nearby-role reading is a production path the client can run, with a named owner.** A longer title, a larger demo, or a warmer sponsor sentence leaves the reading unchanged. Why: the decision is accountability. Weak move: reopen the role question because the meeting felt successful.

## 7. Foundations at working depth

### 7.1 The forward deployed test, restated for nearby reading

T01 states the operating model. This section restates only the slice needed to read nearby roles.

T01 already holds Palantir's field loop, OpenAI's production test, and the **deployment gap**. Nearby-role reading uses one extra habit: a demo, a proof, or a recommendation can look like progress and still leave Tuesday unnamed. Published vendor percentages remain the vendor's claims.

This book's test, used on nearby roles, is five questions.

1. Who remains accountable for the client's production outcome after the meeting, the sale, or the statement of work ends?
2. Does the work run from discovery through a system the client can operate?
3. Does the engineer work inside the client's systems, constraints, and floor?
4. Is success adoption, a moved operational outcome, and an evaluation the client can rerun?
5. Does the work send a field pattern back so the next engagement starts further ahead?

If the title says "forward deployed" and the answers sit with pre-sales, billable implementation, or multi-customer solution architecture, the posting is describing a nearby role.

### 7.2 Product engineer

A **product engineer** builds one capability for many customers. Palantir's 2019 account calls this seat Dev: a person on a team that owns a platform component from end to end, making design and architecture decisions that will be deployed to many customers for many use cases. Success is a capability other deployments can use. Tuesday ownership usually sits with the product's own operations, support, and on-call path, serving many tenants.

The two seats need each other. Field work discovers a missing capability. Product engineering decides whether that capability belongs on the highway. Palantir's 2020 S-1 states the field-to-platform loop. An engagement that delights one account and sends nothing home is a services engagement. Hard-wiring one client's exception into the platform, without a shared pattern, is gravel-road work under a highway title.

The nearby-role failure is substitution: a sponsor asks the product team to sit on one claims floor until the desk works. The product engineer can advise or ship a missing capability. Local Tuesday ownership still needs a named client operator.

### 7.3 Consultant

A **consultant** is hired to analyze and recommend. The recommendation can be handed over. A deployed system has to keep running. Palantir's 2019 account records Deltas making that distinction: consultants generally create a one-time analysis, recommendation, or solution, while the field team works with the customer to build a longer-term path the customer can keep improving.

Consultant work has a professional standard of its own. A good recommendation names the problem, the evidence, the options, the refused options, and the owner who must decide. A weak recommendation copies the sponsor sentence and adds a date. Either way, the consultant's accountability often ends when the recommendation is delivered, unless the contract says otherwise. The running system, if one already exists, remains with the client's operators. If no system exists, the recommendation does not create one.

The nearby-role failure is a field title used for consultant work: interview, recommend, leave. The clerks still stamp the same files. Outcome ownership has not started.

### 7.4 Solutions engineer

A **solutions engineer** designs how a product fits a customer, often beside a sales or customer-success motion. OpenAI's public Solutions Engineer posting, read as a dated snapshot, describes a technical expert in the sales process: demos and proofs beside deal closure. Anthropic's Applied AI Architect posting sits in the same nearby family: a pre-sales technical advisor, prototypes, and occasional travel. Those pages date quickly. Re-read the live posting.

A solutions engineer can write code, sit with a customer, and understand a workflow. The commercial object is often the fit. Success is often a technical win or a customer who can decide. Implementation, production operation, and Tuesday ownership frequently sit with another team, or with the customer after purchase.

The nearby-role failure is a demo that travels further than the production path. A solutions engineer who is honest about the demo's limits is doing the job. A forward deployed engineer who treats the demo as the outcome is doing nearby work under a field title.

### 7.5 Customer engineer

A **customer engineer** often helps the customer decide, runs a proof, and hands delivery to an implementation team. The course glossary uses that meaning. Google Cloud's public postings, checked as snapshots in December 2026 for the Week 1 Day 01 companion, make the contrast concrete.

The GenAI FDE posting described an embedded builder who codes, debugs, and jointly ships inside the customer's environment, then sends field insights back. The Platform Customer Engineer posting described proofs, a technical win, and transition of the final delivery plan to implementation teams. Job pages date quickly. The teaching point is the handoff sentence.

A customer engineer and a forward deployed engineer can both sit with a customer and write code. Accountability after the meeting is the distinction. If the customer engineer transitions the delivery plan and leaves, the implementation team and later the client inherit the running system. If nobody inherits it, the proof has no Tuesday owner.

Bloomberry's analysis of 1,000 postings titled "forward deployed engineer," updated 25 January 2026, reported that companies used the title for more than one job, including a sales-engineer pattern that often hands off to implementation teams. Treat those percentages as a snapshot. They warn about title drift.

### 7.6 Deployment strategist

A **deployment strategist** is the product and stakeholder counterpart to the forward deployed engineer in Palantir's original pairing. Internally the seat is called Echo. Palantir's 8 March 2022 account describes understanding operations, designing workflows, iterating with users, managing relationships and timelines, and representing the company with senior leadership. Some Deployment Strategists code all day; others rarely touch code. The pairing remains readable: Delta owns the technical outcome; Echo owns discovery, adoption, and the executive narrative.

A deployment strategist is nearby because the work sits on the same client and can be mistaken for the whole field job. A strong Echo makes the floor's workflow visible, keeps the sponsor's sentence marked as a claim, and asks whether users can adopt the path. Echo still needs a running system with a technical owner. Delta still needs adoption. On this program's first morning the student holds both seats.

The nearby-role failure is a stakeholder narrative with no running system, or a running system with no adoption owner. Either hole leaves Tuesday uncovered.

### 7.7 Professional services

**Professional services** delivers billable work, often against a statement of work and a written specification. The work can include configuration, integration, training, and a go-live checklist. The commercial clock is hours, milestones, and acceptance against the specification. A professional-services team can be careful, senior, and trusted by the client.

The nearby-role test is the commercial sentence plus the accountability sentence. A Databricks Forward Deployed Engineer posting, a December 2026 snapshot in the Day 01 companion, used production language and also stated that FDEs are billable and complete projects according to specification. Billable specification work can be honest professional services. This book's test asks whether accountability continues for a production outcome the client can run, including constraints a specification left unmentioned.

A specification is a claim about intended work. The floor's circular, the clerk's clock, and the adjuster's owned decision can sit outside the specification. Professional services that stops when the specification is accepted has completed its contract. The running system still needs an owner. If the client cannot operate the path, acceptance of the specification is a commercial event. The operation has a remaining hole.

### 7.8 Who owns the running system

Ownership of the running system is a set of named duties.

| Duty | Question a later reader asks |
| --- | --- |
| Operate | Who starts, stops, and watches the path on an ordinary day? |
| Restore | Who is paged when the path fails, and who can bring it back? |
| Explain | Who can say why a status, a refusal, or a booking happened? |
| Change | Who may alter a rule, a prompt, a mapping, or a credential? |
| Evaluate | Who can rerun the evaluation the client was promised? |
| Adopt | Who owns training, floor feedback, and the decision to keep using the path? |

During an FDE engagement, the forward deployed engineer remains accountable for the production outcome and works until those duties can sit with named client people, with a vendor operations path the client has actually contracted, or with a mixed model the client can describe. A consultant rarely holds those duties. A solutions engineer rarely holds them after the sale. A customer engineer often hands them on. Professional services may hold them only for the contracted window. A product engineer holds them for the platform, across customers, and rarely for one client's local desk. A deployment strategist often holds adoption and the narrative, and still needs a technical owner beside that work.

The client is the eventual owner. A forward deployed engineer who remains the only person who can restore the path has failed handover, even if the title was correct.

### 7.9 Reading a 2026 posting

Gergely Orosz, writing in The Pragmatic Engineer, has treated the FDE title as a moving snapshot and reported later drift toward sales engineering, solutions architecture, and consulting. Treat those essays as public warning. The catalog in the Week 1 Day 01 expert companion is the dated reading exercise. Re-read live pages.

Read a posting in the five-question order in section 7.1. Then read the commercial sentences: quota, billable hours, specification, handoff to implementation, pre-sales, prototype. Then decide. Nearby roles can be the right hire for the work they actually describe. The failure is self-describing as a forward deployed engineer when the accountability sits elsewhere.

Scale AI's Frontier Agents Engineer posting sat closer to this book's test in that catalog: production systems inside customer environments, human oversight, and reusable patterns. A posting remains a claim about a job. The client's outcome still judges the work.

## 8. Worked example on a parallel case

The case below is invented. Names, dates, documents, and figures belong to a fictional insurer. T01 uses a municipal permit desk. This topic uses a claims intake queue.

### The room

You arrive at **Wadi Mutual**, a regulated insurer, on a Sunday morning. The firm runs a central claims intake desk, two regional intake counters, and a field-adjuster team. Renewal season is eight weeks away. The Director of Claims, Nadia Farouk, has already written a sentence on a slide:

> An AI claims desk, live before renewal season, that answers policyholder questions, books adjuster visits, and flags incomplete claims.

You copy the sentence, mark it as a claim, and leave the date and the product name inside the claim. You unpack three jobs: answer a policyholder question, book an adjuster visit, and flag an incomplete claim. A fourth wish, that the desk decide which claim is urgent enough to jump the queue, stays beside the list. The insurer's in-force claims rule leaves coverage and urgency with a named duty adjuster.

The room also contains nearby roles.

- **Maha, consultant.** Last year her firm delivered a recommendation titled "Digitize the claims journey." The recommendation is on the table. It names a portal, a chatbot, and a renewal-season date. It names no running system and no Tuesday owner.
- **Idris, solutions engineer, Claimline Systems.** He can demonstrate a claims assistant on sample files. His success this month is a technical win: the insurer decides that Claimline can fit.
- **Lina, customer engineer, a cloud vendor.** She offers a two-week proof on public notices and a sample workflow. Her posting language, which she describes openly, includes a technical win and a handoff of the delivery plan to an implementation team.
- **Samir, professional-services lead.** He holds a draft statement of work: configure the licensed platform, load the published document checklist, train four clerks, and accept against a specification. Hours are billable. Acceptance is against the specification.
- **Hana, product engineer, Claimline.** She owns the visit-booking capability used by many insurers. She can say what the platform already does for every tenant. She cannot sit as Wadi Mutual's Tuesday operator.
- **Karim, insurer IT operations.** He currently owns the overnight batch that prints the next day's adjuster list. He is the only person in the room who already operates a running claims system.
- **You, holding Delta and Echo for this morning.** You have yet to earn access. You have yet to interview the clerk who stamps incomplete files.

### What each person can honestly own after the meeting

You write a private page. For each person you name the object they own, when their accountability ends, and whether they own the running system.

| Person | Object they can own | After the meeting | Running system? |
| --- | --- | --- | --- |
| Maha, consultant | The 2025 recommendation, and any new recommendation she is asked to write | Accountability ends when the recommendation is delivered, unless a new contract says otherwise | The recommendation is a document. Karim still owns the overnight batch. |
| Idris, solutions engineer | The fit: whether Claimline can sit in Wadi Mutual's constraints | Accountability for the technical win ends when the insurer decides, or when the sales cycle closes | A demo environment is a running system of a kind. It is the vendor's demo, on sample files. |
| Lina, customer engineer | The proof, and a delivery plan | Accountability for the proof ends when she hands the delivery plan to an implementation team | The proof is a bounded trial. The handoff sentence is the marker. |
| Samir, professional services | Configuration and training against the specification | Accountability ends at acceptance against the specification, unless the contract includes a later operations window | During the contracted window he may operate what he configured. After acceptance, the insurer needs a named owner. |
| Hana, product engineer | The multi-customer visit-booking capability | Accountability continues for the platform, across tenants | She owns the platform capability. This insurer's desk, credentials, and Tuesday page sit elsewhere. |
| Karim, IT operations | The current overnight batch and the claims system of record | Accountability continues; he already operates a running system | Yes, for the systems he already runs. A new desk would need a named owner beside him or in his team. |
| Duty adjuster | Coverage and urgency | Accountability continues; the in-force rule already names this owner | The adjuster owns a decision. The software path has a separate owner. |
| You, FDE | This client's production outcome, until the insurer can run the path | Accountability continues after the meeting, through measurement, build, and handover | You do not yet own a new running system. You remain accountable for leaving one the insurer can run. |

You add two facts from documents you already hold. The in-force claims rule leaves coverage and urgency with a named duty adjuster. Karim's operations note, which you are allowed to read this morning, names Karim as owner of the overnight batch. Everything else on the director's slide remains a claim.

### Tuesday, after a successful meeting

Suppose the meeting goes well. Idris's demo answers three sample questions. Lina's proof books a sample visit. Maha says the recommendation already pointed this way. Samir says the specification can be signed this week. The director asks when the desk will be live.

You answer with accountability. A demo is a claim about sample files. A proof is a claim about a bounded trial. A recommendation is a document. A specification is intended work. Renewal season is a date inside the claim. You ask who will own the running system if a real policyholder is booked twice, if the overnight batch and the desk disagree, or if a clerk cannot explain a refusal.

Karim says he can own the current batch. He cannot yet own a desk he has not been given, on credentials he does not hold, with an evaluation he cannot rerun. Hana says the platform can book a visit if the tenant is configured. She will leave this insurer's page with the insurer. Lina says her team transitions delivery plans. Samir says his team can remain through acceptance. Maha says her firm can return for a second recommendation.

You write the hole. After this meeting, several people can leave. Karim already owns a running claims system. Nobody yet owns a running assistant, because the assistant does not exist and arrival morning has not earned the right to build. The next request is access, interviews with the clerk and the intake scheduler, and a named owner for any later path. You refuse the demo as go-live, the specification as the floor's constraints, Hana as Tuesday operator, and Karim as implied owner of a system nobody has handed him.

### A posting on the same morning

A recruiter forwards a posting titled "Forward Deployed Engineer, Claims Platforms." The body asks the hire to run customer demos, complete proofs, support the sales cycle, and hand implementation to a partner team. You apply the five questions. Accountability after the meeting sits with the partner team and the customer. The path stops at a proof and a handoff. Embed is partial. Success is a technical win. Field pattern is unmentioned. You mark the posting as a nearby customer-engineer or solutions-engineer role. The title remains a snapshot.

A second posting uses the same title and asks the hire to embed, ship inside the customer's environment, remain through production adoption, leave an evaluation the customer can rerun, and send patterns back. You mark that posting as close to this book's test, and you still treat the posting as a claim. The work on Wadi Mutual's floor will be judged by the insurer's outcome.

## 9. Judgment under client constraints

Clients constrain the nearby-role reading in ordinary ways.

**Time.** Renewal season, a board date, or a regulator visit will be offered as a reason to skip the ownership question. A date is a sequencing constraint. Write the date inside the claim. Ask who owns Tuesday anyway.

**Vendors in the room.** A vendor figure from another insurer remains a claim about the site that produced it. Thank the solutions engineer for the fit work. Keep the production question open.

**Commercial pressure.** A professional-services lead may need a signed specification this week. Signing can be the client's commercial decision. Your job is to write which floor constraints the specification leaves unmentioned, and who will own the running system after acceptance.

**Politeness.** Nearby roles are colleagues. The reading is a professional distinction. Write it without contempt. A consultant who produced last year's recommendation may still hold useful claims. Mark those claims. Ask for the files.

**Staffing.** The client may ask you to "be the consultant this week and the engineer next week." You can write a recommendation. You still have to say when recommendation work ends and production accountability begins. If you hold both Echo and Delta, write both duties. Leave neither unnamed.

**Healthcare, when the client is a health setting.** Nearby-role confusion leaves clinical ownership where it already sits. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not diagnose, triage, or advise on care. A solutions engineer's demo that grades urgency is still a demo of a blocked decision.

**Law.** Course laws are fictional. Real public institutions may appear only as background. The rule on the engagement is the document the client has issued and that is in force. Nothing in this topic is legal advice.

**Handover.** The client may ask you to remain the owner "until we hire someone." Write a dated operations window, a named interim owner, and the duties in section 7.8. An open-ended personal ownership is a failed handover.

Judgment here is visible naming. Name the seat. Name the object. Name the Tuesday owner. Write the refusal when a nearby product is offered as the production outcome.

## 10. Where this appears in an FDE engagement

Nearby-role reading appears at the start of an engagement and returns at every later handoff.

On arrival, the kickoff room often contains a sponsor, a vendor, a consultant, and an internal operator. The first professional act is to hear the ask and to name the seats. A stage gate that asks only for the problem, the users, and the sponsor still benefits from a private note of who else is in the room and what each person will own next month.

During measurement, leaders' numbers and vendor figures arrive. A solutions engineer may offer a containment figure from another site. Keep the figure attached to that site. During a proof, a customer engineer may produce a working path on sample data. Score the proof. Ask who inherits the delivery plan. During procurement, professional services may offer a specification. Read the specification against the floor's constraints. During platform discussion, a product engineer may offer a capability many customers already use. Ask whether the missing piece is a platform gap or a local gravel road.

During handover, the nearby-role question becomes an operations question. Who is paged. Who can restore. Who can rerun the evaluation. Who trains the clerks. A forward deployed engineer who cannot answer those questions has unfinished work, even if every nearby role in the original room performed well.

The rehearsal client for this program is the fictional Al-Waha Health Cluster. This topic answers no rehearsal questions. Week 1 Day 01 is the morning that asks the student to read the role, hear the ask, and earn access. Use this topic as the nearby-role reading beside that morning. Invent no rehearsal measurements here.

Later movements reuse the same reading. A steering meeting can become a demo tour. An incident can reveal that the seller is absent and the operator was never named. A proposal can promise a platform the product engineer has not agreed to build. Accountability after the meeting, and the owner of the running system, remain the questions.

## 11. Failure modes

These failures are generic. They appear on claims desks, permit desks, ports, and health clusters.

**The title is treated as the role.** A posting, a badge, or an email signature says "forward deployed." Nobody asks who remains accountable after the meeting. A later reader sees a title and no ownership sentence.

**The consultant motion is copied.** The engineer interviews, writes a recommendation, and leaves. The clerks still do the old path. A later reader sees a slide deck and an unchanged Tuesday.

**The demo is treated as production.** A solutions engineer or customer engineer shows a working sample. The sponsor hears a live date. A later reader sees sample files in the success story and no production owner.

**The handoff is invisible.** A customer engineer transitions a delivery plan. The implementation team never appears. The client believes the customer engineer still owns Tuesday. A later reader sees a proof and no named inheritor.

**The specification is treated as the operation.** Professional services completes every line of the statement of work. A floor constraint the specification never mentioned still breaks the path. A later reader sees an acceptance certificate and a clerk who cannot explain a refusal.

**The product engineer is made the local owner.** One client's desk is staffed as if it were a platform incident. Or a one-client fork is merged and called the highway. A later reader sees either an abandoned tenant or a platform bent around one insurer.

**Echo work is missing, or Delta work is missing.** The narrative is strong and nobody can restore the path. Or the path runs and nobody adopted it. A later reader sees one seat doing both jobs badly, or one seat absent.

**The running system has no owner.** After a successful meeting, the consultant has left, the vendor has left, and the client's operator was never handed credentials, a runbook, or an evaluation. A later reader sees a system that works only while the visitor remains.

**The forward deployed engineer never leaves.** The title was correct. Handover never happened. The client cannot run the system. Outcome ownership required a client owner. The engagement produced a dependency.

**Nearby roles are treated with contempt.** The engineer dismisses the consultant, the solutions engineer, and professional services as lesser work. The room closes. Useful claims and useful contracts are lost. A later reader sees a fight over titles and no named Tuesday owner.

## 12. Field checklist

Use this list when a title, a posting, or a room is ambiguous.

- Read T01's operating model before you classify anyone else.
- Copy each person's title as a snapshot. Write the object that person actually owns.
- Ask who remains accountable after the meeting, the sale, or the statement of work ends.
- Ask who owns the running system on an ordinary Tuesday: operate, restore, explain, change, evaluate, adopt.
- Separate recommendation, fit design, proof, specification, platform capability, and running system.
- Treat a technical win as a sales-cycle result. Ask who inherits the delivery plan.
- Read billable and specification sentences. Ask which floor constraints the specification left unmentioned.
- Keep product-engineer ownership on the multi-customer capability. Keep local Tuesday ownership on a named client operator.
- If a deployment strategist is present, name discovery, adoption, and the executive narrative as that seat's work, and still name the technical owner.
- If you hold both Delta and Echo, write both duties.
- Treat a 2026 "forward deployed" posting as a claim. Apply the five questions. Date the page.
- Leave the client as the eventual owner of the running system. Write the interim owner if handover is incomplete.
- In a health setting, leave clinical urgency with a clinician.
- Write the names. A later reader should be able to find them on the page.

## 13. Artifact or evidence

The learner should be able to produce a **role-and-accountability page**. A later reader, including an instructor or a client sponsor, should be able to act from the page without the author.

The page contains:

1. **The meeting.** Date, client, purpose, and the sponsor sentence marked as a claim.
2. **The seats.** Each person present, the title as given, and the nearby-role reading if the title and the work diverge.
3. **The object.** What each person owns: recommendation, fit, proof, specification, platform capability, current running system, owned human decision, or production outcome.
4. **After the meeting.** When that person's accountability ends, in one sentence.
5. **The running system.** Who operates, restores, explains, changes, evaluates, and adopts, today and after any proposed go-live.
6. **The holes.** Any duty with no named owner.
7. **The next request.** Access, a named inheritor, a specification gap, or a handover artifact.
8. **Refusals.** Nearby products that were offered as the production outcome and were declined as such.

A posting reading is a shorter companion artifact. It quotes or closely paraphrases the accountability sentences, applies the five questions, dates the page, and states the nearby-role decision. Job pages date quickly. The artifact says so.

Reviewers look for named objects, named owners, and a Tuesday question that was actually answered. A title list, or a page that insults nearby roles, misses the bar. The professional standard is a clear map of accountability.

## 14. Course lookup

Week 1 Day 01 typically needs this topic. That morning asks the student to understand the forward deployed role, hear the ask, and earn access. The lecture and the expert companion hold the vignette, the 2026 posting catalog, and the lab. This topic is the independent nearby-role reading.

Open [T01](T01-forward-deployed-engineer.md) for the operating model. Open [T03](T03-engagement-lifecycle.md) for the nine movements. Later, [T52](T52-incidents-runbooks.md) and [T63](T63-handover.md) reuse the Tuesday-owner question when a system must be restored and then left with the client. [T04](T04-outcome-metrics.md) reuses outcome ownership as a measurement question.

The [course map](course-map.md) lists the topics Week 1 Day 01 typically needs.

## 15. Review, transfer, and further reading

### Review questions

Answer from this topic, from T01, from public sources, or from an organization you know. Write no rehearsal answers.

1. What decision does this topic train, and what evidence would change a nearby-role reading?
2. Define product engineer, consultant, solutions engineer, customer engineer, deployment strategist, and professional services in the course meanings.
3. Why does accountability after the meeting decide the role more reliably than the title?
4. Who owns the running system, and how does that ownership differ from owning a recommendation or a demo?
5. Walk the five posting questions on a title that says "forward deployed" and a body that hands implementation to a partner team.
6. What is the Delta and Echo pairing, and what hole appears if either seat is missing?
7. Why can billable specification work be honest professional services and still be a nearby role?
8. On the Wadi Mutual case, who already owns a running system on arrival morning, and who does not yet own a running assistant?
9. Why is Hana, the product engineer, the wrong Tuesday owner of Wadi Mutual's desk?
10. A customer engineer writes prototype code and then transitions the delivery plan. Which sentence decides the nearby-role reading?
11. What belongs on a role-and-accountability page?
12. In a health setting, which ownership stays with a clinician even if a nearby role offers a demo that grades urgency?

### Transfer prompt

Think of a real organization you know: an insurer, a municipality, a port, a bank operations floor, a hospital access office, a ministry desk. Use no rehearsal names.

Write one page.

- Name a meeting you have seen, or a close reconstruction marked as reconstruction.
- List the seats in the room, with titles as given.
- For each seat, name the object that person owned, and when that person's accountability ended.
- Name who owned the running system on the following Tuesday.
- Name one hole: a duty with no owner.
- Name one nearby product that was treated as the production outcome, or write that none was.
- Name the client person who should eventually own the running system.

Bring the page to a teaching morning. Bring no rehearsal answers.

### Further reading

Summaries only. Job pages date quickly. Re-read live pages. Nothing here is legal advice.

- Palantir, Dev versus Delta, 8 April 2019. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- Palantir FDSE day-in-the-life, 2 November 2020. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1
- Palantir Deployment Strategist, 8 March 2022. https://blog.palantir.com/a-day-in-the-life-of-a-palantir-deployment-strategist-951cb59a5a96
- Palantir S-1, 25 August 2020. https://www.sec.gov/Archives/edgar/data/1321655/000119312520230013/d904406ds1.htm
- OpenAI, *What FDE means at OpenAI*, 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- OpenAI FDE posting. https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/
- OpenAI Solutions Engineer posting. Nearby sales-cycle role. Re-read the live careers page.
- Google Cloud FDE and Customer Engineer postings. Snapshots in the Week 1 Day 01 expert companion.
- Databricks FDE posting. Title-drift exhibit: production language beside billable specification delivery.
- Scale AI Frontier Agents Engineer posting. Re-read the live page.
- Bloomberry, 1,000 FDE postings, updated 25 January 2026. https://bloomberry.com/blog/i-analyzed-1000-forward-deployed-engineer-jobs-what-i-learned/
- Gergely Orosz, The Pragmatic Engineer, FDE title drift, 2025–2026.
- FDE Council Professional Capability Framework, public draft. https://www.fdecouncil.com/framework/

## 16. Instructor slide spine

Keep slides lean. One idea each. The topic remains the after-class reference.

1. **Title.** Nearby roles. The decision: accountability after the meeting, and who owns the running system.
2. **Operating model.** One client, a production outcome, a system the client can run. T01 in one sentence.
3. **Title as snapshot.** 2026 postings reuse two fashionable words. Read the work.
4. **Six nearby seats.** Product engineer, consultant, solutions engineer, customer engineer, deployment strategist, professional services. One line each.
5. **Objects.** Recommendation, fit, proof, specification, platform capability, running system.
6. **After the meeting.** Who can leave. Who must return. Who is still responsible on Tuesday.
7. **Running system.** Operate, restore, explain, change, evaluate, adopt.
8. **Delta and Echo.** Technical outcome beside discovery, adoption, and narrative.
9. **Posting test.** Five questions. Handoff sentence. Billable specification sentence.
10. **Wadi Mutual room.** Director, consultant, solutions engineer, customer engineer, professional services, product engineer, IT operations.
11. **Wadi Mutual hole.** Demo succeeded. Nobody yet owns a running assistant. Karim owns the current batch.
12. **Failure.** Title trusted. Demo treated as production. Specification treated as the operation. No Tuesday owner.
13. **Artifact.** Role-and-accountability page. Named objects, named owners, named holes.
14. **Close.** Nearby roles can be skilled and honest. They are a different job. Write the names.
