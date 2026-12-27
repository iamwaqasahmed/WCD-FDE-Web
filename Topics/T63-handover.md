# T63 — Handover and client autonomy

This topic is about **leaving the client able to run the system**. The decision it trains is: whether named owners can operate, recover, and change the system without the builder; what the handover pack must contain; and what evidence would show that handover is unfinished.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Handover** is complete when named owners can operate and maintain the solution, understand its limits, and know how to get help. A document dump is not handover. "Call the original builder" is not an operating model. Client autonomy is the bar: a supporter who built none of the system can start, stop, restore, escalate, rerun the evaluation, and change a named configuration without the author in the room.

The decision this topic trains has four parts.

1. **What to leave.** Architecture pack, requirements, runbooks, evaluation assets, known limits, access list, residual risks, adoption plan, and an operations plan with one accountable owner per row.
2. **What to demonstrate.** A supervised operator drill: the owner does the tasks, the FDE watches and does not type. Restore from the runbook. Rerun the evaluation. Escalate on the named path.
3. **What to refuse.** Refuse a dump of folders as handover. Refuse an unnamed owner. Refuse a RACI that puts "the team" in every accountable cell. Refuse exit while the owner cannot do the tasks. Refuse a benefit with no owner.
4. **What evidence would change the exit.** A failed drill. A missing runbook step. An evaluation the client cannot rerun. An access grant that still sits with the vendor. A residual risk nobody accepted. A named owner who can now do the tasks.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. "The client is ready" is a claim until the drill is observed. A **runbook** is the operator steps for detection, rollback, and escalation. [T52](T52-incidents-runbooks.md) carries the runbook bar. This topic carries the exit.

The topic is done when a later reader can see the pack, the owners, the drill result, the residual risks, and the exit criteria that were agreed at the start.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a production outcome after the engineer leaves. Palantir's public field writing treats a path the client can keep running as the measure. OpenAI's 22 October 2026 essay treats a demo as unfinished production. A system that dies when the builder's contract ends has not been handed over.

ISO 30401 knowledge-management practice is public teaching background. Knowledge moves when people can find it, share it, apply it, and keep it current. A folder of PDFs that nobody can apply is storage. A supervised run is application.

Week 4 Day 05 asks for an operations plan, a RACI with one accountable person per row, and runbooks at the Day 2 bar. The syllabus Phase Two asks for technical documentation, a deployment guide, and a knowledge-transfer package. Weeks 5 and 6 put the same exit on a real client. The nouns change. The bar does not: named owners can operate without the builder.

Handover starts on day one. Access lists, zone maps, and owner names collected at arrival become the pack. A pack assembled only in the last afternoon is usually a dump.

A weak engineer emails a zip file and leaves. A professional engineer agrees exit criteria at the start, names owners, runs the drill, and exits when the owner can do the tasks.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define handover as client autonomy, and distinguish it from a document dump.
2. Agree exit criteria at the start of the engagement.
3. Assemble a handover pack: architecture, requirements, runbooks, evaluation assets, limits, access, residual risks, adoption, and operations plan.
4. Name one accountable owner for each claimed benefit and each RACI row.
5. Run a supervised operator drill in which the owner types and the FDE watches.
6. Leave evaluation assets the client can rerun.
7. Write residual risks and the person who accepted them.
8. Transfer access so the client holds the credentials and the grants.
9. Exit when the owner can do the tasks, and refuse exit when the owner cannot.
10. Produce an operations plan and a handover record a later reader can use.

## 4. Prerequisites

Read these topics first.

- [T52 — Incidents, runbooks, and operating ownership](T52-incidents-runbooks.md). Runbooks at the operating bar: symptom, first checks, recovery check more specific than "looks better." Handover leaves those runbooks with an owner.
- [T62 — Adoption, change, and training](T62-adoption-training.md). Named users must be able to do the job. A trainer must remain. Handover without adoption leaves a running system nobody uses.
- [T58 — Architecture, design notes, and decision records](T58-architecture-decisions.md). The picture and the notes must stand alone. Handover cannot depend on the author's memory of the arrows.

Useful neighbors: [T48](T48-deployment-release.md) for rollback; [T49](T49-observability.md) for the board the owner watches; [T45](T45-llm-evaluation.md) for the evaluation assets; [T18](T18-stakeholder-mapping.md) for owners; [T60](T60-executive-communication.md) for the proposal; [T64](T64-field-learning.md) for what may go home after handover; [T68](T68-operator-interfaces.md) for the screens the owner uses.

You should already be able to separate a claim, a request, and a fact.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **exit criteria**. The tasks the owner must demonstrate, agreed at the start: start, stop, restore, escalate, rerun evaluation, add a named user, rotate a secret, read the board.

The second object is the **pack**. The artifacts a later reader needs. Completeness is a checklist. Use is a drill.

The third object is the **owner**. One accountable person per benefit and per RACI row. A role may be named when the person is a duty seat. "The team" cannot be called at 02:00.

The fourth object is the **drill**. Supervised. The owner does the task. The FDE watches. A drill the FDE types is a demonstration.

The fifth object is the **evaluation asset**. The held-out slice, the pass rule, the harness, the last score marked as a trial or as a later rerun. The client can run it again.

The sixth object is the **residual risk**. Known limits, open gates, degrade paths, and harms the path still carries. Someone accepts them in writing.

The seventh object is the **access transfer**. Identities, secrets, registries, and vendor consoles move to client owners. A vendor-held production secret is unfinished handover.

```text
exit criteria agreed on day one
        |
pack assembled through the engagement
        |
owners named
        |
supervised drill
        |
residual risks accepted
        |
access transferred
        |
exit when the owner can do the tasks
```

Knowledge transfer is four movements: the owner can find the artifact, hear the limit, do the task, and keep the artifact current. A dump covers only the first, and often fails even that.

## 6. Decision rules

Use these rules when a final week, a proposal, or a sponsor asks whether the client is ready.

**Rule 1. Start handover on day one.** Collect owners, access, and limits as they appear. Weak move: a last-day zip.

**Rule 2. Agree exit criteria early.** Write the tasks. Weak move: "when we feel ready."

**Rule 3. Name an owner for each claimed benefit.** Weak move: a benefit whose owner is the vendor.

**Rule 4. One accountable person per RACI row.** Weak move: "the team" as accountable.

**Rule 5. Run a supervised drill.** The owner types. Weak move: the FDE restores while the owner watches.

**Rule 6. Leave evaluation assets.** Weak move: a score in a slide with no harness.

**Rule 7. Write residual risks.** Weak move: a pack that claims no remaining limit.

**Rule 8. Transfer access.** Weak move: production secrets that still live in the builder's laptop.

**Rule 9. Keep runbooks at the operating bar.** Symptom, checks, recovery check. Weak move: an architecture essay labeled runbook.

**Rule 10. Match the pack.** Diagram, runbook, and operations plan use the same names. Weak move: a runbook that names a service the diagram omits.

**Rule 11. Exit when the owner can do the tasks.** Weak move: exit on the contract date while the drill failed.

**Rule 12. Write the handover record.** Date, owners, drill result, residual risks, remaining support path. Weak move: a verbal "you're good."

Evidence that would change an exit includes a failed drill, a missing asset, a vendor-held secret, an unnamed owner, and a later successful drill. A sponsor's wish to close the project leaves the drill unchanged.

## 7. Foundations at working depth

### 7.1 Autonomy as the bar

Autonomy means the client can:

- Operate the path on a normal morning.
- Detect a named failure.
- Restore or degrade as the runbook says.
- Escalate to a named person.
- Rerun the evaluation.
- Make a named change: a user, a circular, a threshold the design allows.
- Know the limits: what the path will not do, which site is file-only, which decision stays with a person.

If any of those still requires the original builder, handover is unfinished.

### 7.2 Exit criteria agreed at the start

Write the tasks in week one. Revisit them when the slice changes. Typical tasks:

1. Start and stop the service.
2. Read the probe, including the model hash when a model is served.
3. Restore from the last good artifact.
4. Apply the degrade path when a partner file is missing.
5. Escalate on the named path.
6. Rerun the evaluation harness.
7. Add or remove a named operator.
8. Find the architecture pack and the residual-risk list.

A two-week real-client proof may have a thinner exit: the client can rerun the proof, read the limits, and decide next steps. Write that thinner bar. Do not pretend a two-week proof is a full operate handover. [C06](C06-real-client-discovery.md) carries the two-week shape.

### 7.3 The handover pack

| Item | Why it is in the pack |
| --- | --- |
| Architecture pack | A later designer acts without the author |
| Requirements and non-goals | The owner knows what was never promised |
| Deployment note | Hash, probe, rollback |
| Runbooks | Detection, restore, escalate |
| Evaluation assets | The client can rerun |
| Zone and residency map | Copies and allowed places |
| Access list | Who may act |
| Adoption and training plan | The morning after go-live |
| Operations plan and RACI | Who is accountable |
| Residual risks | What was accepted |
| Known limits | File-only sites, mocks, open gates |
| Support path | How to get help after exit |

Each item has an owner who can find it.

### 7.4 RACI without a crowd

RACI names Responsible, Accountable, Consulted, and Informed. The operating rule in this library: one Accountable person per row. Responsible may be a duty seat. Accountable is the person who answers when the row fails. "The team" cannot answer.

Typical rows: operate the service, watch the board, restore, evaluate, grant access, accept residual risk, train the next clerk, change an in-force circular in the index.

### 7.5 The supervised drill

The drill is observed work.

1. The owner opens the runbook.
2. The owner detects a named symptom, or the drill injects a safe rehearsal symptom the client has agreed.
3. The owner restores or degrades.
4. The recovery check is more specific than "looks better": probe, hash, queue state, sample task.
5. The owner reruns a short evaluation slice.
6. The FDE writes what the owner did, where the owner paused, and what was repaired in the runbook.

If the owner cannot finish, repair the pack or the training, then rerun. Do not convert the drill into an FDE demonstration and call it passed.

### 7.6 Evaluation assets

Leave the held-out slice or a client-safe equivalent, the pass rule, the harness, and instructions. Mark the last score with its date and whether it was one trial. [T45](T45-llm-evaluation.md) carries evaluation design. Handover carries the ability to rerun.

### 7.7 Access and secrets

Production identities belong to client owners. Secrets live in the client's manager. The builder's laptop is not a secret store. Vendor consoles have a client owner. A break-glass path is named. [T11](T11-cloud-containers-cicd.md) and [T42](T42-identity-sso.md) carry the mechanics. Handover checks that the grants moved.

### 7.8 Residual risk and known limits

Write what remains: open privacy gate, file-only site, mock still in a non-production path, evaluation that is still a thin slice, phone-only adoption still uncounted. Name who accepted each residual risk. A proposal that hides residual risk is unfinished. [T60](T60-executive-communication.md) carries the readout.

### 7.9 Knowledge transfer as four movements

ISO 30401 is public background. In field language:

- **Find.** The owner can locate the pack.
- **Share.** The trainer can teach the next operator.
- **Apply.** The drill shows the owner can do the task.
- **Keep current.** A named owner updates the runbook when the path changes.

A dump hopes that find is enough.

### 7.10 Healthcare stays operational

When the client is clinical, the operations plan names the clinical-safety owner. A clinician assigns urgency. The assistant does not triage. An empty clinical-safety cell is unfinished work. Give no care protocol.

### 7.11 Support window after exit

Some engagements keep a named support window after exit. Write the window, the channel, and what the window is not. A support window is not a substitute for an owner who cannot restore. If the owner still cannot do the tasks, extend training and rerun the drill. Do not convert the support window into "call the builder" as the operating model.

### 7.12 Change after handover

The client will change a circular, a user, or a threshold. The pack names which changes the owner may make, which changes need a new evaluation, and which changes need a new gate. A handover that freezes the system forever is unfinished. A handover that lets anyone change the hash is also unfinished. [T48](T48-deployment-release.md) carries release. The operations plan names the change path.

### 7.13 Documentation the owner can find

Findability is part of handover. One index page lists the pack, the owners, and the locations. Artifacts live where the client already looks: the repository, the operations wiki, the runbook store. A pack that lives only in the builder's chat history cannot be found. Date each artifact. An undated runbook cannot be compared with the running hash.

### 7.14 Partial handover

Sometimes one site is ready and another is not. Write a partial handover: which site, which tasks, which residual risks. Do not declare the whole estate autonomous because one hall passed the drill. West, in the parallel case, can be handed over as queued work with a named owner, while live confirmation remains a non-goal.

### 7.15 Evidence of autonomy

The handover record is the evidence: drill observation, evaluation rerun, access transfer, residual-risk acceptance. A sponsor's statement that "the client is ready" remains a claim until that record exists.

### 7.16 Autonomy is the close

Handover is complete when named owners can operate, restore, and change the system without the builder. A zip of files is not handover. A demo to the sponsor is not handover.

### 7.17 The pack

The pack includes the runbook, the architecture note, the evaluation the client can rerun, the identity and secret owners, the deletion path, the rollback, and the open gates. Each item has an owner. [T52](T52-incidents-runbooks.md) and [T58](T58-architecture-decisions.md).

### 7.18 Drill

The owner performs the task: restart, roll back, reapply a deletion after restore, answer a status question from the console. The drill is the evidence. A signature without a drill is a claim.

### 7.19 Knowledge keep-current

ISO 30401 is public background. In field language: find, share, apply, keep current. A named owner updates the runbook when the path changes. A dump hopes that find is enough.

### 7.20 What stays with the builder

Field patterns may travel. Client papers stay. Secrets stay in the client's store. The builder does not remain the hidden operator. [T64](T64-field-learning.md).

### 7.21 Healthcare stays operational

When the client is clinical, the operations plan names the clinical-safety owner. A clinician assigns urgency. Give no care protocol.

### 7.22 The drill is the evidence

Handover is complete when named owners can operate, restore, and change the system without the builder. The owner performs the drill: restart, roll back, reapply a deletion after restore, answer a status question from the console. A signature without a drill is a claim.

The pack has owners: runbook, architecture note, rerunnable evaluation, secret owners, deletion path, rollback, open gates. A named owner updates the runbook when the path changes.

Field patterns may travel. Client papers and secrets stay. The builder does not remain the hidden operator.

When the client is clinical, name the clinical-safety owner. Give no care protocol.

### 7.23 Find, share, apply, keep current

The owner can locate the pack. The trainer can teach the next operator. The drill shows the owner can do the task. A named owner updates the runbook when the path changes. A dump of files hopes that find is enough. Handover is complete when the client can operate without the builder.

### 7.24 Owners after the builder leaves

Name who is on call, who restores, who rotates a secret, who reruns the evaluation, who applies deletion after restore, and who updates the runbook. An empty owner cell is unfinished handover. The drill is performed by the owner, not by the builder while the owner watches. Complete means the client can operate without the builder.

### 7.25 The pack a later operator can open

Runbook, architecture note, rerunnable evaluation, identity and secret owners, deletion path, rollback, open gates. Each item has an owner. The owner performs the drill. A zip without a drill is not handover.

### 7.26 Unfinished handover

If the owner cannot restart, roll back, or answer a status question without the builder, handover is unfinished. Repeat the drill. Fill empty owner cells. Complete means the client can operate without the builder.

### 7.27 Handover note

The handover note names owners, the drill results, the pack location, the open gates, and the date the builder stops being the hidden operator. Complete means the client can operate without the builder.

### 7.28 Autonomy after the contract date

A contract date is not evidence of autonomy. If the owner cannot start, stop, restore, escalate, or rerun the evaluation, write the unfinished tasks and rerun the drill. A support window may remain. It does not become the operating model. Access and secrets move to client owners. Residual risks are accepted in writing. The pack lives where the client already looks. One Accountable person per row can be called when the next incident arrives. "Call the original builder" remains a refused operating model.

A two-week proof may have a thinner exit: the client can rerun the proof, read the limits, and decide next steps. Write that thinner bar. Do not pretend a laptop demo is full operate handover. When the client is clinical, the clinical-safety owner is named. Give no care protocol.

## 8. Worked example on a parallel case

Naseem Municipality's permit path is ready for a handover drill. The invented facts belong to Naseem. Clerks use the console. Coordinators confirm holds. West requests stay queued. The named officer still issues certificates. The privacy assessment is closed. Operators have a runbook.

Exit criteria were written in the first week: an operator can start and stop the service, read the probe, restore the previous artifact, apply the missing-file degrade for West, escalate, and rerun the completeness evaluation slice.

The pack holds the architecture zooms, ADR-002 on West, the requirements, the deployment note, the runbooks, the evaluation harness, the zone map, the access list, the adoption plan, and the operations plan. The RACI names one accountable person for operate, one for restore, one for evaluation, and one for training. "The team" appears nowhere in the Accountable column.

The drill: the duty operator restores the service from the runbook while the FDE watches and does not type. The recovery check is the probe reporting the registered hash, the clerk console opening the morning queue, and one West request showing queued rather than confirmed. The operator then reruns the short evaluation slice. The operator pauses once, at the secret rotation step. The runbook is repaired. The drill is rerun. The second run passes.

Residual risks written: West still cannot confirm live; phone-only applicants still need the agent script; the evaluation slice is the agreed slice, not a full reliability study. The operations owner accepts those risks in the handover record.

Access: production secrets sit in the municipal manager. The builder's copies are revoked. The support path after exit is the named operations owner, then the platform duty seat.

A later reader can see that the owner did the tasks. That is the bar.

## 9. Judgment under client constraints

A client may have no named operator yet. Stop exit. Ask for a name. Train that person. A pack without an owner is a dump.

A contract date may arrive before the drill passes. Write the unfinished tasks. Ask steering to extend, to narrow the operate claim, or to keep a named support window. Do not declare autonomy.

A vendor may offer to remain the operator. That can be a commercial choice. Write it. Do not call vendor-operate "client autonomy."

A two-week proof may not include full operate. Write the thinner exit: rerun, limits, next steps. [C06](C06-real-client-discovery.md) carries that shape.

When the client is clinical, name the clinical-safety owner. Give no care protocol.

Legal questions stay with counsel. Residual risk can name an open legal gate. The pack cannot invent a ruling.

## 10. Where this appears in an FDE engagement

This topic appears from day one as exit criteria, through the engagement as pack assembly, and in the final week as the drill and the record. It returns on a real client.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha runbooks, counts, or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask who can restore, who can rerun the evaluation, who holds the secrets, and which drill has been observed.

## 11. Failure modes

**Document dump.** Folders without a drill.

**No owner.** Benefits and RACI rows point at a crowd.

**FDE types the drill.** The owner watched.

**No evaluation assets.** A score with no harness.

**Runbook as essay.** No recovery check.

**Secrets left behind.** Builder laptop or vendor-only console.

**Residual risk hidden.** Limits omitted from the proposal.

**Exit on the date.** Drill failed, contract ended.

**Pack disagreement.** Runbook and diagram name different services.

**Handover started on the last day.** Owners never collected.

**Vendor-operate called autonomy.** The client still cannot run the path.

**Empty clinical-safety cell.** When the client is clinical, go-live has no named owner.

A weak engineer leaves files. A stronger engineer leaves owners who can do the tasks.

## 12. Field checklist

1. Exit criteria agreed at the start.
2. Pack checklist complete.
3. Owners named for each benefit.
4. One Accountable person per RACI row.
5. Runbooks at the operating bar.
6. Evaluation assets left, with rerun steps.
7. Supervised drill run. Owner typed.
8. Recovery check specific.
9. Failed drill repaired and rerun.
10. Residual risks written and accepted.
11. Access and secrets transferred.
12. Support path after exit named.
13. Pack names agree.
14. Handover record dated.
15. When the client is clinical, the clinical-safety owner is named.

## 13. Artifact or evidence

The learner should be able to produce an **operations plan** and a **handover record**.

**Must contain.** Exit criteria. Pack list. RACI with one Accountable per row. Drill steps and result. Evaluation rerun pointer. Residual risks and acceptors. Access transfer. Support path. Known limits. Date.

**Must not claim.** That a zip file is handover. That "the team" is an owner. That a watched demonstration is a passed drill. That a two-week proof is full operate unless the thinner bar was written.

**Traceability.** A later reader can see who did which drill task, which runbook was used, which risks were accepted, and who to call after exit.

## 14. Course lookup

Open this topic when a morning uses handover, operations plans, RACI, a supervised drill, or client autonomy.

| Day | Why this topic |
| --- | --- |
| Week 4 Day 05 | The morning that typically needs this topic. T52, T60, T62, and T64 sit beside it. |
| Week 4 Day 02 | Runbooks are written. Handover will later drill them. |
| Weeks 5 and 6 | A real-client proof still needs a knowledge-transfer package and a thinner or fuller exit, as the scope allows. |
| Week 1 Day 01 | Exit criteria can be named on arrival. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. When is handover complete?
2. How does a document dump fail the bar?
3. What exit criteria would you agree on day one?
4. What must the pack contain?
5. Why must each RACI row have one Accountable person?
6. What must the owner demonstrate?
7. Why must the owner type during the drill?
8. Which evaluation assets must remain?
9. What is a residual risk?
10. Why must access transfer?
11. How do the four knowledge movements differ from a dump?
12. What evidence would change an exit?
13. What must the handover record contain?
14. What must it not claim?

### Transfer prompt

Name the owner who would run one system at work if you left. List the tasks that owner would have to demonstrate. Leave confidential credentials out of the note.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- ISO 30401, knowledge management, public background.
- FDE Council delivery lifecycle, handover stage, public draft.
- Palantir, Dev versus Delta. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- OpenAI, *What FDE means at OpenAI*, 22 October 2026. https://openai.com/index/forward-deployed-engineering-means/
- Course anchors: [T52](T52-incidents-runbooks.md), [T58](T58-architecture-decisions.md), [T62](T62-adoption-training.md), [T64](T64-field-learning.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Named owners can operate without the builder.
2. **Exit criteria.** Agreed on day one.
3. **Pack.** Architecture, runbooks, evals, limits, access, risks.
4. **Owners.** One Accountable person per row.
5. **Supervised drill.** The owner types. The FDE watches.
6. **Evaluation assets.** The client can rerun.
7. **Residual risk.** Written and accepted.
8. **Access transfer.** Secrets leave the builder.
9. **Naseem drill.** Restore from the runbook. West stays queued.
10. **Knowledge movements.** Find, share, apply, keep current.
11. **Refuse.** Document dump. "Call the builder."
12. **Artifact.** Operations plan and handover record.
13. **Neighbors.** T52, T58, T62, T64.
14. **Course lookup.** Week 4 Day 05. Lecture first. Lab after.
