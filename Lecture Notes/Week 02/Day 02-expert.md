# Week 2 Day 02 expert companion — Feeds, clocks, and the systems that own the fact

This companion is the optional companion for Week 2 Day 2. Read the morning chapter first. Open this file after that chapter, or after you have finished the chapter, when you want the remaining mechanisms, the 2024–2026 source notes, and review questions you can answer without leaving the book.

The companion does not solve the simulation. It does not print Al-Waha answers. The owner identifier, the extra field, the wait figure, the date column, the facility placement, the demo sentences, the patient SMS, and the stored states stay in the day's packet. Worked lookup tables use **Rimal Care Network**, the invented parallel case from the morning chapter.

The rehearsal client remains the fictional Al-Waha Health Cluster. Nothing here is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant leaves triage, diagnosis, and care advice to clinicians.

Public sources are summarized. Open the primary pages when you need the standard itself. Course laws stay fictional. Nothing here is legal advice.

## 1. How to use this companion

The morning chapter taught the decision: subscribe to the feeds in force, keep each fact with the system that owns it, name the clock and the grain before a wait figure is trusted, and write an integration note a later engineer can operate.

This companion holds the cards a practitioner reopens on a client morning:

1. Verification card: raw body, event identifier, attempt timestamp
2. Acknowledge-then-think
3. Upgrade-order table
4. EIP name card
5. Outbox and CDC
6. HL7 family card
7. Poison, invalid, and dead letter
8. Receipt ladder
9. Clock and grain
10. Message residency
11. FHIR 2024–2026
12. Rimal lookup tables

Each card ends in the same professional test as the morning chapter: what to do, what to refuse, and what evidence would change the decision.

## 2. Verification card

A webhook is an HTTP callback. The producer POSTs to a registered URL when a business fact happens. Anyone who can reach that URL can POST unless the consumer verifies the caller.

### Raw body before parse

Stripe's webhook documentation requires the **raw body** of the request for signature verification. A framework that parses JSON and then serializes it again changes the bytes. A stray space, a reordered key, or a different Unicode escape is enough to make a valid signature fail. Standard Webhooks makes the same point: cryptographic signatures are sensitive to the smallest change, and parse-then-reserialize is a common failure.

The professional order is four steps.

1. Read the unprocessed request body.
2. Verify the signature over those bytes, together with the identifier and the timestamp the producer signed.
3. Reject a stale attempt.
4. Parse the body only after verification succeeds.

A handler that parses first, then verifies a rewritten body, has already left the contract. A handler that skips verification because the URL is hard to guess has left an open write.

### Event identifier versus attempt timestamp

Standard Webhooks separates two identifiers that students often collapse.

| Object | Standard Webhooks header | Lifetime | Job |
| --- | --- | --- | --- |
| Event identifier | `webhook-id` | Same across retries of the same event | Inbox key. Idempotency. |
| Attempt timestamp | `webhook-timestamp` | Changes on each delivery attempt | Freshness check. Replay-attack control. |
| Signature | `webhook-signature` | New signature on each attempt | Authenticity of identifier, timestamp, and raw payload together |

The spec is explicit. The timestamp of the attempt may differ from the timestamp of the event that generated the attempt. On a retry, the attempt timestamp is updated. The original event time stays. The unique identifier remains the same no matter how many times a failed webhook is retried.

Stripe documents the same split in its own header. The timestamp is part of the signed payload, so an attacker cannot change it without invalidating the signature. If the signature is valid and the timestamp is too old, the consumer may reject the payload. Stripe's libraries use a default tolerance of five minutes. Stripe also generates a new signature and a new timestamp each time it retries.

Business replay and a replayed HTTP attempt are two meanings of "replay." The first is a partner retry of the same event identifier. The inbox returns the stored outcome. The second is an intercepted valid payload sent again later. The freshness check rejects it.

Weak inbox keys include receive time, delivery attempt number, a broker-generated transport id that changes, and a correlation identifier shared by many events. CloudEvents uses `source` plus `id` for the same stability the producer event identifier provides.

### What verification does not prove

A valid signature proves that the registered producer sent these bytes on this attempt, within the freshness window. It does not prove that the business fact is still true, that the listed fields are complete, or that the patient has a new appointment. Those are later facts, held by the system of record and by the worker's stored outcome.

Standard Webhooks signs the identifier, the timestamp, and the raw payload together. Symmetric signatures cover `msg_id.timestamp.payload`. A consumer that verifies the body and ignores the timestamp has left the replay window open. A consumer that stores the attempt timestamp as the inbox key has made every retry look new. Stripe's documentation adds a related warning: distinct events can share a created timestamp, so created time is a weak uniqueness key. Track event identifiers.

On Rimal, the ClinicPost handler reads the raw body, verifies the signature, rejects a stale attempt timestamp, persists the listed fields, and returns `2xx` before slower work. The inbox key is the producer event identifier. The attempt timestamp is stored as delivery evidence.

**Decision.** Verify on the raw body before parse. Key the inbox on the event identifier. Use the attempt timestamp as the freshness check.

**Refusal.** Refuse an unsigned webhook. Refuse a parse-first verifier. Refuse an inbox keyed on attempt time.

**Evidence that would change the decision.** A producer contract that publishes a different authentication scheme. Even then, keep a stable event identifier and a freshness check.

Primary pages: https://docs.stripe.com/webhooks and https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md

## 3. Acknowledge-then-think

Stripe's webhook habit is the industrial form: return a successful `2xx` before any complex logic that could cause a timeout. The producer treats a slow answer as a failed delivery and retries. Stripe documents that live delivery may be retried for up to three days with exponential backoff. An inbox that forgets after an hour will book again on a late retry.

**Acknowledge before think** is the field name for the order.

1. Verify the signature on the raw body.
2. Persist the listed fields and the inbox marker.
3. Return `2xx`.
4. Book, notify, and compensate in a worker behind the endpoint.

The acknowledgement tells the producer that this hop stored the notice. The patient having a new time is a later fact. A handler that holds a slot, sends a text, and then answers will see the same event again.

HTTP Semantics, RFC 9110, classifies POST as a method whose repeat can create a second effect. The consumer makes the POST safe by keying on the stable event identifier. Delivery is at-least-once. Idempotent consumption is the control.

Catch-up after downtime is a design question. A consumer that missed a push needs a documented recovery: producer retry, a replay API, or a bounded poll used only as catch-up. Today's note can name that question. Building catch-up waits.

A producer contract that requires a synchronous business acknowledgement would change the timing. Idempotency would still bind. The acknowledgement would then mean more than "stored." Write which meaning the contract actually uses.

Acknowledge-then-think also protects the receipt ladder. The webhook `2xx` is a hop receipt to ClinicPost. The SMS accept is a later hop receipt to the worker. Neither receipt is the business fact that a replacement place now exists. The stored outcome after the worker finishes is that later fact. A note that treats the `2xx` as "the patient was told" has collapsed two hops.

Catch-up and acknowledgement interact. If the consumer was down, the producer retries. Those retries carry the same event identifier and a new attempt timestamp. The inbox returns the stored outcome. The freshness check still applies to each attempt. A three-day retry window is why inbox retention is an operational setting.

**Decision.** Authenticate, persist, return quickly, process behind the acknowledgement.

**Refusal.** Refuse a handler that books before it answers.

**Evidence that would change the decision.** A producer contract that requires a synchronous business acknowledgement.

## 4. Upgrade-order table

A schema registry is the published contract of topics, versions, owners, and fields. Confluent Schema Registry is the industrial product. A field engagement may have only a topics page. The habit does not change.

Confluent compatibility, summarized from the current Schema Registry documentation:

| Mode | Meaning | Upgrade order |
| --- | --- | --- |
| BACKWARD | A consumer on the new schema can read data written with the previous schema | Upgrade all consumers first, then producers |
| BACKWARD_TRANSITIVE | The same, checked against every prior version | Same as BACKWARD |
| FORWARD | Data written with the new schema can be read by a consumer on the previous schema | Upgrade all producers first, make sure older data is no longer what consumers must read, then upgrade consumers |
| FORWARD_TRANSITIVE | The same, checked against every prior version | Same as FORWARD |
| FULL | Both directions | Producers and consumers may move independently |
| FULL_TRANSITIVE | Both directions, every prior version | Same as FULL |
| NONE | Compatibility checks are off | Write a migration plan. Do not assume an order |

Confluent's default is BACKWARD, not BACKWARD_TRANSITIVE. The published reason is that a consumer may rewind a topic and must still read old messages. FORWARD does not guarantee that rewind.

A topics page with no compatibility engine still needs the professional sentence: pin the version, ignore additions, fail or raise a gap when a required field the pinned version named is missing, and write which side moves first if the version changes.

Two consumer rules sit beside compatibility. **Ignore-unknown** drops a key the registry does not list. **Drop-by-policy** can keep a listed field off the stored record when policy forbids keeping the value. A sample payload illustrates. It is a weaker contract than the registry. Debug keys, producer experiments, and planted markers can appear in a sample.

JSON Schema's `additionalProperties` default is open. A closed consumer schema turns every future additive field into a break. Martin Fowler's Tolerant Reader is the neighbouring habit: take the fields you need, ignore the rest, keep one reader. Tolerant Reader is Fowler's name. It is a neighbouring consumer rule beside EIP Content Filter.

A field engagement can copy the table even when the topics page has no Confluent engine. Write the compatibility mode the page names, or write that the page names none. Then write the upgrade order that follows. On Rimal, the topics page states BACKWARD, so a future version 4 would move consumers first.

Ignore-unknown and drop-by-policy remain two rules after a version change. A new version that lists a previously unlisted key can make that key storable. A listed value that policy still forbids keeping stays off the stored record. Pin the version the consumer actually used.

**Decision.** Store registry-listed fields. Pin the version. Name the upgrade order when a version changes.

**Refusal.** Refuse the sample as contract. Refuse a producer upgrade under BACKWARD that leaves old consumers unable to read the new shape.

**Evidence that would change the decision.** A new registry version, or a published compatibility mode that changes which side upgrades first.

Primary page: https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html

## 5. EIP name card

Hohpe and Woolf's *Enterprise Integration Patterns* names pieces a later engineer will recognise. Use the names for pieces this estate actually has. Invent no pattern the estate does not run.

| Piece this estate has | EIP name | What the name buys on the note |
| --- | --- | --- |
| Referral push | Event-Driven Consumer | The producer starts the read |
| Leftover referral poll | Polling Consumer | The consumer starts the read |
| Topic on the registry | Message Channel | One kind of notice per channel |
| Integration engine | Message Translator | Hospital text becomes an estate form |
| Engine as a hop between hospital and estate | Messaging Bridge | Two transports, one translation |
| Ignore-unknown and drop-by-policy | Content Filter | The consumer keeps the listed subset |
| Inbox | Idempotent Receiver | A replay leaves the store unchanged |
| Unreadable notice | Invalid Message Channel | Diagnosis without blocking the live path |
| Exhausted or refused notice | Dead Letter Channel | A store a person can inspect |
| Engine or worker log of payloads | Wire Tap | A copy that still needs a residency row |
| SMS hop | Message Endpoint | The notice leaves the cluster |
| Durable store of received notices | Message Store | Replay and audit, with residency |

EIP Dead Letter Channel is the messaging system's answer when it cannot or should not deliver a message. EIP Invalid Message Channel is the receiver's answer when a message makes no sense. Those are different patterns. Week 1 Day 3 already used both names. Today they return on a live feed.

A Wire Tap is a copy. The copy is a residency fact. An integration note that names Wire Tap and omits the log store has named the pattern and missed the zone.

**Decision.** Name the EIP piece when the estate actually has that piece. Keep the registry and the zone page as the local contract.

**Refusal.** Refuse a pattern catalogue of unused pieces. Refuse an EIP name as a substitute for an owner.

Primary pages: https://www.enterpriseintegrationpatterns.com/patterns/messaging/DeadLetterChannel.html and https://www.enterpriseintegrationpatterns.com/patterns/messaging/InvalidMessageChannel.html

## 6. Outbox and CDC

A producer that writes business state to a database and then publishes an event to a bus has two writes. That **dual-write** can lose the event if the process dies after the database commit. It can also publish an event for a write that later rolls back. Microsoft's transactional-outbox writing describes the same failure: the system cannot publish, other services are not notified, and lost events cause inconsistency.

The **transactional outbox** is the repair. Write the business row and the outgoing event in one transaction. A relay later publishes from the outbox and marks the row processed. The relay can still publish twice. Consumers still need an inbox. Azure's Idempotent Consumer page now names the inbox as the consumer-side companion of the producer outbox.

**Change-data capture**, CDC, reads the database log and emits row mutations: insert, update, delete. A CDC row is a storage fact. It can say that a column changed. It does not, by itself, say that an owner published a business event. Mapping a row mutation onto a business event is a later design, with its own owner, schema, and clock.

Keep three objects apart.

| Object | What it records | Who owns the meaning | Today's use |
| --- | --- | --- | --- |
| Business event | An owner published that something happened | The registry owner of the topic | Live intake |
| Outbox row | The producer stored the outgoing event with the business write | The producer that owns the write | Producer repair. Consumers still see a business event |
| CDC / change-data row | A table mutated | The store that mutated | Storage feed. A leftover when today's check leaves it out |

A leftover change feed can still be live. Live is a delivery fact. In-scope is a contract fact. When today's check leaves the change feed out, write it as a non-goal. The integration-note bar already refuses treating a change-data row as a business event.

**Decision.** Consume the business events the registry lists. Treat outbox as a producer repair. Treat CDC as a storage feed.

**Refusal.** Refuse dual-write as a silent producer design. Refuse a CDC row as a substitute for a business event.

**Evidence that would change the decision.** A later packet that puts the change feed in scope, with an owner, a schema, and a clock.

Primary pages: https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos and https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer

## 7. HL7 family card

HL7 version 2 is a feed. Messages arrive because something happened. The sender emits. The receiver acknowledges. The integration engine translates. The conversational assistant is a poor listener on the hospital socket.

### Families at recognition depth

| Family | What the family is for | Morning distinction |
| --- | --- | --- |
| ADT | Admit, discharge, transfer, registration | Patient-administration stay |
| SIU | Scheduling, including session changes | Clinic session or appointment |
| ORM / OMG | Orders | A clinical order notice |
| ORU | Results | A result notice |

**ADT versus SIU** is the distinction this morning needs. An ADT notice says something happened to a patient's administrative stay. An SIU notice says something happened to a scheduled appointment or clinic session. A cancellation of a clinic session is a scheduling fact. An admission or a transfer is a different fact. Consuming an ADT line as a cancelled clinic session wires the wrong family.

Local Z-segments and site mappings are site negotiations. A mapping row is evidence that translation happened. It is a poor field dictionary. Invent no field name the demo did not print.

### Acknowledgement

Original-mode application acknowledgement, HL7 v2 chapter 2: `AA` processed, `AE` application error, `AR` reject. `MSA-2` echoes `MSH-10`. An `AA` is an application receipt. A TCP success is a different fact. Enhanced mode can split commit from later application acknowledgement. Ask which mode the engine uses. Invent no mode.

### Sequence

A file of forwarded rows can be read in file order or in sequence order. Those two reads can keep different rows. Arrival order is processing-side order. Sequence is producer-side order. When they disagree, name both reads. Invent no field dictionary from either.

### MLLP wire habit and status sentence

Hospital practice still frames HL7 on TCP so a stream can be split into messages: a start block, the payload, an end block, and a carriage return. That is the **wire habit**.

HL7 International's product brief for the Version 3 MLLP transport specification carries this **status sentence**: current state Retired, status date 2025-05-16. HL7's retired definition is that the product has no current or planned standards development activity, and that it may no longer be in use or should not be considered for use. The brief also said that if security is an issue, additional protocols have to be layered on top.

Teach both sentences. Hospitals still frame messages. The retired brief is a poor security specification. Layer security from the zone page and the current hospital contract. A raw feed on a hospital socket is still hospital data.

**Decision.** Consume HL7 through the engine. Read ADT and SIU as different families. Record the wire habit and the retired status sentence.

**Refusal.** Refuse invented field names. Refuse treating an ADT line as a cancelled clinic session. Refuse asking the assistant to listen on the hospital socket.

Primary pages: https://www.hl7.org/implement/standards/product_brief.cfm?product_id=185 , https://www.hl7.eu/HL7v2x/v26/std26/ch02.html , https://www.hl7.org/implement/standards/product_brief.cfm?product_id=55

## 8. Poison, invalid, and dead letter

Three fault records need separate names. Collapsing them hides the repair.

| Record | Meaning | Typical cause | Repair |
| --- | --- | --- | --- |
| Invalid message | The receiver cannot make sense of the notice | Broken framing, schema failure, missing required field | Move to the invalid channel. Diagnose. Do not apply |
| Poison message | The notice will not succeed on retry | The same body crashes the worker; the same identifier arrives with a different payload | Stop retrying as a blip. Dead-letter. Treat identifier reuse as an incident |
| Dead letter | The store after retries are exhausted, or after the consumer has decided the notice must not be applied | Retry budget closed; poison or invalid held for inspection | A person inspects. Redrive, repair, or close. Do not apply silently |

EIP Invalid Message Channel: the receiver moves the improper message to a special channel. EIP Dead Letter Channel: the messaging system moves a message it cannot or should not deliver. Poison is the operational name for a notice that will keep failing. Dead letter is the store.

Week 1 Day 3 already taught invalid versus dead letter on intake. Today adds poison, and puts all three on a path that can hold a slot and send a text.

Same identifier with a different payload is an incident. A silent skip would hide producer reuse or corruption. Retrying a poison notice spends the retry budget and can block later work.

A dead letter needs an owner, a reason, the original identity, the attempt count, and a decision to redrive, repair, or close. Inbox retention must outlast the producer's retry window, including a manual resend from a dead-letter path.

**Decision.** Keep invalid, poison, and dead letter as three records. Dead-letter a reused identifier with a different body.

**Refusal.** Refuse retrying a poison notice as if it were a transient fault. Refuse a silent drop.

**Evidence that would change the decision.** A later written fault policy that names different stores, with the same three meanings kept apart.

## 9. Receipt ladder

Industrial SMS and WhatsApp APIs distinguish several rungs. Each rung is a different fact.

| Rung | What it proves | What it leaves unproven |
| --- | --- | --- |
| Worker queued the send | The worker asked the partner | The partner accepted |
| Partner accepted the send | The partner took the request | The carrier or the handset has it |
| Carrier accepted | The carrier took the message | The handset received it |
| Handset delivered | The device received the text | The person read it |
| Read, where the channel offers one | The channel reported a read | The person acted |
| Undelivered or failed | The send did not complete | A later retry may still be in flight |

Today's lab compresses the worker's view to **accept versus reject**. Say that compression out loud. An accept on today's ladder is the partner's yes. Handset delivery is a later rung. Day 3 will time a later receipt.

SMS length remains an operational constraint. 3GPP TS 23.040: 140 octets; 160 GSM-7 characters; 70 UCS-2 characters; concatenated segments 153 GSM-7 or 67 UCS-2. An Arabic notice can exceed one segment while an English draft still looks short.

WhatsApp is a different contract. A template must be registered. A free-form reply is accepted only inside the session window. Public 24-hour language is industry background. The channel note in force is the rehearsal rule. An API accept is weaker than delivery. Delivery status arrives later.

The SMS partner sits outside the private cloud. Content that leaves is a disclosure. Civil identifiers, diagnoses, letter bodies, and planted markers stay out.

**Decision.** Handle today's accept and reject. Name the compression. Keep identifiers out.

**Refusal.** Refuse treating today's accept as handset delivery. Refuse pasting SMS text onto WhatsApp without a template.

**Evidence that would change the decision.** A later day that times the receipt, or a channel note that contracts WhatsApp.

## 10. Clock and grain

Kimball's grain declaration is the pivotal step: what one fact-table row represents. Declare the grain before quoting a figure. Atomic grain is the lowest level at which the business process captures data. Different grains belong in different tables.

A wait figure is a duration from a start and an end. The start can be referral submission, booking, first offered slot, or a convenient extract column. Those are different measurements. A median of specialty-day rows is a different grain from a median of referral rows. Name the grain and the clock before quoting the median.

Four timestamps are enough vocabulary this morning.

| Clock | Meaning |
| --- | --- |
| Event time | When the business fact happened |
| Ingestion time | When the consumer or engine received the notice |
| Processing time | When a row was written or a figure was computed |
| Extract time | When a mart snapshot was taken |

Apache Beam: event time is the timestamp on the data. Processing time is the clock of the system handling the data. The two diverge by lag, buffering, retries, and clock skew. Late data is a first-class case.

A mart can be useful and still be the wrong clock. The system of record holds the fact. Naming the clock is necessary. Agreement with the system of record is the later sentence that would let the figure become a measurement. Subscriptions come first. A tile cannot tell the worker which event to trust.

Day 3 will pin a case clock for tests. Day 2 names which clock a figure used, and which grain the figure describes. The wait figure stays a claim. The packet holds the Al-Waha figure and the date column.

**Decision.** Label mart reads with clock and grain. Keep the wait figure a claim.

**Refusal.** Refuse the tile as warehouse. Refuse promoting a named clock into a measured wait before the system of record agrees.

Primary pages: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/ and https://beam.apache.org/documentation/programming-guide/

## 11. Message residency

**Every stored copy is residency.** A zone is one of the three places the case already named. Residency is where a field may be stored and processed. A zone crossing is movement of data or control from one place to another.

Today's copies include:

- the raw webhook body
- the parsed event
- the inbox row
- the engine store
- the forwarded JSON
- the worker log and traces
- the SMS partner receipt
- the mart extract
- any backup of those stores

The frameworks page already says logs, traces, embeddings, backups, and vendor telemetry belong on the residency map. Translation, hashing, or JSON conversion leaves PHI in the zone that received it. A log line that keeps a payload the stored record was forbidden to keep is a second copy, and it needs its own row.

Write a crossing as a row: piece, zone it sits in, zone it talks to, fields that move, purpose, and what is refused. Al-Waha placements stay questions. The packet's zone page decides.

A FHIR full-resource notification is a disclosure even when the HTTP POST succeeds. An empty or id-only notification reduces disclosure and requires a follow-up read inside the allowed zone. Payload choice is a residency choice.

NIST SP 800-66 Rev. 2 and SDAIA's transfer regulation are background. Course laws stay fictional. The cluster's zone page is the rule in force.

**Decision.** Write every crossing. Put every stored copy on the residency map. Keep patient data off the public-cloud model.

**Refusal.** Refuse a sketch that draws one cloud and three unlabeled arrows. Refuse a letter, an HL7 payload, or a patient identifier on the public-cloud model.

## 12. FHIR Subscription, 2024–2026

As of this writing, HL7's FHIR home page states that **R5** (`5.0.0`) is the **current published** version. **R6** remains **unpublished**. Ballot drafts of R6 exist, including later 2026 ballots. A ballot is a draft for comment. HL7's R6 release plan still lists further ballots after those drafts. Publication of R6 is a later event. Do not treat a ballot URL as a hospital contract.

Hospitals in the field still commonly publish R4 or R4B. Read the hospital's CapabilityStatement or the day's notice. R5 being the current published FHIR release does not move a hospital onto R5. Day 1 already warned that a hospital's published version name and public FHIR release names are different facts. HL7 v2 is a third fact.

### R4 versus R5 Subscription

| | R4 | R5 |
| --- | --- | --- |
| Trigger | Query criteria as a search string | SubscriptionTopic |
| Channel example | rest-hook POST | rest-hook, websocket, email, message |
| Payload | Resource included, or omitted as a doorbell | `empty`, `id-only`, or `full-resource` |
| Lifecycle | Created, then notifications | `requested`, handshake, then `active`; heartbeats possible |
| Catch-up neighbour | History poll keeps updates and deletes | Topic notifications still need a documented recovery after downtime |

R4 criteria apply to the new value of a resource, so a deletion, or an update that no longer matches, may produce no notification. That limit is one reason a catch-up read still matters.

R5 asks systems to use the minimum payload consistent with the use case, and it names `id-only` as a common balance. **Payload is a disclosure.** An empty ping is a doorbell. A full-resource notification discloses the resource.

**HTTP success is not processed.** An R5 rest-hook example returns a success HTTP code when the endpoint accepts a handshake, a heartbeat, or an event notification. That code tells the FHIR server that the POST arrived. Fetching the resource, applying a business rule, and booking a slot are later facts.

An R4/B backport Implementation Guide exists so some earlier servers can offer topic-style subscriptions. Read the CapabilityStatement. Today's packet asks for the referral webhook and the engine feed. FHIR Subscription stays a comparison. Creating a Subscription the packet did not ask for is out of scope.

Three push shapes stay separate on a mixed estate. A platform webhook is the referral producer's HTTP callback. A FHIR rest-hook is a standards-based hospital push. An HL7 feed is unsolicited hospital messaging with acknowledgement, usually received by an engine. Yesterday's FHIR hospital does not decide today's hospital shape. The CapabilityStatement, the notice, or the engine contract decides.

R5 rest-hook handshake is itself a disclosure-and-receipt lesson. The server POSTs a handshake. The endpoint returns HTTP success. The subscription becomes `active`. Heartbeats may follow. None of those successes means a business worker has applied a resource. Write the hop receipt and the later processing as two sentences.

**Decision.** Follow each producer's published shape. Treat payload as disclosure. Treat HTTP success as a hop receipt.

**Refusal.** Refuse one adapter for every hospital. Refuse an R6 ballot as a published contract. Refuse treating HTTP success as processed.

Primary pages: https://hl7.org/fhir/ , https://hl7.org/fhir/R5/subscription.html , https://hl7.org/fhir/R5/subscriptions.html , https://hl7.org/fhir/R4/subscription.html , https://hl7.org/fhir/directory.html

## 13. Rimal lookup tables

These tables use invented Rimal facts from the morning chapter. They are a lookup for the parallel case. They are not Al-Waha answers.

### Feeds and owners

| Feed | Owner on the Rimal topics page | Live mode this morning | Leftover |
| --- | --- | --- | --- |
| `referral.submitted` | ClinicPost | Push, after subscription | Old poll, still listed, still returns rows |
| `session.cancelled` | Specialist hospital calendar | Event consumption | None named |
| Hospital messages | Two general hospitals, through the engine | HL7 feed with acknowledgement | None named |
| Document change feed | Document store | Live leftover | Written non-goal |

### Registry and sample

| Item | Rimal fact |
| --- | --- |
| Topic | `referral.submitted` |
| Version pin | 3 |
| Listed fields | event identifier, referral identifier, submitted-at, specialty |
| Unlisted sample key | `clinicpost_debug`, ignored |
| Listed fixture marker | dropped by policy |
| Compatibility | BACKWARD |
| Upgrade order if version 4 lists a new field | consumers first, then producers |

### Cancellation path

| Delivery | Worker behaviour |
| --- | --- |
| First `session.cancelled` with a replacement place | One hold, one SMS, stored that the patient was told |
| Same event identifier again | Stored row returned. Hold count stays at one. SMS count stays at one |
| Concurrent duplicate of that identifier | Uniqueness constraint. Stored row returned |
| SMS partner rejects | Hold released. Nothing booked. Cancelled session stays cancelled |
| Replacement flag false | Nothing booked. No SMS. A person calls |
| Same identifier, different cancelled-at | Dead-lettered as poison |
| Body fails the pinned schema | Recorded as invalid |

### Zones and copies

| Piece | Sits in | Talks to | Copy that also needs a row |
| --- | --- | --- | --- |
| Integration engine | hospital data-center zone | two general hospitals | engine store, forwarded JSON |
| Cancellation worker | private cloud | specialist calendar, SMS partner | inbox, worker log |
| Tower assistant | private cloud | public-cloud model | public content only |
| Webhook logs | private cloud | operations | raw body if retained |

### Mart

| Item | Rimal fact |
| --- | --- |
| Tile | median wait, 11 days, kept as a claim |
| Extract clock | `tile_export_date` |
| Grain | specialty-day median |
| Warehouse stamp | BayLedger 08:14 cancellation |
| Honest sentence | the tile is a mart read; warehouse and calendar hold operational facts; the extract clock is the open question |

### Channels

| Channel | Rimal rule this morning |
| --- | --- |
| SMS | Today's scored notice. Accept or reject. Short booking sentence. Arabic counted against UCS-2 |
| WhatsApp | Template required. Reply after the window rejected. Later channel task |
| Chat booking | Still waits. No live slot promised where the calendar cannot confirm one |

### Webhook verification on Rimal

| Step | Rimal handler |
| --- | --- |
| 1 | Read the raw ClinicPost body |
| 2 | Verify the signature on those bytes |
| 3 | Reject a stale attempt timestamp |
| 4 | Persist listed fields and the inbox marker keyed on the event identifier |
| 5 | Return `2xx` |
| 6 | Do slower work behind the acknowledgement |

### EIP names on the Rimal estate

| Rimal piece | EIP name |
| --- | --- |
| ClinicPost push | Event-Driven Consumer |
| Leftover ClinicPost poll | Polling Consumer |
| Topics-page topic | Message Channel |
| Integration engine | Message Translator |
| Inbox on cancellation | Idempotent Receiver |
| Schema-failed body | Invalid Message Channel |
| Reused identifier with a different body | Dead Letter Channel |
| Webhook log | Wire Tap |
| SMS partner hop | Message Endpoint |

## 14. Review questions

Answer from the morning chapter and this companion. Do not open the Al-Waha packet to answer these.

1. Why must signature verification use the raw body, and what does a parse-then-reserialize handler break?
2. Which identifier is the inbox key, and which timestamp is the freshness check?
3. What does a webhook `2xx` prove, and what does it leave unproven?
4. Under BACKWARD, FORWARD, and FULL, which side upgrades first?
5. Name the EIP pattern for the leftover poll, the inbox, and an unreadable notice.
6. Why can an outbox relay still publish twice, and why does that leave the inbox in place?
7. Why is a CDC row a storage fact?
8. How does an ADT notice differ from an SIU notice?
9. What status sentence belongs beside the MLLP wire habit after 2025-05-16?
10. How do invalid, poison, and dead letter differ?
11. Which rung of the receipt ladder does today's accept occupy?
12. Why must grain be named beside the clock?
13. Why is a webhook log a residency fact?
14. Why is R6 unpublished a different fact from R5 being the current published FHIR release?
15. Why is HTTP success on a rest-hook a weaker fact than processed?
16. On Rimal, which leftover feed stayed a non-goal, and why was "live" an insufficient reason to subscribe?

## 15. Transfer prompt

Take one live feed in your own organization. Write a one-page defense a colleague could check. Name the owner. Name the delivery mode. Name the bytes the signature covers, if the feed is a webhook. Name the inbox key. Name the acknowledgement. Name one stored copy and the zone that holds it. Name one leftover path that still answers. Name the clock and the grain of one figure a leader quotes from a mart. Keep patient data, secrets, and internal hostnames out of any shared prompt.

## 16. Further reading

- Stripe webhooks. https://docs.stripe.com/webhooks
- Standard Webhooks specification. https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md
- HTTP Semantics, RFC 9110. https://www.rfc-editor.org/rfc/rfc9110.html
- CloudEvents. https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md
- Confluent Schema Registry compatibility. https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html
- Martin Fowler, Tolerant Reader. https://martinfowler.com/bliki/TolerantReader.html
- HL7 Version 2. https://www.hl7.org/implement/standards/product_brief.cfm?product_id=185
- HL7 v2 acknowledgement. https://www.hl7.eu/HL7v2x/v26/std26/ch02.html
- HL7 MLLP brief, retired 2025-05-16. https://www.hl7.org/implement/standards/product_brief.cfm?product_id=55
- FHIR R5 home. https://hl7.org/fhir/
- FHIR R5 Subscription. https://hl7.org/fhir/R5/subscription.html
- FHIR R5 subscriptions framework. https://hl7.org/fhir/R5/subscriptions.html
- FHIR R4 Subscription. https://hl7.org/fhir/R4/subscription.html
- FHIR versions directory. https://hl7.org/fhir/directory.html
- Azure Idempotent Consumer. https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
- Azure transactional outbox. https://learn.microsoft.com/en-us/azure/architecture/databases/guide/transactional-out-box-cosmos
- EIP Dead Letter Channel. https://www.enterpriseintegrationpatterns.com/patterns/messaging/DeadLetterChannel.html
- EIP Invalid Message Channel. https://www.enterpriseintegrationpatterns.com/patterns/messaging/InvalidMessageChannel.html
- Kimball grain. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/
- Apache Beam programming guide. https://beam.apache.org/documentation/programming-guide/
- 3GPP TS 23.040. https://www.3gpp.org/ftp/Specs/archive/23_series/23.040/
- WhatsApp templates. https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview
- NIST SP 800-66 Rev. 2. https://csrc.nist.gov/pubs/sp/800/66/r2/final
- SDAIA transfer regulation. https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf

The morning chapter remains the lecture. The packet remains the lab. This companion is the defense you can reopen when a partner retries, a schema version moves, or a leader quotes a tile.
