# T46 — Usability, accessibility, and user acceptance

This topic is about **whether a person can finish the work**. The decision it trains is: which journeys must be completable, including low-literacy and phone-only users.

## 1. What this topic is, and the decision it trains

**Usability** is whether the intended user can finish the task. **Accessibility** includes status messages and readable paths. **UAT** is user acceptance against real work, not a demo tour.

## 2. Why an FDE needs it

A correct backend that a caregiver cannot finish is a failed system. Government services often need bilingual and low-literacy paths.

## 3. Learning objectives

- Write usability tasks.
- Include caregiver and phone-only paths.
- Run UAT on real work.
- Treat an unfinished journey as a defect.

## 4. Prerequisites

[T14 Workflow mapping](T14-workflow-mapping.md), [T68 Operator interfaces](T68-operator-interfaces.md).

## 5. Mental model

The user has a job. The screen either lets them finish or it does not.

## 6. Decision rules

1. Test the short path and the caregiver path.
2. Do not require a paragraph of reading for a status check.
3. UAT uses real tasks.
4. Phone-only users need a channel.

## 7. Foundations at working depth

WCAG status messages. Plain language. Bilingual labels. Acceptance criteria tied to tasks.

## 8. Worked example on a parallel case

A benefits portal status task must be finishable by a caregiver on a phone. A long policy paragraph fails the task.

## 9. Judgment under client constraints

A sponsor wants a rich chat. The floor needs a short status.

## 10. Where this appears in an FDE engagement

Test day, adoption, and handover.

## 11. Failure modes

- Demo tour as UAT.
- No caregiver path.
- No phone path.

## 12. Field checklist

- Tasks written.
- Users named.
- Failures recorded.
- Fixes retested.

## 13. Artifact or evidence

Usability notes and a UAT record.

## 14. Course lookup

Week 2 Day 03. Week 4 Day 05.

## 15. Review, transfer, and further reading

1. Why is a demo tour not UAT?
2. Who is the caregiver user?

Transfer: write one task a non-expert must finish at work.

Further reading: WCAG 2.2 status messages; Nielsen Norman usability heuristics.

## 16. Instructor slide spine

1. Finish the job.
2. Short path.
3. Caregiver and phone.
4. UAT on real work.
5. Benefits portal task.
6. Usability notes.
