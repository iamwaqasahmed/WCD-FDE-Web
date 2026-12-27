# T44 — Software testing for FDE systems

This topic is about **tests that can fail, and journeys that trust system state**. The decision it trains is: what to pin, what to mock, and what a passing sentence does not prove.

## 1. What this topic is, and the decision it trains

A **unit test** checks one function. A **contract test** checks a schema. An **end-to-end journey** walks a path. The grade is the store, the approval, and the citation, not a cheerful phrase.

## 2. Why an FDE needs it

AI systems fail when tests grep a booking sentence. Clocks drift. Model text varies. The FDE pins the clock, records fixtures, and grades state.

## 3. Learning objectives

- Separate unit, contract, and journey tests.
- Pin the clock. Do not sleep.
- Trust mock state, not model prose.
- Make the suite fail when a seeded fault is on.

## 4. Prerequisites

[T06 Production Python](T06-production-python.md), [T35 Tools and agents](T35-tools-workflows-agents.md).

## 5. Mental model

A fixture is a recorded model reply. The journey trusts the mock's state. Non-determinism is pinned.

## 6. Decision rules

1. Pin time.
2. Grade state.
3. Contract-test schemas.
4. A suite that cannot fail is not a suite.
5. CI runs the suite. Do not edit the workflow to hide a failure.

## 7. Foundations at working depth

Fowler on non-determinism. Pact for contracts. Definition of done includes a named fault.

## 8. Worked example on a parallel case

A receipt test that sleeps for three seconds passes on a fast laptop and fails in CI. The FDE pins the case clock.

## 9. Judgment under client constraints

The client may have no CI. The FDE still leaves a runnable suite.

## 10. Where this appears in an FDE engagement

Test day, then every later change.

## 11. Failure modes

- Sleep tests.
- Golden-file prose.
- Suite that never fails.

## 12. Field checklist

- Clock pinned.
- Fixtures recorded.
- State graded.
- Fault named.
- CI green for the right reason.

## 13. Artifact or evidence

A definition of done and the suite that can fail.

## 14. Course lookup

Week 2 Day 03.

## 15. Review, transfer, and further reading

1. Why is a sleep a bad receipt test?
2. What does a journey trust?

Transfer: name one test at work that grades a sentence.

Further reading: Martin Fowler on non-determinism in tests; Pact.

## 16. Instructor slide spine

1. Unit, contract, journey.
2. Pin the clock.
3. Grade state.
4. Fixtures.
5. Suite that can fail.
6. Definition of done.
