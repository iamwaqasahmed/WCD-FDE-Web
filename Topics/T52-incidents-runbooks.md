# T52 — Incidents, runbooks, and operating ownership

This topic is about **leaving a path the client can run when something breaks**. The decision it trains is: who is on call, what the runbook says, when the incident is closed, and what evidence would change that close.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

An **incident** is a break in the promised service. The desk cannot answer, answers wrongly, answers too slowly, spends past the budget, or exposes a field the rule forbade. A **runbook** tells an operator what to do: detect, contain, restore, escalate, and close. **Ownership** names a person, a rota, and an escalation path. "The original builder" is a historical fact. It is not an operating model.

Handover fails when only the FDE can restore service. The runbook is for the operator who was not in the build. The timeline is reconstructed from telemetry. The close is a return of the promised path, confirmed by a smoke, with a named owner for the follow-up.

The decision this topic trains has four parts.

1. **What to do.** Lead with impact. Reconstruct start, detection, change, action, and recovery from telemetry. Contain. Restore, including rollback to a named hash. Write a runbook that includes detection, rollback, cache drop, breaker, and escalation. Name the model version, the drift watch, and the replacement path if the provider retires the model. Name the owner. Write a postmortem without blame. Close only when the smoke confirms recovery.
2. **What to refuse.** "Call the builder" as the runbook. A close because CPU is quiet. A cause named before the replay. A runbook that assumes the author is in the room. An owner named as "the team." A model-retirement path that does not exist. A night gap left unwritten.
3. **What evidence would change the decision.** A timeline that cites request identifiers and hashes. A smoke that shows the desk path recovered. A runbook a stranger followed. A named owner who answered. A register row for the replacement model. A written rota, or a written open risk that no night rota exists.
4. **What weak work looks like.** An architecture essay titled runbook. A postmortem that names a person as the cause. An incident closed when the builder restarted the process. A handover pack whose only restore path is a phone number.

[T49](T49-observability.md) made the break visible and reconstructable. [T48](T48-deployment-release.md) named the hash and the rollback target. This topic asks who runs the restore, what they follow, and when the incident is actually closed.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a client outcome after the engineer leaves. Palantir's public descriptions of the role treat that operating test as the measure. See https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87. Google's site-reliability practice adds the operating half: measure the user's experience, reconstruct incidents from evidence, write the procedure before the next occurrence, and run a postmortem that learns without blame. See https://sre.google/sre-book/postmortem-culture/ and https://sre.google/sre-book/being-on-call/.

After go-live, the builder is still in the room, so memory feels sufficient. Next month's on-call engineer inherits whatever the morning wrote down. If the morning wrote "call the builder," the client cannot operate. If the morning wrote a timeline, a runbook, a rollback, a model version, and an owner, the client can.

AI incidents have a shape host runbooks often miss. A cache can serve yesterday's circular. A tool can fail while the reply stays fluent. A provider can retire a model the register still names. A drift watch can fire on one language slice. The runbook names those acts. It does not tell the operator to retrain first.

Week 4 asks the cohort to reconstruct an incident and later to hand over. Both mornings need a path the client can run. The day's chapters carry that day's procedure. This topic carries the transferable incident and ownership decision.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define incident, runbook, owner, rota, escalation, postmortem, and close, and state who is on call, what the runbook says, when the incident is closed, and what evidence would change that close.
2. Lead an incident note with impact on the user.
3. Reconstruct a timeline from telemetry: start, detection, change, action, recovery.
4. Contain before debating a long repair: drop a stale cache, open a breaker, roll back a hash, stop a leaking log.
5. Write a runbook for an operator who was not in the build, including rollback and escalation.
6. Name the model version, the drift watch, and the replacement path if the provider retires the model.
7. Name one accountable owner per operating row, and write the gap if no night rota exists.
8. Run a postmortem without blame, with actions that have owners and dates.
9. Close an incident only after a smoke confirms the promised path.
10. Produce an incident timeline and a runbook a later reader can follow.

## 4. Prerequisites

Read these topics first.

- [T49 — Observability for AI systems](T49-observability.md). Reconstruction needs traces, tool-failure counts, cache freshness, and a request identifier. A runbook that says "check the board" needs a board that shows the desk.
- [T48 — Deployment, serving, and release](T48-deployment-release.md). Restore often means rollback to a named hash. The runbook cites the deployment note's rollback target.

Helpful neighbors: [T50](T50-reliability-failover.md) for failover and degradation steps the runbook may call; [T51](T51-cost-capacity.md) for a cost or quota incident; [T34](T34-lora-model-register.md) for the register the model-version line reads; [T54](T54-privacy-deletion.md) for a privacy incident and the breach clock; [T63](T63-handover.md) for the wider handover pack; [T60](T60-executive-communication.md) for the readout after a serious incident.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold nine objects. They answer different questions.

The **promised service** is what the desk was told it would get: hours from the circular in force, status from the store, a latency budget, a zone rule. An incident is a break in that promise.

The **impact** is what the user saw: drivers arrived after close, applicants heard yesterday's hours, a write left without a human, a log retained a letter. Impact leads the note.

The **timeline** is start, detection, change, action, recovery, each with a time and a telemetry pointer. [T49](T49-observability.md) carried the reconstruction.

The **containment** is the first restore of safety: drop the cache, open the breaker, roll back, disable a leaking debug flag. Containment is not yet the full repair.

The **runbook** is the operator steps. It names detection, checks, containment, rollback, smoke, escalation, and close. It assumes the operator can reach the board, the register, and the named owner.

The **owner** is a person or a named rota seat. Accountable means one name. A team is a group that can help. A team is not an owner.

The **escalation path** is who is paged when the runbook's first acts fail, including after hours if a rota exists, and the written gap if it does not.

The **model line** is the live hash, the register row, the drift watch, and the replacement path if the provider retires the model. A retired model with no replacement path is an open incident waiting to happen.

The **close** is recovery confirmed by a smoke, impact ended, follow-up owned. A restart with no smoke is not a close.

The chain runs from impact, through reconstruction, containment, restore, smoke, postmortem, and runbook update. A missing owner leaves the chain dependent on the builder.

## 6. Decision rules

**Lead with impact.** The first line says what the user saw. Host symptoms follow.

**Reconstruct from telemetry.** Name start, detection, change, action, and recovery. Open the replay before naming a cause. "The model drifted" is a claim until the timeline supports it.

**Contain first.** Drop a stale cache. Open a breaker. Roll back a bad hash. Stop a log that is printing letters. Debate the long repair after the desk is safe.

**Runbook includes rollback.** The previous hash, the matching config, the smoke, and the record-preservation statement. [T48](T48-deployment-release.md) named that target. The runbook tells the operator how to use it.

**Name model version, drift watch, and replacement.** The live hash is on the probe and the register. The drift watch names the slices. If the provider retires the model, the runbook names who chooses the replacement, which register row is updated, and which smoke confirms the new hash.

**Name the owner.** One accountable person or rota seat. Escalation names the next person. "Call the builder" is a failed handover.

**Write the night gap.** If the client has no night rota, the FDE writes the gap as an open risk. Inventing a rota on a slide is a claim.

**Postmortem without blame.** Name conditions, signals, and actions. Do not name a person as the cause. Actions have owners and dates.

**Close on a smoke.** The desk path works. The hash matches the register. The citation matches the document in force. The tool returns the fact. CPU quiet is not a close.

**Privacy incidents have a clock.** A notice starts a reporting clock the client's rule names. [T54](T54-privacy-deletion.md) carries deletion and the clock. The incident runbook points to that path. This topic is not legal advice.

**Update the runbook after the incident.** The next occurrence should meet a better procedure. A postmortem with no runbook change is unfinished learning.

## 7. Foundations at working depth

Public pages are summarized. The client's rota and SLO, when they exist, are in force. This topic invents no availability figure.

### 7.1 What counts as an incident

An incident is a break in the promised service. Typical AI-desk incidents include:

- Wrong answers from a stale cache or a skipped feed.
- Fluent replies after a tool failure.
- Latency past the desk budget.
- A live hash that does not match the register.
- Cost or quota past the named cap.
- A partner timeout that closed booking with no published degrade.
- A log or prompt path that copied a private field.
- A model the provider retired, with no replacement loaded.

Severity is a client scale when the client has one. The FDE uses that scale. Impact still leads: who was affected, what they saw, whether a private field moved.

### 7.2 Detect, contain, restore, learn

The operating loop has four acts.

**Detect.** A board, a ticket, a desk call, a probe. Detection lag is a fact. A board nobody watches after hours is a detection gap.

**Contain.** Stop the harm. Drop the cache. Roll back. Open the breaker. Disable the leaking capture. Publish the degradation sentence.

**Restore.** Return the promised path. Confirm hash, citation, tool, and latency. Resume in-flight work if a site moved.

**Learn.** Write the postmortem. Update the runbook. Name the follow-up owner.

Google SRE describes incident response as a coordinated restore, with a named incident commander when the incident is large enough to need one. See https://sre.google/sre-book/managing-incidents/. The FDE names who commands, who operates, and who speaks to the sponsor.

### 7.3 Timeline from telemetry

[T49](T49-observability.md) named five times. The incident note uses the same five.

1. **Start.** When the user-facing indicator left its ordinary band, or when the first ticket arrived.
2. **Detection.** When an operator or a board saw it.
3. **Change.** Which release, feed, cache, partner, quota, or model moved near the start.
4. **Action.** What was done.
5. **Recovery.** When the smoke confirmed the promised path.

The timeline cites request identifiers, hashes, document identifiers, and tool names. Prompt text appears only if the privacy ruling allowed a sample. A timeline written from memory is a story.

### 7.4 Runbook shape

A runbook is operator steps, not an architecture essay.

- **Title and promise.** What service this runbook restores.
- **Detection.** Which board, which ticket, which probe.
- **Checks.** Hash against the register. Citation against the document in force. Tool result present. Cache key against the feed. Partner breaker state.
- **Containment.** Drop cache on `document.changed`. Roll back to the named hash. Open the breaker. Stop the leaking flag.
- **Restore.** Load the registered hash. Confirm readiness. Smoke the desk path.
- **Escalation.** Named owner, next owner, privacy owner if a field moved.
- **Close.** Smoke passed. Impact ended. Follow-up opened.
- **Do not.** Call the builder as the only step. Retrain first. Paste a secret. Log the letter.

The runbook uses the client's nouns. It points to the deployment note, the dashboard note, the degradation matrix, and the register. It does not paste those documents in full.

### 7.5 SLO window and error budget

An SLO is the service level objective the operators watch. [T49](T49-observability.md) named the SLIs. An incident can be declared when the desk promise breaks, even inside a remaining error budget. The budget is an operating fact. It is not a reason to leave a stale hours path running.

The window matters. A monthly budget can hide a morning of wrong hours. The runbook names the desk promise, not only the monthly number.

### 7.6 Model version, drift watch, and retirement

The model line in the runbook names:

- The live hash and the register row.
- How the probe reports that hash.
- The drift slices the board watches.
- What to do when a slice fails: reconstruct first, then repair the cause the timeline named.
- What to do if the provider retires the model: who is paged, which candidate may be evaluated, which register row must be updated, which smoke confirms the new hash, which rollback remains the previous approved hash.

A display name that resembles the registered adapter is a lookalike until the hash matches. [T48](T48-deployment-release.md) already refused the lookalike at release. The runbook refuses it at restore.

### 7.7 Ownership, rota, and escalation

Ownership names a person. A RACI that marks "the team" as Accountable on every row is unfinished. One Accountable name per operating row: watch the board, run the rollback, drop the cache, page privacy, speak to the sponsor.

A rota is a named seat with hours. If the client has no night rota, detection after hours is a gap. The FDE writes the gap as an open risk, with the impact: a stale cache at 21:00 waits until morning. Inventing a rota the client has not staffed is a claim.

Escalation names the next person and the condition: runbook acts failed, private field moved, site drill needed, provider retirement notice received.

### 7.8 Postmortem without blame

Google SRE treats a postmortem as a written record of impact, timeline, cause, and actions, with a culture that learns without punishing the reporter. See https://sre.google/sre-book/postmortem-culture/.

The postmortem names conditions: the cache had no invalidation on document change; the board had no freshness panel; the night rota did not exist. It does not name the operator who missed the ticket as the cause. Actions have owners and dates: add the feed drop, add the panel, staff the rota or accept the gap in writing.

### 7.9 Privacy and security incidents

If a private field moved, the incident note names the stores, the notice time, and the privacy owner. [T54](T54-privacy-deletion.md) carries deletion and the clock. [T53](T53-ai-security.md) carries defensive containment of untrusted inputs. This topic does not teach attack construction. The runbook says contain, preserve telemetry the rule allows, page the named owners, and follow the client's incident path.

Healthcare stays operational. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage. An incident runbook may say "hand emergency wording to the named human desk." It does not give care advice.

### 7.10 Neighboring topics

[T49](T49-observability.md) carries the board and the timeline sources. [T48](T48-deployment-release.md) carries rollback. [T50](T50-reliability-failover.md) carries failover steps. [T51](T51-cost-capacity.md) carries quota incidents. [T54](T54-privacy-deletion.md) carries privacy clocks. [T63](T63-handover.md) carries the wider pack. This topic supplies the runbook and the owner those packs need.

## 8. Worked example on a parallel case

**Wadi Benefits Authority** is an invented public-benefits desk. Claimants ask a status assistant when a local office is open, whether a packet has been received, and which published criteria apply this month. Office hours live in a circular in the authority's document store. The assistant retrieves the circular that is in force, cites it, and answers from that citation. A cache sits in front of hours answers. Packet status is a tool read from the benefits store. The facts below are invented for Wadi.

### 8.1 Claims, requests, and facts

The desk lead said, "Claimants are arriving after the office has closed. The model has drifted. Call the engineer who built it." Those sentences are claims. The last sentence is a failed operating model.

The FDE asked for the board, the feed, the cache, and the register. That ask is a request.

### 8.2 Impact and reconstruction

Impact: claimants received yesterday's evening close and arrived after the desk had closed under the circular now in force.

The timeline, from telemetry:

- **Start.** The first claimant ticket after the new circular's publication.
- **Detection.** The desk lead's call, later than the first ticket. Detection lag was a fact.
- **Change.** The circular published. The cache did not drop. Hours traces showed cache hits on the previous document identifier.
- **Action.** Drop the hours cache. Confirm the citation against the circular in force. Page the named owner.
- **Recovery.** A smoke asked the evening-close question and received the circular now in force. The hash still matched the register. Retraining was refused. A sampling-settings change was recorded as unrelated.

CPU had stayed quiet. The close waited for the smoke, not for the host line.

### 8.3 Runbook

The runbook for stale hours said:

1. Read the hours board: citation presence, cache freshness, feed events.
2. If a circular published and the cache still holds the previous document identifier, drop the cache on `document.changed`.
3. Confirm the citation against the circular in force.
4. Smoke the evening-close question.
5. Page the named owner if the citation still disagrees.
6. Do not retrain first. Do not call the builder as the only step.

A second runbook line covered tool failure: if the packet-status tool span fails, do not accept a fluent status sentence; tell the claimant the live status is unavailable; page the owner.

A third line covered rollback: if the probe hash disagrees with the register, roll back to the previous approved hash named in the deployment note, smoke, and page the owner.

A fourth line covered model retirement: if the provider retires the model, page the register owner, evaluate a candidate against the gate, update the register, smoke the new hash, keep the previous hash as rollback.

### 8.4 Ownership and the night gap

The authority named the desk operations lead as owner of the hours path, the platform lead as owner of rollback, and the privacy officer as owner if a claimant identifier appeared on a log. "The team" left the RACI.

The authority had no night rota. The FDE wrote the gap as an open risk: a circular published after 18:00 would wait until morning unless the desk lead accepted an after-hours page. Inventing a night rota on the handover slide was refused.

### 8.5 Postmortem and close

The postmortem named conditions: cache invalidation was not tied to the feed; the board had no freshness panel; detection waited for a desk call. Actions: tie the drop to `document.changed`; add the freshness panel; decide the night gap in writing. No person was named as the cause.

The incident closed when the smoke passed and the desk lead confirmed claimants were hearing the circular in force. Follow-up stayed open until the panel and the feed drop were live.

## 9. Judgment under client constraints

"Call the builder." "Restart and close." "The team owns it." Each sentence is a claim or a wish. The timeline, the runbook, the register, and the rota bind.

**Builder still on site.** Write the runbook anyway. The builder's presence is temporary. Use the builder as escalation of last resort, with a retirement date.

**No night rota.** Write the gap. Do not invent staff.

**No board.** The first incident action is instrumentation, then reconstruction from what exists. A close from memory is refused.

**Sponsor wants a model swap.** Reconstruct first. A heavier model does not drop a stale cache.

**Privacy field moved.** Page the privacy owner. Follow the client's clock. Do not paste the letter into the incident channel.

**Provider retirement notice.** Treat it as a planned incident. Name the replacement path before the retirement date.

**Healthcare clients.** A clinician assigns urgency. Emergency wording is handed to a human. The runbook may name that handoff. It does not give care advice. This worked case is a benefits desk so the incident path can be worked in full. Course laws stay fictional. Nothing here is legal advice.

Refuse "call the builder" as the runbook. Refuse a close without a smoke. Refuse an owner named as the team. Refuse a model line with no retirement path.

## 10. Where this appears in an FDE engagement

Incidents and runbooks appear when a path must be operated, and again when handover asks whether the client can restore service.

**Discovery.** Ask who is on call, which runbooks already exist, and which rota hours are real. "We have support" is a claim.

**Scoping.** Name operating ownership, the runbook duty, and the non-goal of leaving the builder as the restore path.

**Build.** Emit the telemetry the runbook will read. Name the rollback target.

**Incident.** Lead with impact. Reconstruct. Contain. Restore. Smoke. Close.

**Handover.** A stranger follows the runbook. The owner answers. The builder is absent.

**Reuse.** Timeline shape, runbook shape, and owner rule are field patterns.

On the running rehearsal, the same questions appear on an incident morning and a handover morning. The day's files hold the client's facts. This topic answers none of those questions.

## 11. Failure modes

**Call the builder.** The runbook's only step is a phone number. Handover has failed.

**The architecture essay.** The runbook describes the design. It does not say drop the cache, roll back, or smoke.

**The memory timeline.** Times come from recollection. Request identifiers are absent.

**The retrain-first repair.** The model is blamed. The cache is untouched.

**The quiet-CPU close.** Hosts look fine. Claimants still hear yesterday's hours.

**The team as owner.** Every RACI row says the team. Nobody answers the page.

**The invented night rota.** The slide shows 24-hour cover. The client has no night staff.

**The missing model line.** The runbook never names the hash, the drift watch, or retirement.

**The lookalike restore.** A familiar display name is loaded. The register hash is not checked.

**The skipped smoke.** The process restarted. The desk path was not asked.

**The blame postmortem.** A person is named as the cause. Conditions stay unrepaired.

**The unupdated runbook.** The incident taught a drop-on-change step. The runbook still says restart.

**The privacy paste.** The letter is copied into the incident channel to "help debug."

**The budget comfort.** The monthly error budget remains. This morning's wrong hours continue.

**The detection gap.** Nobody watches the board. The desk call is the first signal.

**The unfinished follow-up.** The incident closed. The freshness panel never landed.

A weak engineer restores from memory and stays reachable. A careful engineer writes the runbook, names the owner, reconstructs from telemetry, and closes on a smoke.

## 12. Field checklist

1. Lead the incident note with impact.
2. Reconstruct start, detection, change, action, and recovery from telemetry.
3. Cite request identifiers, hashes, and document identifiers.
4. Contain first: cache drop, breaker, rollback, or stop a leaking flag.
5. Confirm the live hash against the register.
6. Confirm the citation against the document in force.
7. Confirm the tool result is present when the reply depends on it.
8. Smoke the desk path before close.
9. Write a runbook a stranger can follow.
10. Include rollback steps and the named previous hash.
11. Include the model version, drift watch, and retirement replacement path.
12. Name one accountable owner per operating row.
13. Name the escalation path.
14. Write the night-rota gap if no night rota exists.
15. Page the privacy owner if a private field moved.
16. Write a postmortem without blame, with owned actions and dates.
17. Update the runbook after the incident.
18. Keep secrets and letters out of the incident channel.
19. Record refused repairs.
20. Record known limits: missing board, missing rota, provider notice still open.

## 13. Artifact or evidence

Produce two artifacts a later reader can act from.

**Incident timeline.**

- **Impact.** What the user saw.
- **Start, detection, change, action, recovery.** Times and telemetry pointers.
- **Hashes and documents.**
- **Containment and restore.**
- **Refused repairs.**
- **Close.** Smoke evidence.
- **Follow-up.** Owners and dates.

**Runbook.**

- **Promise.** What service this restores.
- **Detection, checks, containment, restore, smoke, escalation, close.**
- **Rollback.** Previous hash, config, record-preservation.
- **Model line.** Hash, register, drift watch, retirement path.
- **Owners.** One name per row. Night gap if any.
- **Do not.** Call the builder as the only step. Retrain first. Paste secrets or letters.

Supporting evidence includes a redacted sample trace, a smoke record, and a register listing. A builder's phone number is supporting color of a failed handover. The artifacts stand on the steps and the names.

## 14. Course lookup

Open this topic when a morning uses incidents, runbooks, on-call, postmortems, or operating ownership.

| Day | Why this topic is on the map |
| --- | --- |
| Week 4 Day 02 | The morning asks the cohort to reconstruct an incident and leave a path the client can run. The day's chapters carry that day's procedure. This topic carries the transferable timeline, runbook, and owner. |
| Week 4 Day 05 | The morning asks for an operations plan the client can run after the engineer leaves. This topic carries the runbook bar and the rule that "call the builder" is not an operating model. Wider handover sits in [T63](T63-handover.md). |

The [course map](course-map.md) lists the other topics those mornings typically need. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need the floor should open [T49](T49-observability.md) and [T48](T48-deployment-release.md). Later delivery reading is [T63](T63-handover.md).

## 15. Review, transfer, and further reading

### Review questions

1. What must a runbook contain?
2. Why is "call the builder" a failed handover?
3. Why does impact lead the incident note?
4. A cache served yesterday's hours. Which containment act comes before a model debate?
5. Which five times belong on the timeline?
6. The client has no night rota. What do you write?
7. The provider retires the model. Which lines must the runbook already hold?
8. Why is a quiet CPU not a close?
9. A RACI marks the team as Accountable. What is missing?
10. Which evidence would change a close: a restart, a smoke, or a sponsor's satisfaction?

### Transfer prompt

Invent a municipal permit desk whose office hours live in a circular, with a cache in front of hours answers. Write an incident timeline and a runbook from section 13 for a morning when the circular changed and the cache did not drop. Name the owner. Write the night gap if you invent a desk with no night rota. Use a fresh case. Complete the artifacts from this topic, and leave the course lab closed.

### Further reading

- Google SRE, being on-call. https://sre.google/sre-book/being-on-call/
- Google SRE, managing incidents. https://sre.google/sre-book/managing-incidents/
- Google SRE, postmortem culture. https://sre.google/sre-book/postmortem-culture/
- Google SRE, emergency response. https://sre.google/sre-book/emergency-response/
- Google SRE, service level objectives. https://sre.google/sre-book/service-level-objectives/
- Course anchors: [T49](T49-observability.md), [T48](T48-deployment-release.md), [T50](T50-reliability-failover.md), [T54](T54-privacy-deletion.md), [T63](T63-handover.md)

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Who is on call, what the runbook says, when the incident is closed.
2. **Incident.** A break in the promised service. Lead with impact.
3. **Timeline.** Start, detection, change, action, recovery. From telemetry.
4. **Contain, then restore.** Drop the cache. Roll back. Smoke.
5. **Runbook.** Steps for the operator who was not in the build.
6. **Model line.** Hash, drift watch, retirement replacement.
7. **Owner.** One name. Escalation. Night gap written.
8. **Close.** Smoke confirms the promise. CPU quiet is not a close.
9. **Postmortem.** Conditions and actions. No blame.
10. **Wadi Benefits Authority.** Stale hours. Drop on document change. Named owner.
11. **Failure modes.** Call the builder, architecture essay, team as owner.
12. **Artifact.** Timeline and runbook.
13. **Handover bar.** The client restores service with the builder absent.
14. **Neighbors.** T49 board. T48 rollback. T63 handover.
