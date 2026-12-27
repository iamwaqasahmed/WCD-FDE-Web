# Week 2 Day 2 — Feeds, clocks, and the systems that own the fact

This chapter is the lecture for Week 2 Day 2. Read it before the lab. It teaches feeds, clocks, acknowledgements, and zone crossing at working professional depth. It leaves the day's work in the packet.

The rehearsal client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant leaves triage, diagnosis, and care advice to clinicians.

The parallel case is **Rimal Care Network**, an invented private hospital group. The skill is the same skill you will need at Al-Waha: subscribe to the feeds the estate actually publishes, keep each fact with the system that owns it, name the clock before a wait figure is trusted, and write an integration note a later engineer can operate.

If this chapter needs longer than one sitting, read the vignette, the mental model, the decision rules, and the Rimal worked example first. Section 7 is the after-class professional reference.

## 1. Field vignette on a parallel case

The control-tower room of Rimal Care Network sits above a loading bay that never quite goes quiet. Rimal runs two general hospitals, one specialist site, a diabetes clinic, and a ring of outpatient rooms. Clinic sessions need rooms, staff, and a booked list. Cancelled sessions need a new place, a message to the person who was booked, and a record that the old place is gone.

On a Thursday morning the wall display shows a green tile: **median wait, 11 days**. The operations director likes the tile. It is the number the weekly pack has used since the tower opened. Beside the display, the warehouse terminal of **BayLedger** shows a different picture. BayLedger is the warehouse management system. It records when a tote was scanned, when a session was cancelled, and when a replacement slot was actually held. The last cancelled ophthalmology session on BayLedger is stamped 08:14. The tower dashboard still lists that session as live. The dashboard still counts the wait from a date the dashboard team chose because that column was easy to export.

A second disagreement sits on the integration desk. The referral platform, **ClinicPost**, used to be read by a worker that asked, every few minutes, whether any new referral had appeared. ClinicPost has now published a push: when a referral is submitted, ClinicPost will send the event to a registered consumer. The old poll is still listed on the OpenAPI page. A junior engineer has already written a loop that keeps asking, because the loop is familiar and because the poll still returns rows. The live contract is the notice ClinicPost published this morning. A leftover path that still answers is a leftover.

A third feed arrives as thin text from the two general hospitals. Those sites still emit **HL7 v2**, the older hospital message format. The messages include scheduling notices and patient-administration notices. They arrive as a feed. The receiving side is expected to acknowledge each message. The tower never sees that acknowledgement. An **integration engine** receives the feed, translates what it can, and forwards a usable form. A scheduling notice from a hospital calendar and a referral-submitted event from ClinicPost can describe related access work and still have different owners.

On the patient-notice desk, SMS is the channel the tower already uses. WhatsApp has been opened beside it. A product manager wants the same text on WhatsApp whenever the patient prefers it. The channel note says something narrower. A WhatsApp template message needs a registered template. A free-form reply is accepted only inside a session window. A reply after that window is rejected. That window is a messaging rule. Yesterday's signed-in visit on the tower console is a different object.

Then a cancellation event arrives twice. The first delivery holds a replacement slot and sends a text. The second delivery is the same event identifier, sent again because a partner retried. If the worker treats the second delivery as a new cancellation, the patient is booked twice and two texts leave. If the worker treats it as a replay, the stored row comes back and the booking count stays at one.

A fourth feed sits on a side shelf. A document store still emits a **change feed**: rows that say a document table was updated. A junior engineer wants to subscribe, because the feed is live. The topics page for this morning lists referral, cancellation, and the hospital feed. The change feed is a leftover. A row mutation is a storage fact. A business event is a notice that an owner published.

The director asks the visiting forward deployed engineer whether the tower can trust the eleven days. The engineer asks which system holds the wait, which clock that system used, which events the tower is allowed to consume, who owns each of those events, and which acknowledgement proves that a notice was accepted.

## 2. Why this day exists in an FDE engagement

Week 1 proved a thin slice against mocks and files already on disk. Week 2 wires that proof to the estate the cluster actually runs.

Day 1 of this week was identity. A patient and a coordinator can open the assistant. Booking from chat still waits. Day 1 also taught a consumer law on FHIR: ignore a field the current spec omits, and fail when a required field the current spec still names is missing. Today's event bodies obey that same law. The assistant can know who is asking. It still has to learn what happened in the referral platform, what happened on a hospital calendar, and which figure a leader is quoting from a mart.

This day exists because enterprise integration is where a proof of concept usually lies to itself. A file of events on disk is a rehearsal. A live feed has an owner, a delivery mode, a schema, a clock, an acknowledgement, and a zone. A dashboard has a tile. An FDE who wires the assistant to the number on the wall will ship a fluent system that disagrees with the warehouse, the hospital, and the patient who received two texts.

The competency under load is the fourth one in this book: integrate with the systems the client actually runs. Some facts arrive as events. Some arrive as a nightly file. Some still travel as HL7. A dashboard clock can disagree with the warehouse. The day's work is to subscribe to the feeds that are in force, to keep the mart in its proper place, and to write an integration note a later engineer can operate.

The day also protects later days. A suite that cannot see a replay will bless a worker that double-books. Week 2 Day 5 will later meet a scheduler that only drops a nightly file. Day 3 will pin a case clock and time an SMS receipt. Today accept and reject are enough. Week 1 Day 3 already taught an inbox, an invalid message, and a dead letter on intake. Today those objects return on a live path, and the new work is the live contract: signature on the raw body, acknowledgement before slower work, schema upgrade order, hospital family, and the clock on a copied figure.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Distinguish a **webhook** from a **poll**, and choose the delivery mode the producer has actually published.
2. Verify a webhook **signature on the raw body** before parse, keep the **event identifier** apart from the **attempt timestamp**, and **acknowledge before** slower business work.
3. Read a **schema registry** as the list of fields a consumer may trust, ignore a field the registry does not list, drop a listed value that policy forbids keeping, and name the **upgrade order** that follows BACKWARD, FORWARD, or FULL compatibility.
4. Treat **HL7 v2** as a feed through an integration engine, keep it separate from a referral event another system owns, and distinguish an **ADT** notice from an **SIU** notice.
5. Distinguish a platform webhook, a **FHIR Subscription** rest-hook, and an HL7 feed with acknowledgement as three push shapes. Read FHIR R5 as the current published release, and treat R6 as unpublished.
6. Place **SMS** and **WhatsApp** as channels with different contracts, and name the **delivery-receipt ladder** that today's lab compresses to accept or reject.
7. Make a cancellation worker **idempotent**, and separate a **poison** notice, an **invalid** notice, and a **dead letter**.
8. Separate a **system of record** from a **mart**, name **grain** and the clocks on one notice, and refuse file order as a silent substitute for sequence.
9. Distinguish a **business event** from an **outbox** dual-write repair and from a **change-data** row. Write a leftover change feed as a non-goal when today's check leaves it out.
10. Write a **zone-crossing** row, treat every stored copy as a residency fact, and write an **integration note** a later engineer can operate, using EIP names for pieces this estate actually has.

You should also be able to refuse three tempting moves: treating a still-listed poll as the live path after a push has been published; treating a dashboard tile as the warehouse; and treating a second delivery of a cancellation as a second cancellation.

## 4. Prerequisites, and a statement that the chapter does not cover the lab steps

This chapter assumes the Week 1 engagement and Week 2 Day 1.

From Week 1 you already hold these habits. A leader's sentence is a claim until a file or a baseline supports it. The system of record holds the fact. Week 1 Day 2 marked a published wait as a claim and asked which start column a wait chart used. An event is a notice that something happened. A second delivery of the same event identifier changes nothing. A hold is a reserved place; if the next step fails, the hold is released. The intake workflow stops for a coordinator. A clinician assigns urgency. Patient identifiers stay off the external model. A watermarked sample stays out of `work/`, out of prompts, and out of tickets. An invalid message and a dead letter are different records.

From Week 2 Day 1 you already hold these facts. A patient and a coordinator can sign in. Booking from chat still waits. The private cloud is the deployment target for the week. Today you leave deployment for a later morning. Day 1 placed one hospital on FHIR. Today two other hospitals still emit HL7.

This chapter does not cover the lab steps. Commands, replacement functions, dropped sample fields, and check sentences stay in `Student_Copy`. Al-Waha's owner identifier, extra field, wait figure, date column, facility placement, demo sentences, patient SMS, and stored states stay in the packet. Day 3 will time the SMS receipt against a pinned case clock. Today the partner's yes or no is enough. Read the chapter for the decision. Open `Student_Copy` for the work.

## 5. Mental model

Hold seven objects in mind, and keep them separate.

**The producer** is the system that is allowed to say a business fact happened. A referral platform may own the fact that a referral was submitted. A hospital calendar may own the fact that a clinic session was cancelled. A warehouse may own the fact that a tote was scanned. Ownership is a registry fact.

**The consumer** is the worker that reads the notice. The consumer stores the fields the registry lists. It ignores the rest. It invents no field the sample dropped. A listed value may still stay off the stored record when policy forbids keeping it.

**The clock** is the timestamp that makes a figure meaningful. Event time is when the business fact happened. Ingestion time is when a consumer or engine received the notice. Processing time is when a row was written or a figure was computed. Extract time is when a mart snapshot was taken. Name the clock before you trust the figure. Name the **grain** as well: the unit one row or one median describes.

**The zone** is the place a piece is allowed to run and the place a field is allowed to sit. Hospital data centers, the private cloud, and the public-cloud model are three places. Every stored copy of a payload, including a log line, an engine store, and a partner receipt, is a residency fact.

**The acknowledgement** is the receipt that a notice was accepted by the next hop. A webhook `2xx` tells the producer that the consumer stored the event. An HL7 `AA` tells the sender that the receiving application processed the message. An SMS accept tells the worker that the partner took the send. HTTP success on a FHIR rest-hook tells the server that the POST arrived. Processing of the resource is a later fact. None of those receipts is the business fact itself.

**The order** is the sequence in which notices are read. Sequence order is a producer-side claim about succession. File order is a processing-side accident of how rows were appended. When those reads disagree, the integration note names both reads and invents no field dictionary from either.

**The notice kind** is the kind of fact that arrived. A **business event** says an owner published that something happened. An **outbox** row is a producer-side repair that writes business state and the outgoing event in one transaction. A **change-data** row says a table mutated. Those three objects can mention the same patient and still answer different questions.

```
Producer (owner) --event--> Registry (fields, owner, topic, version)
                              |
                              v
                    Consumer / worker  --ack--> Producer
                              |
              +---------------+----------------+
              |                                |
        System of record                  Channel to a person
        (holds the fact)                  (SMS, WhatsApp, console)
              |
              v
        Mart / dashboard (a read, labeled with its clock and grain)
```

The mart sits downstream. Subscribe to the owner, then read the mart as a claim until its clock and grain are named.

Three uses of the word **session** need separate labels. A **clinic session** is a scheduled block of appointments. A **sign-in session** is yesterday's signed-in visit. A **WhatsApp session window** is the time during which a reply is still accepted.

Three push shapes also need separate labels. A **platform webhook** is an HTTP callback the referral platform starts. A **FHIR Subscription rest-hook** is a standards-based push a FHIR server may offer. An **HL7 feed** is unsolicited hospital messaging with acknowledgement, usually received by an integration engine. The producer's published shape decides.

## 6. Decision rules and heuristics

**Subscribe to the published push when the producer has published one.** Document a still-listed poll as leftover. Switch the live path.

**Poll when the producer cannot push, when the contract in force still names the poll as the live path, or when a bounded catch-up read is required after a missed push.** Write down why the poll remains.

**Verify the webhook signature on the raw body before parse.** Authenticate first. Then read fields.

**Keep the event identifier apart from the attempt timestamp.** The event identifier is the inbox key. The attempt timestamp is the replay-attack control.

**Acknowledge before you think.** Persist the listed fields, return success quickly, and do slow work behind the acknowledgement.

**Trust the registry, and treat the sample as an illustration.** Store listed fields. Ignore an unlisted key. Pin the version. Raise a gap if a needed field is missing. Drop a listed value that policy forbids keeping. When a schema version changes, follow the upgrade order that the compatibility mode requires.

**Name the owner of every event you consume.** An integration note that lists topics without owners is a catalogue of pipes.

**Treat HL7 v2 as a feed through the engine.** Invent no field name the demo omitted. Read the message family before you treat a line as a cancellation. Name file order and sequence order when those two reads disagree.

**Follow each producer's published shape.** A FHIR hospital and an HL7 hospital can share a cluster.

**Notify only after the business fact is held, and compensate if the notice fails.** A cancellation with no replacement place books nothing and sends no text that implies a new time.

**Replay is a delivery fact.** Key the inbox on the producer event identifier. The same identifier with a different body is an incident. An invalid notice, a poison notice, and a dead letter are three records.

**Label every mart read with its clock and its grain.** Keep the wait figure as a claim until that clock is named and the system of record agrees.

**Place each piece in a named zone, write every crossing, and put every stored copy on the residency map.** Patient data stays off the public-cloud model.

**Sequence subscriptions before mart use.** Keep identifiers out of the notice. Keep booking from chat waiting.

**Leave a leftover change feed as a written non-goal when today's check leaves it out.** A change-data row is a storage fact.

## 7. Technical foundations at working professional depth

Terms are defined here so a mixed cohort can use them in the lab. Commands stay in the lab. Each subsection ends in a decision, a refusal, and the evidence that would change the decision. Primary URLs are printed in section 15. The expert companion carries the remaining cards and 2024–2026 source notes.

### Webhook, poll, and the published path

A **poll** is a consumer-initiated read. The consumer asks the producer, on a timer or on demand, whether anything has changed. Polling spends calls when nothing has changed, adds delay equal to the poll interval, and hides ownership. Polling remains honest when the producer cannot push, when the contract in force still names the poll as the live path, or when a catch-up read is required after a missed push.

A **webhook** is a producer-initiated push. Standard Webhooks describes webhooks as HTTP callbacks: the producer notifies a registered URL when a business fact happens. The consumer authenticates the caller, verifies the payload, persists the listed fields, and returns quickly.

HTTP Semantics, RFC 9110, classifies POST as a method whose repeat can create a second effect. A webhook producer that retries is behaving as designed. The consumer keys on a stable event identifier. Delivery is at-least-once. Idempotent consumption is the engineering control.

OpenAPI can list both a subscription path and an older read path. The `deprecated` flag tells consumers to refrain from an operation. A path that is still listed and unmarked is still a published operation. FHIR already published history poll and Subscription as two hospital shapes. Treat each hospital API as the interaction style that hospital published.

**Decision.** Use the published push as live intake. Document the leftover poll. A notice that restores the poll, or a producer that cannot push, would change that choice.

### Raw-body signature, event identifier, and attempt timestamp

A webhook endpoint that anyone can POST to is an open write. Industrial practice, as Stripe documents it, verifies a signature over the **raw body**: the exact bytes that arrived. Frameworks that parse JSON and then serialize it again change those bytes. A stray space, a reordered key, or a different Unicode escape is enough to make a valid signature fail. The professional order is short. Read the unprocessed body. Verify the signature. Then parse.

Standard Webhooks names the two identifiers students often collapse. The **event identifier**, carried as `webhook-id` in that spec, stays the same across retries and is the idempotency key. The **attempt timestamp**, carried as `webhook-timestamp`, is the time of this delivery attempt. A retry updates the attempt timestamp. The original event time stays. The attempt timestamp is the replay-attack control: a consumer rejects an attempt whose timestamp sits outside a stated tolerance. Stripe signs a timestamp into the signature header for the same reason, and it generates a new signature and a new timestamp on each retry. Business replay and a replayed HTTP attempt are two meanings of "replay."

The signature covers the identifier, the timestamp, and the raw payload together. A consumer that verifies the body and ignores the timestamp has left the replay window open. A consumer that stores the attempt timestamp as the inbox key has made every retry look new. A consumer that keys on receive time or a broker-generated transport id has the same failure.

**Decision.** Verify on the raw body before parse. Key the inbox on the event identifier. Use the attempt timestamp as the freshness check. An unsigned webhook, a parse-first verifier, and an inbox keyed on attempt time are refused.

### Acknowledge before think

Stripe's webhook habit is the one to copy: return a successful `2xx` before any complex logic that could cause a timeout. The producer treats a slow answer as a failed delivery and retries. A handler that holds a slot, sends a text, and then answers will see the same event again.

**Acknowledge before think** is the field name for that order. Authenticate. Persist the listed fields and the inbox marker. Return success. Then book, notify, and compensate in a worker behind the endpoint. The acknowledgement tells the producer that this hop stored the notice. The patient having a new time is a later fact.

Catch-up remains a design question after the switch. A consumer that was down during a push needs a documented recovery: producer retry, a replay API, or a bounded poll used only as catch-up. Stripe documents that live webhook delivery may be retried for up to three days. An inbox that forgets after an hour will book again on a late retry. Today's note can name that question. Building catch-up waits.

**Decision.** Authenticate, persist, return quickly, process behind the acknowledgement. A handler that books before it answers is refused. A contract that requires a synchronous business acknowledgement would change the timing, and idempotency would still bind.

### Schema registry, owner, tolerant reading, and upgrade order

A **schema registry** is the published contract of topics, versions, owners, and fields. In a Kafka estate it is often Confluent Schema Registry. On a field engagement it may be a short topics page. The registry is the contract. A sample payload illustrates. Debug keys, producer experiments, and planted markers can appear in a sample. Store what the registry lists, then apply policy about what the stored record may keep.

CloudEvents requires `source` and `id` together to identify an event. The **owner** answers who may emit the topic and who is called when the topic goes silent. Martin Fowler's Tolerant Reader is the consumer habit: take the fields you need, ignore the rest. Day 1 already taught ignore-unknown on FHIR. JSON Schema's `additionalProperties` default is open.

Confluent compatibility is industrial vocabulary. **BACKWARD** means a consumer on the new schema can read data written with the previous schema. **FORWARD** means data written with the new schema can be read by a consumer on the previous schema. **FULL** means both directions. Transitive forms check every prior version. Confluent's default is BACKWARD, because a consumer may rewind a topic.

The compatibility mode decides the **upgrade order**. Under BACKWARD, upgrade every consumer before producers start writing the new shape. Under FORWARD, upgrade every producer first, make sure older data is no longer what consumers must read, then upgrade consumers. Under FULL, producers and consumers may move independently. A field engagement whose topics page has no compatibility engine still needs that sentence: pin the version, ignore additions, fail or raise a gap when a required field the pinned version named is missing, and write which side moves first when the version changes.

Two rules sit beside each other. **Ignore-unknown** drops a key the registry does not list. **Drop-by-policy** can keep a listed field off the stored record when policy forbids keeping the value. Inventing a missing field from the sample is a second contract.

**Decision.** Store registry-listed fields. Ignore unlisted keys. Pin the version. Name the upgrade order when a version changes. The sample is an illustration. A watermarked sample stays unsubmitted.

### HL7 v2 as a feed: wire habit, acknowledgement, sequence, and families

**HL7 version 2** is a long-lived hospital messaging standard: trigger events, messages, segments, and fields, typically pipe-delimited. Sites use it for admissions, orders, results, and scheduling notices. FHIR at one hospital leaves HL7 in place at sites that still send it. The interaction style is a **feed**. The sender emits. The receiver acknowledges. The engine forwards a usable form.

**MLLP**, the Minimal Lower Layer Protocol, is the framing habit hospitals still use on TCP. Hospital practice wraps each message so a TCP stream can be split into messages: a start block, the payload, an end block, and a carriage return. HL7 International's product brief for the Version 3 MLLP transport specification now carries a status sentence the field must be able to say: current state **Retired**, status date **2025-05-16**. HL7's own retired definition is that the product has no current or planned standards development activity, and that it may no longer be in use or should not be considered for use. The brief also said that if security is an issue, additional protocols have to be layered on top. Teach the wire habit. Teach the status sentence. A retired transport brief is a poor security specification. A raw feed on a hospital socket is still hospital data. The conversational assistant is a poor MLLP listener.

Application acknowledgement in original mode, HL7 v2 chapter 2, uses three codes. `AA` means the receiving application processed the message. `AE` means an application error. `AR` means reject. `MSA-2` echoes the inbound message control identifier in `MSH-10`. An `AA` is an application receipt. A TCP success is a different fact. Enhanced mode can split commit from later application acknowledgement. Ask which mode the engine uses. Invent no mode.

Sequence and order need two reads. A file of forwarded rows can be read in file order or in sequence order, and those two reads can keep different rows. Arrival order is processing-side order. Sequence is producer-side order. When they disagree, name both reads.

Message families at recognition depth: **ADT** for admit, discharge, transfer, and registration; **ORM / OMG** for orders; **ORU** for results; **SIU** for scheduling, including session changes.

**ADT versus SIU** is the distinction this morning needs. An ADT notice says something happened to a patient's administrative stay. An SIU notice says something happened to a scheduled appointment or clinic session. A cancellation of a clinic session is a scheduling fact. An admission, a transfer, or an order notice is a different notice. Local Z-segments and site mappings are site negotiations. Invent no field name the demo did not print.

Parsing is a translation. Patient identifiers remain patient data after they have been parsed. MLLP payloads, engine stores, and forwarded JSON remain hospital or private-cloud data according to the zone page.

**Decision.** Consume HL7 through the engine. Keep the feed separate from the referral event. Read ADT and SIU as different families. Invented field names stay unused. A published field dictionary would change what the worker may store.

### FHIR Subscription, 2024–2026

FHIR Subscriptions are the standards-based push beside FHIR REST search and history poll. Today's packet asks for the referral webhook and the engine feed. FHIR Subscription stays a comparison.

As of this writing, HL7's FHIR home page states that **R5** (`5.0.0`) is the **current published** version. **R6** remains **unpublished**. Ballot drafts of R6 exist. A ballot is a draft for comment. Hospitals in the field still commonly publish R4 or R4B. Read the hospital's CapabilityStatement or the day's notice. R5 being the current published FHIR release does not move a hospital onto R5.

FHIR R4 Subscription is query-criteria based. A **rest-hook** channel POSTs to a registered URL. An omitted payload is a doorbell. R4 criteria apply to the new value of a resource, so a deletion may produce no notification. FHIR R5 uses topic-based SubscriptionTopic, Subscription, and a notification Bundle. A rest-hook starts as `requested`, becomes `active` after a handshake, and may send heartbeats. Content can be `empty`, `id-only`, or `full-resource`. An R4/B backport exists for some earlier servers.

**Payload is a disclosure.** R5 asks systems to use the minimum level of detail consistent with the use case, and it names `id-only` as a common balance. An empty ping is a doorbell. A full-resource notification is a disclosure of the resource. Empty or id-only notifications require a follow-up read inside the allowed zone.

**HTTP success is not processed.** An R5 rest-hook example returns a success HTTP code when the endpoint accepts a handshake, a heartbeat, or an event notification. That code tells the FHIR server that the POST arrived. Fetching the resource, applying a business rule, and booking a slot are later facts. Treat the HTTP success as a hop receipt, in the same family as a webhook `2xx`.

**Decision.** Follow each producer's published shape. Treat payload choice as a residency choice. One adapter for every hospital, an unasked Subscription, an R6 ballot as contract, and HTTP success as processed are refused. A later HL7 publication that makes R6 current would change the published-release sentence.

### SMS constraints, the receipt ladder, and today's accept-or-reject compression

**SMS** is a carrier text with a hard payload budget. 3GPP TS 23.040 gives the working numbers. One short message carries 140 octets. The GSM 7-bit default alphabet yields 160 characters. UCS-2, used for Arabic and other non-GSM alphabets, yields 70 characters. Concatenation consumes header space: 153 GSM-7 characters or 67 UCS-2 characters per segment. Write a short booking sentence. Arabic length is an operational constraint.

Industrial SMS APIs distinguish a **delivery-receipt ladder**. A useful teaching ladder has these rungs: the worker queued the send; the partner accepted the send; the carrier accepted the message; the handset received it; a later read receipt, where the channel offers one; and the failure rungs, undelivered or failed. Each rung is a different fact. Today's lab compresses the worker's view to **accept versus reject**. Say that compression out loud. Day 3 will time a later receipt. Today the worker needs accept and reject, and it needs to compensate when the text is rejected. An accept on today's ladder is the partner's yes. Handset delivery is a later rung.

The SMS partner sits outside the private cloud. Content that leaves is a disclosure. A notice may name a booking reference and a next step. Civil identifiers, diagnoses, letter bodies, and planted markers stay out. The channel note in force is the rehearsal rule. Invent no sender identifier and no legal conclusion.

**Decision.** Send one short booking sentence on SMS. Handle accept and reject. Name today's compression of the receipt ladder. A civil identifier, a diagnosis, or a letter body stays out. Today's accept is the partner's yes.

### WhatsApp template, opt-in, and the public window

**WhatsApp** sits beside SMS as a different contract. Meta's WhatsApp Business documentation defines a **customer service window**: when a WhatsApp user messages or calls the business, a 24-hour timer starts. While the window is open, free-form service messages may be sent. When it closes, only pre-approved template messages may be sent. Templates must be approved before send. Users must have opted in.

A manager who asks for "the same text on WhatsApp" has skipped registration, category, opt-in, and window. An API accept is a different fact from delivery. WhatsApp returns a message identifier. Delivery status arrives later on a webhook.

The cluster's channel note is the in-force rule. Public 24-hour language is industry background. Invent no duration the packet did not print. Today's scored patient notice is SMS. WhatsApp stays a later channel task unless the packet puts it in scope. With no registered template, there is no honest promise.

**Decision.** Read the channel note. Keep today's scored notice on SMS. Promise WhatsApp only after a template is approved and the window rule is met.

### Idempotent replay, the inbox, poison, invalid, dead letter, and compensation

**Idempotency** means that doing the same logical operation twice has the same effect as doing it once. Delivery is at-least-once. Azure's Idempotent Consumer pattern keeps processed identifiers, skips duplicates, and returns the prior outcome.

The **inbox** is the store of processed identifiers. Extract a stable event identifier. If it is present, return the stored outcome. If it is absent, apply the business path and record identifier plus outcome in one atomic commit where the store allows it. Enforce uniqueness so concurrent duplicates cannot both apply. Use the producer's event identifier, or CloudEvents `source` plus `id`. Receive time, delivery attempt, and a changing transport id are weak keys.

Three fault records need separate names. An **invalid message** is a notice the receiver cannot make sense of: broken framing, a body that fails the pinned schema, a missing required field. Hohpe and Woolf's Invalid Message Channel moves the improper message aside so a later reader can diagnose it. A **poison message** is a notice that will not succeed on retry: the same body crashes the worker, or the same identifier arrives with a different payload. Retrying a poison notice spends the retry budget and can block later work. A **dead letter** is the store that holds a notice after the retry budget is exhausted, or after the consumer has decided the notice must not be applied. Week 1 Day 3 already taught invalid versus dead letter. Today adds poison as the third object, and keeps dead letter as the store.

Same identifier with a different payload is an incident. Dead-letter the mismatch. Side effects outside the transaction, such as SMS, need a two-phase record: in-progress, send, then completed outcome. On replay, a completed row skips the send. Inbox retention must outlast the producer's retry window. Stripe's three-day live retry is one public example of why a short memory is unsafe.

A **cancellation event** says a clinic session will not run. Four outcomes belong in the note: a replacement place with an accepted text yields one hold and one text; the same event identifier again returns the stored row; a rejected text releases the hold; no replacement place books nothing and sends no false text. The packet names the stored words Al-Waha will actually write.

**Compensation** undoes a partial business effect. A rejected text after a hold releases the hold. The cancelled session stays cancelled. A database rollback cannot unsend a text that already left. Patient-visible words and stored operational states can differ. Write both, and keep them labeled.

**Decision.** Key replay on the producer event identifier. Return the stored outcome. Compensate a failed notice. Keep invalid, poison, and dead letter as three records. A second hold, a second text, a false new-time message, and a poison retry as a blip are refused.

### Outbox dual-write, CDC, and a leftover change feed

A producer that writes business state to a database and then publishes an event to a bus has two writes. That **dual-write** can lose the event if the process dies after the database commit, or can publish an event for a write that later rolls back. The **transactional outbox** is the repair: write the business row and the outgoing event in one transaction, then let a relay publish from the outbox. The relay can still publish twice. Consumers still need an inbox.

**Change-data capture**, often shortened to CDC, reads the database log and emits row mutations: insert, update, delete. A CDC row is a storage fact. It can say that a cancellation column changed. It does not, by itself, say that the hospital calendar published `session.cancelled`. Mapping a row mutation onto a business event is a later design, with its own owner, schema, and clock.

A **business event** is the notice an owner published on a topic the registry lists. Today's live path consumes those notices. An outbox is how a careful producer emits them. CDC is how a platform copies table changes. When today's check leaves a change feed out of scope, write it as a **non-goal**. The integration-note bar already refuses treating a change-data row as a business event.

**Decision.** Consume the business events the registry lists. Treat outbox as a producer repair. Treat CDC as a storage feed. Write a leftover change feed as a non-goal when today's check leaves it out. A later packet that puts that feed in scope, with an owner, a schema, and a clock, would change the non-goal.

### Enterprise Integration Patterns for the pieces this estate has

Hohpe and Woolf's *Enterprise Integration Patterns* names the pieces a later engineer will recognise. Use the names for pieces this estate actually has.

| Piece this estate has | EIP name |
| --- | --- |
| Referral push | Event-Driven Consumer |
| Leftover referral poll | Polling Consumer |
| Topic on the registry | Message Channel |
| Integration engine | Message Translator |
| Ignore-unknown and drop-by-policy | Content Filter |
| Inbox | Idempotent Receiver |
| Unreadable notice | Invalid Message Channel |
| Exhausted or refused notice | Dead Letter Channel |
| Payload log | Wire Tap |
| SMS hop | Message Endpoint on an outside channel |

Tolerant Reader is Fowler's consumer rule. It sits beside Content Filter. EIP names help the note. They leave the registry, the zone page, and the acknowledgement in place as the local contract.

**Decision.** Name the EIP piece when the estate actually has that piece. A catalogue of unused patterns stays unwritten.

### System of record, mart, grain, and clocks

Kimball's split is the warehouse teaching source. Operational systems of record put data in. Analytic stores get data out. A **mart** is a subset of the warehouse presentation area for one business process. The system of record holds the fact.

**Grain** is Kimball's pivotal declaration: what one fact-table row represents. Declare the grain before quoting a figure. A wait is a duration from a start and an end. A convenient extract column is a different start from referral submission, booking, or first offered slot. A median of specialty-day rows is a different grain from a median of referral rows.

Warehouse scan time lives in the warehouse. Referral submission lives in the referral platform. Clinic-session cancellation lives in the hospital calendar. The wait tile lives in a mart read. For this morning, four timestamps are enough: event time, ingestion time, processing time, and extract time. Late-arriving facts create honest disagreement. Naming the clock is necessary. The system of record and the named clock must agree before the figure is treated as measured. Subscriptions come first.

Day 3 will pin a case clock for tests. Day 2 only needs the student to name which clock a figure used, and which grain the figure describes.

**Decision.** Label mart reads with clock and grain. Keep the wait figure a claim. Sequence subscriptions before mart use. A system of record and a named clock that agree would let the figure become a measurement.

### Zone crossing, stored copies, partner disclosure, and the public model

A **zone** is one of the three places the case already named. **Residency** is where a field may be stored and processed. A **zone crossing** is movement of data or control from one place to another.

**Every stored copy is residency.** The frameworks page already says logs, traces, embeddings, backups, and vendor telemetry belong on the residency map. Today's copies include the raw webhook body, the parsed event, the inbox row, the engine store, the forwarded JSON, the worker log, the SMS partner receipt, the mart extract, and any backup of those stores. Translation, hashing, or JSON conversion leaves PHI in the zone that received it.

Write a crossing as a row: piece, zone it sits in, zone it talks to, fields that move, purpose, and what is refused.

| Piece | Sits in | Talks to | Fields that move | Allowed? |
| --- | --- | --- | --- | --- |
| Integration engine | packet decides | hospital feed | hospital messages | packet decides |
| Cancellation worker | packet decides | calendar events, SMS partner | operational booking fields; notice text | packet decides |
| Public-cloud model | public | assistant | public content only | patient data refused |
| Stored copies | same zone as the piece that wrote them | operations, backups, partners | payload fields the copy retained | packet decides |

Al-Waha placements stay questions. The packet's zone page decides. Crossings that always deserve a row include hospital HL7 into the engine, the worker to the SMS or WhatsApp partner, any proposed hop to the public-cloud model, and logs, traces, webhook bodies, engine copies, and partner receipts that copy payload fields.

NIST SP 800-66 Rev. 2 and SDAIA's transfer regulation are background. Course laws stay fictional. The cluster's zone page is the rule in force.

**Decision.** Place engine and worker from the zone page. Write every crossing. Put every stored copy on the residency map. A zone page that changes placement or allowed fields would change the rows.

### Integration notes as the operable record

An **integration note** is the written piece this day produces. The note names each feed, the owner, the delivery mode, the registry version pin, trusted fields, the acknowledgement expected on that feed, the inbox key, replay, poison or invalid path, compensation, the patient notice, channel limits, zone crossings, stored copies, the mart clock and grain, non-goals, and open questions with an owner. A leftover change-data feed, WhatsApp if it is uncontracted, and booking from chat can all be written non-goals.

**Decision.** Write the note so an on-call engineer can tell which event to subscribe to, what a replay does, and which number on the wall is still a claim. File order as sequence, an HL7 `AA` as a referral event, an SMS accept as handset delivery, and a change-data row as a business event stay unclaimed.

## 8. Worked example on the parallel case

Return to Rimal Care Network. The visiting engineer has one morning in the tower. Subscriptions come before any use of the dashboard tile. The facts below are invented for Rimal.

### Read the contracts before touching the worker

The ClinicPost spec now lists a subscription path for `referral.submitted`. The old read path is still on the spec, marked as the previous intake. The leftover path still returns rows. The engineer documents it as leftover. The live path is the push.

The topics page names ClinicPost as the owner of `referral.submitted`, pins version 3, and lists the fields a consumer may store: event identifier, referral identifier, submitted-at, and specialty. A sample payload contains those fields and one extra key, `clinicpost_debug`, which the registry does not list. The engineer writes "ignore" beside the extra key. A second listed field, a planted sample marker used only in fixtures, is dropped by policy from the stored row. The topics page states BACKWARD compatibility. The engineer writes the upgrade order: consumers first, then producers, if version 4 ever lists a new field.

The cancellation stream is `session.cancelled` from the specialist hospital calendar. The topics page names that calendar as the owner. Each event carries an event identifier, a cancelled-at time, and a flag that says whether a replacement place exists.

The HL7 demo from the two general hospitals prints arrival evidence and no field dictionary. The engine acknowledges hospital messages, including scheduling notices and patient-administration notices. The engineer records that the feed arrives through the integration engine, that field names will not be invented, and that these messages are a different feed from ClinicPost referrals. An SIU line is a scheduling fact. An ADT line is a patient-administration fact. The forwarded sample can be read in file order and in sequence order. The engineer names both reads. The MLLP brief is recorded with its retired status date. The wire habit stays.

A leftover document change feed is live on a side shelf. The engineer writes it as a non-goal. Today's intake is the business events the topics page lists.

SMS returns accept or reject for one booking. The engineer writes that this is today's compression of a longer delivery-receipt ladder. WhatsApp requires a registered template, and a reply after the session window is rejected. Rimal's channel note is the rule in force. WhatsApp stays a later channel task. Today's patient notice is the SMS line operations will actually send. Booking from the patient chat stays a later path.

### Sequence the sprint

1. Register the ClinicPost subscription and switch intake from poll to push.
2. Consume `session.cancelled`, with replay, failed-text compensation, and the no-place path.
3. Place the integration engine and the cancellation worker on the zone map.
4. Write the patient SMS.
5. Read the wait mart, and label the clock and the grain.

The dashboard tile stays off the critical path. A tile cannot tell the worker which event to trust.

### Subscribe, then consume

Intake registers for the ClinicPost push. The webhook handler reads the raw body, verifies the signature, rejects a stale attempt timestamp, persists the listed fields, and returns `2xx` before any slower work. The extra key in the sample is dropped. The planted marker stays off the stored row. The poll loop is left as a documented leftover. The inbox key is the producer event identifier. The attempt timestamp is stored as delivery evidence.

The cancellation worker handles four deliveries. On the first `session.cancelled` with a replacement place, the worker holds the place, sends one SMS that names the booking, and stores that the patient was told. On a replay of the same event identifier, the worker returns the stored row. The hold count stays at one. The SMS count stays at one. A concurrent duplicate hits the uniqueness constraint and also returns the stored row. On a rejected SMS receipt, the worker releases the hold. Nothing is booked. The cancelled session is still cancelled. On a delivery whose replacement flag is false, the worker books nothing and sends no SMS. A person will call. A later delivery that reuses an event identifier with a different cancelled-at time is dead-lettered as poison. A body that fails the pinned schema is recorded as invalid.

### Place the pieces

| Piece | Sits in | Talks to | Fields that move | Allowed? |
| --- | --- | --- | --- | --- |
| Integration engine | hospital data-center zone | two general hospitals | HL7 scheduling and administration messages | yes, hospital to engine |
| Cancellation worker | private cloud | specialist calendar, SMS partner | event identifier, replacement flag, booking reference, notice text | yes, private cloud; SMS hop is a disclosure |
| Tower assistant | private cloud | public-cloud model | public content only | patient identifiers refused |
| Webhook logs and inbox | private cloud | operations | event identifier, listed fields | yes, inside the private zone |
| Engine store and forwarded JSON | hospital data-center zone | later consumers the zone page allows | hospital message fields | yes, as stored copies of hospital data |

The SMS hop leaves the cluster with a booking reference and a next step. Civil identifiers stay out. Escalation is a person calling the patient. If a patient message contains emergency wording, that wording is handed to a human.

### Write the notice and the mart label

The SMS names the booking reference and the next step. The engineer counts the Arabic draft against the UCS-2 budget and keeps one short sentence.

The mart extract is named as a read. The extract used `tile_export_date`, the column the dashboard team found easy to export. The grain of the tile is a specialty-day median. BayLedger still holds the 08:14 cancellation stamp. The mart note keeps the wait figure out of any sentence that sounds measured. It names the extract as a read. It names the clock the extract used. It names the grain. It states that the figure remains a claim until the system of record and the named clock agree.

### What the engineer refused

Intake stayed on the published push. The extra sample key stayed unstored. HL7 hospital messages stayed a hospital feed. WhatsApp waited on a template. Replay returned the stored row. The dashboard tile stayed a mart read. The leftover change feed stayed a non-goal. If ClinicPost put the poll back in force, intake mode would change. If the registry added `clinicpost_debug` in a new version, the consumer could store it after a version pin, and BACKWARD would still mean consumers upgrade first.

## 9. Judgment under client constraints

**Leaders quote tiles.** The director will keep saying eleven days until someone names the clock and the grain. Label the tile as a claim.

**Old paths stay listed.** A poll that still appears on a page is one fact. The live contract is a second fact.

**Partners retry.** An idempotent worker absorbs that retry. Two concurrent retries need a uniqueness constraint. A late retry after three days still needs the inbox.

**Channels are political.** Follow the channel note in force. Arabic SMS length is an operational constraint.

**Zones are operational.** Write the placement. Follow each hospital's published shape. A stored copy of the feed is still hospital data.

**Later mornings bring new files.** A leftover change feed can still be out of today's check. Booking from chat can still wait.

**Patient text is a disclosure.** Identifiers, letters, and source-file markers stay out. A watermarked webhook fixture stays out of `work/` and out of prompts.

**Clinical safety still binds.** Emergency wording is handed to a human. The assistant grades no urgency, makes no diagnosis, and gives no care advice.

**Two documents can disagree.** Follow the notice in force.

**A retired brief can still describe a live wire.** Hospitals still frame HL7 on TCP. Keep the framing habit. Layer security from the zone page and the current hospital contract.

## 10. How this appears in Al-Waha, as questions, using only already-released facts

This section uses only facts already released by this morning, and it asks questions. The owner identifier, the extra field, the wait figure, the date column, the facility placement, the demo sentences, the patient SMS, and the stored states stay in the packet.

Al-Waha runs three hospitals, a diabetes and eye center, and primary health care centers. Week 1 built an intake workflow that starts at `referral.submitted` and stops for a coordinator, and it found a wait-time clock problem on a leaders' extract. Week 2 Day 1 signed in a patient and a coordinator. `his-wadi` published FHIR. Booking from chat still waits. This morning `eref` pushes `referral.submitted`. A cancelled clinic session arrives as `session.cancelled`. HL7 from two hospitals arrives through the integration engine. WhatsApp is open beside SMS. The mart wait number stays a claim. The clock the team already distrusts is still the clock to label.

Ask these questions of the packet. Write the answers in the lab.

1. Which system is allowed to emit `referral.submitted`, and where is that ownership written?
2. What is the live intake path this morning: a push you subscribe to, or a poll you keep asking?
3. Which fields may the consumer store, and what do you do with a key the registry does not list?
4. Who owns `session.cancelled`, and how is that clinic-session event different from yesterday's sign-in session?
5. What should a second delivery of the same cancellation event identifier do to the booking count and to the stored row?
6. What happens when the SMS partner rejects the text after a hold was taken?
7. What happens when a cancellation arrives and no replacement place exists?
8. What do the two HL7 hospitals send, and what does the integration engine do with that feed?
9. Where do the integration engine and the cancellation worker sit on the zone map?
10. What does a WhatsApp template require, and what does a session window accept or reject?
11. Which clock does the wait-time mart use, and why does the wait number remain a claim after you have read the extract?
12. What may the patient SMS name, and which identifiers stay out of it?
13. If a hospital offers FHIR Subscription and another still emits HL7, which published shape does each feed follow?
14. Which acknowledgement tells you the engine accepted a hospital message, and which acknowledgement tells you the SMS partner accepted a text?
15. If file order and sequence order disagree on the engine sample, what do you refuse to invent?
16. Which listed field might policy still keep off the stored record?
17. Which leftover feed is out of today's check, and where is that written?
18. On the webhook path, which bytes does the signature cover, and which identifier is the inbox key?
19. If the topics page later changes a schema version, which side upgrades first under the compatibility mode that page names?
20. Which stored copies of today's payloads belong on the residency map beside the live pieces?

Keep the wait figure out of any note that would present it as a measurement. Treat a dashboard date as an open clock question until the packet names it. Treat hospital-feed ownership and referral-event ownership as two questions. Open the registry, the specs, the channel notes, and the zone page. Then write what those pages actually say.

## 11. Failure modes of weak FDE work, generic, not the day's hidden trap

**The leftover poll.** The familiar loop stays because it still returns rows.

**The unsigned webhook.** The endpoint accepts any POST that reaches the URL.

**The parse-then-verify handler.** The framework rewrites the body, then the signature check runs on the rewritten JSON.

**The inbox keyed on the attempt timestamp.** Each retry looks new.

**The handler that books before it answers.** The producer times out and retries.

**The sample as contract.** Every key in the first payload is stored.

**The producer upgraded first under BACKWARD.** Old consumers cannot read the new shape.

**The chatty feed.** HL7 is treated as a request-response API, or hospital messages are pasted into a prompt.

**The ACK-blind HL7 reader.** TCP success is treated as application accept.

**The ADT line treated as a cancellation.** A patient-administration notice is consumed as a cancelled clinic session.

**The FHIR-shaped adapter on an HL7 feed.** Yesterday's hospital spoke FHIR, so today's hospital is forced into the same client.

**The HTTP success treated as processed.** A rest-hook `200` is written as proof that the subscriber applied the resource.

**The double booking on retry.** A partner retry creates a second hold and a second text.

**The poison notice retried as a blip.** The same body fails every time. Later work waits behind it.

**The cheerful false notice.** No replacement place exists, and the worker still sends a message that sounds like a new appointment.

**The tile as warehouse.** A dashboard wait is copied into a design note as a measured fact. The clock and the grain stay unnamed.

**The change-data row treated as a business event.** A leftover table feed is subscribed because it is live.

**The unlabeled crossing.** Hospital messages, private-cloud workers, and an outside SMS partner are drawn as one cloud.

**The log that keeps the payload.** The stored record dropped a listed value. The log line kept it.

**The channel mash-up.** SMS text is pasted into WhatsApp without a template.

**The Arabic text written to a Latin length budget.** The English draft looks short. The Arabic notice splits or truncates.

**The identifier in the notice.** The text carries a civil identifier or a letter body because those fields were nearby.

**The author-only handover.** The integration note names no owners, clocks, acknowledgements, or zones.

## 12. Field checklist

- Each consumed event has a named producer and a pinned registry version. The live delivery mode is the published mode, and any leftover poll is marked leftover.
- The webhook signature is verified on the raw body before parse. The event identifier is the inbox key. The attempt timestamp is the freshness check. Success is returned before slow work.
- Listed fields are stored. Unlisted keys are ignored. Policy-dropped listed values stay off the record. A version change names BACKWARD, FORWARD, or FULL and the upgrade order.
- HL7 v2 is a feed through the engine. ADT and SIU stay different families. The MLLP wire habit and the retired status sentence are both recorded. File order is named beside sequence order when they can disagree.
- FHIR Subscription, platform webhook, and HL7 feed stay three shapes. R5 is the current published FHIR release. R6 is unpublished. Payload is disclosure. HTTP success is a hop receipt.
- Replay is idempotent on the event identifier. Invalid, poison, and dead letter stay three records. A failed notice releases the hold. No replacement place books nothing.
- SMS accept and reject are handled, and today's receipt compression is named. WhatsApp waits on a template and the window rule.
- The mart read is labeled with clock and grain. A leftover change feed is a non-goal when today's check leaves it out. Every piece, crossing, and stored copy is on the zone map. Subscriptions come before the mart.

## 13. Artifact standard for the written piece that day produces

Today's written piece is an **integration note**. The packet may split the same bar across a sprint page, a states page, a zones page, an SMS page, and a mart page.

**Purpose.** An operable record of the feeds the assistant now depends on.

**Must contain.** Each event or feed in scope, with the owner named from the registry or contract. The registry version pin, and the upgrade order if a version change is in view. The delivery mode. The acknowledgement expected on each feed: webhook `2xx` after raw-body verification, HL7 application acknowledgement, SMS accept or reject. The fields the consumer trusts, the rule for an unlisted key, and any listed value dropped by policy. The inbox key, replay behavior, and the rule for the same identifier with a different body. The poison or invalid path, and the dead-letter store. Compensation when a notice fails, and the path when no replacement place exists. The patient-facing notice. Channel limits for SMS, including today's receipt compression, and, if in scope, WhatsApp template and session window. Zone placement, crossings, and stored copies. The mart read, labeled with its clock and grain, with the wait figure kept as a claim. Non-goals, including a leftover change feed outside today's check. Open questions with an owner.

**Must not claim.** That a dashboard tile is the system of record. That a wait figure is a measurement because it appeared on a mart. That an unlisted sample key is part of the contract. That an HL7 line is a referral event another system owns. That file order is sequence. That an SMS accept is handset delivery. That HTTP success on a rest-hook means the resource was processed. That a change-data row is a business event. That a replay may book again. That WhatsApp accepts any text at any time. That a live slot exists where the interface cannot confirm one.

**Traceability.** Every owner, field list, clock, acknowledgement, and zone points at the page that stated it.

**Handover.** An on-call engineer who did not build the worker can tell which event to subscribe to, what a replay does, which acknowledgement was trusted, and which number on the wall is still a claim.

## 14. Bridge into that day's Student_Copy

Open `Version 02/Week 02/Day 02/Student_Copy`. Read `00-background.md`, then follow the numbered chapters in order. Today's drop is the feeds: a referral push, a cancelled clinic session, HL7 through the integration engine, WhatsApp beside SMS, and a mart read whose clock the team already distrusts.

You will sequence the sprint so subscriptions come before any use of the mart. You will subscribe to the webhook and to the cancellation event. You will write what the patient sees, where two pieces sit, the SMS line, and the mart clock. You will answer who owns the referral event, and what a replay of the cancellation does. Booking from chat still waits.

This lecture chapter teaches the decision. The packet holds the owner identifier, the extra field, the wait figure, the date column, the facility placement, the demo sentences, the patient SMS, and the stored states. Leave `Solution_Copy` closed until the finish chapter says the day is done. Leave `problem_simulation/build` closed.

After the checks pass, return to the review questions below. The expert companion for this day holds the verification card, the upgrade-order table, the EIP name card, and the remaining 2024–2026 source notes.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What does a producer-initiated push change in the consumer's job, compared with a consumer-initiated poll?
2. Why must a webhook signature be verified on the raw body before parse?
3. How do the event identifier and the attempt timestamp do different jobs?
4. Why does the handler acknowledge before slower business work?
5. Under BACKWARD compatibility, which side upgrades first, and why?
6. How does an ADT notice differ from an SIU notice?
7. What status sentence belongs beside the MLLP wire habit after 2025-05-16?
8. Why is HTTP success on a FHIR rest-hook a weaker fact than processed?
9. How do a poison notice, an invalid notice, and a dead letter differ?
10. Why is a change-data row a different object from a business event?
11. Why must grain be named beside the clock on a mart wait?
12. Why is a stored copy of a payload on the residency map?
13. What must stay true when the same cancellation event identifier is delivered twice?
14. Why are subscriptions sequenced before any use of the mart?

### Transfer prompt

Think of a dashboard, a warehouse, or a scheduling extract in your own organization. Write six sentences a colleague could check. Name the system of record. Name the clock the dashboard uses. Name the grain of one figure. Name one event a downstream worker consumes, and name the owner of that event. Name the acknowledgement that tells you the next hop accepted the notice. Name one stored copy of that event that currently has no residency row. Keep patient data, secrets, and internal hostnames out of any shared prompt.

### Further reading

Public sources are summarized here. Open the primary pages when you need the standard itself. Course laws stay fictional. Saudi public pages are background. Nothing here is legal advice. The expert companion prints the remaining cards and the longer source notes.

- HTTP Semantics, RFC 9110. https://www.rfc-editor.org/rfc/rfc9110.html
- OpenAPI Specification. https://spec.openapis.org/oas/latest.html
- Stripe webhooks. https://docs.stripe.com/webhooks
- Standard Webhooks. https://www.standardwebhooks.com/ and https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md
- CloudEvents. https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md
- Confluent Schema Registry compatibility and upgrade order. https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html
- Martin Fowler, Tolerant Reader. https://martinfowler.com/bliki/TolerantReader.html
- JSON Schema `additionalProperties`. https://json-schema.org/understanding-json-schema/reference/object
- HL7 Version 2 product brief. https://www.hl7.org/implement/standards/product_brief.cfm?product_id=185
- HL7 v2 chapter 2 acknowledgement. https://www.hl7.eu/HL7v2x/v26/std26/ch02.html
- HL7 MLLP transport brief, retired, status date 2025-05-16. https://www.hl7.org/implement/standards/product_brief.cfm?product_id=55
- FHIR current published home, R5. https://hl7.org/fhir/
- FHIR R4 Subscription. https://hl7.org/fhir/R4/subscription.html
- FHIR R5 Subscription and the subscriptions framework. https://hl7.org/fhir/R5/subscription.html and https://hl7.org/fhir/R5/subscriptions.html
- FHIR versions directory. https://hl7.org/fhir/directory.html
- WhatsApp templates. https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview
- 3GPP TS 23.040. https://www.3gpp.org/ftp/Specs/archive/23_series/23.040/
- Azure Idempotent Consumer. https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
- Azure transactional outbox. https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos
- AWS SQS at-least-once delivery. https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
- EIP Dead Letter Channel and Invalid Message Channel. https://www.enterpriseintegrationpatterns.com/patterns/messaging/DeadLetterChannel.html and https://www.enterpriseintegrationpatterns.com/patterns/messaging/InvalidMessageChannel.html
- Kimball grain. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/
- Apache Beam programming guide. https://beam.apache.org/documentation/programming-guide/
- NIST SP 800-66 Rev. 2. https://csrc.nist.gov/pubs/sp/800/66/r2/final
- SDAIA transfer regulation. https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf
- Google SRE, handling overload. https://sre.google/sre-book/handling-overload/

The next morning the receipt follows a case clock, and two usability tasks have to be finishable. Integration that cannot be tested against a pinned clock will sleep through the next policy change.
