# DAY PLAN — Week 2 Day 05

**Chapter under review:** `Lecture Notes/Week 02/Day 05.md`  
**Title:** Sequence a change the interface can actually keep  
**Research date:** 20 December 2026  
**Constraint:** research only. Do not edit files. Do not write the Al-Waha steering readout. Do not name clinic codes.

This plan scores the current lecture chapter, names the professional gaps, maps a section-by-section rewrite, lists primary URLs, and records the spoiler boundary. The lecture book target remains 4,000 to 6,500 words. This plan is the author brief, at 8,000 to 11,000 words.

---

## 1. Score

**Current chapter: 73 / 100.** Structurally ready. Professionally under-sourced. Spoiler discipline is strong.

The writing standard asks a chapter to teach a decision: what to do, what to refuse, what evidence would change the decision, and what a weak engineer does instead. The current chapter already does that at the idea level. A practitioner who reads it can refuse a live-slot promise, smoke yesterday’s URL, and keep a daytime request queued. That is the day’s decision.

The same chapter does not yet teach the working professional machinery behind that decision. Change control is described as “a named, scoped alteration.” File-only integration is described as a nightly extract. Queued work is described as a holding status. Smoke is described as a short check. Honest scope is described as sentences the team will stand behind. Healthcare change is almost absent. Further reading names Google SRE, OpenAPI, FHIR, NIST, Palantir, OpenAI, and Anthropic, and it prints no URLs. A mixed cohort of engineers, architects, product managers, and consultants cannot open the primary pages from the chapter.

| Dimension | Weight | Score | Judgment |
| --- | --- | --- | --- |
| Spine and writing-standard fit | 15 | 15 | All 15 required sections are present, in order. Voice is professional. Healthcare language stays operational. |
| Decision teaching | 15 | 13 | The decision is clear. The evidence that would change the decision is thinner: a later live call, a completeness marker, a named queue owner. |
| Professional depth on the six research topics | 25 | 11 | Ideas are named. Change control, SFTP drop practice, FHIR/HTTP status language, SRE smoke taxonomy, residual-risk honest scope, and healthcare change lifecycle are not taught at working depth. |
| Parallel case | 10 | 9 | Layla Outpatient Group and Palm Court are invented, complete, and not Al-Waha. The worked example is shorter than Day 02’s staged example. |
| Spoiler safety | 15 | 14 | No clinic codes, hashes, tokens, readout text, lab commands, or check strings. Al-Waha appears as questions. One residual risk: general heuristics already state last-file-wins and missed-night keep, which is acceptable if Al-Waha application stays a file-reading question. |
| Course consistency | 8 | 7 | Claim, request, fact, zone, non-goal, and deployment-note bar match the book. Glossary, frameworks, and sources have not absorbed this day’s professional terms. |
| Sources and further reading | 7 | 2 | Summaries only, which is correct. No URLs. Missing Hohpe File Transfer, SFTP, NIST change control, FHIR Appointment, HTTP 202, DCB0129/0160, SRE testing chapter. |
| Mixed-audience definitions | 5 | 2 | Drop folder is used. SFTP, RFC, CAB, 202 Accepted, FHIR `proposed`/`pending`/`booked`, and Clinical Safety Officer are not defined. |

**Word count of the current chapter:** 6,397 words. That sits at the top of the 4,000 to 6,500 band. Day 02 is 6,487. Day 04 is 6,496. Deepening this chapter requires substitution, not accretion. A rewrite that adds SFTP, change-control lifecycle, and FHIR status language without cutting repeated heuristics will break the writing-standard length.

**Target after rewrite:** 90 / 100 or better, still inside 6,500 words, still spoiler-safe, still a decision chapter.

**What 90 looks like.** The reader can walk into a client morning, read a recorded change request, read a partner interface that publishes a nightly file over a drop path, refuse a live confirmation the interface never offered, smoke yesterday’s probed URL, keep queued and confirmed as two facts, and write honest scope for a patient, an operator, and steering. The reader can also name the public standards those habits come from, without treating those standards as the client’s law.

---

## 2. What the current chapter already does well

The chapter already obeys the book’s anatomy. It opens on a parallel clinic group. It places the day at the close of Week 2 test-and-deploy. It lists learning objectives a practitioner can check. It states prerequisites and refuses lab steps. It holds six objects: change request, file-only integration, queued work, smoke test, honest scope, and sequencing versus promising. It gives decision rules. It works Palm Court in full. It asks Al-Waha questions. It lists failure modes, a field checklist, an artifact bar, a bridge, review questions, a transfer prompt, and further reading.

The parallel case is the right disguise. Palm Court publishes a nightly file, has no intraday confirmation call, and sits beside a main hospital that can confirm a live slot. That is the same skill as the running engagement, with different facts. The starter path copies the live hospital’s booked status onto the file-only clinic, clears a missed night, and treats a failed notice as a confirmation. Those are generic weak-work habits. They belong in a lecture.

The Al-Waha section already follows the user’s spoiler instruction. Background already says a booking at Ain stays queued for the nightly file. The lecture may ask questions. The current section asks fourteen questions, tells the reader to read the day’s files, and refuses to draft the steering readout. It does not name a clinic code, a hash, a token, a quota figure, or a national identifier. A search of the chapter for those identifiers returns nothing.

The artifact standard already matches the catalog. Yesterday’s deployment note remains. Today it gains the clinic path and the change sequence. The readout is a decision note. The look-back is keep, drop, and open. The chapter teaches that bar and refuses to write Al-Waha’s readout.

The clinical boundary is intact. Including a clinic does not give the assistant authority to grade urgency. A red-flag phrase is handed to a human. The chapter gives status language that matches the interface. It does not give care advice.

Those strengths should survive the rewrite. The rewrite adds professional depth. It does not replace a working decision chapter with a standards digest.

---

## 3. Gaps

The gaps below are the rewrite work. Each gap names what the current chapter does, what a working FDE still needs, and what the rewrite must add without spoiling the lab.

### 3.1 Change control is named and not practiced

The current chapter says a change request has an identifier, a requester, a scope, a reason, and often a sequence. That is a start. A practitioner still needs the lifecycle that makes the request a controlled alteration of a running service.

NIST SP 800-128 describes configuration change control as request, record, determine whether control applies, analyze impact, test, approve, implement, verify, and close. NIST SP 800-53 CM-3 requires the organization to document which changes are controlled, review them with security and privacy impact in view, record the decision, implement only approved changes, retain the record, and oversee the work through a named change-control element. ISO/IEC 20000-1:2018 requires a documented change-management policy, recorded and classified requests, and an approval decision. ITIL 4 renamed the practice change enablement: maximize successful change by assessing risk, authorizing the change, and managing the schedule. PMI integrated change control records the request, analyzes impact on scope, schedule, cost, quality, and risk, and records approve, reject, or defer.

The lecture does not need to become an ITIL course. It does need to teach the FDE cut of that lifecycle:

- A leader’s Friday sentence is a request to record. It is not yet an approved change.
- The recorded request names identifier, requester, scope, reason, and sequence.
- Impact analysis asks what yesterday’s deploy, the partner interface, the zone map, patient language, and clinical safety will feel.
- Smoke is part of test-before-implement, and also part of verify-the-base.
- Implementation stays inside the named scope. Yesterday’s probe files stay as they were left, so rollback can be named.
- Verification is the contract, the file rules, the notice rule, and the updated note.
- Close is the readout and the look-back. A change that shipped without a recorded decision is an unscheduled change.

The current chapter also collapses “in force as a request” with “in force as a design.” Those are two states. The request is in force once the client has issued it. The design is in force only after the interface, the zone, and the smoke evidence have been read, and after non-goals have been named.

Emergency change needs one paragraph. An emergency change exists to restore a failing service or close a severe security hole. A Friday inclusion request is not an emergency change. Treating “include the clinic today” as an emergency skips smoke, skips the interface, and spends the emergency path on ordinary scope.

Standard change needs one paragraph. A pre-authorized, low-risk, repeated procedure can be a standard change. Adding a clinic whose scheduler the team has not read is not a standard change.

The rewrite should also distinguish three rollbacks. Yesterday’s deploy rollback returns the served hash to the previous registered row. Today’s change rollback returns the booking path, file reader, notice path, and contract to the smoked base. A file rollback, if the client’s rule allows it, returns the loaded picture to the previous complete file. Mixing those three rollbacks leaves the on-call engineer unable to restore service.

### 3.2 File-based integration never names the drop path

The current chapter teaches last file wins, missed night keeps the previous file, and no intraday confirmation call. It mentions a drop folder once, in the vignette. It never names SFTP, completeness, partial files, naming, locking, or the clock of the file itself.

Hohpe and Woolf’s File Transfer style is the canonical public source. Applications produce files that other applications consume, on a business cycle such as nightly. The file becomes the public interface. Integrators must agree on names, directories, uniqueness, who deletes old files, and how a reader avoids consuming a file that is still being written. Staleness is the central cost. A nightly extract can be a correct picture of last night and a wrong picture of this afternoon.

SFTP is the usual hospital and clinic transport for that drop. The SSH File Transfer Protocol is a file service over SSH. OpenSSH implements protocol revision 3. A drop folder is a directory the producer may write and the consumer may read. The professional habits around that folder are:

- Agree the directory, the filename pattern, the encoding, and the schema.
- Treat a file that is still being written as incomplete. The usual completeness habits are write to a temporary name and rename when finished, write a companion marker after the payload, or publish a checksum the consumer can verify.
- Do not load a partial file. A partial load invents a book the clinic never published.
- Distinguish four absences: the folder is empty because the night was missed; the file is present and empty because the clinic published an empty book; the file is present and truncated; the file is present and fails schema.
- Last complete file wins, when the partner’s interface says the extract is a full picture. A delta file is a different contract. The lecture must not invent which contract Al-Waha uses. It teaches the question.
- Name three clocks: event time, file time, and processing time. A missed night makes file time stale. Processing time of yesterday’s load is not tonight’s file time.
- Keep local codes inside the files that carry them. The lecture never reprints those codes.
- Place the drop path in the hospital data-center zone. The assistant URL stays on the private cloud. Patient data in the file stays inside allowed zones. The external model does not receive the file.
- Credentials for the drop path are production secrets. They stay out of notes, prompts, and logs.

The current chapter says “read the partner’s interface note and its schema.” The rewrite should add: read the transport, the completeness rule, and the missed-file rule from the same packet. If the packet is silent on SFTP details, the lecture still teaches the questions an FDE asks. The lab packet remains the source of Al-Waha’s actual rule.

Idempotent load belongs here. Loading the same complete file twice should leave the same picture. A second arrival of tonight’s file is a replay, not a second clinic. Day 02 already taught replay on events. Day 05 needs the file form of the same habit.

### 3.3 Queued versus confirmed is taught in course words only

The current chapter correctly separates queued from booked. It does not place that distinction in the public status languages a hospital interface may already use.

FHIR Appointment status is the healthcare vocabulary. `proposed` means no participant has finalized acceptance, and the time may be unset. `pending` means some or all participants have not finalized acceptance. `booked` means participants have been considered and the appointment is confirmed for the stated time. `waitlist` means the request is held until a slot or service is available. A visible free slot is not a guarantee that a booking can be made. IHE Scheduling names Find, Hold, and Book as separate transactions. Week 1 already taught hold as a short reservation that is not a booking.

HTTP 202 Accepted is the protocol vocabulary. RFC 9110 says 202 means the request has been accepted for processing, and processing has not completed. The request might or might not eventually be acted upon. The 202 response is intentionally noncommittal. Its purpose includes accepting work for a batch process that runs once a day. A 200 with a booked body is a different claim.

The course word `queued` is the engagement’s status for a request the assistant can accept when the partner cannot confirm now. The rewrite should map the idea without forcing FHIR codes onto Al-Waha. The day’s interface note remains the source of the status word the lab uses. The lecture teaches the professional distinction:

- Accepted is not confirmed.
- Queued is a fact about the request.
- Booked is a fact about the clinic’s book.
- A hold is a short reservation, already taught in Week 1, and is a third object.
- A waitlist is a fourth object: held until a later slot exists.
- A notice is a fifth object. A failed send does not rewrite the chair.
- Patient language follows the status. Coordinator language follows the same status, plus who owns the queue after the file loads.

The current chapter already refuses to invent the client’s confirmation rule. Keep that refusal. Add the public vocabularies so a mixed cohort can read a partner spec that uses `pending`, `202`, or `waitlist` and still ask the same question: has the system of record confirmed a chair?

Queue ownership is under-taught. The transfer prompt asks who owns the queue after the file loads. The body says a queue nobody owns becomes a silent wait. The rewrite should name the owner as an operational role: coordinator, scheduler, or the partner’s overnight job, according to the client’s rule. The lecture does not invent Al-Waha’s owner.

### 3.4 Smoke tests are not placed in the SRE taxonomy

The current chapter defines smoke as a short check that yesterday’s deployment still holds. That definition is right for this engagement. It is incomplete as professional teaching.

Google SRE’s *Testing for Reliability* chapter places smoke tests among system tests. Smoke tests check very simple but critical behavior. They are also called sanity testing. They short-circuit additional and more expensive testing. After smoke, performance tests ask whether the system stays acceptable over time. Production tests interact with the live system and resemble black-box monitoring. The same chapter says shipping obviously broken software is a cardinal sin, and that a series of smoke tests for every release is a low-effort, high-impact first step.

Release engineering adds the surrounding habits: reproducible builds, tests re-run on the release that will actually ship, and canaries under live traffic. A canary exposes a slice of production traffic to a new release. Smoke asks whether the critical path still answers. A canary asks whether the new release behaves under real traffic. Yesterday’s health probe is a production signal. Day 03’s journey suite is a functional suite. These are four different instruments.

The rewrite should teach this ladder, then pin the day’s smoke facts:

1. Smoke yesterday’s URL, probe, image account, credential path, and router.
2. Only then start the change.
3. After the change, the day’s contract and file rules are the change tests.
4. The full Week 2 suite remains the regression net.
5. A canary, if the client uses one, is a later release habit. This Friday’s job is smoke, then the change, then the readout.

Smoke does not reprint the hash or the token. It confirms that the probe, the register, and the zone map still agree. If smoke fails, the change has not started. Repair the base first.

The current chapter says smoke is narrower than the full suite. Keep that. Add why a green suite from Wednesday does not replace Friday smoke of Thursday’s URL. The URL is a running service. Drift can arrive overnight: a credential path, a router, an image account, a probe that no longer reports the registered hash.

### 3.5 Honest scope is a product sentence without a residual-risk frame

The current chapter defines honest scope as the sentences the team will put in front of a patient, an operator, and steering. It names non-goals. It refuses a live slot the interface cannot confirm. That is the right product habit.

NIST AI RMF Manage 1.4 asks the organization to document residual risk to downstream acquirers and end users, and to disclose known limitations and conditions of safe operation. Google design docs treat non-goals as plausible goals that were explicitly excluded, not as negated wishes such as “the system should not crash.” Week 1 Day 05 already taught the readout as a decision request. Day 05’s readout is the Friday form of that habit, now with a deployed URL and a file-only clinic.

The rewrite should teach three audiences and three sentences:

- Patient sentence: the request can be taken; the request stays queued; confirmation waits for the nightly file or a named human path. No invented wait duration.
- Operator sentence: the URL, the probe, the file path, the missed-night rule, the queue status, the restore path.
- Steering sentence: what smoke showed, what was sequenced, what the interface offers, what a patient will see, what monitoring exists today, which model serves, what the team still asks, and what the deployment does not yet do.

Honest scope also names starter monitoring. Request rate, error rate, and model latency may still be the whole board. The fuller operations stack waits for a later week. The lecture may ask which later week holds that stack. It does not write Al-Waha’s readout sentence.

ISO/IEC/IEEE 29148 helps the change request itself. A well-formed requirement is necessary, unambiguous, and verifiable. “Include the clinic today” is not yet verifiable. “A daytime request at the file-only clinic returns the queued status named in the interface note” is verifiable. The lecture can teach that conversion without writing Al-Waha’s acceptance line.

### 3.6 Healthcare change lifecycle is missing

The user asked for healthcare change lifecycle at high level. The current chapter keeps the clinical boundary and stops there.

A scheduling change is a patient-access change. A false confirmation can send a family toward a chair the clinic never confirmed. A missed night treated as an empty clinic can hide a full book. Those are operational harms. They are also clinical-safety relevant, because access failures delay care. The lecture may say that. It may not give a care protocol.

Public high-level sources:

- NHS DCB0129 applies clinical risk management to manufacturers of health IT. DCB0160 applies it to organizations that deploy and use health IT. A modified system reopens clinical risk management in proportion to the change. A named Clinical Safety Officer owns that process. These are UK public examples, not Al-Waha law.
- WHO ethics and governance of AI for health: humans stay in control of care decisions. Transparency includes telling people what the system can and cannot do.
- The course rule remains: a clinician assigns urgency. The assistant does not triage.

The high-level healthcare change lifecycle the lecture should teach:

1. Record the change.
2. Read the partner interface and the zone map.
3. Ask whether the change alters what a patient is told about a chair, a wait, or a handoff.
4. Smoke the running service.
5. Implement only the path the interface supports.
6. Verify status language, file rules, and notice rules.
7. Tell operators how to restore yesterday’s service.
8. Tell steering what is live, what is queued, and what is not promised.
9. Keep clinical urgency with a clinician.
10. Leave the look-back.

Change windows belong in one paragraph. Clinic hours, weekend, and a later Ramadan hours change are operating constraints. A Friday inclusion that lands during clinic hours still has to tell the booking desk what a patient will hear. The lecture does not invent Al-Waha’s window.

Saudi public pages stay background only, and only if needed. Course laws stay fictional. Nothing is legal advice.

### 3.7 Secondary gaps

**No diagram.** Day 02 uses a pipe picture. Day 05’s two-clock picture is prose. A small diagram of URL clock versus file clock would help mixed readers.

**Worked example is compressed.** Day 02 stages the parallel case: read contracts, sequence, consume, place, write. Day 05’s Palm Court example is one block. The rewrite should stage it: smoke, read the request, read the interface, keep queued, apply file rules, update the note, refuse the live promise.

**Further reading has no URLs.** The writing standard allows summarized public sources. Day 02 already prints named primary pages. Day 05 should print the URLs in section 8 of this plan, summarized, never pasted.

**Glossary is silent.** Change request, smoke test, queued, file-only integration, drop folder, SFTP, honest scope, and 202 Accepted are lecture terms. The glossary currently stops at deploy terms such as probe and hash.

**Frameworks page is silent.** Sequencing versus promising is a reusable Friday frame. It belongs beside claim/request/fact.

**Sources page is silent on today’s integration sources.** Hohpe File Transfer, SFTP, NIST 800-128, FHIR Appointment, HTTP 202, and DCB standards are absent.

**Confirmation after file load is correctly left open.** Keep that. The rewrite must not invent whether a completed file load confirms a chair. The day’s interface note is the source.

**Stage 2 is a question, which is correct.** The lecture asks which later week holds the rest of the operations stack. Keep it as a question.

**Week 1 already released a queued-site habit.** Week 1 Day 03 taught that a site with no live slot API returns queued. Day 05 should recall that habit and send the reader to today’s interface for the file path that was missing. The lecture still does not name clinic codes.

---

## 4. Spoilers

### 4.1 Boundary for this plan and for the rewrite

Allowed, because already released by this morning:

- Steering asks to include Ain.
- Background says a booking at Ain stays queued for the nightly file.
- A live slot at Ain is not promised.
- The Week 2 page says a live slot at Ain is not the release that would allow booking from chat.
- The case says some hospital systems send a nightly file, and some facts arrive late.
- Yesterday left a private-cloud URL, a health probe that reports the registered hash, and a deployment note.
- Booking from chat waited through Week 2.
- The lecture may ask questions about Ain.
- The lecture may tell the reader to read Ain’s interface in the day’s packet.

Forbidden in the lecture, and forbidden in this plan’s Al-Waha material:

- The Al-Waha steering readout, in any draft, outline filled with answers, or sample sentences that would let a student skip the lab.
- Clinic codes, including facility identifiers and local codes on the nightly or missed-night files.
- Hashes, tokens, quota figures, national identifiers, watermarks, and canary marks.
- Lab commands, paste blocks, file-replacement lists, check strings, and solution chapters.
- Gold answers to the day’s two knowledge questions.
- Later-day facts.
- Invented Al-Waha counts, wait figures, prices, or measurements.

### 4.2 Current chapter spoiler audit

| Item | Current chapter | Verdict |
| --- | --- | --- |
| Clinic codes | Absent | Pass |
| Hash, token, quota, national id | Absent | Pass |
| Steering readout text | Absent. Artifact bar describes the readout type, not Al-Waha’s answers. | Pass |
| Lab commands and paste blocks | Absent | Pass |
| Check strings | Absent | Pass |
| Ain named | Yes, in section 10 | Allowed. Background already names Ain. |
| “Booking at Ain stays queued for the nightly file” | Yes, attributed to background | Allowed. User instruction: background already says this. |
| Questions about missed night, notice failure, zone map | Questions only | Allowed |
| Missed-night rule taught as a professional heuristic | Yes, in sections 6 and 7 | Pass, if Al-Waha application remains “read the files, do not invent the rule.” Current section 10 already says that. |
| Parallel case fully worked | Yes, Palm Court | Required by the parallel-case rule |
| Change-request identifier, schedule-interface identifier, zone identifiers | Absent from the lecture | Pass. The lecture uses ordinary zone names. |

### 4.3 Rewrite spoiler rules

The rewrite may deepen Palm Court with SFTP completeness, FHIR status language, and smoke taxonomy. Palm Court facts stay invented.

The rewrite may keep Ain questions. It may add questions that send the reader to the interface, the change request, and the fixtures. It may not answer those questions.

The rewrite may say the readout must refuse a live slot the interface cannot confirm. It may not write the readout’s Smoke, Change, File, Patients, Monitoring, Model, or Asks sections for Al-Waha.

The rewrite may say local codes stay in the files that carry them. It may not print a code, a field value, or a facility identifier.

The rewrite may say the contract holds a queued status and rejects a false booked status on a file-only path. That is the professional bar. It may not paste the lab’s contract function, fixture contents, or check sentences.

The rewrite may mention that Week 1 already recorded a queued status at a site with no live slot API. It may not turn that recollection into today’s file-load procedure.

If a sentence would let a student skip reading Ain’s interface, the sentence does not belong in the chapter.

### 4.4 Spoiler traps the deeper rewrite could create

Teaching SFTP completeness could leak a lab rule if the lecture says what Al-Waha’s drop folder does when a night is missed. Keep the Al-Waha missed-night rule as a question.

Teaching FHIR `booked` could leak a status word if the lecture says which word Ain returns. Keep Al-Waha’s status word as a question. Background already says queued. The lecture may repeat that released fact. It may not add fixture fields.

Teaching HTTP 202 could leak an OpenAPI response if the lecture quotes Ain’s spec. The lecture may teach 202 as public protocol language. It may not paste the day’s spec.

Teaching change-request identifiers could leak the day’s identifier if the lecture prints it. The lecture may say the change request has an identifier. The packet holds the identifier.

Teaching readout headings could become the readout if the lecture fills those headings with Al-Waha answers. Headings as a professional bar are allowed. Filled Al-Waha sentences are not.

---

## 5. Length and substitution strategy

The chapter is already 6,397 words. The rewrite should land between 6,200 and 6,500 words.

Cut or compress:

- Repeated statements that a live slot is not promised. Say it once in the mental model, once in the decision rules, once in the artifact bar, and once in the Al-Waha questions.
- The long restatement of yesterday’s deploy facts in section 4. Keep the list. Drop the second telling.
- Heuristics that reappear unchanged in sections 6, 7, 11, and 12. Keep the rule in section 6. Let section 7 teach the machinery. Let section 12 stay a short checklist.

Spend the recovered words on:

- Change-control lifecycle, about 350 words.
- File Transfer and SFTP drop practice, about 450 words.
- Queued versus confirmed, with FHIR, HTTP 202, hold, and notice as separate objects, about 350 words.
- SRE smoke taxonomy, about 250 words.
- Honest scope as residual-risk disclosure to three audiences, about 200 words.
- Healthcare change lifecycle at high level, about 250 words.
- A staged Palm Court example, about 200 extra words, paid for by cutting repetition.
- Further reading with URLs, about 150 words.

Section 7 should gain subsections that match Day 02’s shape: Change control; File Transfer and the drop path; Queued versus confirmed; Smoke tests; Honest scope; Healthcare change lifecycle; Zones, contracts, and the deployment note.

---

## 6. Sections — rewrite map

The spine stays. Each subsection below says what to keep, what to add, and what to refuse.

### Section 1. Field vignette

Keep Layla Outpatient Group, Palm Court, Friday inclusion, nightly file, drop folder, starter path that books, missed night that clears, failed notice that confirms.

Add one operational fact the current vignette lacks: the Palm Court file arrives on a drop path, and a consumer that reads the file while it is still being written can load a partial book. Add one change-control fact: the operations lead’s sentence was not yet a recorded change. The team recorded it, then read the scheduler.

Do not add Al-Waha names, codes, or readout sentences.

### Section 2. Why this day exists

Keep Week 2 as connect-and-deploy, Day 04 as the URL, Day 05 as sequenced change, competencies of integration and communication.

Add the lifecycle sentence: test and deploy closes only when the running service has been smoked, the change has been sequenced against the interface the client actually runs, and steering has heard the limit.

Add one sentence on healthcare: a scheduling status is an access fact. A false confirmation is an operational harm.

### Section 3. Learning objectives

Keep the current eight objectives.

Add:

- Record a change request and separate a leader’s sentence from an approved change.
- Name the File Transfer style, and ask completeness, missed-file, and last-complete-file questions of a drop path.
- Distinguish accepted, queued, held, waitlisted, and confirmed, and keep a notice failure as a separate event.
- Place smoke, suite, probe, and canary as different instruments, and run smoke before the change.
- Disclose residual limits to patient, operator, and steering.
- Walk a high-level healthcare change lifecycle without giving a care protocol.

### Section 4. Prerequisites, and what this chapter does not cover

Keep Day 04 deploy facts, three zones, clinical boundary, and the refusal of lab steps.

Add: Week 1 already taught that a site with no live confirmation path returns queued. Today the missing piece is the file path and the change sequence.

Keep the spoiler sentence: this chapter does not write Al-Waha’s steering readout, and it does not name a clinic code, a hash, a token, a quota figure, or a national identifier.

### Section 5. Mental model

Keep the six objects. Add three:

- **Recorded change.** The request as the client issued it, with identifier and sequence, distinct from the design.
- **Drop path.** The directory or SFTP location where the complete file appears, distinct from the assistant URL.
- **Confirmation rule.** The client’s rule for when a queued request becomes a confirmed chair. The lecture does not invent it.

Replace the two-clock prose with a small diagram:

```
Private-cloud URL  --answers now-->  status paths already deployed
        |
        | daytime request at a file-only clinic
        v
     queued work  --waits-->  nightly complete file in the hospital zone
                                      |
                                      +--> last complete file wins
                                      +--> missed night: previous file remains, labeled stale
```

Define SFTP, drop folder, smoke, canary, 202 Accepted, and FHIR Appointment status on first use, in one sentence each.

### Section 6. Decision rules and heuristics

Keep the current rules. Add:

- Record the change before building it.
- A Friday inclusion is a normal change. It is not an emergency change.
- Read transport, schema, completeness, and missed-file rule before writing a consumer.
- Do not load a partial file.
- Treat four absences as four events: missed night, empty published book, truncated file, schema failure.
- Load of the same complete file twice leaves the same picture.
- Accepted or 202 is not booked.
- Smoke failure stops the change.
- Disclose residual limits to three audiences.
- A scheduling-status change reopens the clinical-safety question at high level: what will a patient be told, and who owns urgency.

Keep the rule that the day’s files hold the client’s confirmation rule.

### Section 7. Technical foundations

This is the main deepening. Use subsections.

**Change control.** Teach NIST’s request-to-close lifecycle in FDE language. Teach ITIL’s standard, normal, and emergency types. Teach PMI’s recorded request and impact analysis. Teach ISO/IEC 20000-1 as the service-management requirement that changes are recorded, classified, and approved. Teach that the client’s own change page, when issued, beats a borrowed CAB ritual. Teach three rollbacks. Teach that yesterday’s smoke files stay closed during today’s change so rollback can be named.

**File Transfer and the drop path.** Teach Hohpe’s File Transfer style: files as the public interface, nightly cycle, naming, directories, uniqueness, locking or timing, transfer between disks, staleness. Teach SFTP as SSH file transfer, commonly used for hospital drops. Teach completeness: temporary name then rename, marker file, or checksum. Teach OpenSSH protocol revision 3 as the usual implementation, without turning the lecture into a protocol dump. Teach that a missing live operation in OpenAPI or FHIR is a missing operation. Teach zone placement and PHI. Teach idempotent load.

**Queued versus confirmed.** Teach the course word queued. Teach FHIR `proposed`, `pending`, `booked`, and `waitlist` as public vocabulary, not as Al-Waha’s required codes. Teach HTTP 202 as noncommittal acceptance, including the RFC’s own example of a batch process that runs once a day. Teach Week 1 hold as a different object. Teach notice as a different object. Teach that patient language follows status. Teach that the client’s confirmation rule lives in the interface note.

**Smoke tests.** Teach SRE smoke as simple critical behavior that short-circuits expensive testing. Distinguish smoke, suite, probe, and canary. Pin the day’s smoke facts. Say smoke does not reprint secrets. Say a failed smoke stops the change.

**Honest scope.** Teach three audiences. Teach design-doc non-goals. Teach NIST residual-risk disclosure. Teach 29148 verifiability: convert “include today” into a sentence a later test can check. Teach starter monitoring as a known limit.

**Healthcare change lifecycle.** Teach the ten high-level steps in section 3.6. Cite DCB0129/0160 and WHO as public examples. Keep clinical urgency with a clinician. Give no care protocol. State that UK standards are not Al-Waha law.

**Zones, contracts, and the deployment note.** Keep the current subsection. Add that the drop-path credential is a production secret. Add that the contract is the verifiable form of honest status.

### Section 8. Worked example on the parallel case

Keep Palm Court. Stage the example:

1. Record the inclusion request.
2. Smoke yesterday’s URL.
3. Read the scheduler note and the drop path.
4. Refuse the starter path that copied the main hospital’s booked status.
5. Keep a daytime request queued.
6. Apply complete-file replace and missed-night keep, as Palm Court’s invented note states.
7. Keep queued when the notice fails.
8. Map URL and file path to two zones.
9. Update the deployment note.
10. Write Palm Court’s readout limit: inclusion is queued work; a live slot is not promised.
11. Look back.

Palm Court’s readout may be written in full, because Palm Court is the parallel case. Al-Waha’s readout may not.

### Section 9. Judgment under client constraints

Keep time pressure, symmetry, patient language, missed night, and hiding the limit.

Add:

- Emergency-change pressure: “today” is not an incident restore.
- Completeness pressure: a file that has started to arrive is not yet a file.
- Status-vocabulary pressure: a partner spec that says `pending` or returns 202 still does not confirm a chair.
- Clinical-safety pressure: a scheduling change that alters what a patient is told needs a named clinical owner, even when the assistant does not triage.
- Standards pressure: NIST, ITIL, FHIR, and DCB pages are maps. The client’s issued interface and change request are the facts.

### Section 10. How this appears in Al-Waha

Keep the current questions. Keep the released facts. Keep the refusal to write the readout and to name codes.

Add questions that match the deepened teaching, still unanswered:

- Which page records this morning’s change, and which page describes the interface?
- After you read the interface, is the partner offering a live confirmation call, a nightly file, or both?
- What completeness or missed-file rule do the day’s files actually state?
- Which status word does a daytime request return, and which patient sentence matches it?
- What does smoke still have to show before the change starts?
- Which two surfaces belong on the zone map?
- What does a failed notice leave unchanged?
- Which live capability must the readout refuse to promise?
- Which later week holds the rest of the operations stack?

Do not add answers. Do not add clinic codes. Do not draft readout headings filled with Al-Waha content.

### Section 11. Failure modes

Keep the current ten modes. Add:

- The leader’s sentence is implemented before it is recorded.
- A Friday inclusion is run as an emergency change.
- A partial file is loaded.
- An empty published book and a missed night are treated as the same event.
- A 202 or queued result is narrated as booked.
- Smoke is replaced by Wednesday’s green suite.
- Residual limits are omitted from the readout.
- A scheduling-status change is treated as a wording tweak with no clinical-safety owner.

Keep failure modes generic. Do not name the day’s hidden trap as an Al-Waha answer key.

### Section 12. Field checklist

Keep the current list. Add record-the-change, read completeness, refuse partial load, distinguish four absences, keep notice separate, smoke before change, disclose limits to three audiences, keep clinical urgency with a clinician, keep codes in the files.

### Section 13. Artifact standard

Keep deployment note, readout, and look-back.

Add to the deployment note: change identifier, sequence after smoke, drop-path zone, queued status, missed-file rule as the interface states it, completeness rule if the interface states one, three rollbacks if they differ, known limits.

Add to the readout bar: residual limits disclosed; live slot refused; no invented wait figure; no clinic code.

Do not fill Al-Waha’s pages.

### Section 14. Bridge into the student copy

Keep the current bridge. Add: read the change request and the interface in the packet. Leave clinic codes in those files. Do not paste them into a prompt.

### Section 15. Review, transfer, further reading

Keep the twelve review questions. Add four:

- What is the difference between a recorded change request and an approved design?
- Why is a partial file a different event from a missed night?
- What does HTTP 202 fail to promise?
- Why is smoke a different instrument from a canary and from Wednesday’s suite?

Keep the transfer prompt. Add: who owns the queue after the file loads; what completeness rule the partner uses; what smoke would check.

Replace further reading with the URL catalog in section 8 of this plan, summarized.

---

## 7. Professional depth briefs the rewrite should carry

These briefs are the research the chapter currently lacks. They are written so an author can compress them into the 6,500-word chapter. They are not lecture text to paste.

### 7.1 Change control

A change is the addition, modification, or removal of anything that can affect a service. ITIL 4’s change enablement practice exists to maximize successful change by assessing risk, authorizing the change, and managing the schedule. The practice distinguishes standard changes, which are pre-authorized and follow a known procedure; normal changes, which need assessment and authorization; and emergency changes, which restore service or close a severe hole and must not become a shortcut around planning.

NIST SP 800-128 places change control inside security-focused configuration management. The documented steps are request, record, determine whether control applies, analyze security impact, test, approve, implement, verify, and close. A change request is not closed until verification shows the change was deployed without issues. Unscheduled changes are a named class. NIST SP 800-53 CM-3 requires the organization to decide which changes are controlled, to approve or disapprove them with security and privacy impact in view, to document the decision, to implement only approved changes, to retain records, and to oversee the work. CM-3’s discussion names Configuration Control Boards and Change Advisory Boards as common oversight bodies. CM-4 is the companion security-impact analysis.

ISO/IEC 20000-1:2018 clause 8.5 requires a change-management policy, recorded and classified requests, and an approval decision. Clause 8.5 sits beside release and deployment management. The lecture can cite the standard’s existence and purpose. It should not pretend the cohort has bought the ISO text.

PMI integrated change control reviews change requests, decides them, and updates baselines. The useful FDE cut is: record the request, analyze impact, decide, implement, verify, communicate. A conversation in a corridor is not yet a recorded request.

On this engagement, the FDE does not invent a CAB. The FDE reads the change page the client issued, records the identifier in the deployment note, sequences the work, and refuses to treat a steering sentence as a completed design. If the client has a change authority, that authority decides. If the day’s packet is the issued request, the packet is the record.

Impact analysis for this Friday includes: yesterday’s URL and probe; the partner interface; the zone of the file; patient language; coordinator ownership of the queue; starter monitoring; clinical urgency remaining with a clinician; and rollback of the change without losing yesterday’s restore path.

Verification includes smoke still holding, queued status on the file-only path, file replace and missed-night behavior as the interface states, notice failure leaving the booking queued, and a contract that holds queued and rejects a false booked status on that path. The lecture may state that professional bar. The lab remains the procedure.

### 7.2 File-based integration and SFTP

File Transfer is one of Hohpe and Woolf’s four integration styles. Each application produces files that other applications consume. Files are produced on a business cycle. The file is the public interface. The style needs little middleware and a great deal of operational agreement: format, names, directories, uniqueness, deletion, locking or timing, and transfer when the two applications do not share a disk. The central weakness is staleness. A nightly file can be internally consistent and still lag the clinic’s afternoon book.

SFTP is the SSH File Transfer Protocol. It is not FTPS, and it is not a live appointment API. It moves files. OpenSSH implements protocol revision 3, documented in the IETF filexfer drafts. A hospital drop is often an SFTP directory: the scheduler writes, the consumer reads. The lecture should define SFTP in one sentence and then teach the operational questions.

Completeness is the first operational question. A reader that opens a file while the writer is still sending it can load a partial picture. Public operational practice uses a temporary name followed by rename, a companion marker written after the payload, or a checksum the reader can verify. SFTP rename semantics vary by server. OpenSSH offers a posix-rename extension because the widely deployed revision-3 rename does not guarantee atomic overwrite. The lecture does not need those protocol flags. It needs the decision: do not load a file the partner has not finished publishing.

The second operational question is identity of the file. Filename, date stamp, and schema tell the consumer which picture this is. A recurring name that overwrites yesterday’s file is a last-file-wins contract. A dated name that accumulates is a different contract. The consumer follows the partner’s note.

The third operational question is absence. An empty folder after the expected hour is a missed delivery. A present file with zero appointment rows may be an empty published book. A present file that ends mid-record is truncated. A present file that fails schema is a contract break. Clearing yesterday’s picture on any of those events invents a clinic the partner never published. The day’s files state Al-Waha’s missed-night rule. The lecture teaches the four-way distinction and sends the reader to the files.

The fourth operational question is the clock. Event time is when the clinic’s book changed. File time is when the extract was written. Processing time is when the consumer loaded it. A dashboard that says “current slots” after a missed night is mixing clocks.

The fifth operational question is zone and secrecy. The drop path sits with hospital systems. The assistant URL sits on the private cloud. The file may carry patient data and local codes. Those values stay in the allowed zones and in the files that hold them. Drop-path credentials are secrets.

The sixth operational question is idempotent load. The same complete file loaded twice is one picture. A later complete file replaces the picture. A delta contract, if a partner ever publishes one, is read as a delta. The lecture does not invent Al-Waha’s extract type. The interface note does.

File-only integration is a real integration. It is the smallest approach that can work when the fact lives in a nightly extract. A live booking tool waits until the partner publishes a live confirmation call.

### 7.3 Queued versus confirmed

Patient access has more than two states. The lecture should keep the course words and place them beside public vocabularies.

Course words already in force:

- **Hold.** A short reservation, not a booking. If the next step fails, release the hold. Week 1.
- **Queued.** The status when a site has no live slot API, already taught in Week 1, and the status background already uses for Ain today.
- **Booked.** A confirmed chair. Honest only when the system of record has confirmed it.

Public vocabularies:

- FHIR Appointment `proposed`: request created, acceptance not finalized, time may be unset.
- FHIR Appointment `pending`: acceptance not finalized by some or all participants.
- FHIR Appointment `booked`: confirmed to go ahead at the stated time.
- FHIR Appointment `waitlist`: held until a slot or service is available.
- FHIR Slot availability is not a guarantee that a booking can be made.
- IHE Scheduling separates Find, Hold, and Book.
- HTTP 202 Accepted: accepted for processing, processing not completed, intentionally noncommittal, used for batch processes that run once a day.

The professional rule is status honesty. The assistant may accept work. The assistant may report queued when that is the fact. The assistant may report booked only when confirmation has occurred under the client’s rule. A fluent sentence is not a status. Day 03 already taught that a journey trusts system state.

A notice is not a booking result. SMS or WhatsApp success means the message path worked. Message failure means the message path failed. The chair’s status remains the chair’s status.

A contract test that accepts every status cannot protect a patient. The contract holds the honest status and rejects a false confirmation on a path that cannot confirm.

Patient language has three parts on a file-only clinic: the request can be taken; the request stays queued; confirmation waits for the nightly file or a named human path. The sentence does not invent a wait duration. Coordinator language adds the owner of the queue.

The lecture does not map Al-Waha onto FHIR codes. If the day’s interface uses the course word queued, that word is the fact. FHIR is the reading skill for the next client.

### 7.4 Smoke tests in SRE practice

Smoke is a system test of simple critical behavior. SRE literature also calls it sanity testing. Its job is to short-circuit expensive testing when the base is already broken. Production tests then watch the live system. Canaries expose a new release to a slice of live traffic. Launch checklists ask for change control, repeatable builds, canaries, and staged rollouts.

On this Friday, smoke is the gate on yesterday’s deploy:

- The URL answers.
- The health probe reports the registered hash.
- The image account is non-root.
- Production reads the production credential.
- The router stays on the private endpoint.

Smoke confirms agreement among probe, register, and zone map. It does not reprint the hash or the token. It does not replace the change tests that follow. It does not replace Week 4’s fuller operations stack.

If smoke fails, the morning’s work is repair of the base. A clinic path built on a drifted URL will be blamed for yesterday’s defect.

The rewrite should also say what smoke is not. Smoke is not a demo. Smoke is not a readout. Smoke is not a canary of the new clinic path. The new clinic path does not exist until the change is implemented. Smoke asks whether the service being changed is still the service Thursday left behind.

### 7.5 Honest scope

Honest scope is residual-risk disclosure in operational language. NIST AI RMF Manage asks organizations to document residual risk and to tell downstream users the known limitations and the conditions of safe operation. A readout that names inclusion and omits the live-slot limit hides residual risk from steering.

Design-doc practice helps the wording. A non-goal is a plausible goal that was explicitly excluded, with the reason. “Live confirmation at the file-only clinic” is a real non-goal when the interface has no live call. “The system should not lie” is a negated wish.

Three audiences need three sentences, as in section 3.5. The deployment note is the operator’s page. The readout is steering’s decision note. Patient language is the product sentence. All three must agree.

Honest scope also names what monitoring exists today. Starter monitoring may still be request rate, error rate, and model latency. Naming that limit is part of Friday’s honesty. The later operations stack is a later week.

Verifiability keeps honest scope from becoming a slogan. “Include the clinic” cannot be tested. “A daytime request returns the status the interface names, and the readout refuses a live slot” can be tested.

### 7.6 Healthcare change lifecycle, high level

A health IT change that alters what a patient is told about an appointment is a clinical-safety-relevant change, even when the assistant does not diagnose or triage. The harm is operational: a family travels to a chair that was never confirmed; a coordinator works a queue nobody owns; a missed file is treated as an empty clinic.

NHS DCB0129 and DCB0160 are public examples of named clinical risk management for manufacture and for deployment. A modified system reopens that process in proportion to the change. A Clinical Safety Officer is a senior clinician who owns the safety case. The lecture cites these as background. Al-Waha’s own clinical rule remains: a clinician assigns urgency; the assistant does not.

WHO’s AI-for-health principles add autonomy, safety, transparency, and accountability. Transparency here means telling patients and operators what the system can confirm.

The high-level lifecycle in section 3.6 is enough. The lecture does not teach hazard workshops, safety-case templates, or care protocols. It teaches that a scheduling-status change is recorded, smoked, implemented against the real interface, verified, communicated, and handed over, with clinical urgency left with a clinician.

Change windows and clinic hours are operating constraints. The lecture may say that a change during clinic hours still has to tell the desk what patients will hear. It does not invent Al-Waha’s window.

---

## 8. URLs

Primary pages the rewrite should cite. Summarize. Do not paste. Prefer these over secondary blogs.

### Change control

- NIST SP 800-128, Guide for Security-Focused Configuration Management of Information Systems: https://csrc.nist.gov/pubs/sp/800/128/upd1/final  
  PDF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-128.pdf  
  Use for request, record, analyze, test, approve, implement, verify, close.
- NIST SP 800-53 Rev. 5, CM-3 Configuration Change Control: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final  
  PDF: https://nvlpubs.nist.gov/NISTpubs/SpecialPublications/NIST.SP.800-53r5.pdf  
  Use for controlled changes, approval, records, and oversight.
- ISO/IEC 20000-1:2018, Service management system requirements: https://www.iso.org/standard/70636.html  
  Use for recorded, classified, approved change. The standard text is paywalled. Cite purpose, not clauses copied from unofficial PDFs.
- ITIL 4 Change Enablement practice guide, AXELOS: https://www.axelos.com/resource-hub/practice/change-enablement-itil-4-practice-guide  
  PeopleCert practitioner page: https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-practitioner-change-enablement-3794  
  Use for standard, normal, and emergency change, and for change as anything that can affect a service.
- PMI, *A Guide to the Project Management Body of Knowledge*, Perform Integrated Change Control. Public excerpt of the 6th edition process: https://www.pmi.org/-/media/pmi/documents/public/pdf/pmbok-standards/pmbok-guide-6th-edition-5th-printing.pdf  
  Use for recorded requests, impact analysis, and a change log. Course laws stay fictional; PMI is a map.
- ISO/IEC/IEEE 29148:2018, requirements engineering: https://standards.ieee.org/ieee/29148/6937/  
  Use for necessary, unambiguous, verifiable requirements. Convert “include today” into a testable status sentence.

### File-based integration and SFTP

- Hohpe and Woolf, File Transfer integration style: https://www.enterpriseintegrationpatterns.com/patterns/messaging/FileTransferIntegration.html  
  Use for files as the public interface, nightly cycle, naming, locking, and staleness.
- InformIT excerpt of the same style, useful for the operational agreement list: https://www.informit.com/articles/article.aspx?p=169483&seqNum=2  
  Summarize. Do not paste the article.
- IETF SSH File Transfer Protocol draft: https://datatracker.ietf.org/doc/html/draft-ietf-secsh-filexfer  
  Use for SFTP as file transfer over SSH, including rename. OpenSSH implements revision 3.
- OpenSSH SFTP extensions, including posix-rename: https://www.sftp.net/spec/openssh-sftp-extensions.txt  
  Use only if the lecture mentions atomic replace. Prefer the operational habit: do not load an unfinished file.
- OpenSSH project note on completeness, temporary name then rename, marker file, or checksum: https://lists.mindrot.org/pipermail/openssh-unix-dev/2007-April/025294.html  
  Use as operational practice, not as a lab procedure.
- AWS Transfer Family SFTP notes, including partial close: https://docs.aws.amazon.com/transfer/latest/userguide/transfer-file.html  
  Optional industrial example of incomplete transfer. The lab does not require AWS.

### Queued versus confirmed

- FHIR R4 Appointment: https://hl7.org/fhir/R4/appointment.html  
  FHIR R5 Appointment: https://hl7.org/fhir/appointment.html  
  Appointment status codes: https://www.hl7.org/fhir/codesystem-appointmentstatus.html  
  Use for proposed, pending, booked, and waitlist. IHE Scheduling is based on FHIR R4.
- FHIR versions and ignore-unknown-elements practice: https://www.hl7.org/fhir/versions.html  
  Already in the course’s interface discipline.
- IHE ITI Scheduling: https://profiles.ihe.net/ITI/Scheduling/volume-1.html  
  Use for Find, Hold, and Book as separate transactions.
- RFC 9110 HTTP Semantics, 202 Accepted: https://www.rfc-editor.org/info/rfc9110/#section-15.3.3  
  Also: https://httpwg.org/specs/rfc9110.html#status.202  
  Use for noncommittal acceptance, including a batch process that runs once a day.
- MDN 202 Accepted: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/202  
  Secondary, useful for mixed readers.
- OpenAPI Specification: https://spec.openapis.org/oas/latest.html  
  Use for reading a partner’s published operations. A missing live operation is a missing operation.
- OpenAPI callbacks, 202 plus later notification: https://learn.openapis.org/specification/callbacks.html  
  Optional. The day’s interface remains the source.

### Smoke tests and SRE

- Google SRE, Testing for Reliability: https://sre.google/sre-book/testing-reliability/  
  Use for the smoke-test definition and for smoke as a short-circuit before expensive testing.
- Google SRE, Release Engineering: https://sre.google/sre-book/release-engineering/  
  Use for repeatable release, tests on the artifact that will ship, and canaries after system tests.
- Google SRE, Launch Coordination Checklist: https://sre.google/sre-book/launch-checklist/  
  Use for change control, repeatable builds, canaries, and staged rollouts.
- Google SRE Workbook, Canarying Releases: https://sre.google/workbook/canarying-releases/  
  Use to distinguish canary from smoke.
- Google SRE, Reliable Product Launches: https://sre.google/sre-book/reliable-product-launches/  
  Use for checklists and documented manual processes.
- Google SRE, Monitoring Distributed Systems: https://sre.google/sre-book/monitoring-distributed-systems/  
  Use for the health signal answering the operator’s real question. Day 04 already leaned on this.
- Google SRE, Postmortem Culture: https://sre.google/sre-book/postmortem-culture/  
  Use for the look-back as a learning record. Keep it short on this Friday.

### Honest scope

- NIST AI RMF 1.0: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf  
  Use for residual risk and Manage.
- NIST AI RMF Playbook, Manage: https://airc.nist.gov/airmf-resources/playbook/manage/  
  Use for Manage 1.4 residual-risk disclosure and known limitations.
- Design Docs at Google: https://www.industrialempathy.com/posts/design-docs-at-google/  
  Use for non-goals as plausible goals explicitly excluded.
- Google SRE introduction, progressive rollout and rollback: https://sre.google/sre-book/introduction/  
  Optional companion to change control.

### Healthcare change lifecycle, high level

- NHS England Digital, clinical risk management standards DCB0129 and DCB0160: https://digital.nhs.uk/services/clinical-safety/clinical-risk-management-standards  
  Use as a public example of named clinical safety on manufacture and on deployment. Not Al-Waha law.
- NHS England, digital clinical safety assurance: https://www.england.nhs.uk/long-read/digital-clinical-safety-assurance/  
  Use for the Clinical Safety Officer as a senior clinician. No care protocol.
- DCB0129 implementation guidance PDF: https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems/0129242018impguid.pdf  
  Background only.
- DCB0160 specification PDF: https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0160/0160252018spec.pdf  
  Background only. A modified system reopens clinical risk management in proportion to the change.
- WHO, Ethics and Governance of Artificial Intelligence for Health: https://iris.who.int/handle/10665/341996  
  Use for humans remaining in control of care decisions, and for transparency about what the system can do.

### Already in the book, still relevant

- Palantir, Dev versus Delta: https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- Course sources page already names OpenAPI, FHIR versioning, Google SRE, NIST AI RMF, and Hohpe dead-letter and tolerant reader. Day 05 should add File Transfer, SFTP, change control, Appointment status, HTTP 202, and DCB pages to that list when the book’s back matter is later updated. This research pass does not edit those files.

### URLs the lecture must not treat as Al-Waha evidence

None of the pages above is the day’s packet. The packet holds the change request, the interface, the fixtures, and the clinic codes. Public standards teach the questions. The files answer Al-Waha.

---

## 9. Back-matter implications, for a later editing pass

This research pass does not edit files. A later pass should consider:

**Glossary.** Add change request, recorded change, standard/normal/emergency change, smoke test, canary, file-only integration, drop folder, SFTP, complete file, missed night, queued, confirmed, honest scope, residual limit.

**Frameworks.** Add sequencing versus promising. Add status honesty: accepted is not confirmed.

**Sources.** Add the URL groups in section 8 under Integration, test, and deploy, and under Security, privacy, and governance for DCB and WHO.

**Artifacts.** The deployment-note bar already refuses a live capability the interface cannot confirm. A later catalog note can add change identifier, sequence after smoke, and drop-path zone.

**Competency model.** Already loads integration and communication on Week 2 Day 05. No change required.

**Engagement lifecycle.** Already names the nightly file, smoke first, sequenced change, and no live-slot promise. No change required.

---

## 10. Instructor use

Lecture from the spine. Keep the lecture on supportive ideas. Do not walk the lab. Do not announce a trap. Do not write the steering readout on the board. Do not name clinic codes.

A useful board picture is the two-clock diagram in section 6 of this plan. A useful spoken distinction is sequencing versus promising. A useful close is: smoke, then the change, then the readout, then the look-back; queued is the honest status where the interface cannot confirm.

After the lab, the debrief can ask what smoke showed, what the interface offered, what a patient will see, and what the readout refused. The lecture book does not script that debrief.

---

## 11. Acceptance bar for the rewrite

The rewritten chapter is ready when all of the following hold.

- The 15-section spine is intact.
- Length is between 4,000 and 6,500 words.
- The decision is still: sequence the change the interface can keep, and refuse a live slot the interface cannot confirm.
- Change control is taught as a recorded lifecycle, with standard, normal, and emergency distinguished, and with three rollbacks named.
- File-only integration names File Transfer, drop path, SFTP in one definition, completeness, four absences, three clocks, idempotent load, zone, and secrecy.
- Queued versus confirmed is taught beside hold, notice, FHIR status vocabulary, and HTTP 202, without forcing those codes onto Al-Waha.
- Smoke is taught in the SRE taxonomy and pinned to yesterday’s deploy facts.
- Honest scope is taught as residual-risk disclosure to patient, operator, and steering.
- Healthcare change lifecycle is taught at high level, with DCB and WHO as background, and with clinical urgency left with a clinician.
- Palm Court carries the worked example, including a Palm Court readout limit.
- Al-Waha appears as questions, using only facts released by this morning.
- Background’s released fact remains: a booking at Ain stays queued for the nightly file.
- The lecture does not write Al-Waha’s steering readout.
- The lecture does not name clinic codes, hashes, tokens, quota figures, national identifiers, watermarks, lab commands, paste blocks, or check strings.
- Further reading prints primary URLs and summarizes them.
- Mixed-background readers meet each new protocol or standard with a definition, a decision, and a failure mode.
- Healthcare language stays operational. No care protocol. Course laws stay fictional. Nothing is legal advice.

---

## 12. Research notes that should not enter the lecture as Al-Waha answers

The day’s student background, already public this morning, says steering asks to include Ain, the team leaves with a smoke-tested URL, a deployment note sequencing the change, a readout, and look-back notes, and a booking at Ain stays queued for the nightly file. The lecture may use those sentences. It may ask which interface sentence supports the queued status. It may not write the readout.

Week 1 already taught a queued status at a site with no live slot API. Day 05 adds the nightly file as the path that was missing, and still refuses a live slot. The lecture may recall the Week 1 habit. It may not print facility identifiers.

The current lecture already meets the spoiler bar. The rewrite must keep that bar while adding professional depth. Depth that answers Al-Waha is a spoiler. Depth that teaches the questions is the job.

---

## 13. Score after a successful rewrite

If the rewrite follows this plan, the expected score is **91 / 100**.

- Spine: 15 / 15
- Decision teaching: 15 / 15
- Professional depth: 22 / 25, with the remaining points reserved for whatever the client’s own change authority later adds
- Parallel case: 10 / 10
- Spoiler safety: 15 / 15
- Course consistency: 8 / 8, once glossary and sources catch up; 7 / 8 if back matter waits
- Sources: 7 / 7
- Mixed audience: 5 / 5

The chapter would then do what the writing standard asks: teach a practitioner what to do on Friday morning, what to refuse, what evidence would change the decision, and what a weak engineer does instead, at working professional depth, without doing the lab.

---

## 14. One-page author brief

Rewrite `Lecture Notes/Week 02/Day 05.md` in place of the current 6,397-word chapter. Keep the spine, the Palm Court case, the Al-Waha questions, and the spoiler bar. Substitute repeated heuristics with change-control lifecycle, File Transfer and SFTP drop practice, queued-versus-confirmed status language, SRE smoke taxonomy, residual-risk honest scope, and a high-level healthcare change lifecycle. Stay inside 6,500 words. Cite the URLs in section 8. Do not write Al-Waha’s steering readout. Do not name clinic codes. Do not edit files in this research pass.

The current chapter is a sound lecture skeleton. It is not yet extreme professional depth. The gaps are concentrated in section 7, further reading, and mixed-audience definitions. The spoiler bar is already held. Keep it.
