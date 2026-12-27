# T68 — Operator interfaces and internal tools

This topic is about **the screens staff actually use**. The decision it trains is: which console, queue, or status page the floor needs, and what a chat window does not replace.

## 1. What this topic is, and the decision it trains

Operators need status, queues, approvals, and a short path. A chat window is not automatically the right interface. Bilingual and low-literacy paths matter.

## 2. Why an FDE needs it

TypeScript appears in a large share of FDE postings because FDEs often ship the internal tool, not only the model call.

## 3. Learning objectives

- Design an operator console.
- Show queues and approvals.
- Support bilingual and short paths.
- Keep secrets off the browser.

## 4. Prerequisites

[T09 TypeScript and internal tools](T09-typescript-internal-tools.md), [T46 Usability](T46-usability-acceptance.md).

## 5. Mental model

The floor has a job. The screen shows the next act and the wait.

## 6. Decision rules

1. Start from the operator task.
2. Show state, not only a sentence.
3. Approvals are visible.
4. Keys stay on the server.
5. Short path for status.

## 7. Foundations at working depth

Forms, tables, status pills, error states. Arabic and English labels. Accessibility.

## 8. Worked example on a parallel case

Coordinators need a queue of held inspections. A chat transcript is not that queue.

## 9. Judgment under client constraints

A sponsor wants a public chatbot. The floor needs the queue.

## 10. Where this appears in an FDE engagement

Test and usability day, and handover.

## 11. Failure modes

- Chat as the only interface.
- No queue.
- Secrets in the browser.

## 12. Field checklist

- Operator tasks named.
- Queue visible.
- Approvals visible.
- Bilingual labels.
- Secrets on the server.

## 13. Artifact or evidence

An operator-interface note and the task list.

## 14. Course lookup

Week 2 Day 03. Week 4 Day 05.

## 15. Review, transfer, and further reading

1. Why is a chat window not always the interface?
2. What must an approval queue show?

Transfer: sketch the operator screen for one job at work.

Further reading: Nielsen Norman internal-tool heuristics; WCAG.

## 16. Instructor slide spine

1. Operator task first.
2. Queue and approval.
3. Short status path.
4. Bilingual labels.
5. Secrets on the server.
6. Interface note.
