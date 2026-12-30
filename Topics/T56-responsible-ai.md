# T56 — Responsible AI and human accountability

This topic is about **fairness slices, disclosure, and keeping high-stakes decisions with a person**. The decision it trains is: who remains accountable, what the system must not decide, and what evidence would change a go on a sliced outcome.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Responsible AI** here means transparency, a record of how a result was produced, human review where a person must intervene, and fairness slices. **Accountability** names the person who owns a decision that can harm. **Disclosure** tells the user when AI is in the path, where the client's rule requires it. A **fairness slice** is a named partition of the outcome: district, language, site, channel, age band, or the client's equivalent. An average score can hide a broken path for one slice.

High-stakes decisions stay with the accountable professional. Eligibility, payment, refusal, inspection outcome, and clinical urgency are examples when the client's rule says a person owns them. Healthcare stays operational: a clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

The decision this topic trains has four parts.

1. **What to do.** Name the accountable owner. Slice the metric. Disclose AI use where the rule requires it. Keep human review on high-stakes acts. Record how a result was produced: model hash, citation, tool result, reviewer. Write the non-goal when a sponsor wants full automation of an owned decision. Report a failing slice even when the average holds.
2. **What to refuse.** Average-only reporting. No disclosure where the rule requires it. An assistant that owns a professional decision. A fairness claim with no slice table. A human-review queue that nobody staffs. A record that cannot say which hash and which citation produced the result.
3. **What evidence would change the decision.** A slice table that clears the gate on every named slice. A disclosure path the user actually sees. A review queue with a named owner and a measured wait. A trace that records hash, citation, and reviewer. A written non-goal the sponsor accepted.
4. **What weak work looks like.** "Overall accuracy is fine." One language slice fails. Eligibility letters go out with no officer. The user is not told AI drafted the text. The readout quotes the average.

[T45](T45-llm-evaluation.md) named scored quality. [T38](T38-human-in-the-loop.md) named writes that wait for a person. This topic asks who remains accountable, and what the system must not decide.

## 2. Why an FDE needs it

An average score can hide a broken path for one district or one language. Users must know when AI is in the path. A sponsor may want full automation of eligibility because the workshop liked the demo. The FDE writes the non-goal. The officer remains the owner.

NIST AI RMF treats trustworthy AI as including validity, safety, security, accountability, transparency, explainability, privacy, and fairness with harmful bias managed. See https://www.nist.gov/itl/ai-risk-management-framework. NIST SP 1270 discusses bias in AI. See https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence. WHO has published ethics and governance guidance for health AI as background. See https://www.who.int/publications/i/item/9789240029200. Those pages are background. The client's rule and the accountable professional remain in force. This topic is not legal advice.

Week 3 asks for evaluation. Week 4 asks for fairness slices and accountability beside privacy and guardrails. The day's chapters carry that day's procedure. This topic carries the transferable responsible-AI decision.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define responsible AI as used here, accountability, disclosure, fairness slice, human review, and record of production, and state who remains accountable, what the system must not decide, and what evidence would change a go.
2. Name the accountable owner of each high-stakes decision.
3. Measure fairness slices, and refuse an average that hides a failing slice.
4. Disclose AI use where the rule requires it.
5. Keep human review on high-stakes acts, with a staffed queue.
6. Record how a result was produced: hash, citation, tool result, reviewer.
7. Write a non-goal when full automation of an owned decision is requested.
8. Use NIST AI RMF and NIST SP 1270 as background, not as a certification.
9. Keep healthcare operational: clinician assigns urgency; assistant does not triage.
10. Write a fairness and accountability note a later reader can follow.

## 4. Prerequisites

Read these topics first.

- [T45 — LLM evaluation](T45-llm-evaluation.md). Scored quality, gates, and the difference between a fluent reply and a measured outcome. Slices are evaluation with a partition.
- [T38 — Human in the loop](T38-human-in-the-loop.md). A write that waits for a person. High-stakes acts stay behind that wait.

Helpful neighbors: [T04](T04-outcome-metrics.md) for metrics; [T16](T16-baselines-measurement.md) for baselines; [T33](T33-permission-aware-retrieval.md) for who may see a span; [T47](T47-error-analysis.md) for leftover failures; [T49](T49-observability.md) for override rate and drift slices; [T53](T53-ai-security.md) for disclosure of fields; [T54](T54-privacy-deletion.md) for personal data; [T57](T57-regulation-sign-off.md) for approvers and disclosure rules.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold nine objects. They answer different questions.

The **accountable owner** is the person who owns the decision that can harm: the eligibility officer, the adjuster, the permit clerk, the clinician. The system assists. The owner remains.

The **high-stakes act** is a decision the client's rule keeps with a person: eligibility, refusal, payment, inspection outcome, urgency. The list is the client's. The FDE does not invent a universal list. The FDE asks.

The **slice** is a named partition. Language, district, site, channel, and document family are typical. The slices are chosen with the client before the later window opens.

The **slice table** reports the metric on each slice, beside the average. A failing slice is a failed gate even when the average holds.

The **disclosure** is the user-facing statement that AI is in the path, in the form the rule requires. A hidden draft that the user believes a person wrote is a disclosure failure when the rule requires notice.

The **human review queue** is the staffed path where the owner confirms or overrides. An unstaffed queue is a named wait with no person.

The **record of production** is how the result was made: live hash, citation, tool result, reviewer identity, time. Without that record, accountability cannot be reconstructed.

The **non-goal** is work that could reasonably have been in scope and is explicitly out, with the reason. Full automation of eligibility is a typical non-goal.

The **override rate** is a live signal. When reviewers change the assistant's proposal, the override is a fact. A rising override rate on one slice is a fairness and quality signal. [T49](T49-observability.md).

The chain runs from named owner, through slices, disclosure, review, and record, to a note the sponsor can read. A missing owner leaves a harmful decision with the model.

## 6. Decision rules

**Name the owner.** One accountable person per high-stakes decision. "The team" is not an owner. [T52](T52-incidents-runbooks.md) used the same rule for operations.

**Slice the metric.** Report the named slices. An average that hides a failing slice is a refused report.

**Choose slices with the client before the window.** Language, district, site, channel, or the client's equivalent. Health disaggregation, when the client is a clinic, stays operational: report the slice, do not give care advice.

**Disclose AI use where the rule requires it.** The user sees the notice. A buried footnote the desk never shows is unfinished disclosure.

**Do not let the assistant grade urgency or other owned decisions.** The assistant may draft, retrieve, and propose. The owner decides. Emergency wording is handed to a human.

**Keep human review on high-stakes acts.** The queue is staffed. The wait is measured. An override is recorded.

**Record how a result was produced.** Hash, citation, tool result, reviewer. A fluent paragraph with no record cannot be audited.

**Write the non-goal.** When a sponsor wants full automation of an owned decision, the FDE writes the non-goal and the reason.

**Report the failing slice.** Do not bury it under the average. Do not drop the slice from the table.

**Escalate disclosure and fairness rules.** The DPO, the accountable professional, and the approver interpret the client's rule. This topic is not legal advice.

## 7. Foundations at working depth

Public pages are summarized. The client's rule is in force. This topic invents no fairness threshold.

### 7.1 Accountability

Accountability means a named person can answer for the decision. The assistant can be a tool in the path. The assistant is not the owner of eligibility, refusal, or urgency.

A RACI that marks the model as Accountable is unfinished. A RACI that marks the team as Accountable is unfinished. One name per decision.

When the assistant drafts a letter the officer sends, the officer remains the owner of the send. The record shows the draft, the hash, and the officer's confirmation.

### 7.2 High-stakes acts and the human wait

[T38](T38-human-in-the-loop.md) named the wait. This topic names why the wait exists: harm. A wrong status read can be corrected. A wrong eligibility refusal can deny a benefit. A wrong urgency grade can delay care. The second and third stay with the owner.

The FDE asks the client which acts are high-stakes. The answer is written. A workshop vote is not the answer.

Healthcare stays operational. A clinician assigns urgency. The assistant hands emergency wording to a human. The assistant does not triage. Fairness slices on a clinic path may include site or language. They do not become a care protocol.

### 7.3 Fairness slices

A metric has a numerator, denominator, window, clock, and source. [T04](T04-outcome-metrics.md). A slice applies that metric to a partition.

| Slice | Example question | What an average hides |
| --- | --- | --- |
| Language | Does the Arabic path clear the gate the English path clears? | A bilingual desk that fails one language |
| District or site | Does one office fail while the city average holds? | A broken local circular or a thin sample |
| Channel | Does phone-only differ from chat? | A path the adoption slide assumed |
| Document family | Do letters fail while portal messages pass? | A form failure on one family |
| Reviewer override | Does one slice get overridden more often? | A live quality gap |

NIST SP 1270 treats bias as a socio-technical problem, not only a model problem. Data, process, and deployment context matter. The FDE reports the slice. The FDE does not claim a single fairness number solves the problem.

The gate is the client's. This topic invents no threshold. A slice with too few cases is reported as thin, not as a pass.

### 7.4 Disclosure

Disclosure is a user-facing fact. Where the rule requires it, the user is told that AI drafted, retrieved, or proposed. The notice uses the client's language. A bilingual desk discloses in the language of the turn.

Disclosure is not a substitute for the human wait. Telling the user that AI drafted an eligibility letter does not make the assistant the owner of eligibility.

[T57](T57-regulation-sign-off.md) asks which disclosure rule applies. This topic asks whether the path actually shows the notice.

### 7.5 Record of production

A result that can harm needs a record:

- Live model hash and register row.
- Citation, if the reply depended on a document.
- Tool result, if the reply depended on a store.
- Reviewer identity and time, if a person confirmed.
- Disclosure shown, if required.

[T48](T48-deployment-release.md) named the hash. [T49](T49-observability.md) named the trace. This topic uses those records for accountability.

Explainability, in this topic, is the ability to show that record. It is not a requirement to publish model weights.

### 7.6 Human review queue

The queue has an owner, a staffing plan, a wait measure, and an override record. A queue that exists on a slide and has no clerk is an unstaffed wait.

Override rate by slice belongs on the board. A slice with a high override rate is a failing path even if the model's raw score looked ordinary.

### 7.7 NIST AI RMF as background

NIST AI RMF organizes work as govern, map, measure, and manage. The Generative AI Profile adds generative-specific risks. See https://www.nist.gov/itl/ai-risk-management-framework. The FDE uses the functions as questions: who governs, what is mapped, what is measured, what is managed. A RMF poster is not a gate. The client's approver is the gate. [T57](T57-regulation-sign-off.md).

ISO/IEC 42001 is an organizational AI-management standard. A certificate is a neighbouring assessment. It does not fill a privacy gate, and it does not name the eligibility officer. [T54](T54-privacy-deletion.md) already refused neighbouring papers as the privacy gate.

### 7.8 WHO health AI ethics as background

WHO guidance on health AI ethics names principles such as autonomy, safety, transparency, and accountability. See https://www.who.int/publications/i/item/9789240029200. For a clinic client, the operational translation in this library is: a clinician assigns urgency; emergency wording is handed to a human; the assistant does not triage. This topic does not turn WHO principles into care protocols.

### 7.9 Non-goals and sponsor pressure

A sponsor wants full automation. The FDE writes the non-goal: eligibility stays with the officer; the assistant drafts and retrieves; the officer sends. The reason is harm and the client's rule. The value case still counts the draft time saved. [T04](T04-outcome-metrics.md).

### 7.10 Choosing slices and reading a thin sample

Slices are chosen with the client before the later window opens. A slice chosen after the scores are seen, because it looks favourable, is a refused slice. A slice the client already watches — language of service, district, channel — belongs on the first table.

A thin sample is reported as thin. The FDE does not pass a district because three cases happened to succeed. The FDE does not fail a district because three cases happened to fail, without saying the sample is thin. The note asks for more measurement, a narrower claim, or a longer window.

Intersection slices matter when the client names them: Arabic and phone-only, one district and one document family. An intersection with too few cases is still marked thin. The average of the parent slices does not fill the intersection.

Health disaggregation, when the client is a clinic, stays operational. The table may report site or language. It does not become a care protocol. A clinician assigns urgency. The assistant does not triage.

### 7.11 Neighboring topics

[T45](T45-llm-evaluation.md) carries scored quality. [T38](T38-human-in-the-loop.md) carries the wait. [T47](T47-error-analysis.md) carries leftover failures. [T49](T49-observability.md) carries override and drift slices. [T57](T57-regulation-sign-off.md) carries disclosure rules and approvers. This topic supplies the owner, the slice table, and the accountability note.

## 8. Worked example on a parallel case

**Qadim Benefits Authority** is an invented benefits desk. Claimants ask a status assistant about packet receipt, published criteria, and office hours. An eligibility officer owns eligibility decisions. The assistant may draft a criteria explanation and retrieve the circular that is in force. It may not send an eligibility refusal. The desk serves Arabic and English. The facts below are invented for Qadim.

### 8.1 Claims, requests, and facts

The sponsor said, "The assistant scores well overall. Automate eligibility. The workshop liked it." Those sentences are claims and a wish. Eligibility is an owned decision until the client's rule says otherwise. The rule, once read, becomes a fact.

The FDE scored the named outcome on slices. The overall score held. The Arabic slice failed. That measurement, once held, becomes a fact. The average had hidden the broken path.

### 8.2 Owner and non-goal

The FDE named the eligibility officer as the accountable owner. The non-goal was written: full automation of eligibility is out, because a wrong refusal can deny a benefit and the authority's rule keeps the decision with the officer. The assistant drafts. The officer sends.

A workshop vote was recorded as a preference. It did not change the owner.

### 8.3 Slice table

The slice table reported language, district, and channel. Arabic failed the gate. One remote district had a thin sample and was marked thin, not passed. Phone-only claimants could not use the chat path the adoption slide assumed. The FDE reported the slices. The average was not the readout.

Error analysis on the Arabic slice found leftover failures: a circular cited in the wrong language copy, and a form field the Arabic letters used differently. [T47](T47-error-analysis.md) carries leftover kinds. The repair followed the leftover, not a heavier model first.

### 8.4 Disclosure and review

The authority's rule required disclosure when AI drafted a claimant-facing explanation. The desk showed the notice in the language of the turn. A buried footnote on a staff page was refused as unfinished disclosure.

The review queue was staffed by named officers. Wait was measured. Overrides were recorded. The Arabic slice had a higher override rate. That live signal agreed with the evaluation slice.

### 8.5 Record of production

Each drafted explanation recorded the live hash, the citation of the circular in force, the tool result for packet status, and the officer who confirmed. A later complaint could be reconstructed. [T49](T49-observability.md) and [T52](T52-incidents-runbooks.md).

The fairness and accountability note named the owner, the slices, the failing Arabic path, the disclosure, the queue, the record, and the non-goal. The sponsor received the note. Automation of eligibility stayed out.

### 8.6 Thin district and phone-only channel

One remote district had too few scored cases. The table marked the district thin. A colleague who wanted to mark it passed because the three observed cases succeeded was refused. The note asked for a longer window.

Phone-only claimants could not use the chat path. The adoption slide had assumed chat. The slice table reported channel. The readiness gap was written. A count the survey did not hold was not invented. [T04](T04-outcome-metrics.md) refuses a hoped-for figure with no source.

The Arabic-and-phone intersection was empty in the evaluation set. It was marked thin, not passed. The parent Arabic slice had already failed. The repair stayed on the leftover failures of that slice.

## 9. Judgment under client constraints

"Overall accuracy is fine." "Automate it." "Users will know." Each sentence is a claim or a wish. The owner, the slice table, the disclosure rule, and the queue bind.

**Average comfort.** Report the slices. A failing slice is a failed gate.

**Thin slices.** Mark thin. Do not pass a slice with too few cases. Ask for more measurement or a narrower claim.

**Unstaffed queue.** Write the gap. Do not invent clerks.

**Disclosure rule unclear.** Ask the approver. Do not invent a legal duty. [T57](T57-regulation-sign-off.md).

**Sponsor pressure.** Write the non-goal. Count the draft time saved. Keep the owner.

**Healthcare clients.** A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage. Slice by site or language if the client names those slices. No care advice. This worked case is a benefits desk so the accountability path can be worked in full. Course laws stay fictional. Nothing here is legal advice.

**Fairness as a single number.** Refuse. Report the table.

Refuse average-only reporting. Refuse no disclosure where the rule requires it. Refuse an assistant that owns a professional decision. Refuse an unstaffed review queue treated as a control.

A later complaint is also a judgment moment. If the record cannot show the hash, the citation, and the officer who confirmed, accountability is unfinished even when the original slice table looked complete. Reconstruct from the record. Do not reconstruct from the builder's memory.

## 10. Where this appears in an FDE engagement

Responsible AI appears at evaluation, at privacy day, at proposal, and whenever a high-stakes act is designed.

**Discovery.** Ask who owns eligibility, refusal, urgency, and payment. Ask which slices the client already watches. "The model will be fair" is a claim.

**Scoping.** Name owners, slices, disclosure, and the non-goal of automating owned decisions.

**Evaluation.** Slice the metric. Report thin slices as thin.

**Build.** Record hash, citation, tool, reviewer. Show disclosure. Staff the queue.

**Privacy day.** Fairness slices sit beside guardrails and deletion. Week 4 Day 01.

**Proposal.** The readout quotes slices, not only the average. The non-goal is visible.

**Handover.** The officer still owns the decision. The queue still has a name.

**Reuse.** Owner, slice table, disclosure, and non-goal are field patterns.

On the running rehearsal, the same questions appear at evaluation and on privacy day. The day's files hold the client's facts. This topic answers none of those questions.

## 11. Failure modes

**Average only.** The overall score holds. One language slice fails. The readout quotes the average.

**No owner.** Eligibility letters go out. Nobody is accountable.

**Assistant owns the decision.** The model sends the refusal. The officer is copied afterwards.

**Urgency graded by the assistant.** Healthcare operational rule broken. A clinician assigns urgency.

**No disclosure.** The user believes a person wrote the draft. The rule required notice.

**Buried disclosure.** The notice exists on a staff page the user never sees.

**Unstaffed queue.** The wait is named. No person sits it.

**No record of production.** A complaint cannot say which hash or which citation produced the result.

**Slice chosen after the window.** The failing slice is dropped because it looks bad.

**Thin slice passed.** Too few cases. The table says green.

**Override rate ignored.** Reviewers keep correcting one slice. The board does not show it.

**Non-goal unwritten.** The sponsor's automation wish enters the proposal as a goal.

**Neighbouring certificate as accountability.** An organizational note does not name the officer.

**Fairness as a slogan.** No table. No slices. No owner.

**Workshop vote as the rule.** Preference replaced the client's owned decision.

**Explainability as weight dump.** The record of production was skipped. Weights were offered instead.

A weak engineer reports the average and automates the owned decision. A careful engineer names the owner, slices the metric, discloses, staffs the review, and writes the non-goal.

## 12. Field checklist

1. Name the accountable owner of each high-stakes decision.
2. List high-stakes acts with the client. Write the list.
3. Confirm the assistant does not own those acts.
4. Name the slices with the client before the window.
5. Score each slice. Report the average beside the slices.
6. Mark thin slices as thin.
7. Report a failing slice even when the average holds.
8. Confirm disclosure where the rule requires it, in the language of the turn.
9. Confirm the user actually sees the notice.
10. Confirm the human review queue is staffed, with a named owner.
11. Measure wait and override rate by slice.
12. Record hash, citation, tool result, and reviewer for results that can harm.
13. Write the non-goal if full automation of an owned decision was requested.
14. Keep healthcare operational: clinician assigns urgency; assistant does not triage.
15. Escalate disclosure and fairness-rule questions. This is not legal advice.
16. Confirm a neighbouring certificate does not name the owner.
17. Put slices on the readout, not only the average.
18. Attach the slice table to the fairness and accountability note.
19. Confirm handover still names the owner and the queue.
20. Record known limits: a thin slice, an unclear disclosure rule, a queue gap.

## 13. Artifact or evidence

Produce a **fairness and accountability note** a later reader can act from.

- **Decisions.** Each high-stakes act and its accountable owner.
- **Non-goals.** Owned decisions the assistant will not take, with the reason.
- **Slices.** Named partitions, metric, window, source.
- **Slice table.** Average and each slice. Thin marked thin. Failing marked failing.
- **Disclosure.** Rule pointer, language, where the user sees it.
- **Review queue.** Owner, staffing, wait, override rate by slice.
- **Record of production.** Hash, citation, tool, reviewer.
- **Healthcare line.** If the client is a clinic: clinician assigns urgency; assistant does not triage.
- **Open questions.** Disclosure rule, thin slice, queue gap.
- **Statement.** This note is not legal advice.

Supporting evidence includes the evaluation record, a sample disclosure screen, a queue roster, and a trace with the production record. An overall score is supporting color. The note stands on the owner and the slices.

## 14. Course lookup

Open this topic when a morning uses fairness slices, disclosure, accountability, or human review of high-stakes acts.

| Day | Why this topic is on the map |
| --- | --- |
| Week 3 Day 04 | The morning asks for evaluation. The day's chapters carry that day's procedure. This topic carries the transferable slice rule: an average can hide a broken path. |
| Week 4 Day 01 | The morning asks for fairness slices beside guardrails and privacy. This topic carries the owner, the disclosure, and the rule that high-stakes decisions stay with a person. |

The [course map](course-map.md) lists the other topics those mornings typically need. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need the floor should open [T45](T45-llm-evaluation.md) and [T38](T38-human-in-the-loop.md). Sign-off and disclosure rules sit in [T57](T57-regulation-sign-off.md).

## 15. Review, transfer, and further reading

### Review questions

1. Who owns a high-stakes decision?
2. Why slice the metric?
3. An overall score holds. One language slice fails. What do you report?
4. Why is disclosure not a substitute for the human wait?
5. A sponsor wants full automation of eligibility. What do you write?
6. What belongs in a record of production?
7. A review queue exists on a slide and has no clerk. Is the wait a control?
8. A clinic assistant is asked to grade urgency. Who owns that decision?
9. Why is a neighbouring AI-management certificate not accountability?
10. Which evidence would change a go: a higher average, a cleared slice table, or a workshop vote?

### Transfer prompt

Invent a municipal permit desk that drafts inspection explanations in two languages, with a clerk who owns inspection outcomes. Write a fairness and accountability note from section 13. Slice by language and district. Keep inspection outcomes with the clerk. Use a fresh case. Complete the note from this topic, and leave the course lab closed.

Also: name one decision at work that must stay with a person.

### Further reading

- NIST AI Risk Management Framework. https://www.nist.gov/itl/ai-risk-management-framework
- NIST SP 1270, bias in AI. https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence
- NIST Generative AI Profile. https://www.nist.gov/itl/ai-risk-management-framework
- WHO, ethics and governance of AI for health, as background. https://www.who.int/publications/i/item/9789240029200
- Course anchors: [T45](T45-llm-evaluation.md), [T38](T38-human-in-the-loop.md), [T04](T04-outcome-metrics.md), [T49](T49-observability.md), [T57](T57-regulation-sign-off.md)

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Who remains accountable. What the system must not decide.
2. **Owner.** One name per high-stakes act. The system assists.
3. **Slices.** Language, district, channel, or the client's equivalent.
4. **Average hides.** Report the failing slice.
5. **Disclosure.** Where the rule requires it. The user sees it.
6. **Human review.** Staffed queue. Override recorded.
7. **Record of production.** Hash, citation, tool, reviewer.
8. **Non-goal.** Full automation of an owned decision stays out.
9. **Healthcare.** Clinician assigns urgency. Assistant does not triage.
10. **Qadim Benefits Authority.** Overall score held. Arabic slice failed. Eligibility stays with the officer.
11. **Failure modes.** Average only, no disclosure, assistant owns the decision.
12. **Artifact.** Fairness and accountability note.
13. **Not legal advice.** Escalate disclosure rules.
14. **Neighbors.** T45 evaluation. T38 wait. T57 sign-off.
