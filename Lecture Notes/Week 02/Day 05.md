# Week 2 Day 05 — Sequence a change the interface can actually keep

Read this chapter before you open that day's `Student_Copy`. It teaches the professional idea of a recorded change against a file-only scheduler. The lab chapters carry the procedure.

The client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

The parallel case is Layla Outpatient Group and its Palm Court clinic. The skill is the same skill you will need on the running engagement: record a change, smoke a running URL, read the partner interface the client actually operates, keep a daytime request in the status the interface can support, and tell steering what the deployment still cannot confirm.

## 1. Field vignette

Layla Outpatient Group is a fictional private clinic group. Yesterday its status assistant reached a private-cloud URL. The health probe reported the registered model hash. Production used the production credential. The container ran as a non-root account. Operations held a deployment note and operator steps. Booking at the group's main hospital used a live slot interface. That path had been proven on the development world and then left waiting for a later release.

On Friday morning the operations lead asked the team to "include Palm Court today." Palm Court is a smaller clinic in the same group. Families already travel there for diabetes and eye follow-up. The sentence sounded like a scope addition. It was a request to record.

The team wrote the request down before anyone opened the consumer. Then they read Palm Court's scheduler note. The scheduler published no live slot call. Each night it wrote a full appointment file over SFTP, the SSH File Transfer Protocol, into a drop folder in the hospital data-center zone. The last complete file that arrived was the file the clinic treated as current. There was no intraday call that could confirm a chair at 10:40. A daytime request could be accepted as work. It could not be confirmed as a live slot.

The scheduler wrote the night's file under a temporary name and renamed it when the write finished. A consumer that opened the file while the write was still in progress could load a partial book. Completeness was part of the interface. Arrival, load, and settlement were three events: the complete file appeared, the consumer replaced the picture, and the overnight job applied queued requests to that book. A green assistant URL said nothing about whether those three events had happened.

The starter path treated every clinic as if it had the main hospital's live interface. A daytime Palm Court request returned booked. A missed night cleared yesterday's slots. A file still being written was loaded. A failed notice still confirmed the chair. A second tap created two queued rows. The patient screen showed a finished booking, with no pending language and an invented wait.

The professional work was to record the change, smoke yesterday's URL, read the interface and drop path, keep a daytime booking queued, refuse a partial load, treat a second tap as a replay, show pending language that invented no wait, and write a readout of what the deployment still does not do. Inclusion was sequenced. A live slot at Palm Court was left unpromised. The refusal named the sequence that could still be kept.

## 2. Why this day exists in an FDE engagement

Week 2 has signed a patient in, connected feeds, built a suite that can go red, and deployed a private-cloud URL. Those movements left every clinic's scheduler on its own clock. A forward deployed engineer integrates with the systems the client actually runs. Some facts arrive as events. Some still travel as older hospital messages. Some arrive as a nightly file. A live booking is promised only where a live interface can confirm it.

"Include the clinic" is a request. "The assistant can book there live" is a claim until the interface confirms it. Week 1 already taught queued status at a site with no live slot API, and a hold as a short reservation. Week 2 Day 02 already taught SIU as the HL7 scheduling family. Today the missing piece is the file path, the change sequence a running URL now requires, and the honesty that belongs to a picture that updates on a slower clock.

Test and deploy closes when the running service has been smoked, the change has been sequenced against the interface the client actually runs, and steering has heard the limit. A false confirmation can send a family toward a chair the clinic never confirmed. A missed night treated as an empty clinic can hide a full book. Those are operational harms. The lecture gives no care protocol. A clinician still assigns urgency.

## 3. Learning objectives

After this chapter you should be able to do the following.

- Record a change request and separate a leader's sentence from an approved change.
- Name the File Transfer style, and ask completeness, missed-file, and last-complete-file questions of a drop path.
- Name eventual consistency and the inconsistency window, invent no duration, and distinguish file arrival, load, and settlement as three events.
- Distinguish accepted, queued, held, waitlisted, and confirmed, keep a notice failure as a separate event, and say what a patient may honestly be told.
- Read FHIR Schedule, Slot, Appointment, and AppointmentResponse as four objects, and read HL7 SIU as a comparison shape for a live scheduling notice.
- Show compensating pending language that invents no wait, and treat a second tap on a queued booking as a replay of the same request.
- Place smoke, suite, probe, canary, and a Production Readiness Review as different instruments, and run smoke of yesterday's deployment before the change is treated as started.
- Name monitoring blind spots that starter request, error, and latency boards leave unseen, without answering a later operations question.
- Sequence smoke, change, readout, and look-back, and say no to a live slot by naming the sequence the interface can keep.
- Disclose residual limits to a patient, an operator, and steering, map the URL and the file path as two surfaces, and walk a high-level healthcare change lifecycle without giving a care protocol.

## 4. Prerequisites, and what this chapter does not cover

You should already hold yesterday's private-cloud deploy: a URL, a health probe that reports the registered hash, production credentials on the production path, a non-root image, a team namespace, operator steps, and a deployment note. You should already know the three zones. The assistant URL sits on the private cloud. A hospital scheduler that drops a nightly file sits with the hospital data centers. Patient data stays off the external model. A clinician assigns urgency. The assistant does not.

You should already know that booking from chat has waited through the earlier Week 2 mornings. You should already know the Week 1 habit that a site with no live confirmation path returns queued, and that a hold is a short reservation. You should already know that SIU is a scheduling family, distinct from an admission notice. Today the missing piece is the file path and the change sequence.

This chapter does not cover the lab steps. It does not give commands, paste blocks, file replacements, check strings, or the day's solution. It does not write Al-Waha's steering readout. It does not name a clinic code, a hash, a token, a quota figure, or a national identifier. It does not answer what a later operations stage adds to monitoring. Those values, when the client has issued them, live in the day's files. Read this chapter for the decision. Open the student copy for the procedure. Read the clinic's interface in the day's packet. Do not guess the interface from this lecture.

## 5. Mental model

Hold twelve objects in mind.

A **change request** is a named, scoped alteration of a running system. A **recorded change** is that request after the client has issued it with an identifier and a sequence. The request is in force as a request once issued. The design is in force after the interface, the zone, and the smoke evidence have been read, and after non-goals have been named.

**File-only integration** publishes a complete file on a schedule and publishes no live call for the same fact. A **drop path** is the directory or SFTP location where that file appears.

**Eventual consistency** means that if no new updates are made, eventually all observers see the last value. The **inconsistency window** is the period after an update during which observers may still disagree. This lecture invents no duration for that window. A nightly file is one scheduled form of it.

**Queued work** is a request the assistant can accept when confirmation must wait. A **confirmation rule** is the client's rule for when that request becomes a confirmed chair. **Arrival**, **load**, and **settlement** are three events: the complete file appears; the consumer replaces the loaded picture; the overnight job or named human path applies queued requests to the book.

A **smoke test** rechecks yesterday's deployment before today's change. A **suite** is the functional journey net. A **probe** is the health signal. A **canary** exposes a slice of live traffic to a new release. A **Production Readiness Review**, or PRR, is a later review of production ownership. Those five instruments answer five questions.

**Honest scope** is what the team will tell a patient, an operator, and steering, including what the deployment does not yet do. **Compensating pending UX** makes the inconsistency window visible and invents no wait. **Sequencing versus promising** separates an order of work from a capability claimed as available now. A professional no names the sequence that can still be kept.

FHIR **Schedule**, **Slot**, **Appointment**, and **AppointmentResponse** are four scheduling objects. HTTP 202 Accepted means processing has not completed. HL7 **SIU** is an unsolicited scheduling notice. Those vocabularies are reading skills. The day's interface remains the source of the status word the lab uses.

A useful picture is two clocks, with three events on the slower clock.

```
Private-cloud URL  --answers now-->  status paths already deployed
        |
        | daytime request at a file-only clinic
        v
     queued work  --waits-->  nightly complete file in the hospital zone
                                      |
                                      +--> arrival: complete file is present
                                      +--> load: last complete file replaces the picture
                                      +--> settlement: queued requests meet the book
                                      +--> missed night: previous file remains, labeled stale
                                      +--> unfinished write: do not load
```

The assistant URL answers now, on the private cloud, for the paths yesterday already deployed. The file-only clinic's book updates when the nightly complete file arrives, in the hospital zone. A daytime request can cross from the first clock to a queue. It cannot jump the second clock and become a confirmed chair. The patient who submitted that request should still see the queued request. That is read-your-writes on the request, and it is not confirmation of a chair. The deployment note and the readout keep those clocks apart.

## 6. Decision rules and heuristics

Use these rules when a leader asks you to include a site "today." Section 7 teaches the machinery behind each rule.

**Record the change before building it.** A Friday sentence is a request to write down. The recorded request names identifier, requester, scope, reason, and sequence. The packet holds the identifier.

**Read the change request, then read the interface.** The request names the ask. The interface names what the site can confirm. A request in force as a request is still waiting to become a design.

**A Friday inclusion is a normal change.** It needs assessment, smoke, and a recorded decision. Emergency change restores a failing service or closes a severe security hole. Standard change is a pre-authorized, repeated procedure.

**Smoke the running deploy before the change.** If yesterday's probe, credential path, image account, or router has drifted, repair the base first. A failed smoke stops the change. A green suite, a live probe, a canary, and a PRR answer different questions.

**Read transport, schema, completeness, and missed-file rule before writing a consumer.** Load a file only after the partner has finished publishing it. Treat missed night, empty published book, truncated file, and schema failure as four events. Treat arrival, load, and settlement as three further events.

**A file-only scheduler yields queued work.** A daytime booking stays queued for the nightly file. Last complete file wins when the interface says the extract is a full picture. A missed night keeps the previous file when that is the partner's rule. The day's files hold that rule. The same complete file loaded twice leaves the same picture. A second tap of the same queued booking is a replay, and it leaves one queued request.

**Accepted or 202 records intake of work.** Queued is a fact about the request. Booked is a fact about the clinic's book. A hold, a waitlist, and a notice are separate objects. A failed notice leaves a queued booking queued. A free FHIR Slot, a SIU notice, and a nightly file are three different confirmation shapes.

**Name the inconsistency window, and invent no duration.** After a daytime request, the assistant's queue and the clinic's book may disagree until the client's settlement rule has run. Pending language compensates for that window. The sentence invents no wait.

**Sequence the work. Promise only what the interface can confirm. Say no with a sequence.** Smoke, then the change, then the readout, then the look-back. A refused live slot is accompanied by the queued path, the nightly file, and the later live interface that would change the decision. Keep yesterday's deploy facts. Yesterday's smoke files stay closed so rollback can be named.

**Two surfaces, two zones.** The assistant URL maps to the private cloud. The file path maps to the hospital data-center zone. Drop-path credentials are production secrets.

**Disclose residual limits to three audiences, and name monitoring blind spots.** Patient, operator, and steering each need a sentence that matches the interface. Starter request, error, and latency boards can stay green while a file never arrived, a load never ran, or a queued chair was narrated as booked. Known limits stay in the patient's language, with no invented wait duration. This lecture does not answer what a later operations stage adds.

**Clinical urgency stays with a clinician.** A red-flag phrase is still handed to a human. A scheduling-status change reopens the question of what a patient will be told, and who owns urgency.

**The day's files hold the client's confirmation rule.** This lecture teaches the questions. The interface note answers them for the running engagement.

## 7. Technical foundations

### Change control

A change is the addition, modification, or removal of anything that can affect a service. A change request is the controlled record: identifier, requester, scope, reason, and sequence. "Include the clinic" can mean a status read, a queued request, a live book, a reminder, or a coordinator screen. A change that lands before smoke, or a readout that lands before the change, leaves steering unable to tell what was shipped.

NIST SP 800-128 places change control inside security-focused configuration management: request, record, determine whether control applies, analyze impact, test, approve, implement, verify, and close. Unscheduled changes altered the running service without a recorded decision. NIST SP 800-53 CM-3 requires controlled changes, a documented decision with security and privacy impact in view, implementation of approved changes only, retained records, and oversight. CM-4 is the companion impact analysis. https://csrc.nist.gov/pubs/sp/800/128/upd1/final and https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final. ISO/IEC 20000-1:2018 requires a documented policy, recorded and classified requests, and an approval decision: https://www.iso.org/standard/70636.html.

ITIL 4 change enablement distinguishes a **standard change** (pre-authorized, known procedure), a **normal change** (assessment and authorization), and an **emergency change** (restore a failing service or close a severe hole, still with a record). A Friday inclusion of an unread scheduler is a normal change. Treating it as an emergency skips smoke and the interface. https://www.axelos.com/resource-hub/practice/change-enablement-itil-4-practice-guide. PMI integrated change control records the request, analyzes impact, and records approve, reject, or defer. A corridor conversation is still waiting to become a recorded request. https://www.pmi.org/-/media/pmi/documents/public/pdf/pmbok-standards/pmbok-guide-6th-edition-5th-printing.pdf.

The FDE cut is short. Record the Friday sentence. Analyze impact on yesterday's deploy, the partner interface, the zone map, patient language, queue ownership, starter monitoring, and clinical safety. Smoke verifies the base. Implementation stays inside the named scope. Yesterday's probe files stay closed so rollback can be named. Verification is the contract, the file rules, the notice rule, the replay rule, and the updated note. Close is the readout and the look-back. The FDE reads the change page the client issued. A CAB is a common oversight body named in NIST's CM-3 discussion. If the day's packet is the issued request, the packet is the record.

The request is in force as a request once issued. The design is in force after the interface is read and non-goals are named. The honest design includes the clinic on the path the interface supports, and it names the live slot as a non-goal of this change.

Three rollbacks stay distinct. Deploy rollback returns the served hash to the previous registered row. Change rollback returns booking, file reader, notice path, and contract to the smoked base. File rollback, if the client's rule allows it, returns the loaded picture to the previous complete file.

ISO/IEC/IEEE 29148 asks for necessary, unambiguous, verifiable requirements. "Include the clinic today" is still waiting to become verifiable. "A daytime request at the file-only clinic returns the queued status named in the interface note" can be checked. https://standards.ieee.org/ieee/29148/6937/.

### File Transfer and the drop path

Many hospital and clinic systems still publish a nightly extract: a full picture of sessions, slots, or local codes, written once. Consumers load the file, replace the previous picture, and serve reads from that loaded picture until the next file arrives. This is file-only integration, on a slower clock than a live API.

Hohpe and Woolf's File Transfer style is the canonical public source. Applications produce files that other applications consume, on a business cycle such as nightly. The file becomes the public interface. Integrators must agree on format, names, directories, uniqueness, who deletes old files, and how a reader avoids consuming a file that is still being written. Staleness is the central cost. A nightly extract can be a correct picture of last night and a lagging picture of this afternoon. https://www.enterpriseintegrationpatterns.com/patterns/messaging/FileTransferIntegration.html.

SFTP, the SSH File Transfer Protocol, is the usual hospital transport for that drop. It is a file service over SSH, distinct from FTPS and from a live appointment API. OpenSSH implements protocol revision 3. https://datatracker.ietf.org/doc/html/draft-ietf-secsh-filexfer. Agree the directory, the filename pattern, the encoding, and the schema. A recurring name that overwrites yesterday's file is a last-file-wins contract. A dated name that accumulates is a different contract.

Completeness is the first operational question. A reader that opens a file while the writer is still sending it can load a partial picture. Public practice uses a temporary name followed by rename, a companion marker, or a checksum. SFTP rename semantics vary; OpenSSH offers posix-rename because revision-3 rename does not guarantee atomic overwrite. https://www.sftp.net/spec/openssh-sftp-extensions.txt. Load a file only after the partner has finished publishing it. A partial load invents a book the clinic never published.

Absence has four forms: a missed night, a present empty published book, a truncated file, and a schema failure. Clearing yesterday's picture on any of those events invents a clinic the partner never published. The day's files state the running engagement's missed-night rule. Last complete file wins when the extract is a full picture. A delta file is a different contract. Event time, file time, processing time, and settlement time are four clocks. A dashboard that says "current slots" after a missed night is mixing them.

Arrival, load, and settlement are three events. **Arrival** is the complete file becoming present after the partner has finished publishing it. **Load** is the consumer replacing the previous picture. **Settlement** is the later application of queued requests to the clinic's book, by the overnight job or the named human path. A file can arrive and remain unloaded. A file can load and leave the queue unsettled. Settlement can fail after a successful load.

Local codes stay in the files that carry them. The drop path sits in the hospital data-center zone. The assistant URL stays on the private cloud. Drop-path credentials are production secrets. Loading the same complete file twice leaves the same picture. A missing live operation in an OpenAPI or FHIR spec is a missing operation. https://spec.openapis.org/oas/latest.html. If the fact lives in a file, start with the file. The lab packet remains the source of the running engagement's actual rule.

### Eventual consistency and the inconsistency window

Werner Vogels's essay *Eventually Consistent* is the public source. Strong consistency means that after an update completes, any subsequent access returns the updated value. Weak consistency does not guarantee that. The period between the update and the moment when every observer is guaranteed to see the updated value is the **inconsistency window**. Eventual consistency is a form of weak consistency: if no new updates are made, eventually all accesses return the last updated value. Read-your-writes means a process that wrote a value later sees that value. Monotonic reads mean that once a process has seen a value, later accesses do not return an earlier value. https://www.allthingsdistributed.com/2008/12/eventually_consistent.html. Invent no duration for any window the essay discusses.

A nightly appointment file is a scheduled inconsistency window between the clinic's book and every consumer of that book. During the day the clinic may cancel a session or fill a chair. The assistant still serves yesterday's loaded picture until tonight's complete file is loaded. A daytime request accepted into a queue is a second observer: the assistant holds the request, and the clinic's book has not yet confirmed a chair. Those disagreements are why a live-slot sentence is false on a file-only path.

Read-your-writes still matters inside the window. The patient who submitted a request should see that queued request on the next screen. Seeing the request is not confirmation of a chair. Once the patient has seen queued, a later screen should not return an earlier "no request" picture. Vogels notes that some products hide a short window behind the next page load. A nightly file lasts until the partner's next complete publication and the client's settlement rule. This lecture invents no length for that window. A readout that invents "confirmed by morning" has left the evidence.

Treat the loaded picture as eventually consistent with the clinic's book, label a stale picture after a missed night, and keep a daytime request queued until the client's confirmation rule has run. A live confirmation call that exists and has been proven, or a completed settlement the client treats as confirmation, would change the decision.

### Queued versus confirmed

Course words already in force: a **hold** is a short reservation; **queued** is the status when a site has no live slot API, and the day's background already says a booking at Ain stays queued for the nightly file; **booked** is a confirmed chair.

FHIR scheduling uses four resources. A **Schedule** contains bookable time for an actor and a planning horizon. It does not itself list appointments. A **Slot** is one interval on a schedule, with a status such as `free`, `busy`, `busy-unavailable`, or `busy-tentative`. FHIR says a time indicated as available does not guarantee that an appointment can be made. An **Appointment** is the booking of a healthcare event. Its status includes `proposed` (acceptance not finalized, time maybe unset), `pending` (some or all participants have not finalized acceptance), `booked` (confirmed to go ahead at the stated time), and `waitlist` (held until a slot or service is available). An **AppointmentResponse** is a participant's reply: `accepted`, `declined`, `tentative`, or `needs-action`. When several systems are involved, participants reply with AppointmentResponse entries, and the Appointment's overall status is updated after those replies. https://hl7.org/fhir/R4/schedule.html https://hl7.org/fhir/R4/slot.html https://hl7.org/fhir/R4/appointment.html https://hl7.org/fhir/R4/appointmentresponse.html.

A file-only clinic may publish none of those four resources as a live call. A nightly extract of local slot rows is a picture of a book. It is not a FHIR Slot search, and it is not an AppointmentResponse. IHE Scheduling names Find, Hold, and Book as separate transactions: https://profiles.ihe.net/ITI/Scheduling/volume-1.html.

HTTP 202 Accepted means the request has been accepted for processing, and processing has not completed. RFC 9110 names a batch process that runs once a day as a purpose of 202. A 200 response with a booked body is a different claim. https://www.rfc-editor.org/info/rfc9110/#section-15.3.3.

Keep these objects apart: accepted intake, queued request, booked chair, hold, waitlist, notice, and, where FHIR is used, one participant's AppointmentResponse. A failed notice leaves a queued booking queued. The contract holds queued and treats booked, on a path that cannot book live, as a fault. Patient language says the request can be taken, the request stays queued, and confirmation waits for the nightly file or a named human path, with no invented wait. Coordinators also need the owner of the queue after the file loads. The lecture leaves Al-Waha's status word and confirmation rule in the day's files. The question remains: has the system of record confirmed a chair?

### HL7 SIU as a comparison

Week 2 Day 02 already placed SIU beside ADT, ORM, and ORU. SIU is Schedule Information Unsolicited. HL7 v2 chapter 10 defines placer applications that request bookings, filler applications that own the schedule, and auxiliary applications that receive notices. An SIU message is the filler's unsolicited notice that a schedule changed. The receiver answers with a general acknowledgement. https://www.hl7.eu/HL7v2x/v28/std28/ch10.html.

Recognition-depth triggers include S12 for a new booking, S13 for a reschedule, S15 for a cancellation, S17 for a deletion entered in error, and S26 for a no-show. Those notices travel because the filler's book changed. A nightly file is a full picture on a business cycle, with no intraday notice. A FHIR Appointment update is a third shape. Invent no SIU field the day's files have not named. Ask which shape the partner actually runs. Refuse to treat a nightly file as an SIU stream, or an SIU acknowledgement as settlement of the assistant's queue.

### Compensating pending UX

Pending UX is the product compensation for an inconsistency window the interface cannot close now. The screen, the notice, and the coordinator view make the unfinished confirmation visible. Week 1 Day 03 used compensation for a saga undo. Today's compensation is a status sentence.

The compensating sentence says the request was taken, the request stays queued, and confirmation waits for the nightly file or the named human path. It invents no wait duration, no clock time, and no "you will hear shortly." A spinner that implies confirmation in this conversation, a notice that says booked after a queued result, and a coordinator board that hides the queue are false compensations. After settlement, if the client's rule confirms the chair, the sentence may change. After a missed night or a failed notice, the booking sentence stays queued.

### Request replay on a queued booking

Week 1 Day 03 taught idempotency on events. A queued booking needs the request form of the same habit. A patient may tap twice. A chat client may retry after a timeout. If each attempt creates a new queued row, the overnight job inherits two requests for one chair. A replay is a second delivery of the same request identity. The store keeps one queued request. A new identity is a new request. The identity belongs to the request, not to the notice and not to the file. Settlement that sees the same queued identity twice applies it once. The day's files hold the identity. This lecture asks: what stable identity makes a second tap a replay?

### Smoke, suite, probe, canary, and PRR

Google SRE's *Testing for Reliability* chapter places smoke tests among system tests. Smoke tests check basic but critical behavior. They short-circuit additional and more expensive testing. https://sre.google/sre-book/testing-reliability/.

A canary exposes a slice of production traffic to a new release. Smoke asks whether the critical path still answers. A canary asks whether the new release behaves under real traffic. https://sre.google/sre-book/release-engineering/. https://sre.google/workbook/canarying-releases/.

A Production Readiness Review is a different instrument again. Google SRE describes a PRR as the review that identifies a service's reliability needs before an SRE team accepts production responsibility. The review examines production setup, operational readiness, monitoring coverage, and whether owners can work with the operating team. It is a prerequisite for that handover of production ownership. It is not a smoke of yesterday's URL, not Wednesday's journey suite, not a health probe, and not a canary of a new clinic path. https://sre.google/sre-book/evolving-sre-engagement-model/. This Friday's job is smoke, then the change, then the readout. A later operations stage may hold a fuller review. This lecture does not answer what that later stage adds.

Yesterday's health probe is a production signal. Day 03's journey suite is a functional suite. Day 04's deploy checks proved a named, probed, hashed service. Friday smoke re-asks whether that service is still the service Thursday left behind. These five instruments answer five questions.

The day's ladder is smoke of yesterday's URL, probe, image account, credential path, and router; then the change; then the day's contract, file rules, notice rule, and replay rule as the change tests; then the full Week 2 suite as the regression net. A canary, if the client uses one, is a later release habit. A PRR, if the client uses one, is a later ownership review.

On a private-cloud assistant, smoke covers the facts yesterday's deploy made true: the URL answers, the health probe reports the registered hash, the image account is non-root, production reads the production credential, and the router stays on the private endpoint. Smoke compares the hash and leaves it unprinted.

Smoke comes first because a change request creates pressure to start building. Drift can arrive overnight. A green suite from Wednesday leaves Thursday's URL unrechecked. If smoke fails, the morning's work is repair of the base. The new clinic path does not exist until the change is implemented. A health signal answers the operator's real question: https://sre.google/sre-book/monitoring-distributed-systems/.

### Honest scope and monitoring blind spots

Honest scope is residual-risk disclosure in operational language. NIST AI RMF Manage 1.4 asks the organization to document residual risk to downstream acquirers and end users, and to disclose known limitations and conditions of safe operation. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf. A readout that names inclusion and omits the live-slot limit hides residual risk from steering.

A non-goal is a plausible goal that was explicitly excluded, with the reason. "Live confirmation at the file-only clinic" is a real non-goal when the interface has no live call. https://www.industrialempathy.com/posts/design-docs-at-google/. Week 1 Day 05 already taught the readout as a decision request.

Three audiences need three sentences. The patient sentence says the request can be taken, the request stays queued, and confirmation waits for the nightly file or a named human path, with no invented wait duration. The operator sentence names the URL, the probe, the file path, the missed-night rule, the queue status, the restore path, and the three file events. The steering sentence names what smoke showed, what was sequenced, what the interface offers, what a patient will see, what monitoring exists today, which model serves, what the team still asks, and what the deployment does not yet do. The deployment note, the readout, and the patient sentence must agree.

Starter monitoring may still be request rate, error rate, and model latency. Those three signals can stay green while the file path is already wrong. Google SRE names latency, traffic, errors, and saturation as the four golden signals, and it also names implicit errors: a success response that carries the wrong content. A booked sentence after a queued result is that kind of implicit error. A board that counts HTTP success will not see it. The later operations stack is a later week. This lecture asks which later week holds that stack. It does not answer what that stage adds.

Blind spots that belong on Friday's known-limit list include these. The board may not see whether last night's complete file arrived, whether the consumer loaded that file, or whether settlement ran. It may not see a stale picture after a missed night, a partial load, a queued request narrated as booked, a notice failure, a replay that created a second queued row, or an inconsistency window that is still open. A green URL is a fact about the assistant process. It is not a fact about the clinic's book.

"Include the clinic" cannot be tested. "A daytime request returns the status the interface names, and the readout refuses a live slot" can be tested.

### Healthcare change lifecycle

A health IT change that alters what a patient is told about an appointment is a clinical-safety-relevant change, even when the assistant does not diagnose or triage. The harm is operational: a family travels to a chair that was never confirmed; a coordinator works a queue nobody owns; a missed file is treated as an empty clinic.

NHS DCB0129 applies clinical risk management to manufacturers of health IT. DCB0160 applies it to organizations that deploy and use health IT. A modified system reopens clinical risk management in proportion to the change. A named Clinical Safety Officer, a senior clinician, owns that process. These are UK public examples, cited as background. https://digital.nhs.uk/services/clinical-safety/clinical-risk-management-standards. WHO's ethics and governance of AI for health keeps humans in control of care decisions. Transparency includes telling people what the system can and cannot do. https://iris.who.int/handle/10665/341996.

The course rule remains: a clinician assigns urgency. The assistant does not triage. Hazard workshops, safety-case templates, and care protocols sit outside this lecture.

The high-level healthcare change lifecycle for this Friday is: record the change; read the partner interface and the zone map; ask whether the change alters what a patient is told about a chair, a wait, or a handoff; smoke the running service; implement only the path the interface supports; verify status language, file rules, notice rules, and replay rules; tell operators how to restore yesterday's service; tell steering what is live, what is queued, and what is promised as queued work against the nightly file; keep clinical urgency with a clinician; leave the look-back.

Clinic hours, weekend, and a later hours change are operating constraints. A Friday inclusion that lands during clinic hours still has to tell the booking desk what a patient will hear. The lecture does not invent the running engagement's window. Course laws stay fictional. Nothing in this chapter is legal advice.

### Sequencing versus promising, and saying no with a sequence

Sequencing is an order of work. Promising is a claim about capability. A sequenced plan says: smoke yesterday's URL; then implement the change request against the nightly file; then read out what patients will see; then look back. That plan accepts the leader's request as work. A live slot at the file-only clinic waits for a live interface that exists and has been confirmed. A promising plan says the clinic is included, so booking there is live. That sentence skips the interface and the queue.

A professional no is a sequence, not a bare refusal. The team can say: the live slot is unpromised; the recorded change will include the clinic as queued work against the nightly file; smoke comes first; the readout will name the limit; a later live interface, if the client publishes and proves one, is the evidence that would reopen the live-slot question. That sequence accepts the inclusion request as work the interface can keep. A bare "no" leaves the leader with no path. A bare "yes" leaves the patient with a false chair.

### Zones, contracts, and the deployment note

The architect maps two surfaces. The assistant URL stays on the private cloud. The file path sits in the hospital data-center zone. The drop-path credential is a production secret. The application contract says what a caller may trust: a queued result holds, a replay of the same request leaves one queued row, and a live-slot fault that reports booked on a file-only clinic fails. Yesterday's deployment note remains the operator's page. Today it gains the clinic path and the change sequence, and it keeps the refusal of a live-slot promise the file interface cannot confirm.

## 8. Worked example on the parallel case

Return to Layla Outpatient Group and Palm Court. The facts below are invented for this parallel case. They are the facts a careful team wrote after recording the change request and reading the scheduler note.

### Record the inclusion request

The team recorded the inclusion request before building. The record named Palm Court, the operations lead, the follow-up reason, and the Friday sequence: smoke, then the change, then the readout, then the look-back. The identifier stayed on the group's change page. The request was in force as a request. The design waited for the scheduler note.

### Smoke yesterday's URL

The team smoked yesterday's URL before opening the consumer. The URL answered. The probe still reported the registered hash. Production still read the production credential. The image was still non-root. The router still pointed at the private endpoint. The hash stayed unprinted. Wednesday's suite remained the regression net. No canary of a Palm Court path existed yet. No PRR was claimed.

### Read the scheduler note and the drop path

The scheduler note said that Palm Court publishes a full appointment file once a night over SFTP, that the producer writes a temporary name and renames the file when the write finishes, that the last complete file wins, and that there is no intraday confirmation call. Palm Court's invented note also said the clinic publishes no SIU feed and no live FHIR Slot search. A missed night leaves the previous file in place, labeled stale. A present empty file is an empty published book, a different event from a missed night. A truncated file is refused. A file that fails schema is refused. A daytime booking request returns queued. Confirmation, in Palm Court's invented note, waits until a later complete file lists the chair after the clinic's overnight job has processed the queue. Arrival of the complete file, load of that file, and settlement of the queue were named as three events. The starter consumer had copied the main hospital's booked status onto Palm Court, loaded a file still under its temporary name, confirmed a chair after a failed notice, and created a second queued row on a second tap.

The operations lead claimed Palm Court could be included today in the same way as the main hospital. The scheduler note described a nightly complete file and no live confirmation call. The request was queued work against that file, with missed-night keep, complete-file load, notice failure leaving queued, and a second tap treated as a replay.

### Refuse the starter path and keep the daytime request queued

A daytime Palm Court request returned queued. Pending language said the request had been taken, stayed queued, and waited for the nightly file, with no invented wait. The overnight job owned the queue after load, which was Palm Court's invented rule. The patient could see the queued request. Seeing it was not confirmation of a chair.

### Apply complete-file replace, missed-night keep, and the three file events

Arrival, load, and settlement were recorded as three events. A second load of the same complete file left the same picture. A missed night kept yesterday's file, labeled stale, and left queued requests queued. A file still under its temporary name stayed unloaded. A schema failure kept the previous complete picture. A successful load with a failed overnight job left the queue unsettled.

### Keep queued when the notice fails, and keep one row on replay

A notice that failed after a queued Palm Court request left the booking queued. The message path and the booking path stayed two events. A second tap of the same Palm Court request left one queued row. A later distinct request remained a distinct request, under Palm Court's invented rule.

### Map URL and file path to two zones

The assistant URL stayed on the private cloud. The SFTP drop path was mapped to the hospital data-center zone. Patient rows in the file stayed inside the hospital zone and the private cloud. The external model did not receive the file. The drop-path credential stayed on the production path and out of the note.

### Update the deployment note

Yesterday's headings stayed. The note added the clinic path and the change sequence, named the change identifier, sequenced the change after smoke, placed the file path in the hospital zone, stated queued status, completeness, missed-night keep, arrival, load, settlement, replay, the three rollbacks, and the known limits: no live slot at Palm Court, starter monitoring, file-path blind spots, and the clinical boundary.

### Write Palm Court's readout

Palm Court is the parallel case, so the readout may be written here in full. The lab is where Al-Waha's readout is written from the day's evidence.

**Smoke.** Yesterday's URL, probe, production credential, non-root image, and private router still held. The hash stayed unprinted.

**Change.** Inclusion of Palm Court was sequenced after smoke. The change implemented the file reader, queued daytime status, complete-file replace, missed-night keep, notice rule, replay rule, and contract.

**File.** Palm Court publishes a full appointment file once a night over SFTP to the hospital zone. Rename-on-complete, last complete file wins, missed-night keep labeled stale. No intraday call, no SIU feed, no live FHIR Slot search. Arrival, load, and settlement remain three events.

**Patients.** A daytime request stays queued. Confirmation waits for a later complete file after the overnight job, Palm Court's invented rule. Pending language invents no wait. A failed notice leaves queued. A second tap leaves one queued request.

**Monitoring.** Starter boards still cover request rate, error rate, and model latency. They do not by themselves show file arrival, load, settlement, a stale picture, or a queued chair narrated as booked.

**Model.** Yesterday's private-cloud model still serves. Patient data stays off the external model.

**Asks.** Accept Palm Court as queued work against the nightly file. Accept that a live slot is unpromised. Name the later week for the fuller operations stack.

**Limit.** Inclusion is queued work. A live slot is unpromised. The no is sequenced: smoke, queued inclusion, readout of the limit, and a later live interface if the group publishes and proves one. No invented wait, hash, or clinic code.

The look-back recorded keep, drop, and open. Keep the smoke habit, the recorded change, the queued status, the complete-file rule, the pending language, and the replay rule. Drop the starter path that confirmed a chair the interface could not confirm, drop the partial load, and drop the second queued row on a second tap. Leave open the later operations stack, and any live Palm Court interface the group has not published.

### Evidence for the go decision

Smoke held. A daytime request returned queued. A missed night kept yesterday's file. Load replaced the picture. An unfinished write stayed unloaded. Settlement remained a later event. A failed notice left queued. A second tap left one row. The contract rejected booked on this path. Steering heard queued inclusion and a sequenced refusal of a live slot.

## 9. Judgment under client constraints

Leaders often compress inclusion into a date. "Include the clinic today." "Families already go there." "The assistant is live, so booking should be live." Each sentence is a claim or a wish. The constraint that binds is the recorded change request, the scheduler interface, the zone map, and yesterday's deploy evidence.

Time pressure is real. Friday readout may already be on the calendar. Smoke first, sequence the change, and tell steering what the readout will be able to confirm. "Today" on a Friday inclusion is ordinary scope. The emergency path restores a failing service or closes a severe security hole.

Symmetry treats the smaller clinic as if it should confirm a slot because the main hospital can. The interface is the fact. Two clinics in one group can have two clocks. One clinic may publish SIU or a live Slot search. Another may publish only a nightly file.

A queued sentence can feel colder than a booked sentence. A false booked sentence can send a family toward a chair the clinic never confirmed. Compensating pending UX makes the unfinished confirmation visible and invents no wait.

A missed night leaves stale slots as a real risk. Label the picture as the previous file and keep operations informed. A file that has started to arrive is still an unfinished transfer. A complete file that is present may still be unloaded. A loaded file may still leave the queue unsettled. A partner spec that says `pending` or returns 202 has accepted work, and confirmation of a chair still waits for the system of record. A timeout or a second tap can look like a second booking.

Clinical-safety pressure asks for a named clinical owner when a scheduling change alters what a patient is told. UK DCB pages are a public example. A clinician still assigns urgency. NIST, ITIL, FHIR, HTTP, HL7 SIU, Hohpe, Vogels, SRE, and DCB pages are maps. The client's issued interface and change request are the facts.

Hiding the limit trains the client to treat a queue as a live book. The professional readout names the limit in the same meeting that names the inclusion, and it names the sequence that can still be kept. Judgment also refuses a live slot at a file-only clinic, a smoke skip, a deployment note that drops yesterday's probe facts, a readout written before the change, an invented wait, and clinic codes, hashes, tokens, or identifiers in a prompt or a shared note. Emergency wording is handed to a human.

## 10. How this appears in Al-Waha

Al-Waha is the running engagement. This section uses only facts already released by this morning. It asks questions. It does not answer them. It does not write the steering readout. It does not name a clinic code, a hash, a token, a quota figure, or a national identifier. It does not answer what Stage 2 adds to monitoring.

Yesterday you left with a private-cloud URL, a health probe that reports the registered hash, and a deployment note. Booking from chat waited. The case has already said that some hospital systems send a nightly file, and that some facts arrive late. Week 1 already taught that a site with no live slot API returns queued. Week 2 Day 02 already named SIU as a scheduling family. This morning steering asks to include Ain. The day's background says a booking at Ain stays queued for the nightly file. A live slot at Ain remains unpromised. The Week 2 page already treats a live slot at Ain as outside the release that would allow booking from chat. The background also says a patient at Ain sees a queued booking. Clinic codes stay in the day's files.

Hold those sentences as the morning's starting facts. Then read Ain's interface in the day's packet, and take the questions to the files.

- What did steering ask this morning, and which page records the change?
- Which page describes Ain's interface?
- After you read Ain's schedule interface, is the partner offering a live confirmation call, a nightly file, an SIU feed, a FHIR Schedule or Slot search, or a named combination?
- The background already says a booking at Ain stays queued for the nightly file. Which sentence in the interface note supports that queued status?
- Why can the assistant accept a request at Ain and still refuse to promise a live slot there?
- What completeness or missed-file rule do the day's files actually state?
- What do the day's files say about file arrival, file load, and settlement as separate events, if they say anything?
- What must the smoke test still show about yesterday's URL, probe, image, credential path, and router before the change is treated as started?
- Where does the assistant URL sit on the zone map, and where does Ain's file path sit?
- What should happen to the loaded picture when tonight's file arrives, and what should happen when a night is missed? Read the interface and the day's files. Invent no rule.
- Which status word does a daytime request return, and which patient sentence matches it?
- What pending language would match that status, without inventing a wait?
- If a patient or the assistant sends the same daytime request twice, what do the day's files say about the second delivery?
- If a notice fails after a daytime request at Ain, what do the day's interface and the day's files say about the booking status?
- The deployment note already carries yesterday's headings. Which facts must today add so that an operator can see the clinic path and the change sequence?
- The sprint names smoke, the change, the readout, and the look-back. What goes wrong if the readout is booked before smoke?
- The readout must say what the deployment does not yet do. Which live capability must that readout refuse to promise at Ain?
- If you refuse that live capability, which sequence can you still offer steering?
- Starter monitoring still names request rate, error rate, and model latency. Which file-path and status facts can those boards leave unseen?
- Which later week holds the rest of the operations stack, and what does the day call that later stack?
- Booking from chat has waited through Week 2. After Ain is included, what status remains honest for a daytime request there?
- Why can Ain not confirm a slot today, according to the files you will read in the packet?
- What does the later operations stack add to monitoring, according to the day's pages?

Write your private answers only after you have read the day's files. Do not copy a clinic code, a hash, a token, a quota figure, or a national identifier into a lecture note, a prompt, or a shared channel. Do not draft the steering readout in this lecture. The lab is where you write the readout from the evidence. Leave the Stage 2 monitoring question for the day's pages.

## 11. Failure modes of weak FDE work

Weak change work fails in ordinary ways. These modes are generic. They are the habits a later client will also punish.

**The leader's inclusion sentence is treated as the design.** The team builds the capability the sentence implied, and never reads the partner interface.

**The leader's sentence is implemented before it is recorded.** Later notes cannot cite an identifier. The change is unscheduled.

**A Friday inclusion is run as an emergency change.** Smoke is skipped. The interface is skipped. Ordinary scope spends the restore path.

**Symmetry replaces discovery.** Because one site has a live API, every site is given a live booking path in the consumer.

**Smoke is skipped, or replaced by Wednesday's green suite.** The running URL can drift overnight. A suite that passed on a development world does not re-prove Thursday's probe, credential path, image account, and router.

**A probe, a canary, or a PRR is treated as Friday smoke.** A health signal, a slice of live traffic, and an ownership review answer different questions.

**A queue is dressed as a confirmation.** Patient language says "booked" because that word feels finished. A 202 or queued result is narrated as booked.

**Pending language invents a wait.** The screen says the chair will be confirmed by a named hour the interface never promised.

**A missed delivery is treated as an empty system of record.** An empty published book and a missed night are treated as the same event. A partial file is loaded.

**Arrival, load, and settlement are collapsed into one event.** A file that arrived is narrated as loaded. A file that loaded is narrated as settled.

**A nightly file is treated as an SIU stream, or a free Slot is treated as a booking.** The partner's actual scheduling shape is skipped.

**A second tap creates a second queued chair.** A notice failure is treated as a booking result.

**Starter monitoring is treated as coverage of the file path.** Request rate, error rate, and model latency stay green. A missed file, a skipped load, or a false booked sentence never appears on the board.

**The deployment note forgets yesterday.** The three rollbacks are mixed into one unnamed undo.

**The readout is a feature tour, or a live slot is refused with a bare no.** Steering sees screens, or hears a refusal with no sequence. Residual limits stay unsaid.

**A scheduling-status change is treated as a wording tweak with no clinical-safety owner.** Urgency still belongs to a clinician.

**The look-back is skipped, and the author remains the operating model.** After the engineer leaves, only the original builder can say whether a clinic is live or queued.

## 12. Field checklist

Use this list when a client asks you to include a site. It is a habit, and the day's lab remains the procedure for Al-Waha.

- Record the change. Name the identifier, the requester, the scope, the reason, and the sequence.
- Read the partner interface before writing the consumer. Ask whether a live confirmation call, an SIU feed, a FHIR Slot search, or only a nightly file exists.
- Read transport, schema, completeness, and missed-file rule from the same packet.
- Smoke yesterday's URL, probe, image account, credential path, and router. Stop the change if smoke fails. Keep suite, probe, canary, and PRR as different instruments.
- If the partner is file-only, return queued for a daytime request. Promise a live slot only after a live interface exists and has been confirmed.
- Load a file only after the partner has finished publishing it. Distinguish four absences, and distinguish arrival, load, and settlement.
- When a night is missed, follow the partner's rule. Read the files. Invent no rule.
- Name the inconsistency window. Invent no duration. Show compensating pending language. Invent no wait.
- Keep a queued booking queued when a notice fails. Treat a second delivery of the same queued booking as a replay.
- Map the URL to the private cloud and the file path to the hospital zone. Keep drop-path credentials on the production path.
- Keep yesterday's deployment-note facts. Add the clinic path and the change sequence. Name three rollbacks if they differ.
- Disclose residual limits to patient, operator, and steering, including monitoring blind spots.
- Sequence smoke, then the change, then the readout, then the look-back. Refuse a live-slot promise, and name the sequence that can still be kept.
- Keep clinic codes, hashes, tokens, and identifiers in the files that hold them. Keep clinical urgency with a clinician.

## 13. Artifact standard

This day produces two written pieces that operations and steering will keep: an updated **deployment note**, and a **readout of what the deployment does not yet do**. A short look-back sits beside them. The catalog bar for the deployment note still applies. Today's addition is the change sequence and the honest limit.

### Deployment note

The note must still contain artifact identity; scope of change; pre-deploy evidence; go or no-go; rollout shape; monitoring; rollback target; operator steps; and known limits. Yesterday's identity remains. This chapter does not print the hash.

Today the scope of change includes the named clinic, the file path, and the queued status. Pre-deploy evidence includes Friday smoke. Go requires smoke to hold and the file-only path to return queued. The note names the change request, sequences it after smoke, places the file path in the hospital zone, states the missed-file and completeness rules as the interface states them, names arrival, load, and settlement if the files distinguish them, names the replay rule, and names the three rollbacks if they differ. It does not promise a live slot the interface cannot confirm.

Known limits now include the unpromised live slot, starter monitoring, the monitoring blind spots on the file path and on queued-versus-booked language, and any booking path that still waits. The clinical boundary stays.

### Readout of what the deployment does not yet do

The readout is a decision note for steering. It answers what smoke showed, what change was sequenced, what file path the clinic offers, what a patient will see, what monitoring exists today, which model serves, and what the team still asks. It says what the deployment does not yet do. On a file-only clinic, that includes a live slot. Inclusion can be true as queued work and still false as a live book. The readout invents no wait figure, no hash, no token, and no clinic code. It refuses a live slot the interface cannot confirm, and it names the sequence that can still be kept. The lab is where you write Al-Waha's readout from the day's evidence. Palm Court's readout in Section 8 is a parallel-case illustration of the bar.

### Look-back

The look-back is short. It records what to keep, what to drop, and what remains open. Keep the smoke habit, the recorded change, the queued status, the pending language, and the replay rule. Drop a starter path that confirmed a chair the interface could not confirm. Leave open the later operations stack, and any live interface the client has not published. Google's postmortem culture is the public companion: https://sre.google/sre-book/postmortem-culture/. Keep the Friday look-back short.

## 14. Bridge into the student copy

Open `Version 02/Week 02/Day 05/Student_Copy`. Read `00-background.md` first, then follow the numbered chapters in order. This lecture chapter has taught the idea: recorded change, file-only integration, drop-path completeness, eventual consistency, arrival load and settlement, queued work, pending language, request replay, smoke tests, honest scope, monitoring blind spots, healthcare change at high level, and sequencing versus promising. The student copy carries the procedure. Read the change request and Ain's interface in the day's packet. Leave clinic codes in those files. Do not paste them into a prompt. Do not look for the lab steps here.

Stay inside today's folder. Leave `Solution_Copy` closed until the finish chapter says the day is done. Leave the grader's private build folder closed. Do not paste a clinic code, a hash, a token, a quota figure, or a national identifier into a prompt.

When the checks have passed, return to this chapter's review questions and the transfer prompt. The transfer prompt is about your own organization. The expert companion for this day holds remaining mechanisms, Palm Court drills, and primary sources. It does not do the lab.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. A leader asks you to include a clinic today. Which two documents do you read before you change the consumer, and what does each document decide?
2. What is the difference between a recorded change request and an approved design?
3. What is file-only integration, and why does a live booking tool wait until the partner publishes a live confirmation call?
4. What is an inconsistency window, and why does this lecture invent no duration for it?
5. Why are file arrival, file load, and settlement three events?
6. Why is a partial file a different event from a missed night?
7. What does queued mean, and which patient sentence becomes false if the assistant reports booked after a queued result?
8. What does compensating pending UX show, and what must it refuse to invent?
9. What does HTTP 202 fail to promise?
10. What do FHIR Schedule, Slot, Appointment, and AppointmentResponse each describe, and why does a free Slot fail to guarantee a booking?
11. What does an HL7 SIU notice tell a consumer that a nightly file does not tell it during the day?
12. A patient taps twice on a queued booking. What should the store keep, and why is the second tap a replay?
13. What does a smoke test check on a private-cloud assistant, and why does it come before the change?
14. Why is smoke a different instrument from a suite, a probe, a canary, and a PRR?
15. Tonight's file does not arrive. What should happen to yesterday's loaded picture, and why is clearing the picture a different error from labeling it stale?
16. A notice fails after a queued booking. Which status should remain, and why is the notice a separate event?
17. Which file-path and status facts can starter request, error, and latency boards leave unseen?
18. Why can a team sequence inclusion of a clinic and still refuse to promise a live slot there? What sequence belongs with that refusal?
19. Which two surfaces belong on the zone map after a file-only clinic is included, and which zone does each surface occupy?
20. What must a Friday readout say about a capability the interface cannot confirm?
21. Which sentence is a claim, and which sentence is a fact: "the clinic is included, so booking is live"; "the interface note describes a nightly file and no intraday confirmation call"?
22. Name the three rollbacks a Friday change may need, and say what each one restores.
23. What high-level question does a scheduling-status change reopen for clinical safety, and who still owns urgency?

### Transfer prompt

Think of a partner system in your own organization that still publishes a nightly file, or any other batch extract, and offers no live confirmation call. Without copying personal data or secrets into your notes, answer these questions. What does a daytime request honestly return? What happens when a night's file is missed? What completeness rule does the partner use? Who owns the queue after the file loads? Which of arrival, load, and settlement can fail on their own? What pending language would you show, without inventing a wait? What identity would make a second tap a replay? What would a smoke test of the current production URL check before a change starts? What would you refuse to promise in a steering readout, and which sequence would you offer with that refusal? What would the deployment note need to say so that an operator who did not build the consumer can still restore yesterday's service? Which facts would your current monitoring board leave unseen?

### Further reading

Public sources are summarized here. Read the primary pages when you need the full argument. None of these pages is the day's packet. Public standards teach the questions. The files answer the running engagement.

NIST SP 800-128 and CM-3 teach recorded, approved change: https://csrc.nist.gov/pubs/sp/800/128/upd1/final and https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final. ITIL 4 change enablement distinguishes standard, normal, and emergency change: https://www.axelos.com/resource-hub/practice/change-enablement-itil-4-practice-guide. ISO/IEC/IEEE 29148 asks for verifiable requirements: https://standards.ieee.org/ieee/29148/6937/. Hohpe File Transfer treats the file as the public interface and names staleness as the cost: https://www.enterpriseintegrationpatterns.com/patterns/messaging/FileTransferIntegration.html. IETF filexfer defines SFTP: https://datatracker.ietf.org/doc/html/draft-ietf-secsh-filexfer. Vogels names the inconsistency window and invents, for this lecture, no duration: https://www.allthingsdistributed.com/2008/12/eventually_consistent.html. FHIR R4 Schedule, Slot, Appointment, and AppointmentResponse are four scheduling objects; a free Slot does not guarantee a booking: https://hl7.org/fhir/R4/schedule.html https://hl7.org/fhir/R4/slot.html https://hl7.org/fhir/R4/appointment.html https://hl7.org/fhir/R4/appointmentresponse.html. IHE Scheduling separates Find, Hold, and Book: https://profiles.ihe.net/ITI/Scheduling/volume-1.html. RFC 9110 202 is noncommittal acceptance, including a daily batch: https://www.rfc-editor.org/info/rfc9110/#section-15.3.3. HL7 v2.8 chapter 10 defines SIU as a filler notice: https://www.hl7.eu/HL7v2x/v28/std28/ch10.html. SRE testing, canarying, PRR, and monitoring keep smoke, suite, probe, canary, and ownership review distinct: https://sre.google/sre-book/testing-reliability/ https://sre.google/workbook/canarying-releases/ https://sre.google/sre-book/evolving-sre-engagement-model/ https://sre.google/sre-book/monitoring-distributed-systems/. NIST AI RMF Manage asks for residual-risk disclosure: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf. DCB0129 and DCB0160 are UK clinical-safety examples: https://digital.nhs.uk/services/clinical-safety/clinical-risk-management-standards. WHO keeps humans in control of care decisions: https://iris.who.int/handle/10665/341996. Palantir's FDE note remains the operating test: https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87.

Course laws in this rehearsal are fictional. Nothing in this chapter is legal advice.

When you have finished this chapter, open the Day 5 student copy and begin with the background page.
