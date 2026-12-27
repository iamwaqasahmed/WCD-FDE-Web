# Week 2 Day 03 — Tests that can fail, and an experience people can finish

This chapter is the lecture for the third morning of Week 2. Read it before the lab. It teaches tests that can fail, a receipt that follows a pinned clock, and an experience a named person can finish. Public sources include Fowler on non-determinism, clock wrappers, and the test pyramid, ApprovalTests on golden files, Hypothesis on property tests, Pact on schema and contract, Anthropic on regression versus capability evals, ISO 9241-11, WCAG 2.2 including status messages, and the packet’s access standard as the rule in force. The chapter does not do the day’s work for you.

The rehearsal client remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient’s record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant leaves diagnosis, triage, and care advice with a clinician.

The parallel case is **Sahil Clinic Group**, an invented private clinic group. The skill is the same skill you will need at Al-Waha: pin the clock the rule follows, grade a journey on system state, keep a suite that can go red, and finish tasks with the people the scripts actually name.

## 1. Field vignette on a parallel case

The fictional Sahil Clinic Group runs a patient-benefits portal. Families use it to check whether a visit is still covered, to read a short status line about a referral, and to receive a reminder before an appointment. A person who is told the wrong day misses the visit. A caregiver who cannot finish the status task calls a phone line that rarely answers.

On a Sunday morning the engineering lead shows a green suite. The reminder test slept for a fixed wait on the laptop, then asked whether the receipt was due. The sleep finished. The receipt looked due. The suite stayed green. Overnight, the benefits office had changed the reminder policy. The new rule said a receipt becomes due only after a named wait on the **case clock**, the pinned time the rehearsal uses. The laptop sleep followed the **wall clock**, the clock the operating system reports. The test never moved the case clock. It slept through the policy change and still reported success. The lead treated the green light as evidence that the reminder path was ready for the afternoon demo.

A second green light sits on the journey test. The model fixture contains a fluent sentence: the visit is booked, the reminder is on its way, and the family can rest. The journey test reads that sentence, compares it with a stored **golden file** of yesterday’s prose, and marks the path as passed because the words still match. The mock state behind the sentence still says the slot is unheld. A fluent sentence, a matching golden file, and a booked slot are three different objects. The suite trusted the words. Anthropic’s January 2026 note on agent evaluation uses the same split: a flight-booking agent might say the flight has been booked, while the outcome is whether a reservation exists in the environment’s database. Sahil’s suite had graded the sentence and left the reservation unread.

A third problem sits on the product desk. Two usability tasks were written as paragraphs a staff member could finish. The first asks a patient where the referral is. The second asks a daughter to finish a status task for her mother. Both scripts still assume a reader who will parse a long instruction, infer a control from its colour, and take several steps without a named next action. After a trial, the patient says the task is done. The status line never changed, and assistive technology never announced a result. GOV.UK’s usability-benchmarking guidance treats that moment as **false completion**. ISO 9241-11 would also call the staff walkthrough a measurement of a different specified user.

A fourth exhibit sits beside the suite. Someone proposes to “add chaos” by randomly delaying the SMS partner during the afternoon demo. The clock file already names one controlled break: a switch that holds the receipt pending after the case clock has moved. A random delay would hide whether that named fault can still turn the suite red. The visiting forward deployed engineer is asked to keep the tests green before the afternoon demo. The engineer asks a different set of questions. Which clock does the receipt follow? What happens to the suite when the named fault holds the receipt pending? Does the journey trust system state, or a golden sentence? Can the patient finish a self-access status task, and can the caregiver finish a proxy task inside consent already in force?

## 2. Why this day exists in an FDE engagement

Week 2 Day 2 wired the assistant to feeds. Referrals and cancellations arrived from cluster systems. A mart wait stayed a claim. An SMS receipt, on that day, was the partner’s accept or reject for one send. A worker that can consume an event can still ship a reminder path that nobody can test honestly. Day 3 exists because a suite that cannot fail is a weak handover, and because a correct receipt that a person cannot act on is still a failed service.

The syllabus places testing fundamentals on this morning: unit, integration, and end-to-end tests for the application and the workflow, plus a check that the experience is usable before deployment. The engagement lifecycle names the movement as tests that can fail, a receipt that follows the case clock, and users who need short tasks. The competency under load is evaluation with evidence. A journey test trusts system state. A fluent sentence is a fixture. An average that hides a broken receipt path is a weak ship decision.

The day also protects Day 4. A private-cloud URL and a health probe cannot rescue a receipt that follows a clock the suite never moved. Google’s site-reliability writing on testing reliability is the operations companion: a failing test can prove that reliability is absent.

Yesterday’s receipt was the partner’s yes or no for one text. Today the receipt follows time. Pending means the wait the clock file owns has yet to elapse. Due means that wait on the case clock has passed.

Usability sits on the same morning because low-literacy self-access and caregiver or proxy use are engineering constraints. NIST’s evaluation-planning writing treats automated model checks and user testing as separate Measure techniques. Week 3 will later run capability evals on live behaviour. This morning’s suite is a **regression** suite: it protects what already works, and it must be rerunnable by an engineer who did not write it.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Distinguish the **case clock** from the **wall clock**, and explain why a fixed sleep is a weak receipt test.
2. Explain **non-determinism** in a regression suite, and name the causes this morning actually touches: isolation, asynchrony, remote services, and time.
3. Wrap the clock the rule follows, pin it, and advance it, and refuse a repair that freezes a different clock.
4. Use a **fixture** as controlled input, keep the fixture as input, and treat a **cassette re-record** as a named decision.
5. Distinguish a **golden file** from a **semantic assert**, and grade a journey on state.
6. Enforce a **reply-schema** parse gate, and distinguish that gate from a **contract test** between two systems.
7. Run **unit**, **integration**, and **journey** tests as a **test pyramid**, use a **property test** to hunt an invariant, and leave the continuous-integration workflow as copied.
8. Put a **named fault** on the **definition of done**, so the suite goes red when that fault is on, and keep chaos experiments off that list.
9. Judge **low-literacy self-access** and **caregiver or proxy** use as two specified users, including **false completion**, named controls, one next step, and WCAG 2.2 **4.1.3 Status Messages**.
10. Keep the **Accessible Information Standard** as communication support, distinct from consent and delegation.
11. Count a service clock on the **business calendar** the client actually uses, without inventing a due date in a lecture.
12. Write **definition-of-done** and **usability notes** a later reader can act on.

You should also be able to refuse five tempting moves: keeping a sleep because it once went green; grading a journey by a golden sentence; signing off usability from a staff walkthrough; treating a schema pass as a booking; and treating a family relationship as authorisation.

## 4. Prerequisites, and a statement that the chapter does not cover the lab steps

This chapter assumes Week 1 and Week 2 Days 1 and 2.

From Week 1 you already hold these habits. A claim stays a claim until a file or a measurement supports it. The SLA clock counts working days. Friday and Saturday are the cluster weekend. Holidays sit on a published list. A tool result beats a fluent sentence. Structured output buys parseability. The assistant does not grade urgency. A number on a slide is a weak system of record.

From Week 2 Day 1 you already hold sign-in. A patient and a coordinator can open the assistant. Booking from chat still waits.

From Week 2 Day 2 you already hold the feeds. Intake can subscribe to a push. A cancellation replay does not book twice. An SMS receipt, on that day, was the partner’s accept or reject. WhatsApp sat beside SMS. The mart wait stayed a claim. The SMS partner sits outside the private cloud.

This chapter does not cover the lab steps. It does not tell you which command to run, which file to replace, which wait the clock file holds, which date a calendar case lands on, which accessibility clause a script still misses, which name the receipt switch carries, or which planted marker a fixture holds. Those discoveries belong to the day’s packet. Read the chapter for the decision. Open `Student_Copy` for the work. The expert companion after this chapter holds remaining mechanisms. It does not do the lab either.

## 5. Mental model

Hold nine objects in mind.

**The case clock** is the pinned time the rehearsal uses. A receipt follows this clock. A test that wants a receipt to become due advances the pinned time. The wall clock on the laptop is a different object. Fowler’s clock-wrapper rule is the design form: if code needs the current date or time, the code reads a wrapper a test can seed, freeze, and move.

**The fixture** is controlled input. Gerard Meszaros defines a test fixture as everything that must be in place to run a test and expect a particular outcome. A recorded model reply is a fixture. The journey loads it and keeps the packet file where it was issued. The sentence is evidence of what the model said. The mock state is evidence of what the system did. A **cassette** is the industrial form of that recording. Re-recording a cassette is a named decision.

**The golden file and the semantic assert** are two grades. A golden file stores yesterday’s output and fails when today’s output differs. A semantic assert checks meaning or state: a required field, a booked slot, a pending receipt. A golden sentence can match while the slot stays unheld. The journey’s grade is semantic.

**The schema** is the shape a reply must have. Structured output buys parseability. A schema test asks whether one system can parse one reply. A contract test asks whether two systems still agree on the interactions they actually use.

**The journey** is the end-to-end path. It walks booking, state, and reply. It trusts the recorded outcome. The model’s sentence can still be loaded, cited, or displayed. The pass or fail follows the state. In Anthropic’s language, the sentence is transcript. The reservation row is outcome.

**The pyramid** is the shape of the suite. Many unit tests sit at the base. Fewer integration tests sit in the middle. A small number of journeys sit at the top. Each layer has a job.

**The named fault** is one controlled break, with an expected red light. Chaos engineering is a later practice that experiments on a running system to discover unknown weaknesses. The definition of done names the fault.

**The specified user** is ISO 9241-11’s unit of usability. Today’s honest measure is effectiveness: the named person finishes the named task. False completion is unfinished work. Low-literacy self-access and caregiver or proxy use are two specified users. A staff member who knows the portal is a third.

**Communication support and consent** stay two records. The Accessible Information Standard, public UK background, is about formats and the help a person needs to receive information. Consent and delegation are about who may act, with a scope and an end date.

```
Wall clock (laptop) ----sleep----> elapsed laptop time
Case clock (pinned) --advance---> receipt pending or due

Golden sentence (fixture) ------> same words as yesterday
System state (mock / record) ---> booked, held, pending, due
Journey result follows state

Named fault on -----------------> suite must go red
Self-access patient -----------> finishes own status task
Caregiver / proxy --------------> finishes a task for the patient
False completion ---------------> person thinks done; goal unmet
```

Calendar time sits beside receipt time. A service clock that counts working days reads a business calendar. The lecture does not compute Al-Waha’s due dates. The lab reads the calendar file.

## 6. Decision rules and heuristics

**Pin the clock the rule follows.** If a receipt becomes due after a wait on the case clock, the test sets that clock. A sleep on the wall clock tests the laptop. Freezing the laptop clock while the receipt still reads a case clock the test never moved leaves the rule untested.

**Advance the pinned time. Leave the sleep out of the receipt test.** Follow the clock guide in the packet. A fixed sleep can pass on a fast morning and fail on a slow one, and it can stay green after a policy change the sleep never saw.

**Read the wait from the file that owns it.** A number typed into a test is a second copy of the rule. When the policy changes, the copy stays old. The lecture does not type Al-Waha’s wait.

**Keep live partners and live models out of the regression suite.** Use a fixture or a double. A later contract check against the partner is a different job. A later capability eval can sample live behaviour.

**Load the fixture. Keep the fixture as input. Re-record a cassette only as a named decision.** A copy in the work tree is a second, unmarked source. A planted marker stays in the fixture. A silent re-record hides drift.

**Grade meaning and state. Use a golden file only for a stable structured artefact.** A golden sentence is a prose snapshot. A semantic assert reads the booking row, the receipt state, or a required field.

**Hunt invariants with a property test. Leave packet dates to the lab.** A weekend day never increments the working-day count. A holiday never increments it. A property test that prints a landing date has become a packet-date printer.

**Require the schema field the contract names.** An empty sentence with the required field can pass. A fluent sentence without the required field fails. Shape is the first gate. Truth comes later, from state or from a tool.

**Give each pyramid layer a named job.** Calendar count and reply schema are unit tests. The receipt path against the case clock is the integration test. Booking, fixture, and mock state are the journey.

**Put the named fault on the definition of done. Keep chaos off that list.** While the switch is on, the suite must go red. A random partner delay cannot replace that named red light.

**Sequence automated evidence before user evidence.** A walkthrough on a path the suite has not yet made honest will bless a broken receipt.

**Name two specified users.** Low-literacy self-access is the patient finishing their own short status task. Caregiver or proxy use is a different person finishing a task for the patient, inside consent already in force. Communication support is a third fact, and it is not itself consent.

**Count false completion as unfinished.** Ask what the person believes happened. Compare that belief with the state.

**Announce a status message without taking focus.** WCAG 2.2 **4.1.3 Status Messages** asks that a success, wait, progress, or error line can be presented by assistive technology without receiving focus.

**Keep clinical urgency with a clinician.** Emergency wording is handed to a human.

**Leave the continuous-integration workflow as copied.** A workflow edited to skip a red test has hidden the fault the definition of done asked the suite to catch.

## 7. Technical foundations

### Non-determinism, and why a green suite can be worthless

Martin Fowler’s 2011 article *Eradicating Non-Determinism in Tests* is the primary testing source for this morning. A test is **non-deterministic** when it passes sometimes and fails sometimes with no noticeable change in code, tests, or environment. When a regression test goes red, the engineer no longer knows whether a bug arrived or the test flickered. Once people shrug at a red light, the suite has stopped being a bug detector.

Google’s 2016 note on flaky tests records the same cost at fleet scale. Fowler’s point for this morning is sharper than flakiness. A suite that cannot go red fails in the other direction. The Sahil vignette is that failure.

Fowler lists five common causes: lack of isolation, asynchronous behaviour, remote services, time, and resource leaks. Day 3 touches the first four.

**Isolation.** Tests need a well-known starting state. A journey that copies a fixture into the work folder, or that leaves mock state from a previous run, has lost isolation. The course form is: load the packet fixture, read the mock, leave the packet file where it is.

**Asynchronous behaviour.** The common mistake is a bare sleep. Fowler’s two bites are cost and false failure. The sleep wastes time and is still sometimes too short. Day 3’s receipt waits on a business wait that lives on the case clock. A laptop sleep cannot see a policy change.

**Remote services.** Live partners make tests slow and non-deterministic. Fowler’s remedy is a test double, plus periodic **contract tests** that check the double still matches the remote system. Day 3’s receipt test reads application state after the case clock has moved. A later contract test against the SMS partner sits outside this morning’s suite.

**Time.** Fowler writes that few things are more non-deterministic than a call to the system clock. Wrap the clock so a test can seed it, freeze it, and move it. The course form is the case clock.

**Quarantine.** Fowler’s first move for an existing flicker is to quarantine it, then fix it. Day 3’s starter sleep is the old path. The filled test replaces it.

### Case clock, wall clock, sleep, and the clock wrapper

The **wall clock** is the time the operating system reports. Sleep can serve a process that truly must wait on real time, such as a human watching a spinner. A business rule the application itself defines needs a stronger control.

The **case clock** is a pinned time the application and the tests can set. The receipt logic reads the case clock, compares it with the send time and the wait the clock file owns, and returns pending or due.

Fowler’s 2005 note *Clock Wrapper* is the shorter form of the same rule: if code needs the current date or time, wrap the system routine so a test can override it. Four advantages follow. The test is fast. The test is stable on a slow laptop. The test can see a policy change, because the wait and the clock are inputs. Pending and due become observable states. The test reads pending at the send time, advances the pinned time, and reads due only while the named fault is off. A sleep that expects due at the end has collapsed three observations into one.

Freezegun and time-machine are industrial clock stubs. The rehearsal’s case clock is the same idea at application level. The clock guide in the packet is the day’s procedure.

Freezing the laptop clock leaves the receipt untested if the application reads a **case** clock. A test that patches `datetime.now` while the receipt reads a pinned case time has frozen the laptop.

Google’s 2008 note *Sleeping != Synchronization* shows a test that waits a minute for a callback and then asserts. A loaded machine can still miss the callback. The honest synchroniser for this receipt is an advance of the case clock, followed by a read of pending or due.

Policy inputs are configuration. A number typed into a test becomes a hidden constant. When the benefits office changes the wait overnight, a copied number stays old. Read the wait from the file that owns the rule.

### Fixtures, record-replay, and a named re-record

A **fixture** is controlled input prepared before the test runs. Meszaros places fixture setup as the first phase of arrange, act, assert, and tear down. pytest uses the same idea: a fixture provides a defined, reliable context. The fixture is arrange. The grade lives in the assertion.

**Record-replay** is the industrial form of a recorded model reply. VCR.py records HTTP requests and responses into a cassette on the first run. Later runs replay the cassette and make no network call. pytest-recording is the maintained pytest plugin; its default replay mode can block unexpected network calls. A recorded model reply is a cassette for a language-model call. Recording keeps the journey stable. A live model call would depend on sampling, latency, and a vendor.

If the remote API changes, someone re-records. That re-record is a **named decision**: who decided, why the old cassette was stale, what changed, and who reviewed it. A continuous-integration job that re-records on every run has turned the cassette into a live call with extra steps. A silent re-record after a red journey can hide a breaking change behind a new fluent sentence. The companion holds VCR’s record modes. The morning decision is simpler: replay by default, and name any re-record.

Four handling rules follow. Load the fixture and keep it as input. A planted marker stays in the fixture. Replay buys stability, and the journey still grades mock state. A re-record is named. VCR also warns that cassettes can capture secrets. A fixture is controlled input and a possible leak path.

| Object | What it is | What it can prove | What it cannot prove |
| --- | --- | --- | --- |
| Fixture sentence | Recorded model reply | The path saw a reply of this shape and text | That a slot was booked |
| Golden file | Stored copy of earlier output | Today’s output still matches yesterday’s | That the output is true, or that state changed |
| Schema result | Required fields present | The application can parse the reply | That the sentence is true |
| Mock / system state | Recorded outcome of the path | Whether the slot was booked, held, pending, or due | That the model’s prose was kind |

### Golden file versus semantic assert

A **golden file**, also called an approval file or a snapshot, stores an earlier output and fails when a later output differs. ApprovalTests describes the habit in one sentence: take a snapshot of the results, and confirm that they have not changed. The habit is useful when the artefact is large, stable, and structured: a generated calendar table, a schema dump, a receipt-state row. A reviewer can read the diff.

A **semantic assert** checks meaning. It asks whether a required field is present, whether a slot is booked, whether a receipt is pending, whether a working-day count skipped a holiday. JSON Schema’s documentation already draws a neighbouring line: schema validation describes surface structure; semantic checks usually need a general-purpose language. In this course, the semantic check is state, a tool result, or a later evaluation.

The two grades fail in different ways. A golden file fails when a comma moves, when a model chooses a synonym, or when a timestamp is printed in a new format. Those failures can be noise. A golden file also stays green when yesterday’s wrong sentence is still yesterday’s wrong sentence. Matching prose is evidence of stability. It is weak evidence of a booking. A semantic assert fails when the meaning changed, even if the sentence stayed fluent.

The frameworks page already holds the course frame: a journey that greps a cheerful booking phrase is a golden-file prose test. The booking row is the semantic grade. Updating a golden file is itself a named decision. A rubber-stamp approval of a new snapshot has blessed whatever the code now prints.

### Property tests as invariant hunters

A **property test** states a rule that must hold for many inputs, then asks a generator to try those inputs. Hypothesis is the Python library for that habit. The engineer writes what should be true. Hypothesis chooses the examples, including edge cases a hand-written table often misses, and shrinks a failing example toward a smaller counter-example.

The useful properties on this morning are invariants. A business-calendar count never increments on a weekend day. A holiday on the published list never increments the count. Adding a working day never decreases the count. A receipt stays pending before the wait on the case clock has elapsed, and becomes due only after that wait, while the named fault is off. Those sentences hunt rules. They do not print the landing date of a packet case.

A weak property test becomes a **packet-date printer**. The engineer copies the lab’s start and count into the test and asserts the date the packet will later grade. That test has frozen one example. The lab computes the dates from the calendar file. A property test, if written, checks the rule across generated starts. Hypothesis documentation treats property-based testing as an addition to unit testing. Keep generated dates inside the test.

### Regression eval versus capability eval

Anthropic’s January 2026 note draws a line this morning needs. A **regression eval** asks whether the system still handles the tasks it used to handle. It should sit near a full pass rate. A decline means something broke. A **capability eval** asks what the system can do well. It often starts at a low pass rate, on tasks the system still struggles with. After a capability later becomes reliable, that task can graduate into the regression suite.

Day 3’s suite is a regression suite. The recorded fixture, the pinned clock, and the named fault exist so an engineer who did not write the tests can rerun them. Anthropic notes that model outputs vary between runs, which is why capability evals often run multiple trials. Week 3 will sample live behaviour. This morning protects the path that already has to work. A capability score cannot bless a receipt that slept.

### Reply schema as a parse gate

A **schema** lists the fields a reply must have. JSON Schema’s `required` keyword lists property names that must be present. A missing required property fails. Extra properties are allowed unless the schema forbids them. OpenAPI uses schema objects to describe request and response bodies. A required field in that schema is a parse gate for the consumer.

In this week’s assistant, a short intent field is the kind of field a schema check can require. An empty sentence can still carry an intent. A long sentence can omit it. Schema checks are unit tests. They answer whether the application can parse this reply. Booking, receipt time, and clinical safety belong to other tests. Structured output is a contract with the parser. It is a weak contract with the world.

### Schema tests and contract tests

Pact’s introduction draws the line this morning needs. **Contract testing** checks an integration point by testing each application in isolation, so that the messages it sends or receives conform to a shared understanding documented in a contract.

A schema or OpenAPI document is a static artefact that describes possible states of a resource. A Pact contract is contract by example: concrete request and response pairs. Pactflow’s writing puts it more sharply: schemas are abstract, contracts are concrete. A schema test asks whether one system matches a schema at a point in time. A contract test asks whether two systems can communicate through agreed interactions.

Provider contract testing asks whether a provider matches its published OpenAPI document. That check is useful. It still leaves unproved whether consumers call the provider correctly, and whether the provider meets consumer expectations.

Day 3’s reply-schema test is a **schema** test. It is a local parse gate. The lecture leaves Pact as a named later check. A required field on the model reply is a local parse gate. A partner receipt is an integration contract. A booking is a state the application records. Fowler already uses **contract tests** for the periodic check that a test double still matches the remote service. Keep the live partner out of the regression suite. Keep a contract check for the day the partner’s shape changes.

### Journey tests on outcome

A **journey test** walks a path a user would care about. The journey loads the fixture, runs the application path, and reads the mock state. If the state says booked, the journey may pass. If the sentence says booked and the state says otherwise, the journey fails.

This is what makes a journey an AI test in this course. The model is in the path, as a fixture. The grade is on the world the application left behind. A journey that greps the sentence for a cheerful word, or that compares the sentence with a golden file of yesterday’s prose, is a prose test.

Anthropic’s note uses the same split. A **transcript** is the complete record of a trial. An **outcome** is the final state of the environment. The glossary already distinguishes **trajectory** from **outcome**. Day 3’s journey grades outcome. A later safety test may grade trajectory, for example approval before write. OpenAI’s agent-evaluation guide asks teams to inspect the trace, then turn the failure into a repeatable test.

The journey needs a known mock state, a known fixture, and a known clock if time is in the path. The sentence can be loaded, cited, or displayed. The pass or fail follows the state.

### Test pyramid, and the three layers the syllabus names

Mike Cohn’s **test pyramid**, restated by Fowler, is a way of thinking about a balanced portfolio of automated tests. A suite should have many more low-level unit tests than high-level tests that drive a whole stack. High-level tests are slower, more brittle, and more prone to non-determinism. Fowler also names an intermediate layer that acts through a service or API. In this morning’s language, that middle layer is the integration test.

The syllabus asks for unit, integration, and end-to-end tests. The course mapping, without inventing lab files, is:

- **Unit.** Calendar count. Reply schema. A property test of a calendar invariant, if written.
- **Integration.** Receipt path against the case clock and the clock file: pending, due, and the named fault. The live SMS partner stays out.
- **End-to-end / journey.** Booking path, fixture loaded, grade on mock state.

The pyramid is a cost and diagnosis rule. A failing unit test names a function. A failing journey names a path. Fowler’s advice is to treat a high-level failure as a missing lower-level test: reproduce the bug with a smaller test, then keep that smaller test. Day 3 still needs the journey, because a schema unit test cannot prove that a slot was booked. An inverted pyramid puts most of the suite in journeys. That shape is slow, and a red journey leaves the engineer unsure which function failed.

### Named fault versus chaos

A **named fault** is one controlled break, with an expected red light. While the switch is on, the receipt stays pending after the case clock has moved. A correct test expects pending. The definition of done names the fault so a later engineer knows which red light is required. The glossary already records the distinction: a named fault is not chaos engineering.

**Chaos engineering**, as the Principles of Chaos Engineering state it, experiments on a system to build confidence that the system can withstand turbulent conditions in production. A chaos experiment defines a steady state, introduces a real-world variable such as a crashed server or a severed network, and looks for a difference. The practice prefers production traffic, continuous automation, and a minimised blast radius.

A named fault asks whether this suite can see this specified break. Chaos asks which unknown weakness appears when the running system is disturbed. Day 3’s ship gate is the named fault. The demo pair — ordinary path passes, fault path fails — is the shape of the morning’s evidence.

### Continuous integration

**Continuous integration** runs the suite on every change, from a workflow file the team shares. The workflow is copied and left as the packet wrote it. The suite is the thing that changes. Continuous integration is useful only while a red light still means stop. The pyramid belongs in that workflow: unit tests first, then integration, then the journey. A workflow that re-records cassettes on every run has left the regression suite.

### Business calendar

A **business calendar** names working days, weekend days, and holidays. The cluster’s working week runs Sunday to Thursday. Friday and Saturday are the weekend. A holiday on the published list pauses a service clock even when the weekday would otherwise count.

A calendar function is a unit-test subject. The test reads the same calendar document the application reads. The lecture leaves the landing dates of particular cases to the lab. A property test may hunt the weekend and holiday invariants. It still leaves the packet dates to the lab.

Hijri dates appear in some source systems. Convert them. Sorting a Hijri date as text against a Gregorian date is a known failure. Today’s graded calendar work follows the business-calendar file the packet names. Week 1 already taught the method: name the start, name the unit, read the weekend, read the holidays, apply the counting rule, then write the due date.

### Definition of done

A **definition of done** is a short list that says when the day’s work may be called finished. The 2020 Scrum Guide defines it as a formal description of the state of the Increment when it meets the quality measures required for the product. The list exists so that everyone inspecting the work has the same basis for saying done.

A wish that quality is high is a weak list. Usability sign-off can sit under Later when the sprint says the suite comes first. A later item is still named. Day 3 makes the suite the first named check. Day 4 will add the private-cloud URL, the health probe, and the registered hash.

### Usability as an outcome of use, including false completion

**ISO 9241-11:2018** defines usability as the extent to which a system can be used by specified users to achieve specified goals with effectiveness, efficiency, and satisfaction in a specified context of use. Usability is an outcome of use.

- **Effectiveness.** Accuracy and completeness with which users achieve specified goals.
- **Efficiency.** Resources used in relation to the results achieved.
- **Satisfaction.** The extent to which responses meet needs and expectations.

“The portal is usable” is a weak sentence. “A patient can finish the short status task, and a caregiver can finish the caregiver task, in the context those people actually have” is an ISO 9241-11 sentence.

**Task completion** is the effectiveness measure this morning can actually take. GOV.UK’s usability-benchmarking guidance asks whether the user completed the task, how long it took, and whether they abandoned it or **thought they had completed it successfully when they had not**. That third case is false completion. A believed success with an unmet goal is unfinished work. The person may not call, because they believe the work is done.

ISO 9241-210:2019 is the companion process standard. Today’s honest measure is finishable or unfinished, including false completion.

### WCAG 2.2 as the public companion, including status messages

The packet’s access standard remains the rule in force. W3C **WCAG 2.2** is the public companion. Finishing two scripts is a usability check. A WCAG audit is a larger later job.

- **1.4.1 Use of Color (Level A).** Colour needs a second cue.
- **4.1.2 Name, Role, Value (Level A).** Controls need a name and role that assistive technology can determine.
- **4.1.3 Status Messages (Level AA).** A status message reports success or the result of an action, a waiting state, progress, or an error, and it does so without a change of context. Assistive technology must be able to present that message without the message taking focus. A referral status line that updates in place, a “still checking” wait, and a short error after a failed lookup are status messages. A silent update, or a colour-only change, leaves a screen-reader user without the result. Search-result lists themselves are not status messages. A brief “no results returned” line can be.
- **2.4.6 Headings and Labels (Level AA).** Headings and labels describe topic or purpose.
- **3.3.2 Labels or Instructions (Level A).** Input needs a label or instruction.
- **2.5.3 Label in Name (Level A).** The accessible name contains the visible label.
- **2.4.4 Link Purpose (In Context) (Level A).** The next step has a purpose a person can read.
- **3.1.5 Reading Level (Level AAA).** Hard text needs a plainer companion.

False completion and 4.1.3 often travel together: a silent status change can leave both a sighted user and a screen-reader user without the result. The lab reads which clauses the unfinished scripts still miss. The lecture leaves those clause answers in the packet.

### Health literacy, self-access, and caregiver or proxy use

**Health literacy**, in WHO’s current definition, is organisational as well as personal. Information providers should enable access to trustworthy information in a form that is understandable and **actionable**. A status line a patient cannot act on is unfinished work, even when the sentence is clinically careful.

NHS England treats the same problem as a systems issue. The NHS Health Literacy Toolkit names carers and families as readers. The NHS *How we write* page asks for short words, short sentences, and active voice. GOV.UK asks teams to test with actual users. ISO 24495-1:2023 is the plain-language companion.

A staff script such as “review the referral lifecycle and action the appropriate pathway” is a weak patient script. A patient script says where the referral is, and what to do next.

**Low-literacy self-access** is the patient using the portal for themselves. The specified user is the patient. The context of use is a short message on a phone. Short words, a named control, and one next step are the engineering form of self-access.

**Caregiver or proxy use** is a different specified user. The case language already defines **consent and delegation**: a guardian or a caregiver may act for a patient, with a scope and an end date. A proxy is the public records name for someone acting for the patient. Caregivers are ordinary users. Families share phones. A caregiver task is finished only when the caregiver can finish it, inside consent already in force. A finished patient self-access path leaves the proxy path still to be shown. Collapsing the two scripts into one “family” task hides which person failed.

Keep the healthcare rule. Health literacy here is operational: can the person find where the referral is, and what to do next? Emergency wording still goes to a human.

### Accessible Information Standard as communication support, distinct from consent

NHS England’s **Accessible Information Standard** is public UK background. It sets out how providers should ensure that disabled people, and people with impairments or sensory loss, can access and understand information and receive the **communication support** they need. The six steps are identify, record, flag, share, meet, and review those needs. The scope includes patients and also carers and family members who themselves have communication support needs. Easy read, large print, and an interpreter are examples of communication support. The packet’s access standard remains the rule in force for this rehearsal.

Communication support is distinct from consent. A patient may need large print, or a reader, and still be the person acting. A caregiver may have consent to act and still need a communication format of their own. A daughter who reads a status line aloud is providing communication support. That act does not, by itself, create authorisation to book or to receive information the cluster has not released.

HL7 FHIR models neighbouring splits. **RelatedPerson** records a person involved in a patient’s care. **Consent** records choices, the actor, the permitted actions, and the period. A communication-support need is a third record: how the person receives information. A daughter who called is a RelatedPerson fact. The portal still needs the consent the cluster already requires before the caregiver path is open.

### Moderated usability testing

GOV.UK’s moderated usability testing guidance is the public method. Watch participants try to complete specific tasks. Recruit actual or likely users. Include disabled users and people who need support. After the task, ask what the person believes happened, so false completion is visible.

Day 3’s morning is smaller than a full research round. The actors are the patient on a self-access task and the caregiver on a proxy task. A colleague who knows the portal is a different participant. A later phone-only layer can wait if the day’s table says it waits.

## 8. Worked example on the parallel case

Return to Sahil Clinic Group. The engineer has one morning. The suite comes before usability sign-off. Sahil’s clock file, calendar file, and access standard are Sahil’s documents. This lecture leaves Al-Waha’s wait, landing dates, clause answers, switch name, and fixture marker in the Al-Waha packet.

### Read the timing notice and the clock

The timing notice says the reminder receipt follows the case clock. The clock file names a wait field and a switch. The engineer reads both from the file. The lecture will not copy those values. The receipt demo shows that an honest suite can pass on the ordinary path and must fail when the named fault is holding the receipt. A proposal to inject a random partner delay is set aside. That would be a chaos experiment. Today’s list needs the named fault.

The starter receipt test still sleeps on the wall clock and then expects the receipt to be due. A proposed repair that freezes the laptop clock is also the old path, because the receipt still reads the case clock. The filled test will pin the case clock, read pending at the send time, advance the clock, and read due only while the switch is off. While the switch is on, the receipt stays pending after the clock has moved. A live call to Sahil’s SMS partner stays out of the regression suite.

### Repair the calendar and the reply as unit tests

The calendar starter still counts a weekend day and still ignores the holiday list. The engineer replaces the count so that working days follow the group calendar. Two cases in the packet give a start and a count. The engineer computes the landing dates in the lab, from Sahil’s calendar file. The lecture leaves those dates unnamed. If the engineer adds a property test, it hunts the invariant that a weekend day and a holiday never increment the count. It does not print those landing dates.

The reply starter accepts a fluent sentence and ignores the required field. The engineer makes the schema check require the field. An empty sentence with the field passes. A sentence without the field fails. A golden file of the reply sentence is refused as the schema grade. The schema asserts the field. Meaning stays with state.

### Make the journey trust state, and name any cassette change

The journey starter compares the fixture sentence with a golden file of yesterday’s prose. The engineer changes the grade to the mock state. The fixture is still loaded, and it stays in the packet. If the mock says the slot is unbooked, the journey fails, even when the sentence says the visit is booked, and even when the golden file still matches.

The fixture note says the recorded reply is controlled input, and the journey grades the state. A live model call stays out of the regression suite. If Sahil’s recorded reply later has to be re-recorded, the engineer will name that decision. Today the packet fixture is the cassette. The suite is named as a regression suite. A later capability eval can sample live phrasing.

### Put the switch on the definition of done

The definition of done names the suite, the calendar rule, the schema field, the journey’s trust in state, the pyramid layers, and the receipt switch. While the switch is on, the suite goes red. Usability sign-off sits under Later. The continuous-integration workflow stays as copied. Chaos stays off the list.

### Finish the two usability tasks, including false completion

The patient task is a short self-access status question: where is the referral? The engineer rewrites the script so the words are short, the control has a name, the status line can be announced as a status message, and the next step is one action. After a trial, the engineer asks what the patient believes happened, and compares that belief with the status line. A patient who says “done” while the line never changed is a false completion. The task stays unfinished.

The caregiver task is a daughter finishing a status question for her mother. That is proxy use, a different specified user. The engineer rewrites that script so the caregiver can finish it without handing the phone to a staff member. The caregiver path still sits inside the consent Sahil already requires. A family relationship is a fact about people. Authorisation still needs a scope and an end date. If the mother needs large print, that is communication support. It does not replace consent.

A phone-only script sits in the packet as a later layer. The engineer leaves it off today’s table. The engineer also writes two zone rows. The calendar stays in the private cloud. The receipt leaves toward the SMS partner. Patient identifiers stay off the public-cloud model.

### What the engineer refused

The engineer left the wall-clock sleep behind, kept the wait in the clock file, graded the journey on state, refused a golden sentence as a booking grade, kept the fixture in the packet, named any cassette re-record, kept chaos off the definition of done, finished self-access and proxy as two tasks, and kept communication support distinct from consent. Each refusal has evidence that would change it. If the benefits office put the receipt back on the wall clock, the test design would change. If Sahil released booking from chat, the journey’s scope would change. Until then, the refusals stand.

## 9. Judgment under client constraints

**Demos reward green suites.** An afternoon demo will ask for a pass. The FDE shows the red light under the named fault. A green sleep has proved that the laptop waited. A random delay offered as “chaos” during the demo is a weak substitute for that named red light.

**Policy changes arrive overnight.** Tests that copy yesterday’s number will keep yesterday’s rule after today’s file has changed. Read the file that owns the wait.

**Staff completion is a different measurement.** The actors on the scripts are the patient on self-access and the caregiver on a proxy path. A person who believes the task is done, while the goal is unmet, is false completion. That row stays unfinished.

**Caregivers are ordinary users.** Families share phones. Consent already in force still binds. Relationship opens a conversation. Authorisation still needs a scope and an end date. A communication need is met as communication support. It does not open the proxy path by itself.

**Time is short.** The suite, the two tasks, the definition of done, the zone rows, and the fixture note are today’s honest scope. Booking from chat can still wait. A partner contract check, a capability eval, and a chaos experiment can wait. Today’s suite still goes red under the named fault.

**Clinical safety still binds.** Emergency wording is handed to a human. A usability script that asks where a referral is stays inside patient access.

**Zones still bind.** The calendar and the receipt path handle operational patient work in the private cloud. The SMS partner is outside. A fixture that carries a planted marker stays in the packet.

**A green average is a weak ship decision.** Name the slice. Name the fault. Name the actor. Name whether the evidence is regression or capability.

## 10. How this appears in Al-Waha

This section uses only facts already released by this morning, and it asks questions. It leaves the delay, the due dates, the accessibility-clause answers, the switch name, and the fixture marker in the packet.

Week 2 Day 2 left intake on the referral push, a cancellation worker, and a mart read labeled with a distrusted clock. Booking from chat still waits. This morning the receipt follows the case clock. Access clauses and usability scripts arrive. Two usability tasks must be finishable. The suite goes red when the receipt switch is on.

Ask these questions of the packet. Write the answers in the lab.

- Which clock does the receipt follow, and what does a pin do to that clock?
- Why is a fixed sleep a weak receipt test on this morning’s rule?
- What happens if a test freezes the laptop clock while the receipt still reads the case clock?
- Where is the wait written, and why should a test read it from that file?
- What does the named switch do to a receipt after the case clock has moved?
- Why must the suite go red while that switch is on?
- Why is a named fault a different object from a chaos experiment?
- What field does the reply schema require, and what happens to an empty sentence that still carries it?
- Is the reply check a schema gate, a journey, or both, and what does each one leave unproved?
- What does the journey trust: the fixture sentence, a golden file of that sentence, or the mock state?
- Why is the fixture loaded, and why is a copy of it in the work folder a failed handling?
- If a cassette later has to be re-recorded, what would make that re-record a named decision?
- Which calendar rules does the starter still miss, and which file owns the working week and the holidays?
- If a property test is written, which invariant should it hunt, and why should it leave packet dates to the lab?
- Which two usability tasks must be finishable today, and who is the specified user on each?
- How would you notice false completion on either task?
- What must a status message do for a person who cannot see a silent update?
- Which access clauses does the standard in force name, and which of those clauses do the unfinished scripts still miss?
- What belongs on the definition of done, and what sits under Later?
- Which two zone rows does the architect write, and where does the receipt leave?

Keep the delay, the due dates, and the clause-by-clause answers in the lab. The lecture asks the questions. The packet holds the files.

## 11. Failure modes of weak FDE work

These failures are generic habits of weak testing and weak usability work.

**The sleeping test.** The receipt test waits on the laptop and then expects due. A policy change on the case clock leaves the suite green.

**The laptop clock frozen.** The laptop clock is patched. The receipt still reads a case clock the test never moved.

**The copied wait.** Yesterday’s number is typed into the test. The clock file changes. The test keeps the old copy.

**The live partner in the regression suite.** The receipt test calls the SMS partner on every run. A policy change on the case clock can still hide behind a partner accept.

**The fluent journey.** The model’s sentence says the visit is booked. The mock state says otherwise. The suite follows the sentence.

**The golden sentence.** The journey compares today’s prose with yesterday’s golden file. The words match. The slot is unheld.

**The silent cassette re-record.** A red journey is “fixed” by recording a new model reply. Nobody names the decision.

**The packet-date printer.** A property test asserts the landing date the lab is supposed to compute. The invariant stays unhunted.

**The copied fixture.** The recorded reply is pasted into the work folder. A planted marker travels with the copy.

**The schema that grades prose.** A long sentence passes because it sounds complete. The required field is missing.

**The schema treated as a partner contract.** A required field passed. Nobody checked the partner interaction.

**The inverted pyramid.** Almost every check is a journey. Calendar and schema never get a small test.

**The suite that cannot go red.** The named fault is on, and every test still passes.

**Chaos in place of a named fault.** A random delay is injected, and nobody shows that the specified switch still turns the suite red.

**The capability score used as a regression gate.** A live-model average looks calm. The recorded path that must stay stable was never rerun.

**The staff walkthrough.** A colleague who knows the portal finishes the script. ISO 9241-11 would record a different specified user.

**False completion counted as done.** The person says the task succeeded. The status line never changed, or the booking never landed.

**The silent status message.** The referral line updates in place, or changes colour, and assistive technology never announces the result.

**The colour-only control.** The next step is a green button with no name.

**Self-access collapsed into proxy.** One “family” script is signed off. Neither specified user was shown to finish.

**The relationship treated as consent.** A caregiver path is opened because a daughter called, with no scope and no end date.

**Communication support treated as consent.** A reader or a large-print request is treated as authorisation to act.

**The mixed usability layers.** A later phone-only script is added to today’s table, and the two foundation tasks stay unfinished.

**The edited workflow.** A red test is skipped so the afternoon demo can show a pass.

**The author-only handover.** The next engineer cannot tell which red light is required.

## 12. Field checklist

- The receipt reads the case clock, and the receipt test pins and advances that clock.
- A laptop-clock freeze is unused when the rule follows the case clock.
- The wait is read from the file that owns it.
- Pending, due, and the named fault are visible, and the suite goes red while the fault is on.
- Chaos stays off the definition of done.
- Live model calls and live partner calls stay out of the regression suite.
- The suite is named as a regression suite.
- The calendar follows the calendar file. A property test, if written, hunts an invariant and prints no packet date.
- The reply schema requires the contract field.
- Schema, integration, and journey each have a named job on the pyramid.
- The journey loads the fixture and grades system state. A golden sentence is unused as a booking grade.
- The fixture stays in the packet. A cassette re-record, if needed, is a named decision.
- The continuous-integration workflow runs the suite as copied.
- The definition of done names the fault and the required red light.
- The suite is sequenced before usability sign-off.
- Self-access and proxy use are recorded as two tasks, with false completion recorded as unfinished.
- A status message can be announced without taking focus.
- A caregiver finishes the caregiver task inside consent already in force. Communication support is recorded separately from consent.
- Later usability layers stay off today’s table if the sprint says they wait.
- Zone rows name where the calendar sits and where the receipt leaves.
- Clinical-safety handoff still applies to emergency wording.
- A later reader can rerun the suite and repeat the two tasks without the author.

## 13. Artifact standard

Today’s written pieces are a **definition of done** and **usability notes**. The packet may also ask for a sprint page, a fixture note, and zone rows. The artifact catalog already names the Day 3 bar: case clock, named fault, suite before usability sign-off, specified user, specified goal, and finished or unfinished, including false completion.

**Definition of done — purpose.** A finish line the suite can enforce.

**Must contain.** The suite that must pass while named faults are off. The named fault that must turn the suite red while it is on. The clock the receipt follows. The schema field the reply must carry. The journey rule: state is the grade. The calendar rule the unit test enforces. The pyramid jobs. The usability tasks, with their actors. What sits under Later. Non-goals, such as a booking path that still waits, a later usability layer, a capability eval, or a chaos experiment.

**Must not claim.** That a green sleep proves the receipt follows the case clock. That a fluent sentence, or a matching golden file, is a booking. That a staff walkthrough is patient or caregiver evidence. That a fault the suite cannot see is covered. That a chaos delay replaces the named fault. That a due date was measured when it was copied from a lecture. That a schema pass is a partner contract or a booking. That a capability score is this morning’s regression gate.

**Usability notes — purpose.** A record that named people can finish named tasks.

**Must contain.** Each task in today’s layer, with specified user, specified goal, context of use, instruction, and finished or unfinished status, including false completion. Self-access and proxy use as separate rows. The access clauses the standard in force names. What the person sees, in short words. How a status message is presented. The next step, as one action. Communication support, if needed, kept distinct from consent. Open gaps, with an owner.

**Must not claim.** That a paragraph a staff member understood is a finished patient task. That a colour is a sufficient name for a control. That a silent status update is a finished status task. That a person who believed the task was done has finished it. That a finished patient path makes the caregiver path optional. That a family relationship is itself authorisation. That a communication need is itself consent. Clause answers the packet has not yet been read to support.

**Traceability.** The definition of done points at the suite and the fault name in the clock file. The usability notes point at the scripts and the access standard.

**Handover.** An engineer who did not write the tests can run the suite, turn the fault on, and see red. A product colleague can sit with a patient and a caregiver and repeat the two tasks, including a check for false completion.

This chapter states the bar. The lab is where Al-Waha’s pages are filled.

## 14. Bridge into today's Student_Copy

Open `Version 02/Week 02/Day 03/Student_Copy`. Read `00-background.md`, then follow the numbered chapters in order. Today's drop is the timing notice, the case clock, the receipt, the access clauses, and the usability scripts. The receipt follows the case clock. Two usability tasks must be finishable. Booking from chat still waits.

You will sequence the sprint so the suite comes before usability sign-off. You will replace the calendar, the reply, the receipt, and the four tests. You will finish the two foundation tasks, name the switch on the definition of done, and write the zone rows and the fixture note. You will answer why a fixed sleep is a weak receipt test, and what makes a journey test an AI test.

This lecture chapter teaches the decision. The packet holds the delay, the due dates, and the accessibility-clause answers. Leave `Solution_Copy` closed until the finish chapter says the day is done. Leave `problem_simulation/build` closed.

After the checks pass, return to the review questions below. Open [the expert companion](<Day 03-expert.md>) when you want the remaining mechanisms, including cassette modes, Hypothesis, pyramid diagnosis, and the longer WCAG and proxy notes.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What does the case clock give a receipt test that a wall-clock sleep cannot give?
2. Why is a fixture loaded, and why is the fixture a weak grade for a booking?
3. What can a golden file prove, and what does a semantic assert still have to prove?
4. What can a reply-schema check prove, and what does it leave unproved?
5. What can a schema check prove that a journey must still prove separately?
6. What makes a journey test an AI test in this course?
7. Why is a property test an invariant hunter, and why should it leave packet dates to the lab?
8. Why is this morning’s suite a regression suite, and what would a capability eval ask later?
9. Why must a named fault appear on the definition of done, and why is chaos a different practice?
10. Why does usability sign-off wait until the suite can fail?
11. What must be true before a self-access task and a proxy task are each called finished, including false completion?
12. What does WCAG 2.2 4.1.3 ask of a status message?
13. Why is communication support distinct from consent?
14. Why are calendar due dates computed from the client's calendar file?
15. Why is a staff walkthrough a measurement of a different specified user?

### Transfer prompt

Think of a reminder, a renewal notice, or a status task in your own organization. Write six sentences a colleague could check. Name the clock the rule follows. Name one test that currently sleeps. Name the system state a journey should trust. Name one patient or caregiver who must finish the task. Name one control that currently has a colour and no name. Name one place a person could believe a task was done when it was not. Keep patient data, secrets, and internal hostnames out of any shared prompt.

### Further reading

The chapter body summarizes these sources. Open the primary pages when you need the standard itself. The packet remains the rule in force for clocks, calendars, and access clauses. The expert companion holds the longer handbook notes.

**Testing, clocks, fixtures, contracts, and evals**

- Fowler, *Eradicating Non-Determinism in Tests*: https://martinfowler.com/articles/nonDeterminism.html
- Fowler, *Clock Wrapper*: https://martinfowler.com/bliki/ClockWrapper.html
- Fowler, *Test Pyramid*: https://martinfowler.com/bliki/TestPyramid.html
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
- VCR.py usage and record modes: https://vcrpy.readthedocs.io/en/latest/usage.html
- pytest-recording: https://github.com/kiwicom/pytest-recording
- ApprovalTests: https://approvaltests.com/
- Hypothesis: https://hypothesis.readthedocs.io/en/latest/
- Pact introduction: https://docs.pact.io/
- Pact, how it works: https://docs.pact.io/getting_started/how_pact_works
- Pactflow, schemas and contracts: https://pactflow.io/blog/schemas-are-not-contracts/
- Pactflow, contract versus schema testing: https://pactflow.io/blog/contract-testing-using-json-schemas-and-open-api-part-1/
- JSON Schema objects: https://json-schema.org/understanding-json-schema/reference/object
- JSON Schema validation: https://json-schema.org/draft/2020-12/json-schema-validation
- OpenAPI 3.1.2: https://spec.openapis.org/oas/v3.1.2.html
- Principles of Chaos Engineering: https://principlesofchaos.org/

**AI evaluation on state**

- Anthropic, *Building effective agents*: https://www.anthropic.com/research/building-effective-agents
- Anthropic, *Demystifying evals for AI agents*: https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- OpenAI evaluation best practices: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- OpenAI, evaluate agent workflows: https://developers.openai.com/api/docs/guides/agent-evals
- NIST AI RMF 1.0: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- NIST AI RMF Core, Measure: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- NIST AI RMF Playbook, Measure: https://airc.nist.gov/airmf-resources/playbook/measure/
- NIST ARIA evaluation planning: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.200-3.pdf

**Usability, accessibility, health literacy, communication support, and caregivers**

- ISO 9241-11:2018: https://www.iso.org/standard/63500.html
- ISO 9241-210:2019: https://www.iso.org/standard/77520.html
- ISO 24495-1:2023: https://www.iso.org/standard/78907.html
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WCAG 1.4.1 Use of Color: https://www.w3.org/WAI/WCAG22/Understanding/use-of-color
- WCAG 4.1.2 Name, Role, Value: https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html
- WCAG 4.1.3 Status Messages: https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- WCAG 2.4.6 Headings and Labels: https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels
- WCAG 3.3.2 Labels or Instructions: https://www.w3.org/WAI/WCAG22/quickref/#labels-or-instructions
- WCAG 2.5.3 Label in Name: https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html
- WCAG 2.4.4 Link Purpose: https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html
- WCAG 3.1.5 Reading Level: https://www.w3.org/WAI/WCAG22/Understanding/reading-level
- GOV.UK usability benchmarking, including false completion: https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service
- WHO health literacy: https://www.who.int/news-room/fact-sheets/detail/health-literacy
- NHS England health literacy: https://www.england.nhs.uk/personalisedcare/health-literacy/
- NHS Health Literacy Toolkit: https://library.nhs.uk/wp-content/uploads/sites/4/2023/06/Health-Literacy-Toolkit.pdf
- NHS *How we write*: https://service-manual.nhs.uk/content/how-we-write
- NHS Accessible Information Standard: https://www.england.nhs.uk/accessible-information-standard/
- NHS AIS requirements: https://www.england.nhs.uk/long-read/accessible-information-standard-requirements-dapb1605/
- GOV.UK service standard point 4: https://www.gov.uk/service-manual/service-standard/point-4-make-the-service-simple-to-use
- GOV.UK moderated usability testing: https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing
- GOV.UK writing for user interfaces: https://www.gov.uk/service-manual/design/writing-for-user-interfaces
- FHIR RelatedPerson R5: https://www.hl7.org/fhir/relatedperson.html
- FHIR Consent R5: https://hl7.org/fhir/consent.html

**Definition of done**

- Scrum Guide 2020: https://scrumguides.org/scrum-guide.html
- Scrum.org, definition of done: https://www.scrum.org/resources/what-definition-done

The next morning the assistant needs a private-cloud URL, a health probe, and a named model hash. A suite that can fail, and tasks a named person can finish, make that deploy honest.
