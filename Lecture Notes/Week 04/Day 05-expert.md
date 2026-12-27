# Week 4 Day 05 expert companion — Connect, then propose what the client can run

Read the morning chapter first. This companion is the optional companion: remaining 2024–2026 mechanisms, primary sources, and questions you can answer without opening the lab. It does not solve the simulation. It does not rank the Al-Waha proposal. Al-Waha answers stay in the day's files.

The client of the rehearsal remains the fictional Al-Waha Health Cluster. Nothing here is a real patient's record or a protocol for care. A clinician assigns urgency. The assistant does not triage.

Safa Community Clinics is the parallel case. Safa facts stay Safa facts. A Safa ranking is not an Al-Waha ranking.

## 1. Profession close

The four-week rehearsal ends when the client can operate the service and an executive can approve a plan. Palantir's 2020 S-1 still states the field-to-platform loop. Forward deployed engineers observe users' challenges firsthand. Time in the field adds to the platforms. Developers put those observations into platforms. An engagement that delights one account and sends nothing home is a services engagement. Competency 8 of this book is the same test: leave artifacts the client can run, and patterns the next engagement can reuse.

OpenAI's 22 October 2026 essay, *What FDE means at OpenAI*, names the deployment gap: the distance between what models appear capable of and what people can reliably use at work. The field job starts with the outcome. A demo is not production. Each engagement should leave the next customer with a better starting point. Published customer percentages on that page remain the vendor's claims. Do not paste them into a proposal.

OpenAI's public FDE postings add production adoption, workflow impact, and evaluations the customer can rerun. Day 5 is where those tests become a proposal and an operations plan. A ranking slide written while the bus still drops a cancellation fails both tests.

The close of the profession on this day is operational. Confirm the joins the drill may have broken. Connect the remaining systems of record. Write metrics a later team can rerun. Name one Accountable person per operating row. Hand over through representation and a supervised run. Propose a decision. Then leave.

The S-1 also says the platforms incorporate improvements identified by engineers working in the field. A last-day operations plan that only delights this steering room, and that sends no reusable pattern home, has finished a services job. The OpenAI essay makes the neighbouring claim from the product side: custom work that cannot be reused leaves the next customer starting from the same gap. On this rehearsal, the reusable patterns are ordinary and portable: actor kind before a console, FORWARD-compatible consumers, a four-part screen pop, leave as a cancellation, a named wait clock, coverage distinct from use, a five-part metric, one Accountable person, and a supervised run.

A consultant often recommends. A solutions engineer often designs the fit. An FDE implements, measures, and leaves something operable. Day 5 is the morning that distinction becomes a packet the client can run.

## 2. Identity kind

Staff is a natural person. A service is a non-person identity. Week 2 Day 1 already taught that sign-in and authorization are separate checks. Day 5 applies that split to the staff console.

NIST SP 800-63-4 covers digital identity for natural persons. Machine-to-machine authentication sits outside the current scope of that guideline. SP 800-63B treats authentication of subscribers. NIST SP 800-53 IA-9 requires system services to be uniquely identified and authenticated. RFC 6749 client-credentials tokens are issued to a client acting as itself. The token proves the client. It does not prove a signed-in staff person.

A token can be valid, privileged, and still the wrong kind of actor. An admin label on a service token is an authorization claim. The label leaves the actor a service. The refused shortcut is to treat the token as staff because the token says admin. Yesterday's drill configuration is a common source of that label. Confirmation after the drill asks whether a staff person can still open the console, and whether the service token is still refused as staff.

A coordinator whose kind is staff may open the console. A patient uses the patient path. Mixing those kinds produces an audit trail that cannot say who asked. Evidence that would change the decision is a file that names a new staff role, or a file that names a new service identity and the path that identity may use.

Week 2 Day 1 kept a service identity off the patient path. Day 5 is the same law on a different surface. The warehouse token may post events. The HR feed may be read by a granted service. Neither grant opens the staff console. A proposal that draws the warehouse token as a staff actor has mixed kinds on the architecture page as well as in the running system.

Confirmation after the drill is evidence. Assumption is a claim. A coordinator who can open the console does not prove that the service token is refused. Both checks belong in the morning, before the ranking slide.

Defense: why does a valid admin-labeled service token still fail the staff console?

## 3. Bus evolution

`session.cancelled` is the clinic-session event Week 2 already named. A consumer that drops the event, or that drops an event because it carries an unknown field, leaves the board acting on a session HR already knows will not run.

A schema registry is the published contract of topics, versions, owners, and fields. Week 2 Day 2 already taught that habit. Confluent Schema Registry is the industrial product. A field engagement may have only a topics page. The registry is the contract. A sample payload illustrates.

Confluent compatibility names:

- **BACKWARD.** A consumer on the new schema can read data written with the previous schema.
- **FORWARD.** Data written with the new schema can be read by a consumer on the previous schema.
- **FULL.** Both directions.
- **Transitive.** Compatibility is checked against every prior version, not only the last one.

Confluent's default is BACKWARD, because a consumer may rewind a topic. Adding an optional field is the change a live producer most often makes. That change is FORWARD-compatible when the old consumer can still read the new payload.

Martin Fowler's Tolerant Reader is the consumer habit: take what you need, ignore a field you do not use, keep the event. Fowler warned that schema validation can offer a false sense of security. An added field ought not to break a consumer, and often does when the consumer binds a closed schema.

A closed schema refuses any field the consumer did not already list. JSON Schema with `additionalProperties` set to false is the public form. Confluent's strict JSON Schema table shows the operational consequence: on a closed content model, adding an optional field is not FORWARD compatible. The old consumer rejects the new payload. On this morning, that rejection drops a real cancellation.

Keep the event when the extra field is unused. Fail when a required fact is missing. For the clinic-session cancellation, the required facts are the event identity and the session. CloudEvents treats `type` as the semantic identity of an occurrence. OpenAPI practice is the same habit on HTTP.

After the drill, the professional test is operational. Does the bus still keep `session.cancelled`, including an event that carries a field this consumer does not already know?

JSON Schema compatibility on Confluent also depends on policy. A lenient policy can hide a closed content model. A strict policy with `additionalProperties` false treats an added optional field as BACKWARD-compatible and not FORWARD-compatible. The field engagement may have no compatibility engine at all. The habit does not change: pin the version, ignore additions, fail when a required field the pinned version named is missing.

A dead-letter path is the neighbouring messaging habit from Hohpe and Woolf. A broken event with no session identifier can go to a dead letter. An unused extra field is not a broken event. Sending a FORWARD-compatible cancellation to a dead letter because the schema was closed is the same operational loss as dropping it.

Defense: why is a closed schema a FORWARD failure when a producer adds an unused field?

## 4. CTI and handoff

A transfer moves a call. A handoff moves the work that call represents.

Computer-telephony integration, CTI, joins the phone system to the agent desktop, the CRM, and the ticketing tools. A screen pop is the context that appears on that desktop when the call arrives. Cisco's public description is the ordinary industry picture: caller identity, collected fields, and recent work, timed so the agent sees them before greeting. Pega Call describes adaptive screen pop and voice-and-data transfer: the call and the interaction travel together, for warm and blind transfers.

On this engagement the course contract is stricter than a CRM dump. The pop carries four parts: why the person called, what was already tried, what remains, and what must happen next. Collected fields and enough transcript can sit behind the summary. A receiving agent cannot read a full transcript in the seconds before greeting. Dumping the transcript and calling it a summary leaves the agent unprepared.

A cold or blind transfer moves the call with empty context. A warm transfer briefs the receiving agent before or as the caller arrives. NICE CXone describes consult-then-transfer. An empty screen pop is a cold transfer wearing a CTI costume. An empty summary is a refused handoff. Refusal is the safe path when the summary cannot be produced.

Done means the four parts are present, a receiving owner is named, and the summary is usable in the language of the call. ISO 18295-1 treats contact-centre quality as consistent handling across channels, with attention to language. Arabic or English, matching the language of the call, is part of the contract.

Phone-only patients often reach the service through this path. If the only reachable channel is the phone, and the screen pop has an empty summary, the equity path fails even when the adoption slide names it.

I-PASS is a public structured-handoff example. Its first element grades illness severity. That element stays off this assistant's handoff. Clinical urgency stays with a clinician. Emergency wording still goes to a human. The contact-center summary carries operational context.

A summary can contain identifiers. It stays in the zone the cluster allows. Rewriting it on the external model would move the zone.

Screen-pop practice also distinguishes single-match, multi-match, and no-match pops. A shared household number can match more than one record. The agent then selects the person. Week 3 already taught that one person is not one row. The handoff inherits that caution: the pop may show candidate records, and it still needs the four-part summary of the work. A CRM dump without the summary is unfinished even when the caller identity is correct.

Cisco's public screen-pop note also warns against overloading the first screen. Agents need context for the opening of the call. Twenty-five fields are a distraction. The course four-part summary is the opening briefing. The transcript and the collected fields sit behind it.

Defense: what must the screen pop carry, and why is a transcript dump a different object from a summary?

## 5. Leave

HR leave is a fact about a consultant's availability. The HR system is the system of record. The clinic board is a fact about published work. When leave arrives after publication, the published work is no longer true. The operational consequence is cancellation.

HR leave is a notice. The clinic board, the reminder worker, the contact center, and the assistant are consumers. If the notice never becomes `session.cancelled`, those consumers keep acting on a published session. Late leave is leave entered after publication. The design has to cancel the published object. Blocking future publication leaves today's published session on the board.

Public FHIR scheduling is background. An Appointment can carry status `cancelled`, a cancellation reason, and a cancellation date. A Slot can carry `busy-unavailable`. The course event remains `session.cancelled`. FHIR resource names stay outside Al-Waha law.

After cancellation, reminders stop, the board updates, and the contact center can tell callers the clinic will not run. A cancellation that updates the board and still sends reminders is unfinished.

Leave entry time, processing time, and publication time are different clocks. A design that waits for a nightly HR file can leave a morning clinic published after leave was entered. Name which clock the HR feed uses. Invent no lag figure and no minute count. The weak design stores leave as an HR note and leaves the session published.

Compensation is the Week 2 habit applied here. After the cancellation, downstream work that assumed the session would run has to be undone: reminders, board rows, and contact-center answers. A cancellation event that never reaches those consumers is an unpublished operational fact. The enterprise architect can say that late leave creates the cancellation. Keep that quotation apart from your interpretation.

A hospital that still books through a nightly file remains on that constraint. The leave path still has to name the clock the HR feed uses. Invent no minute count from a leave file.

Defense: which event does late consultant leave create, and what happens to a session that was already published?

## 6. Warehouse clocks

A warehouse here is a feed of operational extracts. A mart can be useful and still use a clock that answers a different question. Week 1 Day 2 already named the wait-time clock as a problem. Week 2 Day 2 left a mart read labeled with the clock the team already distrusts.

Apache Beam distinguishes event time, the timestamp of the business fact, from processing time, when a system handled the record. A warehouse extract can be processed last night and still carry yesterday's booking date as if it were the start of the wait.

A wait is a lag between two named milestones. Kimball's accumulating snapshot holds one row per pipeline occurrence and a date for each milestone: referred, offered, booked, attended, treated. If the start is the referral, the wait includes the days before a slot was offered. If the start is the booking date, those days disappear. A coordinator judged on the second clock looks faster than the patient experienced. A proposal that quotes the second clock claims an improvement the patient did not receive.

NHS England referral-to-treatment rules are background. They start a clock when the provider receives notice of the referral. Booking is a later milestone. If no slot is available, the clock still starts. Al-Waha law stays in the cluster's own files.

Name the clock beside any wait figure. A figure that omits the clock is a claim. Invent no lag, median, or survey-like wait.

Grain is the neighbouring warehouse habit. Declare what one row represents before quoting a wait. A row per booking and a row per referral answer different questions. An accumulating snapshot makes the mistake visible because both milestone dates can sit on one journey row. If the referral date and the booking date both exist, the wait report must say which one it used.

NHS England Digital's e-Referral notes, as background, show that a pathway start and a referral-to-treatment start can differ. The course rule stays local: name the clock the files use. Do not import NHS clock names as Al-Waha law.

Defense: which question does the booking date answer, and which question does the referral clock answer?

## 7. Phone-only adoption and 2024–2026 literature

Adoption is whether the people the service is for can finish the task. A chat path assumes a device, a connection, a language, and a habit. Some patients can only use a phone. Released Al-Waha facts: patient access includes the phone line; some primary care centers are about 200 km from the nearest hospital. Those facts support questions. An invented count stays out of the proposal.

**Coverage is not use.** A network can cover a village. A digital channel can exist on a portal. Neither fact says that a phone-only patient finished the task.

The 2024–2026 public literature keeps that distinction visible. ITU Facts and Figures 2026 reports that mobile-phone ownership is higher than internet use, and that internet use remains far lower in low-income countries than in high-income countries. GSMA's *State of Mobile Internet Connectivity* reports distinguish a coverage gap, people who live outside a mobile-broadband network, from a usage gap, people who live inside coverage and still do not use mobile internet. The 2026 GSMA overview states that the usage gap remains much larger than the coverage gap. Keep every ITU and GSMA percentage off any Al-Waha sentence. The teaching point is the distinction.

WHO Europe's 17 March 2026 note on digital-health equity reports that people with greater health needs and language barriers still struggle to use digital health services, mainly because of limited access, low digital literacy, and services poorly adapted to diverse needs. WHO's regional adviser put the rural case in operational language: if a telehealth consultation requires high-speed internet that a village does not have, the innovation fails the people it should serve. WHO ethics guidance keeps humans in control of care decisions.

An adoption line needs the named group, the channel that group can reach, evidence that the group can use that channel, and the file that named the group. A readiness survey can name phone-only patients as a group. If the file holds no count, the proposal holds no count. A coverage map is evidence of coverage. Use stays unknown until a file or a measurement shows that the group finished the task.

A phone callback, a contact-center script, or another voice channel the client already runs can be honest. The proposal says which channel, why it fits, which languages it uses, and which hours it follows, including Ramadan hours.

DGA Digital Government Policies, version 2.0, published 10 March 2024, expect Arabic and English content. The same policy defines omni-channel as digital continuity: a beneficiary can continue a service across a website, a mobile phone, or a smart device without discontinuity. That definition is a digital-channel rule. A mobile phone in that glossary is a digital device path. A voice call on the contact-center line is a different channel. Citing DGA omni-channel as the phone-only path misreads the policy. These pages are background, not legal advice.

Phone-only adoption and the handoff are one design. The equity channel fails if the screen pop has an empty summary.

GSMA's Mobile Connectivity Index treats infrastructure, affordability, consumer readiness, and content as separate enablers of use. A portal that exists is content and infrastructure. A phone-only patient who cannot finish the task is a readiness and channel problem. WHO Europe's 2026 scoping review also notes that rural areas face compounded barriers: infrastructure, affordability, and digital skills. Those findings are background. They do not supply an Al-Waha count.

A 2023 Al-Waha chatbot was switched off, and staff returned to the phone line. That released history is a reason to keep the voice path honest. It is not a license to invent how many patients remain phone-only.

Defense: why is a coverage map unfinished adoption evidence, and why is DGA omni-channel not a voice path?

## 8. ADKAR

A channel list is reach. Adoption is whether staff and patients actually change how they work.

Prosci's ADKAR model is a public individual-change frame: Awareness, Desire, Knowledge, Ability, and Reinforcement. Prosci states that the elements are sequential but not linear. Sequential means support starts at the earliest unmet element. Training before awareness and desire is a common failure. Not linear means a person can return to an earlier element when the work changes, when a circular changes hours, or when a live call shows that knowledge never became ability. Reinforcement is where adoption measurement lives.

On this day, as background: agents need the summary contract on a live call; coordinators need to trust the board after late leave; phone-only patients need reachability, language, and hours; executives need to see that a workshop vote is a preference record. Reinforcement after the FDE leaves is the operations plan, the named owners, and the metrics the client can rerun.

ADKAR is background. Invent no ADKAR scores. The course rule stays: phone-only users need a channel they can use; invent no survey count.

Prosci also states that ADKAR is a model for individual change, and that the broader methodology adds sponsorship and portfolio structure. On this morning the useful cut is individual. A contact-center director who wanted triage may lack Desire for a roadmap that leaves triage blocked. An agent who sat through a briefing may have Knowledge and still lack Ability on a live Arabic call. A sponsor who wanted both savings lines may lack Desire for a smaller honest total. Those are background diagnoses. They do not replace the course adoption bar.

Defense: why can a trained agent still fail Ability on a live call, and why does that send the person back rather than forward?

## 9. Metrics

A success metric is a number or a state the team can rerun. The course frame is five parts.

- **Numerator.** The count of events that met the success rule.
- **Denominator.** The count of valid events that could have met it.
- **Window.** The period the count covers.
- **Clock.** The time base: event time, processing time, a drill clock, or a published operating window.
- **Source.** The file, board, drill, or measurement the figure came from.

A hoped-for reduction in abandoned calls with no offered-call denominator is a claim. A drill result can be a metric if it is stated as a drill result and still names the five parts. Mark every figure as said, counted, or measured. Invent no percentage. A metric that names a percentage and hides the denominator is a slogan. A metric the client cannot rerun after the FDE leaves is a trophy.

Google SRE practice treats a service-level indicator as a carefully defined quantitative measure, often a ratio of good events to valid events, over a named window. The course five-part bar is that habit applied to a last-day proposal.

A useful Safa-shaped example, invented for defense only: numerator, handoffs whose screen pop carried a four-part summary; denominator, handoffs offered to an agent in the window; window, one operating morning; clock, the live-call clock; source, the contact-center record. A sentence that says "handoffs improved" names none of those parts.

Yesterday's drill can supply a metric if the proposal states it as a drill result and still names the five parts. Mixing a drill clock with an operating-week clock produces a figure nobody can rerun.

Defense: why is a workshop hope unfinished even when the sentence sounds measurable?

## 10. Benefits

A value model ranks problems and counts benefits. A workshop vote records preference. Ranking follows blockers, dependencies, and measured size. A blocked problem stays blocked. The files name which Al-Waha problem is first. This companion does not.

A benefit is a measurable improvement, perceived as positive by a stakeholder, and contributing to an objective. Stephen Jenner, writing for APMG, states that definition and the need for a benefit owner. Double counting is the same benefit claimed twice, by two initiatives or by two lines inside one case. GovS 002 requires benefits to be identified, planned, and tracked. IPA benefits-assurance guidance, version 2.1 of August 2026, adapts APMG's Managing Benefits stages. Green Book 2026 stresses optimism bias. Supplementary Green Book guidance keeps the same impact on one measure.

Cash-releasing savings reduce a budget. Reallocated staff time is a different kind of benefit. Booking both as cash is dishonest even before double counting. Deadweight and displacement are background honesty tests.

If two savings lines describe the same avoided work, they are one saving. Adding them produces a larger number and a weaker proposal. Finance will ask which benefit is counted twice. Answer from the files. The two Al-Waha lines stay unnamed here. Invent no SAR figure. Invent no call volume.

The Comprehensive Investment Appraisal model states a neighbouring rule: the same impact must not be booked both as a cost differential and as a cash-releasing benefit. Green Book optimism bias is the later honesty test: benefits are often overstated. Neither source supplies an Al-Waha figure.

A benefit owner is the person who receives the operational improvement and can say whether it arrived. "The team" cannot own a benefit. After exit, that owner remains named on the operations plan.

Defense: why can two honest-looking savings lines still be one benefit?

## 11. G4

A stage gate is a required approval. The cluster names G0 intake, G1 risk tier, G2 DPIA, G3 pilot approval, G4 go-live, and G5 post-launch review. A gate is an approval. A Friday discussion leaves go-live open. PMI treats a gate as a go, no-go, or specified-further-work decision at a phase boundary.

UK Gate 4, Readiness for Service, asks whether testing is complete, contingency exists, the organisation can operate the service, and handover from the senior responsible owner to the operational owner is planned. The UK workbook, updated 20 August 2026, places that review after testing and before production release for IT-enabled work. That numbering is a separate scheme. Cluster G3 is pilot approval. UK Gate 3 is an investment decision. Keep the cluster's names.

Google SRE's launch checklist and production readiness review treat a checklist as evidence. G4 evidence on this engagement includes the Day 1 checklist, the Day 2 board, the Day 4 drill, today's connections, the named clinical-safety owner, and an operations plan a supporter can run. G5 is later.

NHS DCB0129 covers manufacture of health IT. DCB0160 covers deployment and use, including a named Clinical Safety Officer. This is background. The course rule is operational: the clinical-safety cell has a named owner. An empty cell is unfinished. The Al-Waha person stays unnamed in this companion. The files hold the name.

UK Gate 4 also asks whether contingency and reversion arrangements have been tested, and whether the organisation is ready to implement the business change. Those questions travel as background. They do not rename cluster G4. Recording G0 through G3 and leaving G4 unnamed leaves the service unapproved. A demo leaves go-live open.

Defense: why is UK Gate 4 useful background, and why must cluster G4 keep its own name?

## 12. RACI and runbooks

**RACI** assigns Responsible, Accountable, Consulted, and Informed. Responsible is the person who does the work. Several people may be Responsible. Accountable is the single person who owns the outcome and answers for it. Consulted people give input before the work closes. Informed people are told after.

PMI's 29 July 2026 note states the rule that carries the model: every row has exactly one Accountable person. Two Accountable names set up the next argument. Zero Accountable names set up the next dropped ball. "The team" is not an Accountable person. An AI assistant is not Accountable. A human stays Accountable for escalation. When two functions both claim the Accountable seat, the fix is a decision the sponsor has to make.

The runbook on this day meets the Day 2 bar. The artifact catalog asks for the symptom that means you are in the right book, detect, scope, impact, first checks, diagnosis on observable signals, mitigations with expected result and stop conditions, escalation, a recovery check, owner, and last verified date. Google SRE practice puts a playbook beside a symptom-based alert. An architecture essay is not a runbook. "Looks better" is not a recovery check. Secrets stay off the page.

On this morning a recovery check can be a kept `session.cancelled` after an extra field, a screen pop whose summary is present, or a wait figure whose clock is named. A newly onboarded engineer follows the page without the author.

PMI's note also says an agent may be Responsible for bounded work and must not be Accountable. On this engagement the assistant may draft a handoff summary. A human agent remains Accountable for the live call. Escalation belongs to the human who owns the process.

The operations plan points at the runbook. It does not paste the runbook into an architecture essay. Day 2 already required the incident path to match the board. Day 5 inherits that path for a dropped cancellation, an empty screen pop, and a wait figure with the wrong clock.

Defense: why does a RACI with two Accountable names fail the next incident, and what does a Day 2 runbook contain that an architecture essay omits?

## 13. Knowledge transfer

ISO 30401:2018 treats knowledge conveyance and transformation as four flows.

- **Human interaction.** Conversation, shadowing, and a supervised handover.
- **Representation.** The runbook, the operations plan, and the decision rules written down.
- **Combination.** Curation: the pages are findable, classified, and joined so a supporter can locate the leave rule beside the bus rule.
- **Internalization and learning.** Uptake: the supporter can apply the knowledge on a live morning.

A document dump covers representation and skips the other three flows. Transfer is complete when the recipient can apply the knowledge. The standard is paywalled. Use public summaries as background. The course operations-plan bar remains the local test.

APQC names elicitation, peer transfer, learning, and documentation as neighbouring methods. The original builder knows why a consumer keeps an unknown field, why an empty summary is refused, and which clock a wait uses. If those reasons live only in conversation, they leave with the builder.

A useful handover test is a drill in which the client operator starts, stops, restores, and escalates from the pages while the FDE stays quiet. Every sentence the FDE has to add is a gap in the pages. Training follows role. Secrets stay out of the plan. Builder access is scheduled for removal. "Contact the team" stays off the operating model.

ISO 30401 also names four knowledge-development activities: acquiring new knowledge, applying current knowledge, retaining current knowledge, and handling outdated or invalid knowledge. Those four are a neighbouring cycle. The four flows in this companion are the conveyance flows. A superseded runbook that still describes the closed schema is outdated knowledge. Handling it is part of retention after the FDE leaves.

Known limits belong in representation: a nightly-file hospital, a partner breaker, and a model that can be down while status still works. A supporter who cannot name those limits has not internalized the handover.

Defense: which ISO 30401 flow is missing when a supporter has the pages and has never started the system?

## 14. Executive proposal

The proposal is a decision request. After the first page, the reader can state the ask, the cost, and the work that stays off the roadmap. Answer first. Minto's Pyramid Principle and Amazon's PR/FAQ habit are background. Neither replaces the course proposal bar.

The proposal names the client, the ranking logic, the dependencies, measured metrics with the five parts, phone-only adoption with no invented count, value counted once, residual risks, and the ask. Non-goals belong on the page. Triage stays off the roadmap. Week 4 Day 4 left a rent-versus-buy draft that meets 8 February. Prices stay in the Day 4 files.

Residual risks include a nightly-file hospital, a partner breaker, a model outage with status still working, phone-only reach, bilingual service, Ramadan hours, empty-summary refusal, late leave, and a closed-schema consumer. The Al-Waha ask stays unfilled here. Write that ranking from the files.

Minto's habit is answer first: the ask, the ranking logic, and the refused work before the technical tour. Amazon's PR/FAQ habit is truth-seeking before selling: write the hard questions finance, operations, security, and clinical safety will ask. The course proposal is a decision request. After the first page, a reader who never opens the architecture can still state the ask.

A proposal that tours CTI, the schema registry, and the warehouse, and never asks for a decision, has written a technical appendix. The ranking itself remains work from the files.

Defense: what can an executive state after the first page, and which work stays off the roadmap?

## 15. Weeks 5 and 6 transfer

The rehearsal client is still Al-Waha. Weeks 5 and 6 are a different client. The files, the politics, and the systems of record will change. The same lifecycle applies.

Arrive. Measure. Prove a thin slice. Connect. Test and deploy. Make the data honest. Evaluate and repair. Harden and watch. Hand over and propose. If the work cannot survive the next gate and the people who will run it after you leave, it is unfinished.

On a later client the names change. Staff identity is still a kind. A bus still needs FORWARD-compatible evolution. A handoff still needs a summary on the screen the agent sees. A warehouse figure still names its clock. Coverage is still not use. A metric still names a denominator. A RACI still has one Accountable person. A runbook still meets the Day 2 bar. Knowledge transfer still needs the four flows and a supervised run. The next customer should start further ahead.

The later client may have no clinic board and no HR leave. The join questions remain: owner of the fact, actor, event, clock, zone, and the failure if the join is fluent and wrong. The later client may have no phone-only patients. The adoption questions remain: named group, reachable channel, evidence of use, and the file. Weeks 5 and 6 reuse the lifecycle. They do not reuse Al-Waha's ranking.

Defense: which Day 5 habits travel to a later client even when the systems of record change?

## 16. Safa defense notes

Use these notes to defend the parallel case. They are Safa facts. They do not rank Al-Waha.

Safa's unfinished morning ranked urgent-call sorting first because the contact-center director had the most dots. The filled ranking leaves that problem blocked. A clinician owns urgency. In this invented case, the first Safa build is the wait-clock join, because every later Safa size depends on a named start. A later Safa waitlist problem still depends on identity. Al-Waha's first problem stays in the Al-Waha files.

Safa confirms staff sign-in as a staff path and refuses a warehouse service token as staff, including an admin label left from the drill. The Safa topics page is the schema registry. The bus keeps a `session.cancelled` event with an unused extra field. That extra field is FORWARD-compatible producer evolution. An event that lacks a session identifier fails. A closed-schema consumer that dropped the extra-field event is refused.

CTI pops the agent desktop. The filled Safa summary is in Arabic because that was the language of the call. It names why the caller asked, what was already tried, what remains, and what must happen next. The receiving owner is the Safa contact-center agent on that skill. An empty summary is refused. A transcript dump is refused. The summary stays in Safa's private zone.

Late Safa leave cancels the published session and emits `session.cancelled`. Reminders stop. The board updates. The warehouse returns the referred-at date as the referral clock. A booking-date wait is labeled as a different clock.

Safa's desk-time saving and vendor-call saving describe the same avoided calls. The filled proposal counts those calls once. The Safa benefit owner is the contact-center director. Those line names are Safa names.

Safa metrics name five parts. The drill metric is stated as a drill result. A workshop hope stays a claim. Adoption names phone-only patients as a group. The Safa survey holds no count, so the proposal holds no count. The channel is a phone callback in Arabic or English, inside published hours, including a shorter invented Ramadan window. Coverage at the remote clinic is coverage. A completed callback is use. A digital omni-channel portal is refused as the phone-only path. Invent no Safa ADKAR score.

G4 is go-live. The Safa clinical-safety cell names the Safa medical director. The RACI puts one Accountable person on each operating row. The runbook meets the Day 2 bar. A Safa supporter starts, stops, restores, and escalates while the visiting engineer stays quiet.

Questions to defend without opening Al-Waha files:

1. Why did Safa refuse the warehouse token as staff?
2. Why did Safa keep the extra-field cancellation and refuse the closed schema?
3. What did the Safa screen pop carry, and why was the empty pop refused?
4. Which Safa clocks does a wait report have to name?
5. Why did Safa refuse a coverage map as proof of phone-only use?
6. Which five parts did the Safa drill metric name?
7. Why did Safa count the two savings lines once?
8. Who is Accountable on a Safa operating row, and what can the Safa supporter do without the visiting engineer?

Safa defense, continued. The unfinished Safa proposal quoted a workshop hope and named no denominator. The filled Safa metrics name numerator, denominator, window, clock, and source. The unfinished Safa adoption slide invented a count. The filled slide names the group, the callback channel, and the file, and holds no count. The unfinished Safa RACI named the team. The filled RACI names one Accountable person. The unfinished Safa runbook explained the zones. The filled runbook opens with the symptom and closes with a recovery check.

None of those Safa sentences ranks Al-Waha, names the Al-Waha first problem, names the Al-Waha savings pair, invents an Al-Waha survey count, or names the Al-Waha clinical-safety owner.

## 17. Review

1. What do the Palantir S-1 and the OpenAI 22 October 2026 essay add to the handover test?
2. Why is actor kind a different check from a valid token?
3. Why does FORWARD compatibility matter when a producer adds a field?
4. Why does a closed JSON Schema fail FORWARD on an added optional field?
5. What does CTI put on the screen pop, and why is an empty summary refused?
6. Why is late leave an operational event rather than an HR note?
7. Why is a wait a lag between two named milestones?
8. Why is coverage not use?
9. Why is DGA omni-channel a digital-continuity rule?
10. Why are ADKAR elements sequential but not linear?
11. Which five parts does every success metric name?
12. Why must a benefit have an owner, and why is the same impact counted once?
13. What does cluster G4 require, and why is UK Gate 4 background?
14. Why does a RACI need exactly one Accountable person per row?
15. What does a runbook at the Day 2 bar contain?
16. Which four ISO 30401 flows make a handover?
17. What can an executive state after the first page of the proposal?
18. What stays the same when Weeks 5 and 6 bring a different client?

## 18. Primary sources

Summaries only. None of these is Al-Waha evidence. Course laws stay fictional. Saudi public pages are background, not legal advice.

- Palantir S-1, 25 August 2020. https://www.sec.gov/Archives/edgar/data/1321655/000119312520230013/d904406ds1.htm
- OpenAI, "What FDE means at OpenAI," 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- NIST SP 800-63-4. https://pages.nist.gov/800-63-4/sp800-63.html
- RFC 6749. https://www.rfc-editor.org/info/rfc6749/
- NIST SP 800-53 IA-9. https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- Confluent Schema Registry compatibility. https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html
- Martin Fowler, Tolerant Reader. https://martinfowler.com/bliki/TolerantReader.html
- Cisco Webex, screen pop. https://www.webex.com/us/en/articles/screen-pop.html
- Pega Call. https://docs.pega.com/bundle/customer-service/page/customer-service/uikit-implementation/call/pega-call.html
- NICE CXone warm transfer. https://help.nicecxone.com/content/Agent/cxoneagent/handlecallsincxa.htm
- ISO 18295-1. https://www.iso.org/standard/64739.html
- HL7 FHIR R5 Appointment. https://hl7.org/fhir/R5/appointment.html
- Apache Beam programming model. https://beam.apache.org/documentation/basics/
- Kimball accumulating snapshots. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/accumulating-snapshot-fact-table/
- ITU Facts and Figures 2026. https://www.itu.int/en/ITU-D/Statistics/Pages/facts/default.aspx
- GSMA State of Mobile Internet Connectivity 2026. https://www.gsma.com/r/somic/
- WHO Europe digital-health equity, 17 March 2026. https://www.who.int/europe/news/item/17-03-2026-digital-health-equity-gaps-remain--but-solutions-are-becoming-clearer--new-report-shows
- DGA Digital Government Policies. https://dga.gov.sa/en/regulatory-documents/Digital-government-policies
- Prosci ADKAR. https://www.prosci.com/methodology/adkar
- APMG, Stephen Jenner, Understanding Project Benefits. https://apmg-international.com/article/understanding-project-benefits
- IPA benefits assurance, August 2026. https://assets.publishing.service.gov.uk/media/6a832e841f783fe89daaa40f/Guide_on_Assurance_of_Benefits_Realisation_in_Major_Projects_V2.1_August_2026.pdf
- UK Gate 4. https://www.gov.uk/government/publications/gate-review-4-readiness-for-service/gate-4-review-readiness-for-service
- PMI RACI note, 29 July 2026. https://www.pmi.org/blog/blog-posts/2026/07/27/15/54/stakeholder-management-raci
- Google SRE, being on-call. https://sre.google/sre-book/being-on-call/
- ISO 30401:2018. https://www.iso.org/standard/68683.html
- NHS clinical safety. https://digital.nhs.uk/developer/guides-and-documentation/introduction-to-healthcare-technology/clinical-safety

The morning chapter remains the lecture. The matching simulation morning is optional practice. The ranking remains in the files.
