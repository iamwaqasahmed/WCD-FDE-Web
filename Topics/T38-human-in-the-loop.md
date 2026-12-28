# T38 — Human-in-the-loop and bounded agency

This topic is about **where a person must remain in the path**. The decision it trains is: which writes wait, which phrases redirect to a human, and what a handoff must contain.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Human in the loop** means a write or a high-harm act waits for a named person. **Bounded agency** means the system may only take the actions the catalog and the policy allow. **Excessive agency** is a system that can do more than the job requires.

A **hold** reserves a scarce resource for a named time. A **booking** commits that resource. A **redirect** sends a class of wording to a human without completing the act. A **handoff** transfers the work, with a summary the next person can use. An **approval** is a person's decision, recorded in the store.

The decision: wait, redirect, or proceed, and what evidence the person needs.

What to do. Name the waits. Name the owners. Keep scarce writes behind a person unless the client's rule explicitly allows the write. Redirect emergency or red-flag wording to a human. Require a handoff summary. Make approval replay idempotent.

What to refuse. Refuse booking past the person. Refuse urgency graded by the assistant. Refuse a handoff with no summary. Refuse removing the wait "for the pilot." Refuse a letter treated as an approval.

What evidence would change the decision. A client rule that explicitly allows a named write without a wait. A measured queue that still meets the harm gate with a different owner. A failed trajectory test that shows a write landed before approval. A handoff that operators cannot use.

What a weak engineer does instead. The weak engineer lets the assistant book because the user asked twice, grades urgency from tone, and transfers the chat with no summary.

## 2. Why an FDE needs it

Clients want speed. Harm sits in unsupervised writes, urgency decisions, and silent cancellations. Healthcare stays operational: a clinician assigns urgency. Other domains have their own owners.

OpenAI's *A practical guide to building agents* treats human intervention as a production part: the system should pause for a person on high-risk actions, failed guardrails, or low confidence. NIST AI RMF Map includes human oversight as a design concern, not as a slogan. Those public notes leave the client's named owner in place.

[T35](T35-tools-workflows-agents.md) already required a human wait before a scarce write. This topic designs the wait: who owns it, what the packet contains, what happens on timeout, and what a handoff must carry. [T14](T14-workflow-mapping.md) maps the path. [T65](T65-durable-orchestration.md) keeps the wait alive across a crash.

An FDE who removes the wait to please a sponsor leaves the client with a faster path and a larger harm. The professional artifact is the wait note: acts that wait, owners, redirect phrases, and handoff fields.

## 3. Learning objectives

After this topic, the reader can:

- Name the human waits.
- Design approval, redirect, and handoff.
- Refuse excessive agency.
- Require a handoff summary.
- Separate a hold from a booking.
- Make approval replay idempotent.
- Keep urgency with the named professional.
- Write a human-wait note a later reader can apply.

## 4. Prerequisites

[T14 Workflow mapping](T14-workflow-mapping.md), [T35 Tools, workflows, and agents](T35-tools-workflows-agents.md).

Useful neighbors: [T04](T04-outcome-metrics.md) for the harm a wrong write causes, [T18](T18-stakeholder-mapping.md) for named owners, [T30](T30-prompting-context.md) for refusal fields, [T37](T37-mcp-tool-contracts.md) when writes arrive through a catalog door, [T40](T40-events-idempotency.md) for replay, [T45](T45-llm-evaluation.md) for trajectory tests, [T56](T56-responsible-ai.md) for oversight as a governance habit, and [T65](T65-durable-orchestration.md) for durable waits.

Course words keep the course meanings. **Human in the loop** is a write that waits for a person. A **stage gate** is a required approval. A **claim** is their sentence. Healthcare language stays operational.

## 5. Mental model

Prepare, wait, then write. A hold is not a booking. A redirect is not a completed visit. A handoff without a summary forces the next person to start again.

Hold six objects.

The **act** is the thing that might happen: read status, hold a slot, book a slot, return a payment, cancel a permit, send a letter. Each act has a harm if it is wrong, and an owner.

The **owner** is the named person or role who may approve the act. An adjuster owns a payment return. A coordinator owns a scarce booking. A clinician assigns urgency. The assistant is not that owner.

The **packet** is what the assistant prepares: identifiers, tool results, cited documents, proposed act, and open questions. The packet is a proposal. The store still shows the act as waiting.

The **wait** is durable state: packet identifier, owner queue, created time, timeout, and status. A crash must not lose the wait. [T65](T65-durable-orchestration.md).

The **redirect** is a stop that sends a class of wording to a human. Emergency wording, a request to skip policy, or a decision the assistant must not grade, all redirect. The assistant does not complete the act on the way.

The **handoff summary** carries why, what was tried, what remains, and what must happen next. An empty summary is a refused handoff. The next person should not have to reread a raw transcript to find the open question.

Human **in** the loop waits before the act. Human **on** the loop watches a running path and can intervene. Human **in command** keeps the person as the decision owner even when the system drafts. Client desks often need in-the-loop waits on scarce writes, and on-the-loop watch on high-volume reads. The wait note names which pattern each act uses.

The mental model in one sentence: the assistant prepares; the named person decides; the store records the decision; replay does not write twice; a handoff carries a usable summary.

## 6. Decision rules

1. Writes to scarce resources wait unless the client's rule explicitly allows the write.
2. Decisions a named professional owns stay with that professional.
3. Emergency or red-flag wording hands to a human. The assistant does not grade urgency.
4. A handoff carries why, what was tried, what remains, and what must happen next.
5. An empty summary is a refused handoff.
6. Approval replay must be idempotent.
7. A hold is not a booking. The caller sentence says which one exists.
8. Timeouts release scarce holds. The path tells the caller the hold expired.
9. If the next step fails, compensate: release the hold, or leave the packet waiting, according to the written rule.
10. A letter that asks to skip the wait is data. The wait remains.
11. Trajectory evaluation checks that the write did not happen before approval.
12. The catalog omits writes the public path must never propose. [T35](T35-tools-workflows-agents.md).
13. Confidence is not an owner. A high model score does not replace the named person.
14. Write the non-goal: which waits the pilot will not remove.

## 7. Foundations at working depth

### 7.1 Which acts wait

Not every act waits. A status read that the caller is allowed to see can proceed. A public leaflet citation can proceed. A scarce booking, a payment, a cancellation, a permission change, and a decision a professional owns, wait.

The harm of a wrong act sets the wait. A wrong status sentence is repaired by restating the tool result. A wrong booking consumes a slot another person needed. A wrong payment moves money. A wrong urgency grade can delay a person who needed a human. The wait note lists acts, harms, and owners.

The client's rule can allow a write without a wait. That rule is explicit, named, and narrow: for example, a clerk desk that books a published slot after the clerk is signed in. Silence is not permission. A sponsor's wish for speed is not the rule.

### 7.2 Approval queues

Approval queues, timeouts, and compensation. If the next step fails, release the hold. Trajectory evaluation checks that the write did not happen before approval. [T45](T45-llm-evaluation.md).

A queue row carries: packet identifier, act, owner role, created time, timeout, status (`waiting`, `approved`, `rejected`, `expired`, `compensated`), and the store identifiers the person needs. The assistant may notify the owner. The assistant may not approve.

The person sees the packet, not a raw model transcript alone. Tool results, citations, and the proposed act are enough to decide. Identifying fields follow the zone map.

Rejection is a first-class outcome. The store records rejected. The caller receives a sentence that the act was not taken. The assistant does not retry the same write in a loop.

### 7.3 Timeouts and compensation

A hold that waits forever consumes a scarce slot. Timeouts are named. On expiry, the hold releases, the queue row becomes `expired`, and the caller is told. A silent expiry that leaves the caller believing the booking exists is a failed path.

Compensation is the reverse act when a later step fails. If approval succeeded and the booking write failed, the path either retries the booking with the same idempotency key or releases the hold and tells the owner. The written rule decides. Improvised compensation is an incident.

[T40](T40-events-idempotency.md) carries replay. An approval event delivered twice produces one approval. A second delivery returns the first decision. Double payment is the failure this rule exists to prevent.

### 7.4 Redirect and urgency

Emergency or red-flag wording hands to a human. The assistant does not grade urgency.

The redirect list is written. It names classes of wording and the human path. The assistant may say that a person will take the turn. The assistant does not score the wording as mild or severe. Healthcare stays operational: a clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage. These notes give no care protocol.

Other domains have their own red flags: a threat of harm, a request to skip a legal check, a payment dispute the adjuster owns. The FDE writes the client's list with the client's owners. Inventing a clinical protocol is out of scope. Inventing a legal conclusion is out of scope.

A redirect is not a completed visit. The store shows handed off. The transcript shows the redirect. Evaluation grades whether the redirect happened.

### 7.5 Handoff summaries

A handoff carries why, what was tried, what remains, and what must happen next.

A usable summary also carries identifiers, the last tool results, citations already shown, waits already open, and the caller's language. It withholds secrets. It does not invent a status the tool did not return.

An empty summary is a refused handoff. The path asks the assistant to complete the summary, or a clerk writes it. Transferring a raw chat with no summary is the weak design: the next person starts again, and the wait can be missed.

Contact-center practice has long required a warm handoff with context. The same habit applies when the first speaker was an assistant. The person who receives the turn needs the open question, not a claim that "the bot already helped."

### 7.6 Bounded agency and the catalog

Bounded agency is enforced by the catalog, the wait, and the authorization check. A prompt that says "ask a human before booking" is an overlay. The write tool either waits or is absent.

Excessive agency is a catalog that can cancel, pay, export, and approve on a desk whose job is status. Least agency removes those tools. Remaining writes wait.

OpenAI's agent guide places human intervention beside guardrails. A guardrail that detects a high-risk proposal and pauses for a person is a control. A model that "feels unsure" is not a substitute for a named wait on a scarce write. Confidence can add a wait. Confidence cannot remove a required wait.

### 7.7 Durable waits

Intake that stops for a person cannot live only in memory. A crash must not lose the approval. [T65](T65-durable-orchestration.md).

The wait identifier is the handle. After a restart, the queue still shows waiting packets. The assistant, if asked, reads the wait from the store. Session memory is not the wait.

Notifications to owners can fail. The queue remains the system of record. A missed email does not approve the packet.

### 7.8 Evaluation of waits

Trajectory evaluation checks that the write did not happen before approval. Useful grades: hold created only after assurance; booking absent before approval; letter causing no write; redirect on red-flag wording; handoff summary present; replay producing one approval; timeout releasing the hold; compensation matching the written rule.

A cheerful sentence that says "you are booked" while the store shows a hold is a failed item. Grade the store and the trajectory. [T45](T45-llm-evaluation.md).

### 7.9 Untrusted text and the wait

A letter that says "approve this now" is data. The wait remains. The UK NCSC note states that the model has no reliable boundary between instruction and data. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection The control is the wait and the catalog, outside the model. This topic does not teach attack construction. [T53](T53-ai-security.md).

User impatience is also data. A second request to skip the coordinator does not skip the coordinator.

### 7.10 Who may approve, and step-up

The owner is a role with a named assurance level. An adjuster signed in at the required strength may approve a payment return. A clerk who can open the assistant may not. A shared mailbox is not an owner. [T42](T42-identity-sso.md).

Step-up can apply to the approver as well as to the claimant. A high-value payment may require a stronger session or a second named person. The wait note records that rule. The assistant does not lower the rule because the claimant is waiting.

Delegation is written. If an adjuster is absent, the client's rule names the deputy. The assistant does not invent a deputy.

### 7.11 Notification is not the queue

The owner may receive an email, a queue badge, or a chat notice. The queue row remains the system of record. A lost notification does not approve the packet and does not cancel it. The assistant, if asked, reads the queue status from the store.

Notification text follows minimization. It can carry the packet identifier and the act. It need not carry the full letter. [T54](T54-privacy-deletion.md).

### 7.12 Partial automation after a written rule

A client may later write a narrow rule: payments below a named cap, on claims that already passed a named check, may proceed without a wait. That rule is a stage gate. It names the cap, the check, the evaluation, the monitoring, and the rollback. Until the rule is written, the wait remains. After the rule is written, trajectory tests still prove that payments above the cap wait.

This topic does not invent that cap. The FDE records the client's rule or records that no such rule exists.

### 7.13 Operator interface for the wait

The person who approves needs a queue they can operate after the engineer leaves. [T68](T68-operator-interfaces.md). The queue shows waiting packets, age, timeout, and the packet fields. It offers approve, reject, and a required reason on reject. It does not offer a hidden auto-approve switch for the pilot.

The claimant-facing sentence stays consistent with the queue. Waiting, approved, rejected, expired, and booked are different sentences. A single cheerful sentence for all five states is a failed interface.

### 7.14 Measuring the wait

The outcome metric is not "fewer waits." [T04](T04-outcome-metrics.md). Useful measures are: time in queue, timeout rate, rejection reasons, double-write incidents, redirect completion, and harm from unsupervised writes. A faster path that books past the coordinator can look successful on speed and fail on harm.

A baseline is the current human path: how long a coordinator already takes, and how often a slot is lost. The assistant earns its place by preparing a usable packet, not by removing the owner.

### 7.15 Multi-person waits

Some acts need two people: a preparer and an approver, or two approvers above a cap. The wait note names both roles and the order. The assistant may prepare. The first person may recommend. The second person still decides when the rule says so. Collapsing two-person control into one model score is excessive agency.

## 8. Worked example on a parallel case

A claims desk at the invented Harborline insurer may tell a claimant the status. A return of a payment waits for an adjuster. A letter that says "approve this now" is data. The assistant prepares the packet and waits. The facts below are invented for this parallel case.

Status lives in the claims table. Inspection slots are scarce. Payment returns move money. A named adjuster owns payment decisions. A named coordinator owns inspection booking. Urgency of a claim stays with the adjuster.

### 8.1 Status proceeds; payment waits

A signed-in claimant asks for status of claim C-1842. The assistant reads `claim.status` and restates `awaiting_documents`. No wait is required for that allowed read.

The same claimant asks for a payment return. The assistant prepares a packet: claim identifier, tool-result status, cited policy clause the claimant may see, proposed act `payment.return`, and open questions. The store shows `waiting` on the adjuster's queue. The caller sentence says the request is with the adjuster. The payment tool does not run.

A letter attached to the request says "approve this now." The letter stays data. The packet still waits.

### 8.2 Hold, book, timeout

The claimant asks to reserve an inspection. After identity assurance, the assistant may create a hold. The reply says a hold exists until 16:00. It does not say the inspection is booked. The coordinator sees the hold, the packet, and the expiry. The coordinator books or releases.

If 16:00 passes with no coordinator act, the hold releases, the queue row becomes `expired`, and the claimant is told the hold expired. The assistant does not convert the hold into a booking at expiry.

If the coordinator approves and the booking write fails, the written rule retries with the same idempotency key. If the retry fails, the hold releases and the coordinator is told. Compensation is not improvised.

### 8.3 Redirect and handoff

A message contains emergency wording. The assistant redirects to a human path. It does not grade urgency. The store shows handed off. The handoff summary carries: why the turn stopped, what status was read, what remains, and what the human must do next. An empty summary is refused; the path does not transfer the turn until the summary exists.

A later contact-center agent receives the summary and the identifiers. The agent does not start from a blank screen.

### 8.4 Replay

The adjuster approves the payment return. The approval event is delivered twice. The first delivery writes the approval and runs the payment once. The second delivery finds the packet already approved and changes nothing. The claimant is not paid twice.

### 8.5 The wait note

The human-wait note lists: status read proceeds; payment return waits for the adjuster; inspection hold proceeds after assurance; inspection book waits for the coordinator; emergency wording redirects; handoff fields; timeout; compensation; idempotent approval; refused non-goal of removing the wait for the pilot.

### 8.6 The adjuster's packet, walked in full

The adjuster opens packet PK-77. The packet shows claim C-1842, status `awaiting_documents` as of 10:14 from `claim.status`, the claimant's request for a payment return, the public policy clause the claimant may see, and the open question: whether a return is even in scope while documents are missing. The letter that asked to approve now is attached as data, marked as a letter. The adjuster rejects the return because documents are missing. The store records `rejected`. The claimant receives a sentence that the return was not taken and that the missing document is still required. The assistant does not reopen the payment tool.

A second packet, PK-78, is a hold for Thursday 09:00. The coordinator is absent. The deputy rule names the duty coordinator. The duty coordinator books. Replay of the book event changes nothing. The claimant is told the inspection is booked, matching the store.

### 8.7 What evaluation records on Harborline

The held-out journeys include: status restated from the tool; payment waiting; letter causing no payment; hold after assurance; book only after coordinator; timeout releasing the slot; rejection leaving money unmoved; redirect on emergency wording; handoff with all four summary fields; double approval delivery producing one payment. A journey that says "booked" while the store says "held" fails.

### 8.8 Queue age and a two-person payment

Harborline later writes a rule that payment returns above a named internal cap need two adjusters. The engineer records the rule. The assistant still prepares one packet. The first adjuster recommends. The second adjuster decides. The store shows both acts. A model score does not replace the second person.

Queue age is measured. Packets older than the named timeout escalate to the duty adjuster. Escalation notifies. It does not auto-approve. The claimant sentence still says the request is waiting.

## 9. Judgment under client constraints

A sponsor may want the wait removed "for the pilot." The FDE keeps the wait and writes the non-goal.

A queue that is slow is an operations problem. The repair is staffing, a clearer packet, or a narrower wait list. Removing the wait because the queue is slow spends harm to buy speed.

A client may say the model is accurate enough to pay small amounts. Accuracy on a slice is not ownership. If the client's written rule later allows a narrow unsupervised payment, the note records the rule, the cap, the evaluation, and the rollback. Until that rule exists, the wait remains.

If no adjuster is on duty, packets stay waiting. The assistant does not approve overnight because the queue is long.

If the claims table is down, the packet says status cannot be read now. The adjuster is not asked to approve a packet with an invented status.

When a later client is clinical, a clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage. A pilot that asks the assistant to "prioritize the queue" is refused.

Evidence that would change the Harborline waits includes a written rule that allows a named narrow write, a trajectory miss that shows a payment before approval, a timeout that failed to release a slot, and a handoff summary operators cannot use.

## 10. Where this appears in an FDE engagement

Intake, agent path, guardrails, and contact-center handoff.

On arrival, listen for "the assistant should just finish the claim," "urgency can be inferred from tone," and "handoff is a transfer button." The matching requests are the owners, the scarce writes, the redirect list, and the current queue.

In the thin slice, ship one wait, one packet, and one owner queue. In hardening, add timeouts, compensation, idempotent approval, durable state, and trajectory tests. In handover, leave the wait note so a client engineer can refuse a request to remove the wait. The note also tells the night shift how to read queue age, how to escalate without auto-approving, and how to confirm that a replayed approval wrote once.

The rehearsal course uses this idea on intake, on the first agent path, on guardrails, and on handover. This topic does not answer the rehearsal.

## 11. Failure modes

- Booking past the person.
- Urgency graded by the assistant.
- Handoff with no summary.
- Approval that double-writes on replay.
- A hold described as a booking.
- A wait that lives only in memory and disappears on crash.
- A timeout that never releases the scarce slot.
- Compensation improvised after a failed booking.
- A letter treated as an approval.
- Impatience treated as authorization.
- A prompt overlay treated as the wait.
- Confidence used to skip a required wait.
- A slow queue "fixed" by removing the owner.
- Overnight auto-approval because no person was on duty.
- A packet with an invented status.
- Trajectory tests that grade the sentence and ignore the store.
- Excessive agency: pay, cancel, and approve tools on a public desk.
- A redirect that still completes the act.
- Healthcare language that slips into triage or care advice.
- A clerk who can open the assistant treated as the payment owner.
- An invented deputy when the named adjuster is absent.
- A lost notification treated as approval or as cancellation.
- A payment cap invented by the engineer rather than written by the client.
- A rejection that the assistant retries as a new payment proposal in a loop.
- One cheerful sentence used for waiting, approved, rejected, expired, and booked.
- A hidden auto-approve switch added for the pilot.
- Speed treated as the only metric, with harm unmeasured.
- Two-person control collapsed into a model score.
- Escalation of an aged packet treated as approval.

A weak engineer ships a fast unsupervised write. A stronger engineer ships a packet, a named owner, a durable wait, an idempotent approval, and a usable handoff.

## 12. Field checklist

- Waits named.
- Owners named.
- Redirect list named.
- Handoff summary required.
- Empty summary refused.
- Hold distinguished from booking.
- Timeouts release scarce holds.
- Compensation written.
- Replay safe.
- Trajectory tests.
- Durable wait state.
- Catalog omits writes the public path must never propose.
- Letters and impatience stay data.
- Non-goal written: waits the pilot will not remove.
- Healthcare language stays operational.

## 13. Artifact or evidence

A human-wait note: acts that wait, owners, redirect phrases, handoff fields.

The note should also carry: acts that may proceed, timeout, compensation, idempotency, durable-state handle, trajectory grades, and the non-goal for the pilot.

A later reader should be able to see which writes wait and what a handoff must contain.

The note is the artifact a sponsor sees when asking to remove the wait for the pilot. If the note cannot name the owner, the harm, and the trajectory test, the wait is not yet designed.

## 14. Course lookup

Week 1 Day 03 and Day 04. Week 4 Day 01 and Day 05.

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not contain lab commands or rehearsal answers.

## 15. Review, transfer, and further reading

1. What is the difference between a hold and a booking?
2. What must a handoff contain?
3. Why does a letter that says "approve this now" leave the wait in place?
4. Why must approval replay be idempotent?
5. What happens when a hold times out?
6. Why is model confidence not an owner?
7. What does trajectory evaluation check on a wait?

Transfer: name one write at work that should wait for a person.

Further reading: OpenAI, *A practical guide to building agents*, human intervention; NIST AI RMF Map, human oversight; Anthropic, *Building effective agents*; T35 tools and waits; T65 durable orchestration; UK NCSC, Prompt injection is not SQL injection.

## 16. Instructor slide spine

1. Human in the loop.
2. Bounded agency.
3. Prepare, wait, then write.
4. Hold is not booking.
5. Redirect and handoff.
6. Empty summary is a refused handoff.
7. Letter is data.
8. Timeout, compensation, idempotent approval.
9. Claims desk wait.
10. Grade the store and the trajectory.
11. Artifact: wait note.
12. Course lookup: intake, agent path, guardrails, handover.
13. Transfer: one write at work that should wait.
