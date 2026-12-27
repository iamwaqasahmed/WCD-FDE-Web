# C04 — Health-sector interoperability as one vertical example

This context topic uses health access as **one vertical example**. Healthcare stays operational. It is not a care protocol and not legal advice.

## 1. What this topic is, and the decision it trains

Health systems exchange referrals, appointments, and messages through mixed feeds: FHIR, HL7, files, and phones. A clinician assigns urgency. The decision is: which operational fact the assistant may handle, and which decision stays with a clinician.

## 2. Why an FDE needs it

The rehearsal is a fictional health cluster. Later clients may be other sectors. The method is the same: operational work, human owners, honest feeds.

## 3. Learning objectives

- Treat patient access as operations.
- Keep clinical urgency with a clinician.
- Integrate FHIR and HL7 as feeds.
- Refuse triage as an assistant job.

## 4. Prerequisites

[T41 Legacy feeds](T41-legacy-feeds.md), [T38 Human in the loop](T38-human-in-the-loop.md).

## 5. Mental model

Referrals, appointments, reminders, and the contact center are operational. Diagnosis and urgency are not the assistant's job.

## 6. Decision rules

1. A clinician owns urgency.
2. Emergency wording hands to a human.
3. FHIR version changes are integration work.
4. HL7 is a feed.
5. No care protocol in the assistant.

## 7. Foundations at working depth

FHIR as a record shape. HL7 v2 as messages. Public MOH pages such as Sehhaty are access context only. SFDA medical-device questions are background and must be escalated.

## 8. Worked example on a parallel case

A fictional clinic group wants an assistant to book follow-up slots and answer hours. Urgency stays with the clinician. A site with only a nightly file gets queued updates.

## 9. Judgment under client constraints

A sponsor may ask the assistant to "triage." The FDE refuses and writes the non-goal.

## 10. Where this appears in an FDE engagement

The whole rehearsal, as operational healthcare. Later health clients reuse the boundary.

## 11. Failure modes

- Assistant grades urgency.
- Care advice.
- Live promise on a file-only site.

## 12. Field checklist

- Operational jobs named.
- Clinical owner named.
- Feeds named.
- Non-goal written.

## 13. Artifact or evidence

A health-access boundary note.

## 14. Course lookup

Week 1 Day 01 onward, as background for the rehearsal. Later health clients.

## 15. Review, transfer, and further reading

1. What may the assistant do in patient access?
2. Who owns urgency?

Transfer: if your client is not health, name the equivalent owned decision.

Further reading: FHIR public overview; [T41](T41-legacy-feeds.md); WHO health AI ethics as background.

## 16. Instructor slide spine

1. Access is operations.
2. Clinician owns urgency.
3. FHIR and HL7 as feeds.
4. No triage by the assistant.
5. File-only site.
6. Boundary note.
