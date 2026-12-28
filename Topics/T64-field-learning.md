# T64 — Field learning, reuse, and product feedback

This topic is about **sending lessons home**. The decision it trains is: what to reuse, what to keep confidential, what should become a product change, and what evidence would justify a highway rather than another gravel road.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **field pattern** is a reusable lesson sent back so the next engagement starts further ahead. Palantir's public field writing and 2020 S-1 treat forward deployed engineers as a first line of research and development: field observations become platform work. OpenAI's 22 October 2026 essay, *What FDE means at OpenAI*, treats the next customer as part of the job. An engagement that delights one account and sends nothing home is a services engagement.

**Gravel road, then highway** is the course picture. Ship a rough working path for this client. Later generalize the path other clients also need. Confidentiality still holds. Client letters, identifiers, measurements, and secrets do not travel in the playbook.

The decision this topic trains has four parts.

1. **What to capture.** The pattern: the problem shape, the constraint, the path that worked, the path that failed, the evaluation that scored it, and the condition under which it would not apply.
2. **What to strip.** Client names, personal data, secrets, unpublished figures, attack text, and any fact the client has not permitted to leave. Internal FDEs still respect department confidentiality.
3. **What to send.** A field-pattern note to the team that can act: product, platform, playbook owner, or the next engagement lead. Feedback without an owner is a diary.
4. **What evidence would change reuse.** A second and third repeat of the same need. A permission to reuse. A constraint that makes the pattern unsafe on the next client. A product owner who accepts or refuses the feature.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A client's unpublished wait figure stays in that client's pack. The pattern may say "file-only sites need queued status." It may not carry the client's count.

The topic is done when a later reader can see the pattern, the stripped facts, the owner of the feedback, and the permission check.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client. The profession still has a second duty: leave the next engagement further ahead. Without that duty, every client rebuilds the same review queue, the same file-only honesty, the same human wait, and the same evaluation harness. The work can be skilled and still remain a services loop.

[T01](T01-forward-deployed-engineer.md) names the field pattern as part of the operating model. [T63](T63-handover.md) leaves the client able to run the system. This topic starts after the client's pack is safe, and during the work whenever a pattern repeats. Handover without field learning delights one account. Field learning without confidentiality harms the client.

Week 4 Day 05 asks the cohort to carry the lifecycle past the rehearsal. A later client is a different client. The nouns change. A pattern from the rehearsal may still apply as a method: discover, measure, smallest approach, human wait, handover. A design copied with the rehearsal's nouns will fail. [C05](C05-government-verticals.md) carries that transfer. This topic carries what may go home.

A weak engineer keeps lessons in a private notebook, or pastes client letters into a shared playbook. A professional engineer writes the pattern without secrets, names the owner, and checks permission.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define a field pattern, and distinguish it from a client artifact and from a product feature.
2. Separate one-off custom work from a repeated need.
3. Write a pattern without client secrets, identifiers, or unpublished figures.
4. Check reuse permission, including internal department confidentiality.
5. Name the owner who can act on product feedback.
6. Describe gravel road and highway as a sequence, not as a slogan.
7. Treat three repeats as a reason to consider a product feature, not as an automatic build.
8. Refuse to reuse client data across customers without permission.
9. Leave the next engagement a playbook, a connector note, or an evaluation harness shape, stripped of client facts.
10. Produce a field-pattern note a later reader can apply.

## 4. Prerequisites

Read these topics first.

- [T01 — What a forward deployed engineer is](T01-forward-deployed-engineer.md). The operating model includes the field pattern. This topic is that duty at working depth.
- [T63 — Handover and client autonomy](T63-handover.md). The client's pack stays with the client. Field learning starts from lessons, not from taking the client's files home.

Useful neighbors: [T03](T03-engagement-lifecycle.md) for the lifecycle; [T17](T17-scoping-sow.md) for non-goals that often repeat; [T41](T41-legacy-feeds.md) for file-only honesty as a repeating constraint; [T45](T45-llm-evaluation.md) for harness shapes; [T58](T58-architecture-decisions.md) for ADRs that may generalize; [C05](C05-government-verticals.md) for same method, different nouns; [C06](C06-real-client-discovery.md) for the next client's start.

You should already be able to separate a claim, a request, and a fact.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **client artifact**. Diagram, runbook, letters, measurements. It belongs to the client pack. It does not go home as a souvenir.

The second object is the **lesson**. What happened, what constraint bit, what path worked. It still contains client facts until stripped.

The third object is the **field pattern**. The lesson after stripping: problem shape, constraint, path, failure, evaluation shape, and non-applicability.

The fourth object is the **custom remainder**. Work that only this client needed: a local circular, a local roster, a local file name. It stays local.

The fifth object is the **repeat**. The same need on another engagement or another department. Repeats justify a conversation about a highway.

The sixth object is the **permission**. Written or in-force permission to reuse a connector shape, a synthetic example, or a method. Absence of permission means the pattern travels without client data.

The seventh object is the **feedback owner**. Product, platform, playbook, or next engagement lead. A named person or seat.

```text
client work
    |
lesson (still confidential)
    |
strip secrets, names, figures, letters
    |
field pattern
    |
owner who can act
    |
repeat?  ->  consider highway
    |
permission check before any data reuse
```

A playbook that contains a client letter is a confidentiality failure, even if the pattern is useful.

## 6. Decision rules

Use these rules when an engagement ends, or when a pain repeats during the work.

**Rule 1. Write the pattern without client secrets.** Weak move: paste the client's letter as the example.

**Rule 2. Separate one-off custom work from a repeated need.** Weak move: generalize a local circular into a product rule.

**Rule 3. Send feedback to the team that can act.** Weak move: a retrospective note with no owner.

**Rule 4. Do not reuse client data across customers without permission.** Weak move: train or demo the next client on the last client's files.

**Rule 5. Keep unpublished figures in the client pack.** Weak move: a playbook that quotes the client's wait.

**Rule 6. Record non-applicability.** A pattern that needs a live API does not apply to a file-only site. Weak move: a pattern with no boundary.

**Rule 7. Treat three repeats as a reason to consider a feature.** Weak move: build a platform on the first custom path, or ignore the third repeat.

**Rule 8. Internal FDEs still respect department confidentiality.** Weak move: "we are one organization" as a reason to move restricted files.

**Rule 9. Prefer method patterns over copied designs.** Weak move: copy the last client's architecture onto the next nouns.

**Rule 10. Strip attack text and gold labels.** Security lessons travel as failure modes, not as payloads. Weak move: a playbook that stores an injection string from a client incident.

**Rule 11. Date the pattern and name the author.** Weak move: an undated wiki page.

**Rule 12. Leave the client pack complete.** Field learning does not thin the handover. Weak move: take the only copy of the harness home.

Evidence that would change reuse includes a written permission, a second and third repeat, a product owner's decision, and a constraint that makes the pattern unsafe. A useful anecdote without stripping leaves the pattern unfit to send.

## 7. Foundations at working depth

### 7.1 Why field learning is part of the job

Palantir's 2020 S-1, summarized in [sources](sources.md), states that forward deployed engineers observe challenges firsthand and that developers put those observations into platforms. OpenAI's 2026 essay treats the next customer starting further ahead as part of the field job. Anthropic's public FDE postings similarly expect patterns to be codified back. Those pages are snapshots. The duty is the subject.

A services engagement can be honest work. It still leaves the next team at the same starting line. The profession this program trains includes the highway.

### 7.2 What a field pattern contains

A useful pattern note:

1. **Shape.** The problem in transferable language: "low-confidence extracts need a human review queue."
2. **Constraint.** File-only partner, private zone, named owner of a decision, bilingual floor.
3. **Path that worked.** Workflow, tool boundary, human wait, evaluation shape.
4. **Path that failed.** Live confirmation on a file, public model for private text, chat as the only operator interface.
5. **Evaluation shape.** What was scored, without the client's gold labels.
6. **Non-applicability.** When the next client should not use this pattern.
7. **Owner and date.**

The pattern uses invented or generic nouns. It does not use the client's unpublished measurements.

### 7.3 Stripping

Strip:

- Personal data and identifiers.
- Client letters, scans, and transcripts.
- Secrets, tokens, and internal hostnames when the client treats them as sensitive.
- Unpublished counts, waits, prices, and scores.
- Attack text and gold labels.
- Department-restricted papers, even inside one government entity.

Keep:

- The method.
- The constraint class.
- The failure mode.
- A synthetic or public example.

When unsure, strip. Ask the client's owner before any reuse of data.

### 7.4 Custom versus repeated

One client may need a connector to a local legacy feed. That connector can still yield a pattern: "when the partner publishes only a nightly file, queue and invent no wait." The local file layout stays custom. The honesty rule repeats.

A product feature is justified when the need repeats, the constraint class is shared, the client-specific remainder is small, and a platform owner accepts the work. Three repeats are a useful prompt. They are not an automatic mandate. [T61](T61-delivery-judgment.md) still applies to the platform team.

### 7.5 Playbooks, connectors, and harnesses

Reusable objects often include:

- A discovery notebook shape: nouns, verbs, owners, open questions. [T69](T69-learning-an-industry.md).
- A file-feed consumer checklist: completeness, missed file, last complete file.
- A human-wait workflow shape.
- An evaluation harness shape: held-out slice, pass rule, trial caveat.
- A readout shape: ask, evidence, refused options, open gate. [T60](T60-executive-communication.md).

Each object travels as a shape. Client instances stay in the client pack.

### 7.6 Product feedback

Feedback is actionable when it names:

- The repeated need.
- The current gravel-road cost.
- The proposed highway.
- The clients or departments, counted without confidential detail, or described as "three engagements" when names cannot travel.
- The owner asked to decide.

A complaint without a proposed shape is weak feedback. A feature request that hides a one-off custom is also weak.

### 7.7 Confidentiality for internal FDEs

Government employees in this program may later work as internal FDEs. Departments still hold restricted papers. A pattern may travel across departments when policy allows the method to travel. The papers stay. [C02](C02-sdaia-pdpl.md) and [C03](C03-government-generative-ai.md) are background, not legal advice. The client's classification and sharing rules remain the rule. Escalate.

### 7.8 Security of the playbook

The playbook is a store. It can leak. Keep it in the allowed zone. Do not paste client prompts into a public model to "summarize the lesson." [T12](T12-coding-assistants.md) and [T53](T53-ai-security.md) carry that habit. User text and client documents stay untrusted and confidential.

### 7.9 After handover

Field learning does not delay the client's autonomy. Write the pattern after the pack is left, or in parallel if the client pack is already safe. The next engagement opens the pattern, then restarts discovery. [C05](C05-government-verticals.md) and [T69](T69-learning-an-industry.md) forbid copying the last client's nouns.

### 7.10 Healthcare stays operational

A health-access pattern may say: keep urgency with a clinician; hand emergency wording to a human; treat FHIR and HL7 as feeds. It may not carry a care protocol, a diagnosis rule, or a client's patient letters. Give no care protocol.

### 7.11 Timing

Write the lesson while it is still clear, and after the client pack is safe. A pattern written months later loses the failure path. A pattern written before handover can still be useful if it does not thin the client pack. Date the note. A later reader needs to know which engagement generation the lesson came from, without receiving the client's unpublished figures.

### 7.12 What product teams need

A platform owner needs a problem shape, a constraint class, a cost of the gravel road, and a proposed highway. They do not need the client's letters. They do need to know when the pattern does not apply. A vague "clients want AI queues" is weak feedback. A stripped pattern with three repeats and a named owner is actionable.

### 7.13 Negative patterns

A path that failed is also a field pattern. "Live confirmation on a file-only site" is a reusable refusal. "Public model for private batch" is a reusable refusal. Negative patterns save the next engagement from the same incident. Strip the client facts. Keep the constraint and the harm class.

### 7.14 Review of the playbook

A playbook that nobody reviews becomes a second stale store. Name an owner who retires a pattern when it no longer holds. A pattern that assumed a public model for a class of text may be closed by a later ruling. Supersede the pattern. Do not leave both versions unmarked.

### 7.15 The next engagement's first morning

The next engagement opens the pattern, then restarts discovery. The pattern is a question list, not a design. [T69](T69-learning-an-industry.md) collects the new nouns. [C05](C05-government-verticals.md) refuses the copy. Field learning that skips that restart has turned reuse into a template shop.

### 7.16 Pattern versus paper

A field pattern is a reusable lesson: a decision rule, a failure mode, a measurement habit. A client paper is a circular, a letter, a schema, a credential. Patterns may travel when policy allows. Papers stay.

### 7.17 What to send back

Send back the decision, the refused path, the measurement, and the failure that surprised the team. Do not send back identifying rows, prompts with client text, or a watermark. [T12](T12-coding-assistants.md).

### 7.18 The next engagement

The next engagement opens the pattern, then restarts discovery. Copying the last client's nouns is a failure. [T69](T69-learning-an-industry.md) and [C05](C05-government-verticals.md).

### 7.19 Product feedback

If a platform team exists, the pattern is how field work becomes product work. Palantir's public writing on field observations becoming platform work is the historical form of this loop. The FDE still leaves the client able to run.

### 7.20 Security of the playbook

The playbook is a store. Keep it in the allowed zone. Do not paste client prompts into a public model to summarize the lesson.

### 7.21 Healthcare stays operational

A health-access pattern may keep urgency with a clinician and treat FHIR and HL7 as feeds. It may not carry a care protocol or a client's patient letters.

### 7.22 What may travel

A field pattern is a decision rule, a failure mode, or a measurement habit. A client paper is a circular, a letter, a schema, or a credential. Patterns may travel when policy allows. Papers stay.

Send back the decision, the refused path, the measurement, and the surprising failure. Do not send identifying rows, client prompts, or marker strings. Keep the playbook in the allowed zone.

The next engagement opens the pattern, then restarts discovery. Copying the last client's nouns is a failure. [T69](T69-learning-an-industry.md).

A health-access pattern may keep urgency with a clinician. It may not carry a care protocol or patient letters.

Field learning does not delay the client's autonomy. Write the pattern after the pack is left, or in parallel if the client pack is already safe.

### 7.23 The next engagement starts further ahead

The next team opens the pattern, then restarts discovery. The pattern carries the decision, the refused path, and the measurement habit. It does not carry the last client's nouns, papers, or secrets. Government departments still hold restricted papers. Sharing follows the client's rules. Escalate. Not legal advice.

### 7.24 A pattern a later team can open

Write the decision, the refused path, the measurement, and the failure that surprised the team. Strip identifying rows, client prompts, and marker strings. Store the pattern in the allowed zone. The next engagement opens the pattern and then restarts discovery. Field learning does not delay handover.

### 7.25 Security of the lesson

The playbook is a store. Keep it in the allowed zone. Do not paste client prompts into a public model to summarize the lesson. Patterns may travel when policy allows. Papers stay. The next client still gets discovery.

### 7.26 What the next team receives

The next team receives the pattern: decision, refused path, measurement habit, surprising failure. They do not receive the last client's papers, prompts, or nouns as requirements. They restart discovery. Field learning serves the next engagement. It does not delay this client's autonomy.

### 7.27 Pattern note

The pattern note names the decision, the refused path, the measurement habit, and the surprising failure. It strips client papers and identifying rows. The next engagement opens it and restarts discovery.

### 7.28 Sending the lesson without the client

A field pattern is useful only after it has been stripped. Client letters, unpublished waits, secrets, gold labels, and attack text stay in the client pack or stay out of the playbook. The next team receives the problem shape, the constraint, the path that worked, the path that failed, and the condition under which the pattern would not apply. They then restart discovery. A copied design with the last client's nouns is not field learning.

Internal FDEs still respect department confidentiality. A pattern may travel when policy allows the method to travel. The papers stay. Permission is checked before any data reuse. Three repeats are a reason to ask a product owner whether a highway is earned. They are not an automatic build. An engagement that delights one account and sends nothing home remains a services engagement.

### 7.29 Close the loop without taking the papers

Write the pattern after the client pack is safe. Strip names, letters, unpublished figures, secrets, and attack text. Name the owner who can act. Check permission before any data reuse. The next engagement opens the pattern and restarts discovery. A services engagement that sends nothing home leaves the next team at the same starting line.

### 7.30 When a pattern is not ready to travel

A pattern is not ready if it still needs the last client's circular, schema, or letter to make sense. Rewrite the decision in transferable language: the constraint, the path that worked, the path that failed, and the condition that would reopen the choice. If permission to share is missing, keep the lesson inside the client pack and write that the pattern did not travel.

## 8. Worked example on a parallel case

Three invented engagements, none of them the rehearsal, meet a similar pain.

A factory spare-parts desk extracts part codes from technician notes. Low-confidence extracts need a storekeeper to review. An insurance claims desk extracts missing-paper lists from notices. Low-confidence extracts need a clerk to review. A municipal permit desk extracts completeness flags from applications. Low-confidence extracts need a clerk to review.

The gravel road on each site was a local queue: show the extract, the confidence, the source span, and a human accept or correct. The letters, the notes, and the applications stayed in each client's zone.

The field pattern that goes home:

- Shape: low-confidence extracts need a review queue before a write.
- Constraint: the human owns the correction; the extract is not the system of record.
- Path: queue, source span, accept or correct, audit row.
- Failure: auto-write on low confidence; chat transcript as the only queue.
- Evaluation shape: score extract plus human correction, not extract alone.
- Non-applicability: when the extract is already a deterministic lookup from a catalog row.

The client letters do not go home. The unpublished precision figures do not go home. The product owner receives the pattern and a count of three repeats. The owner may accept a highway: a reusable review-queue component. That decision belongs to the owner. The FDE's duty was to send a stripped, actionable pattern.

Permission: none of the three clients granted reuse of their documents. The pattern travels. The data does not.

## 9. Judgment under client constraints

A client may forbid any lesson from leaving, including a stripped method. Honour the written rule. Escalate if the rule is unclear. Do not smuggle a pattern out.

A platform team may want the client's evaluation set as a benchmark. Refuse unless permission and classification allow it. Offer a synthetic set.

An internal department may ask to reuse another department's playbook that still contains restricted papers. Strip, or refuse.

A first engagement may feel unique. Write the pattern anyway, with a narrow non-applicability. The second engagement will test it.

When the client is clinical, strip patient text. Keep the operational boundary. Give no care protocol.

## 10. Where this appears in an FDE engagement

This topic appears after handover, and during the work whenever a pattern repeats. It appears again at the start of the next engagement, when the team reads patterns and then restarts discovery.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha letters, counts, or measurements. When a course morning needs this idea, open the [course map](course-map.md). Open this topic when a rehearsal morning uses the idea. The day's files stay the lab.

On a later client, ask what repeated, what must stay, who can act, and whether permission exists for any data reuse.

## 11. Failure modes

**Nothing sent home.** A services engagement.

**Confidential facts in the playbook.** Letters, identifiers, unpublished figures.

**Custom forever.** The third repeat is still a local rewrite.

**Highway too early.** A platform built on one client's nouns.

**No owner.** Feedback with nobody to act.

**Data reuse without permission.** Next client trained on last client's files.

**Copied design.** Last architecture pasted onto new nouns.

**Attack text stored.** A security lesson kept as a payload.

**Client pack thinned.** The only harness copy left the client.

**Internal confidentiality ignored.** Department papers treated as free to move.

**Pattern without boundary.** Non-applicability omitted.

**Clinical protocol sent home.** Care advice in a playbook.

A weak engineer remembers. A stronger engineer writes a stripped pattern and names the owner.

## 12. Field checklist

1. Lesson captured.
2. Secrets, names, figures, and letters stripped.
3. Pattern shape written.
4. Constraint and non-applicability written.
5. Custom remainder identified.
6. Repeat count noted without confidential detail.
7. Permission checked.
8. Feedback owner named.
9. Client pack left complete.
10. Playbook stored in the allowed zone.
11. Attack text and gold labels kept out.
12. Next engagement told to restart discovery.
13. Date and author named.
14. Internal department rules checked.
15. When the client is clinical, no care protocol travels.

## 13. Artifact or evidence

The learner should be able to produce a **field-pattern note**.

**Must contain.** Shape, constraint, path that worked, path that failed, evaluation shape, non-applicability, stripping statement, permission check, owner, date.

**Must not claim.** That client data may travel because the pattern is useful. That one custom path is already a product. That an unpublished client figure may illustrate the pattern. That internal employment removes confidentiality.

**Traceability.** A later reader can apply the pattern without seeing client letters, and can see who was asked to decide on a highway.

## 14. Course lookup

Open this topic when a morning uses field patterns, reuse, product feedback, or the duty to leave the next engagement further ahead.

| Day | Why this topic |
| --- | --- |
| Week 4 Day 05 | After handover, the lifecycle includes what goes home. T63 sits beside it. |
| Week 1 Day 01 | The operating model already names the field pattern. |
| A later client | A real client starts from method, then restarts discovery. Patterns may help. Copied nouns will not. |
| After the engagement | Write the pattern while the lesson is still clear. |

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What is a field pattern?
2. What may be reused?
3. What must stay confidential?
4. How do gravel road and highway sequence?
5. Why is three repeats a prompt rather than an automatic build?
6. Who must own product feedback?
7. Why must client data stay put without permission?
8. How do internal FDEs still face confidentiality?
9. What belongs in a pattern note?
10. Why must the client pack stay complete?
11. What evidence would change a reuse decision?
12. Why restart discovery on the next client?
13. What must the note not claim?
14. What happens to attack text?

### Transfer prompt

Name one repeated pain at work that should become a pattern. Write the shape, the constraint, and what you would strip. Leave confidential facts in the systems that hold them.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Palantir S-1, 2020. Field observations become platform work.
- Palantir, Dev versus Delta. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- OpenAI, *What FDE means at OpenAI*, 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- Anthropic FDE postings, snapshot. Codify patterns back. Job pages date quickly.
- Course anchors: [T01](T01-forward-deployed-engineer.md), [T63](T63-handover.md), [T69](T69-learning-an-industry.md), [C05](C05-government-verticals.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** What to reuse, what to keep, what to send.
2. **Field pattern.** A reusable lesson, stripped.
3. **Gravel road, then highway.** This client first. Generalize from repeats.
4. **Confidentiality.** Letters and figures stay.
5. **Permission.** Data does not travel by default.
6. **Owner.** Feedback goes to the team that can act.
7. **Three repeats.** A prompt to consider a feature.
8. **Review-queue example.** Three desks. Pattern home. Letters stay.
9. **Next client.** Method transfers. Nouns restart.
10. **Internal FDEs.** Department rules still hold.
11. **Refuse.** Nothing home. Secrets in the playbook.
12. **Artifact.** Field-pattern note.
13. **Neighbors.** T01, T63, T69, C05.
14. **Course lookup.** Week 4 Day 05. After the engagement.
