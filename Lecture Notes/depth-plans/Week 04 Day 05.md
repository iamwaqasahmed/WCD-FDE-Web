# DAY PLAN — Week 4 Day 05

**Chapter:** `Lecture Notes/Week 04/Day 05.md`  
**Task:** Research extreme professional depth. Do not edit files.  
**Spoiler fence:** Do not rank the Al-Waha proposal. Do not say which problem is first. Do not say which two savings double-count. Do not invent survey counts.

This plan is for a later rewrite of the lecture chapter. It is not the lecture, and it is not the lab answer key. The current chapter is student-safe and complete at course-rule level. It is not yet at working professional depth on the topics this last day actually needs.

---

## 1. Score

**Overall: 6.5 / 10** for extreme professional depth.  
**Overall: 8.5 / 10** for student-safe lecture hygiene.

The chapter already does the job the writing standard asks of a pre-lab lecture: it teaches the idea, uses Safa as a parallel case, asks Al-Waha questions, and leaves the ranking for the files. A mixed cohort can read it in the morning and still have to open the drop. That is the right shape.

The gap is depth. The writing standard says a chapter is not done if it is a vocabulary list. It must teach a decision: what to do, what to refuse, what evidence would change the decision, and what a weak engineer does instead. Day 05 currently names the decisions. It rarely teaches the professional machinery behind them. Staff sign-in is “kind is staff.” The bus is “keep an unknown field.” The handoff is four sentences. Leave is “cancel the session.” The warehouse is “not the booking date.” Adoption is “phone-only users have a channel.” Value is “count each saving once.” G4 is “go-live.” Knowledge transfer is “a stranger can start, stop, restore, and escalate.” Those sentences are correct. They are not yet enough for a practitioner who will sit with a contact-center director, an HR clerk, a warehouse owner, a finance reader, and a steering committee on the same morning.

| Dimension | Score | Why |
| --- | --- | --- |
| Spine completeness | 9 / 10 | All 15 required sections are present and in order. |
| Spoiler hygiene | 9 / 10 | The lecture does not rank Al-Waha, does not name the first problem, does not name the two savings, and does not invent a survey count. |
| Parallel case | 8 / 10 | Safa is invented, worked, and labeled as not Al-Waha. The worked example is still a compressed checklist rather than a professional reconstruction. |
| Decision teaching | 7 / 10 | Rules exist. Evidence that would change a decision is thin. |
| Professional depth | 5 / 10 | Requested topics are named. ADKAR, APMG/IPA double counting, knowledge-transfer method, identity kind, event-time clocks, and go-live evidence are not taught. |
| Citation accuracy | 6 / 10 | Further reading is short. Tolerant Reader is attributed to Hohpe and Woolf. Several primary URLs are missing. |
| Requested-topic coverage | 5 / 10 | Remaining integrations, handoff, leave, warehouse clock, phone-only, G4, and proposal are present as course rules. ADKAR and APMG/IPA are absent. Knowledge transfer is a contents list. |
| Artifact bar | 7 / 10 | Operations plan and proposal bars match the catalog. Executive writing craft is thin. |
| Word budget | 6 / 10 | 6,462 words, at the 4,000–6,500 ceiling. Depth cannot be added without cutting repetition. |

**What the current chapter already gets right**

The vignette is operational. Safa ranks a political problem first, transfers a call with no summary, leaves a published session after late leave, starts a wait at booking, assumes a chat path, counts the same calls twice, quotes a hope, and leaves the clinical-safety cell empty. That is the day’s failure picture, and it is not an Al-Waha answer.

The mental-model table is usable. Staff sign-in, the bus, the handoff, leave, the warehouse, the value model, success metrics, adoption, G4, and the operations plan each have a “done” test. A political ranking sits outside the table. That is the right judgment.

The Al-Waha section uses only released facts: patient access includes the phone line; some primary care centers are far from the nearest hospital; Week 2 named `session.cancelled` and a mart clock the team distrusts; Week 3 Day 5 said Week 1 left triage blocked; today’s background says the contact center, the warehouse, and HR asked to be connected. The ranking is left as a question. That is the spoiler rule working.

The chapter also keeps course laws in place. A clinician owns urgency. Patient data stays off the external model. A roadmap that starts with triage is unfinished. A handoff with no summary is unfinished. Late leave cancels a session. The warehouse clock is not the booking date. Those sentences are released by this morning’s student background. They are not the ranking.

**What the score is not saying**

The chapter is not failing as a course lecture. It is failing as an extreme-depth professional chapter for the last day of the rehearsal. Day 04 of the same week already teaches replica, site, partner, breaker, store, and rent-versus-buy at a higher professional grain. Day 05 should do the same for connection, adoption, value, go-live, and handover.

---

## 2. Gaps

Gaps are grouped by the research brief. Each gap names what the chapter currently does, what a practitioner still cannot do after reading it, and what a rewrite should add without spoiling the lab.

### 2.1 Remaining integrations

**Current state.** The chapter says staff sign-in is for staff, a service token may post events and still fail to open a staff console, the bus keeps a cancellation, and a consumer that drops an unknown field will drop a real event. Week 2 is cited. The remaining three requests — contact center, warehouse, HR — are named.

**Gap.** The chapter does not teach integration as a system-of-record join. A remaining integration is not “connect the API.” It is: name the owner of the fact, the actor who may read or write it, the event that carries it, the clock it uses, the zone it may sit in, and the failure that follows if any of those is wrong.

Specific missing pieces:

- **Actor kind.** Staff is a natural person. A service is a non-person identity. NIST SP 800-63-4 covers digital identity for natural persons and leaves machine-to-machine authentication out of scope. NIST SP 800-53 IA-9 requires services to be uniquely identified and authenticated. RFC 6749 client-credentials tokens act as the client, not as a signed-in user. The lecture currently says “kind is staff” without teaching why an admin label on a service token does not make the token staff.
- **Authentication versus authorization.** Week 2 Day 01 already taught that sign-in is not authorization. Day 05 applies the same split to the staff console. The lecture should say that a token can be valid and still be the wrong kind of actor for the console.
- **Tolerant reader, correctly sourced.** The further-reading line attributes Tolerant Reader to Hohpe and Woolf. That is wrong. Hohpe and Woolf’s *Enterprise Integration Patterns* is the messaging book. Martin Fowler’s 2011 bliki and Rob Daigneau’s *Service Design Patterns* are the Tolerant Reader sources. The competency model already says “a consumer ignores a field it does not know.” Day 05 should teach the decision: keep the event when the extra field is unused; fail only when a required fact is missing.
- **Schema evolution.** CloudEvents treats `type` as the semantic identity of an occurrence. A backward-compatible added field should not change the type. A consumer that requires a closed schema will drop a real cancellation because a producer added a field. OpenAPI practice is the same habit on HTTP: clients ignore unknown response fields so providers can evolve.
- **Confirm versus connect.** Today’s drop asks the team to confirm staff sign-in and the bus after the drill, and to connect the contact center, the warehouse, and HR. The lecture says “open the connection requests before you rank.” It does not teach why confirmation after a site drill is a different job from a new join. A drill can leave a previously working identity or bus path broken. A proposal written before that confirmation describes a service that may no longer be joined.
- **Zone and residency on the new joins.** A handoff summary, a leave row, and a warehouse extract can each carry patient or staff identifiers. Connection work that sends those fields to the external model has moved the zone. The lecture mentions the rule. It does not walk the three new joins against the three zones.

**Rewrite target.** Teach remaining integrations as five joins with owners: staff identity, the bus, the contact center, HR, and the warehouse. For each join, name the fact, the actor, the clock, the zone, and the refused shortcut.

### 2.2 Contact-center handoff summary

**Current state.** A handoff is a call passed to a human agent. The summary is why the person called, what was already tried, what remains, and what must happen next. An empty summary is refused. The access manager’s sentence is kept. Bilingual service is mentioned.

**Gap.** The chapter does not teach handoff as a transfer of work, not a transfer of a phone leg. Contact-center practice distinguishes a cold or blind transfer, which moves the call with no context, from a warm transfer, which briefs the receiving agent before or as the caller arrives. Industry desktops use a screen pop: a short summary, collected fields, and enough transcript for the agent to start at the problem rather than at discovery. ISO 18295-1 requires contact centres to handle interactions consistently across channels and to take language, literacy, and impairment into account. A transfer that forces the patient to start again has failed that continuity test.

Missing professional points:

- **Warm versus cold.** A cold transfer is a moved wait. A warm transfer carries context. The course rule is stronger than “prefer warm”: an empty summary is a refused handoff. The lecture should teach why refusal is the safe path when the summary cannot be produced.
- **Summary versus transcript dump.** A receiving agent cannot read a full transcript in the seconds before greeting the caller. The summary is a short briefing. The transcript can sit behind it. Dumping the transcript and calling it a summary leaves the agent unprepared.
- **Owner of the next step.** The frameworks page already says a handoff needs a summary and an owner. The lecture lists four summary parts and does not name the receiving owner as part of “done.”
- **Language of the call.** A summary usable only in English fails a bilingual contact center. The lecture mentions Arabic or English. It does not treat language as part of the handoff contract.
- **Phone-only path.** Many phone-only patients reach the service through the contact center. A chat-first adoption slide that ignores this path has missed the channel those patients actually use.
- **Do not import clinical triage into the summary.** AHRQ I-PASS is a public structured-handoff example. Its first element is illness severity. That element must not be copied into this assistant’s handoff. Clinical urgency stays with a clinician. The contact-center summary carries operational context, not a graded urgency.
- **Residency.** A handoff summary can contain identifiers. It stays in the zone the cluster allows. It does not go to the external model to be “made nicer.”

**Rewrite target.** Teach the handoff as a work transfer with a required summary, a named receiving owner, the language of the call, a refusal when the summary is empty, and a residency boundary. Keep I-PASS as background for structured handoff, and keep illness-severity grading out of the assistant.

### 2.3 HR leave as an operational event

**Current state.** Leave is a fact about a consultant’s availability. Late leave is leave entered after publication. The operational consequence is a cancelled session. The bus has to carry `session.cancelled`. Reminders that still go out are a failure. The enterprise architect can say that late leave creates the cancellation.

**Gap.** The chapter treats leave as a sentence. It does not teach leave as an event with a source, a time, a published object, and downstream consumers.

Missing professional points:

- **Event, not note.** An event is a notice that something happened. Glossary language already says an event is not a command and not the current state of the world. HR leave is a notice from the HR system of record. The clinic board, the reminder worker, the contact center, and the assistant are consumers. If the notice never becomes `session.cancelled`, those consumers keep acting on a published session.
- **Late-arriving fact.** Leave entered after publication is a late-arriving operational fact. The published session is already visible to patients. The design has to cancel the published object, not only block future publication.
- **Scheduling background.** Public FHIR scheduling treats a practitioner absence as a reason to mark slots unavailable and to cancel existing appointments, with a cancellation reason and date. That is background. The course event remains `session.cancelled`. The lecture should not import FHIR resource names as Al-Waha law.
- **Compensation of downstream work.** Week 2 already taught compensation when a text fails. Day 05 needs the same habit: after cancellation, reminders stop, the board updates, and the contact center can tell callers the clinic will not run. A cancellation that updates the board and still sends reminders is unfinished.
- **Two clocks on leave.** Event time is when leave was entered, or when the consultant became unavailable, depending on the HR rule in force. Processing time is when the assistant or the board recorded it. A design that waits for a nightly HR file can leave a morning clinic published after leave was entered. The lecture should teach the student to name which clock the HR feed uses, without inventing a lag figure.
- **Do not write a minute count.** The student words page already says not to write a minute count from the leave file. The lecture must not invent one either.

**Rewrite target.** Teach late leave as a source event that must create `session.cancelled`, cancel the published session, stop reminders, and reach the contact center. Name the HR system as the system of record for availability. Keep FHIR and nightly-file hospitals as background constraints, not as Al-Waha answers.

### 2.4 Warehouse clock versus booking date

**Current state.** The warehouse is a feed of operational extracts. The booking date is when a slot was offered. The referral clock is when the wait started. A wait that starts at booking hides the days between referral and booking. Name the clock. A figure with no clock is a claim. Week 1 Day 2 and Week 2 Day 2 already distrusted a mart clock.

**Gap.** The chapter names the two dates. It does not teach why warehouses get this wrong, or how a practitioner names a clock before trusting a wait.

Missing professional points:

- **Event time versus processing time.** Apache Beam’s public model is the clean definition: event time is the timestamp of the business fact; processing time is when a system handled the record. A warehouse extract can be processed last night and still carry yesterday’s booking date as if it were the start of the wait.
- **Milestone dates.** Kimball’s accumulating snapshot holds one row per pipeline occurrence and a date for each milestone: referred, offered, booked, attended, treated. Lag is the difference between two named milestones. A wait is not a single date column. It is a lag between a named start and a named end. If the start is the booking date, the lag answers “how long after booking,” which is a different question from “how long after referral.”
- **Public waiting-time background.** NHS England’s referral-to-treatment rules start a clock when the provider receives notice of the referral, not when a later appointment is booked. If no slot is available, the clock still starts. This is background. It is not Al-Waha law. It is useful because it shows a mature access system refusing to start the wait at booking.
- **Mart versus system of record.** Week 2 Day 2 already taught that a mart can be useful and still be the wrong clock. Day 05 asks the warehouse to return the clock that matches the referral wait. The lecture should require the operations plan and the proposal to name the clock beside any wait figure.
- **Coordinator incentive.** A coordinator judged on a booking-date wait looks faster than the patient experienced. The lecture mentions this. It should also say that a proposal using that figure claims an improvement the patient did not receive.
- **Do not invent a wait number.** The lecture must not print a lag, a median, or a survey-like wait. The files hold the clocks. The student names them.

**Rewrite target.** Teach the warehouse as a feed with milestone dates. Require the student to name the start clock of a wait before using the figure. Keep NHS RTT, Beam, and Kimball as background. Do not print Al-Waha wait figures.

### 2.5 Phone-only digital equity

**Current state.** Adoption is whether people can actually use the service. Some patients can only use a phone. A readiness survey can name phone-only patients as a group. The file may hold no count. Invent no count. A phone callback or contact-center script can be honest. Ramadan hours and bilingual service are constraints.

**Gap.** The chapter treats phone-only as a channel exception. It does not teach digital equity as an adoption constraint with evidence rules.

Missing professional points:

- **Access is not the same as a smartphone path.** ITU Facts and Figures 2026 reports that mobile-phone ownership is higher than internet use, and that rural internet use lags urban use. A person can hold a phone and still be unable to use chat, a portal, or a video path. The lecture should not paste ITU percentages into an Al-Waha sentence. It can use the distinction: phone ownership is not chat readiness.
- **WHO digital equity.** WHO Europe’s digital-health equity work treats rural access, language, age, and disability as design constraints. A service that assumes high-speed internet fails the people it claims to serve. WHO telehealth toolkits treat telephone access as a required path for people who cannot use a digital platform.
- **Rural distance.** The case already says some primary care centers are about 200 km from the nearest hospital, and that patient access includes the phone line. Those are released facts. The lecture may use them as questions. It must not invent how many patients are phone-only.
- **Channel, group, evidence.** An adoption line needs three things: the named group, the channel that group can reach, and the file that named the group. If the file holds no count, the proposal holds no count. A readiness survey that names a group is evidence of the group, not evidence of its size.
- **Hours and language.** A callback window that ignores Ramadan hours, or a script that exists only in one language, is not a phone-only channel. DGA digital-government policy, as public background, expects Arabic and English content and omni-channel provision. That is background, not legal advice.
- **Contact center as the equity path.** Phone-only adoption and the handoff are one design. A patient who can only call will meet the assistant or the agent on the phone. If the handoff has no summary, the equity channel fails even if the adoption slide names it.

**Rewrite target.** Teach phone-only adoption as a named group, a reachable channel, and a file. Forbid invented counts. Tie the phone path to the contact-center handoff, Ramadan hours, and bilingual service. Keep ITU and WHO as background.

### 2.6 ADKAR adoption

**Current state.** Absent. The chapter never uses ADKAR, Awareness, Desire, Knowledge, Ability, or Reinforcement. Adoption is treated as channel reach plus a survey file.

**Gap.** This is the largest missing professional frame on the adoption half of the day. OpenAI’s public FDE descriptions treat success as production adoption, workflow impact, and evaluations the customer can rerun. A proposal that names a phone channel and stops has described reach. It has not described whether staff and patients will actually change how they work.

Prosci’s ADKAR model is a public individual-change frame:

- **Awareness** of why the change is needed.
- **Desire** to participate.
- **Knowledge** of how to change.
- **Ability** to do the new work.
- **Reinforcement** so the change lasts.

The elements are sequential. Training before awareness and desire is a common failure. Reinforcement is where adoption measurement lives.

How ADKAR maps onto this day, without becoming a second vocabulary for course words:

- Contact-center agents need awareness that a handoff without a summary is unfinished, desire to use the summary, knowledge of the four summary parts, ability to work from the summary on a live call, and reinforcement through quality review.
- Coordinators and clinic staff need awareness that late leave cancels a published session, and ability to trust the board after the cancellation.
- Phone-only patients need a channel they can use. Ability, for them, is reachability, language, and hours, not a training deck.
- Executives need awareness that a workshop vote is not a value model. Desire to approve a ranking that leaves a blocked non-goal off the front of the roadmap is a sponsor problem, not a slide problem.
- Reinforcement after the FDE leaves is the operations plan, the named owners, and the metrics the client can rerun.

**What not to do.** Do not turn the lecture into a Prosci certification note. Do not invent ADKAR scores. Do not replace the course adoption bar. Use ADKAR as background for why a channel list is not an adoption plan.

**Rewrite target.** Add a short professional subsection: adoption is reach plus the people-side change. Name ADKAR as a public frame. Keep the course rule: phone-only users need a channel; invent no survey count.

### 2.7 Benefits double counting, APMG / IPA

**Current state.** If two lines describe the same calls, they are one saving. Adding them double-counts. The demo asks which benefit is counted twice. The student answers from the files. The lecture does not name the two lines. That spoiler fence is correct.

**Gap.** The chapter teaches the arithmetic and not the benefits-management profession. A finance reader on steering will ask more than “did you add twice?”

Public frames to teach as background:

- **APMG Managing Benefits**, as summarized by Stephen Jenner on the APMG site: a benefit is a measurable improvement perceived as positive by a stakeholder and contributing to an objective. Double counting is the same benefit claimed by more than one initiative, or counted twice inside one case. Portfolio eligibility rules and mutually exclusive categories exist to deter and detect that error. Each benefit needs an owner.
- **IPA / GovS 002.** The UK Government Functional Standard for project delivery requires benefits to be identified, planned, and tracked. Each discrete benefit should have an owner. Two-way traceability runs from objective to benefit. The IPA benefits-assurance guidance adapts APMG’s Managing Benefits stages. Gate reviews ask whether benefits are still likely to be realised.
- **HM Treasury Green Book family.** Green Book 2026 stresses optimism bias: benefits are often overstated. Supplementary Green Book wellbeing guidance and the Comprehensive Investment Appraisal model state the double-counting rule directly: the same impact must not be counted twice under two measures, and a cost differential must not also be booked as a cash-releasing benefit.
- **Cash-releasing versus non-cash.** A saving that reduces a budget is different from staff time that is reallocated. Counting both as cash is a form of double counting or misclassification. The lecture can teach the distinction without naming Al-Waha lines.
- **Deadweight and displacement.** Five Case practice also tests benefits that would have happened anyway, and benefits merely moved from somewhere else. Those are adjacent honesty tests. They are not the day’s demo question. Mention them only as background, and do not turn them into extra Al-Waha homework.

**What the lecture may say.** Two lines that describe the same avoided work are one saving. Name the benefit owner. Mark each figure as said, counted, or measured. The demo asks which benefit is counted twice. Answer from the files.

**What the lecture must not say.** Which two Al-Waha savings lines are the pair. Any SAR figure. Any invented call volume.

**Rewrite target.** Teach double counting as a benefits-management failure, with APMG, IPA/GovS 002, and Green Book family as background. Keep the Al-Waha pair unnamed.

### 2.8 G4 go-live

**Current state.** A stage gate is a required approval. The cluster names G0 through G5. G4 is go-live. A demo leaves go-live open. The checklist is the evidence. The clinical-safety cell has a named owner. NHS DCB0129 and DCB0160 are cited as background for named clinical ownership. Week 4 Day 1 already treated a go-live checklist as evidence the security office uses.

**Gap.** The chapter names G4. It does not teach go-live as a readiness decision with evidence, owners, and residual risk.

Missing professional points:

- **Gate versus meeting.** PMI stage-gate language: a gate is a go, no-go, or conditional decision at a phase boundary. ISO 21502 treats each stage as preceded by a decision point. A Friday discussion is not that decision.
- **UK Gate 4 as background, not as Al-Waha law.** UK government Gate 4 is “Readiness for Service.” It asks whether testing is complete, contingency exists, the organisation can operate the service, and handover from the senior responsible owner to the operational owner is planned. The numbering looks similar to the cluster’s G4 and is not the same scheme. UK Gate 3 is an investment decision. Cluster G3 is pilot approval. The lecture must keep the cluster’s names: G0 intake, G1 risk tier, G2 DPIA, G3 pilot approval, G4 go-live, G5 post-launch review.
- **Google launch checklist and production readiness.** Google SRE’s launch checklist covers architecture, failover, monitoring, security, rollout, and external dependencies. A production readiness review is a later or adjacent gate for operational takeover. Both treat a checklist as evidence. Neither is closed by a demo.
- **Clinical-safety owner.** DCB0160 requires a care organisation deploying health IT to nominate a Clinical Safety Officer, a suitably qualified and experienced clinician with current professional registration, who recommends whether the system is safe to deploy. Top management authorises deployment and accepts residual clinical risk. This is background. The course rule is operational: the clinical-safety cell has a named owner. An empty cell is unfinished. The lecture currently says “named owner” and does not name the Al-Waha person. That is correct for a pre-lab chapter. The rewrite should keep it that way.
- **What G4 evidence is.** Week 4 Day 1’s checklist, Day 2’s board, Day 4’s drill, today’s connections, the named clinical-safety owner, and the operations plan. Recording G0 and leaving G4 unnamed leaves the service unapproved.
- **G5 is later.** Post-launch review is not today’s gate. A proposal that speaks as if G5 were already closed has skipped the operating period.

**Rewrite target.** Teach G4 as an approval with a checklist, a named clinical-safety owner, residual risks, and an operations plan a supporter can run. Use PMI, UK Gate 4, Google SRE, and DCB0160 as background. Do not name the Al-Waha clinical-safety owner in the lecture.

### 2.9 Knowledge transfer

**Current state.** Handover is artifacts and owners. The operations plan lets a supporter start, stop, restore, and escalate. “Contact the team” is not an incident path. Known limits include a nightly-file hospital, a partner breaker, and a model that can be down while status still works.

**Gap.** The chapter lists the operations-plan contents. It does not teach knowledge transfer as a method. ISO 30401 treats knowledge conveyance as human interaction plus representation: shadowing and handover conversations, and documented decision rules. APQC’s transfer methods include elicitation, peer transfer, learning, and documentation. Documentation alone does not transfer judgment. Palantir’s FDE description still holds: leave something the client can run. OpenAI’s FDE description adds adoption and evaluations the customer can rerun.

Missing professional points:

- **Tacit versus explicit.** The original builder knows why a consumer keeps an unknown field, why an empty summary is refused, and which clock a wait uses. If those reasons live only in conversation, they leave with the builder.
- **Supervised run.** A receiving team that has never started, stopped, restored, or escalated from the runbook has not received the system. A useful handover test is a drill in which the client operator acts and the FDE stays quiet. Every sentence the FDE has to say is a gap in the runbook.
- **Training by role.** Operators, engineers, clinical-safety owners, and executives need different pages. The operations plan is for the supporter. The proposal is for the executive. The runbook is for the incident. One dump of architecture does not train all three.
- **Access without secrets.** The operations plan names how access is requested and where secrets live. It does not paste secrets. At handover, builder access is scheduled for removal.
- **Named owners after exit.** Each claimed benefit needs an owner. Each residual risk needs an owner. The clinical-safety cell needs a person. “The team” is not an owner.
- **Support window.** An open-ended “call us” is an unpriced services contract. If a support window exists, it has an end date, a channel, and a scope. The lecture need not invent a window. It should refuse “contact the team” as the operating model.

**Rewrite target.** Teach knowledge transfer as representation plus a supervised run, by role, with named owners, no secrets, and an incident path that points at a runbook and a board.

### 2.10 Executive proposal

**Current state.** The proposal is a decision request. It names the client, the ranking and dependencies, the roadmap, the plan, measured success metrics, phone-only adoption, value counted once, residual risks, and the ask. After the first page, the reader can state the ask, the cost, and what will not be done. A workshop vote is a preference record. Triage stays a non-goal.

**Gap.** The chapter lists the headings. It does not teach executive writing.

Missing professional points:

- **Answer first.** Barbara Minto’s Pyramid Principle: the executive reader should meet the ask, the ranking logic, and the refused work before the technical tour.
- **Decision, not tour.** Amazon’s Working Backwards PR/FAQ habit is useful as background: write the decision the reader must make, then answer the hard questions finance, operations, security, and clinical safety will ask. The course proposal is not a press release. The transferable habit is truth-seeking before selling.
- **Non-goals on the page.** A proposal that never says what will not be done invites the sponsor sentence back in. Triage stays off the roadmap. The sponsor’s opening wish is a claim.
- **Dependencies named.** A later problem may still need identity or another earlier piece of work. The lecture may say that a dependency must be named. It must not say which Al-Waha problem is first, or which dependency that problem has.
- **Metrics the team measured.** A drill result can be a metric if it is stated as a drill result. A hoped-for reduction is a claim. Yesterday’s drill is a candidate if used honestly. Do not invent a percentage.
- **Cost and route.** Week 4 Day 4 left a rent-versus-buy draft. The proposal’s plan stays consistent with that draft unless the files change the date. The lecture should not reprint prices.
- **Residual risks.** Nightly-file hospital, partner breaker, model outage with status still working, phone-only reach, bilingual service, Ramadan hours, empty-summary refusal, late leave. Residual risk is named, owned, and not wished away.
- **The ask.** What the executive is asked to approve: the ranking logic, the first build the files support, the adoption channel, the go-live evidence still required, and the operating owners. The lecture must not write the Al-Waha ask as a filled ranking.

**Rewrite target.** Teach the proposal as a one-sitting decision request: ask, ranking logic, dependencies, measured metrics, adoption with no invented count, value counted once, residual risks, and what will not be done. Leave the Al-Waha ranking to the files.

### 2.11 Cross-cutting gaps

- **Repetition.** The same rules appear in the vignette, the why, the objectives, the mental model, the decision rules, the foundations, the worked example, the judgment section, the Al-Waha questions, the failure modes, the checklist, and the artifact bar. That repetition is why the chapter sits at 6,462 words and still lacks professional depth. A rewrite should cut restatement and spend the recovered words on the missing machinery.
- **Glossary.** The glossary defines handoff and stage gate. It does not define value model, double counting, event time, processing time, tolerant reader, ADKAR, knowledge transfer, warm transfer, or G4. Day 05 introduces those ideas. The glossary should catch up in a later pass. This research task does not edit files.
- **Sources page.** `Lecture Notes/sources.md` already lists Palantir, OpenAI, Hohpe and Woolf, Google SRE, PMI, NHS DCB0129/0160, WHO, DGA bilingual policy, and Ramadan hours. It does not list Fowler’s Tolerant Reader, NIST 800-63-4, RFC 6749, CloudEvents, Kimball accumulating snapshots, Beam event time, NHS RTT, Prosci ADKAR, APMG Managing Benefits, GovS 002, Green Book double counting, ISO 18295, ISO 30401, ITU Facts and Figures, or UK Gate 4. A later sources update should add them as summaries.
- **Citation error.** Further reading currently says: “Hohpe and Woolf, *Enterprise Integration Patterns*. A tolerant reader ignores a field it does not know.” Correct attribution: Fowler, Tolerant Reader, 2011; Daigneau, *Service Design Patterns*. Keep Hohpe and Woolf for messaging, dead letter, and the bus.
- **Word-budget tension.** The writing standard targets 4,000 to 6,500 words. Extreme depth on ten topics will not fit if the current repetition stays. Recommended rewrite budget: 6,200 to 6,500 words, with repetition cut and professional subsections added. If the book later allows a longer last-day chapter, 7,000 to 7,500 words would hold the missing machinery without becoming a second lab.

---

## 3. Sections

Keep the 15-part spine. Deepen inside it. Do not add a sixteenth top-level part that breaks the book’s anatomy. The expansions below are the rewrite map.

### Section 1. Field vignette

Keep Safa. Keep the warm steering room. Deepen the morning so each professional failure is visible as work, not as a slogan.

Show, in invented Safa facts only:

- A staff coordinator can open the console. A warehouse service token cannot.
- A cancellation with an extra unused field is kept. A consumer that demanded a closed schema dropped it.
- A warm handoff carries a four-part summary in the language of the call. An empty summary is refused. The patient does not start again.
- Late leave cancels a published session. Reminders stop. The contact center can tell callers the clinic will not run.
- The warehouse returns the referral clock. A booking-date wait is labeled as a different clock.
- A phone-only patient at a remote Safa clinic reaches the service by callback. The Safa survey names the group and holds no count.
- Two Safa savings lines describe the same avoided calls. The filled proposal counts them once. Do not reuse Al-Waha line names.
- G4 is written as go-live. The Safa clinical-safety cell names a Safa person. The operations plan can be used by a Safa supporter who was not in the room.

The vignette may show the unfinished morning. The later worked example shows the filled morning. Neither ranks Al-Waha.

### Section 2. Why this day exists

Keep the FDE test: adoption, workflow impact, evaluations the customer can rerun, and a system the client can operate after the engineer leaves. Add one paragraph on remaining integrations as system-of-record joins, and one paragraph on the proposal as a decision request rather than a technical tour. Name Week 5 and 6 as a different client. The lifecycle does not change.

### Section 3. Learning objectives

Keep the ten current objectives. Add three without spoiling:

11. Distinguish a staff identity from a service identity, and refuse a service token as staff.  
12. Treat adoption as reach plus the people-side change, using a public frame such as ADKAR as background.  
13. Transfer knowledge so a supporter can run a supervised start, stop, restore, and escalate without the author.

Do not add an objective that asks the student to name the first Al-Waha problem.

### Section 4. Prerequisites

Keep the current prerequisites. Add: Week 2 Day 01 sign-in versus authorization; Week 2 Day 02 event time versus processing time and the distrusted mart clock; Week 3 Day 04 vote versus value model; Week 4 Day 01 go-live checklist; Week 4 Day 04 degraded modes and the rent-versus-buy draft. State again that the chapter does not rank the proposal.

### Section 5. Mental model

Keep the two jobs: connection, and proposal plus handover. Expand the table with columns for owner, clock, and zone.

Add a second small table for clocks:

| Clock | Question it answers |
| --- | --- |
| Referral clock | When did the wait start? |
| Booking date | When was a slot offered or recorded as booked? |
| Event time | When did the business fact happen? |
| Processing time | When did a system record it? |
| Leave entry time | When did HR record unavailability? |
| Publication time | When did the session become visible? |

Add a third small table for actors:

| Actor | May do | Must not do |
| --- | --- | --- |
| Staff | Open the staff console | Be impersonated by a service token |
| Service | Post events, read a feed it is granted | Open the staff console |
| Patient | Use the patient path | Open the staff console |
| Clinician | Assign urgency | Be replaced by a triage model |

### Section 6. Decision rules

Keep the current rules. Add:

- Confirm staff sign-in and the bus after the drill before writing the proposal.  
- Name actor kind before granting a console.  
- Keep a cancellation that carries an unused extra field.  
- Refuse a handoff with no summary; do not dump a transcript and call it a summary.  
- Treat late leave as a source event that must cancel published work.  
- Name the start clock of a wait before using the figure.  
- Write adoption as group, channel, and file. Invent no count.  
- Use ADKAR only as background for people-side adoption.  
- Count a benefit once, name its owner, and keep cash-releasing savings distinct from reallocated time.  
- Close G4 only with checklist evidence and a named clinical-safety owner.  
- Transfer knowledge by runbook plus supervised run.  
- Write the proposal answer-first.

### Section 7. Technical foundations

This is the section that must grow. Replace the current short subsections with working-depth subsections. Recommended internal headings:

**7.1 Remaining integrations as system-of-record joins**  
Owner, actor, event, clock, zone, refused shortcut. Confirm versus connect. Staff versus service. Tolerant reader. Schema evolution.

**7.2 Staff sign-in and service identity**  
Natural person versus non-person identity. Authentication versus authorization. Admin label does not change actor kind. Week 2 habit applied to the staff console.

**7.3 Event bus and the tolerant reader**  
`session.cancelled` as the clinic-session event. Unknown field kept. Required fact missing: fail. Closed schema as a false sense of safety. CloudEvents and OpenAPI as background.

**7.4 Contact-center handoff**  
Warm versus cold. Summary contract. Owner. Language. Empty summary refused. Transcript behind the summary. Residency. Phone-only patients on this path. I-PASS as background, without illness-severity grading.

**7.5 HR leave as an operational event**  
HR as system of record for availability. Late leave after publication. Cancellation, reminders, board, contact center. Late-arriving facts. FHIR scheduling as background only.

**7.6 Warehouse clock versus booking date**  
Mart versus system of record. Event time versus processing time. Milestone dates and lags. Referral clock versus booking date. NHS RTT as background only. Name the clock in the proposal and the operations plan.

**7.7 Phone-only users and digital equity**  
Phone line as released access fact. Rural distance as released fact. Group, channel, evidence. No invented count. ITU and WHO as background. DGA bilingual and omni-channel as background, not legal advice. Ramadan hours.

**7.8 ADKAR as an adoption frame**  
Awareness, Desire, Knowledge, Ability, Reinforcement. Sequential. Training is not adoption. Reinforcement is measurement and owners after go-live. Course adoption bar stays: phone-only channel, no invented count.

**7.9 Success metrics the team measured**  
Said, counted, measured. Drill result as drill result. Hope as claim. No invented percentage.

**7.10 Value models and double counting**  
Vote versus value model. Blockers and dependencies, without naming the first Al-Waha problem. APMG, IPA/GovS 002, Green Book family. Benefit owner. Cash-releasing versus reallocated time. Demo question left for the files.

**7.11 G4 and the clinical-safety owner**  
Cluster gates. Gate as approval. Checklist as evidence. DCB0160 named clinical ownership as background. UK Gate 4 as background, numbering not imported. Google launch checklist and PRR as background.

**7.12 Knowledge transfer and the operations plan**  
ISO 30401 conveyance. Supervised run. Training by role. Access without secrets. Named owners. Known limits.

**7.13 Executive proposal**  
Answer first. Ask, ranking logic, dependencies, metrics, adoption, value once, residual risks, non-goals. Minto and PR/FAQ as background. Ranking left to the files.

### Section 8. Worked example on Safa

Keep Safa. Expand from a compressed checklist into a morning reconstruction. Use only invented Safa facts. Show the unfinished proposal, then the filled connections, then the filled pages. Label every Safa sentence as parallel-case illustration. Do not let a Safa ranking become an Al-Waha ranking by analogy. If Safa’s first open problem is a clock problem, say so as a Safa fact and immediately say it does not rank Al-Waha. Safer still: keep Safa’s ranking logic visible and keep Al-Waha’s first problem unnamed.

Safa adoption: the survey names phone-only patients and holds no count. The channel is a callback in the languages Safa publishes, inside Safa hours, including a shorter invented Ramadan window. No Safa count is required, and none should be copied toward Al-Waha.

Safa value: two invented savings lines describe the same avoided calls. The filled proposal counts them once. Do not use the Al-Waha line names.

### Section 9. Judgment under client constraints

Keep the crowded last day. Add the order of interviews: access manager for the handoff; enterprise architect for leave and the warehouse feed. Keep quotations apart from interpretation. Add politics as a claim about preference. Add invent-no-measurement. Add Ramadan, bilingual service, phone-only access, zones, nightly-file hospital, and named owners after exit. Add: a finance reader will ask which benefit is counted twice; answer from the files.

### Section 10. How this appears in Al-Waha

Keep questions. Use only released facts. Safe questions already in the chapter can stay. Add questions that deepen without answering:

- After the drill, is staff sign-in still a staff path, and is a service token still refused as staff?  
- Does the bus keep a cancellation that carries a field the consumer does not already know?  
- What does a handoff need, and what happens when the summary is empty?  
- Which event does late consultant leave create?  
- Which clock does a referral wait use?  
- Why is a roadmap that starts with triage unfinished?  
- Which problem can open, and which dependency does a later problem still have?  
- Which two savings would count the same work?  
- Which metrics did the team measure?  
- How will phone-only patients reach the service, and what does the readiness file hold?  
- Who is the named clinical-safety owner, and what evidence closes G4?  
- What can a supporter do after the builder has left?

Do not answer those questions in the lecture. Do not name the first problem. Do not name the two savings. Do not invent a survey count. Do not name the clinical-safety owner.

### Section 11. Failure modes

Keep the generic list. Add:

- Service token treated as staff.  
- Closed-schema consumer drops a real cancellation.  
- Transcript dump treated as a summary.  
- Leave stored as an HR note.  
- Wait figure with no named clock.  
- Adoption slide that assumes chat.  
- Invented survey count.  
- Training deck treated as adoption.  
- Two measures of the same impact added together.  
- Cash-releasing and reallocated time both booked as cash.  
- G4 recorded as a meeting.  
- UK gate numbers copied onto the cluster.  
- Operations plan that needs the author.  
- Proposal that tours the architecture and never asks for a decision.

Keep failure modes generic. Do not write “the two Al-Waha lines are X and Y.”

### Section 12. Field checklist

Keep fifteen habits. Add five if space allows, or fold them into existing lines:

- Name actor kind before opening a console.  
- Name the wait clock before quoting a wait.  
- Write adoption as group, channel, and file.  
- Name a benefit owner.  
- Run a supervised handover: start, stop, restore, escalate.

### Section 13. Artifact standard

Keep the operations plan and the proposal bars. Add a short bar for knowledge transfer: a supporter who did not build the system can start, stop, restore, and escalate from the pages, with no secrets and no “contact the team.” Add a short bar for the deployment architecture: zones, flows to contact center, warehouse, HR, and the bus, and the boundary that a clinician assigns urgency.

Proposal must-not-claim stays: sponsor wish as plan; roadmap starting with a non-goal; vote as value model; same calls counted twice; survey count the file does not hold; unmeasured metric; triage as a build item.

### Section 14. Bridge into the Student Copy

Keep the current bridge. Do not add lab commands. Do not preview check strings. Carry three questions: what a handoff needs; which clock a referral wait uses; what the operations plan must name so the client can run the system after the engineer leaves.

### Section 15. Review, transfer, further reading

Add review questions on actor kind, tolerant reader, ADKAR as background, benefit owner, supervised handover, and answer-first proposal writing.

Expand further reading with URLs, still summarized, still not Al-Waha evidence. Correct the Tolerant Reader attribution.

### Recommended rewrite word budget

| Section | Current feel | Rewrite aim |
| --- | --- | --- |
| Vignette | Strong, short | Keep, slightly deepen |
| Why / objectives / prerequisites | Adequate | Tighten |
| Mental model | Usable table | Add clock and actor tables |
| Decision rules | Adequate | Add the missing rules |
| Technical foundations | Thin | Main expansion |
| Safa example | Compressed | Reconstruct the morning |
| Judgment / Al-Waha / failures / checklist | Repetitive | Cut restatement, keep questions |
| Artifacts / bridge / review | Adequate | Add URLs and corrected citations |

Target after rewrite: 6,200 to 6,500 words, unless the book later lifts the ceiling for the last day.

---

## 4. URLs

Public sources for a later rewrite. Summarize. Do not paste. None of these is Al-Waha evidence. Course laws stay fictional. Saudi pages are background, not legal advice.

### Profession and handover

- Palantir, “Dev versus Delta.” One customer, many capabilities. Success as impact on the customer’s goal. A Delta is not a consultant. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- OpenAI Forward Deployed Engineer, San Francisco posting. Success as production adoption, workflow impact, and eval-driven feedback. https://openai.com/careers/forward-deployed-engineer-(fde)-sf-san-francisco/
- OpenAI Forward Deployed Engineer, New York posting. Same success test. https://openai.com/careers/forward-deployed-engineer-(fde)-nyc-new-york-city/
- Google SRE, Launch Coordination Checklist. Failover, monitoring, security, rollout, external dependencies. https://sre.google/sre-book/launch-checklist/
- Google SRE, reliable product launches. Failure modes and degraded service when a dependency fails. https://sre.google/sre-book/reliable-product-launches/
- Google SRE, Production Readiness Review. Operational takeover is a review against a checklist, not a demo. https://sre.google/sre-book/evolving-sre-engagement-model/
- ISO 30401 overview is paywalled; use public summaries only as background for knowledge conveyance. Prefer the course operations-plan bar over a standards essay.
- APQC, transferring knowledge when experts leave. Elicitation, peer transfer, learning, documentation. https://www.apqc.org/How-Can-Critical-Knowledge-Be-Transferred-and-Retained-When-Experts-Leave

### Remaining integrations

- Hohpe, Enterprise Integration Patterns site. Messaging, loose coupling, partial failure. https://www.enterpriseintegrationpatterns.com/
- Martin Fowler, Tolerant Reader, 9 May 2011. Ignore fields you do not need. Postel’s Law. https://martinfowler.com/bliki/TolerantReader.html
- CloudEvents primer, versioning. `type` stays stable for backward-compatible data changes. https://github.com/cloudevents/spec/blob/main/cloudevents/primer.md
- CloudEvents specification. https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md
- Zalando RESTful API guidelines, compatibility. Clients ignore unknown response fields. https://opensource.zalando.com/restful-api-guidelines/
- NIST SP 800-63-4. Digital identity for natural persons. Machine-to-machine authentication is out of scope. https://pages.nist.gov/800-63-4/sp800-63.html
- NIST SP 800-63B. Authentication of subscribers. https://pages.nist.gov/800-63-4/sp800-63b.html
- RFC 6749, OAuth 2.0. Client-credentials grant: the client acts as itself. https://www.rfc-editor.org/info/rfc6749/
- NIST SP 800-53 Rev. 5, IA-9. Uniquely identify and authenticate system services. https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final

### Contact-center handoff

- ISO 18295-1:2017. Contact-centre service requirements, including consistent handling across channels and communication needs such as language. https://www.iso.org/standard/64739.html
- NICE CXone, handle calls and warm transfer. Consult, then transfer, so the receiving agent can be given context. https://help.nicecxone.com/content/Agent/cxoneagent/handlecallsincxa.htm
- AHRQ TeamSTEPPS, I-PASS. Structured handoff as background only. Do not import illness-severity grading into the assistant. https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/ipass.html
- AHRQ TeamSTEPPS communication overview. Handoff transfers information, authority, and responsibility. https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html

### HR leave and scheduling

- HL7 FHIR R5 Appointment. Status `cancelled`, cancellation reason, cancellation date. Background only. https://hl7.org/fhir/R5/appointment.html
- HL7 FHIR R5 Slot. `busy-unavailable` as a public scheduling state for blocked time. Background only. https://hl7.org/fhir/R5/slot.html
- HL7 FHIR R5 Schedule. https://hl7.org/fhir/R5/schedule.html

### Warehouse clocks

- Apache Beam programming model. Event time versus processing time. https://beam.apache.org/documentation/basics/
- Kimball Group, accumulating snapshot fact tables. Milestone dates on one pipeline row. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/accumulating-snapshot-fact-table/
- Kimball Group, lag and duration facts. A wait is a lag between named milestones. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/lag-duration-fact/
- Kimball Design Tip 130. Accumulating snapshots for workflows. https://www.kimballgroup.com/2010/12/design-tip-130-accumulating-snapshots-for-complex-workflows/
- NHS England, National elective access policy. RTT clock starts at referral receipt, not at a later booking. Background only. https://www.england.nhs.uk/long-read/national-elective-access-policy/
- NHS England, Recording and reporting RTT waiting times, guidance v5.2. https://www.england.nhs.uk/statistics/wp-content/uploads/sites/2/2025/10/Recording-and-reporting-RTT-waiting-times-guidance-v5.2-Feb25.pdf
- NHS England Digital, e-Referral pathway start date. Pathway start and RTT start can differ. Background only. https://digital.nhs.uk/services/e-referral-service/document-library/pathway-start

### Phone-only digital equity

- ITU, Measuring digital development: Facts and Figures 2026. Phone ownership is not the same as internet use; rural use lags. Do not paste these figures into Al-Waha. https://www.itu.int/en/ITU-D/Statistics/Pages/facts/default.aspx
- WHO Europe, digital health equity gaps, 17 March 2026. Rural access is a design constraint. https://www.who.int/europe/news/item/17-03-2026-digital-health-equity-gaps-remain--but-solutions-are-becoming-clearer--new-report-shows
- WHO Europe / Observatory, Leaving no one behind: prioritising digital health equity. https://eurohealthobservatory.who.int/publications/i/leaving-no-one-behind-prioritising-digital-health-equity
- WHO, Ethics and governance of artificial intelligence for health. Humans stay in control of care decisions. https://www.who.int/publications/i/item/9789240029200
- Digital Government Authority, Digital Government Policies. Arabic and English content; omni-channel provision. Background only. https://dga.gov.sa/en/regulatory-documents/Digital-government-policies
- HRSD, Implementing Regulation for Human Resources in the Civil Service. Sunday–Thursday; shorter Ramadan hours. Background only, not legal advice. https://www.hrsd.gov.sa/sites/default/files/2023-04/Implementing%20Regulation%20for%20Human.pdf

### ADKAR adoption

- Prosci, ADKAR model. Awareness, Desire, Knowledge, Ability, Reinforcement. https://www.prosci.com/methodology/adkar
- Prosci, ADKAR as the people side of change. Sequential elements. https://www.prosci.com/blog/adkar-core-to-the-people-side-of-change

### Benefits and double counting

- APMG, Stephen Jenner, Understanding Project Benefits. Measurable improvement; benefit owner; portfolio view; double counting as the same benefit claimed twice. https://apmg-international.com/article/understanding-project-benefits
- APM, Guide for Effective Benefits Management in Major Projects. Benefits are measurable improvements, not the change itself. https://www.apm.org.uk/media/5csnk4oe/guideforeffectivebenefitsmanagementinmajorprojects.pdf
- GovS 002, Project delivery. Gates, benefit owners, two-way traceability. https://projectdelivery.gov.uk/library-products/government-functional-standard-govs-002-project-delivery/
- IPA, Assurance of Benefits Realisation in Major Projects, v2.1, August 2026. Adapts APMG Managing Benefits. https://assets.publishing.service.gov.uk/media/6a832e841f783fe89daaa40f/Guide_on_Assurance_of_Benefits_Realisation_in_Major_Projects_V2.1_August_2026.pdf
- HM Treasury, Green Book 2026. Optimism bias; benefits often overstated. https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026
- Green Book collection page. https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-governent/the-green-book-2020
- Green Book supplementary wellbeing guidance. Avoid double counting the same impact under two measures. https://assets.publishing.service.gov.uk/media/60fa9169d3bf7f0448719daf/Wellbeing_guidance_for_appraisal_-_supplementary_Green_Book_guidance.pdf
- Comprehensive Investment Appraisal model user guide. Do not count the same impact as both a cost differential and a cash-releasing benefit. https://assets.publishing.service.gov.uk/media/5e09d2dbe5274a3483e5997f/CIA_User_Guide.pdf
- Northern Ireland Department of Finance, benefits management introduction. Business cases define boundaries so benefits are not double counted. https://www.finance-ni.gov.uk/articles/introduction-benefits-management-programmes-and-projects

### G4 go-live and clinical safety

- PMI, stage-gate reviews. Go, no-go, or complete specified actions. https://www.pmi.org/learning/library/skilled-management-life-cycle-reviews-8230
- UK Government, Gate 4 Review: Readiness for Service. Background only. Do not import UK gate numbers as cluster law. https://www.gov.uk/government/publications/gate-review-4-readiness-for-service/gate-4-review-readiness-for-service
- Teal Book, transition into use. Go or no-go before release. https://projectdelivery.gov.uk/teal-book/home/part-f-solution-delivery/chapter-36-transition-into-use/
- NHS England Digital, clinical safety. DCB0129 manufacture; DCB0160 deployment and use; named Clinical Safety Officer. https://digital.nhs.uk/developer/guides-and-documentation/introduction-to-healthcare-technology/clinical-safety
- NHS England, digital clinical safety assurance. https://www.england.nhs.uk/long-read/digital-clinical-safety-assurance/
- DCB0129 implementation guidance. https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems/0129242018impguid.pdf
- DCB0160 implementation guidance. https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0160/0160252018impguid.pdf

### Executive proposal

- Amazon Working Backwards PR/FAQ. Decision document; hard questions answered before the ask. Background for executive writing, not a course template. https://workingbackwards.com/concepts/working-backwards-pr-faq-process-v2/
- Course artifact catalog and frameworks pages remain the local bar. Public executive-writing sources do not replace them.

### Course anchors already in the book

- `Lecture Notes/frameworks.md` — claim/request/fact; system of record; handoff with a summary and an owner.  
- `Lecture Notes/artifacts.md` — operations plan and executive proposal.  
- `Lecture Notes/glossary.md` — handoff; stage gate.  
- `Lecture Notes/sources.md` — current public list.  
- `Version 02/case/README.md` — phone line; remote primary care centers.  
- `Version 02/case/access_language.md` — contact center; Ramadan hours; stage gate.  
- `Version 02/Week 04/Day 05/Student_Copy/00-background.md` — released Day 05 facts.

---

## 5. Spoilers

The lecture is read before `Student_Copy`. It may use facts already public in the case, the syllabus, that day’s student background, and earlier finished days. It may not reveal the day’s trap, the gold answer, check strings, later-day facts, lab commands, paste blocks, or solution chapters.

### Hard fence for this day

Do not rank the Al-Waha proposal.  
Do not say which problem is first.  
Do not say which two savings double-count.  
Do not invent survey counts.

### Also keep out of the lecture

- The Al-Waha problem identifiers as a ranking. Week 1 already introduced some identifiers in earlier lectures. Day 05 still must not say which one opens the roadmap.  
- The dependency of a later Al-Waha problem, if naming it would complete the ranking answer. The lecture may say that a later problem can still have a dependency, and that the student names it from the files.  
- The two Al-Waha savings line names, even though a later student words page names them. The lecture is pre-lab.  
- Any readiness-survey count, percentage, or invented volume.  
- The Al-Waha clinical-safety owner’s identity. The lecture may say the cell needs a named owner.  
- The digits of a hoped-for metric.  
- Check names, miss sentences, watermarks, attack text, hashes, lags, and SAR figures.  
- Lab file replacements, paste blocks, and solution chapters.  
- `Solution_Copy` content.  
- A filled Al-Waha proposal, readout, or operations plan.

### What the lecture may still say

These sentences are already released by this morning’s student background or by earlier days:

- The contact center, the warehouse, and HR asked to be connected.  
- Staff sign-in and the bus are confirmed after the drill.  
- A handoff needs a summary. A handoff with no summary is unfinished.  
- Late leave cancels a published session.  
- The warehouse clock is not the booking date.  
- A roadmap that starts with triage is unfinished. A clinician owns urgency.  
- Patient access includes the phone line. Some primary care centers are far from the nearest hospital.  
- Week 2 named `session.cancelled` and a mart clock the team distrusts.  
- The demo asks which benefit is counted twice. It does not say which two lines.  
- Invent no survey count the file does not hold.  
- G4 is go-live. The clinical-safety cell needs a named owner.  
- Weeks 5 and 6 are a different client.

### Parallel-case rule

Safa may be worked in full, with invented facts. Al-Waha may not. A Safa ranking is not an Al-Waha ranking. A Safa savings pair is not an Al-Waha savings pair. A Safa survey with no count is a teaching device, not an Al-Waha count.

### Student words page versus lecture

The Day 05 student words page, which students open after the lecture, already contains gold ranking and savings sentences. That page is lab material. The lecture must not copy it. A rewrite that “aligns the lecture with the words page” would spoil the morning. Align the lecture with the writing standard and the student background, not with the gold page.

### Background pages that already leak ranking language

Some course pages outside the lecture, including student journey notes, name the first problem and the double-counted pair. Those pages are not lecture sources. The lecture stays student-safe even if a facilitator page is not.

### Safe teaching of ranking without ranking

The lecture may teach the method:

- A dot-vote is a preference record.  
- The value model records blockers, dependencies, and measured size.  
- A blocked non-goal cannot open the roadmap.  
- A later problem may still have a dependency.  
- The student writes the ranking from the files.

The lecture may not apply that method to Al-Waha and announce the result.

### Safe teaching of double counting without naming the pair

The lecture may teach:

- Two lines that describe the same avoided work are one saving.  
- Adding them produces a larger number and a weaker proposal.  
- A benefit needs an owner.  
- The demo asks which benefit is counted twice.  
- The student answers from the files.

The lecture may not name the two Al-Waha lines.

### Safe teaching of adoption without inventing a count

The lecture may teach:

- Phone-only patients are a group the readiness file can name.  
- The file may hold no count.  
- If the file holds no count, the proposal holds no count.  
- The channel must be one those patients can reach.

The lecture may not invent a number of phone-only patients, a percentage, or a site-level volume.

---

## 6. Professional depth notes for the rewrite

These notes are the research substance behind the gaps. They are written so a later author can teach the decision without opening the lab.

### 6.1 Remaining integrations

An FDE on a last day is asked to “connect the remaining systems.” The weak reading is a set of adapters. The professional reading is a set of joins to systems of record.

Each join has six questions.

1. What fact does this system own?  
2. Who is allowed to read or write that fact?  
3. Does the fact arrive as a request, an event, a file, or a screen?  
4. Which clock does the fact carry?  
5. Which zone may hold it?  
6. What fails if the join is fluent and wrong?

Staff sign-in owns the fact “this actor is a staff person allowed to open the console.” The actor kind is the decision. A service token can be valid, privileged, and still the wrong kind. NIST’s digital-identity guidelines are written for natural persons. Service authentication is a different control. OAuth client credentials issue a token for the client acting as itself. An admin label on that token is an authorization claim, not a change of actor kind. The refused shortcut is “the token says admin, so treat it as staff.”

The event bus owns operational notices. `session.cancelled` is already a Week 2 event. Day 05 confirms the consumer still keeps it after the drill, including when the event carries a field this consumer does not use. Fowler’s Tolerant Reader is the professional name for that habit: take what you need, ignore what you do not, and do not make the producer’s next additive change into an outage. Hohpe and Woolf remain the source for messaging, not for that pattern name. CloudEvents adds the evolution rule: if the meaning of the occurrence is unchanged, an added field should not force a new event type. A consumer that validates a closed schema and drops the event has preferred schema comfort over the operational fact.

The contact center owns the live conversation and the receiving agent’s work. The join is the handoff. The warehouse owns reporting extracts, not the operational wait, until the clock is named. HR owns consultant availability. The assistant is a consumer of those facts. It is not the system of record for them.

Confirmation after the drill matters because Day 4 killed a site. A previously working sign-in or bus path can be the thing the drill broke. A proposal that assumes yesterday’s joins still hold is a slide about a service that may no longer be joined.

### 6.2 Contact-center handoff summary

A transfer moves a call. A handoff moves work. The receiving agent needs to start at the problem. The course summary is already the right contract: why the person called, what was already tried, what remains, and what must happen next.

Warm transfer practice adds two operational details. First, the receiving agent is briefed before or as the caller arrives. Second, the briefing is short enough to read in the seconds before greeting. A full transcript can sit behind the summary. It is not a substitute for the summary. An empty summary is refused because the alternative is a patient who starts again, and an agent who spends the first minute rediscovering work the assistant already did.

ISO 18295-1 is useful background because it treats contact-centre quality as consistent handling across channels, and because it requires attention to language, literacy, and impairment. A summary that exists only in the language the builder prefers fails that test. Phone-only patients often arrive on this path. The handoff is therefore also an equity control.

I-PASS is useful background for structured handoff and dangerous if copied whole. Its first element grades illness severity. This engagement does not let the assistant grade urgency. The contact-center summary stays operational. Emergency wording still goes to a human. A clinician owns urgency.

Residency still holds. A summary can contain identifiers. It stays in the private zone. It is not sent to the external model to be rewritten.

### 6.3 HR leave as an operational event

HR leave is a fact about availability. The clinic board is a fact about published work. When leave arrives after publication, the published work is no longer true. The operational consequence is cancellation.

The weak design stores leave as an HR note and leaves the session published. Patients keep bookings. Reminders still go out. The contact center spends the morning explaining a clinic that will not run. The professional design treats leave as a source event, emits the same kind of cancellation Week 2 already carried, updates the board, stops reminders, and lets the contact center tell the truth.

Late leave is a late-arriving fact. The publication time and the leave-entry time are different clocks. A nightly HR file can be too late for a morning clinic. The lecture should teach the student to name the HR feed’s clock from the files, without inventing a lag.

FHIR scheduling is background: practitioner absence can block slots and cancel appointments, with a reason and a date. The course event remains `session.cancelled`. The lecture should not require FHIR resource names.

### 6.4 Warehouse clock versus booking date

A wait is a lag between two named milestones. The start milestone decides the question. If the start is the referral, the wait includes the days before a slot was offered. If the start is the booking date, those days disappear. A coordinator judged on the second clock looks faster than the patient experienced. A proposal that quotes the second clock claims an improvement the patient did not receive.

Beam’s language is the clean professional distinction: event time is when the fact happened; processing time is when a system handled the record. A warehouse can process last night’s extract and still stamp the wait with a convenient booking column. Kimball’s accumulating snapshot is the warehouse shape that makes the mistake visible: one row per referral journey, a date for each milestone, and lags between them. If the referral date and the booking date both exist, the wait report must say which one it used.

NHS RTT is background, not Al-Waha law. It is useful because a mature access regime starts the clock when the provider receives notice of the referral, including when no slot is available. Booking is a later milestone. The course rule is the same shape: name the clock before trusting the wait. Week 1 and Week 2 already left the mart clock distrusted. Day 05 asks the warehouse to return the clock that matches the referral wait.

The operations plan and the proposal both name the clock. A figure with no clock is a claim.

### 6.5 Phone-only digital equity

Adoption is not a login count. It is whether the people the service is for can finish the task. A chat path assumes a device, a connection, a language, and a habit. Some patients can only use a phone. Some clinics sit far from a hospital. The case already says patient access includes the phone line, and that some primary care centers are about 200 km from the nearest hospital.

ITU background is useful for the distinction, not for an Al-Waha number: phone ownership is higher than internet use, and rural internet use lags. WHO digital-equity background is useful for the design rule: a service that assumes high-speed internet fails the people it claims to serve. Telephone access is a required path for people who cannot use a digital platform.

The evidence rule is strict. A readiness survey can name phone-only patients as a group. If the file holds no count, the proposal holds no count. Inventing a count to make the adoption slide look finished is a false measurement.

The channel has to be real. A phone callback, a contact-center script, or another channel the client already runs can be honest. The proposal says which channel, why it fits, which languages it uses, and which hours it follows, including Ramadan hours. DGA bilingual and omni-channel policy is background, not legal advice.

Phone-only adoption and the handoff are one design. If the only reachable channel is the phone, and the handoff has no summary, the equity path fails.

### 6.6 ADKAR adoption

A channel list is not adoption. OpenAI’s FDE test includes production adoption. Prosci’s ADKAR model is a public way to see where adoption is stuck.

Awareness: people understand why the change is needed. For this day, that includes why a handoff needs a summary, why late leave cancels a session, and why a booking-date wait is the wrong clock.

Desire: people choose to participate. A contact-center director who wanted triage may not yet desire a roadmap that leaves triage blocked. A sponsor who wanted both savings lines on the slide may not yet desire a smaller honest total.

Knowledge: people know how to do the new work. Agents know the summary contract. Coordinators know the board after cancellation. Supporters know the runbook.

Ability: people can do the work on a live morning. Phone-only patients can reach the channel. Agents can work from the summary in the language of the call. Supporters can restore service from the plan.

Reinforcement: the change lasts after the FDE leaves. Named owners, measured metrics, quality review of handoffs, and a post-launch review later at G5.

ADKAR is background. It does not replace the course adoption bar. It explains why a slide that names a channel, with no owners, no hours, no language, and no measurement, is unfinished. Do not invent ADKAR scores.

### 6.7 Benefits double counting, APMG / IPA

A benefit is a measurable improvement, owned by someone who receives it, and traceable to an objective. APMG’s Managing Benefits frame, as summarized by Jenner, treats double counting as the same benefit claimed twice: by two initiatives, or by two lines inside one case. Portfolio eligibility rules and mutually exclusive categories exist to catch that error. IPA assurance guidance adapts that approach. GovS 002 requires benefit owners and two-way traceability.

Green Book 2026 is useful for optimism bias: benefits are often overstated. The double-counting rule itself is stated more directly in Green Book supplementary appraisal guidance and in the Comprehensive Investment Appraisal model: the same impact must not be counted twice under two measures, and a cost differential must not also be booked as a cash-releasing benefit.

For this day, the operational test is simple. If two savings lines describe the same avoided work, they are one saving. Adding them produces a larger number and a weaker proposal. Finance will ask which benefit is counted twice. The student answers from the files. The lecture teaches the test and does not name the pair.

Also teach classification. Cash-releasing savings reduce a budget. Reallocated staff time is a different kind of benefit. Booking both as cash is dishonest even before double counting.

Do not invent SAR figures. Do not paste UK appraisal percentages into Al-Waha.

### 6.8 G4 go-live

A gate is an approval. The cluster’s G4 is go-live. The clinical-safety owner agrees at that gate. A demo leaves go-live open. Recording an earlier gate and leaving G4 unnamed leaves the service unapproved.

PMI language is useful: a stage gate ends in go, no-go, or specified further work. Google’s launch checklist is useful: failover, monitoring, security, rollout, and dependencies are evidence, not atmosphere. UK Gate 4, Readiness for Service, is useful background for the questions a go-live review asks: testing complete, contingency in place, organisation ready to operate, handover to the operational owner planned. The numbering must not be imported. Cluster G3 is pilot approval. UK Gate 3 is an investment decision.

DCB0160 is useful background for named clinical ownership. A care organisation deploying health IT nominates a Clinical Safety Officer, a registered clinician, who recommends whether the system is safe to deploy. Top management accepts residual clinical risk. The course rule stays operational: the clinical-safety cell has a named owner. The lecture does not name the Al-Waha person.

G4 evidence on this engagement includes the Day 1 checklist, the Day 2 board, the Day 4 drill, today’s connections, the named clinical-safety owner, and an operations plan a supporter can run. G5, post-launch review, is later.

### 6.9 Knowledge transfer

The FDE test is a client outcome after the engineer leaves. Palantir’s language still holds: leave something the client can run. That requires more than a document dump.

ISO 30401 background is useful: knowledge is conveyed by human interaction and by representation. A runbook is representation. A supervised run is interaction. APQC’s methods are useful: interview the builder, pair the supporter, train by role, and write the decision rules. Documentation alone does not transfer judgment.

A practical handover test: the receiving supporter starts, stops, restores, and escalates from the pages, using their own access, while the FDE stays quiet. Every sentence the FDE has to add is a gap in the pages. The operations plan names owners, what working means, monitoring, degraded modes from Day 4, access without secrets, change and rollback, the Day 2 incident path, the clinical-safety owner, G4, and known limits. Known limits include a nightly-file hospital, a partner breaker, and a model that can be down while status still works.

“Contact the team” is not an operating model. Secrets do not go in the plan. Builder access is scheduled for removal. Each claimed benefit has an owner. Each residual risk has an owner.

### 6.10 Executive proposal

The proposal is a decision request. After the first page, the reader can state the ask, the cost, and what will not be done.

Answer first. Name the client. Give the ranking logic without asking the lecture to fill the Al-Waha ranking. Name dependencies. Keep a blocked non-goal off the front of the roadmap. Put measured metrics on the page. Write adoption for phone-only patients with no invented count. Count value once. Name residual risks. Make the ask.

Minto is useful for answer-first structure. Amazon’s PR/FAQ habit is useful for answering the hard questions finance, operations, security, privacy, and clinical safety will ask. Neither source replaces the course proposal bar.

The sponsor’s opening wish remains a claim. Triage remains a non-goal. A workshop vote remains a preference record. The student writes the ranking from the files.

---

## 7. Rewrite sequence

A later author can revise the chapter in this order, still without editing files in this research pass.

1. Keep the spoiler fence visible while drafting.  
2. Cut repeated restatements of the same ten rules.  
3. Correct the Tolerant Reader citation.  
4. Expand Section 7 with the thirteen professional subsections.  
5. Add ADKAR as background under adoption.  
6. Add APMG, IPA/GovS 002, and Green Book family under value.  
7. Add knowledge-transfer method under handover.  
8. Deepen the Safa worked example with invented facts only.  
9. Keep Al-Waha as questions.  
10. Expand further reading with the URL register.  
11. Recheck: no ranking, no first problem, no named savings pair, no survey count, no clinical-safety owner name, no lab commands.  
12. Recheck word count against the writing standard.

---

## 8. Closing

The current Day 05 chapter is a sound student-safe lecture and a thin professional one. It already refuses the ranking, the empty handoff, the booking-date wait, the invented survey count, and the empty clinical-safety cell. It does not yet teach remaining integrations as system-of-record joins, handoff as a transfer of work, leave as a late-arriving event, warehouse waits as milestone lags, phone-only access as digital equity, adoption as ADKAR-shaped change, double counting as benefits management, G4 as readiness evidence, handover as knowledge transfer, or the proposal as an answer-first decision request.

The rewrite can reach extreme professional depth without spoiling the lab. Teach the method. Leave the Al-Waha ranking, the first problem, the two savings, and any survey count in the files.
