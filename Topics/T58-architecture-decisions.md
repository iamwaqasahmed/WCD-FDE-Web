# T58 — Architecture, design notes, and decision records

This topic is about **pictures and notes that stand alone**. The decision it trains is: what was chosen, what was refused, which picture and which note a later reader can use without the author, and what evidence would change the design.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

An **architecture diagram** is a drawing of named elements, labeled arrows, zones, and the human step. A **design note** is the written argument for why this design won: context, goals, non-goals, the design itself, alternatives, cross-cutting concerns, and open questions. An **architecture decision record**, usually shortened to ADR, records one hard choice, the context that forced it, the alternatives that were refused, and the consequences that follow. These three artifacts do different jobs. A diagram that cannot be read without a narrator is a slide. A design note that restates the sponsor sentence is a wish. An ADR that lists a product name and omits the refused path is a preference.

The decision this topic trains has four parts.

1. **What to draw.** Name the elements, label the arrows with the fact or the act they carry, mark the zone each element sits in, and show the person who still owns a write, an approval, or a decision the system must not take.
2. **What to write.** State goals and real non-goals. Record the alternatives that were considered and refused, with the constraint that closed them. Keep the note matched to the picture.
3. **What to refuse.** Refuse an unlabeled arrow, a future-state box drawn as if it already exists, a human step that lives only in conversation, a design note that copies the sponsor sentence, and an ADR that records a choice without naming what was refused.
4. **What evidence would change the decision.** A later interface that can confirm a fact the current design treats as queued. A residency ruling that moves a field. A named owner who takes a decision the first slice left with a person. A measurement that shows the chosen path cannot hold the outcome. A zone map that contradicts the drawing.

A **claim**, in this library, is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. The sponsor's architecture wish is a claim. The diagram is a picture of facts the engagement can currently keep. A **zone** is a place a system can run. **Residency** is where a field is allowed to be stored and processed. **In force** means a document whose status, dates, and site make it the rule today. Those course words stay attached to the drawing.

The topic is done when a later designer, operator, or steering reader can open the pack, see what exists, see what was refused, see where a person still acts, and act without calling the author.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client, owns a production outcome, and leaves something the client can run. Architecture is how that leaving becomes possible. Palantir's public description of field engineering treats the working path inside the client's constraints as the object the client later operates. OpenAI's 22 October 2026 essay, *What FDE means at OpenAI*, places the field job in the **deployment gap**: the distance between a model that looks capable and a path people can reliably use at work. A fluent demo can hide that gap. A diagram that shows the mock, the queue, the zone, and the human step makes the gap visible.

Without a standalone picture, handover fails in ordinary ways. The next engineer cannot tell which arrow is a live call and which arrow is a nightly file. The operator cannot see where a retry lands. The privacy officer cannot see which copies of a field leave the private zone. The steering reader cannot see that a future live confirmation was refused because the partner publishes only a file. "The system" becomes a conversation that dies when the author leaves.

Google's public writing on design documents treats a design as a reviewable argument: goals, non-goals, the proposed design, alternatives, and cross-cutting concerns. Michael Nygard's public ADR practice treats a decision as a dated record a later team can supersede without rewriting history. Simon Brown's C4 model treats architecture as a set of zooms: context, containers, components, and, when needed, code. Those practices exist because a later reader is the real audience. An FDE who draws only for the room that already knows the story has drawn a memory aid.

The syllabus asks participants to design secure, scalable, and responsible enterprise AI solutions, and to produce a solution architecture a later team can start from. Week 1 Day 05 asks for a picture that stands alone and a note that says why this design won. Week 4 Day 05 asks for an architecture a client can operate. Weeks 5 and 6 put the same habit on a real client. The nouns change. The bar does not: a later reader acts without the author.

A weak engineer draws boxes named after products, leaves arrows unlabeled, and writes "the assistant will handle the desk." A professional engineer draws the path the client can currently run, writes the refused alternatives, and leaves an ADR for the choice that will otherwise be reopened every Friday.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define an architecture diagram, a design note, and an ADR, and say which job each artifact does.
2. Draw a C4-style picture at a zoom a steering reader or an operator can use, and keep a C4 container distinct from a Docker container.
3. Label every arrow with the fact, event, or act it carries, and mark the clock when the fact is not live.
4. Show zones, trust boundaries, and every copy of a sensitive field that the design creates.
5. Draw the human step as a named person or named role, including a wait, an approval, or a decision the system must not take.
6. Write a design note with context, goals, real non-goals, the design, refused alternatives, cross-cutting concerns, and open questions.
7. Write one ADR for the hard choice: context, decision, refused alternatives, consequences, and status.
8. Keep the diagram, the design note, the ADR, and the readout in agreement.
9. Refuse a future-state drawing presented as the current system, and name the evidence that would change the design.
10. Produce a pack a later reader can use without the author.

## 4. Prerequisites

Read these topics first.

- [T17 — Scoping, non-goals, and the statement of work](T17-scoping-sow.md). The slice, the non-goals, and the dependencies are the boundary the diagram must honour. A picture that draws a non-goal as a box has already left the scope.
- [T43 — Hybrid, private, and restricted environments](T43-hybrid-environments.md). Zones, residency, and secondary copies belong on the drawing. A prompt is one copy. Logs, embeddings, backups, and vendor telemetry are other copies.

Useful neighbors: [T14](T14-workflow-mapping.md) for the human decisions the picture must keep; [T19](T19-systems-of-record.md) for which system holds the fact an arrow claims to carry; [T38](T38-human-in-the-loop.md) for a write that waits; [T41](T41-legacy-feeds.md) for a file-only partner; [T59](T59-requirements-writing.md) for the obligations the design must meet; [T60](T60-executive-communication.md) for the readout that asks for a decision on this pack; [T63](T63-handover.md) for the pack the client later runs.

You should already be able to separate a claim, a request, and a fact, name a system of record, and treat a document as in force only when status, dates, and site make it the rule today.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **audience**. A steering reader needs the context zoom: the people, the client systems, the partner systems, the zones, and the human step. An operator needs the container zoom: the services, stores, queues, and identities that run. A later engineer may need a component zoom for one service. One picture that tries to serve every audience becomes a tangle. Draw the zoom the reader needs, and name the zoom in the title.

The second object is the **element**. An element is a person, a system, a store, a queue, a model, or a named role. Product names may appear when the client already runs that product. The element's job is what the reader needs: "permit store, system of record for application status," rather than a logo.

The third object is the **arrow**. An arrow carries a fact, an event, or an act. Label it: "status read," "nightly appointment file," "hold request," "approval." An unlabeled arrow is a guess. A two-headed arrow that hides a request and a confirmation is two arrows.

The fourth object is the **zone and the trust boundary**. A zone is a place. A trust boundary is the line a request, a field, or an identity must not cross without a named control. Draw the private cloud, the public model, the partner drop folder, and the staff console as places. Draw the identity check at the boundary.

The fifth object is the **human step**. A person who approves a write, assigns urgency, issues a certificate, or settles a claim is an element. Draw that person. A box labeled "AI" that swallows the person is a refused picture.

The sixth object is the **design note**. The note is the argument. It names context, goals, non-goals, the design the picture shows, the alternatives that lost, the cross-cutting concerns (identity, residency, evaluation, cost, operations), and the open questions. The picture without the note cannot say why. The note without the picture cannot be walked.

The seventh object is the **ADR**. One hard choice, one record. Status is proposed, accepted, superseded, or rejected. A later team can supersede an accepted ADR. They should not have to guess why the first team chose a queue over a live confirmation.

A useful picture of the pack:

```text
audience  ->  zoom  ->  named elements + labeled arrows
                              |
                    zones, trust boundaries, human step
                              |
                    design note: goals, non-goals, refused alternatives
                              |
                    ADR: one hard choice, consequences, status
```

The current system, the proof, and the future state are three drawings or three clearly labeled layers. A future live interface drawn as a solid box is a claim about a partner the client does not yet have.

## 6. Decision rules

Use these rules when a readout, a handover, or a later designer asks for "the architecture."

**Rule 1. Title the picture with type, zoom, and scope.** "Naseem Permit Desk — container zoom — proof path, file-only site included" is a title. "Architecture" is a heading. Weak move: one untitled canvas.

**Rule 2. Name every element by job.** A later reader should know what the box does. Weak move: vendor logos with no job.

**Rule 3. Label every arrow.** Name the fact, the event, or the act, and the clock when the fact is delayed. Weak move: unlabeled lines that "everyone in the room understands."

**Rule 4. Draw zones and trust boundaries.** Place each element. Mark where a field may not travel. Weak move: a flat picture that hides residency.

**Rule 5. Draw the human step.** Name the person or role, the wait, and the write that cannot proceed without that person. Weak move: a note in the speaker's mouth.

**Rule 6. Write real non-goals.** A non-goal is work that could reasonably have been in scope and is explicitly out, with the reason. Weak move: "the system should be user-friendly."

**Rule 7. Record refused alternatives.** Name the path that lost and the constraint that closed it. Weak move: a design note that describes only the winner.

**Rule 8. Keep current, proof, and future distinct.** Solid boxes are what exists or what this slice will run. Dashed boxes, if used, are labeled as future and stay out of the acceptance claim. Weak move: a target architecture presented as today's system.

**Rule 9. Match the pack.** The diagram, the design note, the ADR, the requirements, and the readout use the same names, the same non-goals, and the same open gates. Weak move: a readout that promises a live confirmation the diagram shows as a queue.

**Rule 10. Write an ADR when the choice will be reopened.** Interface honesty, zone placement, human ownership of a decision, and engine-versus-worker choices usually earn an ADR. Weak move: a chat message that "we decided."

**Rule 11. Date the pack and name the owner.** A picture with no date cannot be compared with a later interface change. Weak move: an undated drawing in a slide deck.

**Rule 12. Stop at the open gate.** A **stage gate** is a required approval on the path from idea to go-live. An architecture pack that draws a production path while a privacy gate is still open labels that path as proposed. Weak move: a go-live picture before the gate closes.

Evidence that would change a design includes a partner interface that can now confirm a fact, a residency ruling, a named owner who accepts or refuses a decision, a measurement against the outcome metric, and a zone map that contradicts the drawing. A second workshop that repeats the sponsor sentence leaves the design unchanged.

## 7. Foundations at working depth

### 7.1 What "architecture" means on a client site

Architecture, in this topic, is the set of decisions that are expensive to reverse: where a field may live, which system holds a fact, which identity may act, which partner clock the path must honour, which person still owns a write, and which evaluation the client can rerun. A colour scheme is a design choice. A decision to send applicant files to a public model is an architecture choice.

The FDE's architecture is usually a **thin production path**: the smallest set of elements that can move a named outcome inside the client's constraints. Palantir's public field writing calls the first working path a gravel road. The architecture pack describes that road honestly, including the ruts. A target-state poster that skips the gravel road is a consulting artifact.

### 7.2 C4 zooms, used as a habit

Simon Brown's C4 model is public teaching background. It is a set of zooms.

| Zoom | What it shows | Typical reader |
| --- | --- | --- |
| Context | The system as one box, the people, and the neighboring systems | Steering, sponsor, new joiner |
| Container | Applications, stores, queues, and the identities that run them | Operator, platform team, later engineer |
| Component | Parts inside one container | Engineer changing that container |
| Code | Classes or modules, when a component zoom is still too coarse | Rarely needed in a steering pack |

A **C4 container** is a separately runnable or deployable unit: a web application, a worker, a database, a file store. A **Docker container** is a running copy of an image. The two words collide. On a client drawing, say "container zoom" or "runtime container" so a platform engineer does not hear the wrong object.

Most FDE packs need a context zoom and a container zoom. A component zoom earns its place when one service hides a human wait, a filter, or a tool boundary the operator must see. Code zooms belong in the repository.

### 7.3 Diagram craft that survives a later reader

A standalone diagram carries:

- A title that names type, zoom, scope, date, and status (proof, proposed, in operation).
- A legend for shapes, line styles, and colours. Colour alone is a weak signal.
- Named elements with jobs.
- Labeled arrows, including direction.
- Zones as regions or as labeled boundaries.
- Trust boundaries where identity, audience, or residency is checked.
- The human step.
- A note of what is mocked, queued, or file-only.
- A pointer to the design note and the ADR identifiers.

ASCII or a simple box-and-arrow drawing is enough when the labels are honest. A polished canvas with unlabeled arrows is unfinished. Tools change. The labels do not.

Show **clocks** on delayed arrows. "Nightly file, last complete file is current" is a different fact from "live slot confirmation." [T19](T19-systems-of-record.md) and [T41](T41-legacy-feeds.md) carry the clock and feed mechanics. The diagram's job is to make the clock visible.

Show **identity** at the boundary. A staff console that accepts a service token is an architecture defect. [T42](T42-identity-sso.md) carries the identity rules. The picture shows who may enter.

Show **degraded paths** when the engagement has already named them. If the partner file is missing, the picture should show the queued or refused state, rather than a silent empty clinic. [T50](T50-reliability-failover.md) carries failover. The architecture pack names the degrade the operator will see.

### 7.4 Design notes, after Google's public practice

Google's public design-document guidance is teaching background. A client design note, in this library, carries these sections.

1. **Context.** The observed problem, the users, the systems of record, the constraints, and the sponsor sentence marked as a claim.
2. **Goals.** The outcome the slice will move, in operational language, with the metric pointer.
3. **Non-goals.** Real exclusions, each with a reason and a source. A decision a named professional owns is a typical non-goal.
4. **Design.** The path the diagram shows: start event, stores, tools, waits, writes, zones, and evaluation.
5. **Alternatives considered.** At least the serious rivals, including the path the sponsor first asked for, and why each lost.
6. **Cross-cutting concerns.** Identity, residency, security, evaluation, cost and capacity, operations, adoption, and handover.
7. **Open questions and open gates.** What is still unknown, who can close it, and which stage gate remains.
8. **Sources.** Files, interviews, measurements, and in-force documents the note used.

A design note is longer than an ADR and shorter than a novel. It should be readable in one sitting by a later engineer. If the note and the diagram disagree, the pack is unfinished. Repair both.

### 7.5 Architecture decision records, after Nygard

Michael Nygard's public ADR note is teaching background. A useful ADR is short.

| Field | What it holds |
| --- | --- |
| Identifier and title | ADR-003, "Queue daytime requests at the file-only site" |
| Status | Proposed, accepted, superseded, rejected |
| Context | The interface, the clock, the harm of a false confirmation |
| Decision | What will be done |
| Refused alternatives | Live confirmation; silent drop; invented wait |
| Consequences | Pending language; overnight settlement; operator queue |
| Date and owner | Who accepted, and when |
| Links | Design note, diagram, interface note |

Write an ADR when a later team would otherwise reopen the choice from memory. Do not write an ADR for every library version. Do write one when the sponsor's preferred path lost to a constraint.

Supersede rather than silently edit. An accepted ADR that no longer holds gets a successor. History is part of handover.

### 7.6 Matching the pack to neighboring artifacts

The architecture pack sits among other artifacts.

| Artifact | Job | Typical mismatch |
| --- | --- | --- |
| Scope / SOW | Boundary of work | Diagram draws a non-goal |
| Requirements | Closable obligations | Design note invents a requirement the spec lacks |
| Design note | Why this design won | Note describes a future the diagram draws as current |
| ADR | One hard choice | ADR omits the refused path |
| Readout | Decision request | Readout asks steering to accept a live path the picture queues |
| Runbook | Operator steps | Runbook names a service the diagram does not show |
| Zone map | Where fields may live | Diagram sends a private field to a public model |

[T59](T59-requirements-writing.md) writes the obligations. [T60](T60-executive-communication.md) asks for the decision. [T63](T63-handover.md) leaves the pack with named owners. This topic keeps the picture and the argument honest.

### 7.7 AI-specific elements that belong on the drawing

An AI path adds elements a classical three-tier picture often omits.

- The **model register** row and the hash that may be served. [T34](T34-lora-model-register.md) and [T66](T66-model-serving.md) carry serving. The diagram names the registered artifact.
- The **retrieval path**: store, index, filter, citation. [T32](T32-rag.md) and [T33](T33-permission-aware-retrieval.md) carry the controls. The diagram shows the filter before the generator.
- The **tool boundary**: the model proposes, the application executes. [T35](T35-tools-workflows-agents.md) carries that split. The diagram shows tools as elements.
- The **human wait** before a scarce write. [T38](T38-human-in-the-loop.md) carries the wait. The diagram shows the person.
- The **evaluation harness** the client can rerun. A proof picture that omits how the path is scored leaves Friday without evidence.
- The **zone of embeddings, logs, and prompts**. [T43](T43-hybrid-environments.md) carries copies. The diagram follows the field.

When the client is clinical, a clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage. The diagram shows that handoff. This topic gives no care protocol.

### 7.8 What a weak architecture pack looks like

A weak pack uses product boxes, unlabeled arrows, a missing legend, a missing human, a missing zone, a future state drawn as current, a design note that restates the sponsor, and no refused alternative. It may still look executive. A later reader cannot operate it, cannot audit it, and cannot tell which promise the interface can keep.

## 8. Worked example on a parallel case

Naseem Municipality runs an invented permit desk. Applicants file building and occupancy permits. Clerks check completeness. Inspectors visit sites. A named officer issues the certificate. The invented facts below belong to Naseem. They are a parallel case for the skill. They are not a rehearsal answer.

On the first morning the director asked for "a live assistant that books inspections and issues permits the same day, across every district." That sentence is a claim. Discovery found three facts the claim had flattened.

The main hall publishes a live inspection calendar. District office West publishes only a nightly file of inspection slots. Certificate issuance stays with the named officer. Applicant identity documents sit in the private municipal cloud. Public leaflets may be answered from a public model. The privacy assessment for applicant files is still open.

The proof path, after four days, can read application status from the permit store, cite the completeness circular that is in force, and hold an inspection request. A hold at the main hall can become a booking after a coordinator confirms. A daytime request at West stays queued until the nightly file settles. The assistant does not issue a certificate. The assistant does not rank which applications are urgent.

The team draws two pictures.

The **context zoom** shows the applicant, the clerk, the coordinator, the issuing officer, the permit store, the main-hall calendar, the West nightly file, the private cloud, and the public model used only for leaflets. Arrows are labeled. The officer is a person on the picture. The open privacy gate is named in the title block as an open gate, and the production path is marked proposed.

The **container zoom** shows the applicant status page, the clerk console, the workflow worker, the permit store, the document index, the registered model hash, the main-hall calendar adapter, the West file consumer, and the approval queue. The West arrow is labeled "nightly slot file; last complete file is current." The hold arrow is labeled "hold, not a booking." The certificate arrow stops at the officer.

The design note states goals: a clerk can see completeness against the in-force circular; an applicant can read status in one step; a coordinator can confirm a main-hall hold. Non-goals: live inspection booking at West; certificate issuance by the assistant; urgency ranking; applicant files on the public model. Alternatives refused: treat West as if it had the main-hall calendar; let the assistant issue certificates to save a day; send applicant letters to the public model because it is faster in the demo. Cross-cutting concerns name identity, residency, the evaluation slice, and the operator queue. Open questions include the privacy assessment and the West file completeness rule.

ADR-002 records the West choice. Context: West publishes no live slot call. Decision: accept daytime requests as queued work; confirm only after overnight settlement. Refused: live confirmation; invented wait; silent drop. Consequences: pending language; clerk queue; readout that names what the deployment still cannot confirm.

A later designer who never met the author can see the human step, the file-only site, the zone split, and the refused live booking. That is the bar.

## 9. Judgment under client constraints

A sponsor may ask for a target architecture poster before the proof exists. Draw the current constraints first. A future box may appear only when it is labeled future and kept out of the acceptance claim.

A vendor may offer a reference architecture that assumes a live API, a public region, and an unbounded agent. Map that reference onto the client's interfaces, zones, and owners. Keep the parts the client can run. Refuse the parts the interface, the residency rule, or the named owner cannot keep.

A platform team may already run a standard diagram set. Use their notation when it can carry labels, zones, and the human step. Add the missing labels rather than replacing a working standard with a private style.

A date may force a smaller slice. Redraw the smaller slice. Leave the refused remainder in the non-goals and in an ADR if the choice will be reopened. [T61](T61-delivery-judgment.md) carries the commercial trade. The picture must not keep the larger promise.

When the client is clinical, keep urgency with a clinician. Draw the handoff. Write the non-goal. Give no care protocol.

Legal and residency questions stay with the client's counsel and data-protection owner. The diagram can show that a field stays in a zone. It cannot invent a transfer ruling. [C02](C02-sdaia-pdpl.md) is background, not legal advice.

## 10. Where this appears in an FDE engagement

This topic appears whenever a later reader must act without the author: after a thin proof, at a midpoint readout, at deploy, at a change that the interface cannot keep, at handover, and on a real client.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha documents, diagrams, counts, or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask which zoom the reader needs, which elements exist, which arrows are live and which are delayed, which zone holds each field, which person still acts, which alternatives were refused, and which open gate the picture must not pretend is closed.

## 11. Failure modes

**Unlabeled arrows.** The reader cannot tell a live call from a nightly file.

**Missing human step.** Approval, issuance, urgency, or settlement disappears into a box.

**Missing zones.** Residency becomes a conversation.

**Future drawn as current.** A target architecture is presented as today's system.

**Sponsor sentence as design note.** The wish is filed under architecture.

**No refused alternatives.** The losing path returns every Friday.

**Pack disagreement.** The readout, the diagram, and the runbook name different systems.

**Product-logo architecture.** Jobs are unnamed.

**C4 container confused with a Docker container.** The platform conversation starts on the wrong object.

**Mock hidden.** The proof looks like production.

**Open gate omitted.** A proposed path is drawn as go-live.

**Clinical urgency absorbed.** When the client is clinical, the picture lets the assistant assign urgency.

A weak engineer demos a polished canvas. A stronger engineer shows labels, zones, the human step, non-goals, refused alternatives, and a pack that matches.

## 12. Field checklist

1. Title names type, zoom, scope, date, and status.
2. Legend is present. Colour is not the only signal.
3. Elements are named by job.
4. Arrows are labeled, including delayed clocks.
5. Zones and trust boundaries are drawn.
6. The human step is a named person or role.
7. Mocks, queues, and file-only partners are marked.
8. Current, proof, and future are distinct.
9. Design note carries context, goals, non-goals, design, alternatives, cross-cutting concerns, open questions, and sources.
10. Non-goals are real exclusions with reasons.
11. At least one ADR records the hard choice, the refused alternatives, and the consequences.
12. Diagram, note, ADR, requirements, readout, and runbook agree.
13. Sensitive copies are on the zone map.
14. Open gates are named. A proposed path is labeled proposed.
15. When the client is clinical, urgency stays with a clinician and the handoff is drawn.

## 13. Artifact or evidence

The learner should be able to produce an **architecture pack** a later reader can use without the author.

**Must contain.** A context zoom and a container zoom, or a written reason that one zoom is enough for this reader. Title, legend, named elements, labeled arrows, zones, trust boundaries, and the human step. A design note with the sections in 7.4. At least one ADR for the hard choice. Date, owner, and status. Pointers to the scope, the requirements, and the open gates.

**Must not claim.** That a future interface already exists. That a mock is production. That a sponsor sentence is a design. That a fluent demo is the architecture. That a public model may see a private field because the picture omitted the zone.

**Traceability.** A reviewer can take one arrow, find the fact and the clock, find the element that holds the fact, and find the note that says why that path won. A later reader can say what was refused, which person still acts, and which gate remains open.

## 14. Course lookup

Open this topic when a morning uses a standalone diagram, a design note, an ADR, zones on a picture, or a human step that must be visible.

| Day | Why this topic |
| --- | --- |
| Week 1 Day 05 | The midpoint asks for a picture that stands alone and a note that says why this design won. T45 and T60 sit beside it that day. |
| Week 2 Day 04 | A deployed path needs a picture operators can follow. |
| Week 2 Day 05 | A change the interface cannot keep must appear on the drawing as a queue or a refusal. |
| Week 4 Day 05 | Handover and the proposal need an architecture the client can operate. T60, T62, T63, and T64 sit beside it that day. |
| Weeks 5 and 6 | A real client needs the same pack. The nouns change. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What decision does this topic train, and what can a later reader do without the author?
2. Which jobs do a diagram, a design note, and an ADR each do?
3. What must a standalone diagram contain?
4. Why must arrows be labeled, and when must a clock appear on an arrow?
5. What is a C4 container, and how does it differ from a Docker container?
6. Why must the human step appear as an element?
7. What makes a non-goal real?
8. Why must refused alternatives be written?
9. How do current, proof, and future stay distinct?
10. When does a choice earn an ADR?
11. Which neighboring artifacts must agree with the pack?
12. Which AI-specific elements belong on an FDE drawing?
13. What evidence would change a design?
14. What must an architecture pack contain, and what must it not claim?

### Transfer prompt

Redraw one system at work at context zoom and at container zoom. Label the arrows. Mark the zones. Draw the human step. Write a short design note with goals, non-goals, and two refused alternatives. Write one ADR for the choice a later team would otherwise reopen. Leave confidential field values in the systems that hold them.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Simon Brown, C4 model. https://c4model.com/
- Michael Nygard, architecture decision records. https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions
- Google design docs, public engineering practices as teaching background.
- Palantir, Dev versus Delta. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- OpenAI, *What FDE means at OpenAI*, 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- Course anchors: [writing standard](00-writing-standard.md), [T17](T17-scoping-sow.md), [T43](T43-hybrid-environments.md), [T59](T59-requirements-writing.md), [T60](T60-executive-communication.md), [T63](T63-handover.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** A later reader acts without the author. Draw, write, refuse, and name the evidence that would change the design.
2. **Three artifacts.** Diagram, design note, ADR. Three jobs.
3. **Standalone picture.** Title, legend, named elements, labeled arrows.
4. **Zones and trust.** Place every element. Follow every copy of a sensitive field.
5. **Human step.** Draw the person who still approves, issues, or decides.
6. **C4 zooms.** Context for steering. Containers for operators. A C4 container is not a Docker container.
7. **Design note.** Goals, real non-goals, refused alternatives, open gates.
8. **ADR.** One hard choice. Status. Consequences. Supersede rather than silently edit.
9. **Naseem Permit Desk.** West is file-only. Live booking refused. Officer issues the certificate.
10. **Pack agreement.** Diagram, note, ADR, readout, and runbook use the same names.
11. **Refuse.** Unlabeled arrows. Future as current. Sponsor sentence as design.
12. **Artifact.** Architecture pack.
13. **Neighbors.** T17, T43, T59, T60, T63.
14. **Course lookup.** Week 1 Day 05. Week 4 Day 05. Lecture first. Lab after.
