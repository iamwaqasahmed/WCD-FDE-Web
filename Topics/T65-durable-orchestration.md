# T65 — Durable workflow orchestration

This topic is about **long-running work that must survive a crash, a wait, and a retry**. The decision it trains is: custom worker or durable engine; how waits, retries, and compensation stay honest; and what evidence would change that choice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Durable orchestration** keeps workflow state outside a single process. A **workflow** is orchestration through predefined code paths. A human wait, a retry, and a **compensation** — an undo or a release of a hold when a later step fails — must survive a restart. Temporal, AWS Step Functions, and Azure Durable Functions are professional analogs. A custom worker plus a durable table can be enough for a thin slice. An in-memory wait is not enough when a person may take two days.

The decision this topic trains has four parts.

1. **Where state lives.** Name the store that is the system of record for in-flight work: current state, wait, timeout, retry count, and idempotency key.
2. **How waits, retries, and compensation work.** A person may take hours or days. A retry must not double-write. A failed later step must release a hold or a reserve.
3. **Custom worker or engine.** Choose a durable table and a worker when the slice is thin and the client can operate it. Choose an engine when many long workflows must be operated, timed, and inspected. Refuse a new engine the client has forbidden, and still keep the wait durable.
4. **What evidence would change the choice.** Crash tests that lose a wait. Double writes on retry. A client ruling that forbids a new engine. An operate burden the client cannot staff. A thin slice that never waits.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. "The worker will remember" is a claim until a restart test shows the wait still there. **Idempotency** means doing the same event twice changes nothing. [T40](T40-events-idempotency.md) carries that rule. This topic places it inside a long-running path.

The topic is done when a later reader can see the states, the waits, the retries, the compensation, the store, and the reason an engine was chosen or refused.

## 2. Why an FDE needs it

A forward deployed engineer leaves a path the client can run. Intake that stops for a person cannot live only in memory. A crash must not lose the approval. A retry must not open a second claim, a second hold, or a second payment. Week 1 Day 03 is intake that stops for a person. Week 4 Day 04 is failover. Both mornings fail if the wait lived in a process that restarted.

Garcia-Molina and Salem's saga paper is public teaching background: a long transaction can be split into steps with compensations. Client intake is often a saga in ordinary clothes: receive, check, hold, wait, write, notify. If the notify fails, the hold must not stay forever. If the process dies during the wait, the wait must still be there in the morning.

Clients will offer shortcuts. A framework that keeps state in a web session. A queue consumer that acknowledges before the write. An agent loop that sleeps in process. Each shortcut can demo. Each shortcut loses work on the first restart.

The syllabus asks for workflows, human intervention, and resilient deployment. [T35](T35-tools-workflows-agents.md) chooses workflow versus agent. This topic asks whether that workflow can survive time.

A weak engineer sleeps in process and hopes the machine stays up. A professional engineer persists the wait, retries safely, compensates a failed later step, and chooses an engine only when the operate burden is earned.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define durable orchestration, and distinguish it from an in-memory wait.
2. Name the workflow store as the system of record for in-flight work.
3. Design states, human waits, timeouts, retries, and dead letters.
4. Keep retries idempotent.
5. Name compensation for a failed later step.
6. Choose custom worker versus durable engine from operate burden, client rules, and crash evidence.
7. Keep a wait durable even when a new engine is forbidden.
8. Separate receipt, acknowledgement, and the business write.
9. Write a workflow note: states, waits, retries, compensation.
10. Name the evidence that would change the engine decision.

## 4. Prerequisites

Read these topics first.

- [T35 — Tools, workflows, and agents](T35-tools-workflows-agents.md). A known path is a workflow. Writes that need a person wait. This topic makes that wait survive a crash.
- [T40 — Events, webhooks, files, and idempotency](T40-events-idempotency.md). Retries and replays are ordinary. Doing the same event twice must change nothing.

Useful neighbors: [T14](T14-workflow-mapping.md) for the human decisions; [T19](T19-systems-of-record.md) for which store holds the fact; [T38](T38-human-in-the-loop.md) for the wait; [T41](T41-legacy-feeds.md) for a file clock; [T50](T50-reliability-failover.md) for failover; [T48](T48-deployment-release.md) for the running worker; [T61](T61-delivery-judgment.md) when a new engine is a commercial and operate trade.

You should already be able to separate a claim, a request, and a fact, and to name a system of record.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **workflow instance**. One in-flight case: one notice, one application, one hold. It has an identifier.

The second object is the **state**. Received, checked, waiting-for-person, held, written, notified, compensated, dead-lettered. States are named. A free-text status is a weak substitute.

The third object is the **durable store**. A table, an engine history, or another store the client can back up. Memory is not that store.

The fourth object is the **wait**. A person, a file clock, a timeout. The wait has a start, an owner, and an expiry rule.

The fifth object is the **retry**. A later attempt after a transient failure. It carries the same idempotency key.

The sixth object is the **compensation**. Release the hold, reverse the reserve, mark the case failed, notify the owner. Compensation is designed before the failure.

The seventh object is the **engine or worker**. The runner that advances instances. An engine adds timers, visibility, and operate tools. A worker plus a table can still be durable if the table holds the truth.

```text
event arrives
    |
idempotency key checked
    |
state written to durable store
    |
step runs
    |
wait?  ->  persist wait, survive restart
    |
retry? ->  same key, no double write
    |
later step fails? -> compensate
    |
dead letter if retry policy ends
```

Receipt is not the business write. Acknowledgement is not completion. The store is the truth of in-flight work.

## 6. Decision rules

Use these rules when intake, a human wait, or a failover asks whether the path can survive time.

**Rule 1. Persist state.** Weak move: keep the wait in process memory.

**Rule 2. Wait durably for a person.** Weak move: a sleep in the worker.

**Rule 3. Retry safely.** Same idempotency key. Weak move: a retry that inserts a second row.

**Rule 4. Compensate a failed later step.** Weak move: a hold that stays open after notify fails.

**Rule 5. Acknowledge after the durable write.** Weak move: HTTP 200 before the case is stored.

**Rule 6. Separate receipt, acknowledgement, and business write.** Weak move: treat a partner ack as a completed intake.

**Rule 7. Choose an engine when many long workflows must be operated.** Weak move: an engine for a single thin slice the client cannot staff.

**Rule 8. If a new engine is forbidden, still persist the wait.** Weak move: skip durability because Temporal is not allowed.

**Rule 9. Name timeouts and dead letters.** Weak move: a wait with no expiry and no owner.

**Rule 10. Keep the human step visible.** Weak move: an automatic write because the person was slow.

**Rule 11. Crash-test the wait.** Restart the worker. The wait must still be there. Weak move: a demo that never restarts.

**Rule 12. Write the workflow note.** Weak move: states that live only in code comments.

Evidence that would change the choice includes a lost wait on restart, a double write, a client engine ruling, an operate-staffing fact, and a slice that never waits. A vendor demo of an engine leaves the client's operate burden unchanged.

## 7. Foundations at working depth

### 7.1 Why memory fails

A process has a lifetime. Deploys, crashes, failovers, and laptop sleeps end that lifetime. Any wait that lives only in that process ends with it. The morning queue then shows unassigned work, or a second intake opens a second case. Durable orchestration is the repair: write the state before you wait.

### 7.2 The workflow store

The store holds, at minimum:

- Instance identifier and idempotency key.
- Current state.
- Wait owner and wait start.
- Timeout or expiry.
- Retry count and last error.
- Compensation status.
- Pointers to the business rows the instance touched.

The business system of record still holds the claim, the application, or the slot. The workflow store holds the in-flight path. Both must agree. A workflow that says confirmed while the slot table says queued is a defect.

### 7.3 Human waits

A human wait is a state, not a blocked thread. The instance sits in waiting-for-person. A console shows the queue. [T68](T68-operator-interfaces.md) carries the screen. When the person acts, an event advances the instance. If the person never acts, the timeout rule fires: escalate, expire, or compensate. The rule is written. Invent no duration the client's policy does not support.

[T38](T38-human-in-the-loop.md) keeps the write waiting. This topic keeps that wait alive across a restart.

### 7.4 Retries and idempotency

Transient failures happen: a timeout, a partner blip, a worker kill. Retry with the same key. The receiver applies the event once. [T40](T40-events-idempotency.md) carries the receiver. The orchestrator must not mint a new key on retry.

A retry policy names: which errors retry, how many times, and what happens when the policy ends. The end is a dead letter: a record that the event was not applied. A silent drop is a refused design.

### 7.5 Compensation and sagas

Garcia-Molina and Salem, public background, describe sagas as sequences of steps with compensations. Client language:

- Place a hold, then fail to notify: release the hold or escalate.
- Reserve an amount, then fail coverage: release the reserve.
- Queue a file-only request, then fail the overnight settle: keep queued, do not confirm.

Compensation is not always a perfect undo. Sometimes it is a visible failed state and a human owner. Write which one.

### 7.6 Timeouts, holds, and clocks

A hold is a short reservation. It needs an expiry. A human approval may have a service clock. Name the clock: event time versus processing time. [T19](T19-systems-of-record.md) carries clocks. The orchestrator starts the clock the policy names, not the clock the worker happened to wake.

### 7.7 Engine versus custom worker

| Need | Custom worker + durable table | Durable engine |
| --- | --- | --- |
| One thin slice, few states | Often enough | May be heavy |
| Many long workflows, timers, visibility | Operate burden grows | Often earned |
| Client forbids a new engine | Required path | Refused |
| Client already runs an engine | Use what they can operate | Prefer the existing engine |
| Crash visibility and replay | Must be built | Usually provided |

Prefer the store and the runner the client can operate. A new engine is a platform decision, a staffing decision, and sometimes a procurement decision. [T61](T61-delivery-judgment.md) carries that trade.

Vendor docs for Temporal, Step Functions, or Durable Functions are analogs. Product names date. The questions stay: where is history, how do timers survive, how does the client inspect a stuck instance, how is a retry keyed.

### 7.8 Receipt, ack, and write

A partner may post a webhook. Returning success before the durable write loses the case if the worker dies. The honest order: receive, persist, then acknowledge. A second delivery of the same key is a replay. [T40](T40-events-idempotency.md) carries the replay. This topic keeps the orchestrator from treating ack as completion.

### 7.9 Agents and durable waits

An agent that sleeps in process to wait for a person has the same memory failure. If a model may propose tools, the application still persists the wait. [T35](T35-tools-workflows-agents.md) keeps the tool boundary. Durability is the application's job.

### 7.10 Failover

Week 4 Day 04 kills a site or a partner. In-flight instances must resume on the surviving runner from the durable store. A failover plan that restarts empty workers and loses waits is unfinished. [T50](T50-reliability-failover.md) carries failover. This topic supplies the state those workers must reload.

### 7.11 Healthcare stays operational

When the client is clinical, intake may wait for a coordinator. A clinician assigns urgency. The orchestrator does not triage. Emergency wording is handed to a human. Give no care protocol.

### 7.12 Visibility of stuck instances

Operators need to find a stuck wait: identifier, state, age, owner, last error. A durable store that nobody can query is unfinished operate. The workflow note names the query or the console. [T68](T68-operator-interfaces.md) carries the queue screen. A stuck instance with no owner becomes a silent backlog.

### 7.13 Poison messages and dead letters

A message that fails every retry is a poison message. Dead-letter it. Do not retry forever. Do not drop it. The dead letter names the key, the error, and the owner who inspects it. A replay from the dead letter still uses the original idempotency key.

### 7.14 Dual writes

A dual write commits a business row, then publishes an event, and a crash between those writes leaves one store ahead of the other. Prefer writing the business fact and the outbox, or another pattern the client's estate already operates. The workflow note names how the instance and the business row stay agreed. [T40](T40-events-idempotency.md) carries the event side.

### 7.15 Testing durability

Crash-test: start a wait, kill the worker, restart, confirm the wait. Replay-test: deliver the same key twice, confirm one instance. Compensation-test: fail the later step, confirm the hold is released or escalated. Timeout-test: let the wait expire, confirm the escalation. These tests are evidence. A demo that never restarts is not.

### 7.16 Operate burden

An engine earns its place when the client can staff inspection, replay, and upgrade. A custom worker earns its place when the slice is thin and the table is operable. Write the burden. [T63](T63-handover.md) will later ask the owner to find a stuck instance without the builder.

### 7.17 Why memory is not a wait

A process that sleeps in memory loses the wait when the process dies. A durable orchestrator writes the wait to a store, then resumes. Temporal, cloud step functions, and similar engines are public examples of that idea. The client's allowed engine is the one that matters.

### 7.18 Human waits as states

A human wait is a state: prepared, waiting, approved, refused, timed out. The orchestrator does not invent approval because a timeout passed, unless the client's rule says so. Compensation and idempotent approval belong in the note. [T38](T38-human-in-the-loop.md) and [T40](T40-events-idempotency.md).

### 7.19 Ack is not completion

A webhook that is acknowledged before the durable write can lose the case. Receive, persist, then acknowledge. A second delivery of the same key is a replay.

### 7.20 Failover

In-flight instances resume from the durable store on the surviving runner. Empty workers that forget waits are unfinished failover. [T50](T50-reliability-failover.md).

### 7.21 Agents

If a model may propose tools, the application still persists the wait. Durability is the application's job. [T35](T35-tools-workflows-agents.md).

### 7.22 Healthcare stays operational

Intake may wait for a coordinator. A clinician assigns urgency. The orchestrator does not triage. Give no care protocol.

### 7.23 Persist the wait

A process that sleeps in memory loses the wait when the process dies. A durable orchestrator writes the wait to a store, then resumes. A human wait is a state: prepared, waiting, approved, refused, timed out. The orchestrator does not invent approval because a timeout passed, unless the client's rule says so.

Receive, persist, then acknowledge a webhook. A second delivery of the same key is a replay. In-flight instances resume from the durable store after failover.

If a model may propose tools, the application still persists the wait. Durability is the application's job.

When the client is clinical, intake may wait for a coordinator. The orchestrator does not triage. Give no care protocol.

Name the engine the client can operate. Temporal and cloud step functions are public examples of the idea, not a certification track.

### 7.24 Compensation and timeout

If a wait times out, the client's rule decides: remind, escalate, or refuse. The orchestrator does not invent approval. If a later step fails, compensation undoes or marks the earlier write according to the written rule. Idempotent approval means a second click does not create a second write. [T40](T40-events-idempotency.md).

### 7.25 What the operator can see

A durable wait is visible: prepared, waiting, approved, refused, timed out. The operator can see age and owner. A wait that exists only in a worker's memory is invisible after a restart. Failover reloads the wait from the store. The runbook names that reload. [T52](T52-incidents-runbooks.md).

### 7.26 Agents do not replace the store

A model that proposes tools still needs a persisted wait. Sleeping in process is not a human wait. Ack is not completion. Failover reloads from the durable store. The operator can see the wait state.

### 7.27 Runbook line

The runbook names how an operator sees a wait, how a timeout is handled, how a replay is recognized, and how failover reloads in-flight instances. A durable orchestrator without that runbook line is unfinished operations. [T52](T52-incidents-runbooks.md).

### 7.28 Custom worker versus a durable engine

A custom worker can persist waits in the client's database and resume after a restart. A Temporal-style engine, or a cloud step-function service, already stores history, timers, and retries. The FDE chooses the engine the client can operate, patch, and hand over. A new engine the operators cannot run is a refused shape. The note names who watches stuck waits, who replays a dead letter, and who changes a timeout rule. A stuck wait with no owner is an incident waiting to happen. The operate note names that owner, the stuck-wait threshold, and the reload drill after failover. Durability remains the application's job. A restart that forgets a human wait is unfinished. A wait that lives only in process memory fails that drill. The operator must be able to see the wait after the restart. A timeout follows the written rule. A second delivery of the same key is a replay, not a new case. Durability is the application's job.

### 7.29 Durability note

The durability note names the store, the wait states, the timeout rule, the replay rule, the ack order, and the failover reload. A wait in memory is not a wait the client can operate.

## 8. Worked example on a parallel case

Northharbor Mutual is an invented insurer. A first notice of loss arrives. The path is known: receive, check completeness, hold for an adjuster, wait, then open the claim file. Payment waits. The invented facts belong to Northharbor.

A claim waits two days for an adjuster. The process restarts overnight. In the weak design, the wait lived in memory. In the morning the claim appeared unassigned. A second intake run opened a second held review.

The durable design:

1. The notice arrives with a partner key. The receiver checks the key.
2. The instance is written: state received, then checked.
3. Completeness runs. Missing papers go to a clerk queue. The instance waits durably.
4. When complete, a hold is placed for an adjuster. State: waiting-for-person. The console shows the queue.
5. The worker restarts. The wait is still there. The second intake of the same key is a replay.
6. The adjuster acts. The claim file is written. Notify runs.
7. If notify fails, compensation keeps the claim file and retries notify. It does not open a second claim.
8. If the adjuster never acts, the timeout escalates to the named supervisor. Invent no Northharbor duration in this topic; the policy names the clock.

The client already runs PostgreSQL and a small worker fleet. They forbid a new orchestration engine this quarter. The team uses a durable table, a worker, and an operate note: how to find a stuck instance, how to retry a dead letter, how to release a hold. An engine remains a later highway if many long workflows appear. The wait is already durable.

## 9. Judgment under client constraints

A client may forbid a new engine. Persist the wait in a store they already run. Write the operate note.

A client may already run an engine. Use it. Do not add a second history store.

A vendor may offer an agent runtime that "handles memory." Ask where the wait lives after a restart. If the answer is the process, refuse.

A thin slice that never waits may not need orchestration machinery. A request-response lookup can stay a lookup. Add durability when time, retry, or a person enters the path.

When the client is clinical, keep urgency with a clinician. Give no care protocol.

## 10. Where this appears in an FDE engagement

This topic appears on intake day, on any human wait, on failover day, and whenever a retry or a crash can lose in-flight work.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha workflows, counts, or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask where in-flight state lives, what happens on restart, how retries are keyed, and whether the client can operate an engine.

## 11. Failure modes

**In-memory wait.** Restart loses the approval.

**Retry that double-writes.** A second claim, hold, or payment.

**No compensation.** A hold or reserve stays open.

**Ack before persist.** Receipt treated as completion.

**Engine fashion.** A new engine the client cannot operate.

**Durability skipped because the engine is forbidden.** The wait still lives in memory.

**No timeout.** A wait with no owner and no expiry.

**Human step skipped.** The write proceeds because the person was slow.

**No crash test.** Durability claimed, never restarted.

**Agent sleep.** A model loop waits in process.

**Failover loses history.** Surviving workers start empty.

**Clinical triage in the workflow.** When the client is clinical, the path assigns urgency.

A weak engineer demos a happy wait. A stronger engineer restarts the worker and shows the wait still there.

## 12. Field checklist

1. In-flight store named.
2. States named.
3. Human wait persisted.
4. Timeout and escalation named.
5. Idempotency key on retry.
6. Compensation named.
7. Ack after durable write.
8. Dead letter named.
9. Engine or worker choice written, with operate reason.
10. Client engine ruling checked.
11. Crash test run.
12. Console queue for the human wait.
13. Failover reload from the store.
14. Workflow note written.
15. When the client is clinical, urgency stays with a clinician.

## 13. Artifact or evidence

The learner should be able to produce a **workflow note**: states, waits, retries, compensation.

**Must contain.** Instance key. States. Store. Wait owner. Timeout rule. Retry policy. Idempotency key. Compensation. Dead letter. Engine or worker choice. Crash-test result. Operate steps for a stuck instance.

**Must not claim.** That memory is durable. That an ack is a completed write. That a forbidden engine is required for durability. That a demo without a restart proves the wait.

**Traceability.** A later reader can take one instance, find its state after a restart, see the retry key, and see the compensation if a later step fails.

## 14. Course lookup

Open this topic when a morning uses a human wait, a long-running workflow, a retry, compensation, or a durable engine.

| Day | Why this topic |
| --- | --- |
| Week 1 Day 03 | Intake that stops for a person. T35 and T40 sit beside it. |
| Week 1 Day 04 | A write waits for a person. The wait must survive. |
| Week 4 Day 04 | Failover must reload in-flight work. T50 sits beside it. |
| Week 2 Day 05 | A queued file-only request is a durable wait on a slower clock. |
| Weeks 5 and 6 | A real client intake still cannot lose a wait on restart. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. Why must a human wait be durable?
2. What does the workflow store hold?
3. How do receipt, acknowledgement, and business write differ?
4. What makes a retry safe?
5. What is compensation?
6. When is an engine worth it?
7. What do you do when the client forbids a new engine?
8. What is a dead letter?
9. Why crash-test the wait?
10. How does failover use the durable store?
11. What evidence would change the engine decision?
12. What must a workflow note contain?
13. What must it not claim?
14. Where does a clinician remain when the client is clinical?

### Transfer prompt

Name one wait at work that currently lives in someone's inbox only. Write the states, the store you would use, and the retry key. Leave confidential case text out of the note.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Garcia-Molina and Salem, sagas, 1987, public teaching background.
- Temporal, AWS Step Functions, and Azure Durable Functions vendor docs, as analogs. Product pages date.
- Anthropic, *Building effective agents*, 19 December 2024. Workflows for known paths.
- Course anchors: [T35](T35-tools-workflows-agents.md), [T38](T38-human-in-the-loop.md), [T40](T40-events-idempotency.md), [T50](T50-reliability-failover.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Custom worker or durable engine. The wait must survive.
2. **Durable state.** Memory dies with the process.
3. **Human wait.** A state, not a sleep.
4. **Retry.** Same key. No double write.
5. **Compensation.** Release the hold when a later step fails.
6. **Ack after persist.** Receipt is not completion.
7. **Engine versus worker.** Operate burden and client rules.
8. **Forbidden engine.** Still persist the wait.
9. **Northharbor.** Two-day adjuster wait. Restart. Wait still there.
10. **Crash test.** Restart, then look.
11. **Refuse.** In-memory wait. Ack as completion.
12. **Artifact.** Workflow note.
13. **Neighbors.** T35, T38, T40, T50.
14. **Course lookup.** Week 1 Day 03. Week 4 Day 04. Lecture first. Lab after.
