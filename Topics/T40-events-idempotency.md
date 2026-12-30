# T40 — Events, webhooks, files, and idempotency

This topic is about **how facts arrive, and why a second delivery must change nothing**. The decision it trains is: push, poll, or file; and how the consumer survives duplicates, late arrivals, and replay.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

An **event** is a notice that something happened. The notice carries an identity, a type, a clock, and a payload. A **webhook** is a push: the producer calls the consumer. **Polling** is a repeated ask: the consumer requests changes since a cursor. A **nightly file** is a batch drop: a set of rows lands on a clock the producer owns. **Idempotency** means doing the same event twice changes nothing. **At-least-once** delivery means the producer or the network may deliver the same notice more than once. The consumer must expect that.

The decision this topic trains has four parts.

1. **What to do.** Name the event identity. Choose push, poll, or file from the path the client allows and the lag the operation can tolerate. Verify a webhook on the raw body. Record the identity and the business write together. Apply once. Treat a later sequence as a correction. Treat a replay as the same fact. Dead-letter after the retry policy. Pin clocks in tests.
2. **What to refuse.** A second write because a second delivery arrived. A webhook accepted without a signature check. A replay treated as a new business fact. A consumer that acknowledges before the write is durable. A test that sleeps and hopes. A live confirmation promised from a nightly file.
3. **What evidence would change the decision.** A producer that now publishes a stable event identity. A network grant that opens an inbound webhook. A file contract that adds a checksum. A sequence number the owner now emits. A dead-letter queue the operators can actually watch.
4. **What weak work looks like.** Two approvals from one `claim.submitted`. A signature check skipped "because the URL is secret." A replay job that opens a second case. A consumer that uses processing time as event time and drops a late row.

[T19](T19-systems-of-record.md) named event time, processing time, replay, and correction. [T39](T39-enterprise-integration.md) named the boundary and the promise each arrival pattern can keep. This topic is the consumer machinery: identity, apply-once, retry, dead letter, and the difference between a duplicate and a correction.

## 2. Why an FDE needs it

A forward deployed engineer connects a proof to operational streams the client already runs. Those streams retry. Networks drop acknowledgements. Operators replay a file after a failed night. A vendor resends a webhook because the consumer answered slowly. Most operational streams deliver **at least once**. A design that assumes exactly-once delivery on the wire will write twice.

The harm is concrete. A second `event_id` that opens a second approval pays a claim twice, books a second slot, or sends a second letter. A skipped signature lets a stranger post a false status. A replay treated as new work floods the desk. A nightly file applied twice doubles inventory movements.

Public queue documentation is blunt about this. Amazon SQS standard queues document at-least-once delivery and the possibility of duplicates and out-of-order arrival. Azure's idempotent-consumer guidance tells the reader to make the consumer safe under repeat delivery. Stripe documents idempotent requests so a retried write does not create a second charge. The FDE does not need those products. The FDE needs the consumer rule they all assume.

Clients will offer shortcuts. A developer will say the producer "never retries." An operator will replay last night's file "to be safe" without a dedupe key. A tester will sleep three seconds and call the receipt proven. An assistant will treat a re-delivered notice as a new request from the citizen.

Later topics reuse this rule. Legacy feeds replay. Testing pins the clock. Observability needs the event identity on the trace. Incidents ask whether the second write was a duplicate or a correction. Handover leaves the apply-once rule with the operator.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define event, webhook, poll, file drop, idempotency, and at-least-once delivery.
2. Choose push, poll, or file from network path, producer capability, and allowed lag.
3. Name the event identity and distinguish it from a later sequence or a correction.
4. Design an idempotent consumer that records identity and business write together.
5. Verify a webhook signature on the raw body, and refuse an unsigned inbound path.
6. Apply a tolerant reader to event payloads: ignore unknown fields, fail on a missing required fact.
7. Write a retry policy and a dead-letter rule, and name who watches the dead letter.
8. Treat file replay as re-application of the same identities, not as new rows.
9. Pin clocks in tests, and refuse sleep-based receipt tests.
10. Write an event-handling note a later operator can follow.

## 4. Prerequisites

Read these topics first.

- [T19 Systems of record, clocks, and lineage](T19-systems-of-record.md). Event time, processing time, ingestion time, replay, correction, and late arrival are assumed here.
- [T39 Enterprise APIs and system integration](T39-enterprise-integration.md). Push, poll, and file are arrival patterns on a boundary. The promise must match the clock.

Useful neighbors: [T08](T08-http-api-contracts.md), [T20](T20-data-quality-pipelines.md), [T41](T41-legacy-feeds.md), [T44](T44-software-testing.md), [T49](T49-observability.md), [T65](T65-durable-orchestration.md). You should already be able to name a system of record, read a contract, and separate a claim from a fact.

## 5. Mental model

Hold six objects in mind, and keep them separate.

The **producer** emits a notice that a fact happened. The producer may send twice. The producer may send late. The producer may send a correction with a new sequence. The producer is the owner of event time when the notice carries it.

The **channel** carries the notice: an HTTP webhook, a queue, a poll response, or a file. The channel's delivery guarantee is usually at-least-once. At-most-once means a notice can be lost. Exactly-once on the wire is rare in client estates. The honest design is at-least-once delivery plus an idempotent consumer.

The **identity** is the stable name of this notice or of this business fact. An `event_id` names the notice. A claim identifier plus a sequence may name the business fact. The consumer must know which identity it deduplicates on. Deduplicating on the wrong key either drops a correction or applies a duplicate.

The **consumer** receives the notice, checks authenticity, checks the schema, and applies the business write. The consumer records the identity and the write in one durable step, or in an order that cannot leave a write without a recorded identity. A later delivery of the same identity finds the record and leaves the write unchanged.

The **clocks** stay named. Event time is when the fact happened. Ingestion time is when this consumer received the notice. Processing time is when the consumer applied it. A file's extract time is when the producer built the file. Tests pin the clock the rule uses. Sleeping is not a clock.

The **dead letter** is the record that a notice was not applied after the retry policy. A dead letter is an operational object. Someone owns it. A silent drop is a lost fact. An infinite retry is a stuck queue.

A useful picture is a clerk who stamps incoming letters. The stamp is the identity. The first letter with that stamp opens the case. A second letter with the same stamp is filed with the first. A letter with a new stamp and a higher sequence is a correction. A bundle of letters replayed from yesterday's tray is checked stamp by stamp. The clerk does not open a new case because the tray arrived twice.

The path runs in order. Name the identity. Choose the channel. Authenticate the producer. Validate the payload. Record identity and write together. Acknowledge after the write is durable. Retry transient failures. Dead-letter after the policy. Treat replay as the same identities. Pin the clock in the test.

## 6. Decision rules

**Name the event identity before writing the consumer.** If the producer sends no stable identity, the FDE asks the owner for one, or derives a documented composite key and records that derivation as a risk.

**Apply once.** A second delivery of the same identity leaves the business state unchanged. The consumer may log the duplicate. It may not open a second approval.

**Record identity and business write together.** A write that succeeds and an identity record that fails will apply twice on retry. An identity record that succeeds and a write that fails will drop the fact. Use a transaction, an outbox, or an equivalent durable pairing the store can keep.

**Verify webhook signatures on the raw body.** Parse after verify. A parsed-and-reserialized body can change bytes and break a valid signature, or hide a tamper. A secret URL is not authentication.

**Ignore unlisted schema fields. Fail on a missing required fact.** Additive fields may pass. A missing identity, type, or required business key stops the apply.

**Retry transient failures. Do not retry a poison payload forever.** A timeout or a 503 may retry with backoff. A schema failure dead-letters. The policy names the cap.

**Dead-letter after the retry policy.** The dead letter keeps the payload, the identity, the error, and the clocks. An owner watches it.

**Treat replay as not a new business fact.** Replaying a file, a queue, or a webhook history re-applies identities. The consumer's apply-once rule is what makes replay safe.

**Treat a later sequence as a correction.** A new identity or a higher sequence on the same business object may change state. The note names which field carries sequence.

**Match the promise to the channel.** A webhook can support near-live updates when the consumer is reachable. A poll supports confirmation after the next successful poll. A nightly file supports a queued update.

**Pin clocks in tests. Do not sleep.** A receipt test that waits three seconds is a race. Inject the clock. Assert the store.

What would change the decision: a producer identity the owner now publishes; an inbound grant; a checksum on the file; a sequence field; a dead-letter path operators can see.

## 7. Foundations at working depth

### 7.1 Delivery guarantees, stated honestly

**At-most-once** delivery sends a notice once and does not retry. Loss is possible. This is acceptable only when a lost notice has a named recovery, such as a later reconciliation poll.

**At-least-once** delivery retries until the consumer acknowledges, or until the producer gives up and alerts. Duplicates are possible. This is the usual client estate.

**Exactly-once processing** is a consumer property, not a wire miracle. The consumer applies each identity once. The business state then matches a world in which the notice arrived once. Public queue and stream systems document this split: the broker may deliver twice; the application must be safe.

Ordering is a separate promise. Many queues do not guarantee order. A correction can arrive before the original if the original was retried. The consumer uses sequence, event time, or a state machine, not arrival order alone. If the producer guarantees order per key, the note records that guarantee and the key.

### 7.2 Event identity and business identity

An **event identity** names one notice. A UUID the producer minted, a broker message id that the producer promises is stable across retries, or a file name plus row key can serve. A broker message id that changes on retry is a weak identity. Ask the producer what stays stable.

A **business identity** names the object: claim number, permit number, part code, visit id. Several events can share one business identity: submitted, assigned, decided. The consumer deduplicates events on event identity, and applies business rules on business identity.

A **sequence** or **version** on the business object distinguishes a correction from a replay. Sequence 4 after sequence 3 is a correction. A second copy of sequence 3 is a replay. If the producer sends no sequence, the consumer needs another rule: event time plus type, or a state machine that ignores a transition the object has already passed. Write that rule. Do not guess from arrival order.

Idempotency keys on HTTP writes are the request/response cousin of event identity. Stripe's public documentation describes a client-supplied key so a retried POST does not create a second object. https://docs.stripe.com/api/idempotent_requests. The FDE uses the same idea when the consumer itself must call a far write: retry with the same key.

### 7.3 The idempotent consumer

Azure's architecture guidance on the idempotent consumer is a clear public statement: design the consumer so that processing the same message twice has the same effect as processing it once. https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer.

A practical shape:

1. Receive the notice.
2. Authenticate and validate.
3. Begin a durable unit of work.
4. If the identity is already recorded as applied, commit nothing new and acknowledge.
5. If the identity is new, apply the business write and record the identity as applied.
6. Commit.
7. Acknowledge the channel.

If acknowledgement happens before commit, a crash loses the fact. If commit happens and acknowledgement fails, the channel redelivers, and step 4 saves the business state.

Stores differ. A relational unique constraint on event identity is a strong tool: the second insert fails, and the consumer treats that failure as "already applied." A document store can use a conditional write. A file consumer can keep an applied-row ledger keyed by file identity and row identity. The note names the store and the key.

Holds and compensation appear when a write cannot be a single local transaction. A **hold** reserves a slot or an amount until a later confirmation. A **compensation** undoes a write when a later step fails. Both must themselves be idempotent. Compensating twice must not refund twice. [T65](T65-durable-orchestration.md) carries long-running workflows. This topic requires that each step of such a workflow still apply once.

### 7.4 Webhooks as untrusted inbound calls

A webhook endpoint is a public or partner-facing write path. Treat it as untrusted.

**Authenticate the producer.** A shared secret HMAC over the raw body, a signed JWT, or mutual TLS are common patterns. The note names the pattern the producer actually uses. Verify before parse. Check timestamp skew if the signature scheme includes a timestamp, so a captured body cannot be replayed forever. Replay of a signed body is still a duplicate: the signature proves origin, and the event identity still enforces apply-once.

**Answer quickly.** Producers often time out and retry. Do the durable record, then acknowledge. Heavy work can continue after the acknowledgement if the durable record makes that safe. A slow handler manufactures duplicates.

**Authorize the effect.** A valid signature proves the producer. It does not prove that this event type may change this object. The consumer still applies its own authorization and state rules.

**Do not log the secret or the raw signature key.** Log the event identity, the type, and the verification result.

An open webhook URL with no verification is a refused design. Security through an unguessable path fails when the path leaks in a log, a ticket, or a browser history.

### 7.5 Polling

A poller asks for changes since a cursor. The cursor may be a timestamp, a sequence, or an opaque token the producer returns. Opaque tokens stay opaque, as [T08](T08-http-api-contracts.md) already taught for pagination.

Timestamp cursors fail when clocks skew or when two events share a timestamp. Prefer a producer sequence or an opaque cursor when the producer offers one. If a timestamp is the only cursor, overlap the window and rely on apply-once to drop the overlap.

The poller records the last successful cursor only after the batch is applied. Advancing the cursor first loses facts on a crash. The poll interval is the lag the promise must name.

A poller that runs in two copies without a lock can apply the same batch twice. Apply-once still protects the business state. The lock still saves wasted work and confusing logs.

### 7.6 File drops

A file drop is a batch of events or rows. The consumer needs a file contract: folder, name pattern, encoding, delimiter, header, required columns, checksum, arrival window, and the rule for a duplicate file name.

**Checksum.** A sidecar checksum lets the consumer refuse a partial or corrupted file. Without a checksum, integrity is a claim. Record that.

**Received-at.** Stamp ingestion time when the file is accepted. Keep extract time from the producer when the file carries it. Display the clock the operator needs.

**Apply once per row identity.** Replaying the file must not double the rows. The applied-row ledger or a unique constraint carries that.

**Duplicate file name.** If the producer re-drops the same name with the same checksum, treat it as a replay. If the same name arrives with a different checksum, stop and ask the owner. Silent overwrite destroys evidence.

**Missed window.** If the file has not arrived by the named time, alert. Leave yesterday's picture labelled with yesterday's clock. Do not invent today's rows.

**Partial apply.** Prefer all-or-nothing when the contract requires a consistent snapshot. If the contract allows quarantine of bad rows, write the quarantine file and the counts. A silent skip of bad rows is a data-quality failure. [T20](T20-data-quality-pipelines.md) carries row-level quality.

### 7.7 Schema, registry, and tolerant reading

A **schema registry** stores event schemas by type and version. Consumers generate or validate against the version in force. A producer that changes a required field without a version bump is a contract break.

The tolerant reader still applies. Unknown ordinary fields may be ignored. A missing required fact fails. A field that changes meaning is a breaking change even if the name stayed. Pin the schema version on the consumer.

Events often carry more fields than one consumer needs. Ignore the rest. Do not fail because a new optional field appeared. Do fail if `event_id` or the business key is absent.

### 7.8 Retry, backoff, and dead letter

Retry **transient** failures: timeouts, connection resets, 503, lock contention. Use backoff and jitter. Cap the attempts. Honor `Retry-After` when the far side sends it.

Do not retry **poison** payloads as if they were transient: schema failures, missing identity, authorization failures, and business-rule refusals. Those go to the dead letter, or to a named reject path, after the policy.

A **dead letter** holds the notice, identity, error, attempt count, and clocks. Operators need a way to inspect, fix, and replay. Replay from the dead letter still goes through apply-once. A dead letter nobody watches is a silent drop with extra storage.

Poison messages can block a queue if the consumer retries them at the head forever. The policy must move them aside.

### 7.9 Outbox and the dual-write problem

A service that writes its database and then publishes an event can crash between the two. The database has the fact. The event never left. The reverse order can publish an event for a write that never committed. This is the **dual-write** problem.

The **transactional outbox** writes the business row and the outgoing event in one local transaction. A relay reads the outbox and publishes. The relay may publish twice. Downstream consumers apply once. The FDE uses this pattern when the client owns both the write and the publish. When the client does not own the producer, the consumer still applies once and does not demand that the producer become exactly-once.

### 7.10 Holds, compensation, and human waits

Some events start a hold: a slot, a payment authorization, a reserved part. The hold needs an identity, an expiry, and an apply-once release. A duplicate `hold.requested` must not reserve twice.

Compensation is a new event or a new write with its own identity. A duplicate compensation must not undo twice. A human approval is a wait, not a retry loop. [T38](T38-human-in-the-loop.md) carries the wait. The event that records the human decision still needs an identity.

### 7.11 Clocks in consumers and in tests

A consumer that decides "late" needs a named clock and a named window. Event time older than the window may still be applied if the business rule says late facts count. The note records the rule.

Tests that sleep for a poll interval or a file window are races. Pin the clock. Advance it in the test. Assert the store: one approval, one applied identity, one dead letter. [T44](T44-software-testing.md) carries the suite. This topic requires that event tests grade state, not a log sentence.

### 7.12 Observability of events

Log event identity, type, business key, verification result, apply or duplicate, and dead-letter reason. Carry a correlation identifier when the producer sends one. Metrics that matter: received, applied, duplicate, failed, dead-lettered, lag from event time to apply time. [T49](T49-observability.md) carries the wider practice. An event path without a duplicate counter cannot show that apply-once is working.

## 8. Worked example on a parallel case

The invented **Harbor Mutual** claims desk receives notices from an intake portal. The portal emits `claim.submitted` when a claimant finishes a form. The portal retries when the desk consumer does not answer within five seconds. Delivery is at-least-once. The payload carries `event_id`, `claim_id`, `event_time`, and the intake fields. The desk must open one approval task per submitted claim.

A weak consumer inserts an approval row on every POST. The portal times out, retries, and the desk opens two approvals. A clerk pays attention to both. A second weak consumer checks a signature after parsing and re-serializing the JSON. Valid notices fail on some payloads. The developer disables the check "until later."

The FDE writes the event-handling note.

**Identity.** `event_id` is the notice identity. `claim_id` is the business identity. A later `claim.corrected` carries a new `event_id` and a `sequence`. Sequence 2 may change fields on the same `claim_id`. A second copy of sequence 1 is a replay.

**Channel.** The portal can push a webhook. IT allows the inbound path on the desk's existing reverse proxy. The promise is near-live opening of the approval, subject to consumer lag. If IT had forbidden the inbound path, the design would poll the portal's outbox API or accept a nightly file, and the promise would change.

**Authentication.** The portal signs the raw body with a shared secret HMAC and a timestamp. The consumer verifies the signature and a five-minute skew window before parse. Unsigned calls are refused. The secret lives in the secret store.

**Apply once.** The consumer inserts `event_id` into an applied-events table with a unique constraint, writes the approval if `claim_id` has no open approval for this submission, and commits. A duplicate `event_id` finds the constraint, writes nothing new, and acknowledges. The store still shows one approval.

**Correction.** `claim.corrected` with sequence 2 updates the intake fields and records the new `event_id`. It does not open a second approval.

**Schema.** Unknown fields are ignored. A missing `event_id` or `claim_id` dead-letters. The schema version is pinned.

**Retry and dead letter.** Transient store errors retry with backoff, cap five. Schema failures dead-letter immediately. The claims supervisor owns the dead-letter queue and reviews it each morning.

**Replay.** After a consumer outage, the portal replays the day's webhooks. Apply-once leaves one approval per claim. The replay is not new work.

**File cousin.** A partner garage still drops a nightly CSV of repair estimates. The file has a checksum and a row identity `estimate_id`. Re-dropping the file applies nothing new. A missed 03:00 window alerts. The desk does not tell a claimant the estimate is in until the file is applied.

**Test.** The suite pins the clock, delivers the same `event_id` twice, and asserts one approval row and one applied-event row. A second test delivers sequence 2 and asserts the fields changed and the approval count stayed one. No test sleeps.

The worked numbers in this invented case are teaching figures for Harbor Mutual. They are not measurements from any other client.

## 9. Judgment under client constraints

IT may allow only a nightly file. The design queues work and says so. The assistant, if any, tells the claimant the submission is received and will be opened after the drop. It does not say a clerk has the case now.

The producer may refuse to add `event_id`. The FDE asks again, and if the owner still refuses, documents a composite key and the collision risk. A consumer with no identity cannot honestly promise apply-once.

The producer may retry with a new broker message id each time. The FDE uses the producer's business event identity, not the broker id.

Security may require signature verification the current consumer library does not support. The FDE adds verification. Disabling it for a demo on a production URL is a refused act.

Operators may want to "replay everything" after an incident. Replay is allowed when apply-once is in place. Replay without apply-once is a second incident.

A sponsor may ask for exactly-once delivery from the vendor. The FDE explains the consumer rule and asks for a stable identity. A vendor slide that says exactly-once remains a claim until the delivery documentation and the consumer key can be pointed at.

When the dead-letter owner is unnamed, the path is unfinished. A queue that fills in silence will become a citizen complaint.

## 10. Where this appears in an FDE engagement

Events appear at intake, at feeds, in tests, and at the final bus connections. Week 1 already needed apply-once so a replay would leave one business object. Week 2 brings live feeds and files. Later incidents ask whether a second row was a duplicate. Handover asks whether the operator can replay a night safely.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha event names, counts, or measurements. When a course morning needs this idea, open the course map. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab.

On a later real-client project the nouns change. The duties stay: name the identity, apply once, verify the producer, dead-letter after the policy, and treat replay as the same facts.

## 11. Failure modes

**Duplicate writes.** The consumer inserts on every delivery. Retries become second approvals, second payments, or second letters.

**Signature skipped.** The webhook URL leaks. A stranger posts `claim.submitted`. The desk opens false work.

**Verify after parse.** Valid notices fail. Someone turns verification off.

**Acknowledge before commit.** A crash after ack loses the fact. The producer believes the desk has it.

**Cursor advanced before apply.** A poller crash skips a batch.

**Replay treated as new.** An operator re-drops the file. Inventory doubles. Approvals double.

**Correction dropped as duplicate.** The consumer deduplicates on `claim_id` alone. Sequence 2 never applies.

**Sleep-based tests.** The suite passes on a fast laptop and fails in CI. The race ships.

**Infinite retry of poison.** A bad payload blocks the queue. Good notices wait behind it.

**Dead letter unowned.** Failures accumulate. The desk works from a stale picture.

**No checksum on the file.** A truncated CSV applies. Half the night vanishes.

**Same file name, new content, silent overwrite.** Evidence of the first drop is gone.

**Processing time used as event time.** Late events fall into the wrong day. SLA clocks start wrong. [T19](T19-systems-of-record.md) named that split.

**Dual write without an outbox.** The database has the claim. The downstream desk never hears.

**Compensation applied twice.** A refund or a slot release runs again on retry.

**Secret in the log.** The HMAC key is printed beside the body. The log store becomes a credential store.

## 12. Field checklist

1. Name the producer, the channel, and the delivery guarantee the documentation actually states.
2. Name the event identity and the business identity.
3. Name the sequence or correction rule.
4. Choose push, poll, or file, and write the promise and the lag.
5. Verify webhook signatures on the raw body. Refuse unsigned inbound calls.
6. Pin the schema version. Ignore unknown ordinary fields. Fail on a missing required fact.
7. Record identity and business write in one durable unit.
8. Acknowledge only after that unit commits.
9. Write the retry cap, backoff, and which errors are poison.
10. Name the dead letter, the fields it keeps, and the owner who watches it.
11. Write the file contract: checksum, received-at, duplicate name, missed window, replay.
12. Make replay safe through apply-once.
13. Make holds and compensations apply once.
14. Pin clocks in tests. Assert store state after a double delivery.
15. Log identity, apply or duplicate, and dead-letter reason. Keep secrets out of logs.
16. Leave the event-handling note where an operator can replay a night.

If any line is unanswered, the consumer is unfinished.

## 13. Artifact or evidence

The learner should produce an **event-handling note**: identity, apply-once rule, channel, authentication, schema rule, retry, dead letter, replay, and clocks.

The note names producer, channel, event identity, business identity, sequence rule, signature or other producer authentication, schema version, durable pairing of identity and write, acknowledgement order, retry policy, dead-letter owner, file contract if any, and the test that delivers twice and asserts one business write.

A consumer that "usually works" is incomplete without the double-delivery test. A signature check is incomplete if it runs on a reserialized body. A replay runbook is incomplete if apply-once is missing.

A second, smaller piece of evidence is a **duplicate drill record**: the same identity delivered twice, the store before and after, and the log lines that show apply then duplicate.

## 14. Course lookup

Open this topic when a morning uses events, webhooks, polls, nightly files, retries, duplicates, or replay.

The [course map](course-map.md) lists **Week 1 Day 03** as a morning that typically needs this topic, beside [T19](T19-systems-of-record.md) and [T65](T65-durable-orchestration.md), and **Week 2 Day 02** beside feeds and systems of record. **Week 4 Day 05** returns to connections at handover. Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that day's answers in the day's files.

Return here when a second delivery, a replay, or a missed file is the thing to get right.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which four parts does that decision have?
2. What does at-least-once delivery require of the consumer?
3. Why is exactly-once usually a consumer property?
4. How does event identity differ from business identity?
5. How does a correction differ from a replay?
6. Why must identity and business write be recorded together?
7. Why is a webhook signature verified on the raw body?
8. Why is a secret URL not authentication?
9. When may a cursor advance?
10. What does a file checksum change in the consumer's duty?
11. Which failures retry, and which failures dead-letter?
12. Why is a sleep a bad receipt test?
13. On Harbor Mutual, what should a second `claim.submitted` with the same `event_id` do?
14. What evidence would let a file-only desk promise near-live opening of a claim?

### Transfer prompt

Choose a real desk you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal. Keep Al-Waha names off the page. Name one event at work and its identity. Write whether it arrives by push, poll, or file. Write what a second delivery must do, what a correction must do, and who watches the dead letter. If the producer sends no stable identity, mark that as a claim and name the owner who could turn it into a fact.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Azure Architecture Center, Idempotent Consumer: https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
- Amazon SQS, at-least-once delivery: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
- Stripe, idempotent requests: https://docs.stripe.com/api/idempotent_requests
- Hohpe and Woolf, *Enterprise Integration Patterns*, messaging chapters. Catalog: https://www.enterpriseintegrationpatterns.com/
- Transactional outbox, as commonly documented in microservices pattern catalogs: https://microservices.io/patterns/data/transactional-outbox.html
- Fowler, Tolerant Reader: https://martinfowler.com/bliki/TolerantReader.html
- Google SRE, data processing pipelines: https://sre.google/workbook/data-processing/
- Course anchors: [T19](T19-systems-of-record.md), [T39](T39-enterprise-integration.md), [T41](T41-legacy-feeds.md), [T44](T44-software-testing.md)

Vendor delivery guarantees date with product versions. Confirm them against the documentation in force.

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Push, poll, or file. A second delivery changes nothing.
2. **At-least-once.** Duplicates will happen. The consumer applies once.
3. **Two identities.** Event identity deduplicates. Business identity holds the object. Sequence marks a correction.
4. **Durable pairing.** Record identity and write together. Acknowledge after commit.
5. **Webhook.** Verify the raw body. Answer quickly. A secret URL is not proof.
6. **File drop.** Checksum, received-at, row identity, missed window.
7. **Retry and dead letter.** Transient retries. Poison moves aside. An owner watches.
8. **Replay.** Same identities. Apply-once makes replay safe.
9. **Harbor Mutual.** Two deliveries. One approval. Sequence 2 corrects.
10. **Constraint.** File-only IT path. Queue the work. Say so.
11. **Failure.** Duplicate write. Skipped signature. Sleep test. Replay as new.
12. **Artifact.** Event-handling note and duplicate drill.
13. **Course lookup.** Week 1 Day 03. Week 2 Day 02.
14. **Transfer.** One event at work. Name its identity.
