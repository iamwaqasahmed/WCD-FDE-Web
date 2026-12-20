# Week 2 Day 3 — Clocks, fixtures, and tests that can fail

This chapter is the lecture for the third morning of Week 2. Read it before the lab. It teaches non-determinism, the case clock, clock wrappers, fixtures, schema tests, contract tests, journey tests, the definition of done, and usability for patients and caregivers. Public sources include Fowler on non-determinism and clock wrappers, Pact on schema and contract, ISO 9241-11 on usability as an outcome of use, and the packet’s access standard as the rule in force. The chapter does not do the day’s work for you.

## 1. Field vignette

The fictional **Sahil Clinic Group** runs a patient-benefits portal. Families use it to check whether a visit is still covered, to read a short status line about a referral, and to receive a reminder before an appointment. A person who is told the wrong day misses the visit. A caregiver who cannot finish the status task calls a phone line that rarely answers.

On a Sunday morning the engineering lead shows a green suite. The reminder test slept for a fixed interval on the laptop, then asked whether the receipt was due. The sleep finished. The receipt looked due. The suite stayed green. Overnight, the benefits office had changed the reminder policy. The new rule said a receipt becomes due only after a named interval on the **case clock**, the pinned time the rehearsal uses. The laptop sleep followed the **wall clock**, the clock the operating system reports. The test never moved the case clock. It slept through the policy change and still reported success. The lead treated the green light as evidence that the reminder path was ready for the afternoon demo.

A second green light sits on the journey test. The model fixture contains a fluent sentence: the visit is booked, the reminder is on its way, and the family can rest. The journey test reads that sentence and marks the path as passed. The mock state behind the sentence still says the slot is unheld. A fluent sentence and a booked slot are different objects. The suite trusted the sentence. Anthropic’s January 2026 note on agent evaluation uses the same split: a flight-booking agent might say the flight has been booked, while the outcome is whether a reservation exists in the environment’s database. Sahil’s suite had graded the sentence and left the reservation unread.

A third problem sits on the product desk. Two usability tasks were written as paragraphs a staff member could finish. The first asks a patient, in a short message, where the referral is. The second asks a daughter to finish a status task for her mother. Both scripts still assume a reader who will parse a long instruction, infer a control from its colour, and take several steps without a named next action. The access standard on the desk is shorter. A task a person cannot finish is unfinished work, even when the suite is green. ISO 9241-11 would call this a measurement of a different specified user: a colleague who already knows the portal is a different person from the patient and the caregiver the scripts name.

The visiting forward deployed engineer is asked to keep the tests green before the afternoon demo. The engineer asks a different set of questions. Which clock does the receipt follow? What happens to the suite when a named fault holds the receipt pending? Does the journey trust system state? Can the patient and the caregiver finish the two tasks?

## 2. Why this day exists in an FDE engagement

Week 2 Day 2 wired the assistant to feeds. Referrals and cancellations arrived from cluster systems. A mart wait stayed a claim. An SMS receipt, on that day, was the partner’s accept or reject for one send. A worker that can consume an event can still ship a reminder path that nobody can test honestly. Day 3 exists because a suite that cannot fail is a weak handover.

The syllabus places testing fundamentals on this morning: unit, integration, and end-to-end tests for the application and the workflow, plus a check that the experience is usable before deployment. The engagement lifecycle names the movement as tests that can fail, a receipt that follows the case clock, and users who need short tasks. The competency under load is evaluation with evidence. A journey test trusts system state. A fluent sentence is a fixture. An average that hides a broken receipt path is a weak ship decision.

The day also protects Day 4. A private-cloud URL and a health probe cannot rescue a receipt that follows a clock the suite never moved. Operations will inherit whatever the suite blessed. If the suite slept, operations will discover the policy change from a patient complaint. Google’s site-reliability writing on testing reliability makes the same operational point: a failing test can prove that reliability is absent. A suite that cannot go red has given operations a pass with no power to fail.

Yesterday’s receipt was the partner’s yes or no for one text. Today the receipt follows time. Pending means the interval has yet to elapse. Due means the interval on the case clock has passed. A test that waits on the wall clock is testing the laptop. A test that pins the case clock is testing the rule.

Usability sits on the same morning because a correct receipt that a caregiver cannot act on is still a failed service. Low-literacy use and caregiver use are engineering constraints. They belong on the definition of done beside the suite. NIST’s evaluation-planning writing treats automated model checks and user testing as separate Measure techniques. A green suite is automated evidence. A patient finishing a named task is user evidence.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Distinguish the **case clock** from the **wall clock**, and explain why a fixed sleep is a weak receipt test.
2. Explain **non-determinism** in a regression suite, and name the causes this morning actually touches: isolation, asynchrony, remote services, and time.
3. Wrap the clock the rule follows, pin it, and advance it, and refuse a repair that freezes a different clock.
4. Use a **fixture** as controlled input, including a recorded model reply, and keep the fixture as input.
5. Enforce a **reply-schema** parse gate, and distinguish that gate from a **contract test** between two systems.
6. Write a **journey test** that trusts system state, and that loads the model’s sentence without treating the sentence as the outcome.
7. Run **unit**, **integration**, and **journey** tests for different jobs, and leave the continuous-integration workflow as copied.
8. Put a named fault on the **definition of done**, so the suite goes red when that fault is on.
9. Judge **low-literacy** and **caregiver** usability as specified users finishing specified tasks in a specified context of use, with named controls and one next step.
10. Count a service clock on the **business calendar** the client actually uses, including weekend and holiday rules, without inventing a due date in a lecture.
11. Write **definition-of-done** and **usability notes** a later reader can act on.

You should also be able to refuse three tempting moves: keeping a sleep because it once went green; grading a journey by the model’s prose; and signing off usability from a staff walkthrough. Two further refusals belong with those three. A schema pass is a parse result. A family relationship is a fact about people. A booking and an authorisation each need their own evidence.

## 4. Prerequisites, and what this chapter does not cover

This chapter assumes Week 1 and Week 2 Days 1 and 2.

From Week 1 you already hold these habits. A claim stays a claim until a file or a measurement supports it. The SLA clock counts working days. Friday and Saturday are the cluster weekend. Holidays sit on a published list. A tool result beats a fluent sentence. Structured output buys parseability. The assistant does not grade urgency. A number on a slide is a weak system of record.

From Week 2 Day 1 you already hold sign-in. A patient and a coordinator can open the assistant. Booking from chat still waits.

From Week 2 Day 2 you already hold the feeds. Intake can subscribe to a push. A cancellation replay does not book twice. An SMS receipt, on that day, was the partner’s accept or reject. WhatsApp sat beside SMS. The mart wait stayed a claim. The SMS partner sits outside the private cloud.

This chapter does not cover the lab steps. It does not tell you which command to run, which file to replace, which interval the clock file holds, which date a calendar case lands on, or which accessibility clause a script still misses. Those discoveries belong to the day’s packet. Read the chapter for the decision. Open `Student_Copy` for the work.

## 5. Mental model

Hold seven objects in mind.

**The case clock** is the pinned time the rehearsal uses. A receipt follows this clock. A test that wants a receipt to become due advances the pinned time. The wall clock on the laptop is a different object. Waiting on the laptop leaves the case unmoved. Fowler’s clock-wrapper rule is the design form of this object: if code needs the current date or time, the code reads a wrapper a test can seed, freeze, and move.

**The fixture** is controlled input. Gerard Meszaros defines a test fixture as everything that must be in place to run a test and expect a particular outcome: the preconditions of the test. A recorded model reply is a fixture. The journey loads it. The journey keeps the packet file where it was issued. The sentence in the fixture is evidence of what the model said. The mock state is evidence of what the system did.

**The schema** is the shape a reply must have. Structured output buys parseability. Truth and a booking sit outside that purchase. A required field can be present while the sentence is empty. A fluent sentence can be present while the required field is missing. A schema test asks whether one system can parse one reply. A contract test asks whether two systems still agree on the interactions they actually use.

**The journey** is the end-to-end path. It walks booking, state, and reply. It trusts the recorded outcome, including whether the slot was booked. The model’s sentence can still be loaded, cited, or displayed. The pass or fail follows the state. In Anthropic’s language, the sentence is transcript. The reservation row is outcome.

**The definition of done** is the list that says the work may be called finished. The 2020 Scrum Guide treats that list as a formal description of the quality measures an increment must meet. A named fault belongs on that list when the suite must go red while the fault is on. Usability sign-off sits after the suite. A green demo with unfinished tasks is unfinished work.

**The specified user** is ISO 9241-11’s unit of usability. Usability is the extent to which a system can be used by specified users to achieve specified goals with effectiveness, efficiency, and satisfaction in a specified context of use. Today’s honest measure is effectiveness: the named person finishes the named task. A staff member who knows the portal is a different specified user.

**The contract versus the schema** is the line Pact draws. A schema describes possible shapes of a resource. A contract is an agreement about concrete interactions between a consumer and a provider. A required field on a model reply is a local parse gate. A partner receipt is an integration agreement. A booking is a state the application records.

A useful picture is two clocks, two truths, and one specified user.

```
Wall clock (laptop) ----sleep----> elapsed laptop time
Case clock (pinned) --advance---> receipt pending or due

Model sentence (fixture) -------> fluent, or empty, or wrong
System state (mock / record) ---> booked, held, pending, due
Journey result follows state

Specified user + specified task -> finished or unfinished
```

Calendar time sits beside receipt time. A service clock that counts working days reads a business calendar. The lecture does not compute Al-Waha’s due dates. The lab reads the calendar file.

Usability sits beside the suite. A **low-literacy** task uses short words and one next step. A **caregiver** task can be finished by a person acting for the patient, inside the consent the cluster already requires. A control named only by colour is a weak control. A paragraph that a staff member can finish is a weak script.

## 6. Decision rules and heuristics

**Pin the clock the rule follows.** If a receipt becomes due after an interval on the case clock, the test sets that clock. A sleep on the wall clock tests the laptop. Freezing the laptop clock while the receipt still reads a case clock the test never moved leaves the rule untested.

**Advance the pinned time. Leave the sleep out of the receipt test.** The clock guide for a rehearsal will usually say how to set the time. Follow that guide. A fixed sleep can pass on a fast morning and fail on a slow one, and it can stay green after a policy change the sleep never saw.

**Read the interval from the file that owns it.** A number typed into a test is a second copy of the rule. When the policy changes, the copy stays old. The file that owns the interval is the system of record for that policy input, in the same sense that Week 1 taught a number on a slide is a weak system of record for a wait. The lecture does not type Al-Waha’s interval.

**Keep live partners and live models out of the regression suite.** A live SMS partner and a live model call make the suite depend on latency, sampling, and a vendor. Use a fixture or a double. A later contract check against the partner is a different job.

**Load the fixture. Keep the fixture as input.** A journey that copies the recorded reply into the work tree has created a second, unmarked source. A planted marker in a fixture stays in the fixture.

**Require the schema field the contract names.** An empty sentence with the required field can pass a schema check. A fluent sentence without the required field fails. Shape is the first gate. Truth is a later gate, and it comes from state or from a tool.

**Grade the journey on system state.** If the mock says the slot is unbooked, the journey fails, even when the sentence says the visit is booked. The model proposes. The application executes. The test reads what the application recorded.

**Give unit, integration, and journey tests named jobs.** Calendar count and reply schema are unit tests. The receipt path against the case clock and the clock file is the integration test. Booking, fixture, and mock state are the journey.

**Put the named fault on the definition of done.** If a switch holds the receipt pending after the case clock has moved, the suite must go red while that switch is on. A suite that stays green under the fault has left the fault untested.

**Sequence automated evidence before user evidence.** A task walkthrough on a path the suite has not yet made honest will bless a broken receipt.

**Name the caregiver as a specified user, inside consent already in force.** A patient asking a short status question, and a caregiver finishing a task for a parent, are the morning’s usability work. A family relationship is a fact about people. Authorisation still needs a scope and an end date. A later phone-only layer can wait if the day’s table says it waits.

**Keep clinical urgency with a clinician.** A reminder or a status reply that contains emergency wording is handed to a human. Clinical sorting stays with a clinician.

**Leave the continuous-integration workflow as copied.** The suite is the thing that changes. A workflow edited to skip a red test has hidden the fault the definition of done asked the suite to catch.

## 7. Technical foundations

### Non-determinism, and why a green suite can be worthless

Martin Fowler’s 2011 article *Eradicating Non-Determinism in Tests* is the primary testing source for this morning. A test is **non-deterministic** when it passes sometimes and fails sometimes with no noticeable change in code, tests, or environment. When a regression test goes red, the engineer no longer knows whether a bug arrived or the test flickered. Once people shrug at a red light, the suite has stopped being a bug detector. One ignored red light teaches the team to ignore the next.

Google’s 2016 note on flaky tests records the same cost at fleet scale. A flaky result is a test that both passes and fails on the same code. Once a large share of pass-to-fail transitions are flakes, real failures hide among the noise. A sleeping receipt test can look stable on a quiet laptop and still miss the case clock.

Fowler’s point for this morning is sharper than flakiness. A suite that cannot go red fails in the other direction. The Sahil vignette is that failure: the sleep finished, the receipt looked due, and the suite stayed green after the policy changed. A green light that cannot turn red is a demo exhibit.

Fowler lists five common causes of non-determinism: lack of isolation, asynchronous behaviour, remote services, time, and resource leaks. Day 3 touches the first four.

**Isolation.** Tests need a well-known starting state. A journey that copies a fixture into the work folder, or that leaves mock state from a previous run, has lost isolation. Fowler prefers rebuilding the starting state. The course form of that habit is: load the packet fixture, read the mock, leave the packet file where it is.

**Asynchronous behaviour.** The common mistake is a bare sleep: make the call, wait a while, read the response. Fowler’s two bites are cost and false failure. The sleep is long enough to waste time, and still sometimes too short. His rule is to refuse bare sleeps and to use a callback or polling with a timeout that is configurable. Day 3’s receipt waits on a business interval that lives on the case clock. A sleep on the laptop waits on the laptop clock and cannot see a policy change.

**Remote services.** Live partners make tests slow and non-deterministic. Fowler’s remedy is a test double, plus periodic **contract tests** that check the double still matches the remote system’s essential structure. Day 2 already taught that an SMS partner sits outside the private cloud. Day 3’s receipt test reads the application’s receipt state after the case clock has moved. A later contract test against the partner is a different job, and it sits outside this morning’s suite.

**Time.** Fowler writes that few things are more non-deterministic than a call to the system clock. His rule is to wrap the system clock so a test can seed it, freeze it, and move it. A clock stub set to a particular time, and frozen there, lets the test synchronise its data to that seed. He also recommends failing the build if production code still calls the system clock directly. The course form is the case clock: pin it, advance it, and keep the wall clock out of the receipt test.

**Quarantine.** If a non-deterministic test already exists, Fowler’s first move is to quarantine it so the healthy suite still gives a signal, then fix it quickly. Day 3’s starter sleep is the old path. The filled test replaces it.

### Case clock, wall clock, and the clock wrapper

The **wall clock** is the time the operating system reports. Tests that call sleep wait on that clock. Sleep can serve a process that truly must wait on real time, such as a human watching a spinner. A business rule the application itself defines needs a stronger control.

The **case clock** is a pinned time the application and the tests can set. In a rehearsal, a clock endpoint or a clock file holds the current case time. A test that needs later advances that time. The receipt logic reads the case clock, compares it with the send time and the interval, and returns pending or due.

Fowler’s 2005 note *Clock Wrapper* is the shorter form of the same rule: if code needs the current date or time, wrap the system routine so a test can override it. The case clock in this rehearsal is that wrapper, made visible as a pinned time the application and the tests can set.

Four professional advantages follow. The test is fast, because it does not wait. The test is stable, because a slow laptop leaves the result unchanged. The test can see a policy change, because the interval and the clock are inputs the test can set. A pinned clock also makes **pending** and **due** observable as states of the case. The test can read pending at the send time, advance the pinned time, and read due only while the named fault is off. That sequence is the receipt test. A sleep that expects due at the end has collapsed three observations into one.

Python tests commonly pin time with Freezegun or time-machine. Both are implementations of Fowler’s clock stub. The rehearsal’s case clock is the same idea at application level: the receipt logic reads a pinned case time, and the test advances that time. The clock guide in the packet is the day’s procedure. The lecture teaches the decision: pin the clock the rule follows.

A related trap belongs here. Freezing the laptop clock leaves the receipt untested if the application reads a **case** clock. A test that patches `datetime.now` while the receipt reads a pinned case time has frozen the laptop. The receipt follows the case clock. The test advances the case clock.

A named fault can hold the receipt pending even after the case clock has moved. That fault is how the suite proves it is actually reading the receipt path. While the fault is on, a correct test expects pending. A test that still expects due has ignored the fault. The definition of done names the fault so a later engineer knows which red light is required. Google’s launch-checklist habit is the operations companion: a service is ready when named checks pass. NIST AI RMF Measure asks for documented test sets, metrics, and tools. A suite that stays green under the named fault has left the fault untested. The demo pair — ordinary path passes, fault path fails — is the shape of the morning’s evidence.

Policy inputs are configuration. A number typed into a test becomes a hidden constant. The interval is a policy input. When the benefits office changes the interval overnight, a copied number stays old. The test then proves yesterday’s policy. Read the interval from the file that owns the rule.

### Sleep is a weak synchroniser

Google’s 2008 Testing Blog note *Sleeping != Synchronization* shows a test that waits a minute for a callback and then asserts. The wait makes the test slow, and a loaded machine can still miss the callback. The repair is explicit control: an event, a latch, or a notification. *Software Engineering at Google*, chapter 14, repeats the rule for larger tests: naive sleeps wait for non-deterministic action, and production timeouts should be tunable and reduced in test. Sleep can still be honest when a human is watching a spinner, or when a process truly must wait on real time. The receipt becomes due because a business interval on the case clock has passed. The honest synchroniser is an advance of that clock, followed by a read of pending or due.

### Fixtures, isolation, and record-replay

A **fixture** is controlled input prepared before the test runs. Meszaros places fixture setup as the first phase of the four-phase test: arrange, act, assert, and tear down. pytest’s documentation uses the same idea: a fixture provides a defined, reliable, consistent context, such as a database in a known state or a dataset. The fixture is arrange. The grade lives in the assertion.

In AI applications the fixture is often a recorded model reply. Recording the reply keeps the journey stable. A live model call would make the suite depend on sampling, latency, and a vendor. NIST AI RMF Measure 2.1 asks teams to document test sets, metrics, and tools. Anthropic notes that model outputs vary between runs, which is why agent evals often run multiple trials. Day 3’s journey is a regression test: it should sit near a full pass rate and protect against backsliding. A later evaluation suite, in Week 3, can sample live behaviour. This morning’s suite must be rerunnable by an engineer who did not write it.

**Record-replay** is the industrial form of that recording. VCR.py records HTTP requests and responses into a cassette on the first run. Later runs replay the cassette and make no network call. The benefits are offline work, deterministic tests, and speed. If the remote API changes, the cassette is re-recorded. pytest-recording is the maintained pytest plugin; its default replay mode can block unexpected network calls. A recorded model reply is a cassette for a language-model call.

Three handling rules follow.

1. **Load the fixture. Keep the fixture as input.** A journey that copies the recorded reply into the work tree has created a second, unmarked source.
2. **A planted marker stays in the fixture.** A copy of the fixture in the work folder is a failed handling, even when the copied sentence looks identical.
3. **Replay is a stability purchase.** A cassette can be stale. A recorded reply can be fluent and wrong. The journey still grades the mock state.

VCR also warns that cassettes can capture secrets in headers. The course form of that warning is already in the assistant-use policy: a planted marker stays out of prompts, tickets, and submitted work. A fixture is controlled input and a possible leak path.

Hold three objects apart.

| Object | What it is | What it can prove | What it cannot prove |
| --- | --- | --- | --- |
| Fixture sentence | Recorded model reply | The path saw a model reply of this shape and this text | That a slot was booked |
| Schema result | Required fields present | The application can parse the reply | That the sentence is true |
| Mock / system state | Recorded outcome of the application path | Whether the slot was booked, held, pending, or due | That the model’s prose was kind |

Load the fixture so the path still sees a model reply. Read the mock state so the path is graded on what happened.

### Reply schema as a parse gate

A **schema** lists the fields a reply must have. JSON Schema’s `required` keyword lists property names that must be present. An object is valid when every required name is a property of the instance. Extra properties are allowed unless the schema forbids them. A missing required property fails. OpenAPI uses schema objects to describe request and response bodies. A required field in that schema is a parse gate for the consumer.

In this week’s assistant, a short intent field is the kind of field a schema check can require. Intent is a name such as status. An empty sentence can still carry an intent. A long sentence can omit it.

Schema checks are unit tests. One function, one expected result. They answer a narrow question: can the application parse this reply? Booking, receipt time, and clinical safety belong to other tests.

Structured output is a contract with the parser. It is a weak contract with the world. A reply can be well-shaped and still cite the wrong system, book without approval, or tell a caregiver the wrong next step. The schema test stays small so that later tests can stay honest. JSON Schema’s own documentation makes the same split: schema validation describes surface structure; semantic checks usually need a general-purpose language. In this course, the semantic check is state, a tool result, or a later evaluation.

### Schema tests and contract tests

Pact’s introduction draws the line this morning needs. **Contract testing** checks an integration point by testing each application in isolation, so that the messages it sends or receives conform to a shared understanding documented in a contract. For HTTP, those messages are the request and the response. For a queue, the message is what goes on the queue.

A schema or OpenAPI document is a static artefact that describes possible states of a resource. A Pact contract is contract by example: a collection of concrete request and response pairs. Pactflow’s writing puts it more sharply: schemas are abstract, contracts are concrete. A schema test asks whether one system matches a schema at a point in time. A contract test asks whether two systems can communicate through agreed interactions.

Pact also distinguishes consumer-driven contract testing from provider contract testing. Provider contract testing asks whether a provider matches its published OpenAPI document. That check is useful. It still leaves unproved whether consumers call the provider correctly, and whether the provider meets consumer expectations.

Day 3’s reply-schema test is a **schema** test. It is the right small unit test. It is a local parse gate. The lecture leaves Pact as a named later check. The distinction matters so a later engineer will keep a required-field check in its proper place: proof that the application can parse the reply, with the SMS partner, the model, and the application still needing their own agreement.

The SMS partner is a provider. The assistant is a consumer of receipt states: pending, due, accept, reject. A Pact-style contract would record the interactions the assistant actually uses, then verify the partner or the partner double against those interactions. Day 2 already taught that a consumer stores the fields the registry lists and ignores the rest. Day 3 adds the next sentence: a required field on the model reply is a local parse gate; a partner receipt is an integration contract; a booking is a state the application records.

Fowler’s non-determinism article already uses the phrase **contract tests** for the periodic check that a test double still matches the remote service. That is the same family. Keep the live partner out of the regression suite. Keep a contract check for the day the partner’s shape changes.

### Journey tests on outcome

A **journey test** walks a path a user would care about. In this engagement the path includes a reply and a state. The journey loads the fixture, runs the application path, and reads the mock state. If the state says booked, the journey may pass. If the sentence says booked and the state says otherwise, the journey fails.

This is what makes a journey an AI test in this course. The model is in the path, as a fixture. The grade is on the world the application left behind. A journey that greps the sentence for a cheerful word is a prose test. Prose tests pass when the model is fluent and the booking failed.

Anthropic’s January 2026 note *Demystifying evals for AI agents* uses the same split. A **transcript** is the complete record of a trial: outputs, tool calls, intermediate results. An **outcome** is the final state of the environment. Their example is exact for this course: a flight-booking agent might say the flight has been booked, while the outcome is whether a reservation exists in the environment’s database. OpenAI’s agent-evaluation guide asks teams to inspect the trace, then turn the failure into a repeatable test.

The glossary already distinguishes **trajectory** from **outcome**. Trajectory is the path of tool calls, arguments, and approvals. Outcome is the final state of the world. Day 3’s journey grades outcome. A later safety test may grade trajectory, for example approval before write.

Fowler’s isolation rule applies with extra force to a journey. The journey needs a known mock state, a known fixture, and a known clock if time is in the path. A journey that depends on leftover state from the receipt test is non-deterministic. A journey that copies the fixture into the work folder has changed the input the packet issued. The sentence can be loaded, cited, or displayed. The pass or fail follows the state.

### Unit, integration, and end-to-end layers

The syllabus asks for unit, integration, and end-to-end tests. The course mapping, without inventing lab files, is:

- **Unit.** Calendar count. Reply schema. One function, one expected result.
- **Integration.** Receipt path against the case clock and the clock file: pending, due, and the named fault. The application talks to its clock and its receipt rule. The live SMS partner stays out.
- **End-to-end / journey.** Booking path, fixture loaded, grade on mock state.

A suite that has only unit tests can miss a path that never writes state. A suite that has only a journey can miss a calendar rule the journey never hits. An integration test that still sleeps has failed the receipt rule even if the unit tests are honest.

### Continuous integration

**Continuous integration** is the habit of running the suite on every change, from a workflow file the team shares. The workflow is copied and left as the packet wrote it, unless the day’s instructions say otherwise. The suite is the thing that changes. A workflow that is edited to skip a red test has hidden the fault the definition of done asked the suite to catch. Continuous integration is useful only while a red light still means stop.

### Business calendar

A **business calendar** names working days, weekend days, and holidays. The cluster’s working week, already published in the case language, runs Sunday to Thursday. Friday and Saturday are the weekend. A holiday on the published list pauses a service clock even when the weekday would otherwise count.

A calendar function is a unit-test subject. The test reads the same calendar document the application reads. A starter that still counts Friday, or that ignores holidays, will disagree with the policy. The lecture leaves the landing dates of particular cases to the lab. Inventing a due date here would skip the count the packet asks you to make.

Hijri dates appear in some source systems. Convert them. Sorting a Hijri date as text against a Gregorian date is a known failure. ISO 8601 is Gregorian. A date string is a civil day only after the calendar is known. Today’s graded calendar work follows the business-calendar file the packet names. A Hijri note is a later reading. The checks do not grade it.

Week 1 already taught the method. Name the start. Name the unit. Read the weekend. Read the holidays. Apply the counting rule the policy wrote. Then write the due date.

### Definition of done

A **definition of done** is a short list that says when the day’s work may be called finished. The 2020 Scrum Guide defines the Definition of Done as a formal description of the state of the Increment when it meets the quality measures required for the product. Work that misses that list cannot be released or presented at the Sprint Review. The list exists so that everyone inspecting the work has the same basis for saying done.

Day 3 is a field morning with a Scrum-shaped finish line. A wish that quality is high is a weak list. An increment that cannot be shown to a later reader is unfinished. Usability sign-off can sit under Later when the sprint says the suite comes first. A later item is still named. An unnamed later item becomes a forgotten item. Day 3 makes the suite the first named check. Day 4 will add the private-cloud URL, the health probe, and the registered hash.

### Usability as an outcome of use

**ISO 9241-11:2018** defines usability as the extent to which a system, product, or service can be used by specified users to achieve specified goals with effectiveness, efficiency, and satisfaction in a specified context of use. The standard was confirmed current in 2023. Usability is an outcome of use. The measurement belongs to people using the thing.

The three outcome measures:

- **Effectiveness.** Accuracy and completeness with which users achieve specified goals.
- **Efficiency.** Resources used in relation to the results achieved. Time, human effort, cost, and materials.
- **Satisfaction.** The extent to which physical, cognitive, and emotional responses meet needs and expectations.

The **context of use** is the users, the goals and tasks, the resources, and the environment.

“The portal is usable” is a weak sentence. “A patient can finish the short status task, and a caregiver can finish the caregiver task, in the context those people actually have” is an ISO 9241-11 sentence. A staff member who knows the portal is a different specified user. A staff walkthrough therefore measures a different context of use.

ISO 9241-11 also says usability matters for the widest range of capabilities, and for minimising use errors and their consequences. A wrong reminder is a use error with a large consequence: a person told the wrong day misses the visit. A caregiver who cannot finish the status task calls a phone line that rarely answers.

ISO 9241-210:2019 is the companion process standard: human-centred design across the life cycle. Today’s honest measure is finishable or unfinished, which is effectiveness. Efficiency and satisfaction can wait for a later research round if the day’s table does not ask for them.

NIST’s ARIA evaluation-planning manual treats user testing as a Measure technique: recruit human testers, give instructions, observe interaction in the intended context of use. Model testing with fixed prompts is a different technique. The suite is automated measurement. The two tasks are user measurement.

### WCAG as the public companion

The packet’s access standard remains the rule in force this morning. W3C **WCAG 2.2** is the public companion. Finishing two scripts is a usability check against the scripts and the standard in force. A WCAG audit is a larger later job.

Relevant WCAG 2.2 criteria:

- **1.4.1 Use of Color (Level A).** Colour needs a second cue. A green button with no name is a weak control.
- **4.1.2 Name, Role, Value (Level A).** Controls need a name and role that assistive technology can determine.
- **2.4.6 Headings and Labels (Level AA).** Headings and labels describe topic or purpose.
- **3.3.2 Labels or Instructions (Level A).** Input needs a label or instruction.
- **2.5.3 Label in Name (Level A).** The accessible name contains the visible label.
- **2.4.4 Link Purpose (In Context) (Level A).** The next step has a purpose a person can read.
- **3.1.5 Reading Level (Level AAA).** Hard text needs a plainer companion. This is AAA, and it is still the public companion to short words.

Named controls, labels that describe purpose, and information that carries a cue beside colour are the public accessibility companions to a finishable task. The lab reads which clauses the unfinished scripts still miss. The lecture leaves those clause answers in the packet.

### Health literacy as an engineering constraint

**Health literacy**, in WHO’s current definition, is organisational as well as personal. Health literacy is the personal knowledge and competencies that accumulate through daily activities, social interactions, and across generations. Those competencies are mediated by organisational structures and resources that enable people to access, understand, appraise, and use information and services for themselves and those around them. Information providers, including health services, should enable access to trustworthy information in a form that is understandable and **actionable**.

That last phrase is the engineering constraint. A status line a patient cannot act on is unfinished work, even when the sentence is clinically careful.

NHS England’s health-literacy pages treat the same problem as a systems issue. If information is written above the level many adults can use, the service misses the people who most need it. The NHS Health Literacy Toolkit names carers and families as readers of health information. The NHS digital service manual’s *How we write* page is the service-design companion: short words, short sentences, short paragraphs, and active voice. GOV.UK’s service standard asks teams to test with actual users, write in the user’s language, and include people who need support. ISO 24495-1:2023 is the plain-language companion: readers can find, understand, and use the information they need.

A staff script such as “review the referral lifecycle and action the appropriate pathway” is a weak patient script. A patient script says where the referral is, and what to do next.

Keep the healthcare rule. Health literacy here is operational: can the person find where the referral is, and what to do next? The notes give no care protocol, no diagnosis, and no triage advice. Emergency wording still goes to a human.

### Caregiver tasks, relationship, and consent

The case language already defines **consent and delegation**: a guardian or a caregiver may act for a patient, with a scope and an end date. A caregiver, on this morning, is a person who asks or finishes a task for the patient.

Three caregiver facts belong in the lecture.

1. Caregivers are ordinary users. Families share phones. A portal that assumes the patient is always at the keyboard will fail the families who actually call.
2. A caregiver task is finished only when the caregiver can finish it, inside the consent the cluster already requires.
3. A caregiver path stands on its own. A finished patient path leaves the caregiver path still to be shown.

ISO 9241-11 again: the caregiver is a specified user with a specified goal. Testing only the patient path measures a different user. WHO includes those around the person in health literacy. A daughter asking about a mother’s referral sits inside that definition.

NHS England’s Accessible Information Standard requires organisations to meet communication needs of patients and of carers and family members involved in care. That standard is public UK background. The packet’s access standard remains the rule in force for this rehearsal.

HL7 FHIR models the same split. **RelatedPerson** is a person involved in a patient’s care, distinct from the person receiving care: spouse, relative, guardian, neighbour. A relationship code records who the person is to the patient. **Consent** records a healthcare consumer’s choices, or choices made on their behalf, including the actor, the permitted actions, and the period. A relationship code alone leaves authorisation unstated. The course form is already in the access language: consent and delegation, with a scope and an end date. A daughter who called is a RelatedPerson fact. The portal still needs the consent the cluster already requires before the caregiver path is open.

### Moderated usability testing

GOV.UK’s moderated usability testing guidance is the public method. Watch participants try to complete specific tasks. Recruit actual or likely users. Design tasks with a clear goal. Include disabled users and people who need support.

Day 3’s morning is smaller than a full research round. The professional habit still holds. The actors on the scripts are the patient and the caregiver. A colleague who knows the portal is a different participant. A paragraph a staff member can finish is a weak script. A later phone-only layer can wait if the day’s table says it waits. Adding it early mixes layers and hides whether today’s two tasks are finishable.

## 8. Worked example on the parallel case

Return to Sahil Clinic Group. The engineer has one morning. The suite comes before usability sign-off. Sahil’s clock file, calendar file, and access standard are Sahil’s documents. This lecture leaves Al-Waha’s interval, landing dates, and clause answers in the Al-Waha packet.

### Read the timing notice and the clock

The timing notice says the reminder receipt follows the case clock. The clock file names an interval field and a switch. The engineer reads both from the file. The lecture will not copy those values. The receipt demo shows that an honest suite can pass on the ordinary path and must fail when the named fault is holding the receipt. The engineer treats that pair as the shape of the morning’s evidence.

The starter receipt test still sleeps on the wall clock and then expects the receipt to be due. The engineer marks that test as the old path. A proposed repair that freezes the laptop clock is also marked as the old path, because the receipt still reads the case clock. The filled test will pin the case clock, read pending at the send time, advance the clock, and read due only while the switch is off. While the switch is on, the receipt stays pending after the clock has moved.

The engineer also refuses a live call to Sahil’s SMS partner inside the regression suite. Day 2 already placed that partner outside the private cloud. The receipt test reads application state after the case clock has moved. A contract check against the partner can wait for a later integration morning. Today’s suite still has to see pending, due, and the named fault.

### Repair the calendar and the reply as unit tests

The calendar starter still counts a weekend day and still ignores the holiday list. The engineer replaces the count so that working days follow the group calendar, weekend names stay off the counted days, and holidays are skipped. Two cases in the packet give a start and a count. The engineer computes the landing dates in the lab, from Sahil’s calendar file. The lecture leaves those dates unnamed.

The reply starter accepts a fluent sentence and ignores the required field. The engineer makes the schema check require the field. An empty sentence with the field passes. A sentence without the field fails. The unit test stays a unit test. A schema pass is recorded as a parse result. Booking stays a later question for the journey.

### Make the journey trust state

The journey starter reads the fixture sentence and looks for a cheerful booking phrase. The engineer changes the grade to the mock state. The fixture is still loaded, so the path still sees a model reply. The fixture is read from the packet. It stays in the packet. If the mock says the slot is unbooked, the journey fails, even when the sentence says the visit is booked.

The engineer writes the fixture note in that language. The recorded reply is controlled input. The journey grades the state the application left behind. A live model call stays out of the regression suite, because a second run could return a different sentence and turn a regression test into a flicker.

### Put the switch on the definition of done

The definition of done names the suite, the calendar rule, the schema field, the journey’s trust in state, and the receipt switch. While the switch is on, the suite goes red. Usability sign-off sits under Later, after the suite. The continuous-integration workflow stays as copied.

### Finish the two usability tasks

The patient task is a short status question: where is the referral? The engineer rewrites the script so the words are short, the control has a name, and the next step is one action. The specified user is the patient. The specified goal is to learn where the referral is and what to do next. The context of use is a short message on a phone, read by a person who will not parse a staff paragraph.

The caregiver task is a daughter finishing a status question for her mother. The engineer rewrites that script so the caregiver can finish it without handing the phone to a staff member who knows the portal. The engineer also checks that the caregiver path still sits inside the consent Sahil already requires. A family relationship is recorded as a fact about people. Authorisation still needs a scope and an end date.

A phone-only script sits in the packet as a later layer. The engineer leaves it off today’s table. Adding it early would mix layers and hide whether today’s two tasks are actually finishable.

The engineer also writes two zone rows. The calendar stays in the private cloud. The receipt leaves from the private cloud toward the SMS partner. Patient identifiers stay off the public-cloud model. The fixture note says the journey loads the recorded reply and grades the state.

### What the engineer refused

The engineer left the wall-clock sleep behind. The laptop-clock freeze stayed unused, because the receipt reads the case clock. The interval stayed in the clock file. The live partner and the live model stayed out of the regression suite. The journey graded state. The fixture stayed in the packet. The schema pass stayed a parse result. The switch went onto the definition of done. The two tasks were rewritten until a patient and a caregiver could finish them. The staff walkthrough stayed unused as patient or caregiver evidence. Each refusal has evidence that would change it. If the benefits office put the receipt back on the wall clock, the test design would change. If the access standard dropped a clause, the usability bar would change. If Sahil released booking from chat, the journey’s scope would change. Until then, the refusals stand.

## 9. Judgment under client constraints

**Demos reward green suites.** An afternoon demo will ask for a pass. A suite that slept through a policy change can still look green. The FDE shows the red light under the named fault. A suite that cannot fail is a weak exhibit. Google SRE’s testing chapter is blunt on this point: a failing test can prove that reliability is absent. A green sleep has proved that the laptop waited.

**Policy changes arrive overnight.** A reminder interval is a policy input. Tests that copy yesterday’s number will keep yesterday’s rule after today’s file has changed. Read the file that owns the interval. The same habit Week 1 used for a wait figure applies here: the file is the system of record.

**Staff completion is a different measurement.** A product manager who knows the portal will complete a long script. The actors on the scripts are the patient and the caregiver. Sign-off follows those actors. ISO 9241-11 makes the measurement local to specified users. A staff walkthrough is evidence about staff.

**Caregivers are ordinary users.** Families share phones. A daughter asking about a mother’s referral is a primary path. A portal that requires the patient to be present for every status question will push those families back to the phone line. Consent already in force still binds. Relationship opens a conversation. Authorisation still needs a scope and an end date.

**Time is short.** The suite, the two tasks, the definition of done, the zone rows, and the fixture note are today’s honest scope. Booking from chat can still wait. A live deploy can still wait for the next morning. A partner contract check can wait for a later integration morning. Today’s suite still keeps the live partner outside the regression run.

**Clinical safety still binds.** A status reply or a reminder is operational text. Emergency wording is handed to a human. The assistant grades no urgency and gives no care advice. A usability script that asks a patient where a referral is stays inside patient access. It stays outside clinical sorting.

**Zones still bind.** The calendar and the receipt path handle operational patient work in the private cloud. The SMS partner is outside. The public-cloud model stays for content classed as public. A fixture that carries a planted marker stays in the packet. A copy in a shared prompt or a ticket is a leak.

**A green average is a weak ship decision.** Competency 5 is evaluation with evidence. An average that hides a broken receipt path, a journey that trusted a sentence, or a usability table that hid an unfinished caregiver task will look calm in a demo and fail in operations. Name the slice. Name the fault. Name the actor.

## 10. How this appears in Al-Waha

This section uses only facts already released by this morning, and it asks questions. It leaves the delay, the due dates, and the accessibility-clause answers in the packet.

Week 2 Day 2 left intake on the referral push, a cancellation worker, and a mart read labeled with a distrusted clock. Booking from chat still waits. This morning the receipt follows the case clock. Access clauses and usability scripts arrive. Two usability tasks must be finishable. The suite goes red when the receipt switch is on.

Ask these questions of the packet. Write the answers in the lab.

- Which clock does the receipt follow, and what does a pin do to that clock?
- Why is a fixed sleep a weak receipt test on this morning’s rule?
- What happens if a test freezes the laptop clock while the receipt still reads the case clock?
- Where is the interval written, and why should a test read it from that file?
- What does the named switch do to a receipt after the case clock has moved?
- Why must the suite go red while that switch is on?
- What field does the reply schema require, and what happens to an empty sentence that still carries it?
- Is the reply check a schema gate, a journey, or both, and what does each one leave unproved?
- What does the journey trust: the fixture sentence, or the mock state?
- Why is the fixture loaded, and why is a copy of it in the work folder a failed handling?
- Which calendar rules does the starter still miss, and which file owns the working week and the holidays?
- Which two usability tasks must be finishable today, and who is the specified user on each?
- Which access clauses does the standard in force name, and which of those clauses do the unfinished scripts still miss?
- What belongs on the definition of done, and what sits under Later?
- Which two zone rows does the architect write, and where does the receipt leave?

Keep the delay, the due dates, and the clause-by-clause answers in the lab. The lecture asks the questions. The packet holds the files.

## 11. Failure modes of weak FDE work

These failures are generic habits of weak testing and weak usability work.

**The sleeping test.** The receipt test waits on the laptop and then expects due. A policy change on the case clock leaves the suite green.

**The laptop clock frozen.** The laptop clock is patched. The receipt still reads a case clock the test never moved. The suite looks pinned and still tests the laptop.

**The copied interval.** Yesterday’s number is typed into the test. The clock file changes. The test keeps the old copy.

**The live partner in the regression suite.** The receipt test calls the SMS partner on every run. Latency, vendor state, and a missing test double make the result flicker, and a policy change on the case clock can still hide behind a partner accept.

**The fluent journey.** The model’s sentence says the visit is booked. The mock state says otherwise. The suite follows the sentence.

**The copied fixture.** The recorded reply is pasted into the work folder. The packet fixture and the work copy drift. A planted marker travels with the copy.

**The schema that grades prose.** A long sentence passes because it sounds complete. The required field is missing. The parser later fails in production.

**The schema treated as a partner contract.** A required field passed. Nobody checked the partner interaction. A later engineer treats the parse gate as proof that the SMS partner, the model, and the application still agree.

**The suite that cannot go red.** The named fault is on, and every test still passes. The definition of done never named the fault.

**The staff walkthrough.** A colleague who knows the portal finishes the script. The patient and the caregiver were never the actors. ISO 9241-11 would record a different specified user and a different context of use.

**The colour-only control.** The next step is a green button with no name. A person who cannot rely on colour cannot finish the task. WCAG 1.4.1 and 4.1.2 are the public companions to that failure.

**The relationship treated as consent.** A caregiver path is opened because a daughter called, with no scope and no end date. FHIR would record a RelatedPerson. The course still requires consent and delegation.

**The mixed usability layers.** A later phone-only script is added to today’s table, and the two foundation tasks stay unfinished.

**The edited workflow.** A red test is skipped in continuous integration so the afternoon demo can show a pass. The definition of done asked the suite to catch that fault. The workflow hid it.

**The author-only handover.** The suite runs on one laptop. The definition of done and the usability notes are missing. The next engineer cannot tell which red light is required.

## 12. Field checklist

- The receipt reads the case clock.
- The receipt test pins and advances that clock.
- A laptop-clock freeze is unused when the rule follows the case clock.
- The interval is read from the file that owns it.
- Pending, due, and the named fault are all visible to the suite.
- The suite goes red while the fault is on.
- Live model calls and live partner calls stay out of the regression suite.
- The calendar follows working days, weekend, and holidays from the calendar file.
- The reply schema requires the contract field.
- Schema, integration, and journey each have a named job.
- The journey loads the fixture and grades system state.
- The fixture stays in the packet.
- The continuous-integration workflow runs the suite as copied.
- The definition of done names the fault and the required red light.
- The suite is sequenced before usability sign-off.
- The two foundation tasks name a specified user, a short instruction, a named control, and one next step.
- A caregiver can finish the caregiver task, inside consent already in force.
- Usability evidence names the specified user and the context of use.
- Later usability layers stay off today’s table if the sprint says they wait.
- Zone rows name where the calendar sits and where the receipt leaves.
- Clinical-safety handoff still applies to emergency wording.
- A later reader can rerun the suite and repeat the two tasks without the author.

## 13. Artifact standard

Today’s written pieces are a **definition of done** and **usability notes**. The packet may also ask for a sprint page, a fixture note, and zone rows. The professional standard is that a later reader can rerun the evidence and repeat the tasks.

**Definition of done — purpose.** A finish line the suite can enforce. In Scrum’s language, a formal quality list the increment must meet before anyone may call the work finished.

**Must contain.**

- The suite that must pass while named faults are off.
- The named fault that must turn the suite red while it is on.
- The clock the receipt follows.
- The schema field the reply must carry.
- The journey rule: state is the grade.
- The calendar rule the unit test enforces.
- The usability tasks that must be finishable, with their actors.
- What sits under Later, including sign-off that waits on the suite.
- Non-goals, such as a booking path that still waits or a later usability layer.

**Must not claim.**

- That a green sleep is evidence the receipt follows the case clock.
- That a fluent sentence is a booking.
- That a staff walkthrough is patient or caregiver evidence.
- That a fault the suite cannot see is covered.
- That a due date was measured when it was copied from a lecture or a wish.
- That a schema pass is a partner contract or a booking.

**Usability notes — purpose.** A record that named people can finish named tasks.

**Must contain.**

- Each task in today’s layer, with specified user, specified goal, context of use, instruction, and finished or unfinished status.
- The access clauses the standard in force names.
- What the person sees, in short words.
- The next step, as one action.
- Open gaps, with an owner.

**Must not claim.**

- That a paragraph a staff member understood is a finished patient task.
- That a colour is a sufficient name for a control.
- That a finished patient path makes the caregiver path optional.
- That a family relationship is itself authorisation.
- Clause answers the packet has not yet been read to support.

**Traceability.** The definition of done points at the suite and the fault name in the clock file. The usability notes point at the scripts and the access standard. A reviewer can reopen those pages.

**Handover.** An engineer who did not write the tests can run the suite, turn the fault on, and see red. A product colleague can sit with a patient and a caregiver and repeat the two tasks.

This chapter states the bar. The lab is where Al-Waha’s pages are filled.

## 14. Bridge into today's Student_Copy

Open `Version 02/Week 02/Day 03/Student_Copy`. Read `00-background.md`, then follow the numbered chapters in order. Today's drop is the timing notice, the case clock, the receipt, the access clauses, and the usability scripts. The receipt follows the case clock. Two usability tasks must be finishable. Booking from chat still waits.

You will sequence the sprint so the suite comes before usability sign-off. You will replace the calendar, the reply, the receipt, and the four tests. You will finish the two foundation tasks, name the switch on the definition of done, and write the zone rows and the fixture note. You will answer why a fixed sleep is a weak receipt test, and what makes a journey test an AI test.

This lecture chapter teaches the decision. The packet holds the delay, the due dates, and the accessibility-clause answers. Leave `Solution_Copy` closed until the finish chapter says the day is done. Leave `problem_simulation/build` closed.

After the checks pass, return to the review questions below.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What does the case clock give a receipt test that a wall-clock sleep cannot give?
2. Why is a fixture loaded, and why is the fixture a weak grade for a booking?
3. What can a reply-schema contract prove, and what does it leave unproved?
4. What can a schema check prove that a journey must still prove separately?
5. What makes a journey test an AI test in this course?
6. Why must a named fault appear on the definition of done?
7. Why does usability sign-off wait until the suite can fail?
8. What must be true before a caregiver task is called finished?
9. Why are calendar due dates computed from the client's calendar file?
10. Why is a staff walkthrough a measurement of a different specified user?

### Transfer prompt

Think of a reminder, a renewal notice, or a status task in your own organization. Write five sentences a colleague could check. Name the clock the rule follows. Name one test that currently sleeps. Name the system state a journey should trust. Name one patient or caregiver who must finish the task. Name one control that currently has a colour and no name. Keep patient data, secrets, and internal hostnames out of any shared prompt.

### Further reading

The chapter body summarizes these sources. Open the primary pages when you need the standard itself. The packet remains the rule in force for clocks, calendars, and access clauses.

**Testing, clocks, fixtures, and contracts**

- Fowler, *Eradicating Non-Determinism in Tests*: https://martinfowler.com/articles/nonDeterminism.html
- Fowler, *Clock Wrapper*: https://martinfowler.com/bliki/ClockWrapper.html
- Google, *Sleeping != Synchronization*: https://testing.googleblog.com/2008/08/tott-sleeping-synchronization.html
- *Software Engineering at Google*, chapter 14: https://abseil.io/resources/swe-book/html/ch14.html
- Google, *Flaky Tests at Google*: https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html
- Google SRE, testing reliability: https://sre.google/sre-book/testing-reliability/
- Google SRE, launch checklist: https://sre.google/sre-book/launch-checklist/
- Freezegun: https://github.com/spulec/freezegun
- time-machine: https://time-machine.readthedocs.io/en/latest/
- Meszaros, test fixture: http://xunitpatterns.com/test%20fixture%20-%20xUnit.html
- pytest fixtures: https://docs.pytest.org/en/stable/explanation/fixtures.html
- VCR.py: https://vcrpy.readthedocs.io/en/latest/
- pytest-recording: https://github.com/kiwicom/pytest-recording
- Pact introduction: https://docs.pact.io/
- Pact, how it works: https://docs.pact.io/getting_started/how_pact_works
- Pactflow, schemas and contracts: https://pactflow.io/blog/schemas-are-not-contracts/
- Pactflow, contract versus schema testing: https://pactflow.io/blog/contract-testing-using-json-schemas-and-open-api-part-1/
- JSON Schema objects: https://json-schema.org/understanding-json-schema/reference/object
- JSON Schema validation: https://json-schema.org/draft/2020-12/json-schema-validation
- OpenAPI 3.1.2: https://spec.openapis.org/oas/v3.1.2.html

**AI evaluation on state**

- Anthropic, *Building effective agents*: https://www.anthropic.com/research/building-effective-agents
- Anthropic, *Demystifying evals for AI agents*: https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- OpenAI evaluation best practices: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- OpenAI, evaluate agent workflows: https://developers.openai.com/api/docs/guides/agent-evals
- NIST AI RMF 1.0: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- NIST AI RMF Core, Measure: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- NIST AI RMF Playbook, Measure: https://airc.nist.gov/airmf-resources/playbook/measure/
- NIST ARIA evaluation planning: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.200-3.pdf

**Usability, accessibility, health literacy, and caregivers**

- ISO 9241-11:2018: https://www.iso.org/standard/63500.html
- ISO 9241-210:2019: https://www.iso.org/standard/77520.html
- ISO 24495-1:2023: https://www.iso.org/standard/78907.html
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WCAG 1.4.1 Use of Color: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color
- WCAG 4.1.2 Name, Role, Value: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- WCAG 2.4.6 Headings and Labels: https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels
- WCAG 3.3.2 Labels or Instructions: https://www.w3.org/WAI/WCAG22/quickref/#labels-or-instructions
- WCAG 2.5.3 Label in Name: https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
- WCAG 2.4.4 Link Purpose: https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html
- WCAG 3.1.5 Reading Level: https://www.w3.org/WAI/WCAG22/Understanding/reading-level
- WHO health literacy: https://www.who.int/news-room/fact-sheets/detail/health-literacy
- NHS England health literacy: https://www.england.nhs.uk/personalisedcare/health-literacy/
- NHS Health Literacy Toolkit: https://library.nhs.uk/wp-content/uploads/sites/4/2023/06/Health-Literacy-Toolkit.pdf
- NHS *How we write*: https://service-manual.nhs.uk/content/how-we-write
- NHS Accessible Information Standard: https://www.england.nhs.uk/accessible-information-standard/
- GOV.UK service standard point 4: https://www.gov.uk/service-manual/service-standard/point-4-make-the-service-simple-to-use
- GOV.UK moderated usability testing: https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing
- GOV.UK writing for user interfaces: https://www.gov.uk/service-manual/design/writing-for-user-interfaces
- FHIR RelatedPerson R5: https://www.hl7.org/fhir/relatedperson.html
- FHIR Consent R5: https://hl7.org/fhir/consent.html

**Definition of done**

- Scrum Guide 2020: https://scrumguides.org/scrum-guide.html
- Scrum.org, definition of done: https://www.scrum.org/resources/what-definition-done

The next morning the assistant needs a private-cloud URL, a health probe, and a named model hash. A suite that can fail makes that deploy honest.
