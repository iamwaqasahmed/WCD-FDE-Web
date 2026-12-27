# T40 — Events, webhooks, files, and idempotency

This topic is about **how facts arrive, and why a second delivery must change nothing**. The decision it trains is: push, poll, or file; and how the consumer survives duplicates.

## 1. What this topic is, and the decision it trains

An **event** is a notice that something happened. A **webhook** is a push. **Polling** asks again. A **nightly file** is a batch drop. **Idempotency** means doing the same event twice changes nothing. **At-least-once** delivery means duplicates will happen.

## 2. Why an FDE needs it

Most operational streams deliver at least once. A second `event_id` that opens a second approval is a production defect.

## 3. Learning objectives

- Choose push, poll, or file.
- Implement an idempotent consumer.
- Use a dead letter when retries are exhausted.
- Treat replay as not a new business fact.

## 4. Prerequisites

[T19 Systems of record](T19-systems-of-record.md), [T39 Integration](T39-enterprise-integration.md).

## 5. Mental model

The producer may send twice. The consumer records a stable identity and the business write together. A later sequence is a correction. A replay is not.

## 6. Decision rules

1. Name the event identity.
2. Apply once.
3. Verify webhook signatures on the raw body.
4. Ignore unlisted schema fields; fail on a missing required fact.
5. Dead-letter after the retry policy.
6. Pin clocks in tests. Do not sleep.

## 7. Foundations at working depth

Schema registry. Sequence numbers. Holds and compensation. File drops with a checksum and a received-at clock.

## 8. Worked example on a parallel case

A claims desk receives `claim.submitted` twice because the sender retried. The consumer sees the same event id and leaves the single approval in place.

## 9. Judgment under client constraints

IT may allow only a nightly file. The design queues work and says so.

## 10. Where this appears in an FDE engagement

Intake, feeds, tests, and the final bus connections.

## 11. Failure modes

- Duplicate writes.
- Signature skipped.
- Sleep-based tests.
- Replay treated as new.

## 12. Field checklist

- Identity named.
- Idempotent write.
- Signature check.
- Dead letter.
- Clock named.

## 13. Artifact or evidence

An event-handling note: identity, apply-once rule, retry, dead letter.

## 14. Course lookup

Week 1 Day 03. Week 2 Day 02. Week 4 Day 05.

## 15. Review, transfer, and further reading

1. What should a second delivery do?
2. Why is a replay not a new fact?

Transfer: name one event at work and its identity.

Further reading: Azure idempotent consumer; AWS SQS at-least-once; Stripe idempotent requests.

## 16. Instructor slide spine

1. Push, poll, file.
2. At-least-once.
3. Idempotency.
4. Dead letter.
5. Claims desk duplicate.
6. Event-handling note.
