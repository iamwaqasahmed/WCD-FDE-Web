# Week 2 Day 2 — Feeds, clocks, and the systems that own the fact

This chapter is the lecture for Week 2 Day 2. Read it before the lab. It teaches feeds, clocks, acknowledgements, and zone crossing at working professional depth. It leaves the day's work in the packet.

The rehearsal client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant leaves triage, diagnosis, and care advice to clinicians.

The parallel case is **Rimal Care Network**, an invented private hospital group. The skill is the same skill you will need at Al-Waha: subscribe to the feeds the estate actually publishes, keep each fact with the system that owns it, name the clock before a wait figure is trusted, and write an integration note a later engineer can operate.

## 1. Field vignette on a parallel case

The control-tower room of Rimal Care Network sits above a loading bay that never quite goes quiet. Rimal runs two general hospitals, one specialist site, a diabetes clinic, and a ring of outpatient rooms. Clinic sessions need rooms, staff, and a booked list. Cancelled sessions need a new place, a message to the person who was booked, and a record that the old place is gone.

On a Thursday morning the wall display shows a green tile: **median wait, 11 days**. The operations director likes the tile. It is the number the weekly pack has used since the tower opened. Beside the display, the warehouse terminal of **BayLedger** shows a different picture. BayLedger is the warehouse management system. It records when a tote was scanned, when a session was cancelled, and when a replacement slot was actually held. The last cancelled ophthalmology session on BayLedger is stamped 08:14. The tower dashboard still lists that session as live. The dashboard still counts the wait from a date the dashboard team chose because that column was easy to export.

A second disagreement sits on the integration desk. The referral platform, **ClinicPost**, used to be read by a worker that asked, every few minutes, whether any new referral had appeared. ClinicPost has now published a push: when a referral is submitted, ClinicPost will send the event to a registered consumer. The old poll is still listed on the OpenAPI page. A junior engineer has already written a loop that keeps asking, because the loop is familiar and because the poll still returns rows. The live contract is the notice ClinicPost published this morning. A leftover path that still answers is a leftover.

A third feed arrives as thin text from the two general hospitals. Those sites still emit **HL7 v2**, the older hospital message format. The messages include scheduling notices and order notices. They arrive as a feed. The receiving side is expected to acknowledge each message. The tower never sees that acknowledgement. An **integration engine** receives the feed, translates what it can, and forwards a usable form. The rest of the estate has to decide which facts it is allowed to trust. A scheduling notice from a hospital calendar and a referral-submitted event from ClinicPost can describe related access work and still have different owners.

On the patient-notice desk, SMS is the channel the tower already uses. WhatsApp has been opened beside it. A product manager wants the same text on WhatsApp whenever the patient prefers it. The channel note says something narrower. A WhatsApp template message needs a registered template. A free-form reply is accepted only inside a session window. A reply after that window is rejected. That window is a messaging rule. Yesterday's signed-in visit on the tower console is a different object.

Then a cancellation event arrives twice. The first delivery holds a replacement slot and sends a text. The second delivery is the same event identifier, sent again because a partner retried. If the worker treats the second delivery as a new cancellation, the patient is booked twice and two texts leave. If the worker treats it as a replay, the stored row comes back and the booking count stays at one.

The director asks the visiting forward deployed engineer whether the tower can trust the eleven days. The engineer asks which system holds the wait, which clock that system used, which events the tower is allowed to consume, who owns each of those events, and which acknowledgement proves that a notice was accepted.

## 2. Why this day exists in an FDE engagement

Week 1 proved a thin slice against mocks and files already on disk. Week 2 wires that proof to the estate the cluster actually runs.

Day 1 of this week was identity. A patient and a coordinator can open the assistant. Booking from chat still waits. Day 1 also taught a consumer law on FHIR: ignore a field the current spec omits, and fail when a required field the current spec still names is missing. Today's event bodies obey that same law. The assistant can know who is asking. It still has to learn what happened in the referral platform, what happened on a hospital calendar, and which figure a leader is quoting from a mart.

This day exists because enterprise integration is where a proof of concept usually lies to itself. A file of events on disk is a rehearsal. A live feed has an owner, a delivery mode, a schema, a clock, an acknowledgement, and a zone. A dashboard has a tile. An FDE who wires the assistant to the number on the wall will ship a fluent system that disagrees with the warehouse, the hospital, and the patient who received two texts.

The competency under load is the fourth one in this book: integrate with the systems the client actually runs. Some facts arrive as events. Some arrive as a nightly file. Some still travel as HL7. A dashboard clock can disagree with the warehouse. The day's work is to subscribe to the feeds that are in force, to keep the mart in its proper place, and to write an integration note a later engineer can operate.

The day also protects later days. A suite that cannot see a replay will bless a worker that double-books. A deployment that places a hospital feed in the wrong zone will move patient data across a named boundary. A steering conversation that treats a mart wait as a measured fact will reopen a Week 1 argument already marked unfinished. Week 2 Day 5 will later meet a scheduler that only drops a nightly file. Today's habit of asking whether the live path is a push, a poll, or a file is what makes that later leftover readable. Day 3 will pin a case clock and time an SMS receipt. Today accept and reject are enough.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Distinguish a **webhook** from a **poll**, and choose the delivery mode the producer has actually published.
2. Read a **schema registry** as the list of fields a consumer may trust, ignore a field the registry does not list, and drop a listed value that policy forbids keeping.
3. Treat **HL7 v2** as a feed of hospital messages, translated by an integration engine, acknowledged by the receiver, and kept separate from a referral event another system owns.
4. Distinguish a platform webhook, a **FHIR Subscription** rest-hook, and an HL7 feed with acknowledgement as three push shapes.
5. Place **SMS** and **WhatsApp** as channels with different contracts, including payload length, a registered template, and a session window.
6. Make a cancellation worker **idempotent**: a replay of the same event identifier does not book a second time, even when two deliveries arrive together.
7. Separate a **system of record** from a **mart**, name event time, ingestion time, and processing time on one notice, and refuse file order as a silent substitute for sequence.
8. Write a **zone-crossing** row that names the piece, the places, and the fields that move.
9. Write an **integration note** that names the owner of each event, the consumer, the acknowledgement, the clock, and the refused shortcuts.

You should also be able to refuse three tempting moves: treating a still-listed poll as the live path after a push has been published; treating a dashboard tile as the warehouse; and treating a second delivery of a cancellation as a second cancellation.

## 4. Prerequisites, and a statement that the chapter does not cover the lab steps

This chapter assumes the Week 1 engagement and Week 2 Day 1.

From Week 1 you already hold these habits. A leader's sentence is a claim until a file or a baseline supports it. The system of record holds the fact. Week 1 Day 2 marked a published wait as a claim and asked which start column a wait chart used. An event is a notice that something happened. A second delivery of the same event identifier changes nothing. A hold is a reserved place; if the next step fails, the hold is released. The intake workflow stops for a coordinator. A clinician assigns urgency. Patient identifiers stay off the external model. A watermarked sample stays out of `work/`, out of prompts, and out of tickets.

From Week 2 Day 1 you already hold these facts. A patient and a coordinator can sign in. Booking from chat still waits. The private cloud is the deployment target for the week. Today you leave deployment for a later morning. Day 1 placed one hospital on FHIR. Today two other hospitals still emit HL7.

This chapter does not cover the lab steps. Commands, replacement functions, dropped sample fields, and check sentences stay in `Student_Copy`. Al-Waha's owner identifier, extra field, wait figure, and date column stay in the packet. Day 3 will time the SMS receipt against a pinned case clock. Today the partner's yes or no is enough. Read the chapter for the decision. Open `Student_Copy` for the work.

## 5. Mental model

Hold six objects in mind, and keep them separate.

**The producer** is the system that is allowed to say a business fact happened. A referral platform may own the fact that a referral was submitted. A hospital calendar may own the fact that a clinic session was cancelled. A warehouse may own the fact that a tote was scanned. Ownership is a registry fact. Volume of complaint is a different kind of evidence.

**The consumer** is the worker that reads the notice. The consumer stores the fields the registry lists. It ignores the rest. It invents no field the sample dropped. An extra key is an illustration. A listed value may still stay off the stored record when policy forbids keeping it.

**The clock** is the timestamp that makes a figure meaningful. Event time is when the business fact happened. Ingestion time is when a consumer or engine received the notice. Processing time is when a row was written or a figure was computed. Extract time is when a mart snapshot was taken. A mart can copy a figure and still copy the wrong clock. Name the clock before you trust the figure.

**The zone** is the place a piece is allowed to run and the place a field is allowed to sit. Hospital data centers, the private cloud, and the public-cloud model are three places. A feed that is born in a hospital data center stays hospital data after a dashboard asks for a tile. A worker that books a slot is handling operational patient work. Place it where the cluster allows that work to run.

**The acknowledgement** is the receipt that a notice was accepted by the next hop. A webhook `2xx` tells the producer that the consumer stored the event. An HL7 `AA` tells the sender that the receiving application processed the message. An SMS accept tells the worker that the partner took the send. None of those receipts is the business fact itself. A TCP success, a webhook `2xx`, an HL7 `AA`, and a later handset delivery are four different facts.

**The order** is the sequence in which notices are read. Sequence order is a producer-side claim about succession. File order is a processing-side accident of how rows were appended. Processing-time order is a third order. When those reads disagree, the integration note names both reads and invents no field dictionary from either.

A useful picture is a set of named pipes.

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
        Mart / dashboard (a read, labeled with its clock)
```

The mart sits downstream. It can be useful, late, copied, or clocked on a convenient column. Subscribe to the owner, then read the mart as a claim until its clock is named.

Three uses of the word **session** need separate labels. A **clinic session** is a scheduled block of appointments. A **sign-in session** is yesterday's signed-in visit. A **WhatsApp session window** is the time during which a reply is still accepted.

Three push shapes also need separate labels. A **platform webhook** is an HTTP callback the referral platform starts. A **FHIR Subscription rest-hook** is a standards-based push a FHIR server may offer. An **HL7 feed** is unsolicited hospital messaging with acknowledgement, usually received by an integration engine. The producer's published shape decides.

## 6. Decision rules and heuristics

Use these rules in the field. They are habits of judgment.

**Subscribe to the published push when the producer has published one.** Document a still-listed poll as leftover. Switch the live path. A notice that puts the poll back in force would change the decision.

**Poll when the producer cannot push, when the contract in force still names the poll as the live path, or when a bounded catch-up read is required after a missed push.** Write down why the poll remains. A familiar loop, or a loop that still returns rows, is a weak reason.

**Authenticate the webhook, persist the listed fields, and return success quickly.** Slow work belongs behind the acknowledgement. A handler that books before it answers will time out, and the producer will retry.

**Trust the registry, and treat the sample as an illustration.** Store listed fields. Ignore an unlisted key. Pin the version. Raise a gap if a needed field is missing. Drop a listed value that policy forbids keeping. Keep a watermarked sample out of `work/` and out of prompts.

**Name the owner of every event you consume.** Ownership is a registry column. An integration note that lists topics without owners is a catalogue of pipes.

**Treat HL7 v2 as a feed through the engine.** Invent no field name the demo omitted. Keep referral ownership separate from hospital-message ownership. Name file order and sequence order when those two reads disagree.

**Follow each producer's published shape.** A FHIR hospital and an HL7 hospital can share a cluster. Read the CapabilityStatement, the notice, or the engine contract.

**Notify only after the business fact is held, and compensate if the notice fails.** A failed text releases the hold. A cancellation with no replacement place books nothing and sends no text that implies a new time.

**Replay is a delivery fact.** Key the inbox on the producer event identifier. The same identifier returns the stored outcome. The same identifier with a different body is an incident.

**Label every mart read with its clock and its grain.** Keep the wait figure as a claim until that clock is named and the system of record agrees.

**Place each piece in a named zone, and write every crossing.** Patient data stays off the public-cloud model. A hop to an SMS partner is a crossing that leaves the cluster.

**Sequence subscriptions before mart use.** A mart tile cannot tell the worker which event to trust.

**Keep identifiers out of the notice.** Write one short booking sentence. An Arabic notice can exceed one SMS segment while an English draft still looks short.

**Keep booking from chat waiting.** A live slot the interface cannot confirm stays unpromised.

## 7. Technical foundations at working professional depth

Terms are defined here so a mixed cohort can use them in the lab. Commands stay in the lab. Each subsection ends in a decision, a refusal, and the evidence that would change the decision. Primary URLs are printed in section 15.

### Webhook and poll

A **poll** is a consumer-initiated read. The consumer asks the producer, on a timer or on demand, whether anything has changed. Polling spends calls when nothing has changed, adds delay equal to the poll interval, and hides ownership. Polling remains honest when the producer cannot push, when the contract in force still names the poll as the live path, or when a catch-up read is required after a missed push.

A **webhook** is a producer-initiated push. Standard Webhooks describes webhooks as HTTP callbacks: the producer notifies a registered URL when a business fact happens. The consumer authenticates the caller, verifies the payload, persists the listed fields, and returns quickly. Slow work belongs in a worker behind the endpoint.

HTTP Semantics, RFC 9110, classifies POST as a method whose repeat can create a second effect. A client should retry such a request only when the resource's semantics make the retry safe. A webhook producer that retries is behaving as designed. The consumer must make the POST safe by keying on a stable event identifier. Delivery is at-least-once in most enterprise buses. Idempotent consumption is the engineering control.

OpenAPI can list both a subscription path and an older read path. The `deprecated` flag tells consumers to refrain from an operation. A path that is still listed and unmarked is still a published operation. The live contract is the notice plus the registry plus the path the producer says is in force. A leftover path that still returns rows is a leftover.

FHIR R4 already published a polling alternative: history bundles. FHIR also published a push: Subscription. A hospital that can push and a hospital that can only be polled can sit in one cluster. A FHIR server's history poll is a different leftover from a referral webhook. Treat each hospital API as the interaction style that hospital published.

**Decision.** Use the published push as live intake. Document the leftover poll. Use poll for catch-up only when the contract says so.

**Refusal.** Refuse a sprint that keeps the familiar loop because the loop still works.

**Evidence that would change the decision.** A notice that restores the poll as the live path, or a producer that cannot push and whose contract still names the poll.

### Subscription, authentication, and a fast acknowledgement

A **subscription** is the registration that asks for the push. The spec names the path. Until that registration exists, a shell that still polls is still on the old path, even if a webhook handler has been sketched on a whiteboard.

Industrial webhook practice, as Stripe documents it, is the habit to copy. Register an HTTPS endpoint. Verify a signature over the raw body. Reject a stale attempt. Return `2xx` before complex work. Expect retries with backoff. Log event identifiers and skip duplicates. Stripe also documents that live webhook delivery may be retried for up to three days. An inbox that forgets after an hour will book again on a late retry.

Standard Webhooks separates two identifiers that students often collapse. The **event identifier** stays the same across retries and is the idempotency key. The **attempt timestamp** changes on each retry and is the replay-attack control. Business replay and a replayed HTTP attempt are two meanings of "replay." A consumer that keys on receive time, attempt number, or a broker-generated transport id will treat a retry as a new event.

Catch-up remains a design question after the switch. A consumer that was down during a push needs a documented recovery: producer retry, a replay API, or a bounded poll used only as catch-up. Today's note can name that question. Building catch-up waits.

**Decision.** Authenticate, persist, return quickly, process behind the acknowledgement.

**Refusal.** Refuse a handler that books before it answers, and refuse an unsigned webhook.

**Evidence that would change the decision.** A producer contract that requires a synchronous business acknowledgement. Even then, keep idempotency.

### Schema registry, owner, and tolerant reading

A **schema registry** is the published contract of topics, versions, owners, and fields. In a Kafka estate it is often Confluent Schema Registry, with compatibility checks at register time. On a field engagement it may be a short topics page. The habit does not change with the product. The registry is the contract. A sample payload illustrates. Debug keys, producer experiments, and planted markers can appear in a sample. Store what the registry lists, then apply policy about what the stored record may keep.

CloudEvents requires `source` and `id` together to identify an event, and it allows a re-sent duplicate to keep the same `id`. A topics page is a short form of that envelope: topic, version, owner, fields. The **owner** answers who may emit the topic and who is called when the topic goes silent.

Martin Fowler's Tolerant Reader is the consumer habit: take the fields you need, ignore the rest, keep one reader. Day 1 already taught ignore-unknown on FHIR. Day 2 is the same law on an event body. JSON Schema's `additionalProperties` default is open. A closed schema turns every future additive field into a break. A consumer schema should describe the subset the worker depends on.

Confluent compatibility is industrial vocabulary. **BACKWARD** means a consumer on the new schema can read data written with the previous schema. **FORWARD** means data written with the new schema can be read by a consumer on the previous schema. **FULL** means both directions. Transitive forms check every prior version. Confluent's default is BACKWARD, because a consumer may rewind a topic. The field engagement's topics page may have no compatibility engine. The professional habit is the same: pin the version, ignore additions, fail or raise a gap when a required field the pinned version named is missing.

Two rules sit beside each other. **Ignore-unknown** drops a key the registry does not list. **Drop-by-policy** can keep a listed field off the stored record when policy forbids keeping the value. A needed field missing from the registry is a gap to raise. Inventing that field from the sample is a second contract.

**Decision.** Store registry-listed fields. Ignore unlisted keys. Pin the version. Raise a gap when a needed listed field is missing.

**Refusal.** Refuse the sample as contract. Refuse to submit a watermarked sample.

**Evidence that would change the decision.** A new registry version that lists the extra key, or a policy change that allows a previously dropped listed value to be stored.

### HL7 v2 as a feed: MLLP, acknowledgement, sequence, and families

**HL7 version 2** is a long-lived hospital messaging standard. HL7 International describes it as trigger events, messages, segments, and fields, typically pipe-delimited. Sites use it for admissions, orders, results, and scheduling notices. Many hospitals still emit it because the operational systems that run the ward were built around it. FHIR, introduced on Day 1 at one hospital, leaves HL7 in place at sites that still send it. A cluster can run both.

The interaction style is a **feed**. Messages arrive because something happened on the ward, in scheduling, or in orders. The sender emits. The receiver acknowledges. The rest of the estate consumes what the engine forwards. That style is unsolicited update with acknowledgement. FHIR search and a referral webhook are different shapes.

**MLLP**, the Minimal Lower Layer Protocol, frames HL7 on TCP. HL7 International's transport brief calls it a minimal session-layer framing and states that security must be layered on top. Hospital practice wraps each message so a TCP stream can be split into messages: a start block, the payload, an end block, and a carriage return. A raw feed on a hospital socket is still hospital data. The integration engine is the usual receiver on the estate side. The conversational assistant is a poor MLLP listener.

Application acknowledgement in original mode, HL7 v2 chapter 2, uses three codes. `AA` means the receiving application processed the message. `AE` means an application error. `AR` means reject, including a failure unrelated to content such as a system that is down. `MSA-2` echoes the inbound message control identifier in `MSH-10`, so the sender can match acknowledgement to message. An `AA` is an application receipt. A TCP success is a different fact. Enhanced mode can split commit (`CA` / `CE` / `CR`) from later application acknowledgement. Many live interfaces still run original mode. Ask which mode the engine uses. Invent no mode.

Sequence and order need two reads. HL7 defines a sequence-number protocol. Independently of that protocol, a file of forwarded rows can be read in file order or in sequence order, and those two reads can keep different rows. Arrival order is processing-side order. Sequence is producer-side order. When they disagree, name both reads.

Message families at recognition depth:

- **ADT**: admit, discharge, transfer, registration.
- **ORM / OMG**: orders.
- **ORU**: results.
- **SIU**: scheduling, including session changes.

A cancellation of a clinic session is a scheduling fact. An order notice is a different clinical notice. Pasting either into a prompt has already left the feed model. Local Z-segments and site mappings are site negotiations. HL7 itself provides a framework for negotiating what is not in the standard. A mapping row is evidence that translation happened. It is a poor field dictionary for the worker. Invent no field name the demo did not print.

Zone: MLLP payloads, engine stores, and forwarded JSON remain hospital or private-cloud data according to the zone page. Parsing is a translation. Patient identifiers remain patient data after they have been parsed.

**Decision.** Consume HL7 through the engine. Keep the feed separate from the referral event. Name acknowledgement as engine evidence.

**Refusal.** Refuse invented field names. Refuse treating an HL7 notice as the referral-submitted event. Refuse asking the assistant to listen on the hospital socket.

**Evidence that would change the decision.** A published field dictionary and a new owner map from the estate.

### FHIR Subscription as a comparison shape

FHIR Subscriptions are the standards-based push beside FHIR REST search and history poll. They belong here because Day 1 put FHIR in the cluster, and because "push" has several industrial shapes. Today's packet asks for the referral webhook and the engine feed. FHIR Subscription stays a comparison.

FHIR R4 Subscription is query-criteria based. A Subscription names criteria as a search string, a channel, and an endpoint. A **rest-hook** channel POSTs to a registered URL. The payload may be the resource, or it may be omitted. An omitted payload is a doorbell: the notification tells the subscriber to re-query. R4 also documents history polling as the alternative that keeps updates and deletes. R4 criteria apply to the new value of a resource, so a deletion, or an update that no longer matches, may produce no notification. That limit is one reason a catch-up read still matters.

FHIR R5 replaces query criteria with topic-based SubscriptionTopic, Subscription, and a notification Bundle. Channels include rest-hook, websocket, email, and message. A rest-hook starts as `requested`, becomes `active` after a handshake, and may send heartbeats. Content can be `empty`, `id-only`, or `full-resource`. An R4/B backport exists so some R4 servers can offer topic-style subscriptions. Read the hospital's CapabilityStatement or the day's notice.

Payload choice is a residency choice. An empty ping is a doorbell. A full-resource notification is a disclosure. Empty or id-only notifications reduce disclosure and require a follow-up read inside the allowed zone. Rest-hook still needs TLS and endpoint authentication.

The day's referral push is a platform webhook. The day's hospital feed is HL7 through an engine. Treating every push as yesterday's FHIR hospital will wire the wrong producer.

**Decision.** Follow each producer's published shape. Use FHIR Subscription as the comparison that keeps the shapes apart.

**Refusal.** Refuse one adapter for every hospital. Refuse creating a Subscription the packet did not ask for.

**Evidence that would change the decision.** A hospital CapabilityStatement or notice that publishes a different shape.

### SMS constraints, and today's accept-or-reject compression

**SMS** is a carrier text with a hard payload budget. 3GPP TS 23.040 gives the working numbers. One short message carries 140 octets. The GSM 7-bit default alphabet yields 160 characters. UCS-2, used for Arabic and other non-GSM alphabets, yields 70 characters. Concatenation consumes header space: 153 GSM-7 characters or 67 UCS-2 characters per segment.

A bilingual Saudi notice can become two segments, or can lose characters if the sender assumed Latin length. Write a short booking sentence. Arabic length is an operational constraint.

Industrial SMS APIs distinguish queued, sent to carrier, delivered to handset, undelivered, and failed. Today's lab compresses the worker's view to accept versus reject. Say that compression out loud. Day 3 will time a later receipt. Today the worker needs accept and reject, and it needs to compensate when the text is rejected.

The SMS partner sits outside the private cloud. Content that leaves is a disclosure. A notice may name a booking reference and a next step. Civil identifiers, diagnoses, letter bodies, and planted markers stay out.

Opt-in, sender identity, and local telecom rules exist in the real world. Mention them as background. Invent no sender identifier and no legal conclusion. The channel note in force is the rehearsal rule.

**Decision.** Send one short booking sentence on SMS. Handle accept and reject. Keep identifiers out.

**Refusal.** Refuse a text that carries a civil identifier, a diagnosis, or a letter body. Refuse treating today's accept as handset delivery.

**Evidence that would change the decision.** A later day that times the receipt, or a channel note that contracts a different payload.

### WhatsApp template, opt-in, and the public window

**WhatsApp** sits beside SMS as a different contract. Meta's WhatsApp Business documentation defines a **customer service window**: when a WhatsApp user messages or calls the business, a 24-hour timer starts. A further user message or call resets it. While the window is open, free-form service messages may be sent. When it closes, only pre-approved template messages may be sent. Templates must be approved before send. Users must have opted in.

Template categories on the public platform are marketing, utility, and authentication. A cancellation notice is operational. Category choice is a channel-owner decision. A manager who asks for "the same text on WhatsApp" has skipped registration, category, opt-in, and window.

An API accept is a different fact from delivery. WhatsApp returns a message identifier. Delivery status arrives later on a webhook. Day 3 will time receipts. Day 2 only needs the student to know that "the channel accepted the send" is a weaker fact than "the patient has the text."

The cluster's channel note is the in-force rule for the engagement. Public 24-hour language is industry background. If the packet phrases the window as a reply rule, follow the packet. Invent no duration the packet did not print. Today's scored patient notice is SMS. WhatsApp stays a later channel task unless the packet puts it in scope. The reason is operational: with no registered template, there is no honest promise.

Three sessions remain distinct: clinic session, sign-in session, WhatsApp window.

**Decision.** Read the channel note. Keep today's scored notice on SMS. Promise WhatsApp only after a template is approved and the window rule is met.

**Refusal.** Refuse pasting SMS text onto WhatsApp without a template. Refuse expecting a free-form reply after the window has closed.

**Evidence that would change the decision.** A channel note that contracts WhatsApp, plus an approved template.

### Idempotent replay, the inbox, and compensation

**Idempotency** means that doing the same logical operation twice has the same effect as doing it once. Week 1 Day 3 already taught this on intake. Day 2 puts the same law on a path that can hold a slot and send a text.

Delivery reality is at-least-once. Producers retry when acknowledgements are slow or lost. Brokers redeliver when consumers crash after work and before acknowledgement. Webhook platforms and HL7 senders do the same. Azure's Idempotent Consumer pattern is the industrial form: keep a record of processed identifiers, skip duplicates, and return the prior outcome. The broker cannot control side effects in external systems, so exactly-once delivery across a distributed system is impractical. At-least-once delivery plus an idempotent consumer is effectively-once processing. AWS SQS standard queues document the same duty. Broker deduplication reduces duplicate volume. Consumer logic still has to exist.

The **inbox** is the store of processed identifiers. The consumer design is short.

1. Extract a stable event identifier from the producer.
2. Look up the inbox.
3. If the identifier is present, return the stored outcome. Hold no second slot. Send no second text.
4. If the identifier is absent, apply the business path and record identifier plus outcome in one atomic commit where the store allows it.
5. Enforce uniqueness in the store so concurrent duplicates cannot both apply.

The deduplication key must survive redelivery. Use the producer's event identifier, or CloudEvents `source` plus `id`. Receive time, delivery attempt, and a broker-generated transport id that changes are weak keys. A correlation identifier shared by many events is also a weak key.

Check-then-act has a race. Two concurrent deliveries can both see "not yet processed." A uniqueness constraint on the event identifier is the arbiter. The inbox row and the business effect belong in one commit where the store allows it.

Same identifier with a different payload is an incident. Dead-letter the mismatch. A silent skip would hide producer reuse or corruption.

Side effects outside the transaction, such as SMS, need a two-phase record: in-progress, send, then completed outcome. On replay, a completed row skips the send. An in-progress row needs reconciliation. A second send is the wrong repair.

Inbox retention must outlast the producer's retry window, including a manual resend from a dead-letter path. Stripe's three-day live retry is one public example of why a short memory is unsafe.

A **cancellation event** says a clinic session will not run. Four outcomes belong in the note.

- Replacement place exists, text accepted: one hold or booking, one text, stored notified.
- Same event identifier again: stored row, counts unchanged.
- Text rejected: hold released, nothing booked, stored compensated.
- No replacement place: nothing booked, no false text, stored escalated, a person calls.

**Compensation** is a later business action. It undoes a partial business effect. A rejected text after a hold releases the hold. The cancelled session stays cancelled. A database rollback is a different tool, and it cannot unsend a text that already left.

Patient-visible words and stored operational states can differ. The patient may be told that the session moved. The worker may store that the patient was notified. Write both, and keep them labeled.

**Decision.** Key replay on the producer event identifier. Return the stored outcome. Compensate a failed notice. Escalate when no place exists.

**Refusal.** Refuse a second hold, a second text, and a cheerful message that implies a new time when no place exists.

**Evidence that would change the decision.** A new producer identifier for a new business fact, or a later written compensation path.

### System of record, mart, grain, and clocks

Kimball's split is the warehouse teaching source. Operational systems of record put data in, one transaction at a time. Analytic stores get data out, across many rows. A **mart** is a subset of the warehouse presentation area for one business process. A copy of an operational table on another server is a copy until grain, keys, and clocks are named. The course frame already says the system of record holds the fact. A mart can be useful and still be the wrong clock.

Day 2 application of that frame:

- Warehouse scan time lives in the warehouse system.
- Referral submission lives in the referral platform that owns the event.
- Clinic-session cancellation lives in the hospital calendar that owns the cancellation.
- The wait tile lives in a mart or dashboard read.

**Grain** is the unit a figure describes. A wait figure is a duration derived from a start and an end. If the start is a convenient extract column, the duration is a different measurement from a duration that starts at referral submission, at booking, or at first offered slot. Name the grain and the clock before quoting the median.

Apache Beam's definitions are the cleanest public teaching source for clocks. **Event time** is the timestamp on the data. **Processing time** is the clock of the system handling the data. The two diverge by lag, buffering, retries, and clock skew. Data need not arrive in event order. A **watermark** is the system's estimate that earlier event-time data has arrived. Late data is a first-class case.

For this morning, four timestamps are enough vocabulary.

- **Event time:** when the business fact happened, often an occurred-at field.
- **Ingestion time:** when the consumer or engine received the notice.
- **Processing time:** when a row was written or a figure was computed.
- **Extract time:** when a mart snapshot was taken.

A wait that starts at event time is a different wait from a wait that starts at processing time or at a booking-side date the extract writer found easy. Week 1 Day 2 already said a wait chart must name its start column. Day 2 rereads the extract and labels that clock.

Late-arriving facts create honest disagreement. A warehouse scan stamped this morning can be absent from last night's extract. A cancellation that arrives after the dashboard refresh can leave a live tile and a cancelled session both visible. The warehouse terminal and the tower tile can both be accurate about different clocks and still disagree. That disagreement is a clock-and-lag problem. It is evidence for naming clocks.

The lecture keeps the wait figure as a claim after the extract is read. Naming the clock is necessary. The system of record and the named clock must agree before the figure is treated as measured. Subscriptions come first. A tile cannot tell the worker which event to trust.

Day 3 will pin a case clock for tests. Day 2 only needs the student to name which clock a figure used.

**Decision.** Label mart reads with clock and grain. Keep the wait figure a claim. Sequence subscriptions before mart use.

**Refusal.** Refuse the tile as warehouse. Refuse promoting a named clock into a measured wait before the system of record agrees.

**Evidence that would change the decision.** A system of record and a named clock that agree on a measured figure.

### Zone crossing, partner disclosure, and the public model

A **zone** is one of the three places the case already named. **Residency** is where a field may be stored and processed. A **zone crossing** is movement of data or control from one place to another.

Write a crossing as a row: piece, zone it sits in, zone it talks to, fields that move, purpose, and what is refused.

| Piece | Sits in | Talks to | Fields that move | Allowed? |
| --- | --- | --- | --- | --- |
| Integration engine | packet decides | hospital feed | hospital messages | packet decides |
| Cancellation worker | packet decides | calendar events, SMS partner | operational booking fields; notice text | packet decides |
| Public-cloud model | public | assistant | public content only | patient data refused |

The worked example shows this shape with Rimal names. Al-Waha placements stay questions. The packet's zone page decides.

Crossings that always deserve a row include hospital HL7 into the engine, engine output into a private-cloud consumer if the zone page allows that hop, the worker to the SMS or WhatsApp partner, any proposed hop to the public-cloud model, and logs, traces, webhook bodies, engine copies, and partner receipts that copy payload fields.

The frameworks page already says logs, traces, embeddings, backups, and vendor telemetry belong on the residency map. Translation, hashing, or JSON conversion leaves PHI in the zone that received it. A notice carries what the patient needs to act.

Background, labeled as background: NIST SP 800-66 Rev. 2 asks organizations to identify every pathway by which protected information is transmitted. SDAIA's transfer regulation treats sending personal data outside the Kingdom as a controlled act. Course laws stay fictional. The cluster's zone page is the rule in force for the rehearsal.

**Decision.** Place engine and worker from the zone page. Write every crossing. Keep patient data off the public model.

**Refusal.** Refuse a sketch that draws one cloud and three unlabeled arrows. Refuse a letter, an HL7 payload, or a patient identifier on the public-cloud model.

**Evidence that would change the decision.** A zone page that changes placement or allowed fields.

### Integration notes as the operable record

An **integration note** is the written piece this day produces. A later engineer uses it when the author is gone. The note names each feed, the owner, the delivery mode, the registry version pin, trusted fields, the acknowledgement expected on that feed, the inbox key, replay, compensation, the patient notice, channel limits, zone crossings, the mart clock, non-goals, and open questions with an owner. A leftover change-data feed, WhatsApp if it is uncontracted, and booking from chat can all be written non-goals. Every owner, field list, clock, and zone points at the page that stated it.

**Decision.** Write the note so an on-call engineer can tell which event to subscribe to, what a replay does, and which number on the wall is still a claim.

**Refusal.** Refuse an author-only handover, and refuse a note that treats file order as sequence, an HL7 `AA` as a referral event, or an SMS accept as handset delivery.

**Evidence that would change the decision.** A later packet that puts a currently excluded feed or channel in scope.

## 8. Worked example on the parallel case

Return to Rimal Care Network. The visiting engineer has one morning in the tower. Subscriptions come before any use of the dashboard tile. The facts below are invented for Rimal.

### Read the contracts before touching the worker

The ClinicPost spec now lists a subscription path for `referral.submitted`. The old read path is still on the spec, marked as the previous intake. The leftover path still returns rows. The engineer documents it as leftover. The live path is the push.

The topics page names ClinicPost as the owner of `referral.submitted`, pins version 3, and lists the fields a consumer may store: event identifier, referral identifier, submitted-at, and specialty. A sample payload contains those fields and one extra key, `clinicpost_debug`, which the registry does not list. The engineer writes "ignore" beside the extra key. A second listed field, a planted sample marker used only in fixtures, is dropped by policy from the stored row. Ignore-unknown and drop-by-policy are written as two rules.

The cancellation stream is `session.cancelled` from the specialist hospital calendar. The topics page names that calendar as the owner. Each event carries an event identifier, a cancelled-at time, and a flag that says whether a replacement place exists. A clinic session is a calendar block. Yesterday's console sign-in is a different object.

The HL7 demo from the two general hospitals prints arrival evidence and no field dictionary. The engine acknowledges hospital messages, including scheduling notices and order notices. The engineer records that the feed arrives through the integration engine, that field names will not be invented, and that these messages are a different feed from ClinicPost referrals. The forwarded sample can be read in file order and in sequence order. The engineer names both reads. The demo printed no field names, so the note invents none.

SMS returns accept or reject for one booking. The engineer writes that this is today's compression of a longer delivery lifecycle. WhatsApp requires a registered template, and a reply after the session window is rejected. The public 24-hour customer-service window is noted as industry background. Rimal's channel note is the rule in force. WhatsApp stays a later channel task. Today's patient notice is the SMS line operations will actually send.

The tower does not promise a live slot the calendar cannot confirm. Booking from the patient chat stays a later path.

### Sequence the sprint

The sprint order is written in one short list.

1. Register the ClinicPost subscription and switch intake from poll to push.
2. Consume `session.cancelled`, with replay, failed-text compensation, and the no-place path.
3. Place the integration engine and the cancellation worker on the zone map.
4. Write the patient SMS.
5. Read the wait mart, and label the clock.

The dashboard tile stays off the critical path. The director wants the eleven days explained after the feeds are honest. A tile cannot tell the worker which event to trust.

### Subscribe, then consume

Intake registers for the ClinicPost push. The webhook handler authenticates the caller, persists the listed fields, and returns `2xx` before any slower work. The worker records the referral identifier from the listed fields. The extra key in the sample is dropped. The planted marker stays off the stored row. The poll loop is left in the old shell as a documented leftover. The live path is the push. The inbox key is the producer event identifier.

The cancellation worker handles four deliveries.

On the first `session.cancelled` with a replacement place, the worker holds the place, sends one SMS that names the booking, and stores the outcome as notified. The patient-facing sentence can say the session moved. The stored state is the operational fact: the patient was notified.

On a replay of the same event identifier, the worker returns the stored row. The hold count stays at one. The SMS count stays at one. A second concurrent delivery of that same identifier hits the uniqueness constraint and also returns the stored row.

On a delivery whose SMS partner returns a rejected receipt, the worker releases the hold. Nothing is booked. The stored state is compensated. The cancelled session is still cancelled. The patient will need a person or a later path.

On a delivery whose replacement flag is false, the worker books nothing and sends no SMS. The stored state is escalated. A person will call. The engineer refuses a product request to send a holding message anyway. A message that implies a new time, when no place exists, is a false operational promise.

A later delivery that reuses an event identifier with a different cancelled-at time is dead-lettered. The engineer treats identifier reuse as an incident.

### Place the pieces

The zone note has rows that matter this morning.

| Piece | Sits in | Talks to | Fields that move | Allowed? |
| --- | --- | --- | --- | --- |
| Integration engine | hospital data-center zone | two general hospitals | HL7 scheduling and order messages | yes, hospital to engine |
| Cancellation worker | private cloud | specialist calendar, SMS partner | event identifier, replacement flag, booking reference, notice text | yes, private cloud; SMS hop is a disclosure |
| Tower assistant | private cloud | public-cloud model | public content only | patient identifiers refused |
| Webhook logs | private cloud | operations | event identifier, listed fields | yes, inside the private zone |

The integration engine sits where it can receive HL7 from the two general hospitals in the hospital data-center zone. The cancellation worker for the specialist hospital runs in the private cloud, where that hospital's operational work is allowed. Both pieces stay off the public-cloud model, and patient identifiers stay off that model. The SMS hop leaves the cluster with a booking reference and a next step. Civil identifiers stay out.

Escalation is a person calling the patient. The worker grades no urgency. If a patient message contains emergency wording, that wording is handed to a human. Clinical urgency stays with a clinician.

### Write the notice and the mart label

The SMS names the booking reference and the next step. The engineer counts the Arabic draft against the UCS-2 budget and keeps one short sentence. Civil identifiers, referral-letter bodies, and planted source-file markers stay out.

The mart extract is named as a read. The extract used `tile_export_date`, the column the dashboard team found easy to export. BayLedger still holds the 08:14 cancellation stamp. The mart note keeps the wait figure out of any sentence that sounds measured. It names the extract as a read. It names the clock the extract used. It states that the figure remains a claim until the system of record and the named clock agree. The director receives a clearer sentence than "eleven days": the tile is a mart read; the warehouse and the calendar hold the operational facts; the clock on the extract is the open question.

### What the engineer refused

Intake stayed on the published push. The extra sample key stayed unstored. HL7 hospital messages stayed a hospital feed. WhatsApp waited on a template. Replay returned the stored row. The dashboard tile stayed a mart read. The feed stayed off the public model. File order was recorded beside sequence order. If ClinicPost put the poll back in force, intake mode would change. If the registry added `clinicpost_debug` in a new version, the consumer could store it after a version pin.

## 9. Judgment under client constraints

**Leaders quote tiles.** The director will keep saying eleven days until someone names the clock. Label the tile as a claim. Naming the clock is the first honest sentence. Agreement with the system of record is the later sentence that would let the figure become a measurement.

**Old paths stay listed.** A poll that still appears on a page is one fact. The live contract is a second fact. Read the notice, read the registry, then choose.

**Partners retry.** A bus that retries is behaving as designed. An idempotent worker absorbs that retry. Two concurrent retries need a uniqueness constraint.

**Channels are political.** A steering slide may have promised WhatsApp. The channel note may still require a template and a window. Follow the note in force. Public 24-hour language yields to that note. Arabic SMS length is an operational constraint.

**Zones are operational.** A hospital that still emits HL7 is a live feed with a translator. A hospital that publishes FHIR Subscription is a different producer. Write the placement. Follow each hospital's published shape.

**Later mornings bring new files.** Today's honest scope is the feeds that arrived, the worker that can consume them, and the mart labeled as a claim. A leftover change feed can still be out of today's check. Booking from chat can still wait.

**Patient text is a disclosure.** The SMS partner sits outside the private cloud. Identifiers, letters, and source-file markers stay out. A watermarked webhook fixture stays out of `work/` and out of prompts.

**Clinical safety still binds.** Emergency wording is handed to a human. The assistant grades no urgency, makes no diagnosis, and gives no care advice.

**Two documents can disagree.** If the notice and the OpenAPI page disagree, keep both accounts until the producer settles them. Follow the notice in force.

## 10. How this appears in Al-Waha, as questions, using only already-released facts

This section uses only facts already released by this morning, and it asks questions. The owner identifier, the extra field, the wait figure, and the date column stay in the packet.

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

Keep the wait figure out of any note that would present it as a measurement. Treat a dashboard date as an open clock question until the packet names it. Treat hospital-feed ownership and referral-event ownership as two questions. Open the registry, the specs, the channel notes, and the zone page. Then write what those pages actually say.

## 11. Failure modes of weak FDE work, generic, not the day's hidden trap

These failures are generic habits of weak integration work. They describe weak practice.

**The leftover poll.** The familiar loop stays because it still returns rows. Intake lags or misses the push contract.

**The unsigned webhook.** The endpoint accepts any POST that reaches the URL. A forged notice can hold a slot.

**The handler that books before it answers.** The producer times out and retries. The patient receives two texts.

**The sample as contract.** Every key in the first payload is stored. A debug key or a planted marker becomes a field the worker depends on.

**The chatty feed.** HL7 is treated as a request-response API, or hospital messages are pasted into a prompt. Translation belongs to the engine.

**The ACK-blind HL7 reader.** TCP success is treated as application accept. A missing `AA` is invisible.

**The FHIR-shaped adapter on an HL7 feed.** Yesterday's hospital spoke FHIR, so today's hospital is forced into the same client.

**The double booking on retry.** Replay is ignored. A partner retry creates a second hold and a second text.

**The inbox keyed on receive time.** Each retry looks new. The booking count climbs with the retry count.

**The cheerful false notice.** No replacement place exists, and the worker still sends a message that sounds like a new appointment.

**The tile as warehouse.** A dashboard wait is copied into a design note as a measured fact. The clock and the grain stay unnamed.

**The unlabeled crossing.** Hospital messages, private-cloud workers, and an outside SMS partner are drawn as one cloud.

**The crossing table that omits the SMS partner.** The hop that leaves the cluster is missing. The disclosure is unwritten.

**The channel mash-up.** SMS text is pasted into WhatsApp without a template, or a reply is expected after the window has closed.

**The Arabic text written to a Latin length budget.** The English draft looks short. The Arabic notice splits or truncates.

**The identifier in the notice.** The text carries a civil identifier or a letter body because those fields were nearby.

**The author-only handover.** The integration note names no owners, clocks, acknowledgements, or zones.

## 12. Field checklist

Use this list on a client morning. Tick from evidence.

- Each consumed event has a named producer, opened from the registry or contract, with the registry version pinned.
- The live delivery mode is the mode the producer published this morning, and any leftover poll is marked leftover.
- The webhook is authenticated, listed fields are persisted, and success is returned before slow work.
- The consumer stores listed fields, ignores unlisted keys, drops listed values that policy forbids keeping, and raises a gap for a needed unlisted field.
- A watermarked sample stays out of `work/`, out of prompts, and out of tickets.
- HL7 v2 is handled as a feed through the integration engine, with acknowledgement recorded as engine evidence, and with file order named beside sequence order when they can disagree.
- HL7 messages stay a separate feed from the referral event another system owns.
- FHIR Subscription, platform webhook, and HL7 feed are kept as three shapes.
- Cancellation handling is idempotent on the event identifier, inbox uniqueness is enforced, and the same identifier with a different body is dead-lettered.
- A failed notice releases the hold. A cancellation with no replacement place books nothing and sends no false notice.
- SMS accept and reject are both handled. SMS length and encoding are considered, including Arabic UCS-2.
- WhatsApp template approval and the channel-note window rule are read before anyone promises the channel.
- The patient notice names the booking and omits civil identifiers and letter bodies.
- The mart read is labeled with its clock and its grain. The wait figure remains a claim until the system of record and the named clock support it.
- Each piece is placed in a named zone. Each crossing names the fields that move, including the SMS partner hop. Patient data stays off the public-cloud model.
- Subscriptions are sequenced before mart use. Out-of-scope feeds and channels are written as non-goals.
- The integration note can be read by an engineer who was absent from the room. Clinical-safety handoff still applies to emergency wording.

## 13. Artifact standard for the written piece that day produces

Today's written piece is an **integration note**. The packet may split the same bar across a sprint page, a states page, a zones page, an SMS page, and a mart page. A later reader must still see who owns each event, how it is consumed, where the pieces sit, what the patient is told, and which clock a mart read used.

**Purpose.** An operable record of the feeds the assistant now depends on.

**Must contain.**

- Each event or feed in scope, with the **owner** named from the registry or contract.
- The registry **version pin**.
- The delivery mode: push, poll, or feed through a translator.
- The **acknowledgement** expected on each feed: webhook `2xx`, HL7 application acknowledgement, SMS accept or reject.
- The fields the consumer trusts, the rule for an unlisted key, and any listed value dropped by policy.
- The **inbox key**, replay behavior, and the rule for the same identifier with a different body.
- Compensation when a notice fails, and the path when no replacement place exists.
- The patient-facing notice, including what it names and what it omits.
- Channel limits for SMS, including length and encoding, and, if in scope, WhatsApp template and session window.
- Zone placement of the translator and the worker, and the crossings that move patient data, including the SMS partner hop.
- The mart read, labeled with its clock and grain, with the wait figure kept as a claim.
- Non-goals: work that could have been assumed and is out of today's scope, such as a channel you did not contract, a leftover feed outside today's check, a live deploy you did not perform, or a booking path that still waits.
- Open questions with an owner.

**Must not claim.**

- That a dashboard tile is the system of record.
- That a wait figure is a measurement because it appeared on a mart.
- That an unlisted sample key is part of the contract.
- That HL7 is a conversation, or that an HL7 line is a referral event another system owns.
- That file order is sequence.
- That an HL7 `AA` is a referral event.
- That an SMS accept is handset delivery.
- That a replay may book again.
- That WhatsApp accepts any text at any time.
- That a live slot exists where the interface cannot confirm one.

**Traceability.** Every owner, field list, clock, acknowledgement, and zone points at the page that stated it. A reviewer can reopen that page and see the same sentence.

**Handover.** An on-call engineer who did not build the worker can tell which event to subscribe to, what a replay does, which acknowledgement was trusted, and which number on the wall is still a claim.

This chapter states the bar. The lab is where the cluster's own pages are filled.

## 14. Bridge into that day's Student_Copy

Open `Version 02/Week 02/Day 02/Student_Copy`. Read `00-background.md`, then follow the numbered chapters in order. Today's drop is the feeds: a referral push, a cancelled clinic session, HL7 through the integration engine, WhatsApp beside SMS, and a mart read whose clock the team already distrusts.

You will sequence the sprint so subscriptions come before any use of the mart. You will subscribe to the webhook and to the cancellation event. You will write what the patient sees, where two pieces sit, the SMS line, and the mart clock. You will answer who owns the referral event, and what a replay of the cancellation does. Booking from chat still waits.

This lecture chapter teaches the decision. The packet holds the owner identifier, the extra field, the wait figure, and the date column. Leave `Solution_Copy` closed until the finish chapter says the day is done. Leave `problem_simulation/build` closed.

After the checks pass, return to the review questions below.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What does a producer-initiated push change in the consumer's job, compared with a consumer-initiated poll?
2. Why is a sample payload a weaker contract than a schema registry?
3. Why is HL7 v2 treated as a feed in this engagement, and what job does the integration engine hold?
4. What does an HL7 `AA` prove, and what does it leave unproven?
5. Why is a FHIR rest-hook with an empty payload still a push?
6. How do an SMS receipt, a WhatsApp template, and a WhatsApp session window differ as contracts?
7. What must stay true when the same cancellation event identifier is delivered twice, including two deliveries at once?
8. Why can a mart be useful and still be the wrong clock?
9. What must a zone-crossing note name before a privacy reviewer can read it?
10. Why are subscriptions sequenced before any use of the mart?

### Transfer prompt

Think of a dashboard, a warehouse, or a scheduling extract in your own organization. Write six sentences a colleague could check. Name the system of record. Name the clock the dashboard uses. Name one event a downstream worker consumes, and name the owner of that event. Name the acknowledgement that tells you the next hop accepted the notice. Name one field a consumer should ignore until a registry lists it. Name one zone crossing that currently has no written note. Keep patient data, secrets, and internal hostnames out of any shared prompt.

### Further reading

Public sources are summarized here. Open the primary pages when you need the standard itself. Course laws stay fictional. Saudi public pages are background. Nothing here is legal advice.

- HTTP Semantics, RFC 9110. POST retry and idempotent methods. https://www.rfc-editor.org/rfc/rfc9110.html
- OpenAPI Specification, including the `deprecated` operation flag. https://spec.openapis.org/oas/latest.html
- Stripe webhooks: signature, fast `2xx`, retries, duplicate event identifiers. https://docs.stripe.com/webhooks
- Standard Webhooks: stable message identifier and attempt timestamp. https://www.standardwebhooks.com/ and https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md
- CloudEvents: `source` plus `id`. https://cloudevents.io/ and https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md
- Confluent Schema Registry compatibility. https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html
- Martin Fowler, Tolerant Reader. https://martinfowler.com/bliki/TolerantReader.html
- JSON Schema `additionalProperties`. https://json-schema.org/understanding-json-schema/reference/object
- HL7 Version 2 product brief. https://www.hl7.org/implement/standards/product_brief.cfm?product_id=185
- HL7 v2 chapter 2 acknowledgement. https://www.hl7.eu/HL7v2x/v26/std26/ch02.html
- HL7 MLLP transport brief. https://www.hl7.org/implement/standards/product_brief.cfm?product_id=55
- FHIR R4 Subscription. https://hl7.org/fhir/R4/subscription.html
- FHIR R5 Subscription and the subscriptions framework. https://hl7.org/fhir/R5/subscription.html and https://hl7.org/fhir/subscriptions.html
- WhatsApp service messages and templates. https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages and https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview
- 3GPP TS 23.040 and Twilio SMS length. https://www.3gpp.org/ftp/Specs/archive/23_series/23.040/ and https://www.twilio.com/docs/glossary/what-sms-character-limit
- Azure Idempotent Consumer and AWS SQS at-least-once delivery. https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer and https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
- Stripe idempotent requests. https://docs.stripe.com/api/idempotent_requests
- Kimball dimensional modeling. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/
- Apache Beam programming guide, event time and processing time. https://beam.apache.org/documentation/programming-guide/
- NIST SP 800-66 Rev. 2, transmission pathways as US teaching background. https://csrc.nist.gov/pubs/sp/800/66/r2/final
- SDAIA transfer regulation, Saudi public background. https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf
- Google SRE, handling overload. https://sre.google/sre-book/handling-overload/

The next morning the receipt follows a case clock, and two usability tasks have to be finishable. Integration that cannot be tested against a pinned clock will sleep through the next policy change.
