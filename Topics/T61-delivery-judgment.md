# T61 — Delivery judgment, scope, and commercial trade-offs

This topic is about **saying no, sequencing change, and knowing when to stop**. The decision it trains is: what to narrow, what to refuse, which trade among scope, speed, quality, and cost the engagement can carry, and what evidence would change a promise.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Delivery judgment** is the habit of protecting a production outcome by making trade-offs visible. Scope, speed, quality, and cost cannot all be maximised at once. A date, a partner interface, a procurement lead time, a remaining gate, or a named owner's decision can close a promise the sponsor still wants. The FDE does not overpromise. The FDE does not bypass a control to save a date. Team shape may be one FDE or a small pod. The shape has to be one the cost and the calendar can carry.

The decision this topic trains has four parts.

1. **What to promise.** Promise only what the interface, the zone, the identity path, the named owner, and the remaining gates can keep. Write the sequence when a later inclusion is honest and a same-day live confirmation is not.
2. **What to refuse.** Refuse a live capability a file-only partner cannot confirm. Refuse a bypass of identity, privacy, evaluation, or a human wait. Refuse a date the procurement lead time cannot meet. Refuse a scope the team shape cannot operate.
3. **When to narrow or stop.** Narrow when a date or a missing dependency forces a smaller slice. Stop when access, sponsorship, data, or a gate cannot close, and write the stop.
4. **What evidence would change the promise.** A partner interface that can now confirm. A rental that can arrive when a purchase cannot. A closed gate. A measurement that the smaller slice still misses the outcome. A named owner who accepts or refuses a decision.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. "Include the site today" is a request to record. "The assistant can confirm live there" is a claim until the interface confirms it. A **non-goal** is work that could reasonably have been in scope and is explicitly out, with the reason. Sequencing is how a later inclusion stays honest.

The topic is done when a later reader can see what was promised, what was refused, what was sequenced, which trade was accepted, and which stop rule remains.

## 2. Why an FDE needs it

A forward deployed engineer owns a production outcome inside one client's constraints. OpenAI's public FDE descriptions name trade-offs among scope, speed, and quality as part of the job. A field engineer who promises every inclusion on the day it is asked will ship a demo confirmation the partner cannot keep. A false confirmation can send a person toward a slot, a payment, or a visit the system of record never confirmed.

[T17](T17-scoping-sow.md) draws the first boundary. Delivery judgment keeps that boundary honest when the running system meets a change request, a surge, a price change, or a date. [T03](T03-engagement-lifecycle.md) places done after measurement and handover. A promise that skips those movements is a wish.

Procurement lead time is a delivery constraint. [T51](T51-cost-capacity.md) carries rent versus buy. A hardware purchase that cannot arrive before the deadline loses to a rental that can. Finance owns the date. The FDE writes the trade-off.

Week 2 Day 05 asks the cohort to sequence a change a file-only site can keep. Week 4 Day 04 asks whether a degrade path and a capacity trade can hold. Week 4 Day 05 asks for a proposal the client can run. Weeks 5 and 6 put the same judgment on a real client. The nouns change. The bar does not: promise what can be kept, say no early, and stop when the gate cannot close.

A weak engineer says yes in the room and repairs the lie later. A professional engineer records the request, reads the interface, writes the sequence, and tells steering what the deployment still cannot confirm.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Separate a change request, a claim about a live capability, and a fact about the interface.
2. Promise only what the interface, the zone, the owner, and the gates can keep.
3. Sequence a later inclusion, and write pending language that invents no wait.
4. Say no early, with the constraint and the honest remainder.
5. Narrow a slice when a date or a missing dependency requires it.
6. Stop when access, sponsorship, data, or a gate cannot close.
7. Record the trade among scope, speed, quality, and cost.
8. Choose a team shape the cost and the calendar can carry.
9. Refuse a bypass of a control to save a date.
10. Produce a change sequence and a trade-off note a later reader can use.

## 4. Prerequisites

Read these topics first.

- [T17 — Scoping, non-goals, and the statement of work](T17-scoping-sow.md). The slice, the non-goals, and the dependencies are the starting boundary. Delivery judgment updates that boundary when a change arrives.
- [T03 — The FDE engagement lifecycle](T03-engagement-lifecycle.md). Done is a working path, a named constraint, a measured result, and an artifact a later reader can use. A date does not move that definition.

Useful neighbors: [T04](T04-outcome-metrics.md) for the outcome the trade must still serve; [T18](T18-stakeholder-mapping.md) for who can accept a no; [T41](T41-legacy-feeds.md) for a file-only partner; [T51](T51-cost-capacity.md) for lead time and reserve; [T50](T50-reliability-failover.md) for degrade; [T57](T57-regulation-sign-off.md) for gates; [T60](T60-executive-communication.md) for the readout that carries the no; [T59](T59-requirements-writing.md) for rewriting obligations to the smaller slice.

You should already be able to separate a claim, a request, and a fact, and to name a system of record.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **arriving request**. Include a site. Add a channel. Hit a date. Buy a model. It is recorded before anyone promises.

The second object is the **constraint**. Interface clock, zone, identity, named owner, gate, quota, price, lead time, team shape. The constraint is a fact when a file, a ruling, or a measurement supports it.

The third object is the **promise**. What the engagement will keep, in operational language, with the clock named.

The fourth object is the **sequence**. The honest order: accept as queued work now; confirm later when the file settles; live confirmation only if a live interface arrives.

The fifth object is the **refusal**. The live capability, the bypass, or the date the constraints cannot keep. The refusal names the remainder that can still be kept.

The sixth object is the **trade**. Scope, speed, quality, cost. One of them moves when another is held. The note says which one moved.

The seventh object is the **stop rule**. The condition under which the engagement narrows or stops: missing access, missing sponsor, uncontrolled sensitive data, a gate that cannot close, a harm the path cannot bound.

```text
request recorded
      |
constraint read from files and interfaces
      |
promise  |  sequence  |  refusal  |  stop
      |
trade-off note
      |
readout
```

A yes in the room that the interface cannot keep is an unfinished promise.

## 6. Decision rules

Use these rules when a change, a date, or a surge asks for more than the path can keep.

**Rule 1. Record the request before promising.** Weak move: agree in the corridor.

**Rule 2. Read the interface the client actually runs.** Live, event, or file. Weak move: assume every site has the main site's API.

**Rule 3. Do not promise what the interface cannot confirm.** Weak move: a daytime "booked" on a nightly file.

**Rule 4. Sequence change.** Write accepted, queued, held, and confirmed as different states when the clock requires it. Weak move: one status word for every site.

**Rule 5. Say no early.** Include the constraint and the remainder. Weak move: a late no after a false confirmation has already gone out.

**Rule 6. Narrow when the date requires it.** Write the smaller slice, the new non-goals, and the metric the smaller slice can still move. Weak move: keep the large promise and drop quality in silence.

**Rule 7. Stop when the gate cannot close.** Missing access, missing sponsor, or uncontrolled sensitive data can stop a two-week proof. Weak move: build on a sample the client never granted.

**Rule 8. Do not bypass a control to save a date.** Identity, privacy, evaluation, human wait, and residency stay. Weak move: a shared admin token used for one Friday.

**Rule 9. Record the commercial trade.** Scope, speed, quality, cost, lead time. Weak move: a verbal hope that hardware will arrive.

**Rule 10. Choose a team shape the cost can carry.** One FDE or a small pod. Name who operates after go-live. Weak move: a design that needs a role the client will not staff.

**Rule 11. Invent no wait.** Pending language may say queued. It may not invent a duration the file does not support. Weak move: a guessed number of days.

**Rule 12. Tell steering what the deployment still cannot confirm.** Weak move: a green URL offered as proof of a partner confirmation.

Evidence that would change a promise includes a live interface, a closed gate, an arrived rental, a granted file, and a measurement of the smaller slice. A louder request leaves the constraint unchanged.

## 7. Foundations at working depth

### 7.1 The four-way trade

Delivery conversations often pretend that scope, speed, quality, and cost can all be held. Field work forces a choice.

| Held | Often moves | Honest writing |
| --- | --- | --- |
| Date | Scope or quality | Smaller slice, named non-goals, evaluation still run |
| Scope | Date or cost | Later increment, or more capacity |
| Quality bar | Speed | Named failures repaired before the next gate |
| Cost cap | Scope or speed | Cheaper path, or a later date |

The FDE writes which corner moved. A silent drop in evaluation is a quality trade the readout hid.

### 7.2 Interface honesty

Some facts arrive as live calls. Some arrive as events. Some arrive as a nightly file. [T41](T41-legacy-feeds.md) and [T40](T40-events-idempotency.md) carry the mechanics. Delivery judgment uses those facts as promise limits.

A file-only site can still be included. Inclusion means the path the file can keep: accept a request, queue it, settle overnight, show pending language, treat a second tap as a replay. Inclusion does not mean a live confirmation.

Completeness of a file is part of the interface. A consumer that loads a partial write can confirm a slot the partner never finished writing. The sequence includes the completeness rule.

### 7.3 Sequencing states

When clocks differ, status words must differ.

| State | Meaning |
| --- | --- |
| Accepted | The request was received as work |
| Queued | The partner clock has not yet settled it |
| Held | A short reservation waits for a person or a live confirm |
| Confirmed | The system of record holds the fact |
| Refused | The rule or the interface cannot keep it |

A screen that says confirmed when the store says queued is a delivery defect. Pending language invents no wait.

### 7.4 Saying no

A professional no has four parts: the request, the constraint, the refusal, and the remainder. "West cannot confirm live today because the scheduler publishes only a nightly file. Daytime requests can be queued. Live confirmation stays a non-goal of this slice." That no can be accepted. A bare no invites a bypass.

Say no early. A late no after operators have already told applicants a false confirmation is an incident.

### 7.5 Narrowing

A date, a missing feed, or a thin team can force a smaller slice. Narrowing rewrites scope, requirements, diagram, and readout. The outcome metric may also narrow: one site, one job, one channel. Write the new baseline pointer. Do not keep the old target on the smaller slice without saying so.

### 7.6 Stopping

Stop rules belong in the note before the crisis.

- Access to the system of record was never granted.
- No sponsor can accept or refuse.
- The only available data is uncontrolled classified or highly sensitive material the team may not hold.
- A required gate cannot close inside the calendar.
- The path would take a decision a named professional owns, and no reshape remains.

[C06](C06-real-client-discovery.md) uses the same stop habit on a two-week real client. This topic is the general delivery rule.

### 7.7 Controls are not optional speed

A change window, a sign-in path, a privacy assessment, a human wait, and an evaluation slice are controls. Bypassing them can make a date and still fail the outcome. A shared credential, a skipped smoke test, or a public model for private fields is a refused repair.

### 7.8 Procurement and lead time

A purchase has a lead time. A rental has a different lead time. [T51](T51-cost-capacity.md) carries the capacity arithmetic. Delivery judgment asks whether the preferred buy can arrive before the date finance named. If it cannot, the honest trade is rent, a smaller slice, or a later date. Yesterday's price is a claim. Today's sheet is the figure.

### 7.9 Team shape

One FDE can carry a thin slice with named client operators. A small pod can carry more surfaces. A design that needs a 24-hour vendor desk the client will not buy is a refused shape. Name who is accountable for operate, restore, and change after handover. [T63](T63-handover.md) carries the owners. Delivery judgment refuses a shape the client cannot staff.

### 7.10 Change sequence and trade-off note

The **change sequence** records: request, interface fact, states, pending language, replay rule, what steering will be told.

The **trade-off note** records: date, held corner, moved corner, cost or lead time, refused bypass, stop rule, owner of the decision.

[T60](T60-executive-communication.md) carries those notes into the readout.

### 7.11 Dependencies as promise limits

A dependency is a person, system, approval, dataset, credential, or partner interface the slice needs and does not itself create. [T17](T17-scoping-sow.md) names dependencies on the boundary. Delivery judgment treats an unavailable dependency as a promise limit. If the privacy assessment is open, production is not a promise. If the partner file has not arrived, confirmation is not a promise. Write the dependency, the owner, and the test of availability.

### 7.12 Surge and degrade as delivery trades

A campaign surge can force a trade: hold chat latency, lengthen the batch window, or spend more capacity. [T51](T51-cost-capacity.md) and [T66](T66-model-serving.md) carry the serving mix. Delivery judgment writes which corner moved and refuses a residency bypass as the surge repair. A site failure can force a degrade. [T50](T50-reliability-failover.md) carries the degrade path. The promise becomes what still works, not what the happy path showed.

### 7.13 Commercial language without overclaim

Finance may ask for a saving. Write the value model so each saving is counted once. A hoped-for saving stays a claim until the metric and the cost sheet support it. Invent no price. Today's sheet is the figure. A purchase lead time is a fact when procurement writes it. The FDE does not invent a delivery date the vendor never confirmed.

### 7.14 Saying yes

A professional yes is also a delivery act. Yes means the interface, the zone, the owner, and the gates can keep the promise. Write the yes with the same care as the no: request, constraint, promise, clock. A yes that hides a queue as a confirmation is a refused yes.

### 7.15 The held corner

A delivery trade-off usually holds one corner: scope, date, quality, cost, or risk. Name the held corner. A plan that promises all five corners at once is a wish. Write which corner moved, and who accepted the move.

### 7.16 Stop rules

A stop rule is a condition that ends the current slice: access not granted, data not allowed, sponsor absent, gate unsigned, rival unbeaten. A team that continues past a stop rule is hoping. Write the stop rule before the week starts. [T17](T17-scoping-sow.md).

### 7.17 Commercial honesty

Procurement lead time, licence cost, and a vendor's change window are delivery facts. A design that needs a purchase the client will not start this quarter is a refused shape. Invent no price. Read the client's sheet. [T51](T51-cost-capacity.md).

### 7.18 Saying no

A professional no names the request, the constraint, the smaller slice that can still help, and the evidence that would reopen the request. A silent delay is not a no. A yes that cannot be staffed is not a yes.

### 7.19 Change control

A mid-engagement request is a change. Record the request, the interface fact, the states, the pending language, the replay rule, and what steering will be told. Do not absorb a new ministry-wide scope into a thin slice without a new decision.

### 7.20 Healthcare stays operational

When the client is clinical, delivery judgment refuses a slice that asks the assistant to triage. Access work can proceed. Urgency stays with a clinician. Give no care protocol.

### 7.21 Hold one corner and write the stop rule

Name the held corner: scope, date, quality, cost, or risk. A plan that promises all five at once is a wish. Write the stop rule before the week starts: missing access, missing sponsor, unsigned gate, unbeaten rival. A professional no names the constraint and the smaller slice that can still help.

Procurement lead time is a delivery fact. Invent no price. A mid-engagement request is a change, not a silent expansion of the slice.

When the client is clinical, refuse a slice that asks the assistant to triage. Give no care protocol.

### 7.22 Saying no with a smaller slice

A professional no names the request, the constraint, the smaller slice that can still help, and the evidence that would reopen the request. A silent delay is not a no. A yes that cannot be staffed is not a yes. Record the held corner and the moved corner. Invent no price.

## 8. Worked example on a parallel case

Naseem Municipality's main hall publishes a live inspection calendar. District office West publishes only a nightly file of inspection slots. The invented facts belong to Naseem.

On Friday the director asks to "include West today, with live booking, before the weekend rush." The sentence is a request to record. The team writes it down. Then they read West's scheduler note. There is no live slot call. Each night West writes a full slot file. The last complete file is current. A daytime request can be accepted as work. It cannot be confirmed as a live slot.

The starter path treated every district as if it had the main hall's calendar. A daytime West request returned booked. A missed night cleared yesterday's slots. A file still being written was loaded. A second tap created two queued rows.

The professional sequence:

1. Record the inclusion request.
2. Smoke the running status URL. A green URL says nothing about West's file.
3. Read the interface and the drop path, including completeness and missed-file rules.
4. Keep a daytime West request queued. Show pending language. Invent no wait.
5. Treat a second tap as a replay of the same request.
6. Confirm only after overnight settlement against the last complete file.
7. Refuse live confirmation. Write the non-goal. Update the diagram.
8. Tell steering what the deployment still cannot confirm.

The trade-off note holds the date, the refused live promise, the queued remainder, and the stop rule: if the nightly file fails completeness twice, West inclusion pauses rather than confirming from a partial write.

The director's weekend date stays a claim. The sequence is what the interface can keep. A later reader can see the request, the interface fact, the queued state, the refused live confirmation, and what steering was told. That is the bar for a sequenced inclusion. A green URL still says nothing about whether the partner file arrived, loaded, and settled. Pending language may say queued. It invents no wait the file does not support.

## 9. Judgment under client constraints

A sponsor may treat a no as disloyalty. Write the remainder. Offer the sequence. Ask steering to accept the honest inclusion.

A vendor may offer a live wrapper around a file. Read whether the wrapper can actually confirm, or whether it only paints a live word on a delayed fact. Paint is not confirmation.

A date from finance may be real. Write the smaller slice or the rental. Do not bypass residency or identity to decorate the date.

A client may forbid a new engine, a new region, or a new vendor. Sequence inside the allowed estate. [T65](T65-durable-orchestration.md) carries a durable table when a new engine is forbidden. Delivery judgment records that constraint as a trade.

When the client is clinical, a false live confirmation can send a family toward a chair the clinic never confirmed. Keep the queue honest. A clinician still assigns urgency. Give no care protocol.

Legal questions stay with counsel. The trade-off note can name an open gate. It cannot invent a ruling.

## 10. Where this appears in an FDE engagement

This topic appears when a change request arrives, when a date presses, when a surge or a price change hits capacity, when a proof must stop, and when a proposal must say what will not be built.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha interfaces, counts, or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask what was requested, what the interface can confirm, what can be sequenced, what must be refused, and when the work should stop.

## 11. Failure modes

**Overpromise.** Live confirmation on a file-only site.

**Yes in the room.** The request was never recorded against the constraint.

**Bypass.** A control skipped to save a date.

**No stop rule.** The team builds without access or sponsorship.

**Silent quality drop.** Evaluation skipped to keep a date.

**Invented wait.** Pending language guesses a duration.

**One status word.** Queued and confirmed collapse.

**Partial file loaded.** Completeness ignored.

**Lead time ignored.** A buy that cannot arrive is still the plan.

**Team shape fiction.** A role the client will not staff.

**Readout silence.** Steering is not told what the deployment cannot confirm.

**Owned decision taken.** The path settles, issues, or triages to save time.

A weak engineer protects the date. A stronger engineer protects the promise the client can keep.

## 12. Field checklist

1. Request recorded.
2. Interface read: live, event, or file.
3. Promise matches the interface.
4. Sequence written, with distinct states.
5. Pending language invents no wait.
6. Replay rule for a second tap.
7. Completeness and missed-file rules named.
8. No recorded, with constraint and remainder.
9. Smaller slice written when the date requires it.
10. Stop rule named.
11. Controls kept: identity, privacy, evaluation, human wait, residency.
12. Lead time checked against the date.
13. Team shape named, including operate after go-live.
14. Trade-off note written.
15. Steering told what the deployment still cannot confirm.

## 13. Artifact or evidence

The learner should be able to produce a **change sequence** and a **trade-off note**.

**Must contain.** The request. The interface fact. The states. The pending language. The replay rule. The refusal. The remainder. The held and moved corners of the trade. Lead time where a purchase is in play. The stop rule. The owner of the decision. The readout pointer.

**Must not claim.** That a green URL confirms a partner file. That a queued request is booked. That a bypass is a temporary exception with no residual risk. That a buy will arrive because the date needs it.

**Traceability.** A later reader can take the request, find the interface note, see the sequence, and see what steering was told. An operator can say which state a daytime request may honestly show.

## 14. Course lookup

Open this topic when a morning uses a change request, a file-only site, a date trade, a stop rule, or a commercial constraint.

| Day | Why this topic |
| --- | --- |
| Week 2 Day 05 | Sequence a change the interface can keep. T17 and T41 sit beside it. |
| Week 4 Day 04 | Capacity, degrade, and rent versus buy are delivery trades. T50 and T51 sit beside it. |
| Week 4 Day 05 | The proposal records what will not be built. |
| Week 3 Day 05 | A brief sequences implementation priorities. |
| Weeks 5 and 6 | A two-week real client must narrow or stop honestly. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What decision does this topic train?
2. When should the FDE say no?
3. What does sequencing mean on a file-only site?
4. Which states must stay distinct?
5. Why must pending language invent no wait?
6. What belongs in a professional no?
7. When should the slice narrow?
8. When should the engagement stop?
9. Why is a bypass a refused repair?
10. How does lead time change a promise?
11. What must a trade-off note record?
12. What evidence would change a promise?
13. What must steering hear after a sequenced inclusion?
14. What must the artifacts not claim?

### Transfer prompt

Name one promise at work the interface cannot keep. Write the constraint, the sequence that can still be kept, and the no. Leave confidential figures in the systems that hold them.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- OpenAI FDE role descriptions, snapshot. Trade-offs among scope, speed, and quality. Job pages date quickly.
- OpenAI, *What FDE means at OpenAI*, 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- Course anchors: [T03](T03-engagement-lifecycle.md), [T17](T17-scoping-sow.md), [T41](T41-legacy-feeds.md), [T51](T51-cost-capacity.md), [T60](T60-executive-communication.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Promise what can be kept. Sequence. Refuse. Stop.
2. **Four-way trade.** Scope, speed, quality, cost. Write which corner moved.
3. **Interface honesty.** Live, event, or file.
4. **States.** Accepted, queued, held, confirmed, refused.
5. **Professional no.** Request, constraint, refusal, remainder.
6. **Narrow or stop.** Date, access, sponsor, gate.
7. **Controls stay.** No bypass to save a date.
8. **Lead time.** Rent if buy cannot arrive.
9. **Naseem West.** Nightly file. Queued daytime request. Live confirmation refused.
10. **Readout.** Tell steering what the deployment still cannot confirm.
11. **Refuse.** Invented wait. Green URL as partner proof.
12. **Artifact.** Change sequence and trade-off note.
13. **Neighbors.** T17, T41, T51, T60, T63.
14. **Course lookup.** Week 2 Day 05. Week 4 Day 04. Lecture first. Lab after.
