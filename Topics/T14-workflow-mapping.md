# T14 — Workflow mapping and human decisions

This topic is about **the path work actually takes**, and about the people who still own urgency and approval on that path. The decision it trains is: which current path to record, which documented sentence to keep as a claim until evidence supports it, which human decision to leave with its owner, and what evidence would change the map.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4. The worked example uses an invented municipal permit desk. Course laws stay fictional. Healthcare language, when it appears, stays operational: a clinician owns urgency.

## 1. What this topic is, and the decision it trains

A **workflow**, in this library, is orchestration through predefined code paths. Before any such path is written, a practitioner needs a **workflow map**: a written record of how a named piece of work moves from a start event to a named stop. The map names the steps, the people, the systems, the waits, the exceptions, and the decisions a person still makes.

The **documented process** is the path a circular, a handbook, a slide, or a vendor diagram says the work should follow. The **actual practice** is the path the floor runs on an ordinary day. The **current path** is actual practice, written so that a later reader can reconstruct it from evidence. Documented process and actual practice often share nouns and still describe different work.

An **exception** is a departure the client's own rule, calendar, or site already allows, or a case the documented path never named. A **workaround** is a local method staff invented because the documented path, the system, or the staffing failed them. A workaround can keep the desk alive. It can also hide a missing owner, a missing field, or a write that never received approval.

An **owner of urgency** is the named person who decides that one file jumps, waits, or stays in ordinary order. An **owner of approval** is the named person who may authorize an irreversible write: issue, refuse, pay, book, accept, return, or release. On a health desk those owners stay operational. A clinician assigns urgency. Emergency wording is handed to a human. An assistant leaves triage, diagnosis, and care advice with clinicians.

The decision this topic trains is a mapping decision, made before construction:

- Record the current path from evidence: interviews, watched work, files, logs, and documents that are **in force**.
- Keep the documented process on the page as a second account when the two disagree.
- Name every exception and every workaround, with the harm each one currently absorbs.
- Name the owner of urgency and the owner of each approval.
- Hold construction of an automated path until the current path and the owners are written down.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A sponsor who says the desk already follows the circular has made a claim. A watched Tuesday, a held circular, and a permit log can turn some of those sentences into facts.

Refuse a map that copies the circular and never reaches the floor. Refuse a map that treats a workaround as the new official rule. Refuse a machine step that assigns urgency or issues a permit because the file looks complete. Evidence that would change the decision includes a document in force that names a different owner, a log that shows a different sequence, a watched case that never used the workaround you were told about, and a site whose live interface cannot keep the promise the documented path assumes.

## 2. Why an FDE needs it

A forward deployed engineer sits with one client, owns a production outcome, and leaves something the client can run. Outcome ownership starts with the path the operation already runs. A system that automates the handbook, while the floor still walks files by telephone, will miss the work, double the work, or skip the person who still owns the write.

Discovery interviews and watching the work, the subject of [T13](T13-discovery-interviews.md), produce quotations, observations, and open questions. Those notes become usable when they are assembled into a current path: start, steps, waits, exceptions, workarounds, and owners.

RAND's 2024 interviews with practitioners named misunderstanding of intent as a leading reported cause of failure on artificial-intelligence projects. Treat that finding as interview evidence. A product sentence such as "issue the permit the same day" often hides three jobs: check completeness, decide urgency, and authorize issuance. Mapping makes those jobs visible before a model is hired to do all three.

The competency model asks the engineer to notice the workaround the analyst no longer sees. The workaround is often the only reason a missing interface, a missing deputy, or a missing field has not already stopped the desk. Deleting it in a first release, with no replacement path and no named owner, is an operational harm. Automating it, before asking whether the client's rule allows it, is a compliance harm.

NIST AI RMF 1.0 asks organizations to define human-AI oversight roles and to document processes for human oversight. A map that draws a box called "review" and never names the person, the decision, or the evidence that person needs, has left the oversight undesigned.

Week 1 Day 03 of this program asks for a thin slice: a known path that starts at a real event and stops where a person still owns the next write. That slice is honest only after the current path is known. Later topics reuse the same map: tools and agents need a written path, human-in-the-loop design needs the named stop, durable orchestration needs waits that survive a restart, and systems of record need the store that holds each fact.

## 3. Learning objectives

By the end of this topic you should be able to do the following work on a client you have not yet seen.

1. Define a workflow map, a documented process, actual practice, a current path, an exception, and a workaround, and keep those objects distinct on the page.
2. Set process boundaries: the start event, the stop, the sites in scope, and the neighbouring process left outside.
3. Draw a high-level current path, then deepen it with swimlanes, waits, systems of record, and human decisions.
4. Separate a documented sentence from an observed step, and keep two disagreeing accounts until a person with authority settles them.
5. Record exceptions and workarounds, with owners, absorbed failures, and the harm of removing a workaround too early.
6. Name the owner of urgency and the owner of each approval, including the deputy when the owner is absent.
7. Keep healthcare language operational: a clinician owns urgency; emergency wording is handed to a human; triage stays with clinicians.
8. Mark each mapped sentence as a claim, a request, or a fact, and mark each number as said, counted, or measured.
9. Decide what a first thin slice may automate, what it must leave with a person, and what evidence would reopen that decision.
10. Produce a current-path map that a later engineer, a supervisor, and a product owner can use without the author in the room.

## 4. Prerequisites

Read [T13 — Discovery interviews and watching the work](T13-discovery-interviews.md) before this topic. T13 trains the interview, the watched session, the quotation, and the separation of claim from fact. T14 assumes you can already ask for a past instance, watch a step when access allows, and write notes a later reader can reconstruct.

You should also already be able to separate a claim, a request, and a fact; treat a document as **in force** only when its status, dates, and site make it the rule today; keep secrets and private operational text out of coding-assistant prompts; and name a **stage gate** as a required approval on the path from idea to go-live.

Useful neighbours include [T18](T18-stakeholder-mapping.md), [T19](T19-systems-of-record.md), [T35](T35-tools-workflows-agents.md), [T38](T38-human-in-the-loop.md), and [T65](T65-durable-orchestration.md). If T13 is still unread, stop and read it. A map drawn from a sponsor briefing, with no interview and no watched work, will usually reproduce the documented process and miss the floor.

## 5. Mental model

Hold seven objects in mind. Then hold the evidence grades that keep them honest.

The first object is the **boundary**. Every map starts at a named event and stops at a named outcome. "The permit desk" is a department. "From a submitted application to a held issuance decision" is a process.

The second object is the **documented process**. Collect the circular, the handbook, the portal help page, and the slide the sponsor used. Record status, dates, and site. A documented process is evidence of what the organization says.

The third object is the **current path**. This is the sequence a file actually follows on an ordinary day, including waits, handoffs, and systems. Write it from watched work, logs, and interviews about specific past files.

The fourth object is the **exception**. Some exceptions are already written: a heritage overlay, a missing deputy, an after-hours arrival. Some appear only on the floor: a file without drawings, a second application for the same plot. An exception needs a trigger, a path, and an owner.

The fifth object is the **workaround**. Typical forms are a personal spreadsheet, a USB copy of last year's schedule, a clerk who stamps a step the inspector never saw, and a telephone call that walks a file past a queue. Record the workaround as current practice, and record the failure it absorbs.

The sixth object is the **human decision**. Urgency decides order. Approval decides an irreversible write. Each decision needs an owner, a deputy, the evidence that person uses, and the wait state. On a clinic desk, urgency stays with a clinician.

The seventh object is the **disagreement**. Documented process and actual practice can both be real. Keep both accounts. Name the gap. Leave the settlement to the person who can change the rule or change the practice.

| Grade | Meaning on a map |
| --- | --- |
| Said | A person told you this. It remains a claim. |
| Watched | You saw this step on a named day. One watch is still a thin sample. |
| Held file | You can point at a circular, a log row, a permitted screenshot, or a measurement you hold. |
| In force | A held document whose status, dates, and site make it the rule today. |

G. Lynn Shostack's service blueprint separates what the applicant sees from backstage work. The **line of visibility** is that split. A **swimlane** map gives each role a lane and draws the handoff as a crossing, where files wait and where a workaround usually appears.

## 6. Decision rules

Use these rules in the order written. For each rule: do the named action, refuse the cheap substitute, and name the evidence that would change the decision.

**Rule 1. Name the boundary before you name the steps.** Write the start event, the stop, the sites, and the neighbouring processes left outside. Weak move: start from the department name. Evidence that would change the boundary: a document in force that starts the clock at a different event.

**Rule 2. Collect the documented process as a held account.** Record identifier, status, dates, and site. Weak move: accept a sponsor paraphrase of the circular. Evidence that would change the account: a later circular in force, or a site annex the first pack omitted.

**Rule 3. Write the current path from watched work and specific past files.** Ask for the last incomplete application, the last urgent file, and the last issuance. Weak move: draw the current path from the handbook after one interview. Evidence that would change the path: a log that shows a different sequence, or a second site whose practice differs.

**Rule 4. Keep documented process and actual practice as two accounts when they disagree.** Write the gap in one sentence a supervisor can settle. Weak move: pick the account that makes a cleaner diagram. Evidence that would settle the gap: a person with authority who changes the circular, or a measured run that shows the floor has returned to the circular.

**Rule 5. Give every exception a trigger, a path, and an owner.** Weak move: add a diamond labelled "special case" with no owner. Evidence that would change the list: a watched week with no such case, or a circular that already names the case and the owner.

**Rule 6. Record every workaround with the failure it absorbs.** Name who runs it, which system it bypasses, and what would break if it vanished tomorrow. Weak move: omit it because it is unofficial, or promote it to policy because it is common. Evidence that would change the record: a live interface that already removed the need, or a rule in force that forbids the bypass.

**Rule 7. Name the owner of urgency and the owner of each approval.** Include the deputy and the evidence that person needs. Weak move: write "the team decides." On a health desk, write that a clinician owns urgency. Evidence that would change an owner: a document in force that names a different role, or a watched file whose different decider a supervisor confirmed as authorized.

**Rule 8. Stop the first automated path before the human decision.** A thin slice may prepare the file, check completeness against a written rule, and hold the decision. Issuance, payment, booking, accept, and return wait when a person still owns them. Weak move: automate issuance because the sponsor asked for speed. Evidence that would change the stop: a document in force that already authorizes a named automatic write, with a measured harm review the client accepts.

**Rule 9. Treat a number on the map as said, counted, or measured.** Weak move: copy the sponsor's wait figure onto the current path. Evidence that would change a figure: the log, the calendar, and the start event the policy names.

**Rule 10. Leave a workaround in place until a replacement path and an owner exist.** Weak move: ban the spreadsheet in the first release note. Evidence that would allow removal: the replacement path is running, the owner is named, and a watched week shows the urgent files still surface.

**Rule 11. Map one site, then ask whether the next site shares the path.** Weak move: write "the municipality" after watching one desk. Evidence that would join the sites: watched work and logs from the second site.

**Rule 12. Keep private operational text out of coding-assistant prompts.** Applicant names, plot identifiers, staff telephone numbers, and letter text stay in the client's allowed stores.

## 7. Foundations at working depth

This section is the working knowledge a practitioner needs before sitting with a permit supervisor, a claims clerk, or a clinic coordinator. Public sources are summarized.

### Boundaries, SIPOC, and the first high-level path

ASQ describes a SIPOC diagram as a high-level view of the as-is process: suppliers, inputs, process, outputs, and customers. Name where the process starts and stops before listing five to seven core activities. Decisions, rework loops, and handoffs belong on the later map. On a permit desk the suppliers may be the applicant, the portal, and the fee system. The outputs may be a held file, a request for missing drawings, or an issuance decision waiting for the permit officer.

### Swimlanes, handoffs, and the line of visibility

A swimlane map assigns each role a lane. A handoff is a crossing from one lane to another. Crossings are where queues form and where a file can sit with no owner.

Shostack's 1984 paper treats process mapping as the first step in designing a service, and draws a line of visibility between work the customer sees and work the customer does not see. Watch both sides of the line. The portal status the applicant sees can say "in review" while the backstage path is a clerk walking a paper file to a duty officer. Receipt of a submission is one fact. A completed review is a later fact.

### BPMN human tasks, at working depth

The Object Management Group's BPMN 2.0 specification distinguishes two human tasks. A **manual task** is unmanaged by a process engine: the engine tracks neither start nor completion. A **user task** is managed by a task manager: a person performs the work with software assistance, and the runtime can record an owner.

If the current path depends on a paper stamp, a corridor conversation, or a personal spreadsheet, those steps are manual in the BPMN sense even when a portal exists. Record unmanaged steps as current practice.

### Documented process versus actual practice

Willem van der Aalst's process-mining writing starts from a recurring organizational fact: prescribed process and observed process often diverge. Handmade models tend to show the normal or desirable path. Event logs, when the client allows you to hold them, show the runs that actually occurred. Conformance checking asks whether a model and a log agree.

An FDE on a first mapping pass may have no process-mining tool. The same questions still apply. Does the circular's sequence appear in the files you watched? Does the log contain steps the circular never named? Does the circular name steps the log never records? A gap is a finding. Some gaps are authorized exceptions. Some gaps are workarounds. Some gaps are drift.

### Exceptions

An exception is a named departure with a trigger. Write four fields: trigger, authority, path, and owner. Authorized exceptions often hide in annexes: a heritage overlay, a site annex, a holiday calendar, a missing-document pause. Unauthorized exceptions often hide in speech: "we always expedite schools," "we skip fire when the inspector is away." Mark the second kind as practice, and ask whether a document in force allows it. Completeness rules belong on the map: which fields are required, who may accept a file as pending, and whether a pending file may still move.

### Workarounds

A workaround is current practice that exists because something else failed.

| Failure absorbed | Typical workaround | Mapping note |
| --- | --- | --- |
| Missing or slow interface | USB copy, paper tray, personal export | Name the store the floor actually reads |
| Missing deputy | Clerk stamps another role's step | Name the skipped owner |
| Untrusted queue | Telephone walk, messaging group | Name the unofficial urgency channel |
| Unclear completeness | Accept pending, chase later | Name who may keep a file moving |
| Clock nobody owns | Shared inbox after close | Name the unowned wait |

Staff invented workarounds to keep a public service moving. They often bypass an owner, a document in force, or a system of record. The map records them. The later design decides, with the client, which to replace, which to formalize, and which to retire.

### Owners of urgency and approval

Urgency changes order. Approval changes the world: a permit exists, a payment leaves, a slot is booked, a referral is accepted. Write each decision as a small record: owner, deputy, evidence, wait state, and the substitute the desk currently uses when the owner is absent.

NIST AI RMF 1.0 GOVERN 3.2 asks for policies that define human-AI oversight roles. MAP 3.5 asks that processes for human oversight be defined, assessed, and documented. A current-path map is an early form of that documentation.

On a health desk the same record stays operational. A clinician assigns urgency. A coordinator may hold accept, return, or redirect when that is the client's rule. Emergency wording is handed to a human. Care protocols, diagnosis, and triage advice stay with clinicians.

A **human in the loop**, in this library, is a write that waits for a person. Mapping finds which writes already wait, which writes currently skip the wait, and which waits live only in someone's memory.

### Waits, clocks, and systems of record

A current path is mostly waits. Name each wait and its owner. A clock on the map needs a start the client can defend. Event time is when the business fact happened. Processing time is when a system recorded it. T14 asks you to name the clock documents. Later topics compute due dates from those documents.

The **system of record** is the system that holds the fact. A personal spreadsheet may be the store the floor currently trusts for urgency. Write that fact, and write the official store the circular names.

### Interviews, watched work, and a known path

T13 already trained the interview. Mapping adds a reconstruction duty. For each important step, try to hold a watched instance, a log row, a held file, or two independent interviews that name the same sequence. Nielsen Norman Group's contextual-inquiry note states why watching matters: people omit habitual steps when they summarize.

Anthropic's December 2024 note *Building effective agents* separates workflows from agents. Workflows orchestrate models and tools through predefined code paths. Agents let a model direct its own process and tool use. If the path cannot yet be written down, the honest next step is more mapping, or a narrower boundary. A first automated slice follows the known current path only where the client's rule allows that path, and stops at the human decision.

A first map may leave neighbouring processes outside the boundary, a second site as an open question, and a said wait figure unmeasured. Human owners, the documented-versus-actual gap, and the workarounds belong on the first map.

## 8. Worked example on a parallel case

This section works an invented municipal permit desk in full. The facts belong to this invented municipality. They are a parallel case for the mapping skill.

### The desk and the sponsor sentence

Qamar Municipality runs a building-permit desk at the Civic Counter and a smaller paper desk at the Harbour Annex. Applicants submit a plot identifier, drawings, and a short works description. Staff call a submitted package an **application**. Staff call a finished authorization a **permit**.

On a Sunday morning the Director of Citizen Services asks for a faster desk. In her words, the desk should "read the application, issue the small permits the same day, and tell every contractor when work can start." That sentence is a claim. Unpack it into jobs: check completeness, review drawings against the schedule in force, decide urgency, authorize issuance, and notify the applicant. "Small permits" is an undefined class until a held document names it. "Same day" is a said wait until a clock is named. Urgency already has an owner on the floor.

The director also says, "We follow Circular 9. The portal made the old workarounds unnecessary." Both sentences are claims.

### Boundary, documented process, and one Tuesday

The first map starts when an application is submitted at the Civic Counter or through the portal. It stops when a permit officer has recorded an issuance decision, or when the desk has returned the application for missing material. Fee collection, later inspection, and complaints sit outside this first boundary. Harbour Annex is in scope as a second site, with its own watch still open.

You hold three documents. **Circular 9**, status in force, site: all permit desks, says: receive the application; check completeness; review drawings against the building schedule in force; obtain fire review for occupancy-related works; the permit officer records issuance or refusal; notify the applicant. Incomplete applications are returned. Urgency is assigned by the duty officer. Issuance waits for the permit officer. **Building Schedule version 4** is in force for this year at both sites. Version 5 exists as a draft. **Heritage Overlay Notice**, in force for Old Harbour plots, requires a conservation officer before issuance. Circular 9's flowchart omits that officer.

Access allows a watch at the Civic Counter. **File P-1842**, a school extension, arrived through the portal on Monday at 16:40 without a site photograph. Intake clerk Samir accepted it as "pending photo." On Tuesday, technical reviewer Noura met two portal timeouts and opened Building Schedule version 3 from a USB stick. Duty officer Yousef then marked `urgent-week.xlsx` after the director's office telephoned. Fire inspector Faisal was on leave, so Samir stamped the traveller "fire seen." Permit officer Karim issued the permit after a status call. The applicant was told by telephone that work could start. The fee row was still unposted.

The watch is observation. The director's sentences remain claims. Circular 9 remains the documented account. The USB schedule, the pending photo, the spreadsheet, the clerk's fire stamp, and the telephone notice are watched actual practice.

### The current path

1. The application arrives by portal or counter. Receipt is a portal row or a counter stamp.
2. The intake clerk checks completeness. Incomplete drawings may still be accepted as pending.
3. The file waits in a shared inbox. After 15:00 the inbox has no named owner until the next morning.
4. The technical reviewer reads the schedule, or a USB copy when the portal is slow.
5. A caller with standing can cause the duty officer to mark the personal spreadsheet. The portal may never show that mark.
6. Fire review is required by Circular 9. When the inspector is absent, a clerk may stamp the traveller.
7. The permit officer records issuance or refusal. A status call can pull a file forward.
8. The applicant may be told by telephone before the fee row is posted.
9. Harbour Annex still receives paper. Its current path stays open until watched.

### Exceptions, workarounds, and owners

**Heritage overlay.** Trigger: Old Harbour plot. Authority: overlay notice in force. Owner: conservation officer. A watched Old Harbour file is still needed.

**Pending drawings.** Circular 9 says return the application. Tuesday accepted a pending photo. Record both accounts.

**After-hours arrival.** Authority unread. Leave due-date arithmetic unwritten until the calendar and counting rule are held.

**Second application for the same plot.** A clerk currently notices by memory. Owner unnamed.

**Harbour Annex.** Circular 9 claims all desks. The annex interface is paper.

| Workaround | Who runs it | Failure it absorbs | Harm if removed with no replacement |
| --- | --- | --- | --- |
| `urgent-week.xlsx` | Duty officer | Portal hides priority | Urgent files become invisible to the issuer |
| USB schedule version 3 | Technical reviewer | Portal timeout | Review stops, or proceeds from memory |
| Clerk stamp "fire seen" | Intake clerk | Inspector on leave, no deputy | Occupancy files wait, or issuance proceeds with a false stamp |
| Telephone walk and status calls | Director's office, clerk, applicant | Queue and portal hide the file | Sponsors lose the progress signal they trust |
| Shared inbox after 15:00 | Nobody named | Counter close with no handover | Overnight files wait with no owner |

**Urgency.** Circular 9 names the duty officer. Tuesday matched that role. The unofficial channel is the director's telephone call. A later portal priority field would still leave Yousef as owner.

**Completeness.** Samir currently decides whether a pending file may move. Circular 9 says return incomplete applications. Settlement belongs to the supervisor.

**Technical review.** Noura reviews drawings and leaves issuance to the permit officer. Tuesday's USB copy was version 3, while version 4 is in force.

**Fire review.** Circular 9 names Faisal. Tuesday's stamp was made by Samir. The missing deputy is an open owner question.

**Heritage review.** The overlay notice names the conservation officer.

**Issuance.** Karim issued P-1842. Issuance is the approval. The first automated slice may prepare the file and hold it.

**Notification.** The telephone notice is a current-path step. Whether it is authorized before the fee posts remains open.

### Documented process versus actual practice

| Step | Document in force | Tuesday actual practice | Grade |
| --- | --- | --- | --- |
| Completeness | Return incomplete applications | Pending photo accepted | Held circular; watched file |
| Schedule | Review against schedule in force | USB version 3 after portal timeout | Held schedule v4; watched USB v3 |
| Urgency | Duty officer assigns | Spreadsheet marked after director's call | Held circular; watched spreadsheet |
| Fire review | Fire inspector reviews | Clerk stamped during leave | Held circular; watched stamp |
| Heritage | Conservation officer reviews Old Harbour | Unobserved on this school plot | Held notice; watch still needed |
| Issuance | Permit officer decides | Issued after a status call | Held circular; watched issuance |
| Applicant notice | Notify the applicant | Telephone notice before fee posted | Watched; fee rule unread |
| Harbour Annex | Circular claims all desks | Paper desk, unwatched | Claim from circular; site watch open |

Gap sentence: Circular 9 describes a complete-file path with named reviewers and a permit-officer issuance, while Tuesday's Civic Counter path accepted a pending file, reviewed against an older USB schedule, stamped fire review during leave, tracked urgency on a personal spreadsheet, and notified the applicant by telephone before the fee posted.

### First slice, healthcare transfer, and refusals

A first slice may receive the application, record receipt as receipt, check required fields, retrieve Building Schedule version 4, look up an open file for the same plot, and hold the file for the permit officer. Urgency stays with the duty officer. Fire review stays with the inspector or a named deputy. Heritage review stays with the conservation officer. Issuance waits. The USB stick, the spreadsheet, and the clerk's fire stamp stay visible until replaced.

The slice leaves the director's same-day issuer unbuilt. Evidence that would reopen same-day issuance: a document in force authorizing a named automatic write, a completeness rule the floor actually runs, a live schedule retrieve, a named fire deputy, and a measured harm review the municipality accepts.

On a clinic desk the same skill applies. Actual practice may include a nurse who flags a letter and a clinician who assigns urgency. The map names the clinician as owner of urgency. Emergency wording is handed to a human. Symptom grading, diagnosis, and care advice stay with clinicians.

The worked example kept Circular 9 as the documented account and Tuesday as the current path, left the spreadsheet in place for the first slice, left issuance with the permit officer, left Harbour Annex uninvented, and left the due date unwritten.

## 9. Judgment under client constraints

**Authority comes first.** A director can ask for same-day issuance. Circular 9 can say that issuance waits for the permit officer. Following the director against the circular is a failed design. On a health desk, a clinician owns urgency.

**The rule in force and the floor both have to be seen.** A map that obeys the circular and ignores Tuesday will automate a path the floor never runs. A map that obeys Tuesday and ignores the circular will encode a clerk's fire stamp as if it were policy.

**Harm comes next.** A skipped fire review is a safety and liability harm. A permit issued from a superseded schedule is a rule harm. An urgent file that lived only on a personal spreadsheet is an operational harm if the owner is away. On a clinic desk, a machine that assigns urgency is a safety harm.

**Evidence, staffing, sites, and copies still apply.** An auditor will ask which document named the owner, which watch showed the workaround, and which site the map covers. A live portal promise is honest only where the live interface exists. Application letters and staff spreadsheets can contain personal data. Mapping notes and coding-assistant prompts are copies. On a health client, patient identifiers stay in the private zone the client allows.

**Honesty about unfinished mapping still applies.** One Tuesday is a thin sample. Say so.

Judgment on this topic is the willingness to leave a smaller, truer picture than the sponsor's slide: the current path, the documented path, the exceptions, the workarounds, the owners, and the open questions, each with a grade.

## 10. Where this appears in an FDE engagement

Workflow mapping appears after interviews and watched work have produced more than a sponsor sentence, and before a thin slice is built.

On arrival, candidate owners are hypotheses and the current path is unmeasured. In discovery, you hold the circulars, watch a desk if access allows, and write the current path with exceptions, workarounds, and owners. Measurement needs a named start, stop, and clock. A person-owned decision stays blocked. The thin slice starts at the real event, follows the allowed current path, and stops at the human decision. Later callers, runbooks, and handover inherit that map, including any workaround that still absorbs a missing deputy.

In this program, Week 1 Day 03 is the morning that typically needs this topic. The lecture and the lab remain the day's procedure. This topic trains the mapping judgment the day assumes. Day questions stay in the day's files.

The course rehearsal client is the fictional Al-Waha Health Cluster. Mapping questions on that client are answered from the cluster's documents and from the day's work. This topic leaves those answers in the rehearsal. Healthcare language on that rehearsal stays operational: a clinician owns urgency.

## 11. Failure modes

Weak mapping work is usually ordinary. It looks tidy. It fails the client's constraints.

**The circular is treated as the current path.** The USB schedule, the pending photo, and the clerk's fire stamp never appear. The first build automates a fiction.

**The sponsor sentence becomes the map.** Same-day issuance is drawn before the current path exists. Urgency and approval disappear into a single machine step.

**Interviews are summarized into a handbook voice.** The pending-photo practice is omitted. T13's quotations are lost.

**Documented process and actual practice are collapsed.** The supervisor never receives a gap sentence to settle.

**Exceptions are drawn as an unowned diamond.** Heritage plots and missing drawings travel through whoever happens to notice.

**Workarounds are omitted, or promoted to policy.** The spreadsheet vanishes, or the clerk's fire stamp becomes a requirement.

**Owners are written as teams.** A later system has no person to wait for.

**Urgency and approval are treated as one decision.** A file that jumped the queue is treated as already authorized. On a health desk, a flagged letter is treated as a booked visit.

**A machine is given the human decision because the file looks complete.** Completeness is a checklist. Issuance is an approval. Urgency is an owner's judgment.

**One site is written as the whole organization.** Civic Counter practice is copied onto Harbour Annex.

**A said wait figure is written as a measured clock.** "Two days" appears with no start event, no calendar, and no log.

**The map has no grades, or private text is pasted into a coding assistant.** A later engineer cannot tell a watched stamp from a circular sentence. Application letters become extra copies.

**Mapping never stops, or stops too early.** Either every neighbouring process is archived, or five happy-path boxes appear after one sponsor meeting.

These failures describe weak mapping work on a permit desk, a claims desk, a clinic desk, or a factory stores desk.

## 12. Field checklist

Use this list before you call a current-path map ready to show.

- The boundary is named: start event, stop, sites, and neighbouring processes left outside.
- The documented process is cited with identifier, status, dates, and site.
- The current path is written from watched work, specific past files, logs, or interviews, and each step carries a grade.
- Documented process and actual practice sit as two accounts, with a gap sentence when they disagree.
- Every exception has a trigger, an authority or an open authority question, a path, and an owner.
- Every workaround names who runs it, which failure it absorbs, and the harm of removing it with no replacement.
- The owner of urgency and the owner of each approval are named, with deputy, evidence, and wait state.
- Irreversible writes are listed. The first automated stop sits before those writes.
- On a health desk, a clinician owns urgency. Emergency wording is handed to a human. Triage, diagnosis, and care advice stay with clinicians.
- Waits, clock documents, and systems of record are named, including unofficial stores the floor currently trusts.
- Each site in scope is either watched or listed as an open site question.
- Numbers are marked said, counted, or measured. Private text stayed inside the client's rules.
- Open questions have owners. A later reader can reconstruct the path, the human stops, and the disagreements.

If any line is unanswered, the map is unfinished.

## 13. Artifact or evidence

The written piece this topic trains is a **current-path map**: a short record of how the work currently moves, written so that a later engineer, a supervisor, and a product owner can act without the author.

The map must contain: the boundary; the documented account with identifier, status, dates, and site; the current path with grades; a gap sentence where the two accounts differ; exceptions with trigger, authority, path, and owner; workarounds with the failure each absorbs; owners of urgency and approval; official and unofficial stores; the first-slice implication, including which writes wait for a person; and non-goals with open questions and their owners.

The map keeps the circular as the documented account and the floor as the current path. A workaround stays marked as practice until the client authorizes it. A team name is too weak for a decision owner. A said figure stays said. A letter stays data. On a health desk, urgency stays with a clinician.

A diagram may accompany the map. Traceability is the test: a newly arrived engineer should be able to walk the current path, name the human stops, and see where the circular and the floor disagree.

Week 1 Day 03 later asks for a workflow note about a thin intake slice. That later note assumes a current path is already known. This topic's artifact is the mapping record that makes such a note honest.

## 14. Course lookup

Open this topic when a morning needs the current path, the human owners, or the gap between a circular and the floor.

| Day | Why this topic is typically needed |
| --- | --- |
| Week 1 Day 03 | The morning asks for a known intake path that stops for a person. Mapping judgment comes first: current path, exceptions, workarounds, owners of urgency or approval, and documented process versus actual practice. The lecture and the lab remain the day's procedure. Day questions stay in the day's files. |

Related mornings that reuse the map: Week 1 Day 01 still treats the current path as unmeasured; Week 1 Day 02 needs a known owner before approach choice; Week 1 Day 04 lets a caller ask for status while writes still wait; Week 2 Day 03 needs the human stop for operator tests; Week 4 Day 05 needs the path the client will actually run. T13 remains the prerequisite for this page.

## 15. Review, transfer, and further reading

### Review questions

1. What is a workflow map, and how does it differ from a workflow as predefined orchestration?
2. How do documented process, actual practice, and current path differ?
3. Why must a map name a start event and a stop before it lists steps?
4. What is an exception, and which four fields does an exception record need?
5. What is a workaround, and why should a first map keep it visible as practice until the client decides its fate?
6. How do the owner of urgency and the owner of approval differ?
7. What should a map say about urgency on a health desk?
8. Why keep documented process and actual practice as two accounts when they disagree?
9. What does watching the work change that interviews alone would have drawn?
10. Why should a first automated slice stop before issuance, payment, booking, or accept when a person still owns that write?
11. What harm follows if a first release deletes the duty officer's spreadsheet with no replacement path?
12. What must a current-path map contain if a later reader is to act without the author?
13. Why is a known path a precondition for choosing a workflow over an agent?
14. Which unofficial store on a desk you know currently holds urgency, and who is authorized to own that decision?

### Transfer prompt

Take an operations desk in your own organization that starts when a request, a notice, or an application arrives. Write one page for a colleague who was absent. Name the boundary. Cite the documented process you can actually hold, or write that you have yet to hold it. Write the current path as you can currently evidence it, and mark each step with a grade. List one exception and one workaround. Name the owner of urgency and the owner of the irreversible approval. Write one gap sentence where the handbook and the floor disagree. Name one write a first automated slice must leave with a person. Name one open question and the person who owns it.

If the desk is clinical, keep the language operational: name the clinician who owns urgency, and leave triage, diagnosis, and care advice with clinicians. Leave wait figures unmeasured until you hold the clock documents and a log or a timed watch.

### Further reading

These sources are summarized in the topic. Prefer the primary pages.

- Nielsen Norman Group, contextual inquiry: https://www.nngroup.com/articles/contextual-inquiry/
- ASQ, SIPOC+CM diagram: https://asq.org/quality-resources/sipoc
- OMG, BPMN 2.0: https://www.omg.org/spec/BPMN/2.0/
- G. Lynn Shostack, "Designing Services That Deliver," *Harvard Business Review*, 1984. Summarized here.
- van der Aalst, process mining overview: https://www.vdaalst.com/publications/p685.pdf
- NIST AI RMF 1.0: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf
- NIST AI RMF Playbook, GOVERN 3.2 and MAP 3.5: https://airc.nist.gov/airmf-resources/playbook/govern/ and https://airc.nist.gov/airmf-resources/playbook/map/
- Anthropic, *Building effective agents*, 19 December 2024: https://www.anthropic.com/engineering/building-effective-agents
- RAND, *The Root Causes of Failure for Artificial Intelligence Projects*, 2024.
- Rob Fitzpatrick, *The Mom Test*.
- This library's [glossary](glossary.md), [sources](sources.md), [T13](T13-discovery-interviews.md), [T18](T18-stakeholder-mapping.md), [T19](T19-systems-of-record.md), [T35](T35-tools-workflows-agents.md), and [T38](T38-human-in-the-loop.md).

## 16. Instructor slide spine

Lean slides. One idea each. The topic stays the after-class reference.

1. **Decision.** Map the current path. Name the human owners. Leave irreversible writes with those owners.
2. **Two accounts.** Documented process is what the circular says. Actual practice is what Tuesday did. Keep both.
3. **Boundary.** Start event, stop, sites. Neighbouring work stays outside the first map.
4. **Seven objects.** Boundary, documented process, current path, exception, workaround, human decision, disagreement.
5. **Watch the work.** Summaries drop habitual steps. Reconstruct specific past files.
6. **Exceptions.** Trigger, authority, path, owner. An unowned diamond is a finding.
7. **Workarounds.** Record who runs them and which failure they absorb. Replace them only with a path and an owner.
8. **Urgency and approval.** Order is one decision. The irreversible write is another. Name both owners and deputies.
9. **Health desk, operational.** A clinician owns urgency. Emergency wording goes to a human. Triage stays with clinicians.
10. **Qamar in one picture.** Circular 9 beside Tuesday: pending photo, USB schedule, spreadsheet, clerk stamp, issuance still human.
11. **First slice.** Prepare, retrieve, hold. Issuance waits. The spreadsheet stays visible until a replacement exists.
12. **Failure.** A clean circular diagram with no floor, no workaround, and no named owner.
13. **Artifact.** Current-path map: grades, gap sentence, owners, first-slice refusal, open questions.
14. **Course lookup.** Week 1 Day 03 needs this judgment. The day's files answer the day's questions.
