# T44 — Software testing for FDE systems

This topic is about **tests that can fail, and journeys that trust system state**. The decision it trains is: what to pin, what to mock, what a passing sentence does not prove, and what a suite must do when a seeded fault is on.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **unit test** checks one function or one small module against a named input and a named result. A **contract test** checks that a producer and a consumer still agree on a schema, a required field, or a message shape. An **end-to-end journey** walks a path a person or a job actually takes, from sign-in or intake through to a store, an approval, a citation, or a queued status. The **grade** is the store, the approval, the citation, and the authorization decision. A cheerful sentence on the screen is not the grade.

**Non-determinism** is anything that can change a result without a change in the code under test: the clock, a random identifier, a model reply, a race with a background job, a network timeout. The FDE pins what can be pinned, records what must be recorded, and refuses a test that sleeps and hopes.

The decision this topic trains has four parts.

1. **What to do.** Separate unit, contract, and journey tests. Pin the clock. Record model replies as fixtures. Grade state. Contract-test schemas. Make the suite fail when a seeded fault is on. Run the suite in CI. Leave a runnable suite even when the client has no CI yet. Write a definition of done that names the fault the suite must catch.
2. **What to refuse.** A sleep as a receipt test. A golden-file match on model prose. A journey that greps a booking sentence and never reads the store. A suite that cannot fail. A CI workflow edited to hide a failure. A mock treated as proof of production. A test that uses a production secret.
3. **What evidence would change the decision.** A pinned clock that still flakes, which means another source of non-determinism remains. A contract break the schema test missed. A seeded fault the suite did not catch. A client CI the suite can now run on. A journey whose store assertion disagrees with the sentence.
4. **What weak work looks like.** A receipt test that sleeps three seconds, passes on a fast laptop, and fails in CI. A booking test that passes because the assistant said "you are booked" while the scheduler row is absent. A suite that stayed green after the idempotency check was removed.

[T06](T06-production-python.md) named production code habits. [T35](T35-tools-workflows-agents.md) named tools and workflows whose results beat fluent sentences. This topic is the testing discipline those floors need when the system includes clocks, contracts, models, and human journeys.

## 2. Why an FDE needs it

A forward deployed engineer leaves a system the client can run. That system will be changed after the engineer leaves. Tests are the evidence that a change did not break the path the desk depends on. A demo that worked once is not that evidence.

AI systems fail in a characteristic way when tests grep a booking sentence. Model text varies. The same store can sit behind two different sentences. A wrong store can sit behind a confident sentence. Clocks drift. A file window that "should have passed" on the laptop has not passed in CI. A contract adds a field. A generated client that was never tested against an additive field crashes, or a client that invents a default hides a missing required field.

Martin Fowler's writing on non-determinism in tests is the public source for the clock rule: a test that depends on wall-clock time or on sleep is a flake waiting to happen. Pact and similar contract-testing practices are the public source for consumer-driven contracts: the consumer records what it needs, and the producer verifies it can still provide that. The FDE does not need a particular vendor. The FDE needs tests that can fail for the right reason.

The harm is operational. A double delivery opens a second approval because the suite never delivered twice. A low-assurance session books a slot because the suite only tested a happy sign-in. A nightly file replay doubles rows because the suite never replayed. A release ships because CI was edited to skip the failing job.

Clients will offer shortcuts. A sponsor will accept a screenshot as proof. A developer will sleep until the receipt "should" have arrived. A vendor will offer a golden transcript. A team with no CI will say tests are optional. An assistant will be graded on fluency.

Later topics reuse this suite. Evaluation grades slices and judges. Usability grades whether a person can finish. Error analysis changes one thing and remeasures. Deployment asks whether the suite ran on the artifact that will ship. Incidents ask which test would have caught the fault.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Separate unit, contract, and journey tests, and name what each can prove.
2. Pin the clock, and refuse sleep-based waits as proof.
3. Record model replies as fixtures, and grade mock or store state rather than prose.
4. Contract-test schemas: additive unknown field succeeds; missing required field fails.
5. Write a journey that asserts the store, the approval, the citation, or the queued status.
6. Seed a named fault and show that the suite fails.
7. Keep production secrets and production personal data out of fixtures.
8. Run the suite in CI, and refuse a workflow edit that hides a failure.
9. Write a definition of done that includes the named fault.
10. Leave a runnable suite the client can execute after handover.

## 4. Prerequisites

Read these topics first.

- [T06 Production Python](T06-production-python.md). Modules, errors, configuration, and a runnable program are assumed here.
- [T35 Tools, workflows, and agents](T35-tools-workflows-agents.md). A tool result and a store write beat a fluent sentence. Tests grade those results.

Useful neighbors: [T08](T08-http-api-contracts.md), [T40](T40-events-idempotency.md), [T42](T42-identity-sso.md), [T45](T45-llm-evaluation.md), [T46](T46-usability-acceptance.md), [T11](T11-cloud-containers-cicd.md). You should already be able to write a small program, name a contract, and separate a claim from a fact.

## 5. Mental model

Hold five objects in mind, and keep them separate.

The **unit** is a function or module with a pinned input. The test names the input, the clock if the unit reads time, and the expected result. A unit test that calls a live model or a live clock is no longer a unit test.

The **contract** is the agreement between two sides. The consumer test records the fields it requires. The producer test proves those fields are still present. An additive field the consumer ignores is allowed. A missing required field fails.

The **journey** is a path through the running system, or through a faithful test double of that system. The journey signs in, submits, waits on a pinned clock or a recorded event, and reads the store. The journey does not trust a sentence alone.

The **fixture** is a recorded input or a recorded model reply. A fixture makes a non-deterministic collaborator stable. The fixture is labelled with the date and the contract version it came from. A fixture is not a live model.

The **fault** is a seeded defect the suite must catch: idempotency removed, clock unpinned, required field dropped, authorization check skipped, file checksum ignored. A suite that stays green with the fault on is not a suite.

A useful picture is a workshop inspector. The inspector does not ask the apprentice whether the joint "looks fine." The inspector measures the joint. A photograph of a smiling apprentice is not the measurement. A clock on the wall that the inspector can set is better than waiting until the glue "should be dry."

The path runs in order. Name the grade. Pin the clock. Choose unit, contract, or journey. Record fixtures. Assert state. Seed a fault. Run in CI. Write the definition of done.

## 6. Decision rules

**Pin time.** Inject a clock. Advance it in the test. Do not sleep. Do not read the wall clock in the assertion.

**Grade state.** Read the store, the approval row, the citation record, the session assurance, the dead letter. A sentence may be checked as a person-facing contract. It is not the only grade.

**Contract-test schemas.** Additive unknown field: the read succeeds. Missing required field: the read fails, and no default is invented.

**Record fixtures for model replies.** The journey uses the fixture. A live model call belongs in an evaluation run, not in a unit test that must be stable. [T45](T45-llm-evaluation.md) carries evaluation.

**A suite that cannot fail is not a suite.** Seed a fault. Watch the suite go red. Restore the code. Watch it go green.

**CI runs the suite.** Do not edit the workflow to hide a failure. A skipped job is a claim that the path is untested.

**Keep secrets and personal data out of fixtures.** Use synthetic or public fixtures. A production token in a test file is an incident.

**Mock the collaborator, not the grade.** A mock scheduler may stand in for the live scheduler. The test still asserts the mock's store. A mock that always returns success proves nothing.

**Match the test to the promise.** A file-only site is tested as queued, then confirmed after the pinned file arrival. A live API is tested as confirmed only when the store holds the confirmation identifier.

**Leave a runnable suite when the client has no CI.** Document how to run it. CI can come later. An unrunnable folder of notes cannot.

What would change the decision: a flake after the clock is pinned; a contract break; a seeded fault the suite missed; a journey whose sentence and store disagree.

## 7. Foundations at working depth

### 7.1 What each test kind can prove

A unit test proves that a function, given this input and this clock, returns this result or writes this row. It does not prove that the identity provider is reachable. It does not prove that a clerk can finish the screen.

A contract test proves that the consumer and the producer still share a schema. It does not prove that the business rule behind the schema is right. A field can be present and still carry the wrong meaning. Meaning tests sit beside schema tests.

A journey test proves that a path through the system leaves the expected state. It is slower and more brittle than a unit test. The suite keeps journeys few and named: book a live slot, queue a file-only request, refuse a low-assurance write, apply a duplicate event once.

The pyramid picture still helps: many unit tests, fewer contract tests, few journeys. The FDE adds the AI-specific rule: journeys grade state, and model prose is fixtured or evaluated separately.

### 7.2 Non-determinism and the clock

Fowler describes non-deterministic tests as tests that can pass or fail without a code change. Time is the usual cause. Random identifiers, unordered collections, parallel jobs, and live networks are others. See https://martinfowler.com/articles/nonDeterminism.html.

Pin the clock by injecting it. The production code reads "now" from that clock. The test sets "now" to a named instant. A receipt rule that waits until 06:30 is tested by setting the clock to 06:29 and to 06:31. Sleeping three seconds proves only that three seconds passed on that machine.

Pin identifiers when the assertion needs them. Generate them from a fixture, or assert shape rather than a random value. Sort collections before comparing when order is not part of the contract.

Retries and timeouts in production code still need tests. The test injects a collaborator that fails once and then succeeds, and asserts the store. The test does not sleep for the backoff. It advances a fake timer if the code uses one.

### 7.3 Grading state, not prose

A model or a template can say "Your appointment is booked" while the scheduler write failed. A test that greps that sentence will pass. The store still has no confirmation identifier. The person will arrive to no slot.

The journey asserts: confirmation identifier present, slot row held, audit row written, person-facing status equal to confirmed. For a file-only site, the journey asserts queued, then after the pinned file, confirmed or rejected.

Citations are state too. The journey asserts that the citation record names a document, a version, and a span the asker may see. A sentence that "sounds cited" is not a citation. [T33](T33-permission-aware-retrieval.md) carries citation support. The test grades the record.

Authorization is state. The journey asserts 403 or the refusal record when a low-assurance session attempts a write. A welcome sentence after sign-in does not prove the write was refused.

### 7.4 Fixtures and recorded model replies

A **fixture** is a stable input: a JSON payload, a CSV file, a recorded model reply, a clock instant. Fixtures live in the repository or in an allowed test store. They are reviewed like code.

A recorded model reply lets a journey test the path around the model: tool choice handling, citation binding, refusal, store write. The recording is labelled with model name, date, and prompt version. When the prompt changes, the fixture is reviewed. A fixture that no longer matches the prompt is a stale test.

Live model calls belong in evaluation, where variation is the object of measurement. Mixing live calls into the unit suite produces flakes and hides regressions in the surrounding code.

Fixtures must not contain production personal data or live secrets. Synthetic letters, public leaflets, and invented identifiers are the usual material. [T24](T24-synthetic-data.md) carries synthetic data. [T43](T43-hybrid-environments.md) carries zone: a fixture store is a copy.

### 7.5 Contract tests

Consumer-driven contract testing, as Pact documents it, lets a consumer record the requests it makes and the responses it needs. The producer verifies those interactions. See https://docs.pact.io/. The FDE can use Pact or a simpler schema test. The duty is the same: the contract in force is tested.

[T08](T08-http-api-contracts.md) named two consumer tests. An additive unknown field succeeds. A missing required field fails. Those tests belong in the suite after every client generation.

Event contracts belong here too. A payload missing `event_id` fails. An additive field is ignored. [T40](T40-events-idempotency.md) named that rule. The test delivers the payloads.

File contracts belong here. A missing required column fails the drop. A checksum mismatch fails the drop. A replay applies nothing new.

### 7.6 Idempotency, clocks, and feeds in the suite

The suite delivers the same event identity twice and asserts one business row. It delivers a correction with a new sequence and asserts the fields changed and the row count stayed one. It replays a file and asserts one set of rows. It advances the clock past a file window and asserts the missed-file alert.

These tests pin the clock. They do not sleep until a scheduler "should have run." They invoke the consumer with the pinned clock.

### 7.7 Authorization and identity tests

The suite signs in a fixture user at basic assurance and asserts status read succeeds and booking waits. It presents a service token at the console and asserts refusal. It presents an expired token and asserts refusal. It presents a wrong audience and asserts refusal. [T42](T42-identity-sso.md) named those drills. The suite automates them with a test issuer or recorded tokens the client allows.

A test that pastes a production token is refused. A test that uses a shared demo write account hides attribution defects.

### 7.8 The suite that can fail

A definition of done names at least one fault the suite must catch. Examples: remove the unique constraint on event identity; skip the checksum; skip the assurance check; unpin the clock. The engineer turns the fault on, runs the suite, and records that it failed. Then the fault is removed.

This drill is the difference between a suite that exercises code and a suite that protects the desk. Coverage percentages can rise while the idempotency test is absent. The named fault is the honest gate.

Mutation testing tools automate some of this. The FDE can start with one named fault per critical path. The habit matters more than the tool.

### 7.9 CI, artifacts, and hiding failures

Continuous integration runs the suite on the change. The artifact that passed is the artifact that may be promoted. [T11](T11-cloud-containers-cicd.md) carries the pipeline. This topic requires that a red suite stops promotion.

Editing the workflow to skip a failing job, marking a test as expected-to-fail without a ticket, or catching an assertion and ignoring it, hides the failure. The FDE refuses that edit. A flaky test is fixed or quarantined with a named owner and a date, not deleted in silence.

A client with no CI still receives a runnable suite and a written path for executing it. The course lab remains the place for the day's run steps. This topic teaches the decision the suite must enforce.

### 7.10 Test environments and doubles

A mock is evidence about the mock. A sandbox is evidence about the sandbox. Production is evidence about production. The suite names which double it used.

A scheduler mock that always confirms cannot prove timeout handling. The mock must be able to fail, delay, and duplicate. The test selects the behavior.

Contract tests against a mock producer prove the consumer. They do not prove the live producer. A sandbox verification against the producer's published contract is the next evidence. Production verification, when allowed, is a read-only check unless the owner grants a write test.

### 7.11 Journeys, usability, and evaluation as neighbors

Software tests grade the system. Usability tests grade whether a person can finish. Evaluation grades model quality on a slice. The three stay distinct. A green unit suite does not prove a caregiver can finish a status check. A high average eval score does not prove the store wrote once. [T46](T46-usability-acceptance.md) and [T45](T45-llm-evaluation.md) carry those neighbors.

A journey test can include a person-facing sentence as one assertion among others. The unfinished journey in usability is a defect even if the API returned 200.

### 7.12 What not to put in a topic suite description

This topic does not paste lab commands, check strings, or gold labels. It teaches the decision: pin, grade state, contract-test, seed a fault, refuse a hidden failure. The day's lab remains the place where the learner runs the client's suite.

## 8. Worked example on a parallel case

The invented **Qasr District permit desk** confirms receipts when a payment notice arrives. The receipt rule says: a receipt is issued when the payment row is present and the clock is at least the payment event time. A weak test sleeps three seconds after posting the payment, then greps the sentence "receipt issued." On a fast laptop the background writer finishes in one second. In CI the writer is slower. The test flakes. A second weak test passes when the assistant says "receipt issued" even if the receipt row is absent.

The FDE rewrites the suite.

**Clock.** The receipt service reads an injected clock. The test sets the clock to the payment event time and asserts the receipt row. A second test sets the clock before the event time and asserts no receipt. No test sleeps.

**State.** The journey posts a fixture payment, advances the clock, and reads the receipt store. The person-facing sentence is asserted as a contract of wording the desk approved. The store remains the grade. A fixture in which the writer fails asserts that the sentence does not claim a receipt, and that the store has no receipt row.

**Duplicate.** The same payment event identity is delivered twice. The store holds one receipt. The suite would fail if the unique constraint were removed. That removal is the named fault in the definition of done.

**Contract.** The payment payload gains an additive field. The consumer still issues the receipt. The payload loses `payment_id`. The consumer fails and writes no receipt.

**Fixture.** The assistant's wording is recorded as a fixture for the journey that tests citation of the fee rule. The live model is not called in this suite. Evaluation of fee-rule answers sits in a separate eval run.

**Authorization.** A fixture clerk can issue a manual receipt. A fixture applicant session cannot. The suite asserts the refusal and the unchanged store.

**CI.** The suite runs on every change. A red receipt test stops promotion. The workflow is not edited to skip the receipt job.

**No client CI yet.** The desk has no pipeline. The FDE still leaves the suite and a written run path the desk's engineer can execute. The definition of done still names the duplicate-payment fault.

The three-second sleep is an invented teaching figure for Qasr District. It is not a measurement from any other client.

## 9. Judgment under client constraints

The client may have no CI. The FDE still leaves a runnable suite. Promotion without a run is a named risk. The readout says so.

The client may forbid a test issuer. The suite uses recorded fixtures and a local double, and names what remains unproven until a test issuer exists.

The client may have only production. Write tests against production are refused without an owner grant. Read-only contract checks may be allowed. The note records the grant.

A vendor may offer only golden transcripts. The FDE accepts transcripts as fixtures for wording, and still grades the store.

A sponsor may ask to skip the suite to meet a date. The FDE names the untested paths and the harm. Shipping with a red suite is a refused act. Shipping with a named untested path is a decision steering can take in public.

Flakes happen. A flake is investigated. Sleep is not the fix. Pin the remaining non-determinism, or quarantine with an owner.

When evidence is missing, say what the suite does not yet prove. A green unit suite does not prove the live identity provider. Say so.

## 10. Where this appears in an FDE engagement

Test day is the obvious home. Every later change reuses the suite. Feeds, identity, retrieval, and release all add tests. Handover asks whether the client can run the suite and read a failure.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha tests, counts, or measurements. When a course morning needs this idea, open the course map. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab.

On a later real-client project the nouns change. The duties stay: pin the clock, grade state, contract-test the schema, seed a fault, and refuse a suite that cannot fail.

## 11. Failure modes

**Sleep tests.** The receipt test waits three seconds. It flakes. Someone lengthens the sleep. The race remains.

**Golden-file prose.** The suite matches a model paragraph. A harmless wording change fails. A wrong store with the old paragraph passes.

**Sentence grading.** "You are booked" passes. The scheduler row is absent.

**Suite that never fails.** No named fault. The idempotency check is removed. The suite stays green.

**CI edited to hide a failure.** The job is skipped. Promotion proceeds.

**Live model in the unit suite.** Replies vary. The suite flakes. Real regressions hide in the noise.

**Production secrets in fixtures.** A token is committed. The repository becomes a credential store.

**Production personal data in fixtures.** Letters leave the allowed zone. [T43](T43-hybrid-environments.md) named that copy.

**Mock that always succeeds.** Timeout, duplicate, and refusal paths are untested.

**Clock read from the wall.** The test passes in the morning and fails after midnight, or across a civil-day boundary.

**Contract tests omitted after generation.** An additive field crashes the client. A missing required field is defaulted.

**Authorization untested.** Sign-in works. The write is open.

**Journey omitted.** Units pass. The path from sign-in to store is broken.

**Flake deleted.** The test disappears. The defect remains.

**Definition of done as a slogan.** "Tests pass" with no named fault and no store grade.

**Usability skipped because units passed.** The caregiver cannot finish. [T46](T46-usability-acceptance.md) names that defect.

## 12. Field checklist

1. Name the grade for each critical path: store, approval, citation, authorization, queued versus confirmed.
2. Separate unit, contract, and journey tests.
3. Inject and pin the clock. Remove sleeps.
4. Record model fixtures. Keep live model calls in evaluation.
5. Assert store state on journeys. Treat sentences as additional contract checks.
6. Contract-test additive unknown fields and missing required fields.
7. Deliver duplicates and assert one business row.
8. Replay files and assert one set of rows.
9. Test forbidden authorization acts.
10. Keep secrets and personal data out of fixtures.
11. Seed a named fault and record that the suite failed.
12. Run the suite in CI, or leave a runnable suite if CI is absent.
13. Refuse workflow edits that hide failures.
14. Name doubles: mock, sandbox, production. Say what each proves.
15. Write the definition of done, including the named fault.
16. Leave the suite where the client can run it after handover.

If any line is unanswered, the testing path is unfinished.

## 13. Artifact or evidence

The learner should produce a **definition of done** and the **suite that can fail**.

The definition of done names the critical paths, the grade for each, the clock rule, the fixture rule, the contract tests, the named fault, and the CI or run path. The suite contains the tests that enforce that definition.

A screenshot of a passing sentence is incomplete. A coverage number is incomplete without the named fault. A green suite that never delivered a duplicate is incomplete for an event path.

A second, smaller piece of evidence is a **fault drill record**: fault name, suite result with the fault on, suite result with the fault off.

## 14. Course lookup

Open this topic when a morning uses tests, clocks, fixtures, journeys, CI, or a definition of done.

The [course map](course-map.md) lists **Week 2 Day 03** as the morning that typically needs this topic, beside [T46](T46-usability-acceptance.md) and [T68](T68-operator-interfaces.md). Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that day's answers in the day's files.

Return here when a flake, a sentence grade, or a suite that cannot fail is the thing to get right.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which four parts does that decision have?
2. What can a unit test prove, and what can it not prove?
3. Why is a sleep a bad receipt test?
4. What does a journey trust?
5. Why is a cheerful sentence not the grade?
6. What is a fixture, and why are live model calls kept out of the unit suite?
7. State the two consumer contract tests.
8. Why must the suite deliver a duplicate event?
9. What is a seeded fault, and why does the definition of done name one?
10. Why is editing CI to skip a job a refused act?
11. What does a mock prove, and what does it not prove?
12. Why are production secrets refused in fixtures?
13. On Qasr District, why did the three-second sleep fail as a receipt test?
14. What evidence would show that the suite can protect the desk?

### Transfer prompt

Choose a real system you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal. Keep Al-Waha names off the page. Name one test at work that grades a sentence. Rewrite the grade as a store, approval, citation, or authorization assertion. Name the clock you would pin. Name one fault the suite should catch. If you cannot point at a runnable suite, mark that as a claim.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Martin Fowler, Eradicating Non-Determinism in Tests: https://martinfowler.com/articles/nonDeterminism.html
- Pact documentation: https://docs.pact.io/
- Fowler, Test Pyramid: https://martinfowler.com/bliki/TestPyramid.html
- Fowler, Contract Test: https://martinfowler.com/bliki/ContractTest.html
- Course anchors: [T06](T06-production-python.md), [T08](T08-http-api-contracts.md), [T35](T35-tools-workflows-agents.md), [T40](T40-events-idempotency.md), [T42](T42-identity-sso.md), [T45](T45-llm-evaluation.md), [T46](T46-usability-acceptance.md)

Tool names and CI product screens date quickly. The duties stay: pin, grade state, fail on a named fault.

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** What to pin. What to mock. What a passing sentence does not prove.
2. **Three kinds.** Unit, contract, journey. Each proves a different thing.
3. **Pin the clock.** Inject now. Advance it. Do not sleep.
4. **Grade state.** Store, approval, citation, authorization. Prose is not the grade.
5. **Fixtures.** Record model replies. Live models belong in evaluation.
6. **Contract tests.** Additive field succeeds. Missing required field fails.
7. **Suite that can fail.** Seed a fault. Watch it go red.
8. **Qasr receipt.** Three-second sleep flakes. Pinned clock grades the store.
9. **CI.** Red stops promotion. Do not hide the failure.
10. **Constraint.** No client CI. Still leave a runnable suite.
11. **Failure.** Sleep. Golden prose. Suite that never fails.
12. **Artifact.** Definition of done and fault drill.
13. **Course lookup.** Week 2 Day 03.
14. **Transfer.** One sentence-grading test at work. Rewrite the grade.
