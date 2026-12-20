# Week 1 Day 03 — Intake that stops for a person

This chapter is the third morning of the Al-Waha rehearsal. It teaches the professional idea of the day. Read it before you open the day's student copy.

The client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

The parallel case is an insurance claims desk. The skill is the same skill you will need at Al-Waha: take a submitted notice, follow a known path, keep a clock honest, refuse a second payment, hold a file across a restart, and stop where a person still owns the decision.

If this chapter needs longer than one sitting, read the vignette, the mental model, the decision rules, and the Northharbor worked example first. Section 7 is the after-class professional reference.

## 1. Field vignette on a parallel case

Northharbor Mutual is an invented insurer. Brokers, policyholders, and a partner loss-adjusting firm send first notices of loss. Staff call that notice an FNOL.

On a Monday morning the operations director asks for a faster desk. In her words, the desk should "read the notice, open the claim, and pay the small ones the same day." That sentence is a **claim** in the course sense: her sentence, or a figure she published, still waiting for evidence. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. Week 1 Day 01 taught that distinction. It still governs this morning.

The claims supervisors talk about four ordinary failures.

The first failure is a second payment. The broker portal retries a notice when the acknowledgement is slow. The desk treats the retry as a new claim. Finance then sees two payment authorizations for one loss. A **replay** is a second delivery of a notice the desk has already seen. The same harm appears when a consumer writes the claim file, crashes before it acknowledges the notice, and a second worker writes the file again.

The second failure is a clock that nobody can defend. Northharbor publishes a service promise: an adjuster must be assigned within a stated number of working days after the notice arrives. A **service-level agreement**, or SLA, is that published promise, with a consequence if the promise is missed. An **SLA clock** is the timer that starts, pauses, and expires under the promise. One supervisor starts the clock when the notice is typed into the claims system. Another starts it when an adjuster first opens the file. A third counts every calendar day, including the insurer's weekend. The board pack quotes a fourth figure from a dashboard whose start column nobody can name. Week 1 Day 02 taught that a number on a slide is a display until the system of record is named. A due date needs the same named store.

The third failure is a payment that left before an adjuster saw the file. A clerk authorized a small household claim from the notice text. The in-force policy schedule excluded that peril for the address on the notice. The payment had to be recovered. A later clerk placed a short reserve on a similar file, then the next step failed. The reserve stayed open. Other work could still see that reserved amount. The file waited on a person who had never been asked.

The fourth failure is a wait that lived only in a running process. An overnight restart cleared the worker's memory. In the morning the claim that had been waiting for an adjuster appeared as unassigned. A second intake run opened a second held review. Human approval had been treated as an email, and the email's process had died.

The director's wish is a same-day payer. The supervisors' facts are a replay, a disputed clock, a payment that skipped the person who owns the decision, a reserve left open, and a held file that failed to survive a restart. Your job is to name the path from a submitted notice to a held adjuster review, and to leave a record that another engineer can run.

Northharbor's weekend is Saturday and Sunday. That sentence is a domain fact about this invented insurer. The counting rule lives in Northharbor's service policy and holiday calendar. You read those documents. Another client's calendar, and your own memory, stay unused as a substitute.

The desk you design today opens one claim file for one notice, starts the clock from the event the policy names, records the coverage document that was in force when the notice arrived, flags a possible duplicate, keeps the held review durable, and stops. An adjuster holds the next decision. Payment waits.

## 2. Why this day exists in an FDE engagement

Week 1 Day 01 was arrival: a narrow access grant, secrets and patient text kept out of prompts, interviews with people who live with the work, and a sketch of the three places a system can run. A leader's sentence stayed a claim.

Week 1 Day 02 was measurement and choice. A figure stayed a claim until a baseline printed it, or until you could point at the number in a file. The smallest-approach frame still holds: a person-owned decision stays blocked; a fact in a table starts with a query, a rule, or a workflow; a known path makes a workflow the cheaper family.

Today is the first thin slice of a working system. The engagement lifecycle calls this movement "prove a thin slice." A thin slice is a short, complete path that can be scored. It is complete when it starts at a real event, applies the client's rules, and stops at a named human step. It is thin when it refuses the later jobs that the sponsor already wants.

The syllabus names this morning "AI Automation & Workflow Orchestration." Those bullets ask you to design workflows that use orchestration and business-automation patterns, and to integrate models, APIs, databases, and tools into an end-to-end path. In the field those bullets are a known path with a clock, a replay rule, and a person at the end. A demo that "handles claims" or "handles referrals" can hide two decisions later weeks cannot repair cheaply.

The first decision is whether a second delivery of the same event creates a second business object. Most operational streams retry. A consumer that treats every arrival as new work will open a second file, a second approval, or a second payment. The second decision is whether the machine stops before a person has approved the irreversible step. If those decisions are wrong on Day 03, every later agent and booking path inherits a system that pays twice or writes past the human gate.

This day also exists because working calendars are domain facts. The client publishes which days count, which days are weekend, which dates are holidays, and which event starts the clock. An engineer who invents that calendar from memory has left the client's rule. Private conventions fail an audit. A guessed due date is a service harm even when the arithmetic is tidy.

A forward deployed engineer, or FDE, sits with one client, works inside that client's constraints, and leaves something the client can run. The competencies under load today are the smallest approach that can work, integration with the systems the client actually runs, and a human step before an irreversible write. On an insurance desk, money leaves once and an adjuster still owns payment. On a patient-access service, a machine asked only to prepare the file leaves accept, return, and booking with the coordinator.

Week 1 Day 04 will put a person in front of tools. That later day can book only because today learned to stop. If intake already pays, accepts, returns, or books, the later agent inherits a write path that never learned to wait. Day 04 will add tools and a caller. Day 05 will score the proof. Those later days inherit whatever Day 03 left: a path that waits, or a path that treated approval as a courtesy.

## 3. Learning objectives

By the end of this chapter you should be able to do the following work on a client you have not yet seen.

You can name an **event** as one notice that something happened, and an **event contract** as the published shape of that notice: trusted fields, owner, and clock. You can keep letter text as content, ignore an unknown field, and fail when a required field is missing.

You can explain **idempotency** as the property that doing the same operation twice leaves the same business result as doing it once. A second delivery of the same event identity leaves one claim file, one approval, and one payment. You can name the three ordinary sources of a duplicate, and you can explain **effectively-once processing** as at-least-once delivery plus an idempotent consumer.

You can distinguish **at-most-once**, **at-least-once**, **exactly-once**, and **effectively-once** as four different promises. You can say why a broker that claims exactly-once delivery still leaves consumer side effects in a claims store or a hospital hold API outside that claim.

You can treat an SLA clock as a named start, unit, calendar, and counting rule. You can distinguish an **SLI**, an **SLO**, and an **SLA**. Working days, weekends, holidays, after-hours arrival, and pause rules are domain facts that must be read before any due date is written.

You can distinguish a document that is **in force** from a draft. Status, dates, and site make a document the rule today. An in-flight piece of work keeps the criteria version it started on, unless the client's own rule says otherwise. The path records the version it used.

You can name a **hold** as a short reservation and a semantic lock; a **saga** as a long-lived path of local steps that either all complete or are undone by compensating steps; **compensation** as a semantic undo that runs in reverse order; a **dead letter** as the record that an event was left unapplied after the policy's retry count; and an **invalid message** as a notice the receiver cannot make sense of.

You can name a **durable wait** as a held state that survives a process restart and a replay of the start event. Human approval is that wait.

You can choose a **workflow** when the path is known, and keep an **agent** for work whose step count cannot be written down in advance. Anthropic's note states that a workflow uses predefined code paths, while an agent lets the model direct its own process and tool use. Today's path is a gated chain: extract under a schema, validate, apply rules, and stop.

You can write a one-page workflow note that names the human step, the replay rule, the clock documents, the criteria version, the fault path, and the non-goals.

You can keep healthcare language operational. A coordinator holds an approval. Booking is a later job. A sentence in a letter leaves the slot unassigned. Care protocols stay with clinicians.

## 4. Prerequisites, and a statement that this chapter does not cover the lab steps

You should already be able to separate a claim, a request, and a fact. You should already know that a document in force beats a leader's wish, and that the smallest approach that can work is the family that can clear a measured gate.

You should also be able to read an event record, a policy page, and a calendar file as three kinds of evidence. The event says what arrived. The policy says what the desk must do. The calendar says which days the clock may count. Week 1 Day 02 already taught event time and processing time. Today those two clocks sit beside a third named start: the SLA start the policy names.

This chapter teaches the professional idea of intake. Lab steps live in the student copy: commands, file paths, check strings, and scored answers. Al-Waha due dates, the working-day question, holiday dates, the start event, hospital identifiers, and the retry count are earned from the cluster's documents after you open that copy. The student copy is the procedure. This lecture is the judgment that procedure is built to test.

If you have not yet read Week 1 Day 01 and Week 1 Day 02, read those chapters first.

## 5. Mental model

Hold five objects in mind, then the stores that keep them honest.

The first object is the **event**. An event is a notice that a business fact happened at a named time. The letter that travelled with it is content. A consumer that treats the letter as the event will miss the identity of the delivery, the sequence of later corrections, and the clock the contract named. Identity lives in the fields the contract names.

The second object is the **identity of the delivery**. The same identifier can arrive twice, because networks retry and portals retry. Idempotency is the rule that the second arrival of that identifier leaves the business store unchanged. The desk may log the second arrival. A second file, approval, or payment stays unopened. A letter hash is a weaker key. The business-object identifier alone is duplicate detection across notices. Replay protection for one notice is a separate rule.

The third object is the **clock**. Event time is when the business fact happened. Processing time is when a system recorded it. The SLA clock is a third named start, taken from the policy, counted in the unit the policy names, on the days the calendar allows. An SLI stays undefined until start, unit, calendar, and counting rule are named.

The fourth object is the **human gate**. A workflow may prepare a file. A person who owns the decision still holds the irreversible step. On Northharbor that person is the adjuster, and the irreversible step is payment. On a patient-access desk the coordinator holds accept, return, or redirect. A clinician assigns urgency. The assistant hands emergency wording to a human.

The fifth object is the **durable wait**. Human approval is a state the process can leave and later resume. The held file lives in a store. If the worker restarts, or the start event is replayed, the file is still the same held file. A wait that lives only in process memory fails at the next restart.

Around those five objects sit three supporting stores.

The **criteria store** holds rule documents. Status, dates, and site decide which document is in force. The path records the identifier and the version it used.

The **open-work store** holds files already open, so a possible duplicate can be flagged for the person. A duplicate flag still stops. The machine leaves both notices unmerged and unpaid.

The **fault store** holds retries, compensations, invalid messages, and dead letters. A **retry** is a request to try a step again. After the policy's count, an exhausted event becomes a dead letter. A malformed notice becomes an invalid-message record. If a hold is taken and the next step fails, the workflow compensates by releasing the hold.

The path can be written down: read the named fields, select the in-force document, check for an open duplicate, start the clock, prepare the file, and stop. An agent would let a model choose the next step. That flexibility belongs to a path the client has left unpublished.

A language model may still sit inside this workflow as a bounded extractor. It may propose a specialty, facility, peril, or address from free text, under a schema the application then validates. The model proposes. The application executes. A fluent extraction stays a proposal. Payment and the due date remain with the application and the policy. The extractor holds the read of the letter. Write tools stay with the application, behind the human gate.

## 6. Decision rules and heuristics

Use these rules in the order written. For each rule: do the named action, refuse the cheap substitute, and name the evidence that would change the decision.

**Name the event before you name the work.** Ask which notice starts the path, who owns it, and which fields the contract says a consumer may trust. A published contract that names a different start event or owner would change the design.

**Choose the identity the contract names.** Use a producer-assigned event identity, or CloudEvents `source` plus `id`. Leave transport ids, receive timestamps, shared correlation ids, letter hashes, and the business-object id unused as the replay key. A contract revision that names a different stable identity would change the key.

**Treat a second delivery of the same event identity as a no-op on the business store.** Log the second arrival if operations needs the count. Leave a second file, approval, or payment unopened. Two different identities for the same loss are duplicate detection: flag the later notice and still stop for the person. A client policy that a replay must reopen work would change the replay rule.

**Commit the applied identity and the business write together.** Write the inbox marker and the claim file in one transaction. A later marker leaves a crash window. An application check leaves a race. A payment-rail call that cannot join the transaction changes the store design: record an in-progress marker, call with a propagated key, and reconcile a stale in-progress row before acknowledging a redelivery.

**Read the clock from the policy, then read the calendar.** Ask which event starts the SLA, which unit is used, which days count, which dates are skipped, how an after-hours timestamp becomes a start date, whether the clock pauses, and whether the day of the start event counts. Leave a due date unwritten if any part is missing. A later policy or calendar file would change a written due date.

**Name the SLI before you quote a board figure.** Name the measured quantity, the clock, the unit, the inclusion rule, and the window. An SLO is the internal target. An SLA is a contract with a consequence if the promise is missed. A miss with no named consequence is an SLO.

**Select the document that is in force when the work starts.** A draft stays a draft. An in-flight file keeps the version it started on, unless the client's rule says otherwise. Record the identifier and the version. A later in-force page, plus a client rule that in-flight files move, would change the selected document.

**Stop at the person who owns the irreversible step.** If payment waits, the workflow ends at a held review. If booking waits, the workflow may reserve and leave the booking unmade. A later in-force rule that moves the write, plus a named person who still owns it, would change the stop.

**Hold the wait as durable state.** Persist the held file. Wait for a person by a stored decision or a signal. Replay of the start event while the file is held returns the same held file. A client timeout, reminder, or escalation rule would change the wait.

**Compensate a hold when the next step fails.** Release the reservation, record the release, and leave the file waiting. Run compensations in reverse order. Write a new release. A completed payment, which is a pivot, would change the compensation. Today's path stops before that pivot.

**Retry a transient fault, and stop at the client's count.** Use backoff with jitter. Cap retries at one layer. Record a permanent schema error as a permanent fault. The client's written retry policy would change the count.

**Dead-letter invalid and exhausted events on different records.** A notice that makes no sense is an invalid message. A step that timed out until the policy's count closed is a dead letter. After either record, the store refuses the write. A dead letter needs an owner, a reason, the original identity, the attempt count, and a decision to redrive, repair, or close. Idempotency records must outlive the first retry window, because redrive can happen later.

**Keep the letter as data.** A sentence inside a notice or a referral letter is content to be read. The application decides what may run. Week 1 Day 04 will teach this trust boundary as injection.

**Prefer a workflow when the path is known.** Use an agent when the number of steps cannot be predicted. Autonomy trades latency and cost for flexibility, and compounding errors rise with it. A later job whose steps cannot be written down would change the family.

**Name the system of record for the due date.** The policy and the event clock, counted on the published calendar, are the store. Two accounts that disagree stay as two accounts until someone with authority settles them.

**Promise a live capability only where the live interface exists.** If a site has no live slot API, or a payment rail has no live authorization API, the honest status is queued, waiting, or unavailable.

## 7. Technical foundations at working professional depth

This section is the working knowledge a practitioner needs before sitting with the Northharbor supervisors. Commands stay in the lab. Public sources are summarized.

### Events, contracts, two clocks, sequence, and a tolerant reader

A producer publishes a notice when a business fact happens. A consumer reads that notice and applies a known path. The event contract names the topic, the required fields, the owner, and the meaning of each clock field. A **topic** is the name of the event, such as `claim.submitted` on this invented desk. Trusted fields on Northharbor include the event identity, the event clock, the sequence, the claim key, the policy key, and the site. Notice text is content.

A **tolerant reader**, in Martin Fowler's sense, takes the fields it needs and ignores unknown fields. FHIR versioning practice gives the same consumer rule: ignore unexpected elements. Fail when a required field is missing. Guessing a missing event identity, clock, or site produces a file the later audit cannot defend. Letter text stays content for identity, clock, and payment authority.

**Event time** is when the business fact happened. **Processing time** is when a later system stored or forwarded it. The policy names which clock is the SLA start. A start at submission is a different promise from a start at first human touch. Week 1 Day 02 already required you to name the clock before you trusted a wait figure. Today the named clock becomes a due date only after the calendar and the counting rule are read.

A later notice about the same business object may carry a higher **sequence** number. The same event identity is a replay. A higher sequence is a later letter about the same claim or referral. Apply events in sequence order even when the file arrives out of order. Out-of-order arrival is a separate problem from replay.

CloudEvents states that producers must ensure `source` plus `id` is unique for each distinct event, and that events with identical `source` and `id` are duplicates. That pair is a stable identity across redelivery. A regenerated transport id, a receive timestamp, and a correlation id shared by a request and its replies are weaker identities.

### Delivery semantics: at-most-once, at-least-once, exactly-once, and effectively-once

**At-most-once** delivery means a notice is delivered zero or one times. Loss is allowed. Kafka can get this shape by committing the consumer offset before processing. If the process then crashes, the notice may never be applied. A lost first notice is a file that never opened.

**At-least-once** delivery means a notice is delivered one or more times. Duplicate delivery is allowed. Hohpe and Woolf's Guaranteed Delivery pattern persists the message until the receiver acknowledges it, which is why a crash after the write and before the acknowledgement produces a second delivery. Amazon SQS standard queues document at-least-once delivery and tell the application to be idempotent. Azure states that Azure Service Bus, Azure Event Hubs, Apache Kafka, and RabbitMQ provide at-least-once delivery by default.

**Exactly-once** delivery is the stronger claim that a notice is delivered once. Azure states that exactly-once delivery is impractical across a distributed system. Brokers can guarantee operations they directly control, such as writing back to the broker. Side effects in an external claims store, a payment rail, or a hospital hold API sit outside that guarantee. Kafka Streams can provide exactly-once processing inside Kafka topics under a transaction. Other destination systems need their own cooperation. Kafka's default remains at-least-once.

**Effectively-once processing** is at-least-once delivery plus a consumer that ignores duplicates. The broker may deliver twice. The business store still holds one file.

Azure's idempotent-consumer page names three duplicate sources: a producer retry after a lost acknowledgement; redelivery after a missing consumer acknowledgement; and a crash after the business write and before the acknowledgement. A fourth source is an operator redrive from a dead-letter store, sometimes days after the first failure.

Broker duplicate detection is a send-side window. Azure Service Bus can discard a repeated `MessageId` inside a configured history window. Consumer idempotency still covers redelivery after a missing acknowledgement, and notices that arrive after the window expires.

### Idempotent consumer: key, inbox, atomic commit, uniqueness, payload mismatch, lifetime, and downstream keys

Hohpe and Woolf's Idempotent Receiver pattern states the consumer duty: design a receiver that can safely receive the same message multiple times, either by explicit de-duplication or by naturally idempotent semantics. An upsert, or a write that sets an absolute state, produces the same result whether it runs once or many times. An increment changes the store on every run. Use a stored identity when the operation creates a file, a payment, or a hold.

Azure's Idempotent Consumer pattern is the working design. Read the notice. Extract a stable key. If the key is already stored, acknowledge the duplicate and return the earlier outcome. If the key is new, apply the business write and record the key in one atomic operation, then acknowledge. Use a producer-assigned message identifier or a business-level idempotency key. Leave correlation ids, regenerated transport identifiers, and receive timestamps unused as the key. For CloudEvents, `source` plus `id` is the stable pair.

An **inbox** is a dedicated table with one row per processed key. The other shape stores the key on the business row the notice creates. Either shape is acceptable when the key is stable and the commit is atomic. A check-then-write flow has a failure window: if the consumer writes the claim file and then records the key later, a crash leaves the file open and the key unrecorded, and the next redelivery opens a second file. The inbox pattern closes that window by committing the marker and the side effect together. The inbox is the consumer-side companion of the producer **transactional outbox**, which writes business state and the outgoing event in one transaction. Consumers still must be idempotent, because the relay can publish the same event more than once.

Concurrent duplicates need a uniqueness constraint. Two workers can both pass an existence check before either commits. The database is the arbiter. A unique index lets one insert succeed and the other fail as a duplicate. Use an atomic insert or a set-if-absent.

Same identity and a different payload is a fault. Azure's worked example compares a stored request hash or immutable business fields when a create conflicts. Matching content is a duplicate. Differing content goes to a dead-letter queue and raises an alert. Silent discard would hide a producer that reused an identity.

Dedup records must outlive broker redelivery and operator redrive, including dead-letter resubmission long after the normal window. A time-to-live that expires too early reopens the duplicate window.

Propagate the idempotency key downstream. An idempotent intake consumer leaves the payment rail and the hold API unprotected until those calls carry their own keys. Stripe documents idempotent requests: a retry with the same key returns the saved result, and the same key with different parameters is an error. Stripe's version-1 keys expire after at least twenty-four hours; after expiry, reconcile before a new request. Today's slice is the first gate. The money rail, on a later day, is a second gate.

RFC 9110 section 9.2.2 states that a method is idempotent if the intended effect of multiple identical requests is the same as the effect of one request. PUT, DELETE, and safe methods are idempotent. POST becomes safe to retry when the API adds a key. Logging a second arrival is allowed. The business write stays single. When several independent consumers read the same channel, key the completion record on consumer identity plus message identity.

### SLA, SLO, SLI, and the SLA clock

Google's *Site Reliability Engineering* chapter on service level objectives separates three words that ordinary speech collapses into "SLA."

An **SLI**, or service level indicator, is a carefully defined quantitative measure of some aspect of the service. For this desk, two indicators matter: the share of notices assigned within the promise, and the share of second deliveries that opened a second file. An SLI names the clock, the unit, the inclusion rule, and the window. "Share of notices assigned within three working days, clock starting at the event the policy names, counted on the published calendar, over the last four weeks" is an SLI. "The board's assignment figure" remains a display until those parts are named.

An **SLO** is an internal target on that SLI. An **SLA** is a contract with a consequence if the promise is missed. Google's test: ask what happens if the target is missed. A miss with no named consequence is an SLO. Most people who say "SLA violation" mean a missed SLO. The SLA clock is the timer that serves the published promise.

Day 02 taught that a wait chart stays undefined until the start column is named. Day 03 adds that the SLI stays undefined until start, unit, calendar, and counting rule are named.

The SLA clock has four parts: the **start event** named by the policy; the **unit**, which may be hours, calendar days, or working days; the **calendar**, which names the days the clock counts, the weekend it skips, and the holidays it skips; and the **counting rule**, which says whether the start day counts, whether counting begins on the next working day, and whether the clock pauses while the file waits on the claimant. If any of those four parts is missing, the honest output is an open question. A guessed date fails the audit.

### Working calendars as domain facts

A working calendar is a domain document. The engineer reads it. A date string becomes a civil day after the calendar, the timezone, and the cut-off are known. ISO 8601 gives an unambiguous Gregorian representation, year-month-day, and a way to write local time with an offset. Access language already states that a Hijri date must be converted before any sort against a Gregorian date. Umm al-Qura is public background. Course laws stay fictional. A stored Hijri date is a calendar string. The SLA clock still needs the converted civil day.

After-hours arrival is a policy fact. The policy says how a timestamp becomes a start date, including arrival after the desk has closed. Pause rules are also policy facts: a clock may pause while the desk waits on the claimant, while required documents are missing, or while a site is closed. Site calendars can differ. A cluster weekend and a clinic's hours are separate facts. Access language already names Ramadan hours, which can change clinic time while the weekend stays the same. Holidays skip even when the weekday would count. Holiday dates stay in the client's file.

Inclusive versus exclusive start-day counting is a policy sentence. One client may count the start day when that day is a working day. Another client may begin on the next working day. Northharbor works its own invented rule in full in Section 8. That worked rule is Northharbor's rule. Al-Waha's rule stays in the packet the cluster issues.

The Al-Waha case publicly says that the cluster's weekend is Friday and Saturday. Day 1 already said that a working day is Sunday to Thursday. Access language repeats those calendar facts, states that the SLA clock is counted in working days, and states that service clocks pause on holidays. Those public sentences are calendar facts about the cluster. A due date and the counting rule live in the documents the cluster issues this morning, together with the holiday list, the start event, and the unit. An engineer who computes a due date from the public weekend sentence alone has skipped those documents.

Saudi civil-service working days of Sunday to Thursday, and shorter Ramadan hours, are public operating background. The fictional cluster's own calendar governs. Pin the case clock. A wall-clock sleep is a poor match for a working-day rule and for a rehearsal clock. Week 2 Day 03 will return to pinned clocks in tests.

### In force, draft, and in-flight work

Status decides authority. A document whose status is in force, whose dates cover the start of the work, and whose site matches the work, is the rule. A draft is a proposal. Selecting the highest version number treats recency as authority.

A page that becomes in force on Thursday governs files that start after that date, unless the client's own rule says otherwise. A file that started on Monday keeps Monday's rule. The workflow records the document identifier and the version it used. An in-flight file keeps the criteria version it started on, unless the client's own rule says otherwise.

### Sagas, holds, compensation, and the pivot

Garcia-Molina and Salem's 1987 paper *Sagas* treats a long-lived transaction as a sequence of local transactions that may interleave with other work. Either every local transaction completes, or compensating transactions undo a partial run. Azure's saga pattern restates the design for services that each own a store: each step commits locally, then the next step starts; if a later step fails, compensating steps reverse the earlier business effects.

Compensation is a semantic undo. A database rollback restores a prior snapshot inside one store, and it assumes later work has left that snapshot untouched. Releasing a reserved seat writes a new release. Other reservations may have happened after the hold, so the old seat count stays unrestored as a snapshot. Compensations run in reverse order: if steps `T1` through `Tj` succeeded and `Tj+1` failed, the compensations run `Cj` through `C1`.

Azure's saga page names three step classes. A **compensable** step can be undone later. A **pivot** step is the point of no return. A **retryable** step follows the pivot and must be idempotent. Payment and booking are pivot-class writes. Today's path stops before the pivot. A hold is compensable. A payment that has left the rail becomes a recovery problem.

Holds are semantic locks. A hold left open is a dirty reservation other work can see. If the next step fails, the workflow releases the hold and records the release. Compensations can fail. Then the file needs an operator, with the failed compensation, the hold identity, and the owner recorded in the fault store.

**Choreography** lets each service publish events that trigger the next service. **Orchestration** gives one controller the steps, the state, and the compensation. Day 03's known path is orchestration. Two-phase commit asks one transaction manager to span stores that the client keeps separate. A saga with compensable holds, a human pivot, and idempotent retries matches a claims store beside a payment rail, or a referral store beside a slot API. Sagas lack isolation across services, which is why a hold must be visible as a reservation and released promptly when the next step fails.

### Retries, backoff, dead letter, and invalid message

A **transient** fault may succeed if the step is tried again: a timeout, a brief network loss, a lock that expired. A **permanent** fault stays failed on retry: a missing required field, an unreadable schema, an identity that collides with different content. Retry the transient fault. Record the permanent fault.

Google's SRE writing on cascading failures is the operations source for retry discipline. Limit retries per request. Use exponential backoff with jitter. Separate retriable errors from non-retriable errors. Cap retries at one layer. If three layers each retry three times, one user action can become sixty-four attempts. A retry storm is an overload cause. Temporal's default activity retry policy has no limit on attempts. Unlimited retry is a platform default. The client policy names the count.

Hohpe and Woolf distinguish two fault channels. A **Dead Letter Channel** holds a message the messaging system cannot or should not deliver. An **Invalid Message Channel** holds a message that makes no sense to the receiver. A malformed notice and a step that timed out until the retry count closed belong on different records.

Amazon SQS documents a dead-letter queue with a `maxReceiveCount`. Operators inspect the message and may redrive it later. Redrive can happen long after the first failure, so idempotency records must live longer than the first retry window.

After a dead letter, the store refuses the write. Applying a poison event means a file opened, a payment left, a booking happened, or a hold stayed open after the event should have been refused. A dead letter is an operational object: owner, reason, original identity, attempt count, and a decision to redrive, repair, or close. A silent drop leaves the operations team with nothing to inspect.

### Durable waits and human approval as state

Human approval is a wait state. The file reaches a held review. A named person accepts, changes, or refuses. A workflow that emails the adjuster and then pays has treated approval as a courtesy. NIST AI RMF 1.0 GOVERN 3.2 and MAP 3.5 ask organizations to define and document human-AI oversight roles. A named coordinator, or a named adjuster, is that control.

The held state must be durable across restart and replay. Temporal's durable execution preserves the state and progress of an operation. When a worker fails, another worker resumes from recorded history. Steps that already completed reuse their recorded results. A durable timer can expire a hold after a named lifetime. A wall-clock sleep in a worker dies with the process.

Wait for a person by a signal or a stored decision. Temporal's approval pattern blocks until an external decision arrives, and it can carry a timeout that escalates when no decision arrives. The approval store is the system of record. Timeout, reminder, and escalation are policy. Al-Waha timeout numbers live in the client's documents when the client issues them.

Replay of the start event while the file is held returns the same held file. A restart that loses the held file is the fourth Northharbor failure in the vignette.

### Workflow versus agent, Anthropic patterns, a bounded extractor, and privilege

Anthropic's 19 December 2024 note *Building effective agents* treats both workflows and agents as agentic systems, then draws an architectural split. Workflows orchestrate models and tools through predefined code paths. Agents let the model direct its own process and tool use. Start with the least complex design that works. Many jobs need one model call, retrieval, or a path with no model. Tooling has moved since 2024. Teach the distinction.

The note names five workflow patterns: **prompt chaining** with gates; **routing**; **parallelization** by sectioning or voting; **orchestrator-workers**, where a central model invents subtasks; and **evaluator-optimizer**. Day 03 maps to a gated chain: extract under a schema, validate, apply rules, and stop. Orchestrator-workers belongs to work whose steps cannot yet be written down. Agents fit when the number of steps cannot be predicted. Autonomy raises cost and compounding error.

The **augmented LLM** is a model with retrieval, tools, or memory. A bounded extractor is an augmented call inside a workflow. It proposes fields. The application validates the proposal and chooses the next business step. The model proposes. The application executes. OWASP Top 10 for Large Language Model Applications 2025 treats prompt injection as LLM01 and excessive agency as LLM06. Letter text is untrusted input. Day 04 owns injection depth. Day 03 plants the boundary: the part that reads a letter holds the read. Payment, booking, and accept stay with the application, behind the human gate.

## 8. Worked example on the parallel case

This section works the Northharbor desk in full. The facts below are invented for this insurer. They belong to Northharbor. Read this client's policy. These dates, this weekend, and this counting sentence stay on this desk.

### The published Northharbor rules

The intake path starts at `claim.submitted`. The SLA clock starts at that same event. The promise is assignment of an adjuster within three working days. If the assignment target is missed, Northharbor's published SLA gives the broker a named service credit. That consequence is why the promise is an SLA. The desk also keeps an internal SLO that at least ninety-five percent of notices are assigned inside the promise, and an SLI that counts the share of second deliveries that opened a second file, with a target of zero.

Northharbor's invented counting rule is written here in full. The day of the start event counts when that day is a working day. If the start day is a weekend day or a holiday, counting begins on the next working day. The first counted day is working day 1. The due date is working day 3. A notice that arrives after 17:00 local time on a working day starts on the next working day. The clock pauses while the desk waits on the claimant for a required document, and it resumes on the next working day after the document arrives.

Northharbor's calendar names Saturday and Sunday as the weekend, and one holiday in this period: 18 January 2027, a Monday. Harbor Street has a live payment rail. Quay Annex has no live payment rail.

A second delivery of the same event identity leaves the store unchanged. The intake path prepares the file and stops. Decline, settle, and payment wait for the adjuster. The coverage schedule in force when the notice arrives is the rule. If a reserve is placed and the next step fails, the reserve is released. A step that asks to be retried is tried three times, then dead-lettered. A malformed notice is recorded as an invalid message. Dedup records are kept for ninety days, which covers broker redelivery and a later operator redrive.

The invented contract names these trusted fields: `event_id`, `occurred_at`, `sequence`, `claim_key`, `policy_key`, `notice_text`, and `site`. The owner is the broker portal. `occurred_at` is the event clock. Notice text is content. Proposed fields extracted from it leave payment unauthorized. Unknown fields are ignored. A missing `event_id` or a missing `occurred_at` fails the notice as an invalid message.

### Three working-day counts on Northharbor's calendar

These counts use Northharbor's invented policy and calendar. They are a worked reading of this insurer's documents.

Notice A arrives on Thursday 14 January 2027 at 10:14 local time, a working day, before the 17:00 cut-off. Working day 1 is 14 January. Working day 2 is 15 January. Working day 3 would be Monday 18 January, except that 18 January is a holiday, so the clock skips it. The due date is Tuesday 19 January 2027.

Notice B arrives on Saturday 16 January 2027. Saturday is weekend, so counting begins on the next working day. Monday 18 January is a holiday, so counting begins on Tuesday 19 January. Working day 3 is Thursday 21 January. The due date is 21 January 2027.

Notice C arrives on Friday 15 January 2027 at 11:02 local time. Working day 1 is 15 January. Saturday, Sunday, and the Monday holiday are skipped. Working day 2 is 19 January. Working day 3 is 20 January. The due date is 20 January 2027.

Notice D arrives on Thursday 14 January 2027 at 18:40 local time. The after-hours rule starts the clock on the next working day, Friday 15 January. Working day 1 is 15 January. The due date is then the same as Notice C: 20 January 2027.

The method is the lesson. Name the start. Name the unit. Read the weekend. Read the holidays. Read the after-hours rule. Apply the counting rule the policy wrote. Then write the due date. A supervisor who counted calendar days from Saturday 16 January would have produced a second account until the policy settles it. These four dates stay on Northharbor. Another client's documents remain the place that client's due dates are earned.

### Replay, identity collision, duplicate flag, and the adjuster stop

Notice A arrives a second time with the same `event_id` and the same payload. The consumer finds the inbox marker, returns the earlier claim file and the earlier held review, and logs the second arrival. The file count stays at one. The reserve count stays at one. The SLI for second deliveries that opened a second file stays at zero for this notice.

The same `event_id` later arrives with a different `notice_text` and a different loss address. The stored payload fails the match. The consumer dead-letters the colliding notice, alerts the operations owner, and leaves the original held file unchanged. Silent discard would hide a portal that reused an identity.

A later notice with a new `event_id`, the same `policy_key`, and a matching loss date is a duplicate flag. The open-work store already holds Notice A's file. The workflow flags the later notice and still stops for the adjuster. Both notices stay unmerged and unpaid.

A correction notice for Notice A arrives with a higher `sequence` and a new `event_id`. Sequence order says this is a later letter about the same claim. The path applies the correction to the existing file and keeps the original SLA start, unless Northharbor's policy names a different start for corrections. The held review remains the same held review.

The held state is `approval.held`. The acceptance line is: the workflow stops for an adjuster. Payment waits.

### In force versus draft, with the version recorded

Version 3 of the household schedule has status in force, dates that cover January 2027, and a site match for Harbor Street. Version 4 has status draft and a later version number. The intake path selects version 3 and records `household-schedule v3` on the claim file. A file that started under version 3 remains on version 3 if version 4 later becomes in force, unless Northharbor's own rule says otherwise.

A Quay Annex notice uses a schedule whose site field covers Quay Annex. Site match is part of in-force selection.

### Hold, compensate, retry, dead letter, invalid message, and queued

The workflow places a short reserve on Notice A, then the next step fails because the criteria lookup times out. The reserve is released. The release is recorded. The claim file remains, still waiting for the adjuster. Other files can now see that the reserved amount is free. A compensation that restored yesterday's reserve total would have overwritten reserves that other claims placed in the meantime.

A later notice asks the criteria lookup to retry. The lookup times out on the first, second, and third attempts. The fourth request is refused. The event is dead-lettered with owner, reason, original `event_id`, and attempt count. The claim file stays unopened from that failed application. The reserve stays released.

A different notice arrives without `occurred_at`. The consumer cannot start the clock. The notice is recorded as an invalid message. The missing field is a permanent fault.

On Quay Annex, which has no live payment API, the workflow records queued. The interface can keep a queued status. Payment remains out of scope even on Harbor Street, because today's path stops for the adjuster.

### Durable hold across restart, and a replay while held

Notice A reaches `approval.held`. The worker process restarts overnight. In the morning the claim file is still `approval.held`, with the same approval identity, the same criteria version, and the same due date. The restart leaves one review.

The broker then redelivers Notice A's `event_id` while the file is still held. The consumer returns the same held file. The wait stays the same wait. The adjuster's stored decision, when it arrives, is written to the approval store. The path reads that store.

### What this worked example refused

The worked example left same-day payment unmade, kept one file on replay, dead-lettered an identity collision, left the draft schedule unused, read the published calendar, released the reserve, refused the poison event after the retry count, recorded the malformed notice as invalid, recorded queued on a site with no live rail, and kept the held wait in a durable store.

## 9. Judgment under client constraints

Client constraints make a technically possible design unacceptable.

Authority comes first. The director can ask for same-day payment. The in-force policy can say that payment waits for an adjuster. Following the director against the policy is a failed design. A policy change is a governance act. The same habit applies when a sponsor asks a machine to accept, return, or book a referral. The coordinator holds those decisions. A clinician assigns urgency.

Money and scarcity come next. A second payment is a financial harm. A hold left open is a scarcity harm. A due date on the wrong calendar is a service harm. A second held review after a restart is an operational harm.

Evidence comes next. A due date without a named start, unit, calendar, and counting rule fails the audit. A held review without a named person fails the audit. An SLI without a named clock fails the audit. A guessed calendar is an audit failure. The auditor will ask which document named the weekend, which document named the holiday, and which sentence said whether the start day counted.

A lost wait is an operational failure. If the held file lived in process memory, the restart erased the human gate. The later agent on Day 04 would then see an unassigned file and might treat it as new work.

Zone and residency still apply. On a health-cluster client, patient identifiers stay in the private zone. On the invented insurer, policyholder identifiers stay in the claims store. A notice letter stays out of a public prompt.

Honesty about interfaces still applies. A live hold or payment may be promised only where the live interface exists. The Al-Waha enterprise architect's public card already says that a live slot is promised only where a live interface exists. Queued is an honest status.

Time still applies. A choice that is reasonable on Monday can be incomplete by Thursday. Record the calendar, the policy version, and the criteria version the path used. The file that already started keeps the version it started on.

Judgment on this day is the willingness to leave a smaller system than the sponsor asked for: one event, one file, one clock, one durable human stop, and a replay that leaves the store unchanged.

## 10. How this appears in Al-Waha, as questions

This section uses only facts already released by this morning of the rehearsal. It asks questions. Answers come from the cluster's documents after you open the student copy.

The case already says that Al-Waha is a fictional health cluster in patient access, and that a referral is a request from a local clinic for a hospital appointment. The cluster's weekend is Friday and Saturday. A working day is Sunday to Thursday. Access language already says that the SLA clock is counted in working days, that holidays pause service clocks, that Ramadan hours differ, and that a Hijri date must be converted. Those sentences are public calendar facts. The counting rule lives in the documents the cluster issues this morning.

Day 1 finished arrival. Day 2 finished measurement and approach choice. Today's morning brings the event stream, the SLA policy, and the business calendar. The workflow you are asked to leave runs from a submitted referral to a held approval. Booking waits. The coordinator holds accept, return, or redirect. A clinician assigns urgency.

The enterprise architect's card says a live slot is promised only where a live interface exists. Today's letters name hospital sites by the names staff use. Facility identifiers live in the cluster's documents.

Hold the following questions. Write your answers from the cluster's documents.

Which event starts the intake path, and who owns that event? Which fields does the contract say a consumer may trust? Which clock does the contract name as the event clock? What does the contract say about an unknown field, and what does it say about a missing required field?

Which document is the SLA policy, and which start does that policy name? Which unit does it name? Which days does the business calendar count, and which dates does it skip? Where is the counting rule written, and what does that rule say about the day of the start event? How does an after-hours timestamp become a start date? Does the clock pause, and under which written rule? Leave the resulting due dates for the documents and the lab.

Which SLI would you write for assignment inside the promise, and which start, unit, calendar, and window would that SLI name? Which board figure still lacks a named start?

What should a second delivery of the same event identity do to the approval store? Which identity does the contract name? How does a replay of one event differ from a duplicate open referral for the same patient and specialty? What should happen if the same identity arrives with a different payload?

Which criteria document is in force when a referral starts? What is the status of each criteria page in the pack? What happens to an in-flight referral if a later document appears? Where is the version you used recorded?

Where does the workflow stop? Who holds the approval? What may the workflow do before that stop? Which writes remain out of scope today? Why does booking wait? If the worker restarts while a referral is held, which file should still be waiting?

What does a hold mean on the hospital system you are allowed to read? What must happen if a hold is taken and the next step fails? What status is honest when a site has no live slot API?

What does the policy say after a step has been retried the named number of times? What must the store refuse to do with an event that has become a dead letter? Which record holds a notice that makes no sense, and which record holds a notice whose retries were exhausted?

Which hospital names appear in today's letters, and which identifiers do those names map to? Which of those sites may be promised a live hold, according to the documents you hold this morning?

What belongs in the one-page intake note so that a later reader can see the human step and the replay rule without asking you? Which clock documents does the note cite?

These questions are the Al-Waha form of the Northharbor desk. Read the cluster's documents. Stop for the coordinator.

## 11. Failure modes of weak FDE work

Weak intake work is usually ordinary. It looks busy. It fails the client's constraints.

The first failure is to treat the sponsor sentence as the path. Same-day payment, or a front desk that books before the file is prepared, becomes the design because a leader said it.

The second failure is to treat a replay as a new business object. At-least-once delivery is the condition. Idempotency is the consumer's answer. A related failure is to key the replay store on a letter hash or on the business-object id alone.

The third failure is a check-then-write race. Two workers both see a missing identity, both write a file, and both then try to record the marker.

The fourth failure is to invent the calendar from another country, another client, or memory, or to copy a parallel-case counting sentence onto a client whose policy has stayed unread.

The fifth failure is to start the SLA from processing time or first human touch when the policy names a different start, or to treat an SLO as an SLA, or to quote a board figure whose start column is unnamed.

The sixth failure is to select the newest criteria page, or to rewrite in-flight files when a later page appears.

The seventh failure is to skip the human gate because the file looks straightforward, or to hold the wait only in process memory.

The eighth failure is to leave a hold open after a failed later step, to apply an event after the retry count has closed, or to compensate by restoring a stale snapshot of a reserve total or a seat count.

The ninth failure is to retry a poison event or a malformed notice as if the fault were a timeout, or to retry at every layer until one user action becomes a storm.

The tenth failure is to promise a live capability the interface cannot keep.

The eleventh failure is to put client personal data, a notice letter, or a secret into a coding-assistant prompt.

The twelfth failure is to give a known path to an agent loop.

The thirteenth failure is to write a note that omits the human step and the replay rule.

These failures are generic. They describe weak intake work on any desk.

## 12. Field checklist

Use this list before you call an intake path ready to show.

- The start event and the contract owner are named. Trusted fields are listed. Unknown fields are ignored. A missing required field fails the notice.
- Event time and processing time are distinguished. The SLA start is taken from the policy. The SLI names the clock, the unit, the inclusion rule, and the window.
- The unit, weekend, holidays, after-hours rule, pause rule, and counting rule come from the client's documents. Due dates, when written, cite that policy and that calendar.
- A second delivery of the same event identity leaves the business store unchanged. The applied identity and the business write commit together. A uniqueness constraint decides concurrent duplicates.
- Same identity and a different payload is dead-lettered and alerted. Dedup records outlive broker redelivery and operator redrive.
- Duplicate detection is a separate rule from replay protection. A duplicate flag still stops for the person.
- The in-force criteria document is recorded. A draft stays unused. An in-flight file keeps the version it started on, unless the client's rule says otherwise.
- The human step is named. Out-of-scope writes stay refused. The held wait is durable across restart and replay.
- A hold is released when the next step fails. Compensations run in reverse order.
- Retries stop at the policy count. Transient faults are retried. Permanent faults are recorded as permanent.
- An invalid message and an exhausted dead letter are different records. Each has an owner. After a dead letter, the store refuses the write.
- A live promise is made only where the live interface exists. Letter text is treated as data. The extractor holds the read.
- Personal data and secrets stay out of coding-assistant prompts.
- The one-page note names the human step, the replay rule, the clock documents, the criteria version, the fault path, and the non-goals. Open questions are listed with an owner.

If any line is unanswered, the path is unfinished.

## 13. Artifact standard for the written piece that day produces

The written piece for this day is a **workflow note**: a one-page record of the intake path, written so that a later engineer, a supervisor, and a product owner can act without the author. The student copy will name the day's file. The artifact catalog carries the access request, interview notes, and approach memo. The bar below is the day's professional standard for the workflow note.

The note must name the human step: who holds the next decision, what state the file is in when the machine stops, and which irreversible writes the path leaves for that person today. On Northharbor the sentence is that the workflow stops for an adjuster. Payment waits. On a patient-access desk the sentence will name the coordinator and the writes that remain out of scope.

The note must name the replay rule: which identity is remembered, what a second delivery of that identity does, and which writes stay unopened. A replay leaves one file, one approval, and one payment. The note says what happens when the same identity arrives with a different payload.

The note names the start event, the SLA policy, and the client's published calendar as documents. It cites those documents. Due dates, when later written, still point at the policy and the calendar that produced them.

The note names the criteria rule and the version the path used. It names the fault path: hold, compensate, retry count as written in the client's policy, invalid message, and dead letter. It names the durable wait: the held file survives restart and replay. It names the non-goals. Booking, payment, accept, and return stay non-goals when the day's path has left those writes with a person.

The note separates evidence from claims. A live hold is claimed only where the interface can keep that promise. The human step and the replay rule stay on the page. A sponsor sentence stays a claim. A later reader must be able to act. The workflow note is the first record of a path that runs.

## 14. Bridge into that day's Student_Copy

When this chapter is finished, open the Week 1 Day 03 student copy. Begin at that day's background page. Follow the numbered chapters in order. The student copy is the procedure: the cluster's documents, the intake path from a submitted referral to a held approval, the operational log, and the one-page note.

This lecture has already placed you in the judgment of that work. A submitted notice starts a known path. A replay leaves one file. Working calendars are domain facts the student must read. The path stops for a person. Booking waits. A held wait must survive a restart.

Al-Waha due dates, the working-day rule, the holiday list, the start event, hospital identifiers, and the retry count live in the cluster's documents. Leave closed any folder the student copy tells you to leave closed.

## 15. Chapter review, transfer prompt, and further reading

### Review questions

1. What is an event, and how does it differ from the free-text notice that travelled with it?
2. Why does at-least-once delivery make idempotency a consumer duty, and what does effectively-once processing mean?
3. Name the three ordinary sources of a duplicate delivery.
4. Why is a letter hash a weak replay key, and why is a business-object id a duplicate-detection key?
5. Why must the applied identity and the business write commit together?
6. How does a replay of one event identity differ from a duplicate business fact?
7. How do an SLI, an SLO, and an SLA differ?
8. Which four parts of an SLA clock must be written down before a due date is computed?
9. Why is a working calendar a domain fact, and why must a Hijri date be converted?
10. How do event time and processing time differ, and who names the SLA start?
11. What makes a criteria document in force?
12. What does an in-flight file keep when a later criteria page appears?
13. What is a saga, and how does compensation differ from a database rollback?
14. What is a hold, what is a pivot step, and why does today's path stop before the pivot?
15. How does a dead letter differ from an invalid message?
16. Why must a held approval be a durable wait?
17. Why is today's path a workflow?
18. What must a workflow note name if a later reader is to see the human step and the replay rule?
19. Why is a live promise made only where the live interface exists?

### Transfer prompt

Take an operations desk in your own organization that starts when a notice arrives. Write one page for a colleague who was absent. Name the start event, the person who owns the irreversible step, the replay rule, the document in force, and the published calendar. Name the SLI you would measure, including the clock and the window. Name one write the path must leave for a person today, one live promise the current interface can keep, and one wait that must survive a restart. Leave the due date unwritten until you have the policy and the calendar in your hands.

### Further reading

These sources are summarized in the chapter. Prefer the primary pages.

- Azure Idempotent Consumer: https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
- Azure Transactional Outbox: https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos
- Azure Saga: https://learn.microsoft.com/en-us/azure/architecture/patterns/saga
- EIP Idempotent Receiver: https://www.enterpriseintegrationpatterns.com/patterns/messaging/IdempotentReceiver.html
- EIP Guaranteed Delivery: https://www.enterpriseintegrationpatterns.com/patterns/messaging/GuaranteedMessaging.html
- EIP Dead Letter Channel: https://www.enterpriseintegrationpatterns.com/patterns/messaging/DeadLetterChannel.html
- EIP Invalid Message Channel: https://www.enterpriseintegrationpatterns.com/patterns/messaging/InvalidMessageChannel.html
- Amazon SQS at-least-once delivery: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
- Amazon SQS dead-letter queues: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html
- Kafka delivery semantics: https://kafka.apache.org/documentation/#semantics
- RFC 9110 section 9.2.2: https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods
- Stripe idempotent requests: https://docs.stripe.com/api/idempotent_requests
- CloudEvents specification: https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md
- Garcia-Molina and Salem, Sagas, 1987: https://www.cs.princeton.edu/techreports/1987/070.pdf
- Google SRE, Service Level Objectives: https://sre.google/sre-book/service-level-objectives/
- Google SRE, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/
- Google SRE, Handling Overload: https://sre.google/sre-book/handling-overload/
- Anthropic, Building effective agents, 19 December 2024: https://www.anthropic.com/research/building-effective-agents
- Temporal Durable Execution: https://docs.temporal.io/durable-execution
- Temporal Approval pattern: https://docs.temporal.io/design-patterns/approval
- FHIR versions: https://www.hl7.org/fhir/versions.html
- Martin Fowler, Tolerant Reader: https://martinfowler.com/bliki/TolerantReader.html
- NIST AI RMF 1.0: https://www.nist.gov/itl/ai-risk-management-framework
- OWASP Top 10 for LLM Applications 2025: https://owasp.org/www-project-top-10-for-large-language-model-applications/
- ISO 8601: https://www.iso.org/iso-8601-date-and-time-format.html
- Umm al-Qura, public background: https://www.ummulqura.org.sa/
- Saudi civil-service Sunday to Thursday and shorter Ramadan hours are operating context. Course laws stay fictional. The fictional cluster's own calendar governs.
- This book's [frameworks](../frameworks.md) and [glossary](../glossary.md).

Week 1 Day 04 is the next lecture. A caller can then ask for status and ask to book. A return still waits for a coordinator. The intake stop you learned today is the reason that later path can be trusted to wait.
