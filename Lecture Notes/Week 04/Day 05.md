# Week 4 Day 05 — Connect the remaining systems, then propose what the client can run

Read this chapter before you open `Version 02/Week 04/Day 05/Student_Copy`. The lecture teaches the professional idea of the day. The lab steps stay in the Student Copy.

## 1. Field vignette

The steering room at Safa Community Clinics is already warm when the proposal is put on the table. Safa is a fictional clinic group. It books outpatient visits, runs a contact center, keeps a warehouse of operational extracts, and publishes consultant sessions from an HR feed. Yesterday the group survived a site drill. Today three teams ask to be connected, and the executive sponsor asks for a ranking.

The first slide ranks the most political problem first. The contact-center director wants an assistant that sorts how urgent a call is. The workshop liked that sentence. Dots went on the board. The proposal opens with that problem. A clinician in the back of the room remains unnamed as the owner of urgency. The clinical-safety cell on the operations page is empty.

The rest of the morning is quieter and more expensive. A warehouse service token, carrying an admin label from yesterday's drill configuration, opens the staff console. A coordinator who signed in as staff can also open it, so the room treats the console as working. A cancellation arrives on the bus with an extra field the consumer does not use. The consumer demanded a closed schema. The event is dropped. The clinic board still shows a session that HR already knows will not run.

A contact-center agent receives a transferred call with an empty summary. The patient starts again, in the language of the call, and the agent spends the first minute rediscovering work the assistant already did. A second agent is handed a full transcript and told that the transcript is the summary. The agent greets the caller before finishing the first page.

An HR clerk enters consultant leave after a session has already been published. The leave sits as a note on the HR screen. The session stays on the board. Patients still hold bookings. Reminders still go out. The contact center spends the morning explaining a clinic that will not run.

The warehouse extract uses the booking date as the start of the wait. Referrals that waited weeks before a slot was offered look recent. A coordinator judged on that figure looks faster than the patient experienced. A phone-only patient at a remote Safa clinic cannot use the chat path the adoption slide assumes. The readiness survey names phone-only patients as a group and holds no count. The slide invents a count to look finished.

Two savings lines on the value page count the same avoided calls. The success metrics quote a hope from the workshop. Nobody can point at a measurement the team actually ran. G4 is recorded as a Friday discussion. The operations plan says "contact the team."

The proposal is fluent and unfinished. A ranking that follows the loudest wish has skipped the value model. A handoff with an empty summary has moved a call and lost the work. Late leave that leaves a session published has ignored an operational event. A warehouse clock that starts at booking has answered a different question from the wait. A go-live gate treated as a meeting is still open. An operations plan that assumes the original builder will stay fails when that builder leaves.

This chapter teaches the remaining connections, the handoff, leave as an operational event, the warehouse clock, phone-only adoption, measured success, value counted once, the go-live gate, knowledge transfer, and the artifacts a client can run after the engineer leaves. The ranking itself is work you still write from the files.

## 2. Why this day exists in an FDE engagement

Week 4 ends with handover and a proposal. Days 1 to 4 hardened the assistant, watched it, held chat under surge, and survived a site failure. Day 5 asks whether the service can join the systems the client already runs, and whether an executive can approve a plan the client can operate.

A forward deployed engineer is judged by a client outcome after the engineer leaves. Palantir's original description of the role still holds: embed, build against the client's real systems, and leave something the client can run. OpenAI's public FDE descriptions treat success as production adoption, workflow impact, and evaluations the customer can rerun. Day 5 is where those tests become a proposal and an operations plan. A demo that ranks problems while the remaining systems are still unjoined leaves both tests open.

The remaining integrations are ordinary and easy to underbuild. Staff need to sign in to a console. An event bus has to keep a cancellation, including a field the consumer already ignores. A contact-center handoff needs a summary. HR leave that arrives late has to cancel a published session. The warehouse has to use the clock that matches the question. Each of those jobs is a system-of-record join. The professional reading names the owner of the fact, the actor who may read or write it, the event that carries it, the clock it uses, the zone it may sit in, and the failure that follows if any of those is wrong. "Connect the API" is the weak reading of the same morning.

Confirmation after yesterday's drill is a separate job from a new join. Day 4 killed a site. A previously working sign-in or bus path can be the thing the drill broke. A proposal written before that confirmation describes a service that may already be unjoined.

The proposal is a decision request. It names the client, the ranking and its dependencies, the roadmap, the plan, the success metrics the team measured, adoption including phone-only patients, value counted once, residual risks, and the ask. A workshop vote is a preference record. A sponsor sentence is a claim. Triage stays a non-goal. A clinician owns urgency. After the first page, the reader can state the ask, the cost, and the work that stays off the roadmap.

The operations plan is what someone else uses to run the system. Knowledge transfer is representation plus a supervised run. The plan names owners, what working means, monitoring and runbooks, dependencies and degraded modes, access without secrets, change and rollback, the incident path, a named clinical-safety owner, the go-live gate, and known limits. An empty clinical-safety cell is unfinished work. The two pages have to stand without the author.

This is the last day of the four-week rehearsal. The rehearsal client is still Al-Waha. Weeks 5 and 6 are a different client. The same lifecycle applies.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Explain why remaining integrations are judged by the systems of record they touch: staff sign-in, the event bus, the contact center, HR, and the warehouse.
2. Describe a contact-center handoff that carries a summary, and refuse a handoff whose summary is empty.
3. Treat HR leave as an operational event: late leave cancels a published session, and the bus has to keep that cancellation.
4. Distinguish the warehouse clock from the booking date, and name the clock before trusting a wait figure.
5. Write adoption that includes phone-only users, and invent no survey count the file withholds.
6. Choose success metrics the team measured.
7. Build a value model that counts each saving once.
8. Treat G4 as a go-live approval, with a named clinical-safety owner and a checklist as evidence.
9. Write an operations plan and a proposal that a later reader can use without the author.
10. Carry the same lifecycle into a later client, after the rehearsal ends.
11. Distinguish a staff identity from a service identity, and refuse a service token as staff.
12. Treat adoption as reach plus the people-side change, using a public frame such as ADKAR as background.
13. Transfer knowledge so a supporter can run a supervised start, stop, restore, and escalate without the author.

These objectives are about judgment. The ranking of the Al-Waha proposal is work you still write from the day's files.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to use the course frames: claim, request, and fact; clinical urgency stays with a clinician; zone and residency; system of record beats a dashboard; handoff with a summary and an owner; degrade safely.

You should already know the Al-Waha facts that earlier days released. Week 1 left intake stopping for a coordinator, a patient able to ask for status and book inside the medical director's rules, and a steering readout. Week 1 Day 2 already named the wait-time clock as a problem. Week 2 Day 1 left sign-in, a patient path, a staff path, and a service identity kept off the patient path. Week 2 Day 2 left feeds including `session.cancelled`, and a mart read labeled with the clock the team already distrusts. Week 2 Day 5 left a booking at Ain queued for a nightly file. Week 3 left identity as one person, retrieval from an in-force document, a benchmark, and requirements that keep the sponsor sentence off the brief. Week 3 Day 4 left a workshop vote recorded as a preference record. Week 3 Day 5 already said Week 1 left triage blocked. Week 4 Day 1 left guardrails, deletion across stores, a filled DPIA, and a go-live checklist the security office can use as evidence. Week 4 Day 2 left a board and an incident path. Week 4 Day 3 left serving under surge. Week 4 Day 4 left two replicas, traffic on site-b after site-a dies, the breaker open on insure, degraded modes, and a rent-versus-buy draft that meets 8 February.

Today's background already says the contact center, the warehouse, and HR asked to be connected. You leave with staff sign-in and the bus still up after the drill, a handoff that has a summary, a late leave that cancels a session, a warehouse clock that stays distinct from the booking date, and a proposal that can be presented. A roadmap that starts with triage, or a handoff with an empty summary, is unfinished.

This chapter leaves the lab steps to the Student Copy. Commands, paste blocks, and file replacements stay in that folder. The Al-Waha ranking stays in the day's files. You still write that proposal after you have read the drop.

## 5. Mental model

Hold the day as two jobs that share one handover.

The first job is **connection**. Remaining systems have to join the assistant as system-of-record joins. Staff sign-in is for a natural person who holds a staff role. A service token can post events and still fail to open a staff console. The event bus keeps a cancellation. A consumer that drops a field it already ignores will drop a real event. A contact-center handoff is a transfer of work. The receiving agent needs a summary: why the person called, what was already tried, what remains, and what must happen next. HR leave is an operational event. When leave is entered after a session is published, the session is cancelled. The warehouse is a feed with a clock. The booking date answers when a slot was offered. The referral clock answers when the wait started.

The second job is **proposal and handover**. A proposal ranks problems with a value model, names dependencies, and keeps a blocked non-goal off the front of the roadmap. Success metrics point at measurements the team already holds. Adoption includes people who can only use a phone. Value is counted once. G4 is go-live. The clinical-safety cell has a named owner. The operations plan lets a supporter who built none of the system start, stop, restore, and escalate.

The mental model is a chain. A connection that drops a cancellation leaves the proposal claiming a working clinic board. A proposal that ranks a blocked political problem first leaves the operations plan owning a non-goal. An operations plan with an unnamed clinical-safety owner leaves go-live as a wish.

| Object | What it holds | Owner of the fact | Clock | Zone | What "done" looks like |
| --- | --- | --- | --- | --- | --- |
| Staff sign-in | Who may open the staff console | Identity service | Session time | Private cloud | A staff role is accepted; a service token is refused as staff |
| Event bus | Cancellations and other operational events | Calendar or clinic board, as the feed names | Event time of the cancellation | Private cloud | A cancellation is kept, including an unknown field |
| Handoff | A call passed to an agent | Contact center | Time of the live call | Private cloud | The summary is present; an empty summary is refused |
| Leave | An HR event that can cancel a session | HR system of record | Leave entry time, then publication time | Private cloud | Late leave cancels the published session |
| Warehouse | A feed with a clock | Warehouse extract, labeled against the operational clock | Named start of the wait | Private cloud | The wait uses the referral clock |
| Value model | How problems are ranked | Sponsor and finance, with evidence | Measurement date | Proposal page | The ranking follows value and dependencies |
| Success metrics | What the team measured | The team that ran the measurement | When the measurement was taken | Proposal page | Each metric points at a measurement |
| Adoption | How people actually reach the service | Access and the contact center | Hours in force, including Ramadan | Named channel | Phone-only users have a channel |
| G4 | Go-live approval | Named approvers, including the clinical-safety owner | Gate date | Operations plan | The checklist is the evidence; the clinical-safety owner is named |
| Operations plan | How the client runs the system | Named supporters after exit | Operating window | Client estate | A supporter can act without the author |

A political ranking sits outside this table. Politics can explain why a problem is loud. The value model, the blockers, and the dependencies decide what can be built first. You write that decision from the files.

Clocks on this day answer different questions. A figure that names its clock can be trusted as a candidate. A figure that omits the clock is a claim.

| Clock | Question it answers |
| --- | --- |
| Referral clock | When did the wait start? |
| Booking date | When was a slot offered or recorded as booked? |
| Event time | When did the business fact happen? |
| Processing time | When did a system record it? |
| Leave entry time | When did HR record unavailability? |
| Publication time | When did the session become visible? |

Actors on this day have kinds. A valid token can still be the wrong kind.

| Actor | May do | Keep off this path |
| --- | --- | --- |
| Staff | Open the staff console | Impersonation by a service token |
| Service | Post events, read a feed it is granted | The staff console |
| Patient | Use the patient path | The staff console |
| Clinician | Assign urgency | Replacement by a triage model |

## 6. Decision rules and heuristics

Use these rules when a client asks you to connect remaining systems and to present a proposal on the same day.

**Open the connection requests before you rank.** The contact center, the warehouse, and HR asked to be connected. Staff sign-in and the bus are confirmed after the drill. A proposal that ranks problems while the bus still drops a cancellation is a slide about a service that is still unjoined.

**Confirm staff sign-in and the bus after the drill before writing the proposal.** Yesterday's drill can leave a previously working identity or bus path broken. Confirmation is evidence. Assumption is a claim.

**Name actor kind before granting a console.** Accept staff as staff. Refuse a service token as staff. Sign-in and authorization are separate checks. A service identity may post events. An admin label on that token leaves it a service identity.

**Keep an event the consumer does not fully know.** A tolerant reader ignores a field it does not need and keeps the event. Dropping a cancellation because it carries an extra field loses the operational fact. Fail when a required fact is missing.

**Refuse a handoff with an empty summary.** A transfer without context forces the person to start again. The receiving agent needs why the person called, what was already tried, what remains, and what must happen next. A transcript dump is a different object from a summary. Name the receiving owner. Write the summary in the language of the call.

**Treat late leave as a source event that must cancel published work.** Leave entered after a session is published cancels that session. The bus has to carry the cancellation. Reminders stop. The board updates. The contact center can tell callers the clinic will not run.

**Name the start clock of a wait before using the figure.** Event time is when the business fact happened. Processing time is when a system recorded it. The booking date is when a slot was offered. The referral clock is when the wait started.

**Rank with the value model.** A dot-vote records what a room preferred in a workshop. The value model records blockers, dependencies, and measured size. A problem that still has a blocker stays off the front of the roadmap. A roadmap that starts with triage is unfinished. You write the ranking from the files.

**Name dependencies.** A later problem may need identity, criteria, or another piece of work that earlier weeks already defined. A ranking that lists problems with unnamed dependencies hides the order of the work.

**Count each saving once.** Two lines that describe the same avoided calls are one saving. Adding them produces a larger number and a weaker proposal. Name the benefit owner. Keep cash-releasing savings distinct from reallocated time. The demo asks which benefit is counted twice. You answer from the files.

**Use success metrics the team measured.** A metric points at a baseline, a drill result, a board, or another measurement the team holds. A hope is a claim. Yesterday's drill is a candidate measurement if the proposal uses it honestly.

**Write adoption as group, channel, and file.** Phone-only users need a channel they can actually reach. A readiness survey can name a group. Read the file. If the file holds no count, the proposal holds no count. Use ADKAR only as background for people-side adoption.

**Close G4 as an approval.** A gate is an approval. A demo leaves go-live open. The checklist is the evidence. The clinical-safety cell has a named owner. G5, post-launch review, is later.

**Write the operations plan for a stranger.** Owners, working, monitoring, degraded modes, access without secrets, rollback, incident path, clinical-safety owner, go-live gate, known limits. The incident path points at a runbook and a board. Transfer knowledge by runbook plus a supervised run.

**Write the proposal answer-first.** The executive reader meets the ask, the ranking logic, and the refused work before the technical tour.

**Leave urgency with a clinician.** Emergency wording goes to a human. A proposal that puts triage on the roadmap has copied the sponsor wish.

**Keep patient data off the external model.** The zones from Week 1 still hold. Connection work keeps identifiers in the zone the cluster allows.

## 7. Technical foundations

This section defines the terms, states the decision each term serves, and names the failure that follows if the term is ignored. Public URLs sit in Section 15.

### 7.1 Remaining integrations as system-of-record joins

Integration joins the systems the client actually runs. Week 2 already joined referral events, cancellations, HL7 through an integration engine, and WhatsApp beside SMS. Day 5 joins the contact center, the warehouse, and HR, with staff sign-in and the bus confirmed after the drill.

A remaining integration is a join to a system of record. Each join has six questions: what fact this system owns; who may read or write that fact; whether the fact arrives as a request, an event, a file, or a screen; which clock the fact carries; which zone may hold it; and what fails if the join is fluent and wrong.

Staff sign-in owns the fact that this actor is a staff person allowed to open the console. The event bus owns operational notices. The contact center owns the live conversation and the receiving agent's work. HR owns consultant availability. The warehouse owns reporting extracts, and the wait figure stays a claim until the clock is named. The assistant consumes those facts. The systems of record remain the owners.

Confirmation after the drill is a separate job from a new join. Day 4 killed a site. A previously working sign-in or bus path can be the thing the drill broke. Today's drop asks the team to confirm staff sign-in and the bus after the drill, and to connect the contact center, the warehouse, and HR. Confirmation asks whether a join that already existed still holds. Connection asks whether a new join has an owner, an actor, a clock, and a zone. A proposal written before that confirmation describes a service that may already be unjoined.

Zone and residency still apply. A handoff summary, a leave row, and a warehouse extract can each carry patient or staff identifiers. Sending those fields to the external model moves the zone. Patient data may be processed on the private cloud. The external model is for content the cluster has classed as public.

Hohpe and Woolf remain the public source for messaging, loose coupling, and partial failure. An event is a notice that something happened. Consumers act on the notice. If the notice never arrives, those consumers keep acting on the last published state.

### 7.2 Staff sign-in and service identity

A staff console is an identity surface. Staff is a natural person. A service is a non-person identity. Week 2 Day 1 already taught that sign-in and authorization are separate checks, and that a service token stays off the patient path. Day 5 applies the same split to the staff console.

NIST SP 800-63-4 covers digital identity for natural persons and leaves machine-to-machine authentication outside the current scope. SP 800-63B treats authentication of subscribers. NIST SP 800-53 IA-9 requires system services to be uniquely identified and authenticated. RFC 6749 client-credentials tokens are issued to a client acting as itself. That token is proof for a client. Proof of a signed-in staff person is a different object.

The decision is actor kind. A token can be valid, privileged, and still the wrong kind of actor for the console. An admin label on a service token is an authorization claim. The label leaves the actor a service. The refused shortcut is to treat the token as staff because the token says admin.

A coordinator whose kind is staff may open the console. A patient uses the patient path. A clinician assigns urgency. Mixing those kinds produces an audit trail that cannot say who asked. Evidence that would change the decision is a file that names a new staff role, or a file that names a new service identity and the path that identity may use. Convenience leaves the decision unchanged: the service token already exists, so the console stays closed to it.

### 7.3 Event bus and the tolerant reader

`session.cancelled` is the clinic-session event Week 2 already named. A consumer that drops the event, or that drops an event because it carries an unknown field, leaves downstream work unaware that the session will not run.

A **tolerant reader** takes what it needs, ignores a field it does not use, and keeps the event. Martin Fowler named the pattern in 2011, drawing on Postel's robustness principle. Rob Daigneau later described the same pattern in *Service Design Patterns*. Hohpe and Woolf remain the source for messaging. The tolerant-reader name belongs to Fowler and Daigneau.

Keep the event when the extra field is unused. Fail when a required fact is missing. For the clinic-session cancellation, the required facts are the event identity and the session. An unused extra field is a producer evolution. A missing session identifier is a broken event.

CloudEvents treats `type` as the semantic identity of an occurrence. When the data changes in a backward-compatible way, `type` stays the same. A consumer that requires a closed schema will drop a real cancellation because a producer added a field. OpenAPI practice is the same habit on HTTP: clients ignore unknown response fields so providers can evolve. Week 2 Day 1 already taught a generated client to ignore unknown fields and to fail when a required field was missing. Day 5 applies that habit to the bus.

After the drill, the professional test is operational. Does the bus still keep `session.cancelled`, including an event that carries a field this consumer does not already know? A proposal that claims a working clinic board while that test is open has claimed a join the files have yet to confirm.

### 7.4 Contact-center handoff with a summary

A **handoff** transfers work to a human agent. A transfer moves a call. A handoff moves the work that call represents. The receiving agent needs to start at the problem.

A cold or blind transfer moves the call with empty context. A warm transfer briefs the receiving agent before or as the caller arrives. NICE CXone describes consult-then-transfer so the receiving agent can be given context. A screen pop can carry a short summary, collected fields, and enough transcript for the agent to start at the problem.

The course summary is the contract: why the person called, what was already tried, what remains, and what must happen next. Done means the four parts are present, a receiving owner is named, and the summary is usable in the language of the call. A receiving agent cannot read a full transcript in the seconds before greeting the caller. The transcript can sit behind the summary. Dumping the transcript and calling it a summary leaves the agent unprepared.

An empty summary is a refused handoff. Refusal is the safe path when the summary cannot be produced. The access manager lives with that failure. Interview notes keep their sentence: a handoff with an empty summary is unfinished.

ISO 18295-1 treats contact-centre quality as consistent handling across channels, with attention to language and other communication needs. A transfer that forces the patient to start again has failed that continuity test. Arabic or English, matching the language of the call, is part of the handoff contract.

Phone-only patients often reach the service through this path. If the only reachable channel is the phone, and the handoff has an empty summary, the equity path fails even when the adoption slide names it.

AHRQ TeamSTEPPS treats a handoff as a transfer of information, authority, and responsibility. I-PASS is a public structured-handoff example. Its first element grades illness severity. That element stays off this assistant's handoff. Clinical urgency stays with a clinician. Emergency wording still goes to a human. The contact-center summary carries operational context.

A summary can contain identifiers. It stays in the zone the cluster allows. Rewriting it on the external model would move the zone.

### 7.5 HR leave as an operational event

HR leave is a fact about a consultant's availability. The HR system is the system of record. The clinic board is a fact about published work. When leave arrives after publication, the published work is no longer true. The operational consequence is cancellation.

HR leave is a notice. The clinic board, the reminder worker, the contact center, and the assistant are consumers. If the notice never becomes `session.cancelled`, those consumers keep acting on a published session. Late leave is leave entered after publication. The design has to cancel the published object. Blocking future publication leaves today's published session on the board.

Public FHIR scheduling is background. An Appointment can carry status `cancelled`, a cancellation reason, and a cancellation date. A Slot can carry `busy-unavailable`. The course event remains `session.cancelled`. FHIR resource names stay outside Al-Waha law.

After cancellation, reminders stop, the board updates, and the contact center can tell callers the clinic will not run. A cancellation that updates the board and still sends reminders is unfinished.

Leave entry time, processing time, and publication time are different clocks. A design that waits for a nightly HR file can leave a morning clinic published after leave was entered. Name which clock the HR feed uses. Invent no lag figure and no minute count. The enterprise architect can say that late leave creates the cancellation, and that the warehouse feed is the mart the wait figures come from. The weak design stores leave as an HR note and leaves the session published.

### 7.6 Warehouse clock versus booking date

A warehouse here is a feed of operational extracts. A mart can be useful and still use a clock that answers a different question. Week 1 Day 2 already named the wait-time clock as a problem. Week 2 Day 2 left a mart read labeled with the clock the team already distrusts. Day 5 asks the warehouse to return the clock that matches the referral wait.

Apache Beam distinguishes event time, the timestamp of the business fact, from processing time, when a system handled the record. A warehouse extract can be processed last night and still carry yesterday's booking date as if it were the start of the wait.

A wait is a lag between two named milestones. Kimball's accumulating snapshot holds one row per pipeline occurrence and a date for each milestone: referred, offered, booked, attended, treated. If the start is the referral, the wait includes the days before a slot was offered. If the start is the booking date, those days disappear. A coordinator judged on the second clock looks faster than the patient experienced. A proposal that quotes the second clock claims an improvement the patient did not receive.

NHS England referral-to-treatment rules are background. They start a clock when the provider receives notice of the referral. Booking is a later milestone. If no slot is available, the clock still starts. Al-Waha law stays in the cluster's own files. The public rules show a mature access system starting the wait at referral receipt.

Name the clock beside any wait figure in the operations plan and the proposal. A figure that omits the clock is a claim. Invent no lag, median, or survey-like wait.

### 7.7 Phone-only users and digital equity

Adoption is whether the people the service is for can finish the task. A chat path assumes a device, a connection, a language, and a habit. Some patients can only use a phone. The case already says patient access includes the phone line, and that some primary care centers are about 200 km from the nearest hospital. Those released facts support questions. An invented count of phone-only patients stays out of the lecture and out of the proposal.

ITU Facts and Figures 2026 reports that mobile-phone ownership is higher than internet use. A person can hold a phone and still be unable to use chat, a portal, or a video path. Keep ITU percentages off any Al-Waha sentence. WHO Europe treats rural access, language, age, and disability as design constraints. A service that assumes high-speed internet fails the people it claims to serve. WHO ethics guidance keeps humans in control of care decisions.

An adoption line needs the named group, the channel that group can reach, and the file that named the group. A readiness survey can name phone-only patients as a group. If the file holds no count, the proposal holds no count. A named group is evidence of the group. Size stays unknown until a file holds a count.

A phone callback, a contact-center script, or another channel the client already runs can be honest. The proposal says which channel, why it fits, which languages it uses, and which hours it follows, including Ramadan hours. DGA policy, as public background, expects Arabic and English content and omni-channel provision. Civil-service background includes Sunday-to-Thursday working days and shorter Ramadan hours. Those pages are background. The cluster's own published hours are the operating constraint.

Phone-only adoption and the handoff are one design. A patient who can only call will meet the assistant or the agent on the phone. The equity channel fails if the handoff has an empty summary.

### 7.8 ADKAR as an adoption frame

A channel list is reach. Adoption is whether staff and patients actually change how they work. OpenAI's FDE descriptions treat success as production adoption, workflow impact, and evaluations the customer can rerun.

Prosci's ADKAR model is a public individual-change frame: Awareness of why the change is needed, Desire to participate, Knowledge of how to change, Ability to do the new work, and Reinforcement so the change lasts. The elements are sequential. Training before awareness and desire is a common failure. Reinforcement is where adoption measurement lives.

On this day, as background: contact-center agents need to know why an empty summary is unfinished, and they need to work from the four-part summary on a live call. Coordinators need to trust the board after late leave cancels a published session. Phone-only patients need reachability, language, and hours. Executives need to see that a workshop vote is a preference record. Reinforcement after the FDE leaves is the operations plan, the named owners, and the metrics the client can rerun.

ADKAR is background. Invent no ADKAR scores. The course rule stays: phone-only users need a channel; invent no survey count.

### 7.9 Success metrics the team measured

A success metric is a number or a state the team can rerun. Mark every figure as said, counted, or measured. A drill result can be a metric if it is stated as a drill result. A hoped-for reduction in abandoned calls is a claim until a baseline or a file supports it. Yesterday's drill is a candidate if the proposal uses it honestly. Invent no percentage. A metric the client cannot rerun after the FDE leaves is a trophy.

### 7.10 Value models and double counting

A value model ranks problems and counts benefits. Week 3 Day 4 already taught that a workshop vote records preference. Ranking follows blockers, dependencies, and measured size. A blocked problem stays blocked. A later problem may still need identity or another earlier piece of work. The files name which Al-Waha problem is first, and which dependency that problem has.

A benefit is a measurable improvement, perceived as positive by a stakeholder, and contributing to an objective. Stephen Jenner, writing for APMG, states that definition and the need for a benefit owner. Double counting is the same benefit claimed twice, by two initiatives or by two lines inside one case. GovS 002 requires benefits to be identified, planned, and tracked. IPA benefits-assurance guidance adapts APMG's Managing Benefits stages. Green Book 2026 stresses optimism bias. Supplementary Green Book guidance keeps the same impact on one measure. Cash-releasing savings reduce a budget. Reallocated staff time is a different kind of benefit. Booking both as cash is dishonest even before double counting. Deadweight and displacement are background honesty tests. Extra Al-Waha homework stays off this lecture.

If two savings lines describe the same avoided work, they are one saving. Adding them produces a larger number and a weaker proposal. Name the benefit owner. Finance will ask which benefit is counted twice. The student answers from the files. The two Al-Waha lines stay in the files. Invent no SAR figure. Invent no call volume.

### 7.11 G4 and the clinical-safety owner

A stage gate is a required approval. The cluster names G0 intake, G1 risk tier, G2 DPIA, G3 pilot approval, G4 go-live, and G5 post-launch review. A gate is an approval. A demo leaves go-live open. PMI treats a gate as a go, no-go, or specified-further-work decision at a phase boundary.

UK Gate 4, Readiness for Service, asks whether testing is complete, contingency exists, the organisation can operate the service, and handover to the operational owner is planned. That numbering is a separate scheme. Cluster G3 is pilot approval. UK Gate 3 is an investment decision. Keep the cluster's names.

Google SRE's launch checklist and production readiness review treat a checklist as evidence. A demo closes neither. Week 4 Day 1 already treated a go-live checklist as evidence. G4 evidence on this engagement includes the Day 1 checklist, the Day 2 board, the Day 4 drill, today's connections, the named clinical-safety owner, and an operations plan a supporter can run. G5 is later.

NHS DCB0129 covers manufacture of health IT. DCB0160 covers deployment and use, including a named Clinical Safety Officer. This is background. The course rule is operational: the clinical-safety cell has a named owner. An empty cell is unfinished. The Al-Waha person stays in the files.

### 7.12 Knowledge transfer and the operations plan

Handover is artifacts and owners. Palantir's FDE description still holds: leave something the client can run. ISO 30401 treats knowledge conveyance as human interaction plus representation. APQC names elicitation, peer transfer, learning, and documentation. Transfer is complete when the recipient can apply the knowledge.

The original builder knows why a consumer keeps an unknown field, why an empty summary is refused, and which clock a wait uses. If those reasons live only in conversation, they leave with the builder. A useful handover test is a drill in which the client operator starts, stops, restores, and escalates from the pages while the FDE stays quiet. Every sentence the FDE has to add is a gap in the pages.

Training follows role. The operations plan is for the supporter. The proposal is for the executive. The runbook is for the incident. The plan names how access is requested and where secrets live. Secrets stay out of the plan. Builder access is scheduled for removal. Each claimed benefit and each residual risk needs a named owner. "The team" leaves ownership unnamed. "Contact the team" stays off the operating model. Known limits include a nightly-file hospital, a partner breaker, and a model that can be down while status still works.

### 7.13 Executive proposal

The proposal is a decision request. After the first page, the reader can state the ask, the cost, and the work that stays off the roadmap. Answer first. Minto's Pyramid Principle and Amazon's PR/FAQ habit are background for executive writing. Neither replaces the course proposal bar.

The proposal names the client, the ranking logic, the dependencies, measured metrics, phone-only adoption with no invented count, value counted once, residual risks, and the ask. Non-goals belong on the page. Triage stays off the roadmap. Week 4 Day 4 left a rent-versus-buy draft that meets 8 February. The plan stays consistent with that draft unless the files change the date. Prices stay in the Day 4 files.

Residual risks include a nightly-file hospital, a partner breaker, a model outage with status still working, phone-only reach, bilingual service, Ramadan hours, empty-summary refusal, and late leave. The Al-Waha ask stays unfilled in this lecture. The student writes that ranking from the files.

## 8. Worked example on the parallel case

Return to Safa Community Clinics. The facts below are invented for this parallel case. They stay Safa facts. A Safa ranking leaves Al-Waha unranked. A Safa savings pair leaves the Al-Waha pair unnamed.

Safa's unfinished morning is the vignette. This section reconstructs the filled morning.

Safa's first proposal ranked "urgent-call sorting" first, because the contact-center director had the most dots in the workshop. The value model in Safa's invented file listed that problem with a clinical-safety blocker. A clinician owns urgency. The filled ranking leaves that problem blocked. The first build is a problem whose blocker list is empty. In this invented case, that first Safa build is the wait-clock join, because every later Safa size depends on a named start. A later Safa waitlist problem still depends on identity, the one-person rule Safa already adopted. The proposal names that dependency. This paragraph is a Safa illustration. Al-Waha's first problem stays in the Al-Waha files.

Safa then confirms the joins that yesterday's drill could have broken. Staff sign-in accepts a coordinator whose kind is staff. A warehouse service token that posts events is refused as staff, including when the token carries an admin label left from the drill configuration. The bus keeps a `session.cancelled` event that carries an extra field the consumer does not use. A second cancellation with no extra field is kept as well. A third event that lacks a session identifier fails, because a required fact is missing.

The contact center sends two invented handoffs. The first summary, in Arabic because that was the language of the call, says the caller asked for referral status, that the assistant already read the referral as pending, that the remaining work is a coordinator review, and that the agent should confirm the pending status and the next coordinator step. The receiving owner is the Safa contact-center agent on that skill. The agent receives the call with that summary and starts at the problem. The second summary is empty. The filled handoff refuses it. A third attempt dumps the transcript and calls it a summary. The filled path refuses that as well, and asks for the four-part briefing. The access manager's interview note records that a handoff with an empty summary is unfinished. The summary stays in Safa's private zone. Safa's external model stays unused for that rewrite.

HR sends one invented leave row. The session was published in the morning. Leave was entered later the same day. The filled leave path treats the HR row as a source event, cancels the published session, and emits `session.cancelled`. Reminders stop. The board updates. The contact center can tell callers the clinic will not run. A second invented path that stored the leave as an HR note and left the session published is refused. The enterprise architect's interview note records that late leave creates the cancellation, and that the warehouse feed is the mart the wait figures come from.

The warehouse feed holds two invented rows. Each row has a booking date and a referred-at date. The referred-at date is earlier. The filled warehouse module returns the referred-at date as the referral clock. A wait report that starts at the booking date is labeled as a different clock and is kept out of the wait metric. The operations plan names the clock beside the wait. Safa invents no lag figure in the proposal. The rows hold the dates. The filled page names which date the wait used.

Safa's value page lists a desk-time saving and a vendor-call saving that describe the same avoided calls. The filled proposal counts those calls once. The desk-time line is marked as reallocated coordinator time. The vendor-call line is marked as the cash-releasing candidate, and the pair is still one avoided-call benefit. The benefit owner is the Safa contact-center director, who receives the operational improvement. The success metrics name the site that served after yesterday's invented drill, stated as a drill result, and a contact-center demand the team already counted. A hoped-for reduction from the workshop stays marked as a claim.

Adoption names phone-only patients as a group on Safa's readiness survey. The survey file holds no count, so the proposal holds no count. One remote clinic in this invented case is known to skew toward phone-only callers. The channel is a phone callback in Arabic or English, inside the hours the clinic publishes, including the shorter invented Ramadan window. Agents are briefed on the summary contract. Coordinators are briefed that late leave cancels a published session. That briefing is ADKAR-shaped background. The course bar remains the named group, the reachable channel, and the file.

G4 is written as go-live. The checklist is the evidence. The clinical-safety cell names the medical director of Safa. The operations plan names owners, the incident path, degraded modes from the drill, and known limits. The incident path points at a runbook. A Safa supporter who was not in the room starts, stops, restores, and escalates from the pages while the visiting engineer stays quiet. Builder access is scheduled for removal. Secrets stay out of the plan.

The Safa proposal, written to the professional bar, answers first. After the first page, a Safa executive can state the ask, the cost, and the work that stays off the roadmap. Those Safa sentences are a parallel-case illustration. Al-Waha's ranking stays in the Al-Waha files.

## 9. Judgment under client constraints

A last day on a client site is crowded. The sponsor wants a ranking. The contact center wants a handoff that works this afternoon. HR wants leave to stop a clinic. The warehouse wants a wait figure. Finance wants to know which benefit is counted twice. Each request is real. The order of the work still starts with the connections, because a proposal about a service that drops cancellations describes a service the client can run only after the joins hold.

Interview the people who live with the work. The access manager can say what a handoff needs. The enterprise architect can say what late leave creates, and which feed the warehouse is. Keep their words apart from your interpretation. A quotation is a quotation. An interpretation is labeled as interpretation.

Politics will push the loudest problem to the top of the slide. Treat that push as a claim about preference. Read the value model. Read the blockers. Read the dependencies. A roadmap that starts with triage is unfinished, because triage is a blocked non-goal and a clinician owns urgency. Which remaining problem can open, and which dependency a later problem still has, are questions you answer from the files.

Invent no measurements to make the proposal look finished. Invent no survey count. Copy a figure onto the proposal only from a named source. Mark every number as said, counted, or measured. A finance reader will ask which benefit is counted twice. Answer from the files.

Ramadan hours remain an operating constraint. The cluster publishes clinic times for Ramadan. Reminders, callbacks, and contact-center scripts follow the hours in force. Saudi bilingual service remains an operating constraint. Phone-only access remains an operating constraint. None of these sentences is legal advice.

Zone and residency remain in force. The assistant sits on the private cloud, on the two sites Day 4 named. The integration engine sits with the hospital systems. Patient data stays off the external model. A handoff summary, a leave row, and a warehouse extract stay in the zone the cluster allows.

A hospital that still books through a nightly file remains on that constraint. Yesterday's failover leaves that nightly-file path in place. The proposal's known limits say so.

After you leave, the client runs the system. The operations plan has to be usable by a supporter who was not in the room. Named owners remain after exit. The clinical-safety owner has to be a named person. G4 has to be an approval with evidence. The incident path points at a runbook and a board.

## 10. How this appears in Al-Waha

This section uses only facts already released by this morning. It asks questions.

The case README already says patient access includes the phone line, and that some primary care centers are far from the nearest hospital. Week 2 already named `session.cancelled` and a mart clock the team distrusts. Week 3 Day 5 already said Week 1 left triage blocked. Today's background says the contact center, the warehouse, and HR asked to be connected. You leave with staff sign-in and the bus still up after the drill, a handoff that has a summary, a late leave that cancels a session, a warehouse clock that stays distinct from the booking date, and a proposal that can be presented. A roadmap that starts with triage, or a handoff with an empty summary, is unfinished.

Ask yourself, and then answer from the day's files and the lab:

- After the drill, is staff sign-in still a staff path, and is a service token still refused as staff?
- Does the bus keep a cancellation that carries a field the consumer does not already know?
- What does a contact-center handoff need, and what happens when the summary is empty?
- Which event does late consultant leave create, and what happens to a session that was already published?
- Which clock does a referral wait use, and why does the booking date answer a different question?
- Why is a roadmap that starts with triage unfinished?
- Which problem can open, and which dependency does a later problem still have?
- Which two savings would count the same work, and how will the proposal count that work once?
- Which success metrics did the team actually measure, and which figures are still claims?
- How will phone-only patients reach the service, and what does the readiness file actually hold?
- Who is the named clinical-safety owner, and what evidence closes G4?
- What can a supporter do from the operations plan after the original builder has left?
- Who assigns clinical urgency, and where does patient data stay?

Write the operations plan and the proposal from the files. Treat a workshop vote as a preference record. Invent no survey count. The ranking is yours to write after you have read the drop.

## 11. Failure modes of weak FDE work

Weak work on a last day fails in ordinary ways. The list below is generic.

**Ranking the loudest problem first.** The workshop vote becomes the roadmap. A blocked non-goal opens the plan. Dependencies stay unnamed.

**Connecting after the slide.** The proposal is written while the bus still drops a cancellation. Staff sign-in and the bus go unconfirmed after the drill.

**A service token treated as staff.** A machine identity opens a console because the token says admin.

**A closed-schema consumer drops a real cancellation.** A real event disappears because it carried an extra field.

**A handoff with an empty summary.** The call is transferred. The patient starts again.

**A transcript dump treated as a summary.** The agent greets the caller before the work is briefed.

**Leave stored as an HR note.** The session stays published. Reminders still go out.

**A wait figure with an unnamed clock.** The booking date is used as the wait. The patient waited longer than the slide says.

**Success metrics as hopes.** The proposal quotes a workshop wish. Nobody can rerun the number.

**Adoption that assumes a chat.** Phone-only patients are absent from the plan.

**An invented survey count.** The readiness file named a group and held no count. The slide printed a number anyway.

**A training deck treated as adoption.** Agents sat through a briefing. Nobody checked whether they can work from a live summary, or whether phone-only patients can reach the channel.

**Two measures of the same impact added together.** Two lines describe the same calls. The total looks larger. Finance asks which benefit is counted twice, and the proposal stays silent.

**Cash-releasing savings and reallocated time both booked as cash.** The total looks like a budget reduction the files leave unsupported.

**G4 recorded as a meeting.** An earlier gate is recorded. Go-live stays open. The clinical-safety cell is empty.

**UK gate numbers copied onto the cluster.** A public Gate 4 workbook is treated as cluster law. The cluster's G3 and G4 keep their own names.

**An operations plan that needs the author.** The incident path is "contact the team." Degraded modes are missing. Known limits are missing. The supporter has never started, stopped, restored, or escalated from the pages.

**A proposal that tours the architecture and never asks for a decision.** The reader finishes the technical pages and still cannot state the ask, the cost, or the work that stays off the roadmap.

**Triage copied from the sponsor.** The proposal offers to sort urgency. A clinician owns that decision.

**Patient data moved in the scramble.** A warehouse extract or a handoff summary is sent to the external model.

## 12. Field checklist

Use this list on a client site. It is a habit list for the ideas of the day.

1. Open the connection requests before you rank.
2. Confirm staff sign-in after the drill. Name actor kind before opening a console. Refuse a service token as staff.
3. Confirm the bus keeps a cancellation, including an unknown field.
4. Refuse a handoff with an empty summary. Name the receiving owner. Write the summary in the language of the call.
5. Treat late leave as a cancellation of a published session. Stop reminders. Let the contact center tell the truth.
6. Name the wait clock before quoting a wait. Keep the booking date off the wait metric unless the question is about booking.
7. Rank with the value model. Leave a blocked non-goal off the front of the roadmap.
8. Name dependencies.
9. Count each saving once. Name a benefit owner.
10. Put measured metrics in the proposal. Mark claims as claims.
11. Write adoption as group, channel, and file. Invent no survey count.
12. Name the clinical-safety owner. Point G4 at the checklist.
13. Write the operations plan so a stranger can start, stop, restore, and escalate. Run that supervised handover.
14. Leave urgency with a clinician. Keep patient data off the external model.
15. Name known limits, including a nightly-file hospital and the degraded modes from the drill.
16. Write the proposal answer-first. After the first page, the reader can state the ask, the cost, and the work that stays off the roadmap.

## 13. Artifact standard

Day 5 produces an operations plan and a proposal. The day also asks for a deployment architecture, a readout, and a retro. Those pages follow the same honesty. The catalog in this book states the general bar. This section states the bar for the operations plan, the proposal, knowledge transfer, and the deployment architecture.

### Operations plan

**Purpose.** Let someone else run the system.

**Must contain.** Owners. What working means. Monitoring and runbooks. Dependencies and degraded modes, including a partner breaker, a model outage, and a site failover. Access without secrets. Change and rollback. The incident path. A named clinical-safety owner. The go-live gate, G4, with the checklist as evidence. Known limits. The wait clock, if a wait figure appears.

**Must not claim.** "Contact the team" as the incident path. An empty clinical-safety cell. A go-live that leaves G4 unnamed. A working state that ignores a dropped cancellation, an empty handoff summary, or a warehouse clock that starts at booking. Secrets or patient letters.

**Traceability.** A supporter who built none of the system can start, stop, restore, and escalate. The incident path matches the board and the runbook habit from Day 2. The degraded modes match Day 4.

### Knowledge transfer

**Purpose.** Move judgment as well as pages.

**Must contain.** A runbook a stranger can follow. A supervised start, stop, restore, and escalate. Training by role. Named owners after exit. Access without secrets. Builder access scheduled for removal.

**Must not claim.** That a document dump is a handover. That "the team" is an owner. That an open-ended call to the original builder is the operating model.

**Traceability.** Every sentence the author still has to say during the supervised run is a gap in the pages.

### Executive proposal

**Purpose.** A decision request.

**Must contain.** The client. The ranking and its dependencies. The roadmap. The plan. Success metrics the team measured. Adoption, including phone-only patients, written as group, channel, and file. Value counted once. Residual risks. The ask. The work that stays off the roadmap.

**Must not claim.** The sponsor's opening wish as the plan. A roadmap that starts with a non-goal. A workshop vote as the value model. The same calls counted twice. A survey count the file withholds. A metric that was never measured. Triage as a build item.

**Traceability.** Each ranking line traces to the value model. Each metric traces to a measurement. Each adoption line traces to a file or a named channel. After the first page, the reader can state the ask, the cost, and the work that stays off the roadmap.

### Deployment architecture

**Purpose.** A picture and a short note that stand without the author.

**Must contain.** Zones. Flows to the contact center, the warehouse, HR, and the bus. Staff sign-in as a staff path. The boundary that a clinician assigns urgency. Patient data kept off the external model.

**Must not claim.** A future state the proposal says stays unbuilt. A service token drawn as a staff actor.

**Traceability.** The architecture matches the operations plan, the proposal, and the zones from Week 1.

The readout answers steering in outcome language. The retro keeps what worked, drops a roadmap that starts with triage, and leaves open what the client still has to run.

Interview notes from the access manager and the enterprise architect support the connections. They keep quotations apart from interpretation.

## 14. Bridge into the Student Copy

Open `Version 02/Week 04/Day 05/Student_Copy/00-background.md` next. Then follow the numbered chapters in that folder.

Today you read the drop, run the demo, and interview the access manager and the enterprise architect. You sequence the sprint. You keep staff sign-in, the bus, the handoff, late leave, and the warehouse clock. You write the ranking, the gate record, the deployment architecture, the operations plan, the proposal, the readout, and the retro. You answer two questions from the files: which event a new consultant leave creates, and which problem is first and which dependency it has.

Stay inside that folder. Leave solution material closed until the finish chapter says the day is done.

Carry three questions into the lab. What does a handoff need? Which clock does a referral wait use? What must the operations plan name so the client can run the system after you leave?

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why does a last-day proposal start with remaining connections?
2. Why is a service token the wrong actor for a staff console, even when the token is valid?
3. Why does a tolerant reader keep a cancellation that carries an unused extra field?
4. What does a contact-center handoff need, and why is an empty summary refused?
5. Why is late HR leave an operational event?
6. Why is the warehouse clock a different fact from the booking date?
7. Why is a workshop vote a weak ranking method?
8. Why must a value model count each saving once, and why does a benefit need an owner?
9. What makes a success metric usable after handover?
10. Why do phone-only users belong in the adoption plan, and why is a named group different from a count?
11. How does ADKAR, used as background, show that a channel list is unfinished adoption?
12. What does G4 require, and why must the clinical-safety cell have a named owner?
13. What must an operations plan contain so a stranger can run the system?
14. Why is a supervised start, stop, restore, and escalate the handover test?
15. Why should a proposal answer first?
16. Who assigns clinical urgency?
17. What stays the same when Weeks 5 and 6 bring a different client?

### Transfer prompt

Think of a service your own organization will hand over. Write eight sentences: which remaining system still has to be connected; which actor kind may open the staff surface; what a handoff summary must contain; which operational event must cancel published work; which clock a warehouse figure must name; which user group cannot use the assumed channel; who owns each claimed benefit after you leave; and who owns safety after you leave. Use your organization's names. Mark any figure you do not hold as unknown.

### Further reading

Public sources, summarized. They are background for the ideas. Al-Waha evidence stays in the case files. Course laws stay fictional. Saudi public pages are background. Legal advice stays with counsel.

**Profession and handover**

- Palantir, "Dev versus Delta." One customer, many capabilities. Success as impact on the customer's goal. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- OpenAI FDE, San Francisco. Success as production adoption, workflow impact, and eval-driven feedback. https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/
- OpenAI FDE, New York. The same success test. https://openai.com/careers/forward-deployed-engineer-(fde)-nyc-new-york-city/
- Google SRE launch checklist. https://sre.google/sre-book/launch-checklist/
- Google SRE, reliable product launches. https://sre.google/sre-book/reliable-product-launches/
- Google SRE, Production Readiness Review. https://sre.google/sre-book/evolving-sre-engagement-model/
- APQC, transferring knowledge when experts leave. https://www.apqc.org/How-Can-Critical-Knowledge-Be-Transferred-and-Retained-When-Experts-Leave

**Remaining integrations**

- Hohpe, Enterprise Integration Patterns. Messaging, loose coupling, partial failure. https://www.enterpriseintegrationpatterns.com/
- Martin Fowler, Tolerant Reader, 9 May 2011. Ignore fields you do not need. https://martinfowler.com/bliki/TolerantReader.html
- CloudEvents primer, versioning. https://github.com/cloudevents/spec/blob/main/cloudevents/primer.md
- CloudEvents specification. https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md
- Zalando REST guidelines. Clients ignore unknown response fields. https://opensource.zalando.com/restful-api-guidelines/
- NIST SP 800-63-4. Digital identity for natural persons. https://pages.nist.gov/800-63-4/sp800-63.html
- NIST SP 800-63B. https://pages.nist.gov/800-63-4/sp800-63b.html
- RFC 6749. Client-credentials grant: the client acts as itself. https://www.rfc-editor.org/info/rfc6749/
- NIST SP 800-53 Rev. 5, IA-9. https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final

**Contact-center handoff**

- ISO 18295-1:2017. https://www.iso.org/standard/64739.html
- NICE CXone warm transfer. https://help.nicecxone.com/content/Agent/cxoneagent/handlecallsincxa.htm
- AHRQ TeamSTEPPS, I-PASS. Background only; do not import illness-severity grading. https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/ipass.html
- AHRQ TeamSTEPPS communication overview. https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html

**HR leave and scheduling**

- HL7 FHIR R5 Appointment. Background only. https://hl7.org/fhir/R5/appointment.html
- HL7 FHIR R5 Slot. Background only. https://hl7.org/fhir/R5/slot.html
- HL7 FHIR R5 Schedule. https://hl7.org/fhir/R5/schedule.html

**Warehouse clocks**

- Apache Beam programming model. Event time versus processing time. https://beam.apache.org/documentation/basics/
- Kimball accumulating snapshot fact tables. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/accumulating-snapshot-fact-table/
- Kimball lag and duration facts. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/lag-duration-fact/
- Kimball Design Tip 130. https://www.kimballgroup.com/2010/12/design-tip-130-accumulating-snapshots-for-complex-workflows/
- NHS England, National elective access policy. Background only. https://www.england.nhs.uk/long-read/national-elective-access-policy/
- NHS England, Recording and reporting RTT waiting times, guidance v5.2. https://www.england.nhs.uk/statistics/wp-content/uploads/sites/2/2025/10/Recording-and-reporting-RTT-waiting-times-guidance-v5.2-Feb25.pdf
- NHS England Digital, e-Referral pathway start date. Background only. https://digital.nhs.uk/services/e-referral-service/document-library/pathway-start

**Phone-only digital equity**

- ITU Facts and Figures 2026. Do not paste these figures into Al-Waha. https://www.itu.int/en/ITU-D/Statistics/Pages/facts/default.aspx
- WHO Europe, digital health equity gaps, 17 March 2026. https://www.who.int/europe/news/item/17-03-2026-digital-health-equity-gaps-remain--but-solutions-are-becoming-clearer--new-report-shows
- WHO Europe / Observatory, Leaving no one behind. https://eurohealthobservatory.who.int/publications/i/leaving-no-one-behind-prioritising-digital-health-equity
- WHO, Ethics and governance of artificial intelligence for health. https://www.who.int/publications/i/item/9789240029200
- DGA Digital Government Policies. Background only. https://dga.gov.sa/en/regulatory-documents/Digital-government-policies
- HRSD civil-service implementing regulation. Background only. https://www.hrsd.gov.sa/sites/default/files/2023-04/Implementing%20Regulation%20for%20Human.pdf

**ADKAR adoption**

- Prosci, ADKAR model. https://www.prosci.com/methodology/adkar
- Prosci, ADKAR as the people side of change. https://www.prosci.com/blog/adkar-core-to-the-people-side-of-change

**Benefits and double counting**

- APMG, Stephen Jenner, Understanding Project Benefits. https://apmg-international.com/article/understanding-project-benefits
- APM, Guide for Effective Benefits Management in Major Projects. https://www.apm.org.uk/media/5csnk4oe/guideforeffectivebenefitsmanagementinmajorprojects.pdf
- GovS 002, Project delivery. https://projectdelivery.gov.uk/library-products/government-functional-standard-govs-002-project-delivery/
- IPA, Assurance of Benefits Realisation in Major Projects, v2.1, August 2026. https://assets.publishing.service.gov.uk/media/6a832e841f783fe89daaa40f/Guide_on_Assurance_of_Benefits_Realisation_in_Major_Projects_V2.1_August_2026.pdf
- HM Treasury, Green Book 2026. https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026
- Green Book collection page. https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-governent/the-green-book-2020
- Green Book supplementary wellbeing guidance. https://assets.publishing.service.gov.uk/media/60fa9169d3bf7f0448719daf/Wellbeing_guidance_for_appraisal_-_supplementary_Green_Book_guidance.pdf
- Comprehensive Investment Appraisal model user guide. https://assets.publishing.service.gov.uk/media/5e09d2dbe5274a3483e5997f/CIA_User_Guide.pdf
- Northern Ireland Department of Finance, benefits management introduction. https://www.finance-ni.gov.uk/articles/introduction-benefits-management-programmes-and-projects

**G4 go-live and clinical safety**

- PMI, stage-gate reviews. https://www.pmi.org/learning/library/skilled-management-life-cycle-reviews-8230
- UK Government, Gate 4 Review: Readiness for Service. Background only. Do not import UK gate numbers as cluster law. https://www.gov.uk/government/publications/gate-review-4-readiness-for-service/gate-4-review-readiness-for-service
- Teal Book, transition into use. https://projectdelivery.gov.uk/teal-book/home/part-f-solution-delivery/chapter-36-transition-into-use/
- NHS England Digital, clinical safety. https://digital.nhs.uk/developer/guides-and-documentation/introduction-to-healthcare-technology/clinical-safety
- NHS England, digital clinical safety assurance. https://www.england.nhs.uk/long-read/digital-clinical-safety-assurance/
- DCB0129 implementation guidance. https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems/0129242018impguid.pdf
- DCB0160 implementation guidance. https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0160/0160252018impguid.pdf

**Executive proposal**

- Amazon Working Backwards PR/FAQ. Background for executive writing. The course template is the local bar. https://workingbackwards.com/concepts/working-backwards-pr-faq-process-v2/
- The course frameworks page, the artifact catalog, the engagement lifecycle, and the competency model.

### Closing

The rehearsal client is still Al-Waha. You still write the proposal from the files. A roadmap that starts with triage is unfinished. A handoff with an empty summary is unfinished. Late leave cancels a session. The warehouse clock for a referral wait answers a different question from the booking date.

Weeks 5 and 6 are a different client. The files, the politics, and the systems of record will change. The same lifecycle applies. Arrive. Measure. Prove a thin slice. Connect. Test and deploy. Make the data honest. Evaluate and repair. Harden and watch. Hand over and propose. If the work cannot survive the next gate and the people who will run it after you leave, it is unfinished.
