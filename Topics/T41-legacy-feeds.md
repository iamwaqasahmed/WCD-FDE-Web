# T41 — Legacy and sector feeds

This topic is about **the feeds clients actually have**: HL7, FHIR version changes, ERP extracts, HR events, and contact-center handoff. The decision it trains is: what the interface can confirm, and what must stay queued.

## 1. What this topic is, and the decision it trains

A **legacy feed** is an interface the client still runs: an older message format, a nightly file, a removed field. The FDE integrates it honestly. A live booking is not promised where the live API does not exist.

## 2. Why an FDE needs it

Healthcare, government, and industry all run mixed estates. FHIR version 2 can remove a field the old client still asks for. HL7 v2 still arrives. HR leave can cancel a session.

## 3. Learning objectives

- Read a version change.
- Handle HL7 as a feed, not as a slogan.
- Sequence a change the interface can keep.
- Require a handoff summary at the contact center.

## 4. Prerequisites

[T08 API contracts](T08-http-api-contracts.md), [T40 Events](T40-events-idempotency.md).

## 5. Mental model

The feed owns its clock. A dropped field stays dropped. A file-only site gets a queued path.

## 6. Decision rules

1. Generate clients from the current spec.
2. Ignore unknown fields. Fail on a missing required fact.
3. Do not promise live confirmation from a nightly file.
4. Name the clock on every figure.
5. A contact-center handoff needs a summary.

## 7. Foundations at working depth

FHIR resources and versioning. HL7 v2 as messages. ERP CSV extracts. HR events that cancel work. Warehouse clocks versus booking dates.

## 8. Worked example on a parallel case

A clinic group adds a site whose scheduler only drops a nightly file. The FDE queues bookings for that site and tells steering the truth.

## 9. Judgment under client constraints

A sponsor wants "all sites live." The FDE sequences the change.

## 10. Where this appears in an FDE engagement

Sign-in and feeds week, the site change, and the final connections.

## 11. Failure modes

- Promising live slots from a file.
- Typing a removed field.
- Handoff with no summary.

## 12. Field checklist

- Spec version named.
- File-only sites named.
- Queued versus confirmed.
- Handoff summary required.

## 13. Artifact or evidence

A feed note: interface, clock, what is confirmed, what is queued.

## 14. Course lookup

Week 2 Day 01, Day 02, Day 05. Week 4 Day 05.

## 15. Review, transfer, and further reading

1. Why can a file-only site not confirm a live slot?
2. What happens to a removed field?

Transfer: name one legacy feed at work.

Further reading: FHIR versioning practice; HL7 v2 as a feed.

## 16. Instructor slide spine

1. Mixed estates.
2. Spec version.
3. File-only site.
4. Queued versus confirmed.
5. Handoff summary.
6. Feed note.
