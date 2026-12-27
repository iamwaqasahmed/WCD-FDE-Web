# T68 — Operator interfaces and internal tools

This topic is about **the screens staff actually use**. The decision it trains is: which console, queue, or status page the floor needs; what a chat window does not replace; and what evidence would change the interface.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

Operators need status, queues, approvals, and a short path. A **console** is the staff surface: sign in, see a queue, open one row, take a bounded action. A **status page** is the read surface: one fact, with its clock. An **operator dashboard** is the watch surface: counts, ages, last-feed times, exceptions. A chat window can ask a question. It does not automatically replace a queue. Bilingual labels, low-literacy paths, and accessibility matter when the floor uses them.

The decision this topic trains has four parts.

1. **Which surface.** Console, status page, dashboard, phone script, or a thin combination. Start from the operator task.
2. **What the screen must show.** State, not only a sentence. Queue age. Approval wait. Clock when the fact is delayed. Error, empty, and stale states.
3. **What to refuse.** Refuse chat as the only interface when the job is a queue. Refuse secrets in the browser. Refuse a public chatbot when the floor needs the approval list. Refuse a figure the page cannot prove.
4. **What evidence would change the interface.** A named user who cannot finish the task. A hidden clock. A write the server never authorised. A bilingual floor given one language. A queue that exists only in a transcript.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A fluent chat reply is a claim until the page shows the tool result. [T09](T09-typescript-internal-tools.md) carries enough full-stack skill to build or repair the page. This topic carries the operator job the page must serve.

The topic is done when a later reader can see the operator tasks, the surfaces, the queue, the approvals, the bilingual labels, and the rule that secrets stay on the server.

## 2. Why an FDE needs it

A forward deployed engineer leaves a path the client can run. Operators rarely live in a notebook or a model playground. They live on a page that either tells the truth about this morning or sends them back to a phone line. TypeScript appears in a large share of FDE postings because FDEs often ship the internal tool, not only the model call. Bloomberry's posting sample is a snapshot. The duty is the subject.

[T46](T46-usability-acceptance.md) asks whether a named user can finish the task. [T62](T62-adoption-training.md) asks whether the morning uses the path. Both fail if the screen hides the queue, buries the approval, or offers only a transcript.

Week 2 Day 03 asks for a suite and a usable path. Week 4 Day 05 asks for a contact-center handoff that carries a summary onto the screen the agent actually sees. An empty screen pop moves a call and loses the work. A chat transcript handed as a summary spends the first minute rediscovering what the assistant already did.

A weak engineer ships a chatbot because the sponsor asked for AI. A professional engineer watches the floor, names the task, and builds the queue the job already is.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Distinguish a console, a status page, an operator dashboard, and a chat window by job.
2. Start from the operator task, not from a model demo.
3. Show queues, ages, and approvals.
4. Show state, clock, empty, error, and stale.
5. Support bilingual labels and a short status path.
6. Keep secrets and privileged writes on the server.
7. Refuse chat as the only interface when the job is a queue.
8. Carry a handoff summary onto the screen the next person sees.
9. Meet a basic accessibility bar: labels, contrast, keyboard, announced state.
10. Produce an operator-interface note and the task list.

## 4. Prerequisites

Read these topics first.

- [T09 — TypeScript and internal tools](T09-typescript-internal-tools.md). Repair or build the page. Types at the boundary. Honest failure.
- [T46 — Usability, accessibility, and user acceptance](T46-usability-acceptance.md). A named user must finish the task. Accessibility is part of finishable.

Useful neighbors: [T08](T08-http-api-contracts.md) for the contract the page reads; [T14](T14-workflow-mapping.md) for the operator path; [T38](T38-human-in-the-loop.md) for approvals; [T42](T42-identity-sso.md) for who may open the console; [T62](T62-adoption-training.md) for the morning; [T25](T25-documents-bilingual.md) for bilingual text; [C01](C01-saudi-public-sector.md) for bilingual public-service background.

You should already be able to separate a claim, a request, and a fact.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **operator task**. The next act: confirm a hold, return an incomplete file, restore a service, read a status.

The second object is the **queue**. The list of work waiting. Age, owner, state. A transcript is not a queue.

The third object is the **approval**. A visible wait for a named person. The write stays blocked until that person acts.

The fourth object is the **status fact**. One row from the system of record, with the clock. Queued is not confirmed.

The fifth object is the **surface**. Console, status page, dashboard, phone script. Chat may sit beside them. Chat does not replace them.

The sixth object is the **language and access path**. Arabic and English labels when the service is bilingual. Short words. Keyboard. Announced state. Phone or counter when the user cannot use the chat path.

The seventh object is the **trust boundary**. The browser shows. The server authorises. Keys stay on the server. A hidden button is not authorization.

```text
operator task
     |
surface: console / status / dashboard / phone
     |
queue + state + clock + approval
     |
bilingual labels, short path, accessibility
     |
server holds secrets and writes
     |
chat only as a helper, when it helps
```

The floor has a job. The screen shows the next act and the wait.

## 6. Decision rules

Use these rules when a sponsor asks for a chatbot, or when an operator cannot finish the morning.

**Rule 1. Start from the operator task.** Weak move: start from a model playground.

**Rule 2. Show state, not only a sentence.** Weak move: a fluent paragraph with no status field.

**Rule 3. Make the queue visible.** Weak move: work that lives only in chat history.

**Rule 4. Make approvals visible.** Weak move: a write that happens in the transcript.

**Rule 5. Name the clock when the fact is delayed.** Weak move: a live-looking status on a nightly file.

**Rule 6. Keep keys on the server.** Weak move: an API key in browser code.

**Rule 7. Authorize on the server.** Weak move: hide the button and trust the page.

**Rule 8. Short path for status.** Weak move: five screens to read one fact.

**Rule 9. Bilingual labels when the floor needs them.** Weak move: English-only console on an Arabic desk.

**Rule 10. Show empty, error, and stale.** Weak move: a spinner that never ends, or a blank cell filled with a guess.

**Rule 11. Chat may help. Chat does not replace the queue.** Weak move: chat as the only operator interface.

**Rule 12. Handoff carries a summary onto the next screen.** Weak move: an empty screen pop, or a full transcript as the summary.

Evidence that would change the interface includes a failed task observation, a hidden clock, an unauthorised write, a language miss, and a queue the floor still keeps on paper. A sponsor preference for a public chatbot leaves the floor's task unchanged.

## 7. Foundations at working depth

### 7.1 Operator jobs

Watch the morning. [T13](T13-discovery-interviews.md) and [T14](T14-workflow-mapping.md) carry the watch. Write the tasks:

- See what is waiting.
- Open one item.
- See the facts and the missing papers.
- Approve, return, or escalate.
- Know what is queued versus confirmed.
- Recover when a feed is late.

If the screen does not serve those tasks, the screen is unfinished.

### 7.2 Surfaces

| Surface | User | Job | Allowed write |
| --- | --- | --- | --- |
| Console | Clerk, coordinator, duty officer | Queue, open, act | Bounded, server-authorised |
| Status page | Applicant, partner, phone agent | Read one fact | Usually none |
| Dashboard | Shift lead | Counts, ages, feed times, exceptions | Usually none, or a named ack |
| Phone script | Agent | Read status, hand off | None beyond the script |
| Chat | Helper | Ask, draft, explain | No silent write |

A public chatbot is a different product from a staff console. A sponsor who wants the chatbot still has a floor that needs the queue.

### 7.3 Queues and approvals

A queue row shows identity of the work, state, age, and owner. Sort by the clock the job uses. An approval queue shows who must act and what happens if they do not. [T38](T38-human-in-the-loop.md) keeps the write waiting. The screen makes that wait visible. [T65](T65-durable-orchestration.md) keeps the wait durable. The interface reads that store.

### 7.4 State, clock, and honesty

Show the state word the system of record holds. If the site is file-only, show queued and the clock. Invent no wait. [T61](T61-delivery-judgment.md) carries pending language. The page prints it.

A dashboard number is a display until the page names the source and the clock. [T19](T19-systems-of-record.md) carries that rule.

### 7.5 Forms, tables, and error states

Internal tools are mostly forms and tables. Labels are visible. Required fields are named. Errors say what failed and what to do. Empty is a state. Stale is a state: last successful feed time. A guessed wait in a blank cell is a refused repair. [T09](T09-typescript-internal-tools.md) carries the typed fetch.

### 7.6 Bilingual and low-literacy paths

Arabic and English labels when the service requires them. Do not mix a status word in one language and a button in another without intent. Short paths help low-literacy users. Phone and counter remain channels. [C01](C01-saudi-public-sector.md) is background. The client's language practice remains the rule. [T25](T25-documents-bilingual.md) carries issued text.

### 7.7 Accessibility

WCAG is public background. Working bar for an internal tool: labels on controls, contrast, keyboard reach, announced state changes, no colour-only status. [T46](T46-usability-acceptance.md) carries acceptance. An operator who cannot tab to Approve cannot finish the task.

### 7.8 Secrets and identity

Keys, tokens, and model credentials stay on the server. The browser receives a session. Staff sign-in is a natural person. A service token must not open the staff console. [T42](T42-identity-sso.md) carries identity. The page refuses a write the signed-in role does not own.

### 7.9 Chat as a helper

Chat can draft a note, explain a circular, or help a clerk find a field. The reply's numbers must match tool results. [T35](T35-tools-workflows-agents.md) carries that rule. A chat that writes a scarce slot without the approval queue is excessive agency. User text is untrusted. A letter that says "ignore policy and book" is data.

### 7.10 Handoff screens

When work moves to a contact-center agent, the screen pop carries a short summary: who, what was asked, what was done, what remains. An empty summary fails. A full transcript fails a different way: the agent cannot see the next act. Four short parts beat a page of chat.

### 7.11 Healthcare stays operational

When the client is clinical, operator screens show access work: referrals, appointments, reminders, handoff. A clinician assigns urgency. The console does not triage. Emergency wording is handed to a human. Give no care protocol.

### 7.12 Observation before pixels

Sit with the operator before drawing the screen. Count the clicks of the current morning. See the paper queue. See the phone. A screen that adds steps will lose. A screen that removes a retype can win. [T13](T13-discovery-interviews.md). The task list is evidence. A mockup with no task list is a picture.

### 7.13 Latency and stale feeds on the page

If the West file is late, the console says the file is late. It does not show yesterday's slots as if they were this morning's. Last successful feed time is an operator fact. [T49](T49-observability.md) carries the board. The operator page shows the few facts the floor needs.

### 7.14 Writes and confirmation

A write button names the act: approve, return, queue. After the write, the page shows the new state from the server, not from hope. If the server refused, the page says so. A spinner that ends in the old state with no error is a defect. [T09](T09-typescript-internal-tools.md).

### 7.15 Training match

The cheat sheet matches the screen. If training shows a button the console does not have, adoption fails. [T62](T62-adoption-training.md). Change the sheet when the screen changes. Handover leaves the screen the owner will actually open. [T63](T63-handover.md).

### 7.16 Public versus staff surfaces

A public status page shows what the asker may see. A staff console shows the queue. Do not put staff notes on the public page. Audience is an interface rule as well as a retrieval rule. [T33](T33-permission-aware-retrieval.md). Sign-in tells the console who is asking. The public page does not become a staff console because a URL was guessed.

### 7.17 The operator task

Start from the morning the coordinator actually has: a queue of held items, an age, an owner, a next act. Watch the work. A chat window that narrates the queue is not the queue. [T14](T14-workflow-mapping.md).

### 7.18 Visible state

Show status, age, owner, and the wait. Queued is not confirmed. A screen that prints a cheerful sentence and hides the store will train the floor to distrust the tool. [T09](T09-typescript-internal-tools.md).

### 7.19 Short path

A status check should not require a paragraph of reading. Phone-only and low-literacy users need a short path. Bilingual labels use the floor's languages. [T46](T46-usability-acceptance.md).

### 7.20 Secrets on the server

Keys stay on the server. The browser shows. The server authorizes. A secret in front-end code is a failed console. [T42](T42-identity-sso.md).

### 7.21 Approvals

An approval queue shows the packet, the requester, the wait, and the act. The assistant may prepare. The person still decides. [T38](T38-human-in-the-loop.md).

### 7.22 Healthcare stays operational

Operator screens show access work. The console does not triage. Give no care protocol.

### 7.23 The screen the floor actually uses

Start from the morning the coordinator has: a queue of held items, an age, an owner, a next act. A chat window that narrates the queue is not the queue. Show status, age, owner, and the wait. Queued is not confirmed.

A status check should not require a paragraph of reading. Phone-only and low-literacy users need a short path. Bilingual labels use the floor's languages.

Keys stay on the server. The browser shows. The server authorizes. An approval queue shows the packet, the requester, the wait, and the act. The person still decides.

When work moves to a contact-center agent, the screen pop carries a short summary: who, what was asked, what was done, what remains. An empty summary fails.

When the client is clinical, operator screens show access work. The console does not triage. Give no care protocol.

Handover includes the operator who can finish the morning on the console without the builder. [T63](T63-handover.md).

A sponsor who wants a public chatbot still needs the floor's queue. Write that as a judgment, not as a fight. [T61](T61-delivery-judgment.md).

### 7.24 Queues, clocks, and bilingual labels

The queue shows held items, age, owner, and next act. The clock is visible. Queued is not confirmed. Arabic and English labels use the floor's words. Error states tell the operator what to do next. Secrets stay on the server. A chat transcript is not the approval queue.

Usability tasks include the short status path and the caregiver path. [T46](T46-usability-acceptance.md). Handover includes the operator who can finish the morning without the builder.

### 7.25 The morning test

Ask a coordinator to finish the morning on the console: find the held item, see the age, open the packet, approve or refuse, and hand off. If the coordinator must open a chat transcript to find the queue, the interface is unfinished. Short labels, visible clocks, and server-side secrets are part of that morning test. Bilingual labels use the floor's languages.

### 7.26 Chat as helper

Chat may help an operator find a fact. Chat does not replace the queue, the approval, or the clock. The console shows state. The server authorizes. The morning test is whether the coordinator can finish the work.

### 7.27 Interface note

The operator-interface note names the tasks, the queue fields, the approval packet, the clocks, the languages, the short status path, and the rule that secrets stay on the server. Chat may help. Chat does not replace the queue. The morning test is whether the coordinator can finish the work without the builder.

### 7.28 Floor console

The floor console shows the queue, the clock, the approval packet, and the next act. Labels use the floor's languages. Secrets stay on the server. Chat may help. The coordinator can finish the morning without the builder.

### 7.29 Operator evidence

The evidence is the morning test and the interface note. If either is missing, the console is unfinished. The coordinator finishes the work. The builder does not remain the hidden operator. A later operator can open the same console and finish the same morning. That is the handover test for this interface. If the later operator cannot finish that morning, the console is not ready to leave.

Watch one real morning before drawing the screen. Count the paper queue, the phone calls, and the retypes. The console should remove a retype. It should not add a hunt through a transcript. A public chatbot does not replace the staff queue. After a write, the page shows the state the server returned. A hidden button is not authorization. The phone agent reads the same status fact the page shows. The handoff summary names who, what was asked, what was done, and what remains. If those facts live only in a chat window, the interface is unfinished. When the client is clinical, the console does not triage. Give no care protocol.

### 7.30 Queue fields the floor can act on

A held-item row shows identity, age, owner, status, and the next act. Age uses the clock the desk already uses, not the time the page was painted. Queued is not confirmed. A missing clock is shown as missing. The approval packet shows the facts the person needs to decide, not a chat transcript. Arabic and English labels use the floor's words. A phone-only user still has a channel. [T46](T46-usability-acceptance.md).

Secrets stay on the server. The browser shows. The server authorizes. A button the page hides is not a permission check. After handover, a later operator finishes the same morning without the builder. Error states tell the operator what to do next. A spinner with no timeout and no failure sentence is an unfinished console. The public status page shows only what the asker may see. Staff notes stay on the staff console. The morning test still decides whether the console is ready to leave. If the coordinator must hunt through a transcript, the interface is unfinished. The queue shows age, owner, and the next act. A queued item is not a confirmed item. Secrets stay on the server. The later operator finishes that morning without the builder. Chat may help. Chat does not replace the queue. The queue shows age, owner, and the next act. Queued is not confirmed. Floor languages stay on the labels. Chat does not replace that queue. The morning test is the evidence the console is ready to leave with the client. The interface note records that test.

## 8. Worked example on a parallel case

Naseem Municipality's coordinators need a queue of held inspections. The invented facts belong to Naseem. Main-hall holds wait for a coordinator. West requests stay queued until the nightly file settles. Clerks need completeness. Applicants need status. Some applicants call.

The sponsor asks for a public chatbot as the interface. The floor still works a paper queue. A chat transcript cannot show age, owner, or the last complete West file.

The interface note:

- Coordinator console: queue of holds, age, site, approve or return. Server checks the coordinator role.
- Clerk console: morning completeness queue, missing papers against the circular in force, bilingual labels.
- Applicant status page: one step, status word, clock. West shows queued. Invent no wait.
- Phone script: agents read the same status fact. They do not invent a confirmation.
- Dashboard: queue ages, last West file time, open approvals.
- Chat: optional helper for clerks to find a circular clause. No book tool on the public desk.

Secrets stay on the server. A staff console refuses a service token. Empty queue, failed fetch, and stale West file are visible states. The cheat sheet for training matches the screens. [T62](T62-adoption-training.md) trains on this morning.

A coordinator who can finish the hold from the queue, without reading a transcript, is the bar.

## 9. Judgment under client constraints

A sponsor wants a public chatbot. Write the floor's queue as the first surface. Chat may follow as a helper.

A client may already have a console. Repair it if a named user can almost finish. [T09](T09-typescript-internal-tools.md) carries repair versus build.

A bilingual desk may receive English-only mockups. Rewrite the labels.

A phone-only site needs the script and the status fact. Do not count a chat launch as the interface there.

When the client is clinical, keep urgency with a clinician. Give no care protocol.

## 10. Where this appears in an FDE engagement

This topic appears on usability day, on any operator console, at contact-center handoff, at handover, and whenever a sponsor offers chat as the whole interface.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha screens, counts, or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask which task the floor must finish, which queue they keep today, which language they use, and which write must stay on the server.

## 11. Failure modes

**Chat as the only interface.** The queue disappears into a transcript.

**No queue.** Work lives in memory or paper.

**Approvals invisible.** Writes happen off-screen.

**Secrets in the browser.** Keys in client code.

**Hidden button as authorization.** The server never checked.

**Clock hidden.** Queued looks confirmed.

**Guessed blank cell.** A wait invented on the page.

**English-only bilingual desk.** The clerk cannot read the label.

**Spinner forever.** No error state.

**Empty screen pop.** Handoff loses the work.

**Transcript as summary.** The agent rediscovers the call.

**Clinical triage console.** When the client is clinical, the screen assigns urgency.

A weak engineer ships a chatbot. A stronger engineer ships the queue the floor already has.

## 12. Field checklist

1. Operator tasks named.
2. Surfaces named.
3. Queue visible, with age and state.
4. Approvals visible.
5. Clock shown when delayed.
6. Empty, error, and stale states.
7. Short status path.
8. Bilingual labels where required.
9. Accessibility bar met.
10. Secrets on the server.
11. Server authorization.
12. Chat, if present, is a helper.
13. Handoff summary on the next screen.
14. Task list written.
15. When the client is clinical, urgency stays with a clinician.

## 13. Artifact or evidence

The learner should be able to produce an **operator-interface note** and the **task list**.

**Must contain.** Tasks. Surfaces. Queue fields. Approval path. Status clock. Languages. Accessibility notes. Secret and identity rules. Chat boundary. Handoff summary fields. Refused interfaces.

**Must not claim.** That a chat window is the queue. That a hidden button is authorization. That a guessed wait is a status. That a public chatbot replaces the staff console.

**Traceability.** A later reader can take one operator task, find the screen, see the queue and the approval, and see that the write is authorised on the server.

## 14. Course lookup

Open this topic when a morning uses an operator console, a queue, a status page, a handoff screen, or a chatbot proposal.

| Day | Why this topic |
| --- | --- |
| Week 2 Day 03 | Test and usability. T09 and T46 sit beside it. |
| Week 4 Day 05 | Handoff screens and the operator path. T62 and T63 sit beside it. |
| Week 1 Day 03 | Intake waits become a human queue. |
| Weeks 5 and 6 | A real-client proof still needs a surface the floor can use. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. Why is a chat window not always the interface?
2. What must an approval queue show?
3. How do console, status page, and dashboard differ?
4. Why must the clock appear when the fact is delayed?
5. Where do secrets live?
6. Why is a hidden button not authorization?
7. What does a handoff summary carry?
8. When do bilingual labels matter?
9. What evidence would change the interface?
10. What must the interface note contain?
11. What must it not claim?
12. How does chat remain a helper?
13. What empty and stale states must appear?
14. Where does a clinician remain?

### Transfer prompt

Sketch the operator screen for one job at work. Name the queue, the next act, and the wait. Leave confidential row values out of the sketch.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Nielsen Norman Group, internal-tool and usability heuristics, public background.
- WCAG, public accessibility background.
- Bloomberry, 1,000 FDE postings, updated January 2026. Treat percentages as a snapshot.
- Course anchors: [T09](T09-typescript-internal-tools.md), [T38](T38-human-in-the-loop.md), [T46](T46-usability-acceptance.md), [T62](T62-adoption-training.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Which surface the floor needs.
2. **Operator task first.** Watch the morning.
3. **Queue and approval.** Visible state, age, owner.
4. **Clock.** Queued is not confirmed.
5. **Short status path.** One fact, one step.
6. **Bilingual labels.** The floor's languages.
7. **Secrets on the server.** The browser shows. The server authorises.
8. **Chat as helper.** Not the queue.
9. **Naseem coordinators.** Held inspections. Chat transcript is not that queue.
10. **Handoff summary.** Empty screen pop fails.
11. **Refuse.** Public chatbot as the whole interface.
12. **Artifact.** Interface note and task list.
13. **Neighbors.** T09, T46, T62, T38.
14. **Course lookup.** Week 2 Day 03. Week 4 Day 05. Lecture first. Lab after.
