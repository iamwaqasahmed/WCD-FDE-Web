# T41 — Legacy and sector feeds

This topic is about **the feeds clients actually have**: HL7, FHIR version changes, ERP extracts, HR events, and contact-center handoff. The decision it trains is: what the interface can confirm, what must stay queued, and how a version change is consumed without keeping a removed field alive.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **legacy feed** is an interface the client still runs: an older message format, a nightly file, a vendor extract, a removed field, a site whose scheduler cannot confirm a live slot. A **sector feed** is a feed whose shape comes from an industry practice: health messaging, insurance eligibility files, warehouse extracts, HR leave events. The forward deployed engineer integrates the feed the client has. A live booking is promised only where a live interface can confirm it.

The decision this topic trains has four parts.

1. **What to do.** Name the feed, the spec version in force, the clock, and the owner. Generate clients from the current spec. Ignore unknown fields. Fail on a missing required fact. Sequence a change the interface can keep. Queue work for a file-only site. Require a handoff summary when a contact center passes a person to a human. Name the clock on every figure the feed produces.
2. **What to refuse.** A live slot promised from a nightly file. A removed field typed back into a client by hand. A FHIR or ERP version treated as a slogan. An HR leave event ignored while a session stays booked. A contact-center handoff with no summary. A warehouse extract displayed as live booking state.
3. **What evidence would change the decision.** A site that now publishes a live scheduler API. A spec that restores a field. A feed owner who adds a checksum and a stable row identity. An HR event the roster now emits in time to cancel work. A contact-center platform that can carry a structured summary.
4. **What weak work looks like.** "All sites live" on a slide while one site still drops a file. A screen that still asks for a field the current spec removed. A handoff that says "customer wants help" and nothing else. A stock figure whose extract clock nobody can name.

[T08](T08-http-api-contracts.md) is the contract floor. [T40](T40-events-idempotency.md) is the apply-once floor. [T39](T39-enterprise-integration.md) is the boundary decision. This topic is the mixed estate those floors meet: sector formats, version drift, file-only sites, and the operational consequences of telling the truth about lag.

Healthcare language in this topic stays operational. A clinician assigns urgency. An assistant does not triage. Emergency wording is handed to a human. The feed discussion is about messages, clocks, fields, and confirmation.

## 2. Why an FDE needs it

Healthcare, government, insurance, logistics, and industry all run mixed estates. A new FHIR API can sit beside HL7 v2 messages that still arrive from a laboratory system. A modern catalog API can sit beside an ERP that exports CSV at midnight. An HR system can emit a leave event that must cancel a booked session. A contact center can transfer a caller to a specialist who needs a summary, not a blank screen.

FHIR version practice is public: resources evolve, and a later version can remove or rename an element an old client still asks for. HL7 v2 remains a feed of messages with segments and fields, not a marketing word. ERP extracts remain files with clocks. The FDE who treats "we have FHIR" or "we have SAP" as a complete interface description will promise a live confirmation the site cannot give.

The harm is operational. A patient is told a slot is confirmed at a site whose scheduler will not see the request until tomorrow. A generated client crashes because a field vanished. A warehouse figure is quoted as current stock while the extract is last night's. A specialist receives a transferred caller with no summary and asks the person to repeat a story the first agent already heard. An HR leave event arrives and the session still shows as staffed.

Clients will offer shortcuts. A sponsor will demand all sites live on the same day. A vendor will say the new API "is compatible." A developer will keep the old field "for safety." A contact-center lead will accept a warm transfer with no written summary because the agents know each other.

Later topics reuse this honesty. Identity still has to sign the caller in on each site's path. Testing still has to pin the file clock. Handover still has to leave the feed note with the operator who watches the missed night.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define a legacy feed and a sector feed, and name the clock each feed owns.
2. Read a FHIR or OpenAPI version change and classify additive versus breaking.
3. Generate a client from the current spec, and refuse a hand-kept removed field.
4. Treat HL7 v2 as a message feed with identity, type, and clock.
5. Consume an ERP or warehouse extract with extract time, grain, and apply-once.
6. Handle an HR event that cancels downstream work.
7. Sequence a multi-site change so file-only sites stay queued.
8. Require a contact-center handoff summary.
9. Separate queued from confirmed in every person-facing sentence.
10. Write a feed note a later operator can follow.

## 4. Prerequisites

Read these topics first.

- [T08 HTTP, REST, JSON, and API contracts](T08-http-api-contracts.md). Generated clients, unknown fields, missing required fields, and versioning are assumed here.
- [T40 Events, webhooks, files, and idempotency](T40-events-idempotency.md). Feeds retry, replay, and drop files. Apply-once and checksums are assumed here.

Useful neighbors: [T19](T19-systems-of-record.md), [T20](T20-data-quality-pipelines.md), [T25](T25-documents-bilingual.md), [T39](T39-enterprise-integration.md), [T42](T42-identity-sso.md), [T21](T21-identity-resolution.md). You should already be able to name a system of record, a clock, and a contract in force.

## 5. Mental model

Hold six objects in mind, and keep them separate.

The **feed** is the interface that carries facts out of a system the client still runs. The feed owns its **clock**. A nightly extract is true as of extract time. An HL7 message is true as of the event the message names, received at ingestion time. A live FHIR read is true as of the server's current resource, subject to the contract.

The **spec version** is the contract in force. FHIR R4 and a later FHIR version are different contracts. An ERP extract layout dated this year is a different contract from last year's layout. The consumer pins the version. A dropped field stays dropped.

The **site** is a place with its own interfaces. One clinic site may have a live scheduler. Another site may drop a nightly file. The estate is mixed even when the brand is one. The promise is per site, not per brand.

The **confirmation** is what the interface can honestly say. Confirmed means the system of record accepted the fact. Queued means the request is waiting for a feed, a clerk, or a later poll. Person-facing sentences keep those words apart.

The **downstream effect** is what a feed event must change. An HR leave event cancels or reassigns a session. A warehouse extract updates a stock copy. An HL7 result message updates a result store. The feed note names the effect and the apply-once key.

The **handoff** is a transfer of a person from one channel or agent to another. A contact-center handoff needs a summary: who, what was asked, what was already done, what remains, and which facts were confirmed versus queued. A transfer without a summary makes the person repeat the work.

A useful picture is a multi-branch workshop. One branch has a live parts counter. Another branch sends a clipboard at closing. The clerk at the live counter can confirm a part now. The clerk at the clipboard branch can say the request is on tonight's list. A manager who tells every caller "confirmed" has mixed the two branches.

The path runs in order. Name the feed and the spec version. Name the site. Name the clock. Generate from the current spec. Separate queued from confirmed. Apply once. Handle version drops. Handle HR and warehouse clocks. Require the handoff summary. Sequence the change the interface can keep.

## 6. Decision rules

**Generate clients from the current spec.** A hand-written client that remembers last year's fields will fail, or worse, will send a field the server now rejects.

**Ignore unknown fields. Fail on a missing required fact.** A new optional element may pass. A missing identifier, status, or clock stops the write.

**A dropped field stays dropped.** Do not type it back in. If the desk still needs the fact, find the current element, a different interface, or a human step. Record the gap.

**Do not promise live confirmation from a nightly file.** Say queued. Say when the next confirmation can exist.

**Name the clock on every figure.** Stock as of last night's extract is a different sentence from stock as of a live warehouse read.

**Sequence a change the interface can keep.** Bring live sites live. Keep file-only sites queued. Write the evidence that would move a site from queued to live.

**An HR event that cancels work must be consumed.** A leave, a suspension, or a site closure that the roster emits is a feed. Ignoring it leaves a session staffed on paper only.

**A contact-center handoff needs a summary.** The receiving human gets who, request, actions taken, confirmed facts, queued facts, and remaining work.

**Warehouse clocks and booking dates stay separate.** A booking date is an event-time fact on the scheduler. A warehouse extract time is a copy clock. Do not start an operational promise from the wrong clock.

**Healthcare stays operational.** Feeds may carry appointment, result, or message facts. Urgency remains a clinician's act. Emergency wording goes to a human.

What would change the decision: a live API at a file-only site; a spec that changes required fields; an HR feed the roster now emits; a contact-center platform that can pass a structured summary; a warehouse interface that becomes live.

## 7. Foundations at working depth

### 7.1 Mixed estates as the normal case

A mixed estate is an organization that runs more than one generation of interface for the same business fact. The public teaching in health interoperability is that FHIR APIs and HL7 v2 messages coexist for years. The same pattern appears outside health: a REST catalog beside an ERP file, a modern HR API beside a leave CSV, a cloud contact center beside a site PBX.

The FDE maps each site and each fact. "The client has an API" is a claim until the spec, the site list, and the live response can be pointed at. A pilot site with a live scheduler does not speak for a second site that still drops a file.

Procurement and vendor support windows matter. A legacy feed may be the only interface the vendor still supports for that product version. Building a scraper against a screen is a refused shortcut. Asking the vendor for the supported extract is the professional path.

### 7.2 FHIR resources and versioning

**FHIR**, Fast Healthcare Interoperability Resources, is a public HL7 standard for exchanging health information as resources with a REST API and other patterns. Resources have types such as Patient, Appointment, and Observation. Each resource has an identity and a version the server may expose. The FDE does not need to memorize the whole resource catalog. The FDE needs to read the capability statement or the published profile the client actually runs, pin the FHIR version, and generate from that contract.

Version changes follow the same additive and breaking split as [T08](T08-http-api-contracts.md). A new optional element is usually additive. A removed element, a renamed element, a changed cardinality, and a changed binding are breaking for a client that depended on the old shape. FHIR version 2 in a client's local numbering, or a move from one FHIR release to another, can remove a field the old client still asks for. The generated client is rebuilt. The old field is not typed back in.

Profiles matter. A national or organizational profile can require elements the base resource leaves optional, or forbid elements the base resource allows. The contract in force is the profile the client published, not a generic FHIR tutorial.

Search and paging on FHIR follow the server's capability. A first page is a partial fact. A search parameter the capability statement omits is not a legal ask.

Healthcare operations stay in bounds. An Appointment resource can confirm that a slot is booked when the live server says so. It does not assign clinical urgency. A result resource can be displayed under the client's rules. Interpretation remains a clinician's act.

### 7.3 HL7 v2 as a feed

**HL7 v2** is a message standard still widely used for admissions, orders, results, and scheduling events. A message has a type, a control identifier, segments, and fields. The feed arrives over a transport the site already runs, often a message engine or a file of messages. The FDE treats it as a feed: identity, type, clock, required fields, apply-once, and owner.

The message control identifier is a candidate event identity. The note records whether the sender promises that identifier is stable across retries. Segments the consumer does not need may be ignored. A missing patient identifier or a missing message type fails the apply.

HL7 v2 is not a slogan for "we are integrated." A site that receives ADT messages and still books on paper has a message feed and a paper scheduler. The promise follows the scheduler, not the presence of HL7.

Encoding, character sets, and local Z-segments appear on real estates. Z-segments are local extensions. They are part of the client's contract when the owner documents them. They are a claim when only a developer remembers them.

This topic does not teach crafting attack messages or bypassing a message engine. It teaches consuming the feed the client runs, with identity, clock, and apply-once.

### 7.4 ERP extracts

An **ERP** extract is often a CSV, a fixed-width file, or a vendor XML drop from finance, inventory, procurement, or maintenance. The extract has a layout version, a grain, and an extract clock. A row may be a part, a purchase order line, or a stock balance at a location.

The consumer pins the layout. A new column is additive if the contract says so. A renamed column is breaking. A stock balance without a location grain is an incomplete fact. [T19](T19-systems-of-record.md) named grain. The feed note repeats it.

ERP extracts are copies unless the ERP owner says the extract is the operational interface. A live ERP API, when present, can confirm current stock. A midnight extract can confirm last night's stock. The catalog screen names the clock.

Apply-once uses a row identity: part plus location plus extract id, or a vendor row key. Replaying the extract must not double receipts or issues. [T40](T40-events-idempotency.md) carries that rule.

Currency, units of measure, and leading zeros on part codes are meaning. A part code stored as text keeps leading zeros. A part code stored as a number loses them. The feed note records the type.

### 7.5 HR events that cancel work

HR feeds carry hire, leave, suspension, transfer, and termination. Downstream work that assumed a named person or a staffed session must consume those events.

A leave event has an identity, a person key, a window, and a clock. The consumer matches the person key to booked sessions. [T21](T21-identity-resolution.md) carries matching when HR keys and scheduler keys differ. A session inside the leave window is cancelled, reassigned, or queued for a human, according to the client's rule. The rule is written. The assistant does not invent a substitute clinician.

Late HR events happen. A leave entered after the session started is a late arrival. The note names the operational response: alert the supervisor, do not silently rewrite history.

Apply-once matters. A replayed leave file must not cancel twice in a way that double-notifies, and must not reopen a session the first apply cancelled unless a correction event says so.

### 7.6 Warehouse clocks versus booking dates

A warehouse or inventory extract answers "what did the extract say was on hand." A booking date answers "when is the work scheduled." A promised-date on a purchase order answers a third question. Mixing these clocks produces false availability.

A spare-parts desk that quotes "available Tuesday" from a Monday-night extract and a supplier lead-time table must name both sources. A clinic that quotes a slot from a live scheduler must not overwrite that slot with a warehouse-style nightly copy of yesterday's diary.

Civil day, time zone, and cut-off belong on the feed when the client's documents name them. A file that arrives at 00:30 may belong to the previous operational day. The owner names the cut-off. The FDE does not invent it.

### 7.7 File-only sites and queued paths

A **file-only site** cannot confirm a live write. The honest path queues the request, records received-at, and confirms after the site's system of record accepts the fact, usually after the next drop or a clerk confirmation.

Person-facing language is part of the interface. "Your request is queued for the North site diary. Confirmation arrives after the morning file." is honest. "You are booked" is not.

Sequencing a multi-site rollout follows the interfaces. Live sites can offer live confirmation. File-only sites offer queued confirmation. Steering can still want one sentence for all sites. The FDE writes two sentences and the evidence that would unify them: a live scheduler at the remaining sites.

A thin slice may start with one live site. Expanding to a file-only site is a new feed, not a config flag.

### 7.8 Contact-center handoff

A contact center receives calls, chats, or messages and may transfer the person to a specialist, a clerk, or a clinician's administrative queue. The **handoff summary** is the artifact that travels with the person.

A usable summary names: channel, time, person identity as the desk is allowed to hold it, the request in the person's words, facts already confirmed and their clocks, facts still queued, actions already taken, promises already made, and the remaining ask. It omits secrets and unnecessary identifiers.

A warm transfer with no summary fails the next human. A summary that says "booked" when the site is file-only repeats the live-promise error. A summary that includes a clinical urgency the assistant invented is out of bounds. Emergency wording is handed to a human with the words the person used.

Bilingual desks need the summary in the language the receiving agent works in, or in both languages the client requires. [T25](T25-documents-bilingual.md) carries issued language. The feed note records the language rule.

### 7.9 Version change as an operational event

A spec change is an operational event, not only a developer task. The owner publishes the new spec. The FDE regenerates the client, runs the additive-field test and the missing-required-field test, and checks screens that displayed the removed field.

A removed field that still appears on a screen is a defect. The screen either shows the replacement element or shows that the fact is unavailable. A blank that looks like "none" is a silent drop.

Overlap windows, when the owner publishes them, let two versions run. The consumer pins which version each site uses. A mixed-version estate is normal during migration. The feed note lists sites by version.

### 7.10 Identity, privacy, and untrusted feed content

Feeds carry identifiers. Least privilege applies to the feed identity. A stock extract reader does not need HR leave. An appointment feed reader does not need a full clinical record if the desk only books.

Feed content is untrusted input. A CSV cell, an HL7 field, and a FHIR string can carry unexpected text. Validate. Do not execute. Do not interpolate into a query. When feed text later enters a model, [T53](T53-ai-security.md) treats it as data.

Residency applies to feed copies. A nightly file stored in a bucket is a copy. [T43](T43-hybrid-environments.md) carries zone. The feed note names where the file lands and how long it is kept.

### 7.11 Testing a feed without sleeping

A file-feed test pins the clock, places a fixture file, and asserts the store. A missed-window test advances the clock past the arrival time and asserts the alert. A replay test applies the same file twice and asserts one set of rows. A version test feeds a payload with a removed field absent and a required current field present, then a payload missing the required field. [T44](T44-software-testing.md) carries the suite. Sleeping until "the night job should have run" is a race.

### 7.12 Handover of a feed

The operator needs: folder or endpoint, credential path, arrival window, checksum rule, apply-once key, missed-file alert, dead letter or quarantine, contact for the feed owner, and the person-facing queued versus confirmed sentences. [T63](T63-handover.md) carries the wider handover. A feed whose missed night only the FDE knows how to see is unfinished.

## 8. Worked example on a parallel case

The invented **Naseem Clinic Group** runs three sites. **Harbor** and **Ridge** use a live scheduler API. The contract is published. A booking write returns a confirmation identifier. **Quay** is a newly added site. Its scheduler only drops a nightly file of accepted and rejected requests. The file has a checksum, a request identifier, and an extract time. Arrival is due by 06:30.

Steering asks for "online booking at all sites this month." A weak design offers live confirmation everywhere and plans to "reconcile Quay later." A second weak design types a field the Harbor API removed last quarter, because the old booking form still shows it.

The FDE writes the feed note.

**Harbor and Ridge.** Live scheduler, spec version pinned, client generated. Booking is confirmed only when the API returns the confirmation identifier. Unknown fields ignored. Missing confirmation identifier fails the write and does not tell the patient the slot is booked. A timeout is an uncertain write. Retry uses the same idempotency key the contract names.

**Quay.** File-only. The online path accepts a request, stores it as queued, and tells the patient the Quay diary confirms after the morning file. The consumer applies the file once by request identifier. A rejected row tells the patient the request was not accepted. A missed 06:30 window alerts the Quay clerk and leaves requests queued. The assistant does not invent a slot.

**Removed field.** The Harbor spec no longer returns `legacy_slot_code`. The generated client is rebuilt. The booking screen stops asking for that code. The desk uses the current confirmation identifier. The old field is not typed back in.

**HR feed.** The roster emits leave events. A leave that covers a Harbor session alerts the site coordinator to reassign or cancel under clinic rules. The assistant does not choose a substitute clinician. A replayed leave file does not send a second cancellation letter because the leave event identity is already applied.

**Warehouse cousin.** The group's central store publishes a nightly stock extract for vaccines and consumables. The operations screen shows "on hand as of extract time." It does not show that figure as a live count. Booking a clinic session does not read the stock extract as if it were the scheduler.

**Contact center.** When a patient asks to move a Quay request, the agent transfers to the Quay desk with a summary: patient display name as allowed, request identifier, queued status, preferred window, and that confirmation is waiting on the morning file. The Quay clerk does not start from a blank screen.

**Sequencing.** Steering hears two sentences. Harbor and Ridge can confirm live. Quay queues until a live scheduler exists. The evidence that would change Quay is a published live API and a successful confirmation write in the allowed environment.

The worked clocks and site names are invented for Naseem Clinic Group. They are not measurements from any other client. Clinical urgency is out of scope for this booking path. Emergency wording goes to a human.

## 9. Judgment under client constraints

A sponsor wants "all sites live." The FDE sequences the change. Live confirmation ships where the live API exists. File-only sites stay queued. The readout names the refused sentence.

A vendor says the new FHIR endpoint is "drop-in compatible." The FDE reads the capability statement and the profile. Compatibility is a claim until the required fields and the generated client tests can be pointed at.

IT may allow the Quay file only on an internal share. The consumer runs where it can read that share. A public bucket is not invented to make the architecture diagram cleaner. [T43](T43-hybrid-environments.md) carries the zone.

The contact-center vendor may not support a structured summary field. The FDE uses the best allowed channel: a ticket note, a secure message, or a required script. A transfer with no summary remains a defect.

HR may emit leave only as a weekly file. Sessions inside that lag stay a named risk. The coordinator's morning check is part of the design until a faster feed exists.

Privacy may forbid putting a full identifier in the handoff summary. The summary uses the desk's allowed display key. The receiving clerk looks up the rest in the system of record.

When evidence is missing, close the live promise in public. Say what still works. Queued booking at Quay is a working path. A false live confirmation is not.

## 10. Where this appears in an FDE engagement

Legacy and sector feeds appear in the sign-in and feeds week, at a site change, and at the final connections. Discovery finds the file the night operator already watches. Scoping writes which sites can confirm live. Testing pins the file clock. Handover leaves the missed-file alert with a named clerk.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha sites, fields, counts, or measurements. When a course morning needs this idea, open the course map. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab.

On a later real-client project the nouns change. The duties stay: pin the spec, generate the client, queue what the file cannot confirm, consume HR events that cancel work, and require the handoff summary.

## 11. Failure modes

**Promising live slots from a file.** The patient hears "booked." Quay's diary has not accepted the request. Trust fails in the morning.

**Typing a removed field.** The generated client is bypassed. The server rejects the write, or the screen shows a fact the spec no longer holds.

**Treating FHIR or HL7 as a slogan.** The estate still has a file-only site. The slogan hides the map.

**Handoff with no summary.** The patient repeats the story. Queued versus confirmed is lost. Promises already made are forgotten.

**Ignoring HR leave.** A session stays staffed on the board. The person is absent.

**Warehouse extract as live stock.** A part is promised from last night's copy. The shelf is empty.

**All-sites sentence.** One live pilot is sold as the estate. The file-only site fails in public.

**Replay of a nightly file without apply-once.** Requests double. Letters double.

**Missed file with no alert.** The desk works yesterday's diary as if it were today.

**Leading zeros stripped from part codes.** The catalog join fails. The wrong part is picked.

**Z-segment remembered and undocumented.** The next engineer drops a local field the desk uses.

**Clinical urgency invented from a feed.** Out of bounds. A clinician assigns urgency. Emergency wording goes to a human.

**Screen scrape of a legacy scheduler.** The vendor upgrade moves a button. The scrape books the wrong slot.

**Version mixed and unpinned.** Harbor runs the new spec. A shared client still speaks the old one.

**Summary says booked for a queued site.** The handoff repeats the live-promise error.

## 12. Field checklist

1. List sites and feeds. Mark each fact live, poll, or file.
2. Pin spec or layout version per site.
3. Generate clients from the current spec. Leave generated code unedited.
4. Test an additive unknown field and a missing required fact.
5. Strike removed fields from clients and screens.
6. Name the clock on every figure: live read, message event time, extract time.
7. Separate queued from confirmed in person-facing sentences.
8. Write the file contract: checksum, identity, arrival window, replay, missed-file alert.
9. Apply once on replay.
10. Consume HR events that cancel or reassign work. Name the identity match.
11. Keep warehouse clocks off booking promises.
12. Require a contact-center handoff summary, including queued versus confirmed.
13. Keep healthcare operational. Hand emergency wording to a human.
14. Sequence multi-site rollout by interface capability.
15. Name feed owners, credential paths, and residency of feed copies.
16. Leave the feed note where the night operator can run the missed-file path.

If any line is unanswered, the feed integration is unfinished.

## 13. Artifact or evidence

The learner should produce a **feed note**: interface, spec version, site, clock, what is confirmed, what is queued.

The note names each site, each feed, the system of record, the version in force, the owner, the credential kind, the clock, the apply-once key, the removed fields, the HR effects, the warehouse grain, the handoff summary fields, and the person-facing sentences. It records refused live promises and the evidence that would reopen them.

A live booking at one site is incomplete without the file-only site's queued path. A generated client is incomplete without the two consumer tests. A handoff is incomplete without the summary.

A second, smaller piece of evidence is a **site capability card**: site, scheduler interface, confirmation rule, file window if any, and the sentence the desk may say.

## 14. Course lookup

Open this topic when a morning uses FHIR or HL7 feeds, ERP extracts, HR events, file-only sites, version changes, or contact-center handoff.

The [course map](course-map.md) lists **Week 2 Day 01**, **Week 2 Day 02**, and **Week 2 Day 05** as mornings that typically need this topic, and **Week 4 Day 05** at handover. Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that day's answers in the day's files.

Return here when a site change, a removed field, or a live-versus-queued promise is the thing to get right.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which four parts does that decision have?
2. Why can a file-only site not confirm a live slot?
3. What happens to a removed field?
4. Why generate the client from the current spec?
5. What does it mean to treat HL7 v2 as a feed?
6. Which clock does an ERP extract own, and which clock does a booking date own?
7. What must an HR leave event change downstream?
8. What belongs in a contact-center handoff summary?
9. Why is "all sites live" a sequencing problem?
10. How do queued and confirmed stay apart in person-facing language?
11. What tests prove a file feed without sleeping?
12. On Naseem Clinic Group, why were Harbor and Quay two different promises?
13. What evidence would move Quay from queued to live confirmation?
14. Why does healthcare language in this topic stay operational?

### Transfer prompt

Choose a real desk you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal, or a clinic group. Keep Al-Waha names off the page. Name one legacy or sector feed at work. Write the spec or layout version, the clock, what the feed can confirm, and what must stay queued. Name one field or sentence you would refuse to keep after a version change. If you cannot point at a spec or a file contract, mark the missing sentence as a claim.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- HL7 FHIR overview and versioned specifications: https://hl7.org/fhir/
- FHIR capability statement as the server's published contract: https://hl7.org/fhir/capabilitystatement.html
- HL7 v2 product pages, as background that v2 remains a message feed: https://www.hl7.org/implement/standards/product_brief.cfm?product_id=185
- OpenAPI versioning practice, as the same consumer discipline on HTTP: https://spec.openapis.org/oas/latest.html
- Fowler, Tolerant Reader: https://martinfowler.com/bliki/TolerantReader.html
- Course anchors: [T08](T08-http-api-contracts.md), [T19](T19-systems-of-record.md), [T40](T40-events-idempotency.md), [T39](T39-enterprise-integration.md), [T21](T21-identity-resolution.md)

FHIR release notes and vendor extract layouts date quickly. Confirm them against the contract in force.

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** What the interface can confirm. What must stay queued.
2. **Mixed estates.** Live API, HL7 message, ERP file, HR event, file-only site.
3. **Spec version.** Generate from the current spec. A dropped field stays dropped.
4. **Clocks.** Live read, message event time, extract time. Name the clock on the figure.
5. **Queued versus confirmed.** Person-facing sentences keep the words apart.
6. **HR and warehouse.** Leave cancels work. Stock extract is not a booking.
7. **Handoff summary.** Who, request, confirmed, queued, remaining.
8. **Naseem Clinic Group.** Harbor live. Quay queued. Removed field struck.
9. **Sequencing.** All-sites live waits for all-sites interfaces.
10. **Healthcare bound.** Operational feeds. Clinician assigns urgency. Emergency wording to a human.
11. **Failure.** Live promise from a file. Hand-kept removed field. Blank handoff.
12. **Artifact.** Feed note and site capability card.
13. **Course lookup.** Week 2 feeds. Week 4 Day 05 handover.
14. **Transfer.** One legacy feed at work. Name its clock.
