# Week 1 Day 03 expert companion — Intake that stops for a person

This companion is the optional companion for Week 1 Day 03. Read the morning chapter first. The companion carries remaining mechanisms, product wait families, receipt fine print, and primary URLs. It stays student-safe. It does not solve the simulation. Al-Waha answers stay in the day's files.

The client remains the fictional Al-Waha Health Cluster. Nothing here is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

Worked mechanics stay on Northharbor Mutual, the invented insurer from the morning chapter. Northharbor's weekend is Saturday and Sunday. Northharbor's published zone is `America/Halifax`. Those facts belong to that desk. Another client's calendar stays unread until that client issues it.

## 1. Tool calls on a known path

Day 02 named a tool call as the family for a fact that lives in a live system. Day 03 is the morning that fact becomes a step. The intake path already calls tools. It retrieves the document in force. It looks up open work. It may place a short hold. Those calls run because the workflow named them, in the order the workflow wrote.

A **tool**, in this book, is a named operation the application will run. The model never runs the tool. On Day 03 the application also never asks a model which tool comes next. The path is known: receive the notice, read the contract fields, retrieve, look up, start the clock, prepare the file, and stop. Anthropic's 19 December 2024 note *Building effective agents* calls that a workflow: models and tools orchestrated through predefined code paths. An agent lets the model direct its own process and tool use. Today's path has a writable step list. The cheaper family is the workflow.

The retrieve is the clearest tool on the path. Coverage, criteria, and site rules live in a store that can change by circular. The application asks that store for the document whose status, dates, and site make it the rule for this file. The tool returns an identifier and a version. The path records both. A fluent sentence that "the current schedule applies" is a proposal. The retrieve result is the fact.

The open-work lookup is the second tool. Duplicate detection needs the files already open for the same policy and loss. The lookup returns those files. The path flags a possible duplicate and still stops for the person. The lookup does not merge notices and does not pay.

The hold is the third tool, when the client's rule allows a short reservation. A hold is a write against a scarce amount or a scarce slot. The application executes that write only after the earlier reads have succeeded, and only inside the day's allowed writes. Payment, accept, return, and booking stay uncalled.

A bounded extractor may sit on the same path. It proposes a peril, an address, a specialty, or a facility from free text, under a schema. The application validates the proposal. A missing required field fails. An unknown field is ignored. Letter text stays content. The extractor holds the read. Write tools stay with the application, behind the human gate.

Day 04 adds a **caller**. A person can then ask for status and ask to book. Status is a tool result. Booking still waits when a coordinator owns the write. The caller does not rewrite Day 03. Intake still follows the written order. The tools Day 03 already called remain tools. What changes is the privilege boundary around a conversational turn, and the injection depth that turn requires. A Day 03 path that already paid, accepted, or booked would hand Day 04 a write that never learned to wait.

The decision is therefore narrow. Call the tools the known path names. Record what each tool returned. Leave the irreversible write with the person. Refuse an agent loop on a path whose steps can already be written down. Evidence that would change the family is a later job whose step count cannot be predicted. Today's intake is not that job.

Northharbor shows the order. Notice A starts `claim.submitted`. The extractor proposes fields from `notice_text`. The criteria retrieve asks for Harbor Street on 14 January 2027. The open-work lookup asks whether a matching file is already open. The hold, when allowed, reserves a short amount. The path writes `approval.held` and stops. Payment stays uncalled. Harbor Street has a live payment rail. Quay Annex does not. Even on Harbor Street, today's path stops for the adjuster. A live rail is a later fact. The human gate is today's fact.

## 2. Start-event replay, history replay, and process restart

Ordinary operations speech uses "replay" for three recoveries. The duties differ. A design that survives one recovery can still fail the other two.

A **start-event replay** is a second delivery of the original notice. The broker, the portal, the FHIR server, or the HL7 sender sends the same identity again. Azure's idempotent-consumer page names the ordinary sources: a producer retry after a lost acknowledgement; redelivery after a missing consumer acknowledgement; and a crash after the business write and before the acknowledgement. An operator redrive from a dead-letter store is a fourth source, sometimes days later. The inbox returns the earlier outcome. The business store stays unchanged. If the file is already held, the replay returns the same held file. Start-event replay tests the inbox and the uniqueness constraint.

A **history replay** belongs to durable execution. Temporal records each step of a workflow execution in event history: activities scheduled and their results, timers started and fired, and messages received. If the worker stops, another worker replays that history to rebuild workflow state, including local variables, and continues from the point where execution stopped. Steps that already completed reuse their recorded results. History replay is how a durable wait survives a worker loss. It is also why workflow code must stay deterministic. An activity that writes a claim file must be idempotent if the platform retries that activity after a timeout. History replay tests recorded results. It does not replace the inbox. A start event can still arrive twice while history is intact.

A **process restart** is the loss of a worker's memory. Variables, in-process sleeps, and an emailed approval vanish. The durable store still holds the claim file, the inbox marker, the criteria version, the due date, and the held review. A restart that finds those rows resumes. A restart that finds only memory starts a second wait. Process restart tests the store. A platform with history replay still needs that store, because the approval decision, the inbox marker, and the criteria version are business facts a later auditor will read.

Northharbor works all three. Notice A reaches `approval.held`. The worker restarts overnight. In the morning the claim file is still `approval.held`, with the same approval identity, the same criteria version `household-schedule v3`, and the same due date. The broker then redelivers Notice A's `event_id`. The consumer returns the same held file. A durable engine then recovers the same run by history replay. The recorded retrieve, the recorded inbox write, and the recorded hold stay as recorded results. The engine does not open a second file. The adjuster's stored decision, when it arrives, is written to the approval store.

The failure to refuse is the vignette's fourth failure: a wait that lived only in a running process. An overnight restart cleared memory. The claim appeared as unassigned. A second intake run opened a second held review. Human approval had been treated as an email. The email's process had died. Day 04 would then see an unassigned file and might treat it as new work.

## 3. Dual write, transactional outbox, and inbox

A **dual write** is the attempt to update two stores as two independent operations. The producer writes the claim row, then publishes `claim.opened`. A crash between those writes leaves one store ahead of the other. Downstream assignment never hears the event, or hears an event for a row that never committed. The consumer writes the claim file, then records the processed identity. A crash between those writes leaves the file open and the identity unrecorded. The next redelivery opens a second file. Both windows are ordinary. Both produce a second business object or a silent stall.

The producer closes its window with a **transactional outbox**. The business state and the outgoing event commit in one transaction. A relay later reads the outbox and publishes. Azure's outbox guidance is the public statement: persist state and event together, then publish from the outbox. The relay can publish the same event more than once. Every consumer still needs idempotency. The outbox prevents loss. The inbox prevents a second apply.

The consumer closes its window with an **inbox**. An inbox is a dedicated table with one row per processed key. The other shape stores the key on the business row the notice creates. Either shape is acceptable when the key is stable and the commit is atomic. Azure's Idempotent Consumer pattern is the working design. Read the notice. Extract a stable key. If the key is already stored, acknowledge the duplicate and return the earlier outcome. If the key is new, apply the business write and record the key in one atomic operation, then acknowledge.

A check-then-write flow has a race. Two workers can both pass an existence check before either commits. The database is the arbiter. A unique index lets one insert succeed and the other fail as a duplicate. Use an atomic insert or a set-if-absent. An application check leaves the race open.

Same identity and a different payload is a fault. Azure's worked example compares a stored request hash or immutable business fields when a create conflicts. Matching content is a duplicate. Differing content goes to a dead-letter queue and raises an alert. Silent discard would hide a producer that reused an identity.

When a side effect cannot join the consumer transaction, Azure's pattern records the key as in-progress, performs the external action, then marks the key completed. On redelivery, a completed record skips the call. A stale in-progress record is reconciled before the redelivery is acknowledged. A hold API or a payment rail often sits in this class. Today's intake slice is the first gate. Propagate the idempotency key downstream. Stripe documents the money-rail form: a retry with the same key returns the saved result, and the same key with different parameters is an error.

Dedup records must outlive broker redelivery and operator redrive. Northharbor keeps those records for ninety days. A time-to-live that expires too early reopens the duplicate window.

Northharbor's producer dual write is the clerk desktop that writes the claim row and then publishes `claim.opened` as a second call. The worker crashes after the row commits. The repair is an outbox row committed with the claim. The assignment consumer still uses an inbox, because the relay may publish twice. Notice A's second delivery with the same `event_id` and the same payload finds the inbox marker and returns the earlier held review. The same `event_id` with a different loss address fails the payload match, is dead-lettered, and leaves the original file unchanged.

Hohpe and Woolf's Idempotent Receiver pattern is the older statement of the same duty: design a receiver that can safely receive the same message multiple times, either by explicit de-duplication or by naturally idempotent semantics. An upsert is naturally idempotent. An increment is not. Creating a file, a payment, or a hold needs a stored identity.

## 4. Saga isolation and the hold as a semantic lock

Garcia-Molina and Salem's 1987 paper *Sagas* treats a long-lived transaction as a sequence of local transactions that may interleave with other work. Either every local transaction completes, or compensating transactions undo a partial run. Azure's saga pattern restates the design for services that each own a store. Each step commits locally, then the next step starts. If a later step fails, compensating steps reverse the earlier business effects.

Sagas lack isolation across services. Azure names the anomalies that follow. A **lost update** happens when one saga modifies data without considering changes made by another saga. A **dirty read** happens when a saga reads data that another saga has modified and the modification is not complete. A **fuzzy**, or nonrepeatable, read happens when different steps in a saga read inconsistent data because updates occur between the reads. Intermediate states are visible. A reserve placed by one file can be read by another file before the first saga finishes.

That missing isolation is why a **hold** is a **semantic lock**. Azure's countermeasure is an application-level lock: a compensable transaction uses a semaphore to indicate that an update is in progress. The lock is semantic because it lives in business state, visible to other sagas, and is released by a later business action. A hold left open is a dirty reservation other work can see. Scarcity leaks. A later file may refuse a reserve that is actually free, or may treat a reserved amount as still available after a failed next step left the hold open.

Compensation is a semantic undo. A database rollback restores a prior snapshot inside one store, and it assumes later work has left that snapshot untouched. Releasing a reserved amount writes a new release. Other reservations may have happened after the hold, so yesterday's reserve total stays unrestored as a snapshot. Compensations run in reverse order: if steps `T1` through `Tj` succeeded and `Tj+1` failed, the compensations run `Cj` through `C1`.

Azure names three step classes. A **compensable** step can be undone later. A **pivot** step is the point of no return. A **retryable** step follows the pivot and must be idempotent. Payment and booking are pivot-class writes. Today's path stops before the pivot. A hold is compensable. A payment that has left the rail becomes a recovery problem.

Compensations can fail. Then the file needs an operator, with the failed compensation, the hold identity, and the owner recorded in the fault store. A silent retry forever is not an operator.

Day 03's known path is orchestration. One controller owns the steps, the state, and the compensation. Choreography lets each service publish events that trigger the next service. Two-phase commit asks one transaction manager to span stores that the client keeps separate. A saga with compensable holds, a human pivot, and idempotent retries matches a claims store beside a payment rail, or a referral store beside a slot API.

Northharbor places a short reserve on Notice A, then the criteria lookup times out. The reserve is released. The release is recorded. The claim file remains, still waiting for the adjuster. Other files can now see that the reserved amount is free. A compensation that restored yesterday's reserve total would have overwritten reserves that other claims placed in the meantime. The open reserve was a dirty read waiting to happen. The semantic lock had to be released.

## 5. In-force retrieve with version and site

Status decides authority. A document whose status is in force, whose dates cover the start of the work, and whose site matches the work, is the rule. A draft is a proposal. Selecting the highest version number treats recency as authority.

Retrieve is a tool call on today's known path. The application asks the criteria store for the document that is in force for this site on this start date. The retrieve returns an identifier and a version. The path records both on the file. A retrieve that returns the newest page, or a page whose site field does not cover the work, has fetched the wrong rule.

Day 02 already taught retrieval as the family for a changing document. Today that retrieve is a step on a written path, filtered by status, dates, site, and version. Week 3 will return to retrieval as citation for a reader. Today's retrieve is narrower: the workflow needs the rule that governs this file, and the audit needs the version that rule carried.

A page that becomes in force on Thursday governs files that start after that date, unless the client's own rule says otherwise. A file that started on Monday keeps Monday's rule. An in-flight file keeps the criteria version it started on, unless the client's own rule says otherwise. The morning chapter already stated that habit. The companion adds the retrieve mechanics: the query names site and start date; the result names identifier and version; a draft with a later version number stays unused.

Northharbor works the retrieve in full. Version 3 of the household schedule has status in force, dates that cover January 2027, and a site match for Harbor Street. Version 4 has status draft and a later version number. The intake path selects version 3 and records `household-schedule v3` on the claim file. A file that started under version 3 remains on version 3 if version 4 later becomes in force, unless Northharbor's own rule says otherwise. A Quay Annex notice uses a schedule whose site field covers Quay Annex. Site match is part of in-force selection.

The vignette's third failure is the retrieve that returned the newest draft. The clerk paid from the notice text. The in-force schedule excluded that peril for the address on the notice. The payment had to be recovered. The professional repair is the filtered retrieve, the recorded version, and the human stop. Payment waits even when the retrieve succeeds.

## 6. Three wait families in three products

A wait is a held state the path can leave and later resume. Three families cover today's desk. Three products implement those families with different names. The family is the decision. The product is the client's platform, when the client has named one.

A **person wait** holds the file until a named person writes a decision. Human approval is that wait. NIST AI RMF 1.0 GOVERN 3.2 and MAP 3.5 ask organizations to define and document human-AI oversight roles. Wait for a person by a signal or a stored decision. The approval store is the system of record.

A **timer wait** holds the file until a durable timer fires. A durable timer can expire a hold, send a reminder, or resume a paused clock. A wall-clock sleep in a worker dies with the process. Timeout, reminder, and escalation are policy. Invent no Al-Waha lifetime. The client's documents name any published wait.

An **external-event wait** holds the file until a partner callback, a required document, or a later notice arrives. The wait is stored. Polling a chat transcript is a weaker substitute.

**Temporal** implements the three families as workflow primitives. A person wait uses a Signal, and the approval pattern blocks until that Signal arrives, optionally with a timeout that escalates. A timer wait uses a durable Timer recorded in event history. An external-event wait is again a Signal or an Update carrying the partner's completion. History replay rebuilds the wait after a worker loss. Temporal's default activity retry policy has no limit on attempts. Unlimited retry is a platform default. The client policy names the count.

**AWS Step Functions** implements the three families as state types and integration patterns. A timer wait is a `Wait` state, with `Seconds` or an RFC 3339 `Timestamp`. A person wait or an external-event wait is Wait for a Callback with a task token: the task pauses until `SendTaskSuccess` or `SendTaskFailure` returns the token. Standard Workflows support that callback pattern. Express Workflows support request-response integrations and do not support the callback wait. A `Wait` timestamp is considered up to seconds. Standard Workflows can wait up to one year. Those platform quotas are not the client's SLA.

**Azure Durable Functions** implements the three families as orchestration APIs. A timer wait uses a durable timer with a due time or a duration, in place of a language `sleep` or `delay`. A person wait or an external-event wait uses wait-for-external-event: the orchestration listens for a named event from a human approval, a webhook callback, or another system. External events are one-way. The sender does not receive a synchronous orchestration result. Durable Functions checkpoints orchestration state so a restart can resume. Microsoft documents that in-process model support ends on 10 November 2026; new work uses the isolated worker model or the Durable Task SDKs. The wait family stays the same across that hosting change.

The morning lesson is the family and the store. The product names help a practitioner read a client's platform without treating a platform default as the desk's rule. A person wait, a timer wait, and an external-event wait each survive restart only when the wait lives in durable state. Northharbor's `approval.held` is a person wait. A published reminder would be a timer wait. A missing required document is an external-event wait, and Northharbor's clock pauses while that document is outstanding.

## 7. FHIR Subscription and HL7 receipt split

Intake can arrive in more than one shape. A broker event is one shape. A FHIR Subscription rest-hook and an HL7 v2 message with acknowledgement are two further shapes. Each shape has a receipt, an identity, and a business write. Those three facts stay separate. Week 2 Day 02 will treat feeds, engines, and zone crossing at estate depth. Today the lesson is the receipt split.

A **FHIR Subscription** is a push. Once a subscription is registered, a matching create or update causes the server to notify the subscriber. FHIR R4 Subscription criteria are search strings. On a rest-hook channel the server POSTs to the registered URL. The payload may carry the whole resource, or the payload may be omitted. An omitted payload is a doorbell: the notification tells the subscriber to re-query. HTTP success on that POST is receipt of the notification. Application of the business path is a later fact. R4 criteria apply to the new value of a resource, so a deletion, or an update that no longer matches, may produce no notification. A catch-up read still matters. FHIR also published history polling as the alternative that keeps updates and deletes.

FHIR R5 replaces query criteria with topic-based SubscriptionTopic and Subscription resources. Notifications are Bundles of type `subscription-notification`. A rest-hook starts as `requested`, becomes `active` after a handshake, and may send heartbeats. Content can be `empty`, `id-only`, or `full-resource`. Read the server's published version. Invent no handshake the CapabilityStatement has not named.

An **HL7 v2** notice is a hospital-style message with an acknowledgement. `MSH-10` is the message control identifier, unique within the sending application. The acknowledgement echoes that value in `MSA-2`, so the sender can match ACK to message. The ACK itself carries a new `MSH-10`. In original mode, `AA` means the receiving application processed the message, `AE` means an application error, and `AR` means reject, including a failure unrelated to content such as a system that is down. Enhanced mode can split commit codes `CA`, `CE`, and `CR` from a later application acknowledgement. Many live interfaces still run original mode. Ask which mode the engine uses. Invent no mode.

A TCP success is transport receipt. An `AA` is an application receipt under the mode the interface actually runs. An HTTP 200 on a FHIR rest-hook is receipt of the notification. None of those receipts is proof that the claim file, the inbox marker, and the held review all committed once. A crash after receipt still produces a retry. The inbox, keyed on `MSH-10` or on the FHIR notification identity, is what leaves one file.

Northharbor receives both partner shapes. A coverage FHIR server posts a Subscription rest-hook when a household schedule changes. The desk returns HTTP 200 after storing the notification. The worker then dies before the criteria cache is refreshed. The 200 was receipt. The refresh is a later write, keyed on the notification identity, so the retry refreshes once. Harbor Adjusters sends an HL7 notice whose `MSH-10` is `HA-10442`. The engine returns `AA` with `MSA-2` equal to `HA-10442` after the inbox commit. A reconnect delivers `HA-10442` again. The inbox returns the earlier file. A TCP success without `AA` would have left Harbor Adjusters free to retry, which is correct at-least-once behaviour.

Access language already names HL7 v2 as the older hospital message two hospitals still send, and FHIR as the newer API format used by the hospital on the private cloud. Which intake shape each Al-Waha producer published this morning is a document question. The companion does not answer it.

## 8. Exactly-once fine print

**At-most-once** delivery means a notice is delivered zero or one times. Loss is allowed. A lost first notice is a file that never opened.

**At-least-once** delivery means a notice is delivered one or more times. Duplicate delivery is allowed. Hohpe and Woolf's Guaranteed Delivery pattern persists the message until the receiver acknowledges it. Amazon SQS standard queues document at-least-once delivery and tell the application to be idempotent. Azure states that Azure Service Bus, Azure Event Hubs, Apache Kafka, and RabbitMQ provide at-least-once delivery by default.

**Exactly-once** delivery is the stronger claim that a notice is delivered once. Azure states that exactly-once delivery is impractical across a distributed system. Brokers can guarantee operations they directly control, such as writing back to the broker. Side effects in an external claims store, a payment rail, or a hospital hold API sit outside that guarantee. Kafka Streams can provide exactly-once processing inside Kafka topics under a transaction. Other destination systems need their own cooperation. Kafka's default remains at-least-once.

**Effectively-once processing** is at-least-once delivery plus a consumer that ignores duplicates. The broker may deliver twice. The business store still holds one file.

The fine print that kills the myths is the boundary of each promise.

A broker labelled exactly-once covers the stores the broker controls. The claim file, the hold API, and the payment rail are other stores. Their writes need their own idempotency keys.

Send-side duplicate detection is a window. Azure Service Bus can discard a repeated `MessageId` inside a configured history window. That feature reduces duplicate producer retries. Redelivery after a missing acknowledgement, and notices that arrive after the window expires, still reach the consumer. Broker duplicate detection does not replace consumer idempotency.

HTTP 200 and HL7 `AA` are receipts under a published contract. They tell the sender what that contract says they tell the sender. They do not prove that a later crash left the business write single. The inbox commit is the consumer's evidence.

A unique business-object identifier is duplicate detection across notices. Two notices about one loss can be a legitimate later letter, a correction with a higher sequence, or a duplicate flag. Replay protection keys the delivery identity: producer-assigned event id, CloudEvents `source` plus `id`, HL7 `MSH-10` within the sending application, or the FHIR notification identity.

RFC 9110 section 9.2.2 states that a method is idempotent if the intended effect of multiple identical requests is the same as the effect of one request. PUT, DELETE, and safe methods are idempotent. POST becomes safe to retry when the API adds a key. Logging a second arrival is allowed. The business write stays single.

When several independent consumers read the same channel, key the completion record on consumer identity plus message identity. A store keyed on the message identity alone would let the first consumer suppress processing for all the others.

MassTransit and NServiceBus advertise consumer de-duplication. A framework feature is still an inbox with a retention window. Read the retention. An operator redrive after that window is a second apply unless the business store still holds the identity.

Northharbor's SLI for second deliveries that opened a second file has a target of zero. That indicator is how the desk proves effectively-once processing. A vendor slide that says exactly-once is a claim until that SLI is named and measured.

## 9. Civil-day mechanics on Northharbor

A date string becomes a **civil day** after three facts are known: the **zone**, the **calendar**, and the **cut-off**. The companion works those mechanics only on Northharbor.

In this chapter, zone means the civil-time zone that owns local midnight and the published cut-off. Northharbor's published zone is `America/Halifax`. In January that zone is Atlantic Standard Time, UTC−04:00. IANA zone names carry offset and daylight-saving history. Course language also uses zone for the three places a system can run. Those are different objects. A UTC timestamp is a civil day only after the published zone converts it.

Northharbor's calendar is Gregorian. ISO 8601 gives an unambiguous Gregorian representation and excludes non-Gregorian calendars. A string that looks like `YYYY-MM-DD` still needs the calendar named. A partner that stamps a Hijri loss date must name the Hijri calendar. Access language already states that a Hijri date must be converted before any sort against a Gregorian date. Umm al-Qura is the Saudi civil Hijri calendar and is public background. Tabular and sighting calendars are other members of the family. Course laws stay fictional. Convert with the named calendar, keep the original string as source evidence, and give any later sort or pause the converted civil day. The official Umm al-Qura site is https://www.ummulqura.org.sa/index.aspx.

Northharbor's cut-off is 17:00 local time. A notice that arrives after 17:00 local time on a working day starts on the next working day. The cut-off is a policy sentence. Memory is a poor substitute.

Notice E arrives with `occurred_at` equal to `2027-01-15T03:40:00Z`. Converted into `America/Halifax`, that instant is 14 January 2027 at 23:40 local time. Thursday 14 January is a working day. The local time is after the 17:00 cut-off, so Northharbor's after-hours rule starts the clock on the next working day, Friday 15 January. Working day 1 is 15 January. Saturday and Sunday are skipped. Working day 2 is 19 January, because Monday 18 January is Northharbor's holiday. Working day 3 is 20 January. The due date is 20 January 2027.

A clerk who treated the UTC date as the civil day would have read Friday 15 January at 03:40, before the cut-off, and would have started the clock on Friday as a daytime arrival. The start day would already have been wrong. A later notice whose UTC date and Halifax date fall on different sides of a weekend or a holiday produces two due dates. Zone is part of the clock.

Notice F arrives from Harbor Adjusters with a Hijri loss date and a named calendar field. The desk converts that string with the named calendar, stores the original Hijri text, and uses the civil day for any later sort or pause. The SLA start still comes from `occurred_at` on the intake event, converted into Northharbor's zone. A Hijri stamp on the letter is content until conversion produces a civil day. The companion does not publish a converted civil day for that Hijri stamp. The named calendar, the original string, and the conversion step are the mechanics. A conversion that uses the wrong member of the Hijri family can move a month boundary by a day.

Northharbor's invented counting rule remains Northharbor's rule. The day of the start event counts when that day is a working day. If the start day is a weekend day or a holiday, counting begins on the next working day. The first counted day is working day 1. The due date is working day 3. Notice A, arriving Thursday 14 January 2027 at 10:14 local time, is due Tuesday 19 January 2027. Notice B, arriving Saturday 16 January 2027, is due 21 January 2027. Notice C, arriving Friday 15 January 2027 at 11:02 local time, is due 20 January 2027. Notice D, arriving Thursday 14 January 2027 at 18:40 local time, starts on Friday 15 January and is due 20 January 2027.

The method is the lesson. Name the start. Name the unit. Name the zone. Name the calendar. Read the cut-off. Read the weekend. Read the holidays. Read the after-hours rule. Apply the counting rule the policy wrote. Then write the due date. These dates stay on Northharbor. Al-Waha due dates, the working-day question, holiday dates, the start event, and the counting rule live in the cluster's documents. The companion leaves those documents closed.

Pin the case clock. A wall-clock sleep is a poor match for a working-day rule. Week 2 Day 03 will return to pinned clocks in tests.

## 10. Review questions

1. Which tools does Day 03 already call on the known path, and what does Day 04 add?
2. Why does a known path that calls tools remain a workflow?
3. How does a start-event replay differ from history replay and from a process restart?
4. What does history replay reuse, and why must a writing activity still be idempotent?
5. What is a dual write, and which window does an outbox close?
6. What is an inbox, and why must the marker and the business write commit together?
7. Why do concurrent duplicates need a uniqueness constraint?
8. Why do sagas lack isolation, and how does a hold act as a semantic lock?
9. How does compensation differ from a database rollback?
10. What must an in-force retrieve filter, and what does the path record?
11. Name the three wait families.
12. How do Temporal, AWS Step Functions, and Azure Durable Functions each implement a person wait and a timer wait?
13. Why is HTTP 200 on a FHIR rest-hook a receipt, and what later write still has to happen?
14. What do HL7 `MSH-10` and `MSA-2` identify, and how does `AA` differ from a TCP success?
15. Name four exactly-once myths, and the boundary of each promise.
16. Why does a civil day require zone, calendar, and cut-off?
17. Why must a Hijri date be converted before a sort?
18. On Northharbor, what civil day and start date does `2027-01-15T03:40:00Z` produce, and why?
19. Why do Northharbor's due dates stay on Northharbor?
20. What must a workflow note name if a later reader is to see the human step, the replay rule, and the criteria version?

## 11. Primary sources

These sources are summarized. Prefer the primary pages. The morning chapter's further reading remains the shorter list.

- Azure Idempotent Consumer: https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
- Azure Transactional Outbox: https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos
- Azure Saga, including isolation anomalies and semantic lock: https://learn.microsoft.com/en-us/azure/architecture/patterns/saga
- EIP Idempotent Receiver: https://www.enterpriseintegrationpatterns.com/patterns/messaging/IdempotentReceiver.html
- EIP Guaranteed Delivery: https://www.enterpriseintegrationpatterns.com/patterns/messaging/GuaranteedMessaging.html
- Amazon SQS at-least-once delivery: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
- Kafka delivery semantics: https://kafka.apache.org/documentation/#semantics
- RFC 9110 section 9.2.2: https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods
- Stripe idempotent requests: https://docs.stripe.com/api/idempotent_requests
- CloudEvents specification: https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md
- Garcia-Molina and Salem, Sagas, 1987: https://www.cs.princeton.edu/techreports/1987/070.pdf
- Temporal Durable Execution and history replay: https://docs.temporal.io/durable-execution
- Temporal Approval pattern: https://docs.temporal.io/design-patterns/approval
- AWS Step Functions Wait state: https://docs.aws.amazon.com/step-functions/latest/dg/amazon-states-language-wait-state.html
- AWS Step Functions callback with task token: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html
- Azure Durable Functions durable timers: https://learn.microsoft.com/en-us/azure/azure-functions/durable/durable-functions-timers
- Azure Durable Functions external events: https://learn.microsoft.com/en-us/azure/azure-functions/durable/durable-functions-external-events
- FHIR R4 Subscription: https://hl7.org/fhir/R4/subscription.html
- FHIR R5 Subscription: https://hl7.org/fhir/R5/subscription.html
- HL7 v2 acknowledgement codes: https://terminology.hl7.org/CodeSystem-v2-0008.html
- HL7 v2 original acknowledgement rules: https://www.hl7.eu/HL7v2x/v29/std29/ch02.html
- Anthropic, Building effective agents, 19 December 2024: https://www.anthropic.com/research/building-effective-agents
- ISO 8601: https://www.iso.org/iso-8601-date-and-time-format.html
- IANA Time Zone Database: https://www.iana.org/time-zones
- Umm al-Qura, public background: https://www.ummulqura.org.sa/index.aspx
- NIST AI RMF 1.0: https://www.nist.gov/itl/ai-risk-management-framework
- Morning chapter: [Week 1 Day 03](<Day 03.md>)

Al-Waha due dates, the working-day question, holiday dates, the start event, hospital identifiers, the retry count, the in-force page, and any hold lifetime stay in the cluster's documents. Open the matching simulation morning when the morning chapter and this companion have placed you in the judgment of the work.
