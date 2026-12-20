# Week 1 Day 03 — DAY PLAN

**Chapter:** `Lecture Notes/Week 01/Day 03.md`  
**Current length:** 6,145 words (section split below). The book’s writing standard still says 4,000–6,500. This brief’s rewrite target is **8,000–11,000**.  
**Constraint:** do not edit files. Do not compute Al-Waha due dates. Do not answer the working-day lab question. Public weekend fact may appear. Counting rule stays in the packet.

---

## Score

**64 / 100** against the extreme-depth brief.  
**82 / 100** against the current writing standard.

The chapter already does the job the book currently asks: fifteen-section spine, Northharbor parallel case, Al-Waha as questions, no lab commands, no Al-Waha due dates, no counting-rule answer. It is a competent 6,000-word lecture. It is not yet a professional-depth chapter on the eight research topics.

| Band | Score | Why |
| --- | --- | --- |
| Spine and voice | 10/10 | All 15 sections present. Claim / request / fact reused. Healthcare stays operational. |
| Spoiler hygiene | 14/15 | Does not name Al-Waha due dates, counting rule, holiday list, start-event answer, hospital ids, retry count, or check strings. Residual risk is that Northharbor’s counting rule is fully worked and could be copied onto Al-Waha by a careless rewrite. |
| Decision teaching | 11/15 | Rules exist. Evidence that would change a decision is thin. Weak-engineer alternatives are listed, rarely shown. |
| Parallel case | 8/10 | Calendar counts are the strongest worked piece. Replay, hold, compensate, and dead letter are one-paragraph sketches. |
| Eight research topics | 10/25 | Named, not taught at working depth. SLA/SLO/SLI is absent. Sagas and durable waits are almost absent. |
| Sources in the body | 4/10 | Anthropic is named. Azure, AWS, Stripe, Hohpe, Garcia-Molina, Google SRE service levels, CloudEvents, Temporal, and RFC 9110 are not taught. Further reading is a paragraph of names. |
| Mixed-background definitions | 4/5 | Terms are defined. Failure windows and operator duties are not. |
| Length vs 8–11k | 3/5 | Sits at the top of the old band, ~2,000–5,000 words short of this brief. |
| Artifact bar | 4/5 | Workflow-note standard is clear. The artifact catalog has no workflow-note entry. |

**Section word counts now**

| Section | Words |
| --- | --- |
| Front matter | 147 |
| 1 Vignette | 529 |
| 2 Why this day | 412 |
| 3 Objectives | 330 |
| 4 Prerequisites | 191 |
| 5 Mental model | 400 |
| 6 Decision rules | 428 |
| 7 Technical foundations | 941 |
| 8 Worked example | 708 |
| 9 Judgment | 240 |
| 10 Al-Waha questions | 582 |
| 11 Failure modes | 239 |
| 12 Checklist | 205 |
| 13 Artifact | 269 |
| 14 Bridge | 136 |
| 15 Review | 388 |

Section 7 is the depth hole. At 941 words it cannot carry idempotent consumers, delivery semantics, sagas, dead letters, SLA/SLO/SLI, calendars, Anthropic patterns, and durable waits.

---

## Gaps

### 1. Idempotent consumer — named, not built

The chapter says: store applied identities; record the identity in the same transaction as the business write; do not key on letter hash or business-object id alone.

Missing professional mechanics, all from Azure’s Idempotent Consumer pattern, Hohpe’s Idempotent Receiver, Stripe, and RFC 9110:

- Three duplicate sources: producer retry after a lost ack; redelivery after a missing consumer ack; crash after the write and before the ack.
- Exactly-once **delivery** is impractical across a distributed system. Brokers that claim exactly-once still cannot control consumer side effects. At-least-once plus an idempotent consumer is **effectively-once processing**.
- Stable key: producer-assigned event id, or CloudEvents `source` + `id`. Not a broker-regenerated transport id, not receive timestamp, not `CorrelationId`.
- Inbox table versus key stored on the business row.
- Check-then-write failure window. Inbox pattern: marker and side effect in one transaction. Companion of the producer **transactional outbox**.
- Concurrent duplicates: uniqueness constraint, not application check-then-set.
- Same identity, different payload: do not silently discard. Dead-letter and alert.
- Broker duplicate detection is a send-side window. It does not replace consumer idempotency.
- Dedup records must outlive broker redelivery **and** operator redrive from a dead-letter store.
- Propagate the idempotency key downstream. Today’s slice is the first gate; Stripe-style keys are the money-rail gate.
- HTTP: PUT/DELETE/safe methods are idempotent by RFC 9110. POST is not, unless the API adds a key. Logging a second arrival is allowed; a second business write is not.
- Natural idempotency: upsert / absolute state versus increment.

### 2. At-least-once — named, not contrasted

The chapter says most streams retry until the consumer is believed to have received the notice.

Missing:

- At-most-once, at-least-once, exactly-once, effectively-once as four different promises.
- AWS SQS standard queues: at-least-once; duplicates possible; consumers must be idempotent.
- Kafka: default at-least-once; consumer crash after process and before offset commit redelivers; Kafka Streams exactly-once does not cover an external claims store or a hospital hold API.
- Azure: Service Bus, Event Hubs, Kafka, RabbitMQ default to at-least-once.
- Guaranteed Delivery (Hohpe): persist until ack. That is how at-least-once is achieved, and why duplicates appear.
- Out-of-order arrival is a separate problem from replay. Sequence numbers do not replace event identity.

### 3. Sagas / compensation — reduced to “release the hold”

The chapter treats compensation as releasing a hold when the next step fails.

Missing Garcia-Molina and Salem, and Azure’s saga pattern:

- A **saga** is a long-lived transaction split into local steps that may interleave with other work. Either every step completes, or compensating steps undo a partial run.
- Compensation is a **semantic undo**, not a database rollback. Releasing a seat does not restore the old seat count, because other reservations may have happened in between.
- Compensations run in reverse order: `T1…Tj, Cj…C1`.
- Compensable, pivot, and retryable steps. Payment and booking are pivot-class writes. Today’s path must stop before the pivot.
- Holds are semantic locks. A hold left open is a dirty reservation other work can see.
- Compensations can fail. Then the file needs an operator, not a silent retry forever.
- Choreography versus orchestration. Day 03’s known path is orchestration: one workflow owns the steps.
- Two-phase commit is the wrong tool across a claims store and a payment rail, or a referral store and a slot API.

### 4. Dead letter channel — named, not operated

The chapter says: after the policy’s retry count, record a dead letter and do not apply the event.

Missing:

- Hohpe **Dead Letter Channel**: the messaging system cannot or should not deliver. **Invalid Message Channel**: the receiver got a message that makes no sense. Those are different faults. A malformed notice and a step that timed out three times are not the same record.
- AWS SQS DLQ: `maxReceiveCount`; inspect; redrive. Redrive can happen long after the first failure, which is why idempotency records must live longer than the first retry window.
- Poison versus transient. Retry transient faults. Do not retry a permanent schema error as if it were a timeout.
- Google SRE: cap retries per request; do not retry at every layer (`4^3 = 64`); exponential backoff with jitter; separate retriable from non-retriable errors; a retry storm is an overload cause.
- After dead-letter, the store must refuse the write. Applying a poison event means a file opened, a payment left, a booking happened, or a hold stayed open.
- A dead letter is an operational object: owner, reason, original identity, attempt count, and a decision to redrive, repair, or close. A silent drop is not a dead letter.
- Temporal’s default activity retry is unlimited. The **client policy** names the count. Platform defaults are not the desk’s rule.

### 5. SLA vs SLO vs SLI — SLA only

The chapter defines SLA as the published promise and SLA clock as the timer. The glossary already has the triad. The chapter never teaches it. Google SRE chapter 4 is on the sources page and unused here.

Needed distinction, without turning Day 03 into an SRE course:

- **SLI:** a carefully defined measured quantity. For this desk, examples are “share of notices assigned within the promise” and “share of second deliveries that opened a second file.” Name the clock, the unit, the inclusion rule, and the window.
- **SLO:** an internal target on that SLI.
- **SLA:** a contract with a consequence if the promise is missed. Google’s test: if nothing happens when the target is missed, it is an SLO, not an SLA.
- Most people who say “SLA violation” mean a missed SLO.
- A board figure with an unnamed start column is not an SLI.
- Day 02 already taught event time versus processing time. Day 03 must add: the SLI is undefined until start, unit, calendar, and counting rule are named.
- Error budgets and nines can be one sentence. Do not import a full SRE chapter.

### 6. Working calendars — four parts, thin domain

The chapter has start, unit, calendar, counting rule. It correctly says Al-Waha’s public weekend is Friday and Saturday, working days Sunday to Thursday, and that this is not a due date and not the counting rule.

Missing professional calendar work, still without answering the lab:

- A date string is not a civil day until the calendar, timezone, and cut-off are known. ISO 8601 is Gregorian. Hijri / Umm al-Qura dates must be converted, not sorted as text. Access language already says this.
- After-hours arrival: the policy says how a timestamp becomes a start date.
- Pause rules: waiting on the claimant, missing documents, site closure. Pause is a policy fact.
- Site calendars can differ. A cluster weekend does not automatically equal every clinic’s hours. Ramadan hours can change clinic time without changing the weekend. Access language already names Ramadan hours.
- Holidays skip even when the weekday would count. Holiday **dates** stay in the client’s file.
- Inclusive versus exclusive start-day counting is a policy sentence. Northharbor may work its own invented rule in full. Al-Waha’s rule stays in the packet.
- Saudi civil-service Sunday–Thursday is public background, not Al-Waha law, and not legal advice. The fictional cluster’s own calendar governs.
- Pin the case clock. A wall-clock sleep does not follow a working-day rule. That habit returns on Week 2 Day 03; Day 03 can plant it.

### 7. Anthropic workflows vs agents — binary slogan

The chapter quotes the workflow/agent distinction and says Day 03 is a workflow day.

Missing from Anthropic, 19 December 2024:

- Both are agentic systems. The architectural split is predefined code paths versus model-directed process and tool use.
- Start with the simplest thing. Many jobs need one LLM call, retrieval, or no model.
- Five workflow patterns: prompt chaining with gates; routing; parallelization (sectioning and voting); orchestrator-workers; evaluator-optimizer.
- Day 03 maps to a **gated chain**: extract under a schema, validate, apply rules, stop. Orchestrator-workers is the wrong family when the steps are already known.
- Agents fit when the number of steps cannot be predicted. Autonomy raises cost and compounding error.
- Augmented LLM: retrieval, tools, memory. A bounded extractor is an augmented call inside a workflow, not an agent.
- Tool design is an interface. The model proposes. The application executes.
- Anthropic’s page now notes that tooling has moved since 2024. Teach the distinction, not a product catalog.

### 8. Durable waits — one sentence

The chapter says the held state must be durable across restart and replay.

Missing:

- Human approval is a **wait state**, not an email. The process may die. The file must still be the same held file.
- Durable execution: persist progress; on restart, resume; do not re-apply completed writes.
- A durable timer can expire a hold TTL. A wall-clock sleep in a worker cannot.
- Wait for a person by signal or stored decision, not by polling a chat transcript.
- Timeout, reminder, and escalation are policy. Day 03 may name them as later operating facts. It must not invent Al-Waha timeout numbers.
- Replay of the start event while the file is held returns the same held file. It does not start a second wait.
- NIST AI RMF GOVERN 3.2 and MAP 3.5: human oversight roles are defined and documented. A named coordinator is that control.

### Other chapter gaps

- Event contracts: trusted fields, owner, tolerant reader, fail on missing required fields. FHIR: ignore unknown elements. Do not treat letter text as a trusted field.
- Sequence versus identity: higher sequence is a later letter about the same referral; same `event_id` is a replay. The chapter mentions sequence once.
- In-force selection is present. Effective dating, site match, and “record the version used” need a worked Northharbor paragraph with evidence, not only a rule.
- Duplicate detection versus replay is present. The open-work store needs a clearer “flag and still stop” path.
- Judgment (240 words) and failure modes (239) are too short for a client-constraint chapter.
- Further reading does not cite the sources this day actually needs.
- Artifact catalog has no workflow-note entry. The chapter invents the bar locally. A rewrite can keep the local bar; the catalog gap is a book issue, not a Day 03 spoiler.
- How-to-use still says 20–30 minutes. An 8–11k chapter needs a split: lecture core versus after-class reference.

---

## Sections — rewrite plan, 8,000–11,000 words

Target **9,400–9,800**. Keep the fifteen-section spine. Do not collapse files. Do not add Al-Waha answers to buy length.

| Section | Now | Target | What to do |
| --- | --- | --- | --- |
| Front | 147 | 180 | Keep the healthcare and parallel-case warnings. |
| 1 Vignette | 529 | 750 | Keep Northharbor. Add a fourth ordinary failure: a process restart that lost the held file, or a hold left open after a failed next step. Keep the director’s sentence as a claim. |
| 2 Why this day | 412 | 600 | Tie the day to syllabus “AI Automation & Workflow Orchestration” and to competencies: smallest approach, integrate with real systems, human step before write. Name the two cheap-to-get-wrong decisions: replay creates a second object; machine writes past the person. |
| 3 Objectives | 330 | 450 | Add SLO/SLI, saga, durable wait, and “effectively-once processing” as outcomes. Keep workflow-note outcome. |
| 4 Prerequisites | 191 | 250 | Keep the non-lab statement. Add: this chapter will not compute Al-Waha due dates or answer the working-day question. |
| 5 Mental model | 400 | 750 | Keep four objects: event, identity, clock, human gate. Add three stores. Add a fifth picture: **durable wait**. Show that letter content is not identity. |
| 6 Decision rules | 428 | 800 | Keep the current order. Add rules: choose the contract identity; commit marker and write together; compensate in reverse; dead-letter invalid and exhausted events on different records; refuse a due date if any clock part is missing; durable-wait rather than poll; workflow unless steps cannot be written down. For each rule: do, refuse, evidence that would change it. |
| 7 Foundations | 941 | 3,200 | This is the expansion. Subsections below. |
| 8 Worked example | 708 | 1,500 | Keep Northharbor counts, with the existing warning that they are not a method for any other client. Add worked replay, identity collision, duplicate flag, in-force versus draft, hold-and-compensate, retry-then-dead-letter, durable hold across restart, queued when no live rail. Do not add Al-Waha dates. |
| 9 Judgment | 240 | 500 | Authority, money, scarcity, evidence, residency, honest interfaces, time. Add: a guessed calendar is an audit failure; a lost wait is an operational failure. |
| 10 Al-Waha questions | 582 | 700 | Questions only. Public facts only. See spoilers. |
| 11 Failure modes | 239 | 500 | Keep generic. Add: keying on letter hash; check-then-write race; treating SLO as SLA; retrying a poison event; compensation that restores a stale snapshot; wait held only in process memory; agent loop on a known path. |
| 12 Checklist | 205 | 320 | Add SLI definition, durable wait, dead-letter owner, calendar citation, no live promise without a live interface. |
| 13 Artifact | 269 | 450 | Keep workflow note. Require human step, replay rule, clock parts as **named documents** rather than computed Al-Waha dates, criteria version, fault path, non-goals. |
| 14 Bridge | 136 | 180 | Send the reader to student background. Do not preview packet answers. |
| 15 Review | 388 | 550 | Add questions on SLO/SLI, saga versus rollback, dead letter versus invalid message, durable wait. Further reading must name the sources actually used. Transfer prompt stays on the reader’s own desk. |

**Section 7 subsection budget (~3,200 words)**

1. Events, contracts, two clocks, sequence, tolerant reader — 350  
2. Delivery semantics: at-most-once, at-least-once, exactly-once, effectively-once — 300  
3. Idempotent consumer: key, inbox, atomic commit, uniqueness, payload mismatch, TTL, downstream keys — 500  
4. SLA, SLO, SLI, and the SLA clock — 350  
5. Working calendars as domain facts — 400  
6. In force, draft, in-flight — 200  
7. Sagas, holds, compensation, pivot — 400  
8. Retries, backoff, dead letter versus invalid message — 350  
9. Durable waits and human approval as state — 200  
10. Workflow versus agent, Anthropic patterns, bounded extractor, privilege — 250  

Instructor split, if the book later updates how-to-use: lecture the vignette, mental model, rules, and Northharbor example. Leave section 7 as the after-class professional reference.

---

## Sources

Summarize. Do not paste. Prefer primary pages.

**Must teach in the body**

| Topic | Primary source | What to take |
| --- | --- | --- |
| Idempotent consumer | [Azure Idempotent Consumer](https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer) | At-least-once; effectively-once; stable key; inbox; atomic commit; uniqueness; concurrent duplicates; TTL; broker dedup is not enough. |
| Idempotent receiver | [EIP Idempotent Receiver](https://www.enterpriseintegrationpatterns.com/patterns/messaging/IdempotentReceiver.html) | De-dup or naturally idempotent message semantics. |
| At-least-once | [AWS SQS at-least-once](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html); [Kafka delivery semantics](https://kafka.apache.org/documentation/#semantics) | Duplicates happen. Design the consumer to be idempotent. Kafka exactly-once does not cover external side effects. |
| HTTP / API idempotency | [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods); [Stripe idempotent requests](https://docs.stripe.com/api/idempotent_requests) | Repeatable intended effect. POST needs a key. Same key, different params is an error. Keys expire; then reconcile, do not blindly retry. |
| Event identity | [CloudEvents spec](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md) | `source` + `id` identifies an event across redelivery. |
| Outbox / inbox | [Azure transactional outbox](https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos) | Persist state and event together. Consumers still must be idempotent. |
| Sagas | Garcia-Molina and Salem, *Sagas*, 1987, [Princeton TR](https://www.cs.princeton.edu/techreports/1987/070.pdf); [Azure Saga](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga) | Semantic compensation; reverse order; not a rollback; pivot; orchestration versus choreography. |
| Dead letter | [EIP Dead Letter Channel](https://www.enterpriseintegrationpatterns.com/patterns/messaging/DeadLetterChannel.html); [Invalid Message Channel](https://www.enterpriseintegrationpatterns.com/patterns/messaging/InvalidMessageChannel.html); [SQS DLQ](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) | Cannot deliver versus makes no sense. Inspect, do not apply. Redrive later. |
| Guaranteed delivery | [EIP Guaranteed Delivery](https://www.enterpriseintegrationpatterns.com/patterns/messaging/GuaranteedMessaging.html) | Persist until ack. That is why duplicates exist. |
| Retries | [Google SRE cascading failures](https://sre.google/sre-book/addressing-cascading-failures/); [handling overload](https://sre.google/sre-book/handling-overload/) | Cap retries. Backoff with jitter. Do not retry at every layer. Separate retriable errors. |
| SLA / SLO / SLI | [Google SRE Service Level Objectives](https://sre.google/sre-book/service-level-objectives/) | SLI measured; SLO target; SLA contract with consequence. Most “SLA” talk is an SLO. |
| Workflow vs agent | [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents), 19 Dec 2024 | Predefined paths versus model-directed process. Five workflow patterns. Simplest thing first. |
| Durable waits | [Temporal durable execution](https://docs.temporal.io/durable-execution); [Temporal approval pattern](https://docs.temporal.io/design-patterns/approval) | Wait survives restart. Durable timers. Human decision as a signal. Default unlimited retry is not the client policy. |
| Contracts | [FHIR versions / unexpected elements](https://www.hl7.org/fhir/versions.html); [Fowler Tolerant Reader](https://martinfowler.com/bliki/TolerantReader.html) | Ignore unknown fields. Fail on missing required fields. |
| Human oversight | NIST AI RMF 1.0, GOVERN 3.2, MAP 3.5 | Named roles for human-AI oversight. |
| Untrusted text | OWASP LLM Top 10 2025, LLM01 and LLM06 | Letter text is untrusted. Excessive agency is extra function, permission, or autonomy. Day 04 owns injection depth; Day 03 plants the boundary. |
| Calendars | [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html); access language Hijri note; [Umm al-Qura](https://www.ummulqura.org.sa/) as background | A date string is not a civil day until the calendar is known. Convert Hijri. Do not sort it as text. |
| Saudi background | sources.md civil-service Sunday–Thursday; HRSD leave regulations as public context only | Background, not Al-Waha law, not legal advice. |

**Already on `Lecture Notes/sources.md` and still unused in this chapter:** Azure idempotent consumer; AWS SQS at-least-once and DLQ; Stripe; Hohpe dead letter; Garcia-Molina sagas; Google SRE SLI/SLO/SLA; Hijri / Umm al-Qura.

**Course anchors only:** syllabus Day 3; case README; `access_language.md`; Day 03 `00-background.md` and `04-words.md`; Day 01 and Day 02 lectures; frameworks; glossary; lifecycle.

---

## Spoilers

The current chapter is clean. The rewrite must stay clean.

**Do not write**

- Any Al-Waha due date, worked count, or holiday-adjusted example.
- The working-day lab answer, including whether Friday is counted, whether the start day counts, or what the counting rule says.
- Al-Waha holiday dates.
- The Al-Waha SLA start-event answer, even though later student pages name it. The lecture is pre-lab. Background’s procedure is not a license to answer the knowledge question.
- Packet paths, commands, `wf-intake` walkthroughs, check strings, scenario names, gold rows, `knowledge.md` answers.
- Hospital-id maps, which site has no slot API, which criteria page is in force, the retry count, hold TTL values.
- Watermarks, national ids, letter attack text, PHI.
- Solution_Copy, course_design, instructional, problem_simulation.
- A Northharbor counting rule presented as “the” working-day method. Keep the sentence already in the chapter: Northharbor’s counts are not a method for any other client.

**May write, as already public**

- Al-Waha is a fictional health cluster. Patient access. A referral is a request from a local clinic for a hospital appointment.
- Weekend is Friday and Saturday. A working day is Sunday to Thursday. Those are calendar facts, not a due date, not the counting rule.
- Access language: SLA clock counted in working days; holidays pause service clocks; Ramadan hours differ; Hijri dates must be converted.
- Day 01 and Day 02 finished work. Today the stream, SLA policy, and calendar arrive. The path stops for a person. Booking is not today’s job.
- Architect card: do not promise a live slot where none exists.
- Coordinator holds accept / return / redirect. Human approval is a coordinator decision. A clinician assigns urgency. The assistant does not triage.

**Al-Waha section stays questions**

Ask which document names the start, unit, calendar, holidays, and counting rule. Ask what a second delivery does. Ask where the path stops. Do not answer.

**Northharbor may be worked in full**

Invented Saturday–Sunday weekend, invented holiday, invented three-day promise, invented counting rule. Label every date as Northharbor. Repeat that the method is “read this client’s policy,” not “copy these dates.”

---

## Rewrite order

1. Expand section 7 from the sources above. That is most of the new words.  
2. Deepen the Northharbor worked example so replay, saga, dead letter, and durable wait are shown, not only named.  
3. Add SLA/SLO/SLI without turning the day into SRE.  
4. Keep section 10 as questions. Recheck every Al-Waha sentence against the spoiler list.  
5. Point further reading at the sources actually used.  
6. Hit 8,000–11,000. Stop before 11,000. Do not pad with Al-Waha answers.

The chapter is ready to expand. It is not ready to be treated as professionally deep on idempotent consumers, at-least-once delivery, sagas, dead letters, SLA/SLO/SLI, working calendars, Anthropic workflows versus agents, or durable waits.
