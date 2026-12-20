# Day plan: Week 2 Day 2 — Feeds, clocks, and the systems that own the fact

**Target file:** `Lecture Notes/Week 02/Day 02.md`  
**Action this pass:** research and rewrite plan only. No files edited.  
**Current length:** 6,487 words (inside the book’s 4,000–6,500 band, at the ceiling).  
**Score:** **68 / 100**.

The chapter already has the required fifteen-part spine, a usable parallel case, spoiler-safe Al-Waha questions, and a clear integration-note bar. It teaches the day’s decisions at briefing depth. It does not yet teach them at the professional depth a mixed government cohort needs before a live feed morning. The rewrite should keep the spine, keep Rimal Care Network, keep every Al-Waha answer in the packet, and replace survey sentences in the technical foundations with working distinctions drawn from primary sources.

This plan names the four packet discoveries only as categories: the owner identifier, the extra field, the wait figure, and the correct date column. Those values stay in `Student_Copy`.

---

## 1. Score

### 1.1 Rubric

| Criterion | Weight | Current | Why this mark |
| --- | ---: | ---: | --- |
| Spine and writing-standard anatomy | 10 | 10 | All fifteen headings are present and in order. |
| Decision teaching (do, refuse, evidence that would change the decision) | 12 | 10 | Rules are usable. Several remain slogans because the mechanism under them is thin. |
| Technical depth on the ten requested topics | 25 | 12 | Each topic is named. Most stop at a definition and a failure mode. |
| Parallel-case worked example | 10 | 8 | Rimal is the right disguise. The HL7 morning is under-worked, and “order lines” blurs the demo. |
| Spoiler safety | 15 | 14 | The four packet answers are not named. “Order lines” and a few Al-Waha sentences sit close to lab wording. |
| Citations and further reading | 8 | 3 | Sources are summarized. No URLs. Several primary pages the rewrite needs are absent from `sources.md`. |
| Continuity with Week 1, Day 1, and Day 3 | 8 | 6 | Clock, FHIR, and receipt timing are mentioned. Ordering, FHIR Subscription, and SMS accept-versus-deliver are not carried forward. |
| Mixed-cohort definitions | 6 | 4 | Webhook, registry, and mart are defined. MLLP, ACK, rest-hook, UCS-2, and inbox are not. |
| Lab preparation without doing the lab | 6 | 1 | The lecture does not prepare file-order versus sequence-order, a listed field that policy still drops, or the leftover change feed as out of scope. |
| **Total** | **100** | **68** | Competent student-safe lecture. Not yet working professional depth. |

### 1.2 What the current chapter already does well

The vignette puts three disagreements on one Thursday: a green wait tile, a leftover poll after a published push, and a hospital feed that is still HL7. That is the right opening for competency 4, integrate with the systems the client actually runs.

The four-object mental model — producer, consumer, clock, zone — is the correct picture. The three meanings of “session” are correctly separated: clinic block, sign-in visit, WhatsApp window.

The decision rules already refuse the three tempting moves the objectives name: leftover poll as live path, dashboard tile as warehouse, second delivery as second cancellation.

The Al-Waha section asks questions and withholds the owner identifier, the extra field, the wait figure, and the date column. That matches the spoiler rule and the user’s instruction for this plan.

The artifact standard already asks for owner, delivery mode, trusted fields, replay, compensation, notice content, channel limits, zones, mart clock, non-goals, and open questions. That bar is the right one.

### 1.3 Score after a successful rewrite

A rewrite that follows this plan should land at **88–92 / 100**, still inside 6,200–6,500 words, still spoiler-safe, and still readable in the instructor’s first pass of vignette, mental model, decision rules, and parallel-case example. Depth belongs in section 7 and in a denser section 8, with repetition cut from sections 9–12.

---

## 2. Gap register

Gaps are ordered by teaching harm, not by heading number.

### G1. Webhook versus poll is a slogan, not a consumer design

The chapter correctly says a poll is consumer-initiated and a webhook is producer-initiated. It correctly says slow work belongs behind the endpoint. It does not yet teach:

- HTTP `POST` is not an idempotent method. RFC 9110 says a client should not automatically retry a non-idempotent request unless the resource’s semantics make the retry safe. A webhook producer that retries is behaving as designed. The consumer must make the `POST` safe by keying on a stable event identifier.
- A professional endpoint authenticates the caller, verifies a signature over the raw body, persists listed fields, and returns `2xx` quickly. Stripe’s webhook guidance is the industrial form of that habit: return success before the booking path runs; verify the signature on the unmodified body; treat a retry as a possible duplicate.
- Standard Webhooks separates the event identifier from the attempt timestamp. The event identifier stays the same across retries and is the idempotency key. The attempt timestamp changes on each retry and is the replay-attack control. The current chapter uses “replay” only for business redelivery. Students need both meanings, named apart.
- A leftover path on an OpenAPI page can still return rows. OpenAPI’s `deprecated` flag tells consumers to refrain. A path that is still listed and not marked deprecated is still a published operation. The live contract is the notice plus the registry plus the path the producer says is in force. “It still returns rows” is a weak reason to keep polling.
- FHIR R4 already published a polling alternative: history bundles. FHIR also published a push: Subscription. A hospital that can push and a hospital that can only be polled can sit in one cluster. The day’s referral platform is the push case. The lecture should say that a FHIR server’s history poll is a different leftover from a referral webhook, so students do not treat every hospital API as the same interaction style.

### G2. Schema registry is “ignore unknown keys,” without evolution law

The chapter correctly says the registry is the contract, a sample is an illustration, and an unlisted key is ignored. It does not yet teach:

- Ownership as a registry column, not a volume of complaint. CloudEvents requires `source` and `id` together to identify an event, and it allows a re-sent duplicate to keep the same `id`. The day’s topics page is a short form of that envelope: topic, version, owner, fields.
- Tolerant reader, in Fowler’s wording: take the fields you need, ignore the rest, keep one reader. Day 1 already taught ignore-unknown on FHIR. Day 2 is the same law on an event body.
- Compatibility modes from Confluent Schema Registry: BACKWARD (new consumer can read old data), FORWARD (old consumer can read new data), FULL (both), and the transitive forms that check every prior version. Default BACKWARD exists so a consumer can rewind a topic. The field engagement’s topics page may have no compatibility engine. The professional habit is the same: pin the version, ignore additions, fail or raise a gap when a required field the pinned version named is missing.
- JSON Schema’s `additionalProperties` default is open. A closed schema (`additionalProperties: false`) turns every future additive field into a break. A consumer schema should describe the subset the worker depends on.
- A listed field can still be omitted from the stored record when policy forbids keeping the value. Ignore-unknown and drop-by-policy are two rules. The current lecture mentions planted markers in the notice. It does not teach that a registry-listed field may still stay off the stored row.
- A needed field missing from the registry is a gap to raise, not a field to invent from the sample.

### G3. HL7 v2 is “a feed,” without ACK, MLLP, sequence, or message family

The chapter correctly says HL7 v2 is pipe-delimited hospital messaging, that an integration engine translates, and that an HL7 notice is a different feed from a referral event. It does not yet teach:

- Interaction style. HL7 v2 is unsolicited update with acknowledgement, not a conversational API and not a FHIR search. The sender emits. The receiver acknowledges. The rest of the estate consumes what the engine forwards.
- MLLP, the Minimal Lower Layer Protocol. HL7 International’s transport brief describes a minimal session framing over TCP. The wire form used throughout hospital interfaces is start-block, payload, end-block, carriage return. MLLP itself states that security is layered on top. A raw feed on a hospital socket is still hospital data.
- Application acknowledgement in original mode, HL7 v2 chapter 2: `AA` accept, `AE` error, `AR` reject. `MSA-2` echoes the inbound message control identifier (`MSH-10`). An `AA` means the receiving application processed the message. A TCP success is a different fact. Enhanced mode splits commit (`CA`/`CE`/`CR`) from later application acknowledgement. The FDE does not need to implement an ACK engine on this morning. The FDE does need to know that “the message arrived” and “the application accepted it” are two receipts.
- Sequence. HL7 defines a sequence-number protocol. Independently of that protocol, a file of forwarded rows can be read in file order or in sequence order, and those two reads can keep different rows. Arrival order is processing-side order. Sequence is producer-side order. The lecture currently says the demo prints “two order lines.” In the lab, “order lines” means the two printed demo sentences about order. In HL7, an order is an ORM/OMG family message. Those are different objects. The rewrite must separate them, without printing the lab’s demo sentences.
- Message families at recognition depth: ADT for admit/discharge/transfer, ORM/OMG for orders, ORU for results, SIU for scheduling. The current vignette says “order lines and admission notices.” A cancellation of a clinic session is a scheduling fact. An order line is a different clinical notice. Students who paste either into a prompt have already left the feed model.
- Local Z-segments and site mappings. An engine may forward a mapped form. Invent no field name the demo did not print. A mapping row is evidence that translation happened. It is not a field dictionary for the worker.
- Zone. Translation does not change residency. Parsed identifiers remain patient data.

### G4. FHIR Subscriptions are absent, and Day 1 already put FHIR in the cluster

Week 2 Day 1 taught FHIR as the private-cloud hospital’s record shape. Day 2 then meets two hospitals that still emit HL7. The current further-reading line says FHIR and HL7 v2 can coexist. It does not teach the push mechanism a FHIR server may offer.

Working distinctions the rewrite needs:

- FHIR R4 Subscription is query-criteria based. A rest-hook channel POSTs to a registered URL. The payload may be omitted, in which case the notification is an empty POST that tells the subscriber to re-query. R4 also documents history polling as the alternative that does not miss updates and deletes.
- FHIR R5 replaces query criteria with topic-based SubscriptionTopic, Subscription, and a notification Bundle. Channels include rest-hook, websocket, email, and message. A rest-hook starts as `requested`, becomes `active` after a handshake, and may send heartbeats. Content can be empty, id-only, or full resource.
- An empty ping is a doorbell. A full-resource notification is a disclosure. Payload choice is a residency choice.
- The day’s referral push is a platform webhook, not a FHIR Subscription. The day’s hospital feed is HL7 through an engine, not a FHIR rest-hook. Students who treat every push as “the FHIR subscription from yesterday’s hospital” will wire the wrong producer.

This topic belongs in the lecture because the user asked for it and because Day 1 created the FHIR expectation. It does not belong as a lab task. Today’s packet does not ask the student to create a FHIR Subscription.

### G5. WhatsApp is “template and window,” without the public 24-hour rule or the in-force packet rule

The chapter correctly separates WhatsApp from SMS and correctly separates the session window from yesterday’s sign-in. It does not yet teach:

- Meta’s published customer service window: when a WhatsApp user messages or calls the business, a 24-hour timer starts. A further user message resets it. While the window is open, free-form service messages may be sent. When it closes, only pre-approved template messages may be sent. Templates must be approved before send. Users must have opted in.
- Template categories on the public platform: marketing, utility, authentication. A cancellation notice is operational. Category choice is a channel-owner decision, not a product-manager preference.
- An API accept is not delivery. WhatsApp returns a message identifier; delivery status arrives later on a webhook. Day 3 will time receipts. Day 2 only needs the student to know that “the channel accepted the send” is not “the patient has the text.”
- The cluster’s channel note is the in-force rule for the engagement. Public 24-hour language is industry background. If the packet phrases the window as a reply rule, follow the packet. Do not invent a duration the packet did not print.
- Today’s scored patient notice is SMS. WhatsApp stays a later channel task unless the packet puts it in scope. The lecture already says this. It should add the reason: no registered template, no promise.

### G6. SMS constraints are accept/reject only

The chapter correctly says today’s receipt is the partner’s yes or no, and that timing the receipt is Day 3. It does not yet teach the constraints that make SMS a different contract from WhatsApp and from a console message:

- 3GPP TS 23.040: one short message carries 140 octets. GSM 7-bit default alphabet yields 160 characters. UCS-2, used for Arabic and other non-GSM alphabets, yields 70 characters. Concatenation consumes header space: 153 GSM-7 characters or 67 UCS-2 characters per segment.
- A bilingual Saudi notice can silently become two segments, or can lose characters if the sender assumed Latin length. The professional habit is to write a short booking sentence, not a letter.
- Partner statuses in industrial SMS APIs distinguish queued, sent to carrier, delivered to handset, undelivered, and failed. The day’s lab compresses this to accept versus reject. The lecture should say that compression out loud, so students do not treat today’s empty-body reject as the whole delivery lifecycle.
- The SMS partner sits outside the private cloud. Content that leaves is a disclosure. Civil identifiers, diagnoses, and letter bodies stay out. A ten-digit civil number in a text is a failed notice even if the booking words are present.
- Opt-in, sender identity, and local telecom rules exist in the real world. The lecture may mention them as background. It must not invent Al-Waha sender IDs or legal conclusions.

### G7. Idempotent replay is “return the stored row,” without the store, the race, or the poison key

The chapter correctly says at-least-once is the usual bus behavior, exactly-once delivery is a marketing phrase, and a second delivery of the same event identifier returns the stored outcome. Week 1 Day 3 already taught this on intake. Day 2 puts the same law on a path that can hold a slot and send a text. The missing professional depth:

- Azure’s Idempotent Consumer pattern: keep a record of processed identifiers; skip duplicates; return the prior outcome. Exactly-once delivery across a distributed system is impractical because the broker cannot control side effects in external systems. At-least-once plus an idempotent consumer is effectively-once processing.
- AWS SQS standard queues document at-least-once delivery and tell designers to make consumers idempotent. FIFO deduplication is a broker feature with a time window. Broker deduplication does not replace consumer logic.
- The deduplication key must survive redelivery. Use the producer’s event identifier. Do not key on receive time, delivery attempt, or a broker-generated transport id that changes.
- Check-then-act has a race. Two concurrent deliveries can both see “not yet processed.” A uniqueness constraint on the event identifier is the arbiter. The inbox row and the business effect belong in one atomic commit where the store allows it.
- Same identifier with different payload is an incident, not a silent skip. Dead-letter the mismatch.
- Compensation is a later business action, not a database rollback. A rejected text after a hold releases the hold. The cancelled session stays cancelled.
- No replacement place: book nothing, send no text that implies a new time, escalate to a person.
- Notify after the business fact is held. A cheerful false notice is an operational lie.
- Retention of the inbox must outlast the producer’s retry window. Stripe retries live webhook delivery for up to three days. A dedupe table that forgets after an hour will book again on a late retry.

### G8. Mart versus system of record is correctly framed and thinly sourced

The frameworks page already says: system of record beats a dashboard; a mart can be useful and still be the wrong clock. Week 1 Day 2 already taught that a wait chart must name its start column, and that the Al-Waha wait figure stays a claim. Day 2 rereads the mart after feeds arrive. The current chapter restates the frame. It does not yet teach:

- Kimball’s split: operational systems of record put data in, one transaction at a time; analytic stores get data out, across many rows. A mart is a subset of the warehouse presentation area for one business process. A copy of an operational table on another server is not yet a mart, and it is not the system of record for a booking.
- Grain. A wait figure is a duration derived from a start and an end. If the start is a convenient extract column, the duration is a different measurement from a duration that starts at referral submission, at booking, or at first offered slot. Name the grain and the clock before quoting the median.
- Late-arriving facts. A warehouse scan stamped this morning can be absent from last night’s extract. The warehouse terminal and the tower tile can both be “right” about different clocks and still disagree.
- The lecture must keep the wait figure as a claim after the extract is read. Naming the clock is necessary and still not sufficient. The system of record and the named clock must agree before the figure is treated as measured.
- Sequence: subscriptions before mart use. A tile cannot tell the worker which event to trust.

### G9. Event time versus processing time is named and not operated

The chapter defines event time as when the fact happened and processing time as when a system recorded it. It does not yet teach the operator’s version:

- Apache Beam: event time is the timestamp on the element; processing time is the clock of the system handling it; data need not arrive in event order. A watermark is the system’s estimate that earlier event-time data has arrived. Late data is a first-class case.
- Three clocks often appear on one notice: occurred-at (event time), received-at (ingestion), written-at (processing). A mart that starts a wait on written-at is using processing time. A calendar that cancelled a session at 08:14 event time can still show live on a dashboard whose extract ran earlier, or whose extract used a different column.
- File order is a processing-side accident of how rows were appended. Sequence order is a producer-side claim about succession. When those two disagree, the integration note names both reads and refuses to invent a field dictionary from either.
- Day 3 will pin a case clock for tests. Day 2 only needs the student to name which clock a figure used. Do not import Day 3’s receipt-due interval into today’s lecture.

### G10. Zone crossing is a three-place sketch without a crossing table

The chapter correctly names hospital data centers, the private cloud, and the public-cloud model. It correctly says patient identifiers stay off the public model. It does not yet teach a crossing as a written row:

- Piece, zone it sits in, zone it talks to, fields that move, purpose, and what is refused.
- Hospital feed into the integration engine: hospital zone to hospital zone, or hospital zone to the engine’s allowed place. The packet’s zone page decides. The lecture must not place Al-Waha pieces.
- Cancellation worker for a private-cloud hospital: private cloud, where that hospital’s operational work is allowed.
- Private-cloud worker to SMS partner: a crossing that leaves the cluster. Minimum necessary content.
- Any path that would send a letter, an HL7 payload, or a patient identifier to the public-cloud model: refused.
- Logs, traces, webhook bodies, engine copies, and partner receipts are stores. Frameworks already say the prompt is not the only copy.
- HIPAA transmission-security language and NIST SP 800-66 Rev. 2 are US teaching background: identify every pathway by which protected information is transmitted. SDAIA’s transfer regulation is Saudi public background: transfer outside the Kingdom is a controlled act. Course laws stay fictional. Neither source is legal advice. The cluster’s zone page is the rule in force for the rehearsal.

### G11. Lab-adjacent professional ideas the lecture currently leaves to discovery shock

These can be taught as general habits without naming packet answers:

- A watermarked sample stays out of `work/`, out of prompts, and out of tickets. Week 1 already taught this. Day 2’s webhook fixture is another watermarked file.
- A change-data feed may exist in the estate and still be out of today’s check. Out of scope is a written non-goal.
- Patient-visible words and stored operational states can differ. The patient may be told the session moved. The worker may store that the patient was notified. The lecture currently mentions both ideas without making the split a named teaching point.
- Booking from chat still waits. A live slot the interface cannot confirm stays unpromised. The enterprise architect’s standing refusal belongs in judgment, without turning the lecture into the lab.

### G12. Further reading, glossary, and sources are behind the chapter

`Lecture Notes/glossary.md` has no entries for webhook, poll, schema registry, mart, HL7, MLLP, ACK, WhatsApp session window, event time, processing time, or zone crossing. `sources.md` mentions HL7 v2 as a feed and FHIR versioning, and it does not list MLLP, FHIR Subscription, WhatsApp, SMS length, CloudEvents, Standard Webhooks, Kimball, or Beam. The chapter’s further reading has no URLs. The citation rule asks for summaries of primary pages. The rewrite should add URLs in further reading, and a later back-matter pass should add glossary and sources rows. This research pass does not edit those files.

### G13. Length and reading time

The chapter is already 6,487 words. `00-how-to-use.md` asks students to aim for twenty to thirty minutes, with vignette, mental model, decision rules, and parallel-case example first. The rewrite must deepen by replacement. Adding 1,500 words of standards prose would break both the length band and the morning reading contract.

### G14. Mild accuracy and spoiler-adjacent wording

- “Order lines” in the vignette and in the worked example can be read as HL7 ORM messages. Prefer “hospital messages” or “scheduling and order notices,” and keep the demo as evidence of arrival without field names.
- Section 10 currently says “Treat a dashboard date as an open clock question until the packet names it.” That sentence is safe. It must stay safe. Do not add the column name.
- Parallel-case “eleven days” is allowed. Al-Waha wait figures are not.
- Parallel-case extra keys are allowed. The Al-Waha extra field name is not.

---

## 3. Research findings by requested topic

Each subsection is the professional content the rewrite should be able to teach, compressed to lecture scale. Primary URLs sit in section 6.

### 3.1 Webhook versus poll

A **poll** is a read the consumer starts. The consumer chooses the interval. Delay is at least that interval. Empty polls spend quota. Ownership is blurry: the consumer looks busy, and the producer never has to prove it sent anything. Polling remains honest when the producer cannot push, when the contract in force still names the poll as the live path, or when a catch-up read is required after a missed push. FHIR R4 documents history polling as a way to avoid missed updates. That is a catch-up tool. It is a poor live intake once a push exists.

A **webhook** is an HTTP callback the producer starts. The consumer registers a URL. The producer POSTs when the business fact happens. The consumer’s job changes: authenticate, verify, persist, acknowledge quickly, process behind the acknowledgement. A webhook handler that holds a slot, sends a text, and writes a mart row before answering will time out. The producer will retry. The retry is the producer doing its job.

RFC 9110 classifies POST as neither safe nor idempotent. Repeating a POST can create a second effect. Webhook delivery therefore depends on consumer idempotency, not on HTTP method semantics.

Industrial webhook practice, as Stripe documents it: register an HTTPS endpoint; verify a signature over the raw body; reject a stale attempt timestamp; return `2xx` before complex work; expect retries with backoff; log event identifiers and skip duplicates; do not trust arrival order. Standard Webhooks adds a portable header set: message identifier, timestamp, signature. The identifier is stable across retries. The timestamp is not.

A **subscription** is the registration. Until it exists, a sketched handler is a whiteboard. A leftover poll that still returns rows is a leftover. Document it as leftover. Switch the live path when the producer has published the push.

OpenAPI can list both paths. The `deprecated` flag is a hint. The day’s notice is the live contract. A junior engineer who keeps the familiar loop because the loop still works has chosen habit over the published path.

Catch-up remains a design question after the switch. A consumer that was down during a push needs a documented recovery: producer retry, a replay API, or a bounded poll used only as catch-up. The lecture can name that question. The day’s lab does not require building catch-up.

### 3.2 Schema registry

A **schema registry** is the published contract of topics, versions, owners, and fields. In a Kafka estate it is often Confluent Schema Registry, with compatibility checks at register time. On this engagement it is a short topics page. The habit does not change with the product.

The consumer stores listed fields. The consumer ignores unlisted keys. The consumer does not reject the event merely because an extra key arrived, unless the contract in force says to fail closed. Today’s professional default, matching Day 1, is tolerant read of additions and a raised gap when a needed listed field is missing.

Fowler’s Tolerant Reader: be liberal in what you accept, conservative in what you emit; take what you need; ignore the rest; keep one reader. The robustness principle has a known failure mode if the receiver is liberal about malformed required data. The lecture should keep the Day 1 pair: ignore unknown fields; fail when a required field the current contract still names is missing.

Confluent compatibility, taught as industrial vocabulary rather than as a lab product:

- BACKWARD: a consumer on the new schema can read data written with the previous schema. Adding optional fields and removing fields are typical. Default in Confluent, because consumers may rewind.
- FORWARD: data written with the new schema can be read by a consumer on the previous schema.
- FULL: both directions.
- TRANSITIVE variants check every prior version, not only the last.
- NONE disables checks.

JSON Schema compatibility in that ecosystem depends on whether consumers are assumed to ignore unknown properties. An open content model matches a tolerant reader. A closed model makes every addition a break.

The registry also names the **owner**. Ownership answers who may emit the topic and who is called when the topic goes silent. An integration note that lists topics without owners is a catalogue of pipes.

Version pin: the consumer records the registry version it was built against. A later additive version can be adopted after a read. A removed required field is a version change, the same habit Day 1 taught on FHIR.

Sample payloads illustrate. They do not amend the registry. Debug keys, producer experiments, and planted markers can appear in a sample. Store what the registry lists, then apply policy about what the stored record may keep.

### 3.3 HL7 v2 ACK and MLLP as a feed

HL7 International describes Version 2 as the widely implemented clinical messaging standard: trigger events, messages, segments, fields, typically pipe-delimited. Version 2 continues beside FHIR. A cluster can run both. Day 1’s FHIR hospital and Day 2’s HL7 hospitals are that coexistence.

The interaction style is a **feed**. Messages arrive because something happened on the ward, in scheduling, or in orders. The receiving side is expected to acknowledge. Original-mode acknowledgement, HL7 v2 chapter 2:

- Validate message type, version, and processing identifier. Failure yields `AR`.
- Pass to the receiving application. Success yields `AA`. Application error yields `AE`. Failure unrelated to content, such as system down, yields `AR`.
- `MSA-2` carries the inbound `MSH-10` control identifier so the sender can match acknowledgement to message.

`AA` is an application receipt. It is not a clinical interpretation, and it is not a referral-submitted event. `AE` may justify a later resend after repair. `AR` of an unchanged message will fail again.

Enhanced mode can split “accepted into safe storage” (`CA`/`CE`/`CR`) from later application acknowledgement. Many live interfaces still run original mode. The FDE asks which mode the engine uses. The FDE does not invent a mode.

**MLLP** frames HL7 on TCP. HL7 International’s MLLP transport brief calls it a minimal session-layer framing and states that security must be layered on top. Hospital practice wraps each message so a TCP stream can be split into messages. The integration engine is the usual receiver on the estate side. The conversational assistant is not an MLLP listener.

Sequence and order: a producer may stamp a sequence. A file of forwarded rows may be stored in arrival order. Those orders can disagree. The professional response is to name both reads, keep the engine as translator, and invent no field names from a demo that printed none.

Message families the cohort should recognize without parsing homework:

- ADT: admit, discharge, transfer, registration.
- ORM / OMG: orders.
- ORU: results.
- SIU: scheduling, including session changes.

A scheduling notice and a referral-submitted event can describe related access work and still have different owners. Keep the feeds separate.

Z-segments and local codes are site negotiations. HL7 itself says the standard provides a framework for negotiating what is not in the standard. A demo mapping is evidence of local translation. It is not permission to invent a dictionary.

Zone: MLLP payloads, engine stores, and forwarded JSON remain hospital or private-cloud data according to the zone page. Parsing is not de-identification.

### 3.4 FHIR Subscriptions

FHIR Subscriptions are the standards-based push beside FHIR REST search and history poll.

R4: a Subscription names criteria as a search string, a channel, and an endpoint. rest-hook POSTs to the URL. Payload may be the resource or omitted. An omitted payload is a doorbell; the subscriber re-queries. History polling remains the documented alternative when the client cannot receive a push or cannot miss deletes.

R5: topic-based. SubscriptionTopic defines the event. Subscription binds topic, filters, channel, endpoint, and content level (`empty`, `id-only`, `full-resource`). rest-hook handshake activates the subscription. Heartbeats prove the channel is alive. Notification Bundles carry status and optional payload.

R4/B backport exists so some R4 servers can offer topic-style subscriptions. A cluster may be on any of these. The FDE reads the hospital’s CapabilityStatement or the day’s notice. The FDE does not assume R5 because a blog used the word “topic.”

Security: rest-hook needs TLS, endpoint authentication, and a payload decision. Full-resource notifications move PHI to the subscriber. Empty or id-only notifications reduce disclosure and require a follow-up read inside the allowed zone.

Day 2 teaching use: show that “push” has several industrial shapes — platform webhook, FHIR rest-hook, HL7 feed with ACK — and that the producer’s published shape decides. Today’s referral intake follows the referral platform’s published push. Today’s hospital messages follow the engine. FHIR Subscription is the comparison that stops a student from forcing one shape onto every producer.

### 3.5 WhatsApp 24-hour window

Meta’s WhatsApp Business documentation defines a customer service window: a 24-hour timer that starts when the user messages or calls the business, and that resets if the user messages or calls again. Inside the window, free-form service messages may be sent. Outside the window, only approved templates may be sent. Templates are reviewed. Unapproved templates cannot be sent. Opt-in is required.

The current lecture says “session window” without the public duration. That is spoiler-safe relative to a packet that may not print “24.” The rewrite should teach the public 24-hour rule as industry background, then say the channel note in force decides the engagement. If the packet says a reply after the window is rejected, follow that sentence. Do not invent a cluster duration.

Templates versus free-form is the product trap. A manager who asks for “the same text on WhatsApp” has skipped registration, category, opt-in, and window. Today’s scored notice remains SMS. WhatsApp waits.

Delivery: Cloud API accept returns a message id. Status webhooks later say sent, delivered, read, or failed. Day 2 does not time that path. Day 3 owns receipt clocks.

Three sessions remain distinct: clinic session, sign-in session, WhatsApp window.

### 3.6 SMS constraints

SMS is a carrier text with a hard payload budget. 3GPP TS 23.040 and ETSI’s SMS testing guidance:

- 140 octets user data per short message.
- 160 characters in GSM 7-bit default alphabet.
- 70 characters in UCS-2, the usual encoding for Arabic.
- Concatenated messages use a header, leaving 153 GSM-7 or 67 UCS-2 characters per segment.

A patient-access notice in Arabic can exceed one segment while the English draft still looks short. Write one booking sentence. Do not paste a letter.

Industrial delivery states separate API accept, carrier accept, handset delivery, and failure. The day’s partner compresses the worker’s view to accept or reject. Compensation follows reject. Timing of a later receipt is Day 3.

The partner is outside the private cloud. The text may name a booking reference and a next step. Civil identifiers, diagnoses, letter bodies, and planted markers stay out.

WhatsApp is not “SMS with a nicer app.” Different registration, different window, different payload rules, different delivery webhooks.

### 3.7 Idempotent replay

**Idempotency:** doing the same logical operation twice has the same effect as doing it once. The glossary already holds this. Day 2 applies it where the side effects are a hold, a booking count, and a text.

Delivery reality: producers retry when acknowledgements are slow or lost. Brokers redeliver when consumers crash after work and before ack. Standard queues document duplicates. Webhook platforms document duplicates. HL7 senders resend when ACK is missing or `AE`.

Consumer design:

1. Extract a stable event identifier from the producer.
2. Look up the inbox.
3. If present, return the stored outcome. Hold no second slot. Send no second text.
4. If absent, apply the business path and record identifier plus outcome atomically.
5. Enforce uniqueness in the store so concurrent duplicates cannot both apply.

Key choice: producer event id, or CloudEvents `source` + `id`. Not receive timestamp. Not attempt number. Not a correlation id shared by many events.

Same id, different body: dead-letter and alert. Silent skip would hide producer reuse or corruption.

Inbox retention: longer than the producer’s retry window, including manual resend from a dead-letter path.

Side effects outside the transaction, such as SMS: record in-progress, send, record outcome. On replay, a completed row skips the send. An in-progress row needs reconciliation, not a second send.

Cancellation path, four outcomes the lecture already sketches and should keep:

- Replacement place exists, text accepted: one hold or booking, one text, stored notified.
- Same event identifier again: stored row, counts unchanged.
- Text rejected: hold released, nothing booked, stored compensated.
- No replacement place: nothing booked, no false text, stored escalated, a person calls.

Compensation undoes a partial business effect. It does not un-cancel the clinic session.

Week 1 intake already refused a second approval on replay. Day 2 is the same law with a patient-visible side effect. A worker that is not idempotent punishes the patient for the partner’s retry.

### 3.8 Mart versus system of record

Kimball: operational systems of record capture transactions. Users of those systems turn the wheels. Users of a warehouse watch the wheels. A mart is a subset of the presentation area, usually one business process, conformed to the enterprise bus. A dashboard reads a prepared extract. The extract can lag, aggregate, and start a duration on a convenient column.

Course frame, already on the frameworks page: the system of record holds the fact. A number on a slide is not that system. Name the clock before trusting the figure.

Day 2 application:

- Warehouse scan time lives in the warehouse system.
- Referral submission lives in the referral platform that owns the event.
- Clinic-session cancellation lives in the hospital calendar that owns the cancellation.
- The wait tile lives in a mart or dashboard read.

Leaders will keep quoting the tile. The FDE labels it as a mart read, names the clock, and keeps the figure as a claim until the system of record and that clock agree. Week 1 already marked the published wait as unfinished. Day 2 does not reopen that argument by promoting the tile.

Subscriptions come first. A sprint that polishes the tile while intake still polls has sequenced the work backwards.

### 3.9 Event time versus processing time

Beam’s definitions are the cleanest public teaching source. Event time is on the data. Processing time is on the machine that handles the data. The two diverge by lag, buffering, retries, and clock skew. Data can arrive out of event order.

For this morning, four timestamps are enough vocabulary:

- **Event time:** when the business fact happened, often an occurred-at field.
- **Ingestion time:** when the consumer or engine received the notice.
- **Processing time:** when a row was written or a figure was computed.
- **Extract time:** when a mart snapshot was taken.

A wait that starts at event time is a different wait from a wait that starts at processing time or at a booking-side date the extract writer found easy. Week 1 Day 2 already said a wait chart must name its start column. Day 2 rereads the extract and labels that clock. The lecture must not name the Al-Waha column.

Ordering: sequence is a producer claim. File order is a storage accident. Processing-time order is a third order. When they disagree, write the disagreement down. Do not “fix” it by inventing fields.

Late events: a cancellation that arrives after the dashboard refresh can leave a live tile and a cancelled session both visible. That disagreement is a clock-and-lag problem. It is evidence for naming clocks. It is not evidence that the warehouse is wrong.

Day 3’s case clock is a test pin. Keep it out of today’s definitions except as a bridge sentence: tomorrow the receipt follows a pinned clock.

### 3.10 Zone crossing

A **zone** is one of the three places the case already named. **Residency** is where a field may be stored and processed. A **zone crossing** is movement of data or control from one place to another.

Write a crossing table:

| Piece | Sits in | Talks to | Fields that move | Allowed? |
| --- | --- | --- | --- | --- |
| Integration engine | (packet) | hospital feed | hospital messages | packet decides |
| Cancellation worker | (packet) | calendar events, SMS partner | operational booking fields; notice text | packet decides |
| Public-cloud model | public | assistant | public content only | patient data refused |

The lecture may show this shape with Rimal names. Al-Waha placements stay questions.

Crossings that always deserve a row:

- Hospital HL7 into the engine.
- Engine output into a private-cloud consumer, if the zone page allows that hop.
- Worker to SMS or WhatsApp partner.
- Any proposed hop to the public-cloud model.
- Logs and traces that copy payload fields.

Minimum necessary: a notice carries what the patient needs to act. Translation, hashing, or JSON conversion does not make PHI public.

Background, labeled as background: NIST SP 800-66 Rev. 2 on transmission security and pathway inventory; SDAIA transfer regulation on sending personal data outside the Kingdom. The rehearsal rule is the cluster zone page.

---

## 4. Section-by-section rewrite plan

Keep the fifteen headings. Keep Rimal Care Network. Keep Al-Waha as questions. Target 6,200–6,500 words.

### Section 1. Field vignette

Keep Thursday, the green tile, BayLedger, ClinicPost, HL7, SMS beside WhatsApp, and the double cancellation. Change “order lines and admission notices” to hospital messages that include scheduling and orders, so SIU and ORM are not collapsed. Add one sentence that the HL7 receiver is expected to acknowledge, and that the tower never sees that ACK. Keep eleven days as the parallel-case tile. Do not import Al-Waha figures.

### Section 2. Why this day exists

Keep competency 4 and the Week 1 / Day 1 / Day 3 bridges. Add one paragraph: Week 2 Day 5 will meet a scheduler that only drops a nightly file; today’s push-versus-poll habit is what makes that later leftover readable. Add one sentence: Day 1 taught FHIR ignore-unknown; today the same consumer law applies to event bodies.

### Section 3. Learning objectives

Keep the eight objectives. Add three without turning the list into a syllabus dump:

9. Distinguish platform webhook, FHIR Subscription rest-hook, and HL7 feed with acknowledgement as three push shapes.
10. Name event time, ingestion time, and processing time on one notice, and refuse file order as a silent substitute for sequence.
11. Write a zone-crossing row that names piece, places, and fields that move.

Keep the three refusals.

### Section 4. Prerequisites

Keep Week 1 and Day 1 facts. Add: Week 1 Day 2 already marked the wait figure as a claim and asked for the start column; today the extract is read again and labeled. Add: Day 3 will time the SMS receipt; today accept and reject are enough. Keep the spoiler sentence that the packet holds the owner identifier, the extra field, the wait figure, and the date column.

### Section 5. Mental model

Keep producer, consumer, clock, zone, the pipe diagram, and the three sessions. Add a fifth object: **acknowledgement**. A webhook `2xx`, an HL7 `AA`, and an SMS accept are three receipts. None of them is the business fact itself. Add a sixth: **order**. Sequence, file order, and processing order can disagree.

### Section 6. Decision rules

Keep the current rules. Sharpen:

- Subscribe to the published push; document leftover poll; use poll for catch-up only when the contract says so.
- Authenticate the webhook; persist; return quickly; process behind the ack.
- Trust the registry; ignore unlisted keys; drop listed values that policy forbids keeping; raise a gap if a needed field is unlisted.
- Treat HL7 as a feed through the engine; invent no field names; keep referral ownership separate.
- Key replay on the producer event identifier; uniqueness in the store; same id and different body is an incident.
- Label mart reads with clock and grain; keep the wait figure a claim.
- Write every crossing.
- Sequence subscriptions before mart use.
- Keep identifiers and letters out of notices and out of watermarked samples in `work/`.

### Section 7. Technical foundations

This is the rewrite’s center. Replace the current seven subsections with ten shorter, denser ones matching the research topics. Each subsection: definition, decision, failure if ignored, one primary source named. No lab commands. No packet answers.

Suggested subsection list:

1. Webhook and poll, including POST retry and leftover OpenAPI paths.  
2. Subscription, authentication, fast `2xx`, event id versus attempt timestamp.  
3. Schema registry, owner, version pin, tolerant reader, compatibility vocabulary.  
4. HL7 v2 as feed: segments, families, MLLP, ACK `AA`/`AE`/`AR`, sequence versus file order, engine.  
5. FHIR Subscription as comparison: R4 rest-hook and history poll; R5 topics; payload as disclosure.  
6. SMS constraints and today’s accept/reject compression.  
7. WhatsApp template, opt-in, public 24-hour window, in-force channel note.  
8. Idempotent replay, inbox, compensation, no-place path.  
9. System of record, mart, grain, event time versus processing time, late arrival.  
10. Zone crossing table, partner disclosure, public model refusal.

Keep mixed-cohort definitions on first use. Keep healthcare language operational. No care protocols.

### Section 8. Worked example on Rimal

Keep the morning sequence: contracts, sprint order, subscribe, consume four cancellation deliveries, place pieces, write notice and mart label, list refusals. Deepen three beats:

- ClinicPost: leftover read path still listed; subscription path published; sample contains listed fields plus one extra key; extra key ignored.
- HL7: engine receives hospital messages; demo prints arrival evidence and no field dictionary; file order and sequence order are named as two reads; no invented fields.
- Clocks: BayLedger stamp versus tower tile; mart labeled as read; eleven days stays a claim.

Add a crossing table with Rimal placements. Keep WhatsApp as later because template and window are unread or unmet. Keep booking-from-chat waiting if that parallel case uses the same non-goal; Rimal may say the tower does not promise a live slot the calendar cannot confirm.

### Section 9. Judgment under client constraints

Keep leaders quoting tiles, leftover paths, partner retries, channel politics, zones, later files, disclosure, and clinical safety. Add: a FHIR hospital and an HL7 hospital can share a cluster; do not force one adapter. Add: Arabic SMS length is an operational constraint, not a copywriting preference. Add: public WhatsApp 24-hour language yields to the channel note in force.

### Section 10. How this appears in Al-Waha

Keep questions only. Keep already-released facts: three hospitals, diabetes and eye center, PHCs, Week 1 intake from referral submitted, Week 1 wait-clock problem, Day 1 sign-in, booking from chat waits, HL7 through the engine, WhatsApp beside SMS, mart wait as claim.

Do not name the owner identifier, the extra field, the wait figure, or the date column. Do not name facility placement answers. Ask where the engine and the worker sit; do not answer.

Add questions the current list lacks, still without answers:

- If a hospital offers FHIR Subscription and another still emits HL7, which published shape does each feed follow?
- Which acknowledgement tells you the engine accepted a hospital message, and which acknowledgement tells you the SMS partner accepted a text?
- If file order and sequence order disagree on the engine sample, what do you refuse to invent?
- Which listed field might policy still keep off the stored record?
- Which leftover feed is out of today’s check?

### Section 11. Failure modes

Keep the current ten. Add:

- The unsigned webhook.
- The handler that books before it answers.
- The ACK-blind HL7 reader.
- The FHIR-shaped adapter on an HL7 feed.
- The inbox keyed on receive time.
- The Arabic text written to a Latin length budget.
- The crossing table that omits the SMS partner.

Keep failure modes generic. Do not describe the day’s hidden trap in Al-Waha clothing.

### Section 12. Field checklist

Keep the current ticks. Add ticks for webhook authentication, fast acknowledgement, registry version pin, HL7 ACK as engine evidence, sequence versus file order named, FHIR versus HL7 shapes not conflated, SMS length and encoding considered, WhatsApp template approved before promise, inbox uniqueness, same-id different-body dead letter, mart grain named, crossing table complete, watermarked sample kept out of `work/`.

### Section 13. Artifact standard

Keep the integration-note bar. Allow the packet to split pages. Add must-contain items: registry version pin; acknowledgement expected on each feed; inbox key; crossing rows; non-goal for out-of-scope feeds and for WhatsApp if not contracted. Keep must-not-claim list. Add: must not claim that file order is sequence, that an HL7 `AA` is a referral event, or that an SMS accept is handset delivery.

### Section 14. Bridge into Student_Copy

Keep the path, the drop, the sequence, booking waiting, Solution_Copy closed, `problem_simulation/build` closed. Do not add lab commands. Do not name packet answers. Repeat that the packet holds the owner identifier, the extra field, the wait figure, and the date column.

### Section 15. Review, transfer, further reading

Keep eight review questions; add two: what an HL7 `AA` proves, and why a FHIR rest-hook with empty payload is still a push. Keep the transfer prompt; add “name the acknowledgement” and “name the crossing.” Replace further reading with URL-bearing primary pages from section 6, still summarized, never pasted.

### Cross-cutting rewrite constraints

- Professional textbook English. No “simply” or “just.”
- Affirmative teaching. State the live path, the trusted fields, the named clock.
- Parallel case may be worked in full. Al-Waha may not.
- No lab commands, paste blocks, check strings, watermarks, or gold labels.
- No invented Al-Waha counts or measurements.
- Depth rule: every technical subsection ends in a decision, a refusal, and the evidence that would change the decision.
- Stay inside 6,500 words by cutting repeated refusals in sections 9–12.

---

## 5. Spoilers

### 5.1 Must not appear in the rewritten chapter or in instructor slides cut from it

The user named four packet answers. This plan follows that instruction.

| Category | Rule |
| --- | --- |
| Owner identifier | Do not name who owns the referral-submitted topic on Al-Waha. Ask the question. The registry cell is the lab’s discovery. |
| Extra field | Do not name the unlisted key on the Al-Waha webhook sample. Teach ignore-unlisted as the rule. |
| Wait figure | Do not print the Al-Waha wait number. Keep the figure a claim. Parallel-case eleven days may stay. |
| Correct date column | Do not name the Al-Waha date column. Ask which clock the mart uses. Week 1 already found a clock problem; Day 2 still withholds the column name in the lecture. |

### 5.2 Also keep out, from the writing standard and the lab

- Check strings and failure lines.
- Lab commands, including the HL7 demo command and its printed sentences.
- Paste blocks and replacement file contents.
- Watermark values.
- National identifiers.
- `Solution_Copy` sentences.
- Later-day facts: Day 3 receipt-due interval, Day 4 deploy URL, Day 5 nightly-file change as a solved sequence.
- Al-Waha zone answers for the engine and the worker. Ask. Do not place.
- The four patient-visible state sentences as gold rows.
- The SMS gold sentence.

### 5.3 Allowed in the lecture

- Public standard names: HL7 v2, MLLP, ACK, FHIR Subscription, OpenAPI, CloudEvents, WhatsApp 24-hour window as industry background.
- Parallel-case names, fields, and the eleven-day tile.
- Already-released Al-Waha facts from the case, Week 1, Day 1, and Day 2 `00-background.md` at the level that page already uses: feeds arrive, webhook exists, HL7 through the engine, WhatsApp beside SMS, mart remains a claim.
- Questions that send the student to the registry, the specs, the channel notes, and the zone page.

### 5.4 Current chapter spoiler status

The current chapter does **not** name the owner identifier, the extra field, the wait figure, or the correct date column. Section 4 and section 14 name those four as packet discoveries, which is allowed. Section 10 asks the right questions. The rewrite must keep that discipline even while adding FHIR, MLLP, and clock vocabulary.

### 5.5 Instructor note

Do not announce the trap on the board. Do not write the owner, the extra key, the wait number, or the date column during the lecture. After the lab, debrief from evidence the students opened.

---

## 6. URLs

Primary pages the rewrite should cite or list. Summarize. Do not paste. Course laws stay fictional. Saudi pages are background, not legal advice.

### 6.1 Webhook, poll, HTTP, OpenAPI

- HTTP Semantics, RFC 9110, POST and idempotent methods: https://www.rfc-editor.org/rfc/rfc9110.html  
  Also: https://httpwg.org/specs/rfc9110.html
- OpenAPI Specification, deprecated operations: https://spec.openapis.org/oas/latest.html
- Stripe, receive webhook events, signatures, retries, duplicates: https://docs.stripe.com/webhooks
- Standard Webhooks specification: https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md  
  Project home: https://www.standardwebhooks.com/

### 6.2 Schema registry and tolerant readers

- Confluent Schema Registry, evolution and compatibility: https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html
- Confluent Cloud equivalent: https://docs.confluent.io/cloud/current/sr/fundamentals/schema-evolution.html
- Martin Fowler, Tolerant Reader: https://martinfowler.com/bliki/TolerantReader.html
- JSON Schema, additionalProperties: https://json-schema.org/understanding-json-schema/reference/object
- CloudEvents specification, `id` and `source`: https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md  
  Project home: https://cloudevents.io/

### 6.3 HL7 v2, ACK, MLLP

- HL7 International, Version 2 product suite: https://www.hl7.org/implement/standards/product_brief.cfm?product_id=185
- HL7 International, Version 2.9.1 brief: https://www.hl7.org/implement/standards/product_brief.cfm?product_id=649
- HL7 v2 chapter 2, control, original-mode acknowledgement: https://www.hl7.eu/HL7v2x/v26/std26/ch02.html  
  Use as a public chapter text for interaction style. The lab demo remains the morning’s evidence.
- HL7 International, MLLP transport brief: https://www.hl7.org/implement/standards/product_brief.cfm?product_id=55
- HL7 v2+ draft, Minimal Lower Layer Protocol framing: https://v2plus.hl7.org/2021Jan/lower-layer-protocol.html

### 6.4 FHIR Subscriptions

- FHIR R4 Subscription: https://hl7.org/fhir/R4/subscription.html
- FHIR R5 Subscription: https://hl7.org/fhir/R5/subscription.html
- FHIR R5 SubscriptionTopic: https://hl7.org/fhir/R5/subscriptiontopic.html
- FHIR R5 topic-based subscriptions framework: https://hl7.org/fhir/subscriptions.html
- Subscriptions R4/B backport: https://hl7.org/fhir/uv/subscriptions-backport/

### 6.5 WhatsApp and SMS

- WhatsApp Business, service messages and 24-hour customer service window: https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages
- WhatsApp Business, template fundamentals: https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview
- WhatsApp Business, Cloud API get started: https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started/
- 3GPP TS 23.040, SMS technical realization, concatenated messages: https://www.3gpp.org/ftp/Specs/archive/23_series/23.040/
- ETSI TS 123 040 (3GPP TS 23.040 transposition): https://www.etsi.org/deliver/etsi_ts/123000_123099/
- ETSI TR 102 529, SMS length and encoding table: https://www.etsi.org/deliver/etsi_tr/102500_102599/102529/01.01.01_60/tr_102529v010101p.pdf
- Twilio, SMS character limit glossary, as an industrial restatement of 160 / 70: https://www.twilio.com/docs/glossary/what-sms-character-limit
- Twilio, outbound message status, accept versus delivered: https://www.twilio.com/docs/messaging/api/message-resource

### 6.6 Idempotent replay

- Azure Architecture Center, Idempotent Consumer: https://learn.microsoft.com/en-us/azure/architecture/patterns/idempotent-consumer
- AWS SQS, at-least-once delivery: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html
- AWS SQS, FIFO exactly-once processing and its limits: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues-exactly-once-processing.html
- Stripe, idempotent requests: https://docs.stripe.com/api/idempotent_requests
- Martin Fowler, Idempotent Receiver: https://martinfowler.com/articles/patterns-of-distributed-systems/idempotent-receiver.html
- Google SRE, handling overload and retries: https://sre.google/sre-book/handling-overload/

### 6.7 Mart, system of record, clocks

- Kimball Group, dimensional modeling techniques: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/
- Kimball Group, dimensional modeling manifesto: https://www.kimballgroup.com/1997/08/a-dimensional-modeling-manifesto/
- Apache Beam programming guide, event time, processing time, watermarks: https://beam.apache.org/documentation/programming-guide/
- Apache Beam model basics: https://beam.apache.org/documentation/basics/
- Google SRE, monitoring distributed systems, clocks and symptoms: https://sre.google/sre-book/monitoring-distributed-systems/

### 6.8 Zone crossing and residency background

- NIST SP 800-66 Rev. 2, HIPAA Security Rule cybersecurity guide: https://csrc.nist.gov/pubs/sp/800/66/r2/final  
  PDF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-66r2.pdf
- HHS, HIPAA and cloud computing, geographic risk as background: https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html
- SDAIA, Regulation on Personal Data Transfer Outside the Kingdom: https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf
- SDAIA, risk assessment guideline for transfer: https://sdaia.gov.sa/en/SDAIA/about/Documents/RisksTransferringDataOutsideKingdomEn.pdf

### 6.9 Already in the book, still relevant

- Hohpe and Woolf, Enterprise Integration Patterns, as already listed in `sources.md` for dead letter and tolerant reader. Prefer the pattern names; do not dump the book.
- FHIR and OpenAPI versioning practice, already listed.
- Google SRE retries and idempotent receivers, already listed. Add the overload URL above.

### 6.10 Back-matter follow-up, not this edit

After the chapter rewrite, a separate pass should add glossary rows and `sources.md` rows for the URLs in 6.1–6.8. This research pass edits nothing.

---

## 7. Recommended word budget for the rewrite

Stay inside 6,200–6,500 words.

| Section | Current role | Rewrite budget |
| --- | --- | ---: |
| 1 Vignette | Strong | 550 |
| 2 Why this day | Strong | 420 |
| 3 Objectives | Strong | 280 |
| 4 Prerequisites | Strong | 320 |
| 5 Mental model | Strong, add acknowledgement and order | 480 |
| 6 Decision rules | Strong, sharpen | 520 |
| 7 Technical foundations | Thin | 1,700 |
| 8 Worked example | Good, deepen HL7 and crossings | 900 |
| 9 Judgment | Good | 380 |
| 10 Al-Waha questions | Safe, add questions | 420 |
| 11 Failure modes | Good, add rows | 320 |
| 12 Checklist | Good, add ticks | 280 |
| 13 Artifact standard | Good | 320 |
| 14 Bridge | Safe | 180 |
| 15 Review and reading | Add URLs | 280 |
| **Total** | | **~6,350** |

Section 7 grows. Sections 8–12 lose repeated sentences that currently restate section 6.

---

## 8. Continuity map

| Earlier or later page | What Day 2 must carry | What Day 2 must not steal |
| --- | --- | --- |
| Week 1 Day 2 | Wait figure is a claim; name the start column; mart may disagree with the operational register | The Al-Waha date column name |
| Week 1 Day 3 | Event, idempotency, hold, compensation, dead letter | Intake lab answers |
| Week 1 Day 4–5 | Hold versus booking; timeout does not book; clinical urgency stays with a clinician | Agent catalog details |
| Week 2 Day 1 | FHIR ignore-unknown; fail on missing required; booking waits; three zones | Dropped FHIR field name; assurance level that may book |
| Week 2 Day 3 | Receipt will follow a case clock | The interval, the fault switch, usability gold |
| Week 2 Day 5 | Nightly file is a later leftover shape | Ain sequence answers |
| Frameworks | System of record beats dashboard; zone and residency; claim / request / fact | New vocabulary for those words |
| Access language | HL7 v2, FHIR, integration engine, SMS or WhatsApp reminder, PHI | Real-facility claims |

---

## 9. Teaching decisions the rewrite must make explicit

Each line is a decision, a refusal, and the evidence that would change it.

1. **Live intake path.** Use the published push. Refuse the leftover poll as live intake. Change if the notice puts the poll back in force.  
2. **Webhook handler.** Authenticate, persist, return quickly. Refuse a handler that books before it answers. Change if the producer’s contract requires a synchronous business ACK, and then still keep idempotency.  
3. **Fields.** Store registry-listed fields. Ignore unlisted keys. Refuse the sample as contract. Change if a new registry version lists the key.  
4. **Policy drop.** A listed value may still stay off the stored record when policy forbids keeping it. Refuse to submit watermarked samples. Change if policy changes.  
5. **HL7.** Consume through the engine. Refuse invented field names and refuse treating HL7 as the referral event. Change if the estate publishes a field dictionary and a new owner map.  
6. **FHIR versus HL7.** Follow each producer’s published shape. Refuse one adapter for every hospital. Change if a hospital’s CapabilityStatement or notice changes.  
7. **Replay.** Same event identifier returns the stored outcome. Refuse a second hold or a second text. Change only if the producer issues a new identifier for a new business fact.  
8. **Failed notice.** Release the hold. Refuse a booked slot with no patient notice. Change if a later path defines a different compensation, written down.  
9. **No place.** Escalate. Refuse a text that implies a new time. Change if a replacement place is confirmed.  
10. **SMS today.** Accept or reject, short booking sentence, no civil identifier. Refuse WhatsApp without template and window. Change if the channel note contracts WhatsApp and a template is approved.  
11. **Mart.** Label clock and grain. Keep the wait figure a claim. Refuse the tile as warehouse. Change if the system of record and the named clock agree on a measured figure.  
12. **Order of work.** Subscriptions before mart. Refuse a sprint that starts from the tile. Change if feeds are already trusted and the morning’s remaining job is the clock.  
13. **Zones.** Place engine and worker from the zone page. Refuse patient data on the public model. Change if the zone page changes.  
14. **Chat booking.** Still waits. Refuse a promised live slot the interface cannot confirm. Change on the later day that opens that path.

---

## 10. Parallel-case facts the rewrite may use

Rimal Care Network remains the disguise. Invented facts already in the chapter may stay: two general hospitals, one specialist site, diabetes clinic, BayLedger, ClinicPost, eleven-day tile, 08:14 warehouse stamp, leftover poll, HL7 from two hospitals, SMS beside WhatsApp, double cancellation.

The rewrite may add, still invented and still not Al-Waha:

- ClinicPost subscription registration and a leftover read path.
- A topics page with owner and fields, plus one extra sample key with a Rimal name.
- An engine that acknowledges hospital messages and forwards a sample without a field dictionary.
- A specialist calendar that owns cancellation.
- A crossing table for Rimal’s engine and worker.
- A mart extract whose clock is named in Rimal’s files.

The rewrite may not copy Al-Waha facility codes, topic owners, sample keys, wait numbers, or date-column names into Rimal, and may not copy Rimal answers into section 10.

---

## 11. What “extreme professional depth” means at lecture scale

Depth here is working judgment under standards, not a standards tutorial.

A student who finishes the rewritten chapter should be able to sit with a hospital integration lead and ask:

- Which path is in force this morning, the push or the poll?
- Who owns this topic, and which registry version is pinned?
- What does the engine acknowledge, and what does it forward?
- Is this hospital on FHIR Subscription, FHIR poll, or HL7 feed?
- What does the SMS partner’s accept actually prove?
- What does WhatsApp require before the same sentence can leave on that channel?
- What happens when the same event identifier arrives twice, including two at once?
- Which system holds the wait, and which clock did the tile use?
- Which timestamps are event time, ingestion time, and processing time?
- Which zone does each piece sit in, and which fields cross?

The student should not yet be able to recite Al-Waha’s owner identifier, extra field, wait figure, or date column. Those remain lab discoveries.

---

## 12. Risks if the rewrite is done poorly

- **Length overflow.** Adding standards prose without cutting repetition breaks the 6,500-word band and the thirty-minute read.
- **Spoiler leak.** Naming Al-Waha owners, keys, figures, or columns while “being concrete.”
- **Lab capture.** Printing demo sentences, check strings, or gold SMS text.
- **Vocabulary drift.** Calling a mart a system of record, a webhook a poll, a WhatsApp window a sign-in session, or an HL7 ACK a referral event.
- **Legal overclaim.** Turning SDAIA or HIPAA pages into advice. Keep them as background. The zone page is the rehearsal rule.
- **Day 3 theft.** Timing the SMS receipt today.
- **FHIR overbuild.** Sending students to create a Subscription the packet does not ask for.
- **HL7 overbuild.** Asking students to implement MLLP or parse segments. The engine owns translation. The demo is evidence of arrival and order.
- **WhatsApp overbuild.** Making WhatsApp today’s scored channel.
- **Contrast with the writing standard’s spoiler examples.** Day 2 must not answer Al-Waha discoveries the lab is built to teach.

---

## 13. Suggested rewrite sequence for the later editing pass

This research pass does not edit. When editing is authorized:

1. Lock spoilers: search the draft for owner identifiers, extra-field names, wait figures, and date-column names.  
2. Rewrite section 7 to the ten subsections in section 4 of this plan.  
3. Adjust sections 1, 5, 8, and 10 to match, without adding answers.  
4. Add URLs to section 15.  
5. Cut repetition in sections 9–12 until the chapter is inside 6,500 words.  
6. Read section 10 as a student who has not opened the packet. If any sentence answers a lab question, delete it.  
7. Leave glossary and sources for a back-matter pass.

---

## 14. Current chapter inventory against the ten search topics

| Topic | Current coverage | Rewrite need |
| --- | --- | --- |
| Webhook vs poll | Defined; leftover poll refused | Auth, fast 2xx, POST retry, OpenAPI leftover, catch-up |
| Schema registry | Ignore unlisted; sample is illustration | Owner, version pin, compatibility vocabulary, policy drop of listed values |
| HL7 v2 ACK/MLLP as feed | Feed through engine; no invented fields | MLLP, AA/AE/AR, families, sequence vs file order |
| FHIR subscriptions | One further-reading sentence that FHIR coexists | R4 rest-hook, history poll, R5 topics, payload as disclosure |
| WhatsApp 24h window | Template and unnamed window | Public 24h rule as background; in-force packet rule; opt-in; accept ≠ delivery |
| SMS constraints | Accept/reject; no civil id | 160/70, Arabic UCS-2, concatenation, accept ≠ delivered |
| Idempotent replay | Stored row; counts unchanged | Inbox, uniqueness, concurrent duplicates, same-id different body, retention |
| Mart vs system of record | Frame restated; tile stays claim | Kimball split, grain, lag, warehouse vs calendar vs referral platform |
| Event time vs processing time | Named | Ingestion time, extract time, late data, three orders |
| Zone crossing | Three places; patient data off public model | Crossing table, partner hop, logs and traces, background transfer rules |

---

## 15. Al-Waha question bank for section 10 after rewrite

Use only already-released facts. Do not answer.

1. Which system is allowed to emit the referral-submitted event, and where is that ownership written?  
2. What is the live intake path this morning: a push you subscribe to, or a poll you keep asking?  
3. Which fields may the consumer store, and what do you do with a key the registry does not list?  
4. Who owns the cancelled-clinic-session event, and how is that clinic session different from yesterday’s sign-in session?  
5. What should a second delivery of the same cancellation event identifier do to the booking count and to the stored row?  
6. What happens when the SMS partner rejects the text after a hold was taken?  
7. What happens when a cancellation arrives and no replacement place exists?  
8. What do the two HL7 hospitals send, and what does the integration engine do with that feed?  
9. Where do the integration engine and the cancellation worker sit on the zone map?  
10. What does a WhatsApp template require, and what does a session window accept or reject?  
11. Which clock does the wait-time mart use, and why does the wait number remain a claim after you have read the extract?  
12. What may the patient SMS name, and which identifiers stay out of it?  
13. If file order and sequence order disagree on the engine sample, what do you refuse to invent?  
14. Which acknowledgement belongs to the hospital feed, and which acknowledgement belongs to the SMS partner?  
15. Which leftover feed is out of today’s check, and where is that written?

Questions 13–15 are additions. They still withhold packet answers.

---

## 16. Glossary rows the back-matter pass should add later

Definitions only. No Al-Waha answers.

- Webhook  
- Poll  
- Subscription  
- Schema registry  
- Tolerant reader  
- HL7 v2  
- MLLP  
- Application acknowledgement  
- FHIR Subscription  
- rest-hook  
- SMS segment  
- WhatsApp template  
- Customer service window  
- Inbox / idempotent consumer  
- Mart  
- Event time  
- Processing time  
- Ingestion time  
- Zone crossing  

---

## 17. Sources rows the back-matter pass should add later

Add short summaries and the URLs in section 6. Keep the existing Integration heading. Do not dump articles. Date WhatsApp and OpenAPI pages as snapshots.

---

## 18. Instructor lecture cut, after rewrite

Keep the instructor spine from `00-how-to-use.md`. First pass in the room: vignette, mental model, decision rules, Rimal example. Technical foundations are the after-class reference, with MLLP, FHIR Subscription, and SMS encoding available when a participant asks. Do not walk the lab. Do not announce the trap. Do not write packet answers on the board.

A useful oral check before students open `Student_Copy`:

- Push or poll, and who published that choice?  
- Registry or sample?  
- HL7 feed or referral event?  
- Replay or new cancellation?  
- Tile or system of record?  
- Which clock?  
- Which zone?

---

## 19. Evidence base used for this plan

Course pages read for this plan: the current Day 2 lecture; writing standard; how to use; competency model; engagement lifecycle; glossary; frameworks; artifacts; sources; Week 2 Day 1 and Day 3 lectures; Week 1 Day 2 lecture for the wait-clock continuity; Day 2 `Student_Copy` background, feeds, words, sprint, worker, pages, mart, and finish; packet notices, registry, channel notes, zone page, OpenAPI sketches, shells, and the engine sample at the level needed to see what the lecture must prepare without answering. `Solution_Copy` was not used as a source of gold sentences.

Public pages fetched or searched: HL7 v2 briefs and chapter 2 acknowledgement; MLLP brief; FHIR R4 and R5 Subscription; WhatsApp service messages and templates; Confluent schema evolution; Azure Idempotent Consumer; AWS SQS at-least-once; Stripe webhooks and idempotent requests; Standard Webhooks; CloudEvents; RFC 9110; 3GPP / ETSI SMS length; Kimball dimensional techniques; Apache Beam event time; NIST SP 800-66 Rev. 2; SDAIA transfer regulation; Fowler Tolerant Reader.

Packet values for the owner identifier, extra field, wait figure, and date column were visible in student lab pages. They are omitted here on purpose.

---

## 20. Bottom line for the parent rewrite

**Score 68/100.** The chapter is student-safe, structurally complete, and decision-shaped. It is not yet at working professional depth on the ten requested topics.

**Rewrite goal:** keep the spine, Rimal, spoiler discipline, and 6,200–6,500 words; replace section 7 with ten dense subsections; prepare sequence-versus-file-order, acknowledgement, FHIR-versus-HL7-versus-webhook, SMS encoding, WhatsApp window, inbox idempotency, mart grain, and a crossing table; leave the owner identifier, extra field, wait figure, and correct date column in the packet.

**Do not edit files in this pass.** The next authorized pass is the chapter rewrite, then a separate glossary and sources pass.
