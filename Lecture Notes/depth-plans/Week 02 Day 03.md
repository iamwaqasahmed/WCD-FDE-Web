# Day plan: Week 2 Day 3 — clocks, fixtures, and tests that can fail

This plan is research for `Lecture Notes/Week 02/Day 03.md`. No files were edited. The lecture is read before the lab. The packet holds the day’s discoveries. This plan therefore teaches professional depth and names what the chapter must keep unnamed.

**Spoiler fence for this plan.** The reminder interval in the clock file, the landing dates of the calendar cases, and the clause-by-clause answers for the unfinished scripts stay out. The plan refers to those objects as “the interval the clock file owns,” “the dates the lab counts,” and “the clauses the access standard in force names.”

---

## 1. Score of the current chapter

**Overall: 74 / 100.** The chapter already does the job a pre-lab lecture must do. It has the fifteen-part spine, a parallel case, decision rules, refusals, an artifact bar, and a spoiler-safe Al-Waha section. A student can read it in the morning and still discover the packet. The remaining gap is professional depth: the chapter names the course objects and leaves the industrial sources unnamed, uncited, and in several places thinner than the decision requires.

| Axis | Score | What is already true | What still fails the depth rule |
| --- | --- | --- | --- |
| Spine and writing standard | 15 / 15 | All fifteen headings are present. Voice is practitioner English. Healthcare stays operational. | None on anatomy. |
| Decision teaching | 13 / 15 | Pin the clock, load the fixture, grade state, name the fault, sequence the suite, finish the two tasks. Each refusal has evidence that would change it. | Several heuristics stay slogans. The chapter does not yet show *why* a sleep can stay green after a policy change, or *why* a schema pass is a parse gate. |
| Spoiler safety | 14 / 15 | Interval, landing dates, and clause ids stay unnamed. Al-Waha appears as questions. | The chapter is safe. The risk is a rewrite that “helpfully” copies Student_Copy. |
| Testing depth | 11 / 20 | Case clock versus wall clock, fixture as input, schema as shape, journey on state, CI left unedited. | Fowler’s five causes of non-determinism, clock wrappers, record-replay, Pact versus schema, and the integration-test layer the syllabus names are missing. |
| Usability depth | 8 / 15 | Actor, short words, named control, one next step, caregiver as ordinary user, staff walkthrough refused. | ISO 9241-11, WCAG numbered criteria, NHS and WHO health literacy, and caregiver consent versus relationship are missing. |
| Citations | 4 / 10 | Further reading names Google SRE, OpenAPI, JSON Schema, GOV.UK, WCAG, NIST, Anthropic, and OpenAI. `sources.md` already lists Fowler and Pact. | No URLs. Fowler, Pact, ISO 9241-11, NHS, WHO, and the Scrum definition of done are absent from the chapter. |
| Continuity and syllabus | 9 / 10 | Day 2 feeds, Day 4 deploy, Week 1 calendar, zones, clinical handoff. | Syllabus Day 3 asks for unit, integration, and end-to-end tests. The chapter names unit and journey and leaves integration implicit. |

Word count of the current chapter is **5,894**. That sits inside the writing-standard band of 4,000 to 6,500. Day 2 is 6,487. Day 4 is 6,496. A rewrite that adds professional sources should land near **6,200 to 6,500**, not above the band. Depth comes from sharper decisions, named sources, and URLs. It does not come from turning the lecture into a second lab.

The competency under load is evaluation with evidence. The current chapter already states that a journey trusts system state and that an average hiding a broken receipt is a weak ship decision. The rewrite should keep that sentence and give it industrial backing.

---

## 2. What this morning is, and what it is not

Week 2 Day 2 wired the assistant to feeds. Referrals and cancellations arrived from cluster systems. A mart wait stayed a claim. An SMS receipt, on that day, was the partner’s accept or reject. Day 3 exists because a worker that can consume an event can still ship a reminder path that nobody can test honestly.

The syllabus places **testing fundamentals** on this morning: unit, integration, and end-to-end tests for the application and the workflow, plus a check that the experience is usable before deployment. The engagement lifecycle names the movement as tests that can fail, a receipt that follows the case clock, and users who will not read a paragraph.

The student background, already public before the lab chapters, says: the SMS receipt follows the case clock; access clauses and usability scripts arrive; the student leaves with a suite that goes red when the receipt switch is on, and with the two foundation tasks finished; booking from chat still waits.

The lecture may use those public facts. It may not print the interval, the calendar landing dates, the clause ids, the mapping of clauses onto scripts, lab commands, paste blocks, or check strings.

Day 4 needs this morning. A private-cloud URL and a health probe cannot rescue a receipt that follows the wrong clock. Operations will inherit whatever the suite blessed. If the suite slept, operations will discover the policy change from a patient complaint.

---

## 3. Spoiler register

Keep these objects unnamed in the lecture, in slides, and in any rewrite of this chapter.

| Object | Why it is a spoiler | Safe lecture language |
| --- | --- | --- |
| The reminder interval / delay | The clock file owns the number. A lecture that types it creates a second copy of the rule. | “The interval lives in the file that owns the rule. The test reads that file.” |
| Calendar landing dates | The lab counts working days from the business-calendar file. Inventing a due date skips the count. | “The packet gives a start and a count. The lab computes the landing date.” |
| Accessibility-clause answers | Which clause each unfinished script still misses, and the ids themselves as lab answers, belong to the packet. | “The access standard in force names the clauses. The lab reads which clauses the unfinished scripts still miss.” |
| Fault / switch identifier as a gold string | The definition of done names the fault the clock file names. The lecture can say “named fault” and “switch.” | “The definition of done names the fault so a later engineer knows which red light is required.” |
| Fixture watermark text | A planted marker stays in the packet. Printing it trains the student to paste it. | “A planted marker in a fixture stays in the fixture.” |
| Lab commands, paste blocks, check strings | Writing standard. | Point to `Student_Copy`. |
| Later-day facts | Day 4 deploy, hash, probe. | “Tomorrow the assistant needs a private-cloud URL, a health probe, and a named model hash.” |

Student_Copy later publishes several of these facts. That does not license the lecture to publish them. The lecture is read first. A student who has not opened the packet must still be able to discover the day’s constraints.

The writing-standard example for this book is already explicit: Day 3 must not answer the working-day question. The current chapter obeys that. A rewrite must keep obeying it.

---

## 4. Research synthesis: Fowler, non-determinism, and pinned clocks

### 4.1 Why a green suite can be worthless

Martin Fowler’s 2011 article *Eradicating Non-Determinism in Tests* is the primary source `sources.md` already names. A test is non-deterministic when it passes sometimes and fails sometimes with no noticeable change in code, tests, or environment. The damage is larger than a wasted rerun. When a regression test goes red, the engineer no longer knows whether a bug arrived or the test merely flickered. Once people shrug at a red light, the suite has stopped being a bug detector. Fowler’s point for this morning is sharper than flakiness. A suite that **cannot** go red is the same failure in the other direction. The Sahil vignette is that failure: the sleep finished, the receipt looked due, and the suite stayed green after the policy changed.

Fowler lists five common causes: lack of isolation, asynchronous behaviour, remote services, time, and resource leaks. Day 3 touches the first four.

**Isolation.** Tests need a well-known starting state. A journey that copies a fixture into the work folder, or that leaves mock state from a previous run, has lost isolation. Fowler prefers rebuilding the starting state over hoping the previous test cleaned up. The course form of that habit is: load the packet fixture, read the mock, leave the packet file where it is.

**Asynchronous behaviour.** The common mistake is a bare sleep: make the call, wait a while, read the response. Fowler’s two bites are cost and false failure. The sleep is long enough to waste time, and still sometimes too short. His rule is to refuse bare sleeps and to use a callback or polling with a timeout that is configurable. Day 3’s receipt is a related but distinct case. The receipt is not waiting for a remote partner to finish a slow call. The receipt becomes due because a business interval on the **case clock** has passed. A sleep on the laptop is therefore the wrong synchronisation primitive twice: it waits on the wrong clock, and it cannot see a policy change.

**Remote services.** Live partners make tests slow and non-deterministic. Fowler’s remedy is a test double, plus periodic **contract tests** that check the double still matches the remote system’s essential structure. Day 2 already taught that an SMS partner sits outside the private cloud. Day 3’s receipt test should not call the live partner. It should read the application’s receipt state after the case clock has moved. A later contract test against the partner is a different job, and it is not this morning’s suite.

**Time.** “Few things are more non-deterministic than a call to the system clock.” Fowler’s rule is to wrap the system clock so a test can seed it, freeze it, and move it. A clock stub set to a particular time, and frozen there, lets the test synchronise its data to that seed. He also recommends failing the build if production code still calls the system clock directly. The course form is the case clock: pin it, advance it, and keep the wall clock out of the receipt test.

**Quarantine.** If a non-deterministic test already exists, Fowler’s first move is to quarantine it so the healthy suite still gives a signal, then fix it quickly. Day 3’s starter sleep is not a candidate for quarantine. It is the old path. The filled test replaces it.

### 4.2 Clock wrapper as a design object

Fowler’s 2005 bliki *Clock Wrapper* is the shorter form of the same rule: if code needs the current date or time, do not call the system routine directly. Put a wrapper around it that a test can override. The case clock in this rehearsal is that wrapper, made visible as a pinned time the application and the tests can set.

Three professional advantages follow, and the current chapter already names them. The test is fast, because it does not wait. The test is stable, because a slow laptop does not change the result. The test can see a policy change, because the interval and the clock are inputs the test can set. A sleep sees none of those inputs.

A fourth advantage belongs in the rewrite. A pinned clock makes **pending** and **due** observable as states of the case, not as guesses about elapsed laptop time. The test can read pending at the send time, advance the pinned time, and read due only while the named fault is off. That sequence is the receipt test. A sleep that expects due at the end has collapsed three observations into one.

### 4.3 Sleep is not synchronisation

Google’s testing writing makes the same point from the other side. The 2008 Testing Blog note *Sleeping != Synchronization* shows a test that waits a minute for a callback and then asserts. The wait makes the test slow, and a loaded machine can still miss the callback. The repair is explicit control: an event, a latch, or a notification. *Software Engineering at Google*, chapter 14, repeats the rule for larger tests: naive sleeps wait for non-deterministic action; sleeps and timeouts start failing when the fleet is overloaded; production timeouts should be tunable and reduced in test.

Google’s flaky-test notes add the organisational cost. A flaky result is a test that both passes and fails on the same code. Once a large share of pass-to-fail transitions are flakes, build monitors wait for another cycle, and real failures hide among the noise. Day 3’s sleeping receipt test can look stable on a quiet laptop and still be the wrong test, because stability on the wall clock is not evidence that the receipt follows the case clock.

The lecture should keep one distinction clear. Sleep can still be honest when a human is watching a spinner, or when a process truly must wait on real time. It is a weak control for a business rule the application itself defines.

### 4.4 Industrial clock pins, without turning the lecture into a library tour

Python tests commonly pin time with Freezegun or time-machine. Freezegun mocks `datetime.now`, `date.today`, and related calls so a test can freeze a date. time-machine travels to a destination and can freeze or tick. Both are implementations of Fowler’s clock stub. The rehearsal’s case clock is the same idea at application level: the receipt logic reads a pinned case time, and the test advances that time.

The lecture should not teach Freezegun, time-machine, or `PUT /clock`. The clock guide in the packet is the day’s procedure. The lecture teaches the decision: pin the clock the rule follows.

A related trap belongs in the rewrite. Freezing the laptop clock is still the wrong object if the application reads a **case** clock. A test that patches `datetime.now` while the receipt reads a pinned case time has frozen the wrong clock. The receipt follows the case clock. The test advances the case clock.

### 4.5 Policy inputs are not constants in the test

Fowler’s time section also warns that test data ages. When seeds move, move only the seeds, so a failure means the time movement. Day 3 has a sharper form of that warning. The interval is a policy input. A number typed into a test is a second copy of the rule. When the benefits office changes the interval overnight, the copy stays old. The test then proves yesterday’s policy.

The lecture already says: read the interval from the file that owns it. The rewrite should add the professional name for that habit. Configuration that a test copies becomes a hidden constant. The file that owns the rule is the system of record for the interval, in the same sense that Week 1 taught a number on a slide is not the system of record for a wait.

### 4.6 Named fault as proof the suite can fail

A named fault that holds the receipt pending after the case clock has moved is a controlled break. While the fault is on, a correct test expects pending. A test that still expects due has ignored the fault. The definition of done names the fault so a later engineer knows which red light is required.

This is the course form of a ship gate. Google’s launch checklist asks what happens when a dependency dies. NIST AI RMF Measure asks for documented test sets, metrics, and tools, and for evaluation under conditions similar to deployment. A suite that stays green under the named fault has not tested the fault. The demo pair — ordinary path passes, fault path fails — is the shape of the morning’s evidence. The lecture may describe that shape. It should not print the demo’s check strings as if they were the lesson.

---

## 5. Research synthesis: fixtures and record-replay

### 5.1 What a fixture is

Gerard Meszaros, in *xUnit Test Patterns*, defines a test fixture as everything that must be in place to run a test and expect a particular outcome: the preconditions of the test. Fixture setup is the first phase of the four-phase test. pytest’s documentation uses the same idea in industrial form: a fixture provides a defined, reliable, consistent context, such as a database in a known state or a dataset. The test requests the fixture. The fixture is arrange, not the grade.

The current chapter already says a fixture is controlled input, and that a recorded model reply is a fixture. The rewrite should add Meszaros’s sentence in course language: the fixture is the before-state. The journey loads it so the path still sees a model reply. The journey does not treat the fixture as the outcome.

### 5.2 Record-replay

VCR.py is the common record-replay tool for HTTP. On the first run it records requests and responses into a cassette. Later runs replay the cassette and make no network call. The benefits VCR names are the benefits Day 3 needs: offline work, deterministic tests, and speed. If the remote API changes, the cassette is re-recorded. pytest-recording is the maintained pytest plugin; its default replay mode can block unexpected network calls.

A recorded model reply is a cassette for a language-model call. A live model call would make the suite depend on sampling, latency, and a vendor. Recording the reply keeps the journey stable. The recorded sentence is evidence of what the model said. It is weak evidence of a booking.

Three handling rules follow, and the current chapter already holds the first two.

1. **Load the fixture. Keep the fixture as input.** A journey that copies the recorded reply into the work tree has created a second, unmarked source.
2. **A planted marker stays in the fixture.** A copy of the fixture in the work folder is a failed handling, even when the copied sentence looks identical.
3. **Replay is not truth.** A cassette can be stale. A recorded reply can be fluent and wrong. The journey still grades the mock state.

VCR also warns that cassettes can capture secrets in headers. The course form of that warning is already in the assistant-use policy: the watermark stays out of prompts, tickets, and submitted work. The lecture can say that a fixture is controlled input and a possible leak path. It should not print the marker.

### 5.3 Fixture versus mock state versus sentence

Hold three objects apart.

| Object | What it is | What it can prove | What it cannot prove |
| --- | --- | --- | --- |
| Fixture sentence | Recorded model reply | The path saw a model reply of this shape and this text | That a slot was booked |
| Schema result | Required fields present | The application can parse the reply | That the sentence is true |
| Mock / system state | Recorded outcome of the application path | Whether the slot was booked, held, pending, or due | That the model’s prose was kind |

Week 1 already taught that a tool result beats a fluent sentence. The journey is the test form of that rule. Anthropic’s January 2026 note *Demystifying evals for AI agents* uses the same split in industrial language. A **transcript** is the complete record of a trial: outputs, tool calls, intermediate results. An **outcome** is the final state of the environment. Their example is exact for this course: a flight-booking agent might say the flight has been booked, while the outcome is whether a reservation exists in the environment’s database.

OpenAI’s agent-evaluation guide makes the operational version: inspect the trace to see where behaviour diverged, then turn the failure into a repeatable test. Grade the final response and the important intermediate actions. Use the same saved test records for both runs.

The current chapter already says a journey that greps the sentence for a cheerful word is a prose test. The rewrite should cite the transcript-versus-outcome split, then return to course words: the model proposes, the application executes, the test reads what the application recorded.

### 5.4 Live model calls do not belong in this morning’s suite

NIST AI RMF Measure 2.1 asks teams to document test sets, metrics, and tools. A live model call is a poor regression fixture: the same prompt can yield a different sentence. Anthropic notes that model outputs vary between runs, which is why agent evals often run multiple trials. Day 3’s journey is a regression test, not a capability eval. The recorded fixture is the right input. A later evaluation suite, in Week 3, can sample live behaviour. This morning’s suite must be rerunnable by an engineer who did not write it.

---

## 6. Research synthesis: schema, contract, and Pact

### 6.1 Schema is a parse gate

JSON Schema’s `required` keyword lists property names that must be present. An object is valid when every required name is a property of the instance. Extra properties are allowed unless the schema forbids them. A missing required property fails. OpenAPI uses schema objects to describe request and response bodies. A required field in that schema is a parse gate for the consumer.

The current chapter already teaches the course form. A short intent field is the kind of field a schema check can require. An empty sentence can still carry an intent. A long sentence can omit it. Schema checks are unit tests: one function, one expected result. They answer whether the application can parse the reply. They leave booking, receipt time, and clinical safety to other tests.

Structured output is a contract with the parser. It is a weak contract with the world. A reply can be well-shaped and still cite the wrong system, book without approval, or tell a caregiver the wrong next step.

### 6.2 Schema testing is not contract testing

Pact’s introduction draws the line the rewrite needs. Contract testing checks an integration point by testing each application in isolation, so that the messages it sends or receives conform to a shared understanding documented in a contract. For HTTP, those messages are the request and the response. For a queue, the message is what goes on the queue.

A schema or OpenAPI document is a static artefact that describes possible states of a resource. A Pact contract is “contract by example”: a collection of concrete request/response pairs. Pactflow’s writing puts it more sharply: schemas are abstract, contracts are concrete. A schema test asserts that one system is compatible with a schema at a point in time. A contract test asserts that two systems can communicate by agreeing on interactions and providing concrete examples.

Pact also distinguishes consumer-driven contract testing from provider contract testing. Provider contract testing asks whether a provider matches its published OpenAPI document. That is useful, and it does not prove that consumers call the provider correctly, or that the provider meets consumer expectations.

Day 3’s reply-schema test is a **schema** test. It is the right small unit test. It is not a Pact suite, and the lecture should not ask the student to install Pact. The lecture should name the distinction so a later engineer does not treat a required-field check as proof that the SMS partner, the model, and the application still agree.

### 6.3 Where Pact would sit in this engagement

The SMS partner is a provider. The assistant is a consumer of receipt states: pending, due, accept, reject. A Pact-style contract would record the interactions the assistant actually uses, then verify the partner or the partner double against those interactions. Day 2 already taught that a consumer stores the fields the registry lists and ignores the rest. Day 3 can add: a required field on the model reply is a local parse gate; a partner receipt is an integration contract; neither one is a booking.

Fowler’s *nonDeterminism* article already uses the phrase **contract tests** for the periodic check that a test double still matches the remote service. That is the same family. The lecture can say: keep the live partner out of the regression suite; keep a contract check for the day the partner’s shape changes.

### 6.4 Integration tests, as the syllabus names them

The syllabus asks for unit, integration, and end-to-end tests. The current chapter maps calendar and reply to unit tests, and the journey to end-to-end. Integration is the missing named layer.

A useful course mapping, without inventing lab files:

- **Unit.** Calendar count. Reply schema. One function, one expected result.
- **Integration.** Receipt path against the case clock and the clock file: pending, due, and the named fault. The application talks to its clock and its receipt rule. The live SMS partner stays out.
- **End-to-end / journey.** Booking path, fixture loaded, grade on mock state.

A suite that has only unit tests can miss a path that never writes state. A suite that has only a journey can miss a calendar rule the journey never hits. An integration test that still sleeps has failed the receipt rule even if the unit tests are honest.

---

## 7. Research synthesis: journey tests on state

### 7.1 What makes the journey an AI test in this course

The model is in the path, as a fixture. The grade is on the world the application left behind. If the mock says the slot is unbooked, the journey fails, even when the sentence says the visit is booked.

Anthropic’s outcome definition is the public companion: the agent’s sentence is transcript; the reservation row is outcome. The course already has the frame **tool result beats a fluent sentence**. Day 3 is the first morning that frame becomes a test.

### 7.2 Trajectory versus outcome

The glossary already distinguishes trajectory from outcome. Trajectory is the path of tool calls, arguments, and approvals. Outcome is the final state of the world. Day 3’s journey grades outcome. A later safety test may grade trajectory, for example approval before write. The lecture should keep that distinction so a student does not add a prose check “for safety” and call it a journey.

### 7.3 Isolation of the journey

Fowler’s isolation rule applies with extra force to a journey. The journey needs a known mock state, a known fixture, and a known clock if time is in the path. A journey that depends on leftover state from the receipt test is non-deterministic. A journey that copies the fixture into the work folder has changed the input the packet issued.

### 7.4 What the journey may still do with the sentence

The sentence can be loaded, cited, or displayed. The pass or fail follows the state. Loading the fixture is required, because the path must still see a model reply. Grading the sentence is the failure mode.

---

## 8. Research synthesis: business calendar, without landing dates

Week 1 already published the cluster week: Sunday to Thursday working, Friday and Saturday weekend, holidays on a published list. The SLA clock counts working days. Day 3’s calendar function is a unit-test subject. The test reads the same calendar document the application reads.

A starter that still counts a weekend day, or that ignores the holiday list, will disagree with the policy. The lecture leaves the landing dates of particular cases to the lab. Inventing a due date here would skip the count the packet asks the student to make.

Hijri dates appear in some source systems. Convert them. Sorting a Hijri date as text against a Gregorian date is a known failure. Today’s graded calendar work follows the business-calendar file the packet names. A Hijri note is a later reading. The checks do not grade it.

ISO 8601 is Gregorian. A date string is not a civil day until the calendar is known. That sentence already lives in `sources.md`. Day 3 can reuse it in one line, then return to the business-calendar file.

The rewrite must not compute Al-Waha’s due dates, and it must not print the start dates of the packet cases as if they were answers.

---

## 9. Research synthesis: definition of done

### 9.1 Scrum’s formal meaning

The 2020 Scrum Guide defines the Definition of Done as a formal description of the state of the Increment when it meets the quality measures required for the product. It is the commitment for the Increment. Work cannot be considered part of an Increment unless it meets the Definition of Done. If an item does not meet it, it cannot be released or presented at the Sprint Review. If the organisation has a standard, teams follow it as a minimum. If several teams work on one product, they share one Definition of Done.

Scrum.org’s companion page adds the practical reading: Done is the set of ingredients that make an increment complete. Examples for a health-focused application include testing completed, known defects handled, review completed, and compliance standards met.

Day 3 is not a Scrum certification morning. The lecture can still use the professional meaning. A definition of done is a short list that says when the day’s work may be called finished. A wish that “quality is high” is a weak list. An increment that cannot be shown to a later reader is unfinished.

### 9.2 What this morning’s list must be able to enforce

The current artifact standard is already strong. The rewrite should keep it and add the Scrum transparency point: the list exists so that everyone inspecting the work has the same basis for saying done.

Must contain, in course language:

- The suite that must pass while named faults are off.
- The named fault that must turn the suite red while it is on.
- The clock the receipt follows.
- The schema field the reply must carry.
- The journey rule: state is the grade.
- The calendar rule the unit test enforces.
- The usability tasks that must be finishable, with their actors.
- What sits under Later, including sign-off that waits on the suite.
- Non-goals, such as a booking path that still waits or a later usability layer.

Must not claim:

- That a green sleep is evidence the receipt follows the case clock.
- That a fluent sentence is a booking.
- That a staff walkthrough is patient or caregiver evidence.
- That a fault the suite cannot see is covered.
- That a due date was measured when it was copied from a lecture or a wish.

### 9.3 Sprint order

The sprint sequences the suite before usability sign-off. A task walkthrough on a path the suite has not yet made honest will bless a broken receipt. Usability sign-off can sit under Later when the sprint says the suite comes first. A later item is still named. An unnamed later item becomes a forgotten item.

Google’s production-readiness writing is the operations companion: a service is ready when named checks pass, not when a demo URL answers. Day 4 will make that concrete. Day 3 makes the suite the first of those checks.

### 9.4 Continuous integration as the shared runner

Continuous integration is the habit of running the suite on every change, from a workflow file the team shares. The workflow is copied and left as the packet wrote it. The suite is the thing that changes. A workflow edited to skip a red test has hidden the fault the definition of done asked the suite to catch.

Fowler’s infection metaphor belongs here. One ignored red light teaches the team to ignore the next. CI is useful only while a red light still means stop.

---

## 10. Research synthesis: ISO 9241-11, WCAG, health literacy, caregiver tasks

### 10.1 ISO 9241-11: usability is an outcome of use

ISO 9241-11:2018 defines usability as the extent to which a system, product, or service can be used by **specified users** to achieve **specified goals** with **effectiveness, efficiency, and satisfaction** in a **specified context of use**. The standard was confirmed current in 2023. ISO’s abstract is explicit: usability is an outcome of use. It is not merely an attribute of a product, although product attributes can contribute.

The three outcome measures:

- **Effectiveness.** Accuracy and completeness with which users achieve specified goals.
- **Efficiency.** Resources used in relation to the results achieved. Time, human effort, cost, and materials.
- **Satisfaction.** The extent to which physical, cognitive, and emotional responses meet needs and expectations.

The context of use is the users, the goals and tasks, the resources, and the environment.

This is the professional backbone for Day 3’s usability bar. “The portal is usable” is a weak sentence. “A patient can finish the short status task, and a caregiver can finish the caregiver task, in the context those people actually have” is an ISO 9241-11 sentence. A staff member who knows the portal is a different specified user. A staff walkthrough therefore measures a different context of use.

ISO 9241-11 also says usability matters for the widest range of capabilities, and for minimising use errors and their consequences. A wrong reminder is a use error with a large consequence: a person told the wrong day misses the visit. A caregiver who cannot finish the status task calls a phone line that rarely answers.

ISO 9241-210:2019 is the companion process standard: human-centred design across the life cycle. It does not replace 9241-11’s definition. The lecture needs 9241-11’s definition. It does not need a human-centred design essay.

The current chapter says usability means a named person can finish a named task. That is effectiveness in ISO language. The rewrite should name the standard, name specified users and specified goals, and keep efficiency and satisfaction as later measures if the day’s table does not ask for them. Today’s honest measure is finishable or unfinished.

### 10.2 WCAG as the public companion, with the packet as the rule in force

The current chapter already says W3C WCAG guidance on names, labels, and use of colour is the public companion, and that the packet’s access standard remains the rule in force. The rewrite should name the criteria that match the morning’s bar, without printing the packet’s clause ids or mapping them onto scripts.

Relevant WCAG 2.2 criteria:

- **1.4.1 Use of Color (Level A).** Colour is not the only visual means of conveying information, indicating an action, prompting a response, or distinguishing an element. A green button with no name is a weak control. People with colour-vision deficiency, older users, and monochrome displays cannot rely on colour alone.
- **4.1.2 Name, Role, Value (Level A).** User-interface components have a name and role that can be programmatically determined. Assistive technology needs that name.
- **2.4.6 Headings and Labels (Level AA).** Headings and labels describe topic or purpose.
- **3.3.2 Labels or Instructions (Level A).** Labels or instructions are provided when content requires user input.
- **2.5.3 Label in Name (Level A).** Where a control has a visible text label, the accessible name contains that text, so speech-input users can speak what they see.
- **2.4.4 Link Purpose (In Context) (Level A).** The purpose of a link can be determined from the link text or its context. “Click here” is a weak next step.
- **3.1.5 Reading Level (Level AAA).** When text requires reading ability above lower secondary level, a simpler version or supplemental content is available. This is AAA, and it is still the public companion to short words.

The lecture should not claim that finishing two scripts is a WCAG audit. It should say: named controls, labels that describe purpose, and information that does not depend on colour alone are the public accessibility companions to a finishable task. The packet’s access standard is the rule in force this morning.

### 10.3 NHS and WHO health literacy

WHO’s current health-literacy definition, from the 2021 Health Promotion Glossary and the WHO fact sheet, is organisational as well as personal. Health literacy is the personal knowledge and competencies that accumulate through daily activities, social interactions, and across generations. Those competencies are mediated by organisational structures and resources that enable people to access, understand, appraise, and use information and services for themselves **and those around them**. Health literacy is not the sole responsibility of individuals. Information providers, including health services, should enable access to trustworthy information in a form that is understandable and **actionable**.

That last phrase is the engineering constraint. A status line a patient cannot act on is unfinished work, even when the sentence is clinically careful.

NHS England’s health-literacy pages and the NHS Health Literacy Toolkit give the operational writing bar. Almost half of adults in England have literacy at or below the level expected of an average 11- to 14-year-old. Written health information aimed above that level will miss many readers. The toolkit’s plain-English habits: short words, active voice, sentences that stay short, logical order, and user testing with the intended audience. The toolkit also names carers and families as readers of health information.

The NHS digital service manual’s *How we write* page is the service-design companion: short words, short sentences, short paragraphs, active voice, no metaphors. GOV.UK’s service manual makes the same demand: make the service simple, test it with actual users, write in the user’s language, and include people who need support to use the service.

The current chapter already says a staff script such as “review the referral lifecycle and action the appropriate pathway” is a weak patient script. The rewrite should ground that refusal in WHO’s “actionable,” NHS plain English, and GOV.UK’s “succeed first time, with the minimum of help.”

Keep the healthcare rule. Health literacy here is operational: can the person find where the referral is, and what to do next? The notes may not give care protocols, diagnosis, or triage advice. Emergency wording still goes to a human.

### 10.4 Caregiver tasks

The case language already defines consent and delegation: a guardian or a caregiver may act for a patient, with a scope and an end date. The Day 3 words page, which students open after the lecture, defines caregiver as a person who asks or finishes a task for the patient. The lecture may teach the idea without printing script ids as answers. The student background already names the two foundation tasks as the day’s public outcome.

Professional backing:

- **WHO** includes “those around them” in health literacy. A daughter asking about a mother’s referral is inside the definition.
- **NHS Accessible Information Standard (DAPB1605)** requires organisations to identify, record, flag, share, meet, and review communication needs of patients **and** of carers and family members involved in care. The NHS Constitution includes family and carers, where appropriate, in the right to be involved and informed.
- **FHIR RelatedPerson** models a person involved in a patient’s care who is not the target of care: spouse, relative, guardian, neighbour. HL7 has treated RelatedPerson as the proxy resource. A relationship code alone does not grant access. FHIR Consent records the authorisation, the actor, the scope, and the period. The course form is already in the access language: consent and delegation, with a scope and an end date.

The lecture should teach three caregiver facts.

1. Caregivers are ordinary users. Families share phones. A portal that assumes the patient is always at the keyboard will fail the families who actually call.
2. A caregiver task is finished only when the caregiver can finish it, inside the consent the cluster already requires.
3. A caregiver path is not optional because a patient path exists.

ISO 9241-11 again: the caregiver is a specified user with a specified goal. Testing only the patient path measures a different user.

### 10.5 Moderated usability testing, and why a staff walkthrough fails

GOV.UK’s moderated usability testing guidance is the public method. Watch participants try to complete specific tasks. Recruit actual or likely users. Design tasks with a clear goal, relevant to the participant, without giving away the answer. Include disabled users and people who need support. Research the end-to-end journey, including phone and offline paths.

Day 3’s morning is smaller than a full research round. The professional habit still holds. The actors on the scripts are the patient and the caregiver. A colleague who knows the portal is the wrong participant. A paragraph a staff member can finish is a weak script.

A later phone-only layer can wait if the day’s table says it waits. Adding it early mixes layers and hides whether today’s two tasks are finishable. GOV.UK’s inclusive-research rule still matters as a named later item: the phone path is a real path, and it is not today’s table.

### 10.6 NIST user testing

NIST’s ARIA evaluation planning manual treats user testing as a Measure technique: recruit human testers, give instructions, observe interaction in the intended context of use. Model testing with fixed prompts is a different technique. Day 3 needs both families, kept apart. The suite is automated measurement. The two tasks are user measurement. A green suite is not user evidence. A staff walkthrough is not user evidence.

---

## 11. Gaps in the current chapter

These gaps are rewrite targets. They are not a request to paste research into the lecture.

1. **Fowler is unnamed.** `sources.md` lists him. The chapter teaches pin-the-clock and never names the source, the clock wrapper, isolation, or the remote-service double.
2. **Sleep is treated only as a clock error.** The chapter should also say a sleep is a weak synchroniser, citing Google’s testing writing, then return to the case-clock rule.
3. **Wrong-clock freeze is unmentioned.** Patching the laptop clock while the receipt reads the case clock is a likely student repair. The lecture should refuse it without naming lab APIs.
4. **Record-replay is unnamed.** The fixture section never says that a recorded reply is a cassette, or that replay buys determinism and not truth.
5. **Pact and the schema/contract split are absent.** The chapter teaches a reply-schema contract in course language and never distinguishes schema testing from consumer-provider contract testing.
6. **Integration tests are unnamed.** The syllabus asks for them. The chapter names unit and journey.
7. **Transcript versus outcome is only in further reading.** Anthropic’s 2026 eval note is the exact public companion to “the sentence said booked; the database did not.”
8. **ISO 9241-11 is absent.** Usability is taught as finishable tasks, without specified users, specified goals, or context of use.
9. **WCAG is unnamed at criterion level.** “Names, labels, and use of colour” is right and thin. The rewrite can name 1.4.1, 4.1.2, 2.4.6, and 3.3.2 without turning the morning into an audit.
10. **NHS and WHO health literacy are absent.** Low-literacy use is taught as short words. The organisational duty, and carers as readers, are missing.
11. **Caregiver consent versus relationship is thin.** The chapter mentions consent and delegation. It does not say that a family relationship is not itself authorisation.
12. **Scrum’s definition of done is unnamed.** The artifact standard is good. The professional source is missing.
13. **Further reading has no URLs.** The writing standard says summarise public sources and prefer primary pages. Day 2 and Day 4 also omit URLs, so adding URLs is a book-level choice. For this morning, URLs in further reading would close the citation gap without pasting articles.
14. **Word budget is already near the top of the band.** Adding depth requires cutting repeated slogans. The vignette, mental model, and worked example currently restate the same clock rule several times. Keep one full telling, then point back.
15. **Glossary lag.** `glossary.md` has case clock and fixture. It lacks definition of done, journey test, schema, wall clock, and usability in the Day 3 sense. That is a back-matter gap, not a reason to bloat the chapter.

The current chapter is **not** weak on spoilers, spine, parallel case, or the core decisions. A rewrite that “improves” it by printing packet answers would be a regression.

---

## 12. Section-by-section rewrite plan

Target length: **6,200 to 6,500 words**. Keep Sahil Clinic Group as the parallel case. Keep Al-Waha as questions. Keep the fifteen headings.

### Opening

Keep the one-paragraph brief. Add one sentence that the morning’s public sources are Fowler on non-determinism, Pact’s schema-versus-contract line, ISO 9241-11, and the packet’s access standard as the rule in force.

### 1. Field vignette

Keep the three green-light failures: sleeping receipt, fluent journey, staff-shaped scripts. Add one professional beat: the engineering lead treats green as evidence; the visiting engineer asks which clock, which fault, which state, and which actor. Do not add packet numbers.

### 2. Why this day exists

Keep Day 2 continuity and Day 4 protection. Add the syllabus sentence: unit, integration, and end-to-end tests, plus usable experience before deployment. Name competency 5.

### 3. Learning objectives

Keep the eight objectives. Add two without spoiling:

- Distinguish a schema check from a partner contract, and keep both smaller than a journey.
- Judge usability as specified users finishing specified tasks in a specified context of use.

Keep the three refusals.

### 4. Prerequisites

Keep Week 1 and Week 2 Days 1–2. Keep the “does not cover lab steps” paragraph. Add: the lecture does not name the interval, the landing dates, or the clause answers.

### 5. Mental model

Keep the five objects: case clock, fixture, schema, journey, definition of done. Add two companion objects in one short paragraph each:

- **Specified user.** ISO 9241-11: usability is measured for a named user, a named goal, and a named context.
- **Contract versus schema.** A required field is a parse gate. A partner contract is an agreement about interactions.

Keep the two-clocks, two-truths diagram. Add a third line only if it stays small: specified user finishes specified task.

### 6. Decision rules

Keep the current rules. Add:

- Wrap the clock the rule follows. Do not freeze a different clock and call the receipt tested.
- Keep live partners and live models out of the regression suite. Use a fixture or a double.
- Sequence automated evidence before user evidence.
- Name the caregiver as a specified user, inside consent already in force.

### 7. Technical foundations

This is the depth section. Subheads to keep and strengthen:

**Case clock and wall clock.** Add Fowler’s clock-wrapper rule and Google’s sleep-is-not-synchronisation rule. Keep pending, due, and the named fault. Mention Freezegun only as an industrial example of a clock stub, then say the rehearsal pins the case clock.

**Fixtures.** Add Meszaros’s precondition definition and record-replay as the reason a recorded reply is stable. Keep load-don’t-copy and the planted marker.

**Reply-schema contract.** Keep required field, empty sentence, fluent sentence without the field. Add JSON Schema `required` as the industrial form. Add Pact’s line: a schema is not yet a contract between two systems.

**Journey tests.** Add Anthropic’s transcript-versus-outcome example in one short paragraph. Keep state as the grade.

**Integration and CI.** Name the receipt path as the integration test. Keep CI unedited.

**Business calendar.** Keep working week, weekend, holidays, Hijri conversion. Do not compute dates.

**Definition of done.** Add the Scrum Guide sentence in one line, then the course list.

**Low-literacy and caregiver usability.** Add ISO 9241-11, WHO actionable information, NHS plain English, WCAG colour and names, FHIR RelatedPerson plus Consent as public models of caregiver and authorisation. Keep the packet’s access standard as the rule in force. Do not print clause ids.

### 8. Worked example on the parallel case

Keep Sahil. Keep the engineer’s morning sequence: read timing and clock, repair calendar and reply as unit tests, make the journey trust state, put the switch on the definition of done, finish the two tasks, write zone rows and the fixture note. Add one refusal: the engineer does not treat a schema pass as a booking, and does not treat a staff walkthrough as caregiver evidence. Do not copy Al-Waha values into Sahil if those values are packet answers. Sahil may have its own invented interval, provided it is clearly Sahil’s and is not Al-Waha’s.

### 9. Judgment under client constraints

Keep demos, overnight policy, staff versus patient, caregivers, time, clinical safety, zones. Add: a partner contract can wait for a later integration check; today’s suite still must not call the live partner.

### 10. How this appears in Al-Waha

Keep questions only. Add two questions that stay spoiler-safe:

- Is the reply check a schema gate, a journey, or both, and what does each one leave unproved?
- Who is the specified user on each of today’s two tasks?

Keep the closing line: the packet holds the delay, the due dates, and the accessibility-clause answers.

### 11. Failure modes

Keep the current ten. Add:

- **The wrong clock frozen.** The laptop clock is patched. The receipt still reads a case clock the test never moved.
- **The schema treated as a partner contract.** A required field passed. Nobody checked the partner interaction.
- **The relationship treated as consent.** A caregiver path is opened because a daughter called, with no scope and no end date.

Keep these generic. Do not describe the day’s hidden trap.

### 12. Field checklist

Keep the current list. Add:

- Live model and live partner stay out of the regression suite.
- Schema, integration, and journey each have a named job.
- Usability evidence names the specified user.
- Caregiver authorisation follows consent already in force.

### 13. Artifact standard

Keep definition of done and usability notes. Add to usability notes: specified user, specified goal, context of use, finished or unfinished. Keep the ban on clause answers the packet has not yet been read to support.

### 14. Bridge into Student_Copy

Keep the current bridge. Do not add commands.

### 15. Review, transfer, further reading

Keep the eight review questions. Add one: what can a schema check prove that a journey must still prove separately?

Keep the transfer prompt.

Rewrite further reading as summarised primary sources **with URLs**, still no article dumps. The URL list in section 14 of this plan is the candidate set.

---

## 13. Teaching decisions the rewrite must keep

These are the decisions a student should be able to defend after the lecture, before the lab.

1. **Pin the clock the rule follows.** If the receipt follows the case clock, the test sets and advances the case clock. A wall-clock sleep tests the laptop.
2. **Read policy inputs from the file that owns them.** A copied interval is a second rule.
3. **Load the fixture. Grade the state.** The sentence is evidence of speech. The mock is evidence of action.
4. **Require the schema field. Do not grade prose in the schema test.** Shape first. Truth later, from state or a tool.
5. **Make the suite able to fail.** A named fault that cannot turn the suite red is an untested fault.
6. **Run unit, integration, and journey for different jobs.** Calendar and schema are unit. Receipt against the case clock is integration. Booking plus reply plus state is the journey.
7. **Leave CI as copied.** Editing the workflow to hide red is a failed handover.
8. **Sequence the suite before usability sign-off.** A walkthrough on a dishonest path blesses a broken receipt.
9. **Measure usability as specified users finishing specified tasks.** Staff completion is a different context of use.
10. **Treat caregivers as ordinary users, inside consent.** Relationship is not authorisation.
11. **Keep clinical urgency with a clinician.** A usability script is not a triage script.
12. **Leave later layers later.** A phone-only path can be real and still off today’s table.

Evidence that would change these decisions, which the current chapter already models well: the benefits office puts the receipt back on the wall clock; the access standard drops a clause; the client releases booking from chat. Until then, the refusals stand.

---

## 14. URL catalog

Primary pages for the rewrite and for instructor preparation. Summarise. Do not paste.

### Testing, clocks, fixtures, contracts

| Source | URL | Use in the lecture |
| --- | --- | --- |
| Fowler, *Eradicating Non-Determinism in Tests* | https://martinfowler.com/articles/nonDeterminism.html | Isolation, sleep, remote doubles, contract tests, wrap the clock |
| Fowler, *Clock Wrapper* | https://martinfowler.com/bliki/ClockWrapper.html | Pin and override current time |
| Google Testing Blog, *Sleeping != Synchronization* | https://testing.googleblog.com/2008/08/tott-sleeping-synchronization.html | Sleep is a weak wait |
| *Software Engineering at Google*, ch. 14 | https://abseil.io/resources/swe-book/html/ch14.html | Flaky larger tests, tunable timeouts |
| Google, *Flaky Tests at Google* | https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html | Cost of ignoring red |
| Google SRE, testing reliability | https://sre.google/sre-book/testing-reliability/ | Confidence from tests that can fail |
| Google SRE, launch checklist | https://sre.google/sre-book/launch-checklist/ | Named checks before launch; Day 4 companion |
| Freezegun | https://github.com/spulec/freezegun | Industrial clock freeze; not the lab procedure |
| time-machine | https://time-machine.readthedocs.io/en/latest/ | Second clock-pin library; same caveat |
| Meszaros, test fixture | http://xunitpatterns.com/test%20fixture%20-%20xUnit.html | Fixture as preconditions |
| pytest fixtures | https://docs.pytest.org/en/stable/explanation/fixtures.html | Industrial arrange-phase fixture |
| VCR.py | https://vcrpy.readthedocs.io/en/latest/ | Record-replay cassette |
| pytest-recording | https://github.com/kiwicom/pytest-recording | Replay and network blocking |
| Pact introduction | https://docs.pact.io/ | Contract testing; schema versus contract |
| Pact, how it works | https://docs.pact.io/getting_started/how_pact_works | Consumer, provider, interaction |
| Pactflow, schemas are not contracts | https://pactflow.io/blog/schemas-are-not-contracts/ | Abstract schema, concrete contract |
| Pactflow, contract versus schema testing | https://pactflow.io/blog/contract-testing-using-json-schemas-and-open-api-part-1/ | Schema test versus contract test |
| JSON Schema `required` | https://json-schema.org/draft/2020-12/json-schema-validation | Required field as parse gate |
| JSON Schema objects | https://json-schema.org/understanding-json-schema/reference/object | Required properties |
| OpenAPI 3.1.2 | https://spec.openapis.org/oas/v3.1.2.html | Provider interface description |

### AI evaluation on state

| Source | URL | Use in the lecture |
| --- | --- | --- |
| Anthropic, *Building effective agents* | https://www.anthropic.com/research/building-effective-agents | Workflow, tools, simplest path |
| Anthropic, *Demystifying evals for AI agents* | https://www.anthropic.com/research/demystifying-evals-for-ai-agents | Transcript versus outcome; booking example |
| OpenAI, evaluation best practices | https://developers.openai.com/api/docs/guides/evaluation-best-practices | Eval data and iteration |
| OpenAI, evaluate agent workflows | https://developers.openai.com/api/docs/guides/agent-evals | Traces into repeatable tests |
| NIST AI RMF 1.0 | https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf | Measure, TEVV, documented tests |
| NIST AI RMF Core, Measure | https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ | Test before deployment |
| NIST AI RMF Playbook, Measure | https://airc.nist.gov/airmf-resources/playbook/measure/ | Document test sets and tools |
| NIST ARIA evaluation planning | https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.200-3.pdf | Model testing versus user testing |

### Usability, accessibility, health literacy, caregivers

| Source | URL | Use in the lecture |
| --- | --- | --- |
| ISO 9241-11:2018 | https://www.iso.org/standard/63500.html | Usability definition; specified users, goals, context |
| ISO 9241-210:2019 | https://www.iso.org/standard/77520.html | Human-centred design companion; mention only |
| ISO 24495-1:2023 | https://www.iso.org/standard/78907.html | Plain language principles |
| WCAG 2.2 | https://www.w3.org/TR/WCAG22/ | Normative accessibility standard |
| WCAG 1.4.1 Use of Color | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color | Colour is not a sufficient name |
| WCAG 4.1.2 Name, Role, Value | https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html | Controls need names |
| WCAG 2.4.6 Headings and Labels | https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels | Labels describe purpose |
| WCAG 3.3.2 Labels or Instructions | https://www.w3.org/WAI/WCAG22/quickref/#labels-or-instructions | Input needs a label or instruction |
| WCAG 2.5.3 Label in Name | https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html | Visible label matches accessible name |
| WCAG 2.4.4 Link Purpose | https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html | Next step has a purpose |
| WCAG 3.1.5 Reading Level | https://www.w3.org/WAI/WCAG22/Understanding/reading-level | Simpler version when text is hard |
| WHO health literacy fact sheet | https://www.who.int/news-room/fact-sheets/detail/health-literacy | Access, understand, appraise, use; actionable |
| NHS England health literacy | https://www.england.nhs.uk/personalisedcare/health-literacy/ | Organisational health literacy |
| NHS Health Literacy Toolkit (2023) | https://library.nhs.uk/wp-content/uploads/sites/4/2023/06/Health-Literacy-Toolkit.pdf | Plain English; carers as readers |
| NHS Health Literacy Toolkit (2026) | https://library.nhs.uk/wp-content/uploads/sites/4/2026/03/Health-Literacy-Toolkit_NC.pdf | Later edition; same habits |
| NHS digital service manual, how we write | https://service-manual.nhs.uk/content/how-we-write | Short words, short sentences |
| NHS Accessible Information Standard | https://www.england.nhs.uk/accessible-information-standard/ | Patients, carers, families |
| NHS AIS requirements DAPB1605 | https://www.england.nhs.uk/long-read/accessible-information-standard-requirements-dapb1605/ | Carers in scope |
| GOV.UK service standard point 4 | https://www.gov.uk/service-manual/service-standard/point-4-make-the-service-simple-to-use | Simple; test with users |
| GOV.UK moderated usability testing | https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing | Watch specified users finish tasks |
| GOV.UK writing for user interfaces | https://www.gov.uk/service-manual/design/writing-for-user-interfaces | User language; low cognitive load |
| GOV.UK clear language | https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/ | Plain English as a service duty |
| FHIR RelatedPerson R5 | https://www.hl7.org/fhir/relatedperson.html | Caregiver / proxy person |
| FHIR Consent R5 | https://hl7.org/fhir/consent.html | Authorisation, scope, period |

### Definition of done

| Source | URL | Use in the lecture |
| --- | --- | --- |
| Scrum Guide 2020 | https://scrumguides.org/scrum-guide.html | Formal definition of done |
| Scrum Guide PDF | https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-US.pdf | Same text |
| Scrum.org, what is a definition of done | https://www.scrum.org/resources/what-definition-done | Practical reading |

### Course anchors, not public web

Use these as already-released facts. Do not treat Solution_Copy as a source.

- `Lecture Notes/00-writing-standard.md`
- `Lecture Notes/sources.md`
- `Lecture Notes/00-competency-model.md`
- `Lecture Notes/00-engagement-lifecycle.md`
- `Version 02/FDE Program Syllabus.md`, Week 2 Day 3
- `Version 02/Week 02/Day 03/Student_Copy/00-background.md`
- `Version 02/case/access_language.md`
- `Version 02/learning/concept-index.md`

---

## 15. Continuity map

| Earlier or later | What Day 3 must remember |
| --- | --- |
| Week 1 Day 1 | Claim, request, fact. Zones. Watermark stays out. |
| Week 1 Day 2 | A number on a slide is not the system of record. |
| Week 1 Day 3 | SLA clock, working days, weekend, holidays. Intake stops for a coordinator. |
| Week 1 Day 4 | Tool result beats a fluent sentence. Assistant does not grade urgency. |
| Week 2 Day 1 | Patient and coordinator can sign in. Booking from chat waits. |
| Week 2 Day 2 | Feeds, SMS partner outside the private cloud, receipt as accept or reject. |
| Week 2 Day 3 | Case clock, suite that can fail, two finishable tasks. |
| Week 2 Day 4 | Private-cloud URL, health probe, registered hash. A sleeping suite makes that deploy dishonest. |
| Week 3 | Live evaluation, judges, slices. Day 3’s recorded fixture is regression input, not the Week 3 eval set. |

---

## 16. Instructor lecture plan, twenty to thirty minutes

`00-how-to-use.md` asks students to read the vignette, mental model, decision rules, and parallel-case example first if time is short.

| Minutes | Beat | Board |
| --- | --- | --- |
| 0–4 | Sahil vignette: three green lights | Two clocks, two truths |
| 4–7 | Why the day exists | Suite that can fail; usable tasks |
| 7–12 | Pin the case clock; refuse sleep; read the interval from its file | Case clock versus wall clock |
| 12–16 | Fixture, schema, journey on state | Sentence versus mock |
| 16–20 | Named fault on the definition of done; suite before sign-off | Red light required |
| 20–25 | Specified users: patient and caregiver; named control; one next step | ISO 9241-11 in course words |
| 25–30 | Al-Waha questions only; point to Student_Copy | No packet answers on the board |

Do not walk the lab. Do not announce the trap. Do not write landing dates, the interval, or clause mappings.

---

## 17. What a weak rewrite would do

- Print the interval “so students know what to read.”
- Compute the calendar landing dates “as a worked example,” even on Sahil if the numbers are copied from Al-Waha.
- List the four clause ids and map them onto the two scripts.
- Paste Fowler, Pact, or WCAG paragraphs.
- Teach Freezegun as the day’s procedure.
- Ask students to install Pact.
- Turn the lecture into Student_Copy with politer sentences.
- Expand past 6,500 words by restating the clock rule in every section.
- Treat WCAG conformance as today’s graded outcome.
- Add the phone-only layer to today’s table.
- Open Solution_Copy to “check” the lecture.

---

## 18. Recommended further-reading block for the chapter

Public sources, summarised, with primary URLs. The packet remains the rule in force for clocks, calendars, and access clauses.

- Fowler, *Eradicating Non-Determinism in Tests*, and *Clock Wrapper*. Wrap the clock. Pin it. Do not sleep through a business rule.
- Google testing writing on sleep and flaky tests. A sleep is a weak synchroniser and a weaker policy test.
- Pact documentation, and Pactflow on schemas versus contracts. A required field is a parse gate. A partner agreement is a different test.
- JSON Schema and OpenAPI. Required fields make a reply parseable. They do not make it true.
- Meszaros on fixtures, pytest fixtures, and VCR record-replay. Controlled input keeps a regression suite stable. Replay is not outcome.
- Anthropic on agent evals, and OpenAI on agent evaluation. Grade the outcome the environment left behind.
- NIST AI RMF Measure. Document the tests. Measure before deployment. Separate model checks from user checks.
- ISO 9241-11. Usability is specified users achieving specified goals in a specified context of use.
- WCAG 2.2, especially use of colour, name-role-value, headings and labels, and labels or instructions. The packet’s access standard remains in force.
- WHO health literacy, NHS health literacy and accessible information, NHS and GOV.UK plain language. Information must be understandable and actionable, including for carers.
- FHIR RelatedPerson and Consent. A caregiver is a real actor. Relationship is not itself authorisation.
- Scrum Guide definition of done. Done is a formal quality list the increment must meet.

---

## 19. Word budget for a rewrite

| Section | Current role | Target words |
| --- | --- | --- |
| Opening + 1 vignette | Strong | 550 |
| 2 why + 3 objectives + 4 prerequisites | Strong | 700 |
| 5 mental model | Strong, add two objects | 550 |
| 6 decision rules | Strong, add four rules | 500 |
| 7 technical foundations | Main depth gap | 1,800 |
| 8 worked example | Strong | 700 |
| 9 judgment | Strong | 400 |
| 10 Al-Waha questions | Strong, add two questions | 400 |
| 11–13 failures, checklist, artifacts | Strong | 800 |
| 14–15 bridge, review, reading | Add URLs | 500 |
| **Total** | | **about 6,400** |

Cut repeated restatements of “pin the clock, do not sleep” after the foundations section has taught it once in full.

---

## 20. Closing judgment

The current chapter is a competent, spoiler-safe lecture. It already teaches the day’s decisions at course depth. It scores **74 / 100** because the professional sources this morning depends on — Fowler, pinned clocks, record-replay, Pact, ISO 9241-11, WCAG, NHS and WHO health literacy, caregiver authorisation, and the Scrum definition of done — are either unnamed or reduced to a further-reading sentence without a URL.

A rewrite should add those sources as decisions, keep the fifteen-part spine, stay inside 6,500 words, and keep the spoiler fence: no delay, no due dates, no accessibility-clause answers. The packet still holds the work. The lecture still asks the questions.
