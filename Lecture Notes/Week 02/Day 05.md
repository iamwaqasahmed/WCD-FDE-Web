# Week 2 Day 05 — Sequence a change the interface can actually keep

Read this chapter before you open that day's `Student_Copy`. It teaches the professional idea of a recorded change against a file-only scheduler. The lab chapters carry the procedure.

The client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

The parallel case is Layla Outpatient Group and its Palm Court clinic. The skill is the same skill you will need on the running engagement: record a change, smoke a running URL, read the partner interface the client actually operates, keep a daytime request in the status the interface can support, and tell steering what the deployment still cannot confirm.

## 1. Field vignette

Layla Outpatient Group is a fictional private clinic group. Yesterday its status assistant reached a private-cloud URL. The health probe reported the registered model hash. Production used the production credential. The container ran as a non-root account. Operations held a deployment note and a short set of operator steps. Booking at the group's main hospital used a live slot interface. That path had been proven on the development world and then left waiting for a later release.

On Friday morning the group's operations lead asked the team to "include Palm Court today." Palm Court is a smaller clinic in the same group. Families already travel there for diabetes and eye follow-up. The lead wanted the assistant to offer Palm Court slots in the same conversation that already answers status questions. The sentence sounded like a scope addition. It was a request to record. Recording and design still waited.

The team wrote the request down before anyone opened the consumer. The recorded request named the clinic, the requester, the reason families already used the site, and the Friday sequence the operations lead wanted. Then the team read Palm Court's scheduler note. The Palm Court scheduler published no live slot call. Each night it wrote a full appointment file over SFTP, the SSH File Transfer Protocol, into a drop folder in the hospital data-center zone. A drop folder is a directory the producer may write and the consumer may read. The last complete file that arrived was the file the clinic treated as current. There was no intraday call that could confirm a chair at 10:40. A booking request sent during the day could be accepted as work. It could not be confirmed as a live slot.

A second operational fact sat on that drop path. The scheduler wrote the night's file under a temporary name and renamed it when the write finished. A consumer that opened the file while the write was still in progress could load a partial book: half a morning list, a truncated afternoon, a clinic picture the scheduler had never published. Completeness was part of the interface. The last complete file won. A file that had started to arrive was still an unfinished transfer.

The starter path the team inherited treated every clinic as if it had the main hospital's live interface. A daytime request to Palm Court returned a booked status. A night when the file failed to arrive cleared the previous day's slots, as if absence meant an empty clinic. A file that was still being written was loaded as if the rename had already happened. A notice that failed after a queued request still told the patient the chair was confirmed. Steering had asked for inclusion. The starter path had answered with a promise the interface could not keep.

The professional work was to record the change, smoke-test yesterday's URL, read Palm Court's interface and drop path, keep a daytime booking queued for the nightly file, refuse a partial load, and write a readout of what the deployment still does not do. Inclusion was sequenced. A live slot at Palm Court was left unpromised.

## 2. Why this day exists in an FDE engagement

Week 2 has been a connect-and-deploy week. Sign-in, feeds, a suite that can go red, and yesterday's private-cloud URL made a service real. They left every clinic's scheduler on its own clock. A forward deployed engineer integrates with the systems the client actually runs. Some facts arrive as events. Some still travel as older hospital messages. Some arrive as a nightly file. A live booking is promised only where a live interface can confirm it. The competency under load today is integration, together with honest communication to operators and executives.

The day also sits on claim, request, and fact. "Include the clinic" is a request. "The assistant can book there live" is a claim until the interface confirms it. The nightly file, the completeness rule, the missed-night rule, and the queued status are facts a later reader can point at.

Week 1 already taught that a site with no live slot API returns queued, and that a hold is a short reservation. Today the missing piece is the file path Week 1 left unnamed, and the change sequence a running private-cloud service now requires.

The engagement lifecycle names this Friday as the close of test and deploy. Test and deploy closes when the running service has been smoked, the change has been sequenced against the interface the client actually runs, and steering has heard the limit. Week 2 is done when the assistant is signed in, tested, and deployed, and the site change is sequenced honestly.

A scheduling status is an access fact. A false confirmation can send a family toward a chair the clinic never confirmed. A missed night treated as an empty clinic can hide a full book. Those are operational harms, and they are relevant to clinical safety because access failures delay care. The lecture gives no care protocol. A clinician still assigns urgency.

## 3. Learning objectives

After this chapter you should be able to do the following.

- Record a change request and separate a leader's sentence from an approved change.
- Name the File Transfer style, and ask completeness, missed-file, and last-complete-file questions of a drop path.
- Explain file-only integration: a full file on a schedule, last complete file wins, and no intraday confirmation call.
- Distinguish accepted, queued, held, waitlisted, and confirmed, keep a notice failure as a separate event, and say what a patient may honestly be told.
- Place smoke, suite, probe, and canary as different instruments, and run smoke of yesterday's deployment before the change is treated as started.
- Sequence smoke, change, readout, and look-back, and refuse a readout that arrives before the smoke evidence.
- Keep yesterday's deploy facts in the deployment note, and add the change sequence and the known limit.
- Disclose residual limits to a patient, an operator, and steering, without promising a live slot the interface cannot confirm.
- Place the assistant URL and the file path on the zone map as two different surfaces.
- Walk a high-level healthcare change lifecycle without giving a care protocol.

## 4. Prerequisites, and what this chapter does not cover

You should already hold yesterday's private-cloud deploy: a URL, a health probe that reports the registered hash, production credentials on the production path, a non-root image, a team namespace, operator steps, and a deployment note. You should already know the three zones. The assistant URL sits on the private cloud. A hospital scheduler that drops a nightly file sits with the hospital data centers. Patient data stays off the external model. A clinician assigns urgency. The assistant does not.

You should already know that booking from chat has waited through the earlier Week 2 mornings. A URL leaves every booking path waiting for its own release. You should already know the Week 1 habit that a site with no live confirmation path returns queued, and that a hold is a short reservation. Today the missing piece is the file path and the change sequence.

This chapter does not cover the lab steps. It does not give commands, paste blocks, file replacements, check strings, or the day's solution. It does not write Al-Waha's steering readout. It does not name a clinic code, a hash, a token, a quota figure, or a national identifier. Those values, when the client has issued them, live in the day's files. Read this chapter for the decision. Open the student copy for the procedure. Read the clinic's interface in the day's packet. Do not guess the interface from this lecture.

## 5. Mental model

Hold nine objects in mind.

A **change request** is a named, scoped alteration of a system that is already running. A **recorded change** is that request after the client has issued it with an identifier and a sequence. The request is in force as a request once issued. The design is in force after the interface, the zone, and the smoke evidence have been read, and after non-goals have been named.

**File-only integration** is a partnership in which the system of record publishes a complete file on a schedule, and publishes no live call for the same fact. A **drop path** is the directory or SFTP location where that complete file appears. SFTP is a file service that runs over SSH.

**Queued work** is a request the assistant can accept and hold when confirmation must wait for a later file or a later human step. A **confirmation rule** is the client's rule for when a queued request becomes a confirmed chair. The day's interface note is the source of that rule.

A **smoke test** is a short check that yesterday's deployment still holds before today's change begins. A **canary** exposes a slice of live traffic to a new release. Smoke, suite, probe, and canary are different instruments.

**Honest scope** is the set of sentences the team will put in front of a patient, an operator, and steering, including what the deployment does and what it does not yet do. **Sequencing versus promising** is the day's central distinction: sequencing names the order of work; promising names a capability as available now.

Public status languages sit beside the course words. FHIR is the HL7 standard for healthcare resource exchange. FHIR Appointment status includes `proposed`, `pending`, `booked`, and `waitlist`. HTTP 202 Accepted means a request has been accepted for processing, and processing has not completed. Those vocabularies are reading skills for a partner spec. The day's interface remains the source of the status word the lab uses.

A useful picture is two clocks.

```
Private-cloud URL  --answers now-->  status paths already deployed
        |
        | daytime request at a file-only clinic
        v
     queued work  --waits-->  nightly complete file in the hospital zone
                                      |
                                      +--> last complete file wins
                                      +--> missed night: previous file remains, labeled stale
                                      +--> unfinished write: do not load
```

The assistant URL answers now, on the private cloud, for the paths yesterday already deployed. The file-only clinic's book updates when the nightly complete file arrives, in the hospital zone. A daytime request can cross from the first clock to a queue. It cannot jump the second clock and become a confirmed chair. The deployment note and the readout keep those clocks apart.

## 6. Decision rules and heuristics

Use these rules when a leader asks you to include a site "today." Section 7 teaches the machinery behind each rule.

**Record the change before building it.** A Friday sentence is a request to write down. The recorded request names identifier, requester, scope, reason, and sequence. The packet holds the identifier.

**Read the change request, then read the interface.** The request names the ask. The interface names what the site can confirm. A request in force as a request is still waiting to become a design.

**A Friday inclusion is a normal change.** It needs assessment, smoke, and a recorded decision. Emergency change restores a failing service or closes a severe security hole. Standard change is a pre-authorized, repeated procedure.

**Smoke the running deploy before the change.** If yesterday's probe, credential path, image account, or router has drifted, repair the base first. A failed smoke stops the change.

**Read transport, schema, completeness, and missed-file rule before writing a consumer.** Load a file only after the partner has finished publishing it. Treat missed night, empty published book, truncated file, and schema failure as four events.

**A file-only scheduler yields queued work.** A daytime booking stays queued for the nightly file. Last complete file wins when the interface says the extract is a full picture. A missed night keeps the previous file when that is the partner's rule. The day's files hold that rule. The same complete file loaded twice leaves the same picture.

**Accepted or 202 records intake of work.** Queued is a fact about the request. Booked is a fact about the clinic's book. A hold, a waitlist, and a notice are separate objects. A failed notice leaves a queued booking queued.

**Sequence the work. Promise only what the interface can confirm.** Smoke, then the change, then the readout, then the look-back. Keep yesterday's deploy facts. Yesterday's smoke files stay closed so rollback can be named.

**Two surfaces, two zones.** The assistant URL maps to the private cloud. The file path maps to the hospital data-center zone. Drop-path credentials are production secrets.

**Disclose residual limits to three audiences.** Patient, operator, and steering each need a sentence that matches the interface. The readout is a decision note. Known limits stay in the patient's language, with no invented wait duration.

**Clinical urgency stays with a clinician.** A red-flag phrase is still handed to a human. A scheduling-status change reopens the question of what a patient will be told, and who owns urgency.

**The day's files hold the client's confirmation rule.** This lecture teaches the questions. The interface note answers them for the running engagement.

## 7. Technical foundations

### Change control

A change is the addition, modification, or removal of anything that can affect a service. Changing a probed URL is a change. Changing an undeployed proof is ordinary development. A change request is the controlled record of that alteration. It has an identifier, a requester, a scope, a reason, and often a sequence.

The identifier matters because later notes must cite the same change. The scope matters because "include the clinic" can mean a status read, a queued request, a live book, a reminder, or a coordinator screen. The sequence matters because a change that lands before smoke, or a readout that lands before the change, leaves steering unable to tell what was shipped.

NIST Special Publication 800-128 places change control inside security-focused configuration management. The documented path is request, record, determine whether control applies, analyze impact, test, approve, implement, verify, and close. Unscheduled changes are work that altered the running service without a recorded decision. NIST SP 800-53 CM-3 requires the organization to decide which changes are controlled, to approve or disapprove them with security and privacy impact in view, to document the decision, to implement only approved changes, to retain records, and to oversee the work. CM-4 is the companion security-impact analysis. https://csrc.nist.gov/pubs/sp/800/128/upd1/final and https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final. PDFs: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-128.pdf and https://nvlpubs.nist.gov/NISTpubs/SpecialPublications/NIST.SP.800-53r5.pdf.

ISO/IEC 20000-1:2018 requires a documented change-management policy, recorded and classified requests, and an approval decision. The standard sits beside release and deployment management. The text is paywalled at https://www.iso.org/standard/70636.html. Cite the purpose. The cohort need not have bought the ISO text.

ITIL 4 renamed the practice change enablement. The practice exists to maximize successful change by assessing risk, authorizing the change, and managing the schedule. ITIL distinguishes three types. A **standard change** is pre-authorized, low-risk, and follows a known procedure. A **normal change** needs assessment and authorization. An **emergency change** restores a failing service or closes a severe hole, and it still leaves a record. A Friday inclusion of a clinic whose scheduler the team has not read is a normal change. Treating "include the clinic today" as an emergency skips smoke, skips the interface, and spends the emergency path on ordinary scope. AXELOS practice guide: https://www.axelos.com/resource-hub/practice/change-enablement-itil-4-practice-guide. PeopleCert practitioner page: https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-practitioner-change-enablement-3794.

PMI integrated change control records the request, analyzes impact on scope, schedule, cost, quality, and risk, and records approve, reject, or defer. A conversation in a corridor is still waiting to become a recorded request. Public excerpt of the sixth-edition process: https://www.pmi.org/-/media/pmi/documents/public/pdf/pmbok-standards/pmbok-guide-6th-edition-5th-printing.pdf. Course laws stay fictional. PMI is a map.

The FDE cut of that lifecycle is short. A leader's Friday sentence is a request to record. The recorded request names identifier, requester, scope, reason, and sequence. Impact analysis asks what yesterday's deploy, the partner interface, the zone map, patient language, coordinator ownership of the queue, starter monitoring, and clinical safety will feel. Smoke is part of test-before-implement, and also part of verify-the-base. Implementation stays inside the named scope. Yesterday's probe files stay as they were left, so rollback can be named. Verification is the contract, the file rules, the notice rule, and the updated note. Close is the readout and the look-back. A change that shipped without a recorded decision is an unscheduled change.

On this engagement, the FDE reads the change page the client issued. A CAB, or a Configuration Control Board, is a common oversight body named in NIST's discussion of CM-3. The FDE records the identifier in the deployment note, sequences the work, and treats a steering sentence as a request still waiting to become a design. If the client has a change authority, that authority decides. If the day's packet is the issued request, the packet is the record. The client's own change page, when issued, is the record that later notes cite.

A change request is in force as a request once the client has issued it. The design is in force after the team has read the partner interface and named the non-goals. The honest design includes the clinic on the path the interface supports, and it names the live slot as a non-goal of this change.

Three rollbacks stay distinct. Yesterday's deploy rollback returns the served hash to the previous registered row. Today's change rollback returns the booking path, file reader, notice path, and contract to the smoked base. A file rollback, if the client's rule allows it, returns the loaded picture to the previous complete file. Mixing those three rollbacks leaves the on-call engineer unable to restore service.

ISO/IEC/IEEE 29148 helps the change request itself. A well-formed requirement is necessary, unambiguous, and verifiable. "Include the clinic today" is still waiting to become verifiable. "A daytime request at the file-only clinic returns the queued status named in the interface note" can be checked by a later test. Standard page: https://standards.ieee.org/ieee/29148/6937/.

### File Transfer and the drop path

Many hospital and clinic systems still publish a nightly extract. The extract is a full file: the current picture of sessions, slots, or local codes, written once. Consumers load the file, replace the previous picture, and serve reads from that loaded picture until the next file arrives. This is file-only integration. It is a real integration, on a slower clock than a live API.

Hohpe and Woolf's File Transfer style is the canonical public source. Applications produce files that other applications consume, on a business cycle such as nightly. The file becomes the public interface. Integrators must agree on format, names, directories, uniqueness, who deletes old files, and how a reader avoids consuming a file that is still being written. Transfer between disks is part of the agreement when the two applications do not share a filesystem. Staleness is the central cost. A nightly extract can be a correct picture of last night and a lagging picture of this afternoon. Pattern page: https://www.enterpriseintegrationpatterns.com/patterns/messaging/FileTransferIntegration.html. An InformIT excerpt of the same style lists the operational agreements: https://www.informit.com/articles/article.aspx?p=169483&seqNum=2. Summarize those pages. The book remains the full argument.

SFTP is the usual hospital and clinic transport for that drop. The SSH File Transfer Protocol is a file service over SSH. It provides secure file transfer, and more generally remote file access, over an already authenticated SSH channel. It is a different protocol from FTPS, which wraps classic FTP in TLS. It is a different interface from a live appointment API. OpenSSH implements protocol revision 3 of the filexfer drafts. IETF draft: https://datatracker.ietf.org/doc/html/draft-ietf-secsh-filexfer. A drop folder is a directory the producer may write and the consumer may read. The scheduler writes. The consumer reads.

The professional habits around that folder are operational agreements. Agree the directory, the filename pattern, the encoding, and the schema. A recurring name that overwrites yesterday's file is a last-file-wins contract. A dated name that accumulates is a different contract. The consumer follows the partner's note.

Completeness is the first operational question. A reader that opens a file while the writer is still sending it can load a partial picture. Public operational practice uses a temporary name followed by rename, a companion marker written after the payload, or a checksum the reader can verify. SFTP rename semantics vary by server. OpenSSH offers a posix-rename extension because the widely deployed revision-3 rename does not guarantee atomic overwrite. OpenSSH extensions: https://www.sftp.net/spec/openssh-sftp-extensions.txt. Completeness practice: https://lists.mindrot.org/pipermail/openssh-unix-dev/2007-April/025294.html. The decision is to load a file only after the partner has finished publishing it. An industrial example of incomplete transfer appears in AWS Transfer Family notes: https://docs.aws.amazon.com/transfer/latest/userguide/transfer-file.html. The lab does not require AWS. A partial load invents a book the clinic never published.

Absence is the second operational question, and it has four forms. The folder is empty because the night was missed. The file is present and empty because the clinic published an empty book. The file is present and truncated. The file is present and fails schema. Clearing yesterday's picture on any of those events invents a clinic the partner never published. The day's files state the running engagement's missed-night rule. The lecture teaches the four-way distinction and sends the reader to the files.

Identity of the extract is the third question. Last complete file wins when the partner's interface says the extract is a full picture. A delta file is a different contract. The lecture teaches the question. The interface note answers it for the running engagement.

Clocks are the fourth question. Event time is when the clinic's book changed. File time is when the extract was written. Processing time is when the consumer loaded it. A missed night makes file time stale. Yesterday's processing time and tonight's file time are two clocks. A dashboard that says "current slots" after a missed night is mixing them. Week 2 Day 02 already taught that a figure needs a named clock.

Zone, secrecy, and replay close the list. Local codes stay inside the files that carry them. This chapter does not name those codes. The drop path sits in the hospital data-center zone. The assistant URL stays on the private cloud. Patient data in the file stays inside allowed zones. The external model does not receive the file. Drop-path credentials are production secrets. Loading the same complete file twice leaves the same picture. A later complete file replaces the picture.

Read the partner's interface note, its schema, the transport, the completeness rule, and the missed-file rule from the same packet. If the note says there is no intraday API, a daytime write remains unconfirmed by the partner. A missing live operation in an OpenAPI or FHIR spec is a missing operation. OpenAPI: https://spec.openapis.org/oas/latest.html. If the packet is silent on an SFTP detail, the lecture still teaches the questions an FDE asks. The lab packet remains the source of the running engagement's actual rule. Treat the file as the system of record for that clinic's book until a newer complete file arrives. File-only integration is the smallest approach that can work when the fact lives in a nightly extract. If the fact lives in a file, start with the file.

### Queued versus confirmed

Patient access has more than two states. The lecture keeps the course words and places them beside public vocabularies.

Course words already in force:

- **Hold.** A short reservation. If the next step fails, release the hold. Week 1 taught this. A hold is a booking only after the system of record confirms the chair.
- **Queued.** The status when a site has no live slot API, already taught in Week 1, and the status the day's background already uses for a booking at Ain: a booking at Ain stays queued for the nightly file.
- **Booked.** A confirmed chair. Honest when the system of record has confirmed it.

FHIR Appointment status is the healthcare vocabulary a later client may already publish. The R4 resource is at https://hl7.org/fhir/R4/appointment.html. The current Appointment page is at https://hl7.org/fhir/appointment.html. The status code system is at https://www.hl7.org/fhir/codesystem-appointmentstatus.html.

- `proposed` means none of the participants have finalized acceptance, and the start or end time might not be set yet.
- `pending` means some or all of the participants have not finalized acceptance.
- `booked` means all participants have been considered and the appointment is confirmed to go ahead at the stated date and time.
- `waitlist` means the appointment has been placed on a waitlist, to be scheduled or confirmed later when a slot or service is available. A specific time might or might not be pre-allocated.

FHIR also says that a time indicated as available does not guarantee that an appointment can be made. The booking system may still apply permissions, assessments, and other qualifying decisions. IHE Scheduling, based on FHIR R4, names Find, Hold, and Book as separate transactions: https://profiles.ihe.net/ITI/Scheduling/volume-1.html. Week 1 already taught hold as a short reservation. Find, Hold, and Book remain three operations.

HTTP 202 Accepted is the protocol vocabulary. RFC 9110 says 202 means the request has been accepted for processing, and processing has not completed. The request might or might not eventually be acted upon. The 202 response is intentionally noncommittal. Its purpose includes accepting work for a batch process that runs once a day, without requiring the caller's connection to persist until that process finishes. The representation sent with 202 ought to describe the request's current status. RFC 9110 section 15.3.3: https://www.rfc-editor.org/info/rfc9110/#section-15.3.3. Also: https://httpwg.org/specs/rfc9110.html#status.202. A secondary page for mixed readers: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/202. A 200 response with a booked body is a different claim. OpenAPI callbacks, where a partner uses 202 plus a later notification, are described at https://learn.openapis.org/specification/callbacks.html. The day's interface remains the source.

The professional rule is status honesty.

- Accepted is a fact about intake of the request.
- Queued is a fact about the request waiting for a later confirmation path.
- Booked is a fact about the clinic's book.
- A hold is a third object: a short reservation.
- A waitlist is a fourth object: held until a later slot exists.
- A notice is a fifth object. SMS or WhatsApp success means the message path worked. Message failure means the message path failed. The chair's status remains the chair's status.

The accept path returns queued when the partner cannot confirm now. Copying another hospital's booked status onto this clinic copies the wrong contract. A queued booking stays queued when a notice fails. The contract holds a queued status and treats a booked status, on a path that cannot book live, as a fault. Tests that accept every status leave the patient unprotected from a false confirmation.

Patient language on a file-only clinic has three parts. The request can be taken. The request stays queued. Confirmation waits for the nightly file, or for a human path the client has named. The sentence invents no wait duration. "You are booked" is honest when a live book, or a completed file load that the client treats as confirmation, has actually confirmed the chair. This chapter leaves the client's confirmation rule in the day's interface note.

Coordinators need the same honesty, plus the owner of the queue after the file loads. The owner is an operational role: coordinator, scheduler, or the partner's overnight job, according to the client's rule. A queue that nobody owns becomes a silent wait. The lecture leaves the running engagement's owner in the day's files.

The lecture leaves Al-Waha's status word in the day's interface. If that interface uses the course word queued, that word is the fact. The day's background already says a booking at Ain stays queued for the nightly file. FHIR and HTTP 202 are the reading skill for the next client, and for any partner spec that uses `pending`, `waitlist`, or 202. The question stays the same: has the system of record confirmed a chair? Day 03 already taught that a journey trusts system state. A fluent sentence leaves that state unproven.

### Smoke tests

Google SRE's *Testing for Reliability* chapter places smoke tests among system tests. Smoke tests check basic but critical behavior. They are also called sanity testing. They short-circuit additional and more expensive testing. After smoke, performance tests ask whether the system stays acceptable over time. Regression tests keep historical bugs from returning. Production tests interact with the live system and resemble black-box monitoring. The same chapter treats a series of smoke tests for every release as a low-effort, high-impact first step. Chapter: https://sre.google/sre-book/testing-reliability/.

Release engineering adds reproducible builds, tests re-run on the release that will actually ship, and canaries under live traffic. A canary exposes a slice of production traffic to a new release. Smoke asks whether the critical path still answers. A canary asks whether the new release behaves under real traffic. Release engineering: https://sre.google/sre-book/release-engineering/. Canarying: https://sre.google/workbook/canarying-releases/. Launch checklist: https://sre.google/sre-book/launch-checklist/. Reliable product launches: https://sre.google/sre-book/reliable-product-launches/.

Yesterday's health probe is a production signal. Day 03's journey suite is a functional suite. Day 04's deploy checks proved a named, probed, hashed service. Friday smoke re-asks whether that service is still the service Thursday left behind. These are four different instruments.

The day's ladder is smoke of yesterday's URL, probe, image account, credential path, and router; then the change; then the day's contract and file rules as the change tests; then the full Week 2 suite as the regression net. A canary, if the client uses one, is a later release habit.

On a private-cloud assistant, smoke covers the facts yesterday's deploy made true: the URL answers, the health probe reports the registered hash, the image account is non-root, production reads the production credential, and the router stays on the private endpoint. Smoke compares the hash and leaves it unprinted. It confirms that the probe, the register, and the zone map still agree.

Smoke comes first because a change request creates pressure to start building. Drift can arrive overnight: a credential path, a router, an image account, a probe that no longer reports the registered hash. A green suite from Wednesday leaves Thursday's URL unrechecked. If smoke fails, the morning's work is repair of the base. The new clinic path does not exist until the change is implemented. Smoke asks whether the service being changed is still the service Thursday left behind. A health signal answers the operator's real question: https://sre.google/sre-book/monitoring-distributed-systems/.

### Honest scope

Honest scope is residual-risk disclosure in operational language. NIST AI RMF Manage 1.4 asks the organization to document residual risk to downstream acquirers and end users, and to disclose known limitations and conditions of safe operation. Framework PDF: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf. Playbook Manage: https://airc.nist.gov/airmf-resources/playbook/manage/. A readout that names inclusion and omits the live-slot limit hides residual risk from steering.

Design-doc practice helps the wording. A non-goal is a plausible goal that was explicitly excluded, with the reason. "Live confirmation at the file-only clinic" is a real non-goal when the interface has no live call. "The system should not crash" is a negated wish. Design Docs at Google: https://www.industrialempathy.com/posts/design-docs-at-google/. Week 1 Day 05 already taught the readout as a decision request. Day 05's readout is the Friday form of that habit, now with a deployed URL and a file-only clinic.

Three audiences need three sentences.

- Patient sentence: the request can be taken; the request stays queued; confirmation waits for the nightly file or a named human path. No invented wait duration.
- Operator sentence: the URL, the probe, the file path, the missed-night rule, the queue status, the restore path.
- Steering sentence: what smoke showed, what was sequenced, what the interface offers, what a patient will see, what monitoring exists today, which model serves, what the team still asks, and what the deployment does not yet do.

The deployment note is the operator's page. The readout is steering's decision note. Patient language is the product sentence. All three must agree. Starter monitoring may still be request rate, error rate, and model latency. Naming that limit is part of Friday's honesty. The later operations stack is a later week. Verifiability keeps honest scope from becoming a slogan. "Include the clinic" cannot be tested. "A daytime request returns the status the interface names, and the readout refuses a live slot" can be tested. A live slot at the file-only clinic is added by a live interface that has been confirmed.

### Healthcare change lifecycle

A health IT change that alters what a patient is told about an appointment is a clinical-safety-relevant change, even when the assistant does not diagnose or triage. The harm is operational: a family travels to a chair that was never confirmed; a coordinator works a queue nobody owns; a missed file is treated as an empty clinic.

NHS DCB0129 applies clinical risk management to manufacturers of health IT. DCB0160 applies it to organizations that deploy and use health IT. A modified system reopens clinical risk management in proportion to the change. A named Clinical Safety Officer, a senior clinician, owns that process. These are UK public examples, cited as background. Al-Waha's own clinical rule remains the course rule. Standards page: https://digital.nhs.uk/services/clinical-safety/clinical-risk-management-standards. NHS England digital clinical safety assurance: https://www.england.nhs.uk/long-read/digital-clinical-safety-assurance/. DCB0129 implementation guidance: https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems/0129242018impguid.pdf. DCB0160 specification: https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0160/0160252018spec.pdf.

WHO's ethics and governance of AI for health keeps humans in control of care decisions. Transparency includes telling people what the system can and cannot do. https://iris.who.int/handle/10665/341996.

The course rule remains: a clinician assigns urgency. The assistant does not triage. Hazard workshops, safety-case templates, and care protocols sit outside this lecture.

The high-level healthcare change lifecycle for this Friday is:

1. Record the change.
2. Read the partner interface and the zone map.
3. Ask whether the change alters what a patient is told about a chair, a wait, or a handoff.
4. Smoke the running service.
5. Implement only the path the interface supports.
6. Verify status language, file rules, and notice rules.
7. Tell operators how to restore yesterday's service.
8. Tell steering what is live, what is queued, and what is promised as queued work against the nightly file.
9. Keep clinical urgency with a clinician.
10. Leave the look-back.

Change windows belong in one paragraph. Clinic hours, weekend, and a later hours change are operating constraints. A Friday inclusion that lands during clinic hours still has to tell the booking desk what a patient will hear. The lecture does not invent the running engagement's window.

Saudi public pages, when a later briefing needs background, stay background. Course laws stay fictional. Nothing in this chapter is legal advice.

### Sequencing versus promising

Sequencing is an order of work. Promising is a claim about capability. A sequenced plan says: smoke yesterday's URL; then implement the change request against the nightly file; then read out what patients will see; then look back. That plan accepts the leader's request as work. A live slot at the file-only clinic waits for a live interface that exists and has been confirmed. A promising plan says the clinic is included, so booking there is live. That sentence skips the interface and the queue. The deployment note carries the sequence. The readout carries the capability limit.

### Zones, contracts, and the deployment note

The architect maps two surfaces. The assistant URL stays on the private cloud. The file path sits in the hospital data-center zone. A hybrid design uses more than one zone. The drop-path credential is a production secret. The application contract says what a caller may trust: a queued result holds, and a live-slot fault that reports booked on a file-only clinic fails. Yesterday's deployment note remains the operator's page. Today it gains the clinic path and the change sequence, and it keeps the refusal of a live-slot promise the file interface cannot confirm.

## 8. Worked example on the parallel case

Return to Layla Outpatient Group and Palm Court. The facts below are invented for this parallel case. They are the facts a careful team wrote after recording the change request and reading the scheduler note.

### Record the inclusion request

The operations lead's Friday sentence asked the team to include Palm Court today. The team recorded the request before building. The recorded request named Palm Court, named the operations lead as requester, named the reason that families already used the site for diabetes and eye follow-up, and named the Friday sequence: smoke, then the change, then the readout, then the look-back. The identifier stayed on the group's change page. Later notes cited that identifier. The request was in force as a request. The design waited for the scheduler note.

### Smoke yesterday's URL

The team smoked yesterday's URL before opening the consumer. The URL answered. The health probe still reported the registered hash. Production still read the production credential. The image was still non-root. The router still pointed at the private endpoint. They did not reprint the hash. Smoke held, so the change could start. If smoke had failed, the morning's work would have been repair of Thursday's base.

### Read the scheduler note and the drop path

The scheduler note said that Palm Court publishes a full appointment file once a night over SFTP, that the producer writes a temporary name and renames the file when the write finishes, that the last complete file wins, and that there is no intraday confirmation call. A missed night leaves the previous file in place, labeled stale. A present empty file is an empty published book, a different event from a missed night. A truncated file is refused. A file that fails schema is refused. A daytime booking request returns queued. Confirmation, in Palm Court's invented note, waits until a later complete file lists the chair after the clinic's overnight job has processed the queue. The main hospital's live path was a different interface. The starter consumer had copied the main hospital's booked status onto Palm Court. The starter consumer had also loaded a file that was still under its temporary name.

The team wrote claims, requests, and facts. The operations lead claimed Palm Court could be included today in the same way as the main hospital. The scheduler note described a nightly complete file, an SFTP drop path, a rename-on-complete habit, and no live confirmation call. The request was to include Palm Court as queued work against that file. The starter path claimed a Palm Court request was booked. The interface note described a queued status for a daytime request. The request was to return queued on the file-only path and to treat a booked status there as a fault. A missed night in the starter path cleared the loaded slots. The request was to keep the previous complete file when tonight's file is absent, and to replace it when tonight's complete file arrives. The starter path loaded a file that was still being written. The request was to load only a complete file. A failed notice in the starter path still confirmed the chair. The request was to leave a queued booking queued when the notice fails.

### Refuse the starter path and keep the daytime request queued

The team refused the starter path that copied the main hospital's booked status. A daytime Palm Court request returned queued. Patient language said that the request had been taken, that the request stayed queued, and that confirmation waited for the nightly file. The sentence invented no wait duration. Coordinator language added that the clinic's overnight job owned the queue after the file loaded, which was Palm Court's invented rule.

### Apply complete-file replace and missed-night keep

When tonight's complete file arrived, the loaded picture was replaced. When the same complete file arrived a second time, the picture stayed the same. When a night was missed, yesterday's complete file remained, labeled stale, and queued requests stayed queued. When a file was still under its temporary name, the consumer waited. When a present file failed schema, the consumer refused the load and kept the previous complete picture, labeled as held pending a valid file.

### Keep queued when the notice fails

A notice that failed after a queued Palm Court request left the booking queued. The message path and the booking path stayed two events.

### Map URL and file path to two zones

The assistant URL stayed on the private cloud. The SFTP drop path was mapped to the hospital data-center zone. Patient rows in the file stayed inside the hospital zone and the private cloud. The external model did not receive the file. The drop-path credential stayed on the production path and out of the note.

### Update the deployment note

Yesterday's headings stayed. Two headings were added for the clinic path and the change sequence. The note named the change identifier from the group's change page, sequenced the change after smoke, placed the file path in the hospital zone, stated the queued status, stated the completeness rule and the missed-night rule as Palm Court's note stated them, named the three rollbacks, and named the known limits: no live slot at Palm Court, starter monitoring of request rate, error rate, and model latency, and the clinical boundary.

### Write Palm Court's readout

Palm Court is the parallel case, so the readout may be written here in full. The lab is where Al-Waha's readout is written from the day's evidence.

**Smoke.** Yesterday's private-cloud URL still answered. The health probe still reported the registered hash. Production still read the production credential. The image was still non-root. The router still pointed at the private endpoint. The hash was compared and left unprinted.

**Change.** The recorded request to include Palm Court was sequenced after smoke. The change implemented the file reader, the queued daytime status, the complete-file replace, the missed-night keep, the notice rule, and the contract. Yesterday's smoke files stayed closed.

**File.** Palm Court publishes a full appointment file once a night over SFTP to a drop folder in the hospital data-center zone. The producer writes a temporary name and renames on completion. The last complete file wins. A missed night keeps the previous complete file, labeled stale. There is no intraday confirmation call.

**Patients.** A daytime request at Palm Court is accepted and stays queued. Confirmation waits for a later complete file after the clinic's overnight job, which is Palm Court's invented rule. A patient sees a queued booking. A coordinator sees that the overnight job owns the queue after the file loads. A failed notice leaves the booking queued.

**Monitoring.** Starter monitoring still covers request rate, error rate, and model latency. The fuller operations stack waits for a later week.

**Model.** The private-cloud model that yesterday's probe already named still serves. Patient data stays off the external model.

**Asks.** Steering is asked to accept inclusion of Palm Court as queued work against the nightly file, to accept that a live slot at Palm Court is unpromised, and to name the later week that will add the fuller operations stack.

**Limit.** Inclusion is queued work. A live slot at Palm Court is unpromised. The readout invents no wait figure, no hash, and no clinic code.

The look-back recorded keep, drop, and open. Keep the smoke habit, the recorded change, the queued status, and the complete-file rule. Drop the starter path that confirmed a chair the interface could not confirm, and drop the partial load. Leave open the later operations stack, and any live Palm Court interface the group has not published.

### Evidence for the go decision

The go decision used evidence. Smoke still held. A daytime Palm Court request returned queued. A missed night kept yesterday's complete file. An arriving complete file replaced yesterday's file. A file still being written was left unloaded. A failed notice left the booking queued. The contract held a queued status and rejected a booked status on this path. A patient at Palm Court saw a queued request. Steering heard inclusion as sequenced work against a nightly file.

## 9. Judgment under client constraints

Leaders often compress inclusion into a date. "Include the clinic today." "Families already go there." "The assistant is live, so booking should be live." Each sentence is a claim or a wish. The constraint that binds is the recorded change request, the scheduler interface, the zone map, and yesterday's deploy evidence.

Time pressure is real. Friday readout may already be on the calendar. Smoke first, sequence the change, and tell steering what the readout will be able to confirm. Emergency-change pressure is the same compression in another form. "Today" on a Friday inclusion is ordinary scope. The emergency path restores a failing service or closes a severe security hole.

Symmetry treats the smaller clinic as if it should confirm a slot because the main hospital can. The interface is the fact. Two clinics in one group can have two clocks.

Patient language is a third pressure. A queued sentence can feel colder than a booked sentence. A false booked sentence can send a family toward a chair the clinic never confirmed. Honest queued language is the safer operational sentence. This chapter gives status language that matches the interface.

A missed night leaves stale slots as a real risk. Label the picture as the previous file and keep operations informed. Completeness pressure arrives when a file has started to arrive and is still an unfinished transfer. Status-vocabulary pressure arrives when a partner spec says `pending` or returns 202: work has been accepted, and confirmation of a chair still waits for the system of record.

Clinical-safety pressure asks for a named clinical owner when a scheduling change alters what a patient is told. UK DCB pages are a public example. A clinician still assigns urgency. Standards pressure treats NIST, ITIL, FHIR, HTTP, Hohpe, SRE, and DCB pages as maps. The client's issued interface and change request are the facts.

Hiding the limit trains the client to treat a queue as a live book. The professional readout names the limit in the same meeting that names the inclusion. Judgment also refuses a live slot at a file-only clinic, a smoke skip, a deployment note that drops yesterday's probe facts, a readout written before the change, and clinic codes, hashes, tokens, or identifiers in a prompt or a shared note. Emergency wording is handed to a human.

## 10. How this appears in Al-Waha

Al-Waha is the running engagement. This section uses only facts already released by this morning. It asks questions. It does not answer them. It does not write the steering readout. It does not name a clinic code, a hash, a token, a quota figure, or a national identifier.

Yesterday you left with a private-cloud URL, a health probe that reports the registered hash, and a deployment note. Booking from chat waited. The case has already said that some hospital systems send a nightly file, and that some facts arrive late. Week 1 already taught that a site with no live slot API returns queued. This morning steering asks to include Ain. The day's background says a booking at Ain stays queued for the nightly file. A live slot at Ain remains unpromised. The Week 2 page already treats a live slot at Ain as outside the release that would allow booking from chat. The background also says a patient at Ain sees a queued booking. Clinic codes stay in the day's files.

Hold those sentences as the morning's starting facts. Then read Ain's interface in the day's packet, and take the questions to the files.

- What did steering ask this morning, and which page records the change?
- Which page describes Ain's interface?
- After you read Ain's schedule interface, is the partner offering a live confirmation call, a nightly file, or both?
- The background already says a booking at Ain stays queued for the nightly file. Which sentence in the interface note supports that queued status?
- Why can the assistant accept a request at Ain and still refuse to promise a live slot there?
- What completeness or missed-file rule do the day's files actually state?
- What must the smoke test still show about yesterday's URL, probe, image, credential path, and router before the change is treated as started?
- Where does the assistant URL sit on the zone map, and where does Ain's file path sit?
- What should happen to the loaded picture when tonight's file arrives, and what should happen when a night is missed? Read the interface and the day's files. Invent no rule.
- Which status word does a daytime request return, and which patient sentence matches it?
- If a notice fails after a daytime request at Ain, what do the day's interface and the day's files say about the booking status?
- The deployment note already carries yesterday's headings. Which facts must today add so that an operator can see the clinic path and the change sequence?
- The sprint names smoke, the change, the readout, and the look-back. What goes wrong if the readout is booked before smoke?
- The readout must say what the deployment does not yet do. Which live capability must that readout refuse to promise at Ain?
- Starter monitoring still names request rate, error rate, and model latency. Which later week holds the rest of the operations stack, and what does the day call that later stack?
- Booking from chat has waited through Week 2. After Ain is included, what status remains honest for a daytime request there?
- Why can Ain not confirm a slot today, according to the files you will read in the packet?
- What does the later operations stack add to monitoring, according to the day's pages?

Write your private answers only after you have read the day's files. Do not copy a clinic code, a hash, a token, a quota figure, or a national identifier into a lecture note, a prompt, or a shared channel. Do not draft the steering readout in this lecture. The lab is where you write the readout from the evidence.

## 11. Failure modes of weak FDE work

Weak change work fails in ordinary ways. These modes are generic. They are the habits a later client will also punish.

**The leader's inclusion sentence is treated as the design.** The team builds the capability the sentence implied, and never reads the partner interface.

**The leader's sentence is implemented before it is recorded.** Later notes cannot cite an identifier. The change is unscheduled. Rollback has no named starting point.

**A Friday inclusion is run as an emergency change.** Smoke is skipped. The interface is skipped. Ordinary scope spends the restore path.

**Symmetry replaces discovery.** Because one site has a live API, every site is given a live booking path in the consumer.

**Smoke is skipped because the URL answered yesterday.** The change starts on a base nobody rechecked. Two defects arrive in one demo.

**Smoke is replaced by Wednesday's green suite.** The running URL can drift overnight. A suite that passed on a development world does not re-prove Thursday's probe, credential path, image account, and router.

**A queue is dressed as a confirmation.** Patient language says "booked" because that word feels finished. The scheduler has not confirmed the chair.

**A 202 or queued result is narrated as booked.** Acceptance of work is treated as confirmation of a chair. The batch that runs once a day has not yet run.

**A missed delivery is treated as an empty system of record.** The consumer clears yesterday's picture when tonight's file is absent. Operations then debug a clinic that was never empty.

**An empty published book and a missed night are treated as the same event.** One is a picture the clinic published. The other is a delivery that never arrived. Collapsing them hides a full book or invents an empty one.

**A partial file is loaded.** The consumer reads a write that is still in progress. The loaded picture is a book the clinic never published.

**A notice failure is treated as a booking result.** The message path and the booking path are collapsed into one status. A failed send rewrites the chair.

**The deployment note forgets yesterday.** Today's change overwrites the probe, the zone, or the operator steps. The on-call engineer inherits a clinic path and loses the restore path.

**The three rollbacks are mixed.** Deploy rollback, change rollback, and file rollback become one unnamed "undo." The on-call engineer cannot restore service.

**The readout is a feature tour.** Steering sees screens. Steering does not hear what the deployment does not yet do. The live-slot limit is left for a later incident.

**Residual limits are omitted from the readout.** Inclusion is named. The live-slot limit, starter monitoring, and the queued patient sentence are left unsaid.

**A scheduling-status change is treated as a wording tweak with no clinical-safety owner.** What a patient is told about a chair has changed. Urgency still belongs to a clinician. The access sentence still needs a named owner.

**The look-back is skipped.** The team leaves no keep, drop, and open list. The next week starts from memory.

**The author remains the operating model.** After the engineer leaves, only the original builder can say whether a clinic is live or queued.

## 12. Field checklist

Use this list when a client asks you to include a site. It is a habit, and the day's lab remains the procedure for Al-Waha.

- Record the change. Name the identifier, the requester, the scope, the reason, and the sequence. Leave the identifier in the packet.
- Read the change request. Treat a leader's sentence as a request to record.
- Read the partner interface before writing the consumer. Ask whether a live confirmation call exists.
- Read transport, schema, completeness, and missed-file rule from the same packet.
- Smoke yesterday's URL, probe, image account, credential path, and router. Stop the change if smoke fails.
- If the partner is file-only, return queued for a daytime request. Promise a live slot only after a live interface exists and has been confirmed.
- Load a file only after the partner has finished publishing it. Refuse a partial load.
- Distinguish four absences: missed night, empty published book, truncated file, schema failure.
- When a full complete file arrives, replace the previous picture. When a night is missed, keep the previous file and treat the picture as stale, if that is the partner's rule. Read the files.
- Load the same complete file twice and leave the same picture.
- Keep a queued booking queued when a notice fails.
- Make the contract hold a queued status and reject a false booked status on the file-only path.
- Map the URL to the private cloud and the file path to the hospital zone.
- Keep drop-path credentials on the production path and out of notes, prompts, and logs.
- Keep yesterday's deployment-note facts. Add the clinic path and the change sequence.
- Name three rollbacks if they differ: deploy, change, and file.
- Write patient language that matches queued work.
- Disclose residual limits to patient, operator, and steering.
- Sequence smoke, then the change, then the readout, then the look-back.
- In the readout, say what the deployment does not yet do. Refuse a live-slot promise the interface cannot confirm.
- Keep clinic codes, hashes, tokens, and identifiers in the files that hold them. Leave them out of prompts and shared notes.
- Keep clinical urgency with a clinician.

## 13. Artifact standard

This day produces two written pieces that operations and steering will keep: an updated **deployment note**, and a **readout of what the deployment does not yet do**. A short look-back sits beside them. The catalog bar for the deployment note still applies. Today's addition is the change sequence and the honest limit.

### Deployment note

The note must still contain artifact identity; scope of change; pre-deploy evidence; go or no-go; rollout shape; monitoring; rollback target; operator steps; and known limits. Yesterday's identity remains: the URL, the zone, the probe, and the registered hash the probe reports. This chapter does not print that hash.

Today the scope of change includes the clinic the change request named, the file path, and the queued status. Pre-deploy evidence includes the smoke of yesterday's URL. Go requires smoke to hold and the file-only path to return queued. Operator steps still tell a stranger how to read the health probe with the production credential.

The note must name the change request and sequence it after the smoke test. It must place the file path in the hospital zone. It must say what a booking at the file-only clinic returns. It must state the missed-file rule as the interface states it. It must state the completeness rule if the interface states one. It must name the three rollbacks if they differ. It must not promise a live slot the interface cannot confirm. It must not claim "deployed successfully" with no version or hash.

Known limits now include the unpromised live slot, starter monitoring, and any booking path that still waits. The clinical boundary stays.

### Readout of what the deployment does not yet do

The readout is a decision note for steering. It is the Friday form of honest scope. Reviewers look for evidence separated from claims, a decision with the refused options, named non-goals, residual limits disclosed, and a source for every gate.

A readout that meets the bar answers, in operational language, what smoke showed; what change was sequenced; what file path the clinic actually offers; what a patient will see; what monitoring exists today; which model serves; and what the team still asks. The asks stay real. Patient data stays off the external model.

The readout must say what the deployment does not yet do. On a file-only clinic, that includes a live slot. Inclusion can be true as queued work and still false as a live book. The readout sequences the change after smoke. It names the file path. It copies the interface, and it leaves the leader's wish marked as a claim. It invents no wait figure, no hash, no token, and no clinic code. It refuses a live slot the interface cannot confirm.

This chapter teaches that bar. The lab is where you write Al-Waha's readout from the day's evidence. Palm Court's readout in Section 8 is a parallel-case illustration of the bar.

### Look-back

The look-back is short. It records what to keep, what to drop, and what remains open. Keep the smoke habit, the recorded change, and the queued status. Drop a starter path that confirmed a chair the interface could not confirm. Leave open the later operations stack, and any live interface the client has not published. An empty look-back is a skipped handover. Google's postmortem culture is the public companion for a learning record: https://sre.google/sre-book/postmortem-culture/. Keep the Friday look-back short.

## 14. Bridge into the student copy

Open `Version 02/Week 02/Day 05/Student_Copy`. Read `00-background.md` first, then follow the numbered chapters in order. This lecture chapter has taught the idea: recorded change, file-only integration, drop-path completeness, queued work, smoke tests, honest scope, healthcare change at high level, and sequencing versus promising. The student copy carries the procedure. Read the change request and Ain's interface in the day's packet. Leave clinic codes in those files. Do not paste them into a prompt. Do not look for the lab steps here.

Stay inside today's folder. Leave `Solution_Copy` closed until the finish chapter says the day is done. Leave the grader's private build folder closed. Do not paste a clinic code, a hash, a token, a quota figure, or a national identifier into a prompt.

When the checks have passed, return to this chapter's review questions and the transfer prompt. The transfer prompt is about your own organization.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. A leader asks you to include a clinic today. Which two documents do you read before you change the consumer, and what does each document decide?
2. What is the difference between a recorded change request and an approved design?
3. What is file-only integration, and why does a live booking tool wait until the partner publishes a live confirmation call?
4. Why is a partial file a different event from a missed night?
5. What does queued mean, and which patient sentence becomes false if the assistant reports booked after a queued result?
6. What does HTTP 202 fail to promise?
7. What does a smoke test check on a private-cloud assistant, and why does it come before the change?
8. Why is smoke a different instrument from a canary and from Wednesday's suite?
9. Tonight's file does not arrive. What should happen to yesterday's loaded picture, and why is clearing the picture a different error from labeling it stale?
10. A notice fails after a queued booking. Which status should remain, and why is the notice a separate event?
11. Why can a team sequence inclusion of a clinic and still refuse to promise a live slot there?
12. Which two surfaces belong on the zone map after a file-only clinic is included, and which zone does each surface occupy?
13. What must yesterday's deployment note still carry after today's change is added?
14. What must a Friday readout say about a capability the interface cannot confirm?
15. Which sentence is a claim, and which sentence is a fact: "the clinic is included, so booking is live"; "the interface note describes a nightly file and no intraday confirmation call"?
16. Name three known limits a deployment note should carry after a file-only clinic is sequenced.
17. Name the three rollbacks a Friday change may need, and say what each one restores.
18. What high-level question does a scheduling-status change reopen for clinical safety, and who still owns urgency?

### Transfer prompt

Think of a partner system in your own organization that still publishes a nightly file, or any other batch extract, and offers no live confirmation call. Without copying personal data or secrets into your notes, answer these questions. What does a daytime request honestly return? What happens when a night's file is missed? What completeness rule does the partner use? Who owns the queue after the file loads? What would a smoke test of the current production URL check before a change starts? What would you refuse to promise in a steering readout? What would the deployment note need to say so that an operator who did not build the consumer can still restore yesterday's service? Which of the three rollbacks would that operator actually need?

### Further reading

Public sources are summarized here. Read the primary pages when you need the full argument. None of these pages is the day's packet. Public standards teach the questions. The files answer the running engagement.

**Change control.** NIST SP 800-128: https://csrc.nist.gov/pubs/sp/800/128/upd1/final. PDF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-128.pdf. NIST SP 800-53 CM-3: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final. PDF: https://nvlpubs.nist.gov/NISTpubs/SpecialPublications/NIST.SP.800-53r5.pdf. ISO/IEC 20000-1:2018: https://www.iso.org/standard/70636.html. ITIL 4 change enablement: https://www.axelos.com/resource-hub/practice/change-enablement-itil-4-practice-guide. PeopleCert: https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-practitioner-change-enablement-3794. PMI integrated change control: https://www.pmi.org/-/media/pmi/documents/public/pdf/pmbok-standards/pmbok-guide-6th-edition-5th-printing.pdf. ISO/IEC/IEEE 29148: https://standards.ieee.org/ieee/29148/6937/.

**File Transfer and SFTP.** Hohpe File Transfer: https://www.enterpriseintegrationpatterns.com/patterns/messaging/FileTransferIntegration.html. InformIT excerpt: https://www.informit.com/articles/article.aspx?p=169483&seqNum=2. IETF filexfer: https://datatracker.ietf.org/doc/html/draft-ietf-secsh-filexfer. OpenSSH extensions: https://www.sftp.net/spec/openssh-sftp-extensions.txt. Completeness practice: https://lists.mindrot.org/pipermail/openssh-unix-dev/2007-April/025294.html. AWS Transfer Family: https://docs.aws.amazon.com/transfer/latest/userguide/transfer-file.html.

**Queued versus confirmed.** FHIR R4 Appointment: https://hl7.org/fhir/R4/appointment.html. Current Appointment: https://hl7.org/fhir/appointment.html. Status codes: https://www.hl7.org/fhir/codesystem-appointmentstatus.html. FHIR versions: https://www.hl7.org/fhir/versions.html. IHE Scheduling: https://profiles.ihe.net/ITI/Scheduling/volume-1.html. RFC 9110 202: https://www.rfc-editor.org/info/rfc9110/#section-15.3.3 and https://httpwg.org/specs/rfc9110.html#status.202. MDN: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/202. OpenAPI: https://spec.openapis.org/oas/latest.html. Callbacks: https://learn.openapis.org/specification/callbacks.html.

**Smoke tests and SRE.** Testing for Reliability: https://sre.google/sre-book/testing-reliability/. Release Engineering: https://sre.google/sre-book/release-engineering/. Launch checklist: https://sre.google/sre-book/launch-checklist/. Canarying: https://sre.google/workbook/canarying-releases/. Reliable product launches: https://sre.google/sre-book/reliable-product-launches/. Monitoring: https://sre.google/sre-book/monitoring-distributed-systems/. Postmortem culture: https://sre.google/sre-book/postmortem-culture/. Introduction: https://sre.google/sre-book/introduction/.

**Honest scope.** NIST AI RMF: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf. Manage playbook: https://airc.nist.gov/airmf-resources/playbook/manage/. Design Docs at Google: https://www.industrialempathy.com/posts/design-docs-at-google/.

**Healthcare change lifecycle, high level.** DCB0129 and DCB0160: https://digital.nhs.uk/services/clinical-safety/clinical-risk-management-standards. NHS England assurance: https://www.england.nhs.uk/long-read/digital-clinical-safety-assurance/. DCB0129 guidance: https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems/0129242018impguid.pdf. DCB0160 specification: https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0160/0160252018spec.pdf. WHO: https://iris.who.int/handle/10665/341996.

**Already in the book.** Palantir, Dev versus Delta: https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87. OpenAI and Anthropic public notes on deploying inside a customer's constraints leave the client's change request, scheduler interface, and zone map in force.

Course laws in this rehearsal are fictional. Nothing in this chapter is legal advice.

When you have finished this chapter, open the Day 5 student copy and begin with the background page.
