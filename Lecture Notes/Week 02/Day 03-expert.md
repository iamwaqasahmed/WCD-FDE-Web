# Week 2 Day 03 expert companion — Tests that can fail, and an experience people can finish

This companion is the optional companion for Week 2 Day 03. Read the morning chapter first. The companion holds remaining mechanisms, primary sources, and review questions. It does not solve the simulation. It does not name the wait the clock file owns, the landing dates the lab counts, the accessibility clauses the unfinished scripts still miss, the receipt-switch name, or a planted fixture marker.

The rehearsal client remains the fictional Al-Waha Health Cluster. Nothing here is a real patient’s record or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The parallel case remains Sahil Clinic Group. Al-Waha stays a set of questions.

Use this file when you need to defend a day’s claim from a primary source: why a sleep can stay green, why a golden sentence is a weak booking grade, why a property test hunts an invariant, why a named fault is not chaos, and why communication support is a different record from consent.

## 1. Non-determinism, at handbook depth

Martin Fowler’s 2011 article remains the primary source. A test is non-deterministic when it can pass and fail with no noticeable change in code, tests, or environment. The organisational damage is larger than a wasted rerun. Once a red light might be a flicker, people rerun until green, then shrug. Fowler’s infection metaphor is exact: one ignored red light teaches the team to ignore the next.

Google’s 2016 flaky-test note records the fleet form of the same cost. A flaky result is a test that both passes and fails on the same code. When a large share of pass-to-fail transitions are flakes, build monitors wait for another cycle, and real failures hide among the noise. Day 3 adds a second failure that looks calmer. A sleeping receipt test can look stable on a quiet laptop and still be the wrong test, because stability on the wall clock is not evidence that the receipt follows the case clock.

Fowler lists five causes. The morning chapter named the four this day touches. The handbook notes below are the remaining practical form.

**Isolation.** Rebuild the starting state. Do not hope the previous test cleaned up. A journey that depends on leftover mock state from the receipt test is non-deterministic even when each test looks honest in isolation. A copied fixture is a second starting state. The packet file and the work copy will drift.

**Asynchrony.** Fowler’s preferred repairs are a callback, or polling with a configurable timeout. A bare sleep is long enough to waste time and still sometimes too short. Day 3’s receipt is a related but distinct case. The receipt is not waiting for a remote partner to finish a slow call. The receipt becomes due because a business wait on the case clock has passed. A laptop sleep is therefore the wrong synchroniser twice: it waits on the wrong clock, and it cannot see a policy change.

**Remote services.** Fowler’s remedy is a test double, plus periodic contract tests that check the double still matches the remote system’s essential structure. Day 2 already placed the SMS partner outside the private cloud. Day 3’s regression suite reads application receipt state. A live partner call on every run reintroduces latency, vendor state, and a missing double.

**Time.** “Few things are more non-deterministic than a call to the system clock.” Wrap it. Seed it. Freeze it. Move it. Fowler also recommends failing the build if production code still calls the system clock directly. The course form is the case clock.

**Resource leaks.** Day 3 does not grade a leak. The cause still belongs in the handbook, because a suite that exhausts handles or ports will flicker for a reason that looks like a product bug. If a later operations morning meets that flicker, quarantine first, then fix.

**Quarantine.** Fowler’s first move for an existing flicker is to quarantine it so the healthy suite still gives a signal, then fix it quickly. Quarantine is a temporary fence. It is a weak home for a starter sleep. The filled receipt test replaces the sleep.

Google’s 2008 note *Sleeping != Synchronization* is the companion from the other side. A test that waits a minute for a callback and then asserts is slow, and a loaded machine can still miss the callback. The repair is an event, a latch, or a notification. *Software Engineering at Google*, chapter 14, repeats the rule for larger tests: naive sleeps wait for non-deterministic action, and production timeouts should be tunable and reduced in test. Sleep remains honest when a human is watching a spinner, or when a process truly must wait on real time.

A useful defense sentence: a green sleep has proved that the laptop waited. It has not proved that the receipt follows the case clock.

## 2. Clock wrappers

Fowler’s 2005 bliki *Clock Wrapper* is the design rule in one paragraph. If code needs the current date or time, do not call the system routine directly. Put a wrapper around it that a test can override. The case clock in this rehearsal is that wrapper, made visible as a pinned time the application and the tests can set.

A clock stub has three operations a receipt test actually needs. **Seed** sets the starting case time. **Freeze** holds that time so a slow laptop cannot move the rule. **Advance** moves the case time forward so pending can become due. A test that only freezes, and never advances, cannot show the transition. A test that only sleeps has neither freeze nor advance on the clock the rule follows.

Freezegun and time-machine are Python implementations of the stub. Freezegun mocks `datetime.now`, `date.today`, and related calls. time-machine travels to a destination and can freeze or tick. Both are useful on a laptop suite whose production code still reads the process clock. They are the wrong object when the application reads a **case** clock. Patching `datetime.now` while the receipt reads a pinned case time freezes the laptop. The receipt is unmoved. The companion states the trap so a later engineer does not call that repair a pin.

Four observations make a receipt test honest.

1. At the send time, with the named fault off, the receipt is pending.
2. After the case clock advances past the wait the clock file owns, with the fault off, the receipt is due.
3. After the same advance, with the named fault on, the receipt stays pending.
4. The wait itself is read from the file that owns the rule.

A sleep that expects due at the end has collapsed those observations into one. A copied wait in the test has created a second policy. When the benefits office changes the wait overnight, the copy stays old.

Pending and due are states of the case. They are observable only while the test can read the case clock and the receipt together. That is why the integration layer exists. A unit test of the calendar cannot see the receipt. A journey of a booking cannot see the wait unless time is in that path.

The clock guide in the packet is the day’s procedure. This companion teaches the decision: wrap the clock the rule follows, pin that clock, and leave a different clock unfrozen.

## 3. Cassette handbook

A **fixture**, in Meszaros’s sense, is everything that must be in place to run a test and expect a particular outcome. pytest’s fixture is the industrial arrange phase. In an AI path, the fixture is often a recorded model reply. Recording buys a stable regression input. A live model call would make the suite depend on sampling, latency, and a vendor.

**Record-replay** is the HTTP form. VCR.py records requests and responses into a cassette on the first run. Later runs replay the cassette and make no network call. The benefits VCR names are offline work, deterministic tests, and speed. pytest-recording is the maintained pytest plugin. Its default replay mode can block unexpected network calls. A recorded model reply is a cassette for a language-model call.

VCR names four record modes. Learn them as a handbook, then return to the morning decision.

- **once.** Replay previously recorded interactions. Record new interactions if no cassette exists. Raise an error for a new request if a cassette already exists. This is VCR’s default. It keeps a regression suite from silently talking to the network.
- **none.** Replay, and raise an error for any new request. Use this when a new network call would be dangerous, or when the suite must prove it stayed offline.
- **new_episodes.** Replay known interactions, and record a request the cassette has not seen. This mode can hide a changed URI by recording a new episode beside the old one.
- **all.** Record every interaction and never replay. VCR documents this as a temporary way to force a re-record, or as a request logger. A continuous-integration job left on **all** is a live suite with extra files.

The professional act is the re-record decision. If the remote API changes, someone re-records. That re-record is named: who decided, why the old cassette was stale, what changed in the new recording, and who reviewed it. A silent re-record after a red journey can hide a breaking change behind a new fluent sentence. A rubber-stamp refresh of every cassette on every run has left the regression suite.

Three further cassette rules belong in the handbook.

1. **Matchers.** VCR matches a request to a cassette episode by method, URI, and other configured fields. A matcher that is too loose can replay the wrong reply. A matcher that is too tight can force a re-record after a harmless header change. Name the matcher in the fixture note when the suite depends on it.
2. **Secrets.** VCR warns that cassettes can capture secrets in headers. Filter authorization headers before a cassette is committed. The course form is already in the assistant-use policy: a planted marker stays out of prompts, tickets, and submitted work.
3. **Stale truth.** A cassette can be fluent and wrong. Replay buys stability. The journey still grades mock state. A cassette is input. The booking row is outcome.

Load the fixture. Keep the fixture as input. A copy in the work folder is a failed handling, even when the copied sentence looks identical.

## 4. Golden file versus semantic assert

A **golden file**, also called an approval file or a snapshot, stores an earlier output and fails when a later output differs. ApprovalTests describes the habit as taking a snapshot of the results and confirming that they have not changed. The habit is useful when the artefact is large, stable, and structured. A generated calendar table, a schema dump, or a receipt-state row can be reviewed as a diff. The test stays short.

A **semantic assert** checks meaning. It asks whether a required field is present, whether a slot is booked, whether a receipt is pending, whether a working-day count skipped a holiday. JSON Schema’s documentation already draws a neighbouring line: schema validation describes surface structure; semantic checks usually need a general-purpose language. In this course, the semantic check is state, a tool result, or a later evaluation.

The two grades fail in different ways, and a later engineer needs both failure stories.

A golden file fails on noise. A comma moves. A model chooses a synonym. A timestamp is printed in a new format. Those failures can hide a real change among cosmetic diffs, or they can train the team to approve every new snapshot. A golden file also stays green on a stable lie. Yesterday’s wrong sentence is still yesterday’s wrong sentence. Matching prose is evidence of stability. It is weak evidence of a booking.

A semantic assert fails when the meaning changed, even if the sentence stayed fluent. That is the grade a journey needs. The frameworks page already holds the course frame: a journey that greps a cheerful booking phrase is a golden-file prose test. The booking row is the semantic grade.

Use a golden file when all three are true. The artefact is structured. A human will review the diff. The meaning of a change is visible in that diff. Refuse a golden file when the artefact is fluent model prose, when wording may honestly change, or when the question is whether the world changed. Updating a golden file is a named decision, in the same family as a cassette re-record.

A schema check sits between the two. It is semantic about shape and silent about truth. An empty sentence with the required field can pass. A fluent sentence without the required field fails. Shape first. Truth later, from state or from a tool.

## 5. Hypothesis, as an invariant hunter

Hypothesis is the property-based testing library for Python. The engineer writes a test that should pass for all inputs in a described range. Hypothesis chooses the inputs, including edge cases a hand-written table often misses. When a case fails, Hypothesis shrinks the counter-example toward a smaller failing input. The default run tries 100 examples. The engineer can raise or lower that count. The morning chapter does not ask you to install Hypothesis. The companion teaches the habit so a later suite can hunt a rule the packet cases never hit.

A useful property on this engagement is an invariant.

- A weekend day never increments the working-day count.
- A holiday on the published list never increments the count.
- Adding a working day never decreases the count.
- A receipt stays pending before the wait on the case clock has elapsed.
- A receipt becomes due only after that wait, while the named fault is off.
- A replay of the same cancellation identifier does not create a second booking.

Those sentences hunt rules. They do not print the landing date of a packet case.

A weak property test becomes a packet-date printer. The engineer copies the lab’s start and count into the test and asserts the date the packet will later grade. That test has frozen one example. It has not hunted the invariant. It also tempts a shared note to publish the landing date. The lab computes the dates from the calendar file. A property test, if written, checks the rule across generated starts. Keep generated dates inside the test.

Hypothesis documentation is explicit that property-based testing is an addition to unit testing. A table of named examples still belongs in the calendar unit test. The property test sits beside that table and asks whether the rule holds when the start moves. Hypothesis also suggests looking for round-trip properties, and for parametrized tables that could become a strategy. A calendar count is a good candidate because the invariant is clearer than any one landing date.

Two Hypothesis cautions belong here. Generated dates need a known calendar, or the property will invent a civil day the policy does not recognise. A property that calls a live model is no longer a regression property. Keep generators on pure functions: calendar count, schema parse, receipt state against a pinned clock.

## 6. Schema, OpenAPI, and Pact limits

JSON Schema’s `required` keyword lists property names that must be present. An object is valid when every required name is a property of the instance. Extra properties are allowed unless the schema forbids them. A missing required property fails. OpenAPI uses schema objects to describe request and response bodies. A required field in that schema is a parse gate for the consumer.

Those tools have limits a later engineer should be able to name.

**A schema is abstract.** It describes possible shapes of a resource. It does not record the interactions a consumer actually uses. A provider can publish a large OpenAPI document and still fail the one request the assistant sends.

**OpenAPI is a provider description.** Provider contract testing asks whether a provider matches its published document. That check is useful. It still leaves unproved whether consumers call the provider correctly, and whether the provider meets consumer expectations.

**Pact is contract by example.** Pact’s introduction defines contract testing as checking an integration point by testing each application in isolation, so that the messages it sends or receives conform to a shared understanding documented in a contract. For HTTP, those messages are the request and the response. For a queue, the message is what goes on the queue. Pactflow’s writing puts the split more sharply: schemas are abstract, contracts are concrete.

**Consumer-driven contracts start from the consumer.** The assistant records the interactions it actually uses: pending, due, accept, reject. The partner or the partner double is then verified against those interactions. A field the consumer never reads can change without breaking the contract. A field the consumer requires cannot disappear unnoticed.

**None of those checks is a booking.** A required field on the model reply is a local parse gate. A partner receipt is an integration contract. A booking is a state the application records. Day 2 already taught that a consumer stores the fields the registry lists and ignores the rest. Day 3 adds the next sentence: parse gate, partner contract, and booking stay three proofs.

**Pact is a later check.** The morning suite does not install Pact. The lecture leaves Pact as a named later job so a required-field check stays in its proper place. Fowler already uses **contract tests** for the periodic check that a test double still matches the remote service. Keep the live partner out of the regression suite. Keep a contract check for the day the partner’s shape changes.

A defense sentence: a schema pass proves the application can parse the reply. It does not prove the SMS partner, the model, and the application still agree, and it does not prove a slot was booked.

## 7. Pyramid and continuous integration

Mike Cohn’s test pyramid, restated by Fowler, is a way of thinking about a balanced portfolio of automated tests. A suite should have many more low-level unit tests than high-level tests that drive a whole stack. High-level tests are slower, more brittle, and more prone to non-determinism. Fowler also names an intermediate layer that acts through a service or API, which he calls subcutaneous tests. In this morning’s language, that middle layer is the integration test.

The syllabus asks for unit, integration, and end-to-end tests. The course mapping stays the same as the morning chapter. Calendar count and reply schema are unit tests. A property test of a calendar invariant, if written, is also a unit test. The receipt path against the case clock and the clock file is the integration test. Booking, fixture, and mock state are the journey.

The pyramid is a cost and diagnosis rule. A failing unit test names a function. A failing journey names a path. Fowler’s advice is to treat a high-level failure as a missing lower-level test: reproduce the bug with a smaller test, then keep that smaller test so the bug stays dead. Day 3 still needs the journey, because a schema unit test cannot prove that a slot was booked.

An inverted pyramid, sometimes called an ice-cream cone, puts most of the suite in journeys and a thin layer of unit tests. That shape is slow, and a red journey leaves the engineer unsure which function failed. Fowler also warns against conflating end-to-end tests, UI tests, and customer-facing tests. Those are different characteristics. A journey in this course is an end-to-end path graded on state. It need not drive a browser. A usability task is a customer-facing check. It is user evidence, and it waits until the suite can fail.

Continuous integration runs the suite on every change, from a workflow file the team shares. The workflow is copied and left as the packet wrote it. The suite is the thing that changes. Continuous integration is useful only while a red light still means stop. The pyramid belongs in that workflow: unit tests first, then integration, then the journey, so a base failure is visible before a slow path runs.

Three CI failures belong in the handbook. A workflow edited to skip a red test has hidden the fault the definition of done asked the suite to catch. A workflow that re-records cassettes on every run has left the regression suite. A workflow that calls a live model has turned a regression gate into a flicker. Quarantine a known flicker if you must. Do not skip the named fault.

## 8. Agent evals that grade state

Anthropic’s January 2026 note *Demystifying evals for AI agents* is the primary source. An evaluation gives a system an input, then applies grading logic. Agents operate over many turns, call tools, and modify state. Those capabilities make them harder to evaluate. The note’s definitions are the handbook.

- A **task** is a single test with defined inputs and success criteria.
- A **trial** is one attempt. Model outputs vary between runs, so capability evals often run multiple trials.
- A **grader** scores some aspect of performance. A task can have several graders.
- A **transcript** is the complete record of a trial: outputs, tool calls, intermediate results.
- An **outcome** is the final state of the environment. A flight-booking agent might say the flight has been booked, while the outcome is whether a reservation exists in the environment’s database.
- A **harness** runs evals end to end. An **agent harness** is the system that lets a model act as an agent.

Code-based graders are fast, cheap, and objective. They include string match, binary tests, outcome verification, and tool-call verification. They are brittle to valid wording changes. That brittleness is why a golden sentence is a weak journey grade, and why outcome verification is the stronger code-based grader for a booking path. Model-based graders can score open-ended prose. They need calibration. Human graders remain the calibration source. Day 3’s journey uses a code-based outcome grade. A later Week 3 suite can add judges, after calibration.

Anthropic also separates **capability** evals from **regression** evals. A capability eval asks what the system can do well. It often starts at a low pass rate. A regression eval asks whether the system still handles the tasks it used to handle. It should sit near a full pass rate. After a capability becomes reliable, that task can graduate into the regression suite. Day 3’s suite is a regression suite. Week 3 will sample live behaviour, judges, and slices.

OpenAI’s agent-evaluation guide asks teams to inspect the trace, then turn the failure into a repeatable test. Grade the final response and the important intermediate actions. Use the same saved test records for both runs. The glossary already distinguishes trajectory from outcome. Day 3’s journey grades outcome. A later safety test may grade trajectory, for example approval before write.

A defense sentence: the model proposes, the application executes, and the test reads what the application recorded. The sentence can be loaded, cited, or displayed. The pass or fail follows the state.

## 9. Named fault versus chaos

A **named fault** is one controlled break, with an expected red light. While the switch is on, the receipt stays pending after the case clock has moved. A correct test expects pending. A test that still expects due has ignored the fault. The definition of done names the fault so a later engineer knows which red light is required. The glossary already records the distinction: a named fault is not chaos engineering.

**Chaos engineering**, as the Principles of Chaos Engineering state it, experiments on a system to build confidence that the system can withstand turbulent conditions in production. The practice follows four steps. Define steady state as a measurable output of normal behaviour. Hypothesise that the steady state will continue in both a control group and an experimental group. Introduce a real-world variable such as a crashed server, a malformed response, or a severed network. Try to disprove the hypothesis by looking for a difference in steady state.

The advanced principles prefer production traffic, continuous automation, and a minimised blast radius. Chaos verifies that the system does work under disturbance. It is a later operations practice. Day 4 will put a private-cloud URL and a health probe on the table. Chaos still waits until the suite can already fail on the break the clock file names.

The two practices answer different questions. A named fault asks whether this suite can see this specified break. Chaos asks which unknown weakness appears when the running system is disturbed. A definition of done that requires a red light under a named fault cannot be satisfied by an unnamed random delay. A chaos experiment during an afternoon demo can hide whether the named fault still works.

Google’s launch-checklist habit is the operations companion: a service is ready when named checks pass. NIST AI RMF Measure asks for documented test sets, metrics, and tools. The demo pair — ordinary path passes, fault path fails — is the shape of the morning’s evidence.

A defense sentence: show the red light under the named fault. Leave random delay for a later experiment with a named blast radius.

## 10. ISO 9241-11, task completion, and false completion

ISO 9241-11:2018 defines usability as the extent to which a system, product, or service can be used by specified users to achieve specified goals with effectiveness, efficiency, and satisfaction in a specified context of use. The standard was confirmed current in 2023. Usability is an outcome of use. It is not merely an attribute of a product, although product attributes can contribute.

Effectiveness is accuracy and completeness with which users achieve specified goals. Efficiency is resources used in relation to the results achieved. Satisfaction is the extent to which physical, cognitive, and emotional responses meet needs and expectations. The context of use is the users, the goals and tasks, the resources, and the environment.

“The portal is usable” is a weak sentence. “A patient can finish the short status task, and a caregiver can finish the caregiver task, in the context those people actually have” is an ISO 9241-11 sentence. A staff member who knows the portal is a different specified user. A staff walkthrough measures a different context of use.

ISO 9241-11 also says usability matters for the widest range of capabilities, and for minimising use errors and their consequences. A wrong reminder is a use error with a large consequence. A caregiver who cannot finish the status task calls a phone line that rarely answers. ISO 9241-210:2019 is the companion process standard. Today’s honest measure is finishable or unfinished. Efficiency and satisfaction can wait if the day’s table does not ask for them.

GOV.UK’s usability-benchmarking guidance asks three questions of each task: whether the user completed it successfully, how long it took, and whether they abandoned it or thought they had completed it successfully when they had not. That third case is **false completion**. After each task, the guidance also asks how confident the person is that they got the right answer. Confidence is a clue. The state is the grade.

False completion has a quiet trail. The person does not call, because they believe the work is done. A confirmation-looking screen, a fluent “you are all set,” or a status line that never changed can all produce that belief. Effectiveness requires accuracy and completeness. A believed success with an unmet goal is unfinished work. The usability note records false completion as unfinished, and it records what the person believed beside what the state showed.

NIST’s ARIA evaluation-planning manual treats user testing as a Measure technique: recruit human testers, give instructions, observe interaction in the intended context of use. Model testing with fixed prompts is a different technique. The suite is automated measurement. The two tasks are user measurement.

## 11. WCAG 2.2, including status messages

The packet’s access standard remains the rule in force. W3C WCAG 2.2 is the public companion. Finishing two scripts is a usability check. A WCAG audit is a larger later job. The morning chapter named the criteria that match the bar. The handbook notes below are the remaining distinctions.

**1.4.1 Use of Color.** Colour is not the only visual means of conveying information, indicating an action, prompting a response, or distinguishing an element. A green button with no name is a weak control.

**4.1.2 Name, Role, Value.** User-interface components have a name and role that can be programmatically determined. Assistive technology needs that name.

**4.1.3 Status Messages.** In content implemented using markup languages, status messages can be programmatically determined through role or properties such that they can be presented to the user by assistive technologies without receiving focus. A status message provides information on the success or results of an action, the waiting state of an application, the progress of a process, or the existence of errors, and it is not delivered via a change of context. Changes of context already take focus, so they sit outside this criterion.

WCAG’s understanding page gives the practical examples. After a search, “5 results returned” can be a status message. The list of results themselves is not. After a failed input, “Invalid entry” can be a status message. After a submit, “Your form was successfully submitted” can be a status message. A busy icon can be announced as “application busy.” When a wait ends, the disappearance of “waiting” may itself be status information, and a non-visible “system available” message can carry that fact.

For this morning, a referral status line that updates in place, a “still checking” wait, and a short error after a failed lookup are status messages. A silent update, or a colour-only change, leaves a screen-reader user without the result. False completion and 4.1.3 often travel together: a silent status change can leave both a sighted user and a screen-reader user without the result.

**2.4.6, 3.3.2, 2.5.3, 2.4.4, and 3.1.5** remain the companions to headings, labels, visible names, link purpose, and reading level. The lab reads which clauses the unfinished scripts still miss. This companion leaves those clause answers in the packet.

A defense sentence: a finishable status task names the control, announces the result, and leaves the person with one next step.

## 12. Health literacy, the Accessible Information Standard, and proxy use

WHO’s current health-literacy definition is organisational as well as personal. Health literacy is mediated by organisational structures and resources that enable people to access, understand, appraise, and use information and services for themselves and those around them. Information providers should enable access to trustworthy information in a form that is understandable and actionable. A status line a patient cannot act on is unfinished work.

NHS England treats the same problem as a systems issue. The NHS Health Literacy Toolkit names carers and families as readers. The NHS *How we write* page asks for short words, short sentences, short paragraphs, and active voice. GOV.UK asks teams to test with actual users, write in the user’s language, and include people who need support. ISO 24495-1:2023 is the plain-language companion: readers can find, understand, and use the information they need.

**Low-literacy self-access** is the patient using the portal for themselves. The specified user is the patient. The specified goal is to learn where the referral is and what to do next. The context of use is a short message on a phone, read by a person who will not parse a staff paragraph.

**Caregiver or proxy use** is a different specified user. The case language already defines consent and delegation: a guardian or a caregiver may act for a patient, with a scope and an end date. A proxy is the public records name for someone acting for the patient. Caregivers are ordinary users. Families share phones. A caregiver task is finished only when the caregiver can finish it, inside consent already in force. A finished patient self-access path leaves the proxy path still to be shown.

NHS England’s **Accessible Information Standard** is public UK background. It sets out how providers should ensure that disabled people, and people with impairments or sensory loss, can access and understand information and receive the communication support they need. The six steps are identify, record, flag, share, meet, and review those needs. The scope includes patients and also carers and family members who themselves have information or communication support needs. Easy read, large print, a British Sign Language interpreter, and a longer appointment are examples of communication support. The packet’s access standard remains the rule in force for this rehearsal.

Communication support is distinct from consent. A patient may need large print, or a reader, and still be the person acting. A caregiver may have consent to act and still need a communication format of their own. A daughter who reads a status line aloud is providing communication support. That act does not, by itself, create authorisation to book, to change a record, or to receive information the cluster has not released.

HL7 FHIR models neighbouring splits. RelatedPerson is a person involved in a patient’s care, distinct from the person receiving care. A relationship code records who the person is to the patient. Consent records choices, the actor, the permitted actions, and the period. A communication-support need is a third record: how the person receives information. A daughter who called is a RelatedPerson fact. The portal still needs the consent the cluster already requires before the caregiver path is open. The portal still needs to meet a recorded communication need if the person cannot use the default format.

Keep the healthcare rule. Health literacy here is operational. Emergency wording still goes to a human. The notes give no care protocol, no diagnosis, and no triage advice.

## 13. How to defend the day

A later reader should be able to hear these sentences without opening the simulation files.

The receipt follows the case clock. The test pins and advances that clock. A laptop sleep tests the laptop. A laptop-clock freeze tests the wrong clock when the rule follows the case clock.

The journey loads the fixture and grades state. A golden sentence is a prose snapshot. A semantic assert reads the booking row.

A property test hunts an invariant. The lab counts the packet dates.

This morning’s suite is a regression suite. A capability eval waits for a later week.

The schema is a parse gate. A partner contract is a later check. A booking is state.

The pyramid gives each layer a job. Continuous integration leaves the workflow as copied.

The named fault turns the suite red. Chaos is a different practice.

Self-access and proxy use are two specified users. False completion is unfinished. A status message can be announced without taking focus. Communication support is distinct from consent.

## 14. Review questions

1. Why can a sleeping receipt test look stable and still be the wrong test?
2. What three operations does a clock stub need before a receipt test can show pending, due, and the named fault?
3. Why is patching the laptop clock a weak repair when the application reads a case clock?
4. What does VCR’s **once** mode refuse, and why is a continuous-integration job on **all** a live suite?
5. When is a golden file an honest grade, and when is a semantic assert required?
6. Which calendar invariant should a property test hunt, and why should it leave packet dates to the lab?
7. What can OpenAPI prove that Pact still has to prove separately?
8. Why does a high-level journey failure also imply a missing lower-level test?
9. What does Anthropic mean by outcome, and why is a transcript a weak booking grade?
10. Why is a named fault a ship gate, and why is chaos a later practice?
11. How would you detect false completion after a status task?
12. What does WCAG 2.2 4.1.3 require of a status line that updates in place?
13. Why is a daughter reading a status line aloud not itself consent?
14. Why are self-access and proxy use two specified users?
15. Which evidence belongs to a regression suite, and which evidence belongs to a capability eval?

## 15. Further reading

Public sources are summarized here. Open the primary pages when you need the standard itself. The packet remains the rule in force for clocks, calendars, and access clauses. Course laws stay fictional. Nothing here is legal advice.

- Fowler, *Eradicating Non-Determinism in Tests*: https://martinfowler.com/articles/nonDeterminism.html
- Fowler, *Clock Wrapper*: https://martinfowler.com/bliki/ClockWrapper.html
- Fowler, *Test Pyramid*: https://martinfowler.com/bliki/TestPyramid.html
- Google, *Sleeping != Synchronization*: https://testing.googleblog.com/2008/08/tott-sleeping-synchronization.html
- *Software Engineering at Google*, chapter 14: https://abseil.io/resources/swe-book/html/ch14.html
- Google, *Flaky Tests at Google*: https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html
- Freezegun: https://github.com/spulec/freezegun
- time-machine: https://time-machine.readthedocs.io/en/latest/
- VCR.py usage and record modes: https://vcrpy.readthedocs.io/en/latest/usage.html
- pytest-recording: https://github.com/kiwicom/pytest-recording
- ApprovalTests: https://approvaltests.com/
- Hypothesis introduction: https://hypothesis.readthedocs.io/en/latest/tutorial/introduction.html
- Pact introduction: https://docs.pact.io/
- Pactflow, schemas are not contracts: https://pactflow.io/blog/schemas-are-not-contracts/
- JSON Schema `required`: https://json-schema.org/understanding-json-schema/reference/object
- OpenAPI 3.1.2: https://spec.openapis.org/oas/v3.1.2.html
- Anthropic, *Demystifying evals for AI agents*: https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- OpenAI, evaluate agent workflows: https://developers.openai.com/api/docs/guides/agent-evals
- Principles of Chaos Engineering: https://principlesofchaos.org/
- ISO 9241-11:2018: https://www.iso.org/standard/63500.html
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WCAG 4.1.3 Status Messages: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- GOV.UK usability benchmarking: https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service
- WHO health literacy: https://www.who.int/news-room/fact-sheets/detail/health-literacy
- NHS Accessible Information Standard: https://www.england.nhs.uk/accessible-information-standard/
- NHS AIS requirements: https://www.england.nhs.uk/long-read/accessible-information-standard-requirements-dapb1605/
- FHIR RelatedPerson R5: https://www.hl7.org/fhir/relatedperson.html
- FHIR Consent R5: https://hl7.org/fhir/consent.html
- NIST ARIA evaluation planning: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.200-3.pdf

Return to the morning chapter’s transfer prompt when you want a check against your own organisation. Keep patient data, secrets, and internal hostnames out of any shared prompt.
