# Week 1 Day 03 — Intake that stops for a person

This chapter is the third morning of the Al-Waha rehearsal. It teaches the professional idea of the day. Read it before you open the day's student copy.

The client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

The parallel case is an insurance claims desk. The skill is the same skill you will need at Al-Waha: take a submitted notice, follow a known path, call the tools that path already names, keep a clock honest, refuse a second payment, hold a file across a restart, and stop where a person still owns the decision.

If this chapter needs longer than one sitting, read the vignette, the mental model, the decision rules, and the Northharbor worked example first. Section 7 is the after-class professional reference. The expert companion holds remaining mechanisms, product wait families, and primary URLs.

## 1. Field vignette on a parallel case

Northharbor Mutual is an invented insurer. Brokers, policyholders, and a partner loss-adjusting firm send first notices of loss. Staff call that notice an FNOL.

On a Monday morning the operations director asks for a faster desk. In her words, the desk should "read the notice, open the claim, and pay the small ones the same day." That sentence is a **claim** in the course sense: her sentence, or a figure she published, still waiting for evidence. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. Week 1 Day 01 taught that distinction. It still governs this morning.

The claims supervisors talk about five ordinary failures.

The first failure is a second payment. The broker portal retries a notice when the acknowledgement is slow. The desk treats the retry as a new claim. A **replay** is a second delivery of a notice the desk has already seen. The same harm appears when a consumer writes the claim file, crashes before it acknowledges the notice, and a second worker writes the file again. A producer **dual write** leaves a related scar: the desk commits a claim row, then tries to publish `claim.opened`, and a crash between those two writes leaves one store ahead of the other.

The second failure is a clock that nobody can defend. Northharbor publishes a service promise: an adjuster must be assigned within a stated number of working days after the notice arrives. A **service-level agreement**, or SLA, is that published promise, with a consequence if the promise is missed. An **SLA clock** is the timer that starts, pauses, and expires under the promise. One supervisor starts the clock when the notice is typed in. Another starts it when an adjuster first opens the file. A third counts every calendar day, including the insurer's weekend. A fourth treats a UTC timestamp as a civil day and ignores Northharbor's published zone and 17:00 cut-off. The board pack quotes a fifth figure whose start column nobody can name.

The third failure is a payment that left before an adjuster saw the file. The retrieve that should have selected the schedule in force, for that site and date, had returned the newest draft. The in-force schedule excluded that peril. A later clerk placed a short reserve, then the next step failed. The reserve stayed open. Other work could still see that reserved amount.

The fourth failure is a wait that lived only in a running process. An overnight restart cleared the worker's memory. In the morning the claim appeared as unassigned. A second intake run opened a second held review.

The fifth failure is a receipt treated as a completed intake. A partner FHIR server posted a Subscription rest-hook. The desk returned HTTP 200 and then lost the worker before the claim file was written. A second partner still sends HL7 v2. The engine returned `AA`, then applied the same `MSH-10` twice after a reconnect. Receipt, acknowledgement, and the business write are three facts.

The director's wish is a same-day payer. The supervisors' facts are a replay, a disputed clock, a payment that skipped the person, a reserve left open, a held file that failed to survive a restart, and a receipt mistaken for a completed write. Your job is to name the path from a submitted notice to a held adjuster review, and to leave a record that another engineer can run.

Northharbor's weekend is Saturday and Sunday. Northharbor's published zone is `America/Halifax`. Those sentences are domain facts about this invented insurer. The counting rule lives in Northharbor's service policy and holiday calendar. You read those documents. Another client's calendar, and your own memory, stay unused as a substitute.

The desk you design today opens one claim file for one notice, starts the clock from the event the policy names, records the coverage document that was in force when the notice arrived, flags a possible duplicate, keeps the held review durable, and stops. An adjuster holds the next decision. Payment waits. The path already calls tools: retrieve the in-force schedule, look up open work, place a short reserve. Those calls follow a written order. A caller who can ask for status arrives on a later morning.

## 2. Why this day exists in an FDE engagement

Week 1 Day 01 was arrival: a narrow access grant, secrets and patient text kept out of prompts, interviews with people who live with the work, and a sketch of the three places a system can run. A leader's sentence stayed a claim.

Week 1 Day 02 was measurement and choice. A figure stayed a claim until a baseline printed it, or until you could point at the number in a file. The smallest-approach frame still holds: a person-owned decision stays blocked; a fact in a table starts with a query, a rule, or a workflow; a known path makes a workflow the cheaper family. Day 02 also named a tool call as the family for a fact that lives in a live system. Today that tool call sits inside a known path.

Today is the first thin slice of a working system. A thin slice starts at a real event, applies the client's rules, and stops at a named human step. It refuses the later jobs the sponsor already wants.

The syllabus names this morning "AI Automation & Workflow Orchestration." In the field those bullets are a known path with a clock, a replay rule, named tool calls, and a person at the end. Two decisions are cheap to get wrong. A second delivery of the same event must leave one business object. The machine must stop before a person has approved the irreversible step.

Working calendars are domain facts. The client publishes which days count, which dates are holidays, which zone owns local time, which cut-off turns a timestamp into a start date, and which event starts the clock. A date string becomes a civil day only after zone, calendar, and cut-off are known. A Hijri date is converted before any sort. A guessed due date is a service harm even when the arithmetic is tidy.

A forward deployed engineer, or FDE, sits with one client and leaves something the client can run. The competencies under load today are the smallest approach that can work, integration with the systems the client actually runs, and a human step before an irreversible write.

Week 1 Day 04 will put a person in front of tools. That later day adds a **caller**: a person who can ask for status and ask to book. Day 03 already calls tools on a known path. Retrieve, lookup, and hold run because the workflow named them, in the order the workflow wrote. Day 04 adds the caller and the privilege boundary around a conversational turn. If intake already pays, accepts, returns, or books, the later agent inherits a write path that never learned to wait. Day 04 can book only because today learned to stop. Day 05 will score the proof.

## 3. Learning objectives

By the end of this chapter you should be able to do the following work on a client you have not yet seen.

You can name an **event** as one notice that something happened, and an **event contract** as the published shape of that notice: trusted fields, owner, and clock. You can keep letter text as content, ignore an unknown field, and fail when a required field is missing. You can name a FHIR Subscription rest-hook and an HL7 v2 message with acknowledgement as two further intake shapes, and you can split transport receipt from application receipt.

You can explain **idempotency** as the property that doing the same operation twice leaves the same business result as doing it once. You can name the three ordinary sources of a duplicate, and you can explain **effectively-once processing** as at-least-once delivery plus an idempotent consumer. You can kill the ordinary exactly-once myths: a broker claim, a send-side duplicate window, an HTTP 200, and an HL7 `AA` each leave consumer side effects outside their promise.

You can name a **dual write**, a **transactional outbox**, and an **inbox**. You can distinguish **start-event replay**, **history replay**, and **process restart**.

You can treat an SLA clock as a named start, unit, calendar, and counting rule. You can distinguish an **SLI**, an **SLO**, and an **SLA**. A civil day requires zone, calendar, and cut-off. A Hijri date is converted before the clock uses it.

You can retrieve a document that is **in force** by status, dates, site, and version. An in-flight piece of work keeps the criteria version it started on, unless the client's own rule says otherwise.

You can name a **hold** as a short reservation and a semantic lock; a **saga** as a long-lived path of local steps that either all complete or are undone by compensating steps; **saga isolation** as the missing cross-service isolation that makes intermediate holds visible; **compensation** as a semantic undo that runs in reverse order; a **dead letter**; and an **invalid message**.

You can name three wait families: a wait for a person, a wait for a timer, and a wait for an external event. Human approval is a **durable wait**. The held state survives a process restart, a start-event replay, and a history replay.

You can choose a **workflow** when the path is known, and keep an **agent** for work whose step count cannot be written down in advance. Today's path is a gated chain that already calls tools. Day 04 adds a caller. The known path stays a workflow.

You can write a one-page workflow note that names the human step, the replay rule, the clock documents, the criteria version, the fault path, and the non-goals. You can keep healthcare language operational.

## 4. Prerequisites, and a statement that this chapter does not cover the lab steps

You should already be able to separate a claim, a request, and a fact. You should already know that a document in force beats a leader's wish, and that the smallest approach that can work is the family that can clear a measured gate. Day 02 already named a tool call as the family for a fact that lives in a live system.

You should also be able to read an event record, a policy page, and a calendar file as three kinds of evidence. Week 1 Day 02 already taught event time and processing time. Today those two clocks sit beside a third named start: the SLA start the policy names. A timestamp still needs zone, calendar, and cut-off before it becomes a civil day.

This chapter teaches the professional idea of intake. Lab steps live in the student copy: commands, file paths, check strings, and scored answers. Al-Waha due dates, the working-day question, holiday dates, the start event, hospital identifiers, the retry count, the in-force page, and any hold lifetime are earned from the cluster's documents after you open that copy. The student copy is the procedure. This lecture is the judgment that procedure is built to test.

If you have not yet read Week 1 Day 01 and Week 1 Day 02, read those chapters first.

## 5. Mental model

Hold six objects in mind, then the stores that keep them honest.

The first object is the **event**. An event is a notice that a business fact happened at a named time. The letter is content. Identity lives in the fields the contract names. The notice can arrive as a broker event, a FHIR Subscription rest-hook, or an HL7 v2 message. The intake shape changes the receipt. The identity rule stays.

The second object is the **identity of the delivery**. Idempotency means the second arrival of that identifier leaves the business store unchanged. A letter hash is a weaker key. The business-object identifier is duplicate detection across notices. HL7 `MSH-10` and a FHIR notification identity play the same role on those shapes.

The third object is the **clock**. Event time, processing time, and the SLA start named by the policy are three clocks. A timestamp becomes a civil day after zone, calendar, and cut-off are known.

The fourth object is the **human gate**. On Northharbor the adjuster holds payment. On a patient-access desk the coordinator holds accept, return, or redirect. A clinician assigns urgency.

The fifth object is the **durable wait**. Human approval survives a process restart, a start-event replay, and a history replay. A wait that lives only in process memory fails at the next restart.

The sixth object is the **known-path tool call**. Today's workflow retrieves the document in force, looks up open work, and may place a hold. The application chooses those calls because the path is written. Day 04 adds a caller. The intake path still follows the written order.

Three stores keep those objects honest. The **criteria store** holds rule documents; the retrieve records identifier and version. The **open-work store** flags a possible duplicate; the flag still stops. The **fault store** holds retries, compensations, invalid messages, and dead letters. If a hold is taken and the next step fails, the workflow releases the hold.

The path can be written down: receive, acknowledge under the intake shape, read named fields, retrieve the in-force document, check for an open duplicate, start the clock, prepare the file, and stop. A bounded extractor may propose fields under a schema. The model proposes. The application executes. Write tools stay behind the human gate.

## 6. Decision rules and heuristics

Use these rules in the order written. For each rule: do the named action, refuse the cheap substitute, and name the evidence that would change the decision.

**Name the event before you name the work.** Ask which notice starts the path, who owns it, which intake shape the producer published, and which fields the contract says a consumer may trust.

**Split receipt from the business write.** Keep the claim file, the inbox marker, and the acknowledgement as separate facts.

**Choose the identity the contract names.** Use a producer-assigned event identity, CloudEvents `source` plus `id`, HL7 `MSH-10`, or the FHIR notification identity. Leave transport ids, receive timestamps, correlation ids, letter hashes, and the business-object id unused as the replay key.

**Treat a second delivery of the same event identity as a no-op on the business store.** Two different identities for the same loss are duplicate detection: flag the later notice and still stop for the person.

**Commit the applied identity and the business write together.** Close a producer dual write with a transactional outbox. If a payment-rail call cannot join the transaction, record an in-progress marker, call with a propagated key, and reconcile a stale in-progress row.

**Keep start-event replay, history replay, and process restart as three recoveries.** A start-event replay returns the earlier inbox outcome. History replay reuses recorded results. A process restart resumes from the durable store.

**Read the clock from the policy, then read the calendar.** Name start, unit, zone, calendar, cut-off, weekend, holidays, pause, and whether the start day counts. Convert a Hijri date first. Leave a due date unwritten if any part is missing.

**Name the SLI before you quote a board figure.** Name the measured quantity, the clock, the unit, the inclusion rule, and the window. An SLO is the internal target. An SLA is a contract with a consequence if the promise is missed.

**Retrieve the document that is in force when the work starts.** Filter by status, dates, and site. Record the identifier and the version. Leave the newest draft unused. An in-flight file keeps the version it started on, unless the client's rule says otherwise.

**Stop at the person who owns the irreversible step.** If payment waits, the workflow ends at a held review. If booking waits, the workflow may reserve and leave the booking unmade.

**Hold each wait in the family it belongs to.** Persist a person wait as a stored decision or a signal. Persist a timer wait as a durable timer. Persist an external-event wait as a stored callback. A wall-clock sleep covers none of the three. Replay of the start event while the file is held returns the same held file. Invent no lifetime the client has not published.

**Treat a hold as a semantic lock, and compensate it when the next step fails.** Other work can see the reservation. Release the reservation, record the release, and leave the file waiting. Run compensations in reverse order. Today's path stops before the payment pivot.

**Retry a transient fault, and stop at the client's count.** Use backoff with jitter. Cap retries at one layer. Record a permanent schema error as a permanent fault.

**Dead-letter invalid and exhausted events on different records.** After either record, the store refuses the write. Idempotency records must outlive the first retry window, because redrive can happen later.

**Keep the letter as data.** The application decides what may run. Week 1 Day 04 will teach this trust boundary as injection.

**Prefer a workflow when the path is known.** Call tools from that path when a live fact must be fetched. Day 04 adds a caller. The intake path stays a workflow.

**Name the system of record for the due date.** The policy and the event clock, counted on the published calendar, in the published zone, after the published cut-off, are the store.

**Promise a live capability only where the live interface exists.** If a site has no live slot API, or a payment rail has no live authorization API, the honest status is queued, waiting, or unavailable.

## 7. Technical foundations at working professional depth

This section is the working knowledge a practitioner needs before sitting with the Northharbor supervisors. Commands stay in the lab. Public sources are summarized.

### Events, contracts, intake shapes, two clocks, sequence, and a tolerant reader

A producer publishes a notice when a business fact happens. The event contract names the topic, the required fields, the owner, and the meaning of each clock field. A **topic** is the name of the event, such as `claim.submitted` on this invented desk. Trusted fields on Northharbor include the event identity, the event clock, the sequence, the claim key, the policy key, and the site. Notice text is content.

A **tolerant reader**, in Martin Fowler's sense, takes the fields it needs and ignores unknown fields. FHIR versioning practice gives the same consumer rule. Fail when a required field is missing.

Intake can arrive in more than one shape. A **FHIR Subscription** is a push: a matching create or update causes the server to notify the subscriber. On a rest-hook channel the server POSTs to the registered URL. The payload may carry the resource, an identifier, or an empty doorbell that tells the subscriber to re-query. HTTP success on that POST is receipt of the notification. FHIR R4 criteria apply to the new value of a resource, so a deletion may produce no notification. A catch-up read still matters. FHIR R5 uses topic-based subscriptions, a handshake, and content modes `empty`, `id-only`, and `full-resource`. Read the server's published version.

An **HL7 v2** notice is a hospital-style message with an acknowledgement. `MSH-10` is the message control identifier. The acknowledgement echoes that value in `MSA-2`. In original mode, `AA` means the receiving application processed the message, `AE` means an application error, and `AR` means reject. Enhanced mode can split commit codes from a later application acknowledgement. A TCP success is transport receipt. An `AA` is an application receipt under the mode the interface actually runs. Ask which mode the engine uses. Week 2 Day 02 will treat feeds at estate depth. Today each intake shape has a receipt, an identity, and a business write, and those three facts stay separate.

**Event time** is when the business fact happened. **Processing time** is when a later system stored or forwarded it. The policy names which clock is the SLA start. A higher **sequence** number is a later letter about the same claim. The same event identity is a replay. Apply events in sequence order even when arrival is out of order.

CloudEvents states that `source` plus `id` uniquely identifies an event across redelivery. A regenerated transport id, a receive timestamp, and a shared correlation id are weaker identities.

### Delivery semantics, and the exactly-once myths

**At-most-once** delivery means a notice is delivered zero or one times. Loss is allowed. **At-least-once** delivery means a notice is delivered one or more times. Hohpe and Woolf's Guaranteed Delivery pattern persists the message until the receiver acknowledges it, which is why a crash after the write and before the acknowledgement produces a second delivery. Amazon SQS standard queues document at-least-once delivery. Azure states that Service Bus, Event Hubs, Kafka, and RabbitMQ default to at-least-once.

**Exactly-once** delivery is the stronger claim that a notice is delivered once. Azure states that exactly-once delivery is impractical across a distributed system. Brokers can guarantee operations they directly control. Side effects in an external claims store, a payment rail, or a hospital hold API sit outside that guarantee. Kafka Streams can provide exactly-once processing inside Kafka topics. Kafka's default remains at-least-once.

**Effectively-once processing** is at-least-once delivery plus a consumer that ignores duplicates.

Four myths survive vendor slides. A broker labelled exactly-once has written the claim file once; the broker's transaction covers the stores the broker controls. Send-side duplicate detection replaces consumer idempotency; Azure Service Bus can discard a repeated `MessageId` inside a history window, and redelivery after a missing acknowledgement still reaches the consumer. HTTP 200, or HL7 `AA`, proves the business write happened once; receipt and application are different facts. A unique business-object identifier is enough; two notices about one loss can be a later letter, a correction, or a duplicate flag. Replay protection keys the delivery identity.

Azure's idempotent-consumer page names three duplicate sources: a producer retry after a lost acknowledgement; redelivery after a missing consumer acknowledgement; and a crash after the business write and before the acknowledgement. A fourth source is an operator redrive from a dead-letter store, sometimes days after the first failure.

### Dual write, transactional outbox, and inbox

A **dual write** is the attempt to update two stores as two independent operations. The producer writes the claim row, then publishes `claim.opened`. A crash between those writes leaves one store ahead of the other. The consumer writes the claim file, then records the processed identity. A crash between those writes leaves the file open and the identity unrecorded. Both windows produce a second business object on the next retry.

The producer closes its window with a **transactional outbox**. The business state and the outgoing event commit in one transaction. A relay later reads the outbox and publishes. The relay can publish the same event more than once, which is why every consumer still needs idempotency.

The consumer closes its window with an **inbox**. An inbox is a dedicated table with one row per processed key. The other shape stores the key on the business row the notice creates. Hohpe and Woolf's Idempotent Receiver pattern states the consumer duty: receive the same message multiple times safely. An upsert is naturally idempotent. An increment is not. Use a stored identity when the operation creates a file, a payment, or a hold.

Azure's Idempotent Consumer pattern is the working design. If the key is already stored, return the earlier outcome. If the key is new, apply the business write and record the key in one atomic operation, then acknowledge. Concurrent duplicates need a uniqueness constraint. Same identity and a different payload is a fault: dead-letter and alert. Dedup records must outlive broker redelivery and operator redrive. Propagate the idempotency key downstream. Stripe returns the saved result for a retry with the same key, and treats the same key with different parameters as an error.

When a side effect cannot join the consumer transaction, record the key as in-progress, perform the external action, then mark the key completed. Reconcile a stale in-progress row before acknowledging a redelivery. RFC 9110 section 9.2.2 states that PUT, DELETE, and safe methods are idempotent. POST becomes safe to retry when the API adds a key.

### Start-event replay, history replay, and process restart

Three recoveries share the ordinary word "replay" and need separate duties.

A **start-event replay** is a second delivery of the original notice. The broker, the portal, the FHIR server, or the HL7 sender sends the same identity again. The inbox returns the earlier outcome. If the file is already held, the replay returns the same held file.

A **history replay** belongs to durable execution. Temporal records each step of a workflow execution in event history: activities scheduled and their results, timers started and fired, and messages received. If the worker stops, another worker replays that history to rebuild workflow state. Steps that already completed reuse their recorded results. History replay is how a durable wait survives. Workflow code must stay deterministic, and an activity that writes a claim file must be idempotent if the platform retries it.

A **process restart** is the loss of a worker's memory. Variables, in-process sleeps, and an emailed approval vanish. The durable store still holds the claim file, the inbox marker, the criteria version, the due date, and the held review. A restart that finds those rows resumes. A restart that finds only memory starts a second wait.

Start-event replay tests the inbox. History replay tests recorded results. Process restart tests the store. A design that survives one of the three can still fail the other two.

### SLA, SLO, SLI, and the SLA clock

Google's SRE chapter on service level objectives separates three words. An **SLI** is a carefully defined quantitative measure. For this desk: the share of notices assigned within the promise, and the share of second deliveries that opened a second file. An SLI names the clock, the unit, the inclusion rule, and the window. An **SLO** is an internal target. An **SLA** is a contract with a consequence if the promise is missed. A miss with no named consequence is an SLO.

The SLA clock has four parts: the start event, the unit, the calendar, and the counting rule. Zone, calendar system, and cut-off turn a timestamp into the civil day the counting rule then uses. If any part is missing, the honest output is an open question.

### Civil day: zone, calendar, cut-off, and Hijri conversion

A working calendar is a domain document. A date string becomes a **civil day** after three facts are known: the **zone**, the **calendar**, and the **cut-off**.

In this chapter, zone means the civil-time zone that owns local midnight and the published cut-off. IANA zone names such as `America/Halifax` carry offset and daylight-saving history. Course language also uses zone for the three places a system can run. Those are different objects. A UTC timestamp is a civil day only after the published zone converts it. ISO 8601 gives a Gregorian representation and excludes non-Gregorian calendars. A string that looks like `YYYY-MM-DD` still needs the calendar named.

The calendar names the system: Gregorian, or a named Hijri calendar. Access language already states that a Hijri date must be converted before any sort against a Gregorian date. Umm al-Qura is the Saudi civil Hijri calendar and is public background. Tabular and sighting calendars are other members of the family. Course laws stay fictional. Convert with the named calendar, keep the original string, and give the SLA clock the converted civil day. The official Umm al-Qura site is https://www.ummulqura.org.sa/index.aspx.

The cut-off is the policy sentence that turns a local timestamp into a start date. After-hours arrival and pause rules are policy facts. Site calendars can differ. Ramadan hours can change clinic time while the weekend stays the same. Holidays skip even when the weekday would count. Holiday dates stay in the client's file. Inclusive versus exclusive start-day counting is a policy sentence. Northharbor works its own invented rule in Section 8. Al-Waha's rule stays in the packet the cluster issues.

The Al-Waha case publicly says that the cluster's weekend is Friday and Saturday, and that a working day is Sunday to Thursday. Access language adds that the SLA clock is counted in working days, that holidays pause service clocks, and that a Hijri date must be converted. Those sentences are calendar facts. A due date and the counting rule live in the documents the cluster issues this morning. Saudi civil-service Sunday to Thursday hours are public background. The fictional cluster's own calendar governs. Pin the case clock. Week 2 Day 03 will return to pinned clocks in tests.

### In-force retrieve with version and site

Status decides authority. A document whose status is in force, whose dates cover the start of the work, and whose site matches the work, is the rule. A draft is a proposal. Selecting the highest version number treats recency as authority.

Retrieve is a tool call on today's known path. The application asks the criteria store for the document that is in force for this site on this start date. The retrieve returns an identifier and a version. The path records both on the file. A retrieve that returns the newest page, or a page whose site field does not cover the work, has fetched the wrong rule.

A page that becomes in force on Thursday governs files that start after that date, unless the client's own rule says otherwise. An in-flight file keeps the criteria version it started on, unless the client's own rule says otherwise. Day 02 already taught retrieval as the family for a changing document. Today that retrieve is a step on a written path, filtered by status, dates, site, and version.

### Sagas, isolation, holds as semantic locks, compensation, and the pivot

Garcia-Molina and Salem's 1987 paper *Sagas* treats a long-lived transaction as a sequence of local transactions that may interleave with other work. Either every step completes, or compensating transactions undo a partial run.

Sagas lack isolation across services. Azure names lost updates, dirty reads, and fuzzy reads. Intermediate states are visible. That missing isolation is why a **hold** is a **semantic lock**: an application-level reservation that tells other work an update is in progress. A hold left open is a dirty reservation.

Compensation is a semantic undo. A database rollback restores a prior snapshot inside one store. Releasing a reserve writes a new release, because other reservations may have happened after the hold. Compensations run in reverse order. A **compensable** step can be undone later. A **pivot** step is the point of no return. Payment and booking are pivot-class writes. Today's path stops before the pivot. If compensation fails, the file needs an operator.

Day 03's known path is orchestration: one controller owns the steps, the state, and the compensation. Two-phase commit asks one transaction manager to span stores that the client keeps separate.

### Retries, backoff, dead letter, and invalid message

A **transient** fault may succeed if the step is tried again. A **permanent** fault stays failed on retry. Retry the transient fault. Record the permanent fault.

Google's SRE writing on cascading failures is the operations source for retry discipline. Limit retries per request. Use exponential backoff with jitter. Cap retries at one layer. If three layers each retry three times, one user action can become sixty-four attempts. Temporal's default activity retry policy has no limit on attempts. Unlimited retry is a platform default. The client policy names the count.

Hohpe and Woolf distinguish two fault channels. A **Dead Letter Channel** holds a message the messaging system cannot or should not deliver. An **Invalid Message Channel** holds a message that makes no sense to the receiver. Amazon SQS documents a dead-letter queue with a `maxReceiveCount`. Operators inspect the message and may redrive it later. After a dead letter, the store refuses the write. A dead letter is an operational object: owner, reason, original identity, attempt count, and a decision to redrive, repair, or close.

### Three wait families, durable waits, and human approval as state

Three wait families cover today's desk. A **person wait** holds the file until a named person writes a decision. NIST AI RMF 1.0 GOVERN 3.2 and MAP 3.5 ask for documented human-AI oversight roles. Wait by a signal or a stored decision. A **timer wait** holds the file until a durable timer fires. A wall-clock sleep dies with the process. Invent no Al-Waha lifetime. An **external-event wait** holds the file until a partner callback, a required document, or a later notice arrives.

Each wait must survive process restart, start-event replay, and history replay. Replay of the start event while the file is held returns the same held file.

### Workflow versus agent, tools on a known path, and privilege

Anthropic's 19 December 2024 note *Building effective agents* draws the split. Workflows orchestrate models and tools through predefined code paths. Agents let the model direct its own process and tool use. Day 03 maps to a gated chain: extract under a schema, retrieve the in-force document, validate, apply rules, and stop.

A tool call can sit inside a workflow. Today's retrieve, open-work lookup, and hold are those tools. Day 04 adds a caller. The caller does not turn today's intake into an agent. Letter text is untrusted input. OWASP LLM Top 10 2025 names prompt injection and excessive agency. Day 04 owns injection depth. The part that reads a letter holds the read. Payment, booking, and accept stay behind the human gate.

## 8. Worked example on the parallel case

This section works the Northharbor desk in full. The facts below are invented for this insurer. They belong to Northharbor. Read this client's policy. These dates, this weekend, this zone, and this counting sentence stay on this desk.

### The published Northharbor rules

The intake path starts at `claim.submitted`. The SLA clock starts at that same event. The promise is assignment of an adjuster within three working days, with a named service credit if the target is missed. The desk also keeps an internal SLO of ninety-five percent assigned inside the promise, and an SLI for second deliveries that opened a second file, with a target of zero.

Northharbor's invented counting rule: the day of the start event counts when that day is a working day. If the start day is a weekend day or a holiday, counting begins on the next working day. Working day 1 is the first counted day. The due date is working day 3. Arrival after 17:00 local time on a working day starts on the next working day. The clock pauses while the desk waits on the claimant for a required document.

Northharbor's published zone is `America/Halifax`. In January that zone is UTC−04:00. The calendar is Gregorian. A partner Hijri loss date is converted with the named calendar before any sort. Saturday and Sunday are the weekend. One holiday falls in this period: 18 January 2027, a Monday. Harbor Street has a live payment rail. Quay Annex has no live payment rail.

A second delivery of the same event identity leaves the store unchanged. Payment waits for the adjuster. A failed next step releases a reserve. A retry is tried three times, then dead-lettered. A malformed notice is an invalid message. Dedup records last ninety days. Trusted fields are `event_id`, `occurred_at`, `sequence`, `claim_key`, `policy_key`, `notice_text`, and `site`. A missing `event_id` or `occurred_at` is an invalid message.

A coverage FHIR server posts a Subscription rest-hook when a household schedule changes. Harbor Adjusters still sends HL7 v2 first notices. The desk stores the notice, returns the receipt that shape requires, and then runs the same inbox and human stop.

### Civil day, zone, and cut-off on Northharbor

Notice E arrives with `occurred_at` equal to `2027-01-15T03:40:00Z`. Converted into `America/Halifax`, that instant is 14 January 2027 at 23:40 local time. Thursday 14 January is a working day. The local time is after the 17:00 cut-off, so Northharbor's after-hours rule starts the clock on the next working day, Friday 15 January. Working day 1 is 15 January. The due date is then the same as Notice C below: 20 January 2027.

A clerk who treated the UTC date as the civil day would have read Friday 15 January at 03:40, before the cut-off, and would have started the clock on Friday as a daytime arrival. The start day would already have been wrong. A later notice whose UTC date and Halifax date fall on different sides of a weekend or a holiday produces two due dates. Zone is part of the clock.

Notice F arrives from Harbor Adjusters with a Hijri loss date and a named calendar field. The desk converts that string with the named calendar, stores the original Hijri text, and uses the civil day for any later sort or pause. The SLA start still comes from `occurred_at` on the intake event, converted into Northharbor's zone.

### Three working-day counts on Northharbor's calendar

Notice A arrives Thursday 14 January 2027 at 10:14 local time. Working day 1 is 14 January. Working day 2 is 15 January. Monday 18 January is a holiday, so the due date is Tuesday 19 January 2027.

Notice B arrives Saturday 16 January 2027. Counting begins on the next working day. Monday 18 January is a holiday, so counting begins Tuesday 19 January. The due date is 21 January 2027.

Notice C arrives Friday 15 January 2027 at 11:02 local time. Saturday, Sunday, and the Monday holiday are skipped. The due date is 20 January 2027.

Notice D arrives Thursday 14 January 2027 at 18:40 local time. The after-hours rule starts the clock on Friday 15 January. The due date is 20 January 2027.

The method is the lesson. Name the start, unit, zone, calendar, cut-off, weekend, holidays, after-hours rule, and counting rule. Then write the due date. These dates stay on Northharbor.

### Known-path tools, in-force retrieve, and the adjuster stop

Notice A starts the written path. The application extracts proposed fields from `notice_text` under a schema. It then calls the criteria retrieve with site Harbor Street and start date 14 January 2027. Version 3 of the household schedule has status in force, dates that cover January 2027, and a site match for Harbor Street. Version 4 has status draft and a later version number. The retrieve returns version 3. The path records `household-schedule v3` on the claim file. A file that started under version 3 remains on version 3 if version 4 later becomes in force, unless Northharbor's own rule says otherwise.

A Quay Annex notice uses a schedule whose site field covers Quay Annex. The open-work lookup is the next tool. The hold, when the policy allows a short reserve, is a later tool. The model does not choose the next tool. The path does. Payment stays uncalled.

The held state is `approval.held`. The acceptance line is: the workflow stops for an adjuster. Payment waits.

### Replay, identity collision, duplicate flag, dual write, and receipt split

Notice A arrives a second time with the same `event_id` and the same payload. The consumer finds the inbox marker, returns the earlier claim file and the earlier held review, and logs the second arrival. That second arrival is a start-event replay.

The same `event_id` later arrives with a different `notice_text` and a different loss address. The stored payload fails the match. The consumer dead-letters the colliding notice, alerts the operations owner, and leaves the original held file unchanged.

A later notice with a new `event_id`, the same `policy_key`, and a matching loss date is a duplicate flag. The workflow flags the later notice and still stops for the adjuster. Both notices stay unmerged and unpaid.

A correction notice for Notice A arrives with a higher `sequence` and a new `event_id`. The path applies the correction to the existing file and keeps the original SLA start, unless Northharbor's policy names a different start for corrections.

A producer dual write appears when a clerk's desktop writes the claim row and then publishes `claim.opened` as a second call. The worker crashes after the row commits. Downstream assignment never hears the event. Northharbor's repair is an outbox row committed with the claim. The relay may publish twice. The assignment consumer still uses an inbox.

A FHIR rest-hook for household-schedule v3 arrives, and the desk returns HTTP 200 after storing the notification. The worker then dies before the criteria cache is refreshed. The 200 was receipt. The refresh is a later write, keyed on the notification identity, so the retry refreshes once.

Harbor Adjusters sends an HL7 notice whose `MSH-10` is `HA-10442`. The engine returns `AA` with `MSA-2` equal to `HA-10442` after the inbox commit. A reconnect delivers `HA-10442` again. The inbox returns the earlier file. A TCP success without `AA` would have left Harbor Adjusters free to retry, which is correct at-least-once behaviour.

### Hold, compensate, retry, dead letter, invalid message, and queued

The workflow places a short reserve on Notice A, then the next step fails because the criteria lookup times out. The reserve is released. The release is recorded. The claim file remains, still waiting for the adjuster. Other files can now see that the reserved amount is free. The open reserve was a dirty read waiting to happen. The semantic lock had to be released.

A later notice asks the criteria lookup to retry. The lookup times out on the first, second, and third attempts. The fourth request is refused. The event is dead-lettered with owner, reason, original `event_id`, and attempt count.

A different notice arrives without `occurred_at`. The notice is recorded as an invalid message. The missing field is a permanent fault.

On Quay Annex, which has no live payment API, the workflow records queued. Payment remains out of scope even on Harbor Street, because today's path stops for the adjuster.

### Durable hold across restart, start-event replay, and history replay

Notice A reaches `approval.held`. The worker process restarts overnight. In the morning the claim file is still `approval.held`, with the same approval identity, the same criteria version, and the same due date. The restart leaves one review.

The broker then redelivers Notice A's `event_id` while the file is still held. The consumer returns the same held file. That is start-event replay against a durable person wait.

A durable workflow engine then recovers the same run by history replay. The recorded retrieve of `household-schedule v3`, the recorded inbox write, and the recorded hold stay as recorded results. The engine does not open a second file. The adjuster's stored decision, when it arrives, is written to the approval store.

### What this worked example refused

The worked example left same-day payment unmade, kept one file on replay, retrieved the in-force version for the site, converted the timestamp through Northharbor's zone and cut-off, released the reserve, split FHIR and HL7 receipt from the business write, and kept the held wait durable across restart, start-event replay, and history replay.

## 9. Judgment under client constraints

Client constraints make a technically possible design unacceptable.

Authority comes first. The director can ask for same-day payment. The in-force policy can say that payment waits for an adjuster. Following the director against the policy is a failed design. The same habit applies when a sponsor asks a machine to accept, return, or book a referral. The coordinator holds those decisions. A clinician assigns urgency.

Money and scarcity come next. A second payment is a financial harm. A hold left open is a scarcity harm. A due date on the wrong calendar, or on a UTC date that ignored the published zone, is a service harm. A second held review after a restart is an operational harm.

Evidence comes next. A due date without a named start, unit, zone, calendar, cut-off, and counting rule fails the audit. A held review without a named person fails the audit. An SLI without a named clock fails the audit. The auditor will ask which document named the weekend, which document named the holiday, which document named the zone and the cut-off, and which sentence said whether the start day counted.

A lost wait is an operational failure. If the held file lived in process memory, the restart erased the human gate. The later caller path on Day 04 would then see an unassigned file and might treat it as new work.

A receipt treated as a completed write is an integration failure. HTTP 200 and HL7 `AA` tell the sender what the contract says they tell the sender. The claim file, the inbox marker, and the held review remain separate evidence.

Zone and residency still apply. On a health-cluster client, patient identifiers stay in the private zone. On the invented insurer, policyholder identifiers stay in the claims store. A notice letter stays out of a public prompt. Civil-time zone and system zone stay separately named.

Honesty about interfaces still applies. A live hold or payment may be promised only where the live interface exists. The Al-Waha enterprise architect's public card already says that a live slot is promised only where a live interface exists. Queued is an honest status.

Time still applies. Record the calendar, the policy version, and the criteria version the path used. The file that already started keeps the version it started on.

Judgment on this day is the willingness to leave a smaller system than the sponsor asked for: one event, one file, one clock, named tool calls on a known path, one durable human stop, and a replay that leaves the store unchanged.

## 10. How this appears in Al-Waha, as questions

This section uses only facts already released by this morning of the rehearsal. It asks questions. Answers come from the cluster's documents after you open the student copy.

Al-Waha is a fictional health cluster in patient access. A referral is a request from a local clinic for a hospital appointment. The weekend is Friday and Saturday. A working day is Sunday to Thursday. Access language says the SLA clock is counted in working days, holidays pause service clocks, Ramadan hours differ, and a Hijri date must be converted. The counting rule lives in the documents the cluster issues this morning.

Today's morning brings the event stream, the SLA policy, and the business calendar. The workflow you are asked to leave runs from a submitted referral to a held approval. Booking waits. The coordinator holds accept, return, or redirect. The architect's card says a live slot is promised only where a live interface exists. Today's letters name hospital sites by the names staff use. Facility identifiers live in the cluster's documents. Access language already names HL7 v2 and FHIR as hospital shapes. Which intake shape each producer published this morning is a document question.

Hold the following questions. Write your answers from the cluster's documents.

Which event starts the intake path, and who owns that event? Which fields does the contract say a consumer may trust? Which clock does the contract name as the event clock? What does the contract say about an unknown field, and what does it say about a missing required field? Which intake shape does each producer publish this morning?

Which document is the SLA policy, and which start does that policy name? Which unit does it name? Which zone owns local time? Which calendar does a stored date string use? Which cut-off turns a timestamp into a start date? Which days does the business calendar count, and which dates does it skip? Where is the counting rule written, and what does that rule say about the day of the start event? How does an after-hours timestamp become a start date? Does the clock pause, and under which written rule? Leave the resulting due dates for the documents and the lab.

Which SLI would you write for assignment inside the promise, and which start, unit, calendar, and window would that SLI name? Which board figure still lacks a named start?

What should a second delivery of the same event identity do to the approval store? Which identity does the contract name? How does a replay of one event differ from a duplicate open referral for the same patient and specialty? What should happen if the same identity arrives with a different payload? What should a process restart leave waiting? What should a start-event replay return while the file is held?

Which criteria document is in force when a referral starts? What is the status of each criteria page in the pack? Which site does each page cover? What happens to an in-flight referral if a later document appears? Where is the version you used recorded?

Where does the workflow stop? Who holds the approval? What may the workflow do before that stop? Which tools does the known path already call? Which writes remain out of scope today? Why does booking wait? If the worker restarts while a referral is held, which file should still be waiting?

What does a hold mean on the hospital system you are allowed to read? What must happen if a hold is taken and the next step fails? What status is honest when a site has no live slot API?

What does the policy say after a step has been retried the named number of times? What must the store refuse to do with an event that has become a dead letter? Which record holds a notice that makes no sense, and which record holds a notice whose retries were exhausted?

Which hospital names appear in today's letters, and which identifiers do those names map to? Which of those sites may be promised a live hold, according to the documents you hold this morning?

What belongs in the one-page intake note so that a later reader can see the human step and the replay rule without asking you? Which clock documents does the note cite?

These questions are the Al-Waha form of the Northharbor desk. Read the cluster's documents. Stop for the coordinator.

## 11. Failure modes of weak FDE work

Weak intake work is usually ordinary. It looks busy. It fails the client's constraints.

The first failure is to treat the sponsor sentence as the path. Same-day payment, or a front desk that books before the file is prepared, becomes the design because a leader said it.

The second failure is to treat a replay as a new business object. A related failure is to key the replay store on a letter hash or on the business-object id alone. A further related failure is to treat history replay or a process restart as if they were the same recovery as a start-event replay.

The third failure is a dual write, or a check-then-write race. Two workers both see a missing identity, both write a file, and both then try to record the marker.

The fourth failure is to invent the calendar from another country, another client, or memory, or to copy a parallel-case counting sentence onto a client whose policy has stayed unread. A related failure is to treat a UTC timestamp as a civil day, or to sort a Hijri string against a Gregorian string.

The fifth failure is to start the SLA from processing time or first human touch when the policy names a different start, or to treat an SLO as an SLA, or to quote a board figure whose start column is unnamed.

The sixth failure is to retrieve the newest criteria page, to ignore site, or to rewrite in-flight files when a later page appears.

The seventh failure is to skip the human gate because the file looks straightforward, to hold the wait only in process memory, or to cover a person wait with a wall-clock sleep.

The eighth failure is to leave a hold open after a failed later step, to apply an event after the retry count has closed, or to compensate by restoring a stale snapshot of a reserve total or a seat count.

The ninth failure is to retry a poison event or a malformed notice as if the fault were a timeout, or to retry at every layer until one user action becomes a storm.

The tenth failure is to promise a live capability the interface cannot keep, or to treat HTTP 200 or HL7 `AA` as proof that the business write happened once.

The eleventh failure is to put client personal data, a notice letter, or a secret into a coding-assistant prompt.

The twelfth failure is to give a known path to an agent loop, or to wait for Day 04 before calling the tools today's path already names.

The thirteenth failure is to write a note that omits the human step and the replay rule.

These failures are generic. They describe weak intake work on any desk.

## 12. Field checklist

Use this list before you call an intake path ready to show.

- The start event, the contract owner, and the intake shape are named. Trusted fields are listed. Unknown fields are ignored. A missing required field fails the notice.
- Receipt and the business write are separate facts. HTTP 200, HL7 `AA`, and the inbox commit each have a named meaning.
- Event time and processing time are distinguished. The SLA start is taken from the policy. The SLI names the clock, the unit, the inclusion rule, and the window.
- Zone, calendar, cut-off, unit, weekend, holidays, after-hours rule, pause rule, and counting rule come from the client's documents. A Hijri date is converted. Due dates, when written, cite that policy and that calendar.
- A second delivery of the same event identity leaves the business store unchanged. The applied identity and the business write commit together. A uniqueness constraint decides concurrent duplicates. A producer dual write is closed with an outbox.
- Start-event replay, history replay, and process restart each leave one file and one held review.
- Same identity and a different payload is dead-lettered and alerted. Dedup records outlive broker redelivery and operator redrive.
- Duplicate detection is a separate rule from replay protection. A duplicate flag still stops for the person.
- The in-force retrieve records identifier, version, and site. A draft stays unused. An in-flight file keeps the version it started on, unless the client's rule says otherwise.
- The human step is named. Out-of-scope writes stay refused. Person waits, timer waits, and external-event waits are durable across restart and replay.
- A hold is a semantic lock and is released when the next step fails. Compensations run in reverse order.
- Retries stop at the policy count. Transient faults are retried. Permanent faults are recorded as permanent.
- An invalid message and an exhausted dead letter are different records. Each has an owner. After a dead letter, the store refuses the write.
- Tools run on the known path. A live promise is made only where the live interface exists. Letter text is treated as data. The extractor holds the read.
- Personal data and secrets stay out of coding-assistant prompts.
- The one-page note names the human step, the replay rule, the clock documents, the criteria version, the fault path, and the non-goals. Open questions are listed with an owner.

If any line is unanswered, the path is unfinished.

## 13. Artifact standard for the written piece that day produces

The written piece for this day is a **workflow note**: a one-page record of the intake path, written so that a later engineer, a supervisor, and a product owner can act without the author. The student copy will name the day's file. The bar below is the day's professional standard for the workflow note.

The note must name the human step: who holds the next decision, what state the file is in when the machine stops, and which irreversible writes the path leaves for that person today. On Northharbor the sentence is that the workflow stops for an adjuster. Payment waits. On a patient-access desk the sentence will name the coordinator and the writes that remain out of scope.

The note must name the replay rule: which identity is remembered, what a second delivery of that identity does, and which writes stay unopened. The note says what happens when the same identity arrives with a different payload. The note says that a process restart and a history replay leave the same held file.

The note names the start event, the SLA policy, the published zone, the calendar, the cut-off, and the client's published holiday calendar as documents. It cites those documents. Due dates, when later written, still point at the policy and the calendar that produced them.

The note names the criteria rule, the retrieve, and the version the path used. It names the fault path: hold as a semantic lock, compensate, retry count as written in the client's policy, invalid message, and dead letter. It names the durable wait. It names the non-goals. Booking, payment, accept, and return stay non-goals when the day's path has left those writes with a person.

The note separates evidence from claims. A live hold is claimed only where the interface can keep that promise. A receipt is recorded as a receipt. The human step and the replay rule stay on the page. A later reader must be able to act.

## 14. Bridge into that day's Student_Copy

When this chapter is finished, open the Week 1 Day 03 student copy. Begin at that day's background page. Follow the numbered chapters in order. The student copy is the procedure: the cluster's documents, the intake path from a submitted referral to a held approval, the operational log, and the one-page note.

This lecture has already placed you in the judgment of that work. A submitted notice starts a known path. That path already calls tools. A replay leaves one file. Working calendars are domain facts the student must read. A civil day needs zone, calendar, and cut-off. The path stops for a person. Booking waits. A held wait must survive a restart.

Al-Waha due dates, the working-day rule, the holiday list, the start event, hospital identifiers, the retry count, the in-force page, and any hold lifetime live in the cluster's documents. Leave closed any folder the student copy tells you to leave closed.

## 15. Chapter review, transfer prompt, and further reading

### Review questions

1. What is an event, and how does it differ from the free-text notice that travelled with it?
2. Why does at-least-once delivery make idempotency a consumer duty, and what does effectively-once processing mean?
3. Name the three ordinary sources of a duplicate delivery.
4. Why is a letter hash a weak replay key, and why is a business-object id a duplicate-detection key?
5. What is a dual write, and how do an outbox and an inbox close the two windows?
6. How does a start-event replay differ from history replay and from a process restart?
7. How does a replay of one event identity differ from a duplicate business fact?
8. How do an SLI, an SLO, and an SLA differ?
9. Which parts of an SLA clock must be written down before a due date is computed?
10. Why does a civil day require zone, calendar, and cut-off, and why must a Hijri date be converted?
11. How do event time and processing time differ, and who names the SLA start?
12. What must an in-force retrieve filter, and what does the path record?
13. What is a saga, why does it lack isolation, and how does a hold act as a semantic lock?
14. How does compensation differ from a database rollback?
15. What is a pivot step, and why does today's path stop before the pivot?
16. How does a dead letter differ from an invalid message?
17. Name the three wait families, and say why a held approval must be a durable wait.
18. Why is today's path a workflow that already calls tools, and what does Day 04 add?
19. Why is HTTP 200 or HL7 `AA` a receipt, and what separate evidence shows a single business write?
20. What must a workflow note name if a later reader is to see the human step and the replay rule?
21. Why is a live promise made only where the live interface exists?

### Transfer prompt

Take an operations desk in your own organization that starts when a notice arrives. Write one page for a colleague who was absent. Name the start event, the intake shape, the person who owns the irreversible step, the replay rule, the document in force, the published zone, and the published calendar. Name the SLI you would measure, including the clock and the window. Name one tool the known path already calls, one write the path must leave for a person today, one live promise the current interface can keep, and one wait that must survive a restart. Leave the due date unwritten until you have the policy and the calendar in your hands.

### Further reading

These sources are summarized in the chapter. Prefer the primary pages. The expert companion carries remaining product wait families and receipt fine print.

- Azure Idempotent Consumer: https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
- Azure Transactional Outbox: https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos
- Azure Saga: https://learn.microsoft.com/en-us/azure/architecture/patterns/saga
- EIP messaging patterns: https://www.enterpriseintegrationpatterns.com/
- Amazon SQS at-least-once delivery: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
- Kafka delivery semantics: https://kafka.apache.org/documentation/#semantics
- RFC 9110 section 9.2.2: https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods
- Stripe idempotent requests: https://docs.stripe.com/api/idempotent_requests
- CloudEvents specification: https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md
- Garcia-Molina and Salem, Sagas, 1987: https://www.cs.princeton.edu/techreports/1987/070.pdf
- Google SRE, Service Level Objectives: https://sre.google/sre-book/service-level-objectives/
- Anthropic, Building effective agents: https://www.anthropic.com/research/building-effective-agents
- Temporal Durable Execution: https://docs.temporal.io/durable-execution
- FHIR R4 Subscription: https://hl7.org/fhir/R4/subscription.html
- HL7 v2 acknowledgement codes: https://terminology.hl7.org/CodeSystem-v2-0008.html
- ISO 8601: https://www.iso.org/iso-8601-date-and-time-format.html
- IANA Time Zone Database: https://www.iana.org/time-zones
- Umm al-Qura, public background: https://www.ummulqura.org.sa/index.aspx
- This book's [frameworks](../frameworks.md) and [glossary](../glossary.md).
- After this chapter, or after the lab: [Week 1 Day 03 expert companion](<Day 03-expert.md>).

Week 1 Day 04 is the next lecture. A caller can then ask for status and ask to book. A return still waits for a coordinator. The intake stop you learned today, and the tools that path already called, are the reason that later path can be trusted to wait.
