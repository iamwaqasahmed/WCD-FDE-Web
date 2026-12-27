# T54 — Privacy, sensitive data, and deletion

This topic is about **classification, minimization, and deletion across every store**. The decision it trains is: which fields may leave, and when deletion is actually done.

## 1. What this topic is, and the decision it trains

**PHI** or other sensitive personal data is information that identifies a person in context. **Minimization** asks whether this purpose needs the field. **Deletion** clears the row, memory, index, logs, caches, and backups as the client's rule requires. Clearing the row alone is not done.

## 2. Why an FDE needs it

Personal data sits in more than the application table. A DPIA-style assessment is a gate, not a meeting. A breach clock starts at the notice.

## 3. Learning objectives

- Classify and minimize.
- Map stores.
- Delete every store.
- Start the clock from the notice.
- Write a DPIA-style assessment. This is not legal advice.

## 4. Prerequisites

[T43 Hybrid environments](T43-hybrid-environments.md), [T21 Identity resolution](T21-identity-resolution.md).

## 5. Mental model

Follow the person through every store. After deletion, a permitted log must not return the person.

## 6. Decision rules

1. Classify before sharing.
2. Minimize.
3. Scan before sharing a sample.
4. Delete every store.
5. Keep a deletion record that can be reapplied after restore.
6. Start the breach clock at the notice timestamp.
7. Escalate legal questions.

## 7. Foundations at working depth

Access export. Retention. Consent. Index and memory. Backup restore.

## 8. Worked example on a parallel case

A benefits claimant asks for deletion. The row is cleared. The retrieval index still returns the letter. Deletion is not done.

## 9. Judgment under client constraints

Course laws in the rehearsal are fictional. Real PDPL or other law is background. The FDE follows the client's DPO.

## 10. Where this appears in an FDE engagement

Arrival classification, synthetic samples, and privacy day.

## 11. Failure modes

- Row-only deletion.
- Synthetic filename as privacy proof.
- Clock started at a model call.

## 12. Field checklist

- Stores mapped.
- Deletion tested.
- DPIA filled.
- Clock named.
- Access requests handled.

## 13. Artifact or evidence

DPIA-style assessment, deletion record, breach note.

## 14. Course lookup

Week 4 Day 01. Also Week 3 Day 01.

## 15. Review, transfer, and further reading

1. Which stores must deletion clear?
2. When does the breach clock start?

Transfer: list the stores that hold one person in a system at work.

Further reading: ICO DPIA guidance as background; NIST privacy engineering.

## 16. Instructor slide spine

1. Classify and minimize.
2. Every store.
3. Row alone is not done.
4. DPIA as a gate.
5. Clock from the notice.
6. Not legal advice.
