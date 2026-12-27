# T62 — Adoption, change, and training

This topic is about **making the new path the normal path**. The decision it trains is: who must change how they work, how training will be done on real work, which adoption measure the client can rerun, and what evidence would show that the path is unused.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A working system does not change a workflow by itself. **Adoption** is use of the new path in the real job, by the named users, on a channel they can reach. **Training** is the operator doing today's work on the new path, by role, close to go-live. A webinar, a login count, and a delighted sponsor are neighboring events. They can accompany adoption. They do not replace it.

The decision this topic trains has four parts.

1. **Who must change.** Name the roles whose morning changes: clerk, coordinator, supervisor, phone agent, applicant. Name the workaround each role will keep unless the new path is easier and scheduled.
2. **How training happens.** Train on real work, by role, close to go-live. Leave a one-page cheat sheet. Train a trainer. Include the phone-only or low-literacy path when the floor uses it.
3. **How adoption is measured.** Weekly use of the named task, from a source the client can rerun. Count workarounds. Separate coverage from use. Invent no survey count the file withholds.
4. **What evidence would change the plan.** Supervisors who will not schedule the new path. A channel the named users cannot reach. A workaround that is still faster. A role that was never trained. A metric that shows logins without completed tasks.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. "Everyone is excited" is a claim. Adoption is a counted use of the named task. OpenAI's public FDE descriptions treat adoption as part of success, beside a moved outcome and a rerunnable evaluation.

The topic is done when a later reader can see who must change, how they will be trained on real work, who will train after the author leaves, and how weekly use and workarounds will be counted.

## 2. Why an FDE needs it

A forward deployed engineer leaves a system the client can run. A system nobody uses has not moved the operation. Palantir's public field writing treats impact on the customer's goal as the measure. A path that operators bypass cannot produce that impact, however fluent the demo.

RAND's 2024 interviews treat misunderstood intent as a leading reported cause of AI-project failure. Quote no failure-rate slogan. Intent includes the floor's job. A console that adds steps, hides the queue, or ignores the phone channel will be abandoned for the old path.

Prosci's ADKAR model is public teaching background: awareness, desire, knowledge, ability, and reinforcement. Use it as a diagnostic, not as a slogan. A person can know the buttons and still lack a supervisor who schedules the new path. Ability without reinforcement returns to the workaround.

Week 4 Day 05 asks for adoption that includes phone-only users, and treats coverage as distinct from use. Weeks 5 and 6 put the same habit on a real client. The syllabus asks for an adoption strategy beside the proof. [T46](T46-usability-acceptance.md) asks whether a named user can finish the task. This topic asks whether that user will do the task on Monday, and how the client will know.

A weak engineer trains once, early, in a webinar, and reports logins. A professional engineer trains the morning queue, by role, leaves a trainer, and measures the named task.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define adoption as use of the named task in the real job, and distinguish it from logins, coverage, and sponsor pleasure.
2. Name the roles whose work changes, and the workaround each role will keep.
3. Plan training on real work, by role, close to go-live.
4. Leave a one-page cheat sheet in the languages the floor uses.
5. Train a trainer who can run the next session without the author.
6. Include phone-only, bilingual, and low-literacy paths when the floor uses them.
7. Write an adoption metric with numerator, denominator, window, clock, and source.
8. Count workarounds beside use.
9. Name the supervisor or scheduler whose refusal would make adoption fail.
10. Produce an adoption and training plan a later reader can run.

## 4. Prerequisites

Read these topics first.

- [T14 — Workflow mapping and human decisions](T14-workflow-mapping.md). The current path, the waits, and the human decisions are what training must change. A new screen that ignores the map will be bypassed.
- [T46 — Usability, accessibility, and user acceptance](T46-usability-acceptance.md). A named user must be able to finish the task. Adoption assumes that finish is possible. It then asks whether the job actually uses it.

Useful neighbors: [T04](T04-outcome-metrics.md) for the outcome beside adoption; [T18](T18-stakeholder-mapping.md) for champions and avoiders; [T13](T13-discovery-interviews.md) for watching the work; [T25](T25-documents-bilingual.md) for bilingual material; [T68](T68-operator-interfaces.md) for the screens staff actually use; [T63](T63-handover.md) for the trainer and the owners; [C01](C01-saudi-public-sector.md) for bilingual public-service background.

You should already be able to separate a claim, a request, and a fact.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **named task**. The job the new path is supposed to carry: see completeness, confirm a hold, read status, restore a service. Adoption counts that task.

The second object is the **role**. Clerk, coordinator, supervisor, agent, applicant. Each role has a different morning.

The third object is the **workaround**. The old path, the phone call, the spreadsheet, the side chat. People keep a workaround when it is faster, safer, or still scheduled.

The fourth object is the **channel**. Console, status page, phone, counter. Coverage of a network is not use of a path. A phone-only user needs a channel they can reach.

The fifth object is the **training session**. Real work, this role, close to go-live, with a cheat sheet. The operator does today's queue.

The sixth object is the **trainer**. A named client person who can run the next session. "The team" is not a trainer.

The seventh object is the **adoption metric**. Named users completing the named task, on a named channel, in a named window, from a source the client can rerun. Workarounds sit beside it.

```text
named task + role + channel
        |
workaround the role will keep
        |
train on real work, close to go-live
        |
trainer + cheat sheet
        |
weekly use and workaround count
```

ADKAR can diagnose a stall: the role never heard, never wanted, never learned, never practised, or never saw the new path reinforced. The diagnostic does not replace the metric.

## 6. Decision rules

Use these rules when a go-live, a handover, or a sponsor asks whether "people will use it."

**Rule 1. Name the task and the roles.** Weak move: "users" as one crowd.

**Rule 2. Train on real work.** Today's queue, today's files, today's exceptions. Weak move: a slide tour of empty screens.

**Rule 3. Train by role.** A clerk session is not a supervisor session. Weak move: one webinar for everyone.

**Rule 4. Train close to go-live.** Knowledge decays. The path may still change. Weak move: a session two weeks earlier, then silence.

**Rule 5. Leave a one-page cheat sheet.** The next act, the wait, the escalate path. Weak move: a forty-page manual as the only aid.

**Rule 6. Train a trainer.** Weak move: every later question returns to the original builder.

**Rule 7. Include the channel the floor uses.** Phone, counter, bilingual labels. Weak move: a chat path offered as adoption for phone-only users.

**Rule 8. Measure the named task.** Weak move: login counts as adoption.

**Rule 9. Count workarounds.** Weak move: a use figure with no view of the old path still running.

**Rule 10. Separate coverage from use.** Weak move: a network claim treated as adoption.

**Rule 11. Name the scheduler.** If supervisors will not put the new path on the morning, adoption will fail. Weak move: train clerks and ignore the roster.

**Rule 12. Invent no count the file withholds.** Weak move: a guessed phone-only population.

Evidence that would change the plan includes a roster that never schedules the path, a channel users cannot reach, a workaround that remains faster, a role never trained, and a weekly count of the named task. A happy workshop leaves adoption unmeasured.

## 7. Foundations at working depth

### 7.1 Working is not adopted

A path can pass tests, sit on a URL, and still lose to the old morning. Adoption is an operating fact. [T04](T04-outcome-metrics.md) places adoption beside the moved outcome and the rerunnable evaluation. All three tests remain.

Login is a weak proxy. A person can sign in and still finish the job on the spreadsheet. Coverage is a weaker proxy. A site can have a network and still have no trained clerk.

### 7.2 Watching the current job

Training design starts from the observed path. [T13](T13-discovery-interviews.md) and [T14](T14-workflow-mapping.md) carry that watch. Sit with the morning queue. See where the clerk looks, which paper is missing, which call still happens. The new path has to make that morning finishable. A console that hides the queue will be abandoned. [T68](T68-operator-interfaces.md) carries the screen.

### 7.3 ADKAR as a diagnostic

Prosci's ADKAR is public change background.

| Letter | Question | Typical stall |
| --- | --- | --- |
| Awareness | Does the role know why the path changes? | A surprise go-live |
| Desire | Does the role have a reason to use it? | The old path is still rewarded |
| Knowledge | Does the role know the steps? | No training, or training too early |
| Ability | Can the role do the task on real work? | Practice only on empty screens |
| Reinforcement | Does the roster, the supervisor, and the metric keep the path? | The workaround is still scheduled |

Use the letters to find the stall. Do not print ADKAR as a success slogan. Score no invented percentage from the model.

### 7.4 Champions and avoiders

A **champion** is a named person on the floor who will use the path and help a peer. An **avoider** is a named person or role whose workaround will pull others back. [T18](T18-stakeholder-mapping.md) maps influence. This topic names who will train, who will schedule, and who must be watched for a silent return to the old path.

### 7.5 Training design

A useful session:

1. The role arrives with today's work.
2. The trainer shows the next act on that work.
3. The operator does the next cases, including one exception.
4. The cheat sheet stays on the desk.
5. The escalate path is named.
6. The session is close enough to go-live that the path is the one that will run.

Train the human step. A coordinator who never practises the approval queue will leave holds sitting. Train the degrade path. A clerk who never sees a missing nightly file will invent a status.

### 7.6 Cheat sheet and bilingual floor

A cheat sheet is one page: start, next act, wait, exception, escalate. Write it in the languages the floor uses. Arabic and English labels matter when the service is bilingual. [C01](C01-saudi-public-sector.md) is background. The client's in-force language practice remains the rule. Low-literacy paths use short words, visible state, and a phone or counter option. [T46](T46-usability-acceptance.md) carries accessibility.

### 7.7 Train a trainer

Handover fails when only the original builder can teach. Name a client trainer per role or per site. Run one session in which the trainer teaches and the FDE watches. [T63](T63-handover.md) carries the supervised drill. Training a trainer is the adoption half of that drill.

### 7.8 Adoption metric

Write adoption as [T04](T04-outcome-metrics.md) writes any metric.

- Numerator: named users who completed the named task on the new path.
- Denominator: named users who were offered that task, or tasks offered, as the metric card defines.
- Window and clock.
- Source: console log, queue, call log, as the client can rerun.
- Beside it: workaround count, and channel split, including phone.

Invent no figure. If a readiness survey names a group and holds no count, the plan says the count is missing.

### 7.9 Reinforcement after go-live

Weekly use, workaround review, and a supervisor roster are reinforcement. A path that is optional on the roster will lose. A metric nobody reads will hide the loss. Name who reads the weekly figure.

### 7.10 Healthcare stays operational

When the client is clinical, train access jobs: referrals, appointments, reminders, contact-center handoff. A clinician assigns urgency. Emergency wording is handed to a human. Training does not teach the assistant to triage. Give no care protocol.

### 7.11 Measuring after go-live

The first week is not the adoption verdict. Write a weekly read for a named window. Compare use of the named task with the workaround count. If use falls after the FDE leaves, reinforcement failed. If use never started, training or the roster failed. If logins rose and the named task did not, the metric was wrong. Invent no target percentage the client never set. Write the baseline of current-path use if it can be counted.

### 7.12 Training the degrade and the exception

Operators abandon a path that only works on the happy morning. Train the missing file, the incomplete application, the queued site, and the escalate path. A clerk who has never seen pending language will tell an applicant the request is confirmed. That harm is an adoption failure and a delivery failure together.

### 7.13 Incentives and the roster

If the supervisor still scores the old spreadsheet, the clerk will keep the spreadsheet. Adoption needs the roster, the scorecard, and the morning to agree. The FDE names that agreement. The FDE does not invent a new HR policy. The operations owner accepts the roster change.

### 7.14 Phone, counter, and assisted channels

Some users will never open the chat path. Phone agents and counter clerks are adopters too. Train them on the status fact and the pending language. Count their completed tasks if they are named users of the path. Coverage of a digital channel is not use of that channel. A readiness survey that names a phone-only group and holds no count leaves the count missing. Do not fill it.

### 7.15 Champions without heroics

A champion helps a peer. A champion is not a substitute for training the role. If only the champion can finish the task, adoption is fragile. Train the role. Leave the cheat sheet. Name the trainer. The champion remains a reinforcement, not the operating model.

### 7.16 Use is the outcome

A working system that the floor does not use has not changed the operation. Adoption is use of the new path in the real job. A login count is a weak proxy. A completed task on the new path is stronger.

### 7.17 ADKAR as a diagnostic

Prosci's ADKAR names awareness, desire, knowledge, ability, and reinforcement. Use it as a diagnostic, not as a slogan. A floor that does not know why the path changed will keep the old workaround. A floor that knows and cannot do the task needs practice on real work, not a slide.

### 7.18 Train on real work

Training uses the operator's own queue, the bilingual labels, and the short status path. A classroom demo of a happy path will not survive Monday morning. Include the held case, the missing document, and the handoff.

### 7.19 Workarounds

Count workarounds. A phone call that bypasses the new path is evidence. A supervisor who still prints the old sheet is evidence. The adoption note records the workaround and the owner who will close it.

### 7.20 Reinforcement

Weekly use, a roster that makes the new path the default, and a named reader of the weekly figure are reinforcement. An optional path will lose. [T04](T04-outcome-metrics.md).

### 7.21 Healthcare stays operational

When the client is clinical, train access jobs. A clinician assigns urgency. Training does not teach the assistant to triage. Give no care protocol.

### 7.22 Use in the real job

Adoption is use of the new path in the real job. A login count is a weak proxy. Train on the operator's own queue, including the held case and the handoff. Count workarounds. A supervisor who still prints the old sheet is evidence.

ADKAR is a diagnostic: awareness, desire, knowledge, ability, reinforcement. An optional path on the roster will lose. Name who reads the weekly figure.

When the client is clinical, train access jobs. A clinician assigns urgency. Give no care protocol.

Handover includes the trainer who can teach the next operator. [T63](T63-handover.md).

### 7.23 Reinforcement after go-live

Weekly use, workaround review, and a supervisor roster are reinforcement. A path that is optional on the roster will lose. Training uses real work, including the held case. Count workarounds. Name who reads the weekly figure. [T04](T04-outcome-metrics.md).

When the client is clinical, train access jobs only. Give no care protocol.

### 7.24 Train the held case

A classroom happy path will not survive Monday. Train the held inspection, the missing document, the bilingual label, and the handoff. Include the supervisor who must put the new path on the roster. Record who attended, which task they finished, and which workaround they still use. Re-train the unfinished task. Adoption is use in the real job.

### 7.25 The weekly figure

Name the use figure, the source, and the reader. Beside it, record workaround count and channel split, including phone. Invent no figure. If a count is missing, say it is missing. Reinforcement is a roster and a reader, not a launch party.

### 7.26 Unfinished training

If the operator cannot finish the held case, training is unfinished. Re-train on the real queue. Record the unfinished task. A launch party is not reinforcement. Use in the real job is the outcome.

### 7.27 Adoption note

The adoption note names the real-job task, the roster, the trainer, the weekly figure and its reader, the workaround count, and the unfinished tasks. Use in the real job is the outcome. A login count is a weak proxy.

### 7.28 Why the morning still decides

A path that works in a rehearsal room can still lose on Monday if the roster, the language, or the workaround was never changed. Sit with the morning queue after go-live. Watch whether the clerk opens the console or the spreadsheet. Watch whether the coordinator finds the hold without a chat transcript. Watch whether the phone agent reads the same status fact the page shows. Those observations are adoption evidence. A delighted sponsor in a launch meeting is a claim about a meeting.

If the weekly figure is unread, name a reader. If the roster still lists the old first act, ask the supervisor to change it. If the cheat sheet is in the wrong language, rewrite it. If the held case was never practised, train it. Adoption is the named task done in the real job, counted from a source the client can rerun, with workarounds visible beside the count.

## 8. Worked example on a parallel case

Naseem Municipality's permit clerks start the morning on a paper queue and a shared spreadsheet. Coordinators confirm inspection holds. Supervisors write the roster. Some applicants can use a status page. Some applicants call. The invented facts belong to Naseem.

The new path lets a clerk see completeness against the circular in force, and lets a coordinator confirm a main-hall hold. West requests stay queued. A webinar two weeks earlier showed empty screens. On go-live morning the clerks opened the spreadsheet because the roster still listed "spreadsheet check" as the first act, and because nobody had practised a missing-paper exception.

The adoption plan rewrites the morning.

Roles: clerk, coordinator, supervisor, phone agent. Named task for clerks: open the morning queue on the console and finish completeness on the cases offered. Workaround: the spreadsheet. Channel: console for clerks; phone script for agents; bilingual status page for applicants who can use it.

Training: clerk sessions on the real morning queue, two days before go-live, including one incomplete file and one West queued request. Coordinator sessions on the approval queue. Supervisor session on the roster change. Phone-agent session on the script that reads status and does not invent a wait. Cheat sheets in Arabic and English. A named clerk-trainer and a named coordinator-trainer. The FDE watches the trainer run the second session.

The adoption metric: share of offered clerk completeness tasks finished on the console, in a named week, from the console log, beside a count of spreadsheet rows still opened that week. Phone-only applicants are named as a group. The readiness note holds no count, so the plan invents none.

The supervisor agrees to replace "spreadsheet check" on the roster. Without that agreement, the plan would have named adoption as blocked.

## 9. Judgment under client constraints

A sponsor may want a launch event. Hold the event if the client wants it. Keep training on real work as the adoption act.

A client may refuse time off the desk. Train on the desk, in short sessions, on live cases, with a supervisor present. A refused desk hour is a delivery constraint. Write it.

A site may be phone-only. Design the phone path. Do not count a chat launch as adoption there.

A bilingual floor may receive English-only sheets. Rewrite the sheets. [C01](C01-saudi-public-sector.md) is background, not a substitute for the client's language practice.

When the client is clinical, train operational access. Keep urgency with a clinician. Give no care protocol.

## 10. Where this appears in an FDE engagement

This topic appears before go-live, at handover, after go-live when weekly use is read, and on a real client when a proof must be validated with users.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha adoption counts or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask who must change, which workaround they will keep, which channel they can reach, who will train, and how weekly use will be counted.

## 11. Failure modes

**Webinar only.** Empty screens, early, one crowd.

**No adoption metric.** Logins or applause.

**Training too early.** The path changed, or the knowledge decayed.

**Role collapse.** Clerks and supervisors in one session.

**No trainer.** Questions return to the builder.

**No cheat sheet.** The forty-page manual stays closed.

**Phone-only ignored.** Coverage treated as use.

**Workaround uncounted.** The spreadsheet still runs.

**Roster unchanged.** Supervisors never scheduled the path.

**Invented survey count.** A missing figure filled to look finished.

**Bilingual floor, one language.** The sheet the clerk cannot read.

**Clinical urgency trained as a feature.** When the client is clinical, the assistant is taught to triage.

A weak engineer launches. A stronger engineer changes the morning and measures the task.

## 12. Field checklist

1. Named task written.
2. Roles named.
3. Workarounds named.
4. Channels named, including phone-only.
5. Training on real work, by role, close to go-live.
6. Exception and degrade practised.
7. Cheat sheet left, in the floor's languages.
8. Trainer named and watched.
9. Supervisor roster updated.
10. Adoption metric with numerator, denominator, window, clock, and source.
11. Workaround count beside use.
12. Coverage kept distinct from use.
13. Missing counts left missing.
14. Weekly reader of the metric named.
15. When the client is clinical, urgency stays with a clinician.

## 13. Artifact or evidence

The learner should be able to produce an **adoption and training plan**.

**Must contain.** Named task. Roles. Workarounds. Channels. Session design. Dates relative to go-live. Cheat-sheet pointer. Trainer names. Roster change. Adoption metric card. Workaround count. Phone-only path. Weekly reader. Open constraints.

**Must not claim.** That a webinar is adoption. That logins are use. That coverage is use. That a missing survey count can be invented. That a delighted sponsor is the floor.

**Traceability.** A later reader can see who was trained, on which task, who will train next, and how next week's use will be counted from a named source.

## 14. Course lookup

Open this topic when a morning uses adoption, training, champions, phone-only users, or a go-live morning.

| Day | Why this topic |
| --- | --- |
| Week 4 Day 05 | Adoption, phone-only users, and handover. T60, T63, and T64 sit beside it. |
| Week 2 Day 03 | Usability and the operator path. T46 and T68 sit beside it. |
| Weeks 5 and 6 | A real-client proof is validated with users. Adoption still has to be planned. |
| Week 1 Day 05 | A midpoint can already name who will have to change. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What is adoption, and how does it differ from a login?
2. Why train on real work?
3. Why train by role, and close to go-live?
4. What is a workaround, and why count it?
5. How is ADKAR used here?
6. What does a cheat sheet contain?
7. Why train a trainer?
8. How do coverage and use differ?
9. What adoption metric would you write?
10. Why must a missing survey count stay missing?
11. Who can block adoption by refusing the roster?
12. What evidence would change the plan?
13. What must the plan contain?
14. What must the plan not claim?

### Transfer prompt

Name one workaround users at work will keep unless the new path is easier and scheduled. Write the role, the named task, and the weekly count you would use. Leave confidential figures in the systems that hold them.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Prosci ADKAR, public change background. Use as a diagnostic.
- OpenAI FDE role descriptions, snapshot. Success includes adoption. Job pages date quickly.
- FDE Council delivery notes, public draft, as competency background.
- Course anchors: [T04](T04-outcome-metrics.md), [T14](T14-workflow-mapping.md), [T46](T46-usability-acceptance.md), [T63](T63-handover.md), [T68](T68-operator-interfaces.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Working is not adopted. Name who must change.
2. **Named task.** Count the job, not the login.
3. **Workaround.** People keep the faster old path.
4. **Real work.** Train today's queue.
5. **By role, close to go-live.** One webinar is unfinished.
6. **Cheat sheet and trainer.** The author will leave.
7. **Channel.** Phone-only users need a path they can reach. Coverage is not use.
8. **ADKAR.** A diagnostic, not a slogan.
9. **Naseem clerks.** Morning queue. Spreadsheet workaround. Roster change.
10. **Metric.** Numerator, denominator, window, clock, source. Workarounds beside it.
11. **Refuse.** Invented counts. Sponsor pleasure as adoption.
12. **Artifact.** Adoption and training plan.
13. **Neighbors.** T14, T46, T63, T68.
14. **Course lookup.** Week 4 Day 05. Weeks 5 and 6. Lecture first. Lab after.
