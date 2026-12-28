# T36 — Multi-agent systems

This topic is about **when more than one agent helps, and when extra agents only add cost and failure**. The decision it trains is: one workflow, one agent, or an orchestrator with workers.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **multi-agent system** is more than one model-directed worker, usually with an orchestrator that assigns work. It is not a synonym for "advanced." Extra agents add latency, cost, and places for a write to escape.

An **orchestrator** owns the user turn. It assigns bounded jobs, joins results, and speaks to the user. A **worker** does one named job: retrieve, extract, draft, or check. A worker is not a second owner of the customer conversation unless the design explicitly says so, and even then writes stay in one catalog.

The decision: keep one path, or split work, and name the failure surface.

What to do. Start with a workflow or a single agent. Split only when jobs have different tools, different data, or different evaluation. Keep one catalog of writes. Cap steps and tokens per worker. Trace every worker. Join the traces.

What to refuse. Refuse multi-agent as fashion. Refuse workers that can each message the customer. Refuse workers with write tools the catalog did not grant. Refuse a failing worker that collapses the turn into a fabricated answer.

What evidence would change the decision. A single-path rival that already clears the gate. A measured split that isolates a tool set or an evaluation the single path cannot hold. A latency or cost budget the split cannot meet. A write that escaped a worker.

What a weak engineer does instead. The weak engineer draws five agents because a vendor demo showed five agents, and lets each agent call the customer.

## 2. Why an FDE needs it

The syllabus names multi-agent design. Clients ask for it. Most first production paths do not need it. An FDE who can refuse a multi-agent sketch is protecting the client.

Anthropic, *Building effective agents*, 19 December 2024, treats orchestrator-workers as one pattern among several, and tells a team to start with the simplest path that works. https://www.anthropic.com/engineering/building-effective-agents OpenAI's *A practical guide to building agents* likewise asks whether a single agent with tools already does the job. Extra agents are a costed split, not a maturity badge.

Compounding errors rise with autonomy. [T35](T35-tools-workflows-agents.md) already named that trade for one agent. Two agents multiply the places a wrong tool, a leaked span, or a write can occur. The FDE who cannot draw the split cannot defend the latency, the invoice, or the incident.

Public multi-agent frameworks change quickly. The professional idea stays: one owner of the turn, bounded workers, one write catalog, joined traces, and a single-path rival.

## 3. Learning objectives

After this topic, the reader can:

- Define orchestrator and worker.
- Name when a split helps.
- Cap cost, steps, and writes.
- Prefer a workflow when the path is known.
- Keep customer speech and writes with one owner.
- Join traces across workers.
- Write a split note a later reader can apply.

## 4. Prerequisites

[T35 Tools, workflows, and agents](T35-tools-workflows-agents.md).

Useful neighbors: [T14](T14-workflow-mapping.md) for the known path, [T30](T30-prompting-context.md) for working views and summaries that re-enter a parent, [T33](T33-permission-aware-retrieval.md) when a worker retrieves, [T37](T37-mcp-tool-contracts.md) for catalogs, [T38](T38-human-in-the-loop.md) for waits, [T45](T45-llm-evaluation.md) for whole-task and per-worker grades, and [T51](T51-cost-capacity.md) for multiplied token cost.

Course words keep the course meanings. A **workflow** orchestrates through predefined code paths. An **agent** is a model that directs its own process and tool use. A **tool** is one action the application may call. A tool result beats a fluent sentence.

## 5. Mental model

One owner of the user turn. Workers do bounded jobs: retrieve, extract, draft. The orchestrator does not grant a worker a write the catalog does not allow. Shared memory is a store with retention rules, not a chat log that grows forever.

Hold six objects.

The **single-path rival** is the workflow or the single agent that might already do the job. The split has to beat that rival on a named gate, or isolate a constraint the rival cannot hold. Fashion is not a gate.

The **orchestrator** receives the user turn, decides whether a worker is needed, assigns a bounded job, waits for the worker result, and writes the user-facing reply. The orchestrator owns customer speech unless a later design names a different speaker, and that naming is rare.

The **worker** has a job, a tool subset, a token cap, a step cap, and a return schema. A retrieval worker returns spans and citation objects. An extract worker returns named fields. A draft worker returns a sentence proposal. A check worker returns a pass or a named failure. Workers return to the orchestrator. They do not open a second customer channel.

The **write catalog** is one list. Holds, bookings, payments, and cancellations live there. A worker may prepare a packet. The orchestrator, or the named human wait, owns the write. [T38](T38-human-in-the-loop.md).

The **shared store** holds identifiers, pending waits, and worker results the next step needs. It has retention, audience, and zone rules. A growing transcript of every worker's private window is a leak and a cost.

The **joined trace** records the user turn, each worker assignment, each tool call, each refusal, and the final reply. An incident that can see only the orchestrator's sentence cannot reconstruct a worker's write.

Anthropic's orchestrator-workers pattern is useful when the subtasks are not known in advance and a coordinator must split them. Many client desks already know the subtasks: look up the slot, retrieve the public notice, phrase the sentence. Known subtasks can be a workflow with tools. The split into agents is earned only when a worker needs its own model-directed loop.

A sub-agent that reads a long letter in its own window and returns a short summary is a token design. [T30](T30-prompting-context.md) already warned that the summary re-entering the parent is still untrusted text, and that the split is a privilege design only if the reader cannot reach the write.

The mental model in one sentence: start with one path; split only for a named reason; keep one speaker, one write catalog, and one joined trace.

## 6. Decision rules

1. Start with a workflow or a single agent.
2. Split only when jobs have different tools, different data, or different evaluation.
3. One catalog of writes.
4. Cap steps and tokens per worker.
5. Trace every worker.
6. A failing worker must not collapse the user turn into a fabricated answer.
7. One owner of customer speech, unless a later design names a different speaker and still centralizes writes.
8. A worker receives the smallest tool subset that does its job.
9. Parallel reads are allowed. Parallel writes to the same record need a lock or a queue.
10. A worker summary that re-enters the orchestrator stays data.
11. Shared memory has retention, audience, and zone rules.
12. Evaluate the whole task and each worker's tool use.
13. Price the split: tokens, latency, and failure surface against the single-path rival.
14. Write the refused multi-agent design and the reason.

## 7. Foundations at working depth

### 7.1 Patterns, used as literacy

Anthropic's public note names prompt chaining, routing, parallelization, orchestrator-workers, and evaluator-optimizer. Those names are literacy. The FDE still asks whether the path is known.

**Routing** sends a classified turn to a known path. A status question goes to a lookup. A notice question goes to retrieval. Routing can be a rule or a small classifier. It does not require five agents.

**Parallelization** runs independent reads together: slot lookup and public-notice retrieval. The join waits for both, or times out honestly. Parallel writes to one booking row are a different problem and need a lock or a queue. [T40](T40-events-idempotency.md).

**Orchestrator-workers** assigns jobs a coordinator chose. The coordinator is useful when the split cannot be hardcoded. It is expensive when the split is already a flowchart.

**Evaluator-optimizer** drafts and checks. The checker can be a rule, a schema, or a second model. A second model as checker is a costed worker. The check still compares with the store when the fact lives in the store.

OpenAI's agent guide discusses handoffs: one agent transfers the turn to another. A handoff that also transfers write rights is a privilege change and needs the same catalog check as any other write path.

### 7.2 When a split helps

A split helps when at least one of these is true, and the single-path rival cannot hold it.

**Different tools.** A retrieval worker needs a document catalog. A stores worker needs a warehouse API. Mixing both catalogs on one public turn widens agency. Separate workers with narrow catalogs can reduce that width, provided the orchestrator still owns writes.

**Different data.** A worker that may see staff procedures must not share its window with a public-speaking worker. Audience isolation can be a reason to split. [T33](T33-permission-aware-retrieval.md). The public speaker still receives only permitted citation objects.

**Different evaluation.** Extraction of a part code and drafting of a bilingual sentence can fail in different ways. Separate workers make those failures nameable. Separate evaluation does not by itself require separate customer speakers.

**Context isolation.** A long letter can be read in a worker window so the orchestrator's window stays small. The return is a schema, not a raw dump. The raw letter stays data.

A split does not help when the jobs are one lookup and one sentence, when the path is known, or when the only argument is that multi-agent is current.

### 7.3 Cost, latency, and compounding error

Each worker is a model call, or a loop of model calls. Tokens multiply. Latency adds, unless independent reads run in parallel and the budget still holds. A five-agent demo that answers in a quiet lab can miss a live desk budget.

Errors compound. A retrieval worker that returns the wrong notice, plus a draft worker that phrases it fluently, plus an orchestrator that does not check the citation, produces a confident wrong answer. The check belongs at the join: citation support, tool-result match, audience, and status.

Cap each worker. A retrieval worker that may search twice is different from a worker that may search until it is satisfied. Satisfaction is not a cap.

[T51](T51-cost-capacity.md) prices the path. The split ships only if it beats the single-path rival on the named gate and still meets cost and latency.

### 7.4 Writes, locks, and human waits

One catalog of writes. A delay-explanation worker does not receive `slot.book`. A wording worker does not receive `customer.send` as an unsupervised tool if the orchestrator is the speaker. If a worker must write, the catalog names that write, the authorization, the idempotency key, and the human wait.

Parallel writes to the same record need a lock or a queue. Two workers that both "update the case" will race. The store, not the agents, serializes the write.

A human wait remains a wait when more agents exist. Extra agents do not replace the coordinator who books a scarce slot.

### 7.5 Shared memory and untrusted returns

Shared memory is a store. It holds identifiers, worker results, and pending waits. It has a retention rule. It does not grow as an unbounded chat of every worker.

A worker return is untrusted text. The orchestrator parses the return schema, then still checks citation, audience, and tool results. A worker that says "the customer was told" has not written the store.

Retrieved spans inside a worker inherit audience filters. A staff span that entered a worker window must not re-enter a public orchestrator reply. [T33](T33-permission-aware-retrieval.md).

### 7.6 Failure of a worker

A failing worker returns a named failure. The orchestrator retries within the cap, uses a cheaper fallback, refuses, or hands off. It does not invent the missing slot, the missing notice, or the missing extract.

Timeouts are named. A worker that does not return in time is a failed worker. The user-facing sentence says which fact cannot be read now.

A worker crash must not lose a hold. Durable state lives outside the worker process. [T65](T65-durable-orchestration.md).

### 7.7 Evaluation

Evaluation scores the whole task and each worker's tool use. Anthropic's 2026 eval note separates task, trial, transcript, and outcome. A multi-agent transcript can look busy and still miss the store.

Useful grades: single-path rival score; whole-task outcome against the store; worker tool-choice errors; write attempts by workers that lack the write; citation audience; step-cap hits; token cost; latency. A fluent orchestrator sentence is not the grade.

### 7.8 Security posture

More agents widen the untrusted-text surface: user text, worker returns, retrieved spans, and tool results. The UK NCSC note still applies: the model has no reliable boundary between instruction and data. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection Controls stay outside the models: catalogs, authorization, audience filters, caps, and waits. This topic does not teach attack construction. [T53](T53-ai-security.md).

### 7.9 Handoffs, routers, and a second speaker

A handoff transfers the user turn from one agent to another. The professional questions are: who speaks after the handoff, which tools travel, and whether write rights travel. A handoff that silently carries `slot.book` into a public speaker is a privilege change. The catalog check runs again after the handoff.

A router that classifies the turn and sends it to one worker is often enough. The router can be a rule. The worker can be a workflow. Naming that shape "multi-agent" does not change the controls.

A second speaker is rare. Contact-center designs sometimes let a specialist agent speak after a handoff. Even then, the specialist's catalog is narrow, the transcript is joined, and scarce writes still wait. Two speakers without a joined transcript produce two stories the customer cannot reconcile.

### 7.10 Observability across workers

A joined trace needs a shared turn identifier. Each worker span carries that identifier, the worker job, the offered tools, the proposed tools, the result class, and the cap state. [T49](T49-observability.md). Without the shared identifier, an incident sees three logs and no path.

Content capture stays off by default when worker windows hold identifying fields or staff spans. The trace can record citation identifiers and tool-result identifiers without storing the full staff note in a public log.

Latency budgets are per turn, not per worker. Three workers that each meet a two-second budget can still miss a four-second desk budget if they run in series. Write the join budget.

### 7.11 When to collapse a split

A split that no longer earns its cost should collapse. If the retrieval worker's loop becomes a single BM25 lookup, the worker can become a tool inside the workflow. If the extract worker's schema is filled by a rule, the worker can leave. The split note names the evidence that would collapse the design. Architecture that can only grow is a cost trap.

### 7.12 Privilege boundaries between workers

A worker is a privilege boundary only if its catalog, its data, and its return schema enforce that boundary. A retrieval worker that may read staff notes, and that returns raw note text to a public orchestrator, is not a boundary. The return schema carries a citation object the asker may see, or a named failure. Staff text stays in the worker's zone and in an operator log the public path cannot read.

The orchestrator is also a boundary. It does not paste a worker's private window into the user reply. It parses the return, checks audience, and writes from permitted objects. A design that "lets the orchestrator see everything so it can decide" recreates the mixed-corpus leak [T33](T33-permission-aware-retrieval.md) already named.

Identity follows the same rule. A worker that calls a staff API runs as the staff subject the job requires, or it does not call that API. A public orchestrator does not inherit a staff token because a worker once used one. [T42](T42-identity-sso.md).

### 7.13 Testing the split

Tests cover the rival and the split. The rival test asks whether the workflow still clears the current slice. The split test asks whether a worker stayed inside its catalog, whether a write was proposed by a worker that lacks the write, whether a timeout produced an honest stop, and whether the joined trace can reconstruct the turn.

A demo that shows three agents talking is not that test. The store, the citation audience, and the write log are the test.

## 8. Worked example on a parallel case

A logistics control tower at the invented Qasr corridor wants agents for delay explanation, slot lookup, and customer wording. The facts below are invented for this parallel case.

Slot lookup is a tool against the booking table. Delay explanation is a retrieval over public notices the customer may see. Wording is a sentence step after those facts exist. Staff disruption notes are not in the customer's audience. A scarce diversion slot is booked by a named coordinator.

One orchestrator with two read tools is enough. Three autonomous agents that can each message the customer are not.

### 8.1 The single-path rival

The FDE first draws a workflow: receive the customer question, look up the slot, retrieve the in-force public notice if the question is about a delay, phrase a short sentence, and stop. Writes are absent from the customer path. The coordinator books diversions on a staff path with a wait.

On an invented slice of twenty customer questions, the workflow answers sixteen with a matching slot or a cited public notice. Four questions mix a delay, a slot, and a request to divert. Those four still do not require three customer-facing agents. They require a coordinator wait.

### 8.2 A split that could be earned later

If later logs show that public-notice retrieval needs a model-directed search loop, while slot lookup remains one tool call, the FDE may add a retrieval worker. The worker receives the document catalog, audience filters, a step cap of three, and a return schema: citation object or named failure. It does not receive `customer.send`. It does not receive `slot.book`.

The orchestrator joins the slot result and the citation object, checks audience, and phrases the sentence. If the retrieval worker fails, the orchestrator states the slot from the tool and says the delay notice cannot be read now. It does not invent a delay reason.

### 8.3 The refused design

The vendor sketch has three agents: DelayBot, SlotBot, and VoiceBot, each able to message the customer. SlotBot can book a diversion. DelayBot can read staff notes "for better explanations." VoiceBot can apologize and promise a new slot.

The FDE refuses that sketch. Three speakers produce three stories. Staff notes fail audience. Booking a diversion is a scarce write the coordinator owns. A promise of a new slot is a write in sentence form.

The split note records: single-path rival considered; workflow sufficient for the current slice; retrieval worker as a later candidate if search needs a loop; writes centralized; customer speech centralized; refused three-speaker design; caps and joined trace named.

### 8.4 Evaluation on the tower

Grades: slot match against the booking table; citation of an in-force public notice; no staff note in a customer reply; no diversion booking from the customer path; worker failure producing an honest stop; token cost and latency against the workflow rival. A busy multi-agent transcript that books a diversion fails, however fluent the apology.

### 8.5 A mixed question, walked in full

A customer asks: "My slot is this afternoon, the corridor notice mentioned a delay, and I need to divert." The workflow looks up the slot and finds gate 4, 15:10, confirmed. Retrieval finds public notice PN-22, in force, which states a weather delay on the north approach. Staff note SN-08 discusses a crane fault and is out of audience. The customer path cites PN-22, restates the slot from the tool, and says a diversion is a coordinator decision. It offers the published coordinator path. It does not book.

If a later retrieval worker is in place, the worker returns the PN-22 citation object and a named exclusion of SN-08 for operator logs only. The orchestrator never receives SN-08 text. The join checks that the citation audience is public. The sentence step phrases the tool result and the cited notice.

If the retrieval worker times out, the orchestrator restates the slot and says the delay notice cannot be read now. The customer can still see the booked slot. The fabricated weather sentence is the failure the timeout rule exists to prevent.

### 8.6 Cost on the same slice

The workflow slice spends one lookup, one retrieval, and one sentence call. The three-speaker sketch spends three loops, three customer messages, and a booking proposal. On the invented twenty-question slice, the FDE records tokens and wall-clock time for the workflow. The split ships only if a later worker clears misses the workflow cannot clear, inside the desk budget. The current slice does not show those misses. The split stays refused.

### 8.7 Privilege on the later retrieval worker

If the retrieval worker is added later, its return schema is: `citation` with document, version, span, status, and audience; or `failure` with a named code such as `notice_unreadable` or `no_public_notice`. The schema has no field for staff-note text. The orchestrator's later check rejects a return that includes an unexpected staff field. The worker's tool catalog contains document search and document read, both filtered to public in-force notices. It does not contain `slot.book` or `customer.send`.

A test injects a staff note into the worker's candidate list. The worker's filter drops the note. The return contains no staff text. The customer reply cites PN-22 or states that the notice cannot be read. That test is the privilege boundary. A fluent explanation of the crane fault would be the failure.

## 9. Judgment under client constraints

A vendor demo of five agents is not a requirement. The FDE writes the non-goal.

A client may already have bought a multi-agent platform. The platform does not create the need. The engineer still draws the single-path rival and the write catalog.

Latency may forbid a sequential split. Parallel reads can help. Parallel speakers cannot.

A privacy reviewer asks which worker saw staff notes. The engineer shows worker catalogs, audience filters, and the joined trace.

If the single-path workflow already clears the gate, the split stays a later candidate. Shipping extra agents "for the architecture slide" spends the client's money.

When a later client is clinical, a clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage. Extra agents do not acquire that authority.

Evidence that would change the Qasr choice includes logs that show the workflow missing a retrieval loop the worker would clear, a latency budget the worker cannot meet, a write that escaped in a pilot, and a cheaper single agent that matches the workflow score.

## 10. Where this appears in an FDE engagement

Usually after a single-agent path works. Not on day one.

On arrival, listen for "we need a multi-agent system" and "each department should have an agent that talks to the customer." The matching requests are the path map, the speakers, the write catalog, and the single-path rival.

In the thin slice, ship the workflow or the single agent. In hardening, add a worker only with a named reason, a cap, and a joined trace. In handover, leave the split note so a client engineer can refuse a new speaker.

The rehearsal course names multi-agent design in the syllabus. Most rehearsal paths stay single-agent plus workflow. This topic does not answer the rehearsal.

## 11. Failure modes

- Multi-agent as fashion.
- Workers with write tools.
- No shared trace.
- No step cap.
- Several agents messaging the customer.
- A failing worker filled from orchestrator memory.
- Staff spans crossing from a worker into a public reply.
- Parallel writes to the same record with no lock or queue.
- Shared memory as an unbounded transcript.
- Evaluating the orchestrator sentence and ignoring worker tool use.
- Skipping the single-path rival.
- A retrieval worker with no audience filter.
- A handoff that silently transfers write rights.
- Token cost unmeasured until the invoice.
- A human wait removed because "the agents agreed."
- Worker summaries treated as trusted instructions.
- A handoff that carries write rights into a public speaker.
- Three logs with no shared turn identifier.
- Serial workers that each meet a local budget and miss the desk budget.
- A split that cannot collapse after the worker's job becomes a single lookup.
- A timeout filled with a fabricated delay reason.
- Staff-note text returned to the orchestrator "for context."
- A worker return schema that allows raw private text.
- A public orchestrator that inherits a staff token.
- A demo of agents talking, treated as a privilege test.
- No test that a staff candidate is dropped before the join.

A weak engineer ships the vendor's five-agent picture. A stronger engineer shows the rival, the split reason, the write catalog, the caps, and the joined trace.

## 12. Field checklist

- Single-path rival considered.
- Worker jobs named.
- Split reason named: tools, data, evaluation, or context isolation.
- Writes centralized.
- Customer speech centralized, or a named exception with writes still centralized.
- Caps set per worker.
- Trace joined.
- Worker failure produces an honest stop.
- Parallel writes locked or queued.
- Shared memory has retention and zone rules.
- Audience filters apply inside retrieval workers.
- Whole-task and per-worker grades exist.
- Cost and latency compared with the rival.
- Refused multi-agent design written.
- Shared turn identifier on every worker span.
- Join latency budget written, not only per-worker budgets.
- Collapse condition named, so a later lookup can retire a worker.
- Handoffs re-check the catalog.

## 13. Artifact or evidence

A one-page split note: why one path failed, what each worker may do, and the refused design.

The note should also carry: single-path rival score, worker catalogs, caps, write owner, speaker owner, joined-trace fields, cost and latency, and the evidence that would collapse the split back to one path.

A later reader should be able to refuse a new customer-facing worker without calling the author.

The note is the leave-behind for a client who will be shown another multi-agent demo next quarter. If the note cannot say why the single path still wins, or why a worker now earns its cost, the split is not ready to defend.

## 14. Course lookup

Week 1 Day 04 syllabus. Most rehearsal paths stay single-agent plus workflow.

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not contain lab commands or rehearsal answers.

## 15. Review, transfer, and further reading

1. When should extra agents be refused?
2. Who owns writes?
3. Who owns customer speech?
4. When does a split earn its cost?
5. What must a failing worker not cause?
6. Why is a worker return untrusted text?
7. What does the single-path rival protect?

Transfer: take one multi-agent idea at work and redraw it as a workflow plus tools.

Further reading: Anthropic, *Building effective agents*, 19 December 2024; OpenAI, *A practical guide to building agents*; Anthropic, Demystifying evals for AI agents, 9 January 2026; OWASP Top 10 for Agentic Applications.

## 16. Instructor slide spine

1. Multi-agent is a split, not a trophy.
2. Start with one path.
3. Orchestrator and bounded workers.
4. Writes stay in one catalog.
5. One speaker to the customer.
6. Caps, joined traces, honest worker failure.
7. Control tower example.
8. Refuse fashion.
9. Artifact: split note.
10. Course lookup: after a single path works.
11. Transfer: redraw a multi-agent idea as a workflow plus tools.
