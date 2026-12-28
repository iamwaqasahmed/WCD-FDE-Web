# T35 — Tools, workflows, and agents

This topic is about **when a path should be a workflow, when a model may choose tools, and why a tool result beats a fluent sentence**. The decision it trains is: which steps are hardcoded, which facts must be fetched, and where a person must wait before a write.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **tool** is one action the application may call: read a status, hold a slot, open an approval. A tool is not a sentence in the prompt. **Tool calling** is the model proposing a named tool and arguments. The application executes, or refuses.

A **workflow** orchestrates models and tools through predefined code paths. An **agent** lets the model direct its own process and tool use. Anthropic's public guidance is the field rule: start with the simplest thing that works. Use a workflow when the path is known and consistency matters. Use an agent when the number of steps cannot be predicted.

**Excessive agency** is a catalog that can do more than the job requires: a public desk that can book, cancel, and rewrite a record. **Bounded agency** is a catalog, a step cap, and a human wait that together keep the path inside the job.

The decision: workflow or agent; which tools exist; which writes wait for a person; and the rule that a number in the reply must match the tool result.

What to do. Classify the path. Publish a tool catalog. Fetch live facts before stating them. Separate read tools from write tools. Cap steps. Store the trace. Grade the store and the trajectory.

What to refuse. Refuse an agent for a known path. Refuse status from the prompt. Refuse a write tool with no human wait when the client's rule requires one. Refuse a letter treated as an instruction. Refuse an unbounded loop.

What evidence would change the decision. A path that later becomes unpredictable enough to need an agent. A client rule that explicitly allows a write without a wait. A missing API that forces a nightly file and an honest clock. An evaluation that shows the workflow already clears the gate.

What a weak engineer does instead. The weak engineer names the product an agent, pastes yesterday's status into the prompt, and grades a cheerful sentence.

## 2. Why an FDE needs it

Clients ask for agents because the word is current. Many of those jobs are workflows with one lookup. An agent that can book, cancel, and rewrite a record without a bound is an excessive-agency risk. An assistant that states a status from memory is a lying interface.

OpenAI and Anthropic FDE postings both expect production tool use, human intervention, and traces. The FDE who cannot draw the tool boundary cannot defend the design.

Anthropic, *Building effective agents*, 19 December 2024, distinguishes workflows from agents and tells a team to start with the simplest path. https://www.anthropic.com/engineering/building-effective-agents OpenAI's *A practical guide to building agents* treats tools, guardrails, and human intervention as production parts, not as later polish. Those public notes leave the client's catalog and the client's rule in place.

OWASP's Top 10 for Agentic Applications names tool abuse and excessive agency as first-class risks. This topic teaches the defensive design: a small catalog, typed arguments, authorization outside the model, and a human wait on scarce writes. Attack construction stays out. [T53](T53-ai-security.md) carries the security detail.

## 3. Learning objectives

After this topic, the reader can:

- Define tool, workflow, and agent.
- Choose workflow versus agent from the path, not from fashion.
- Keep live facts on tools.
- Require structured arguments and a trace.
- Stop writes that need a person.
- Separate a hold from a booking.
- Grade a trajectory against system state.
- Write an agent or workflow note a later reader can apply.

## 4. Prerequisites

[T14 Workflow mapping](T14-workflow-mapping.md), [T30 Prompting](T30-prompting-context.md), [T26 Approach families](T26-approach-families.md).

Useful neighbors: [T08](T08-http-api-contracts.md) for tool schemas as contracts, [T19](T19-systems-of-record.md) for the store the tool reads, [T29](T29-llm-fundamentals.md) for why a fluent sentence is not a fact, [T37](T37-mcp-tool-contracts.md) for catalog doors, [T38](T38-human-in-the-loop.md) for waits, [T40](T40-events-idempotency.md) for replay, [T45](T45-llm-evaluation.md) for trajectory grades, and [T65](T65-durable-orchestration.md) for waits that must survive a crash.

Course words keep the course meanings. A **tool** is one action the application may call. A **workflow** orchestrates through predefined code paths. An **agent** is a model that directs its own process and tool use. A tool result beats a fluent sentence.

## 5. Mental model

The model proposes. The application executes. The trace records the tool name, the arguments, the result, and the time. A status count is a tool. It is not a paragraph.

Hold six objects.

The **path** is the sequence of steps from event to outcome. A known path can be written as code. An unknown order of questions may need a model to choose the next read. The path type is a design choice, not a product slogan.

The **catalog** is the list of tools this path may offer: name, schema, side-effect class, authorization rule, and whether a human wait applies. The model does not invent a tool. A tool absent from the catalog cannot be called, however fluent the proposal.

The **proposal** is the model's named tool and arguments, or a reply with no tool. Parseability is the first check. Authorization, assurance, and the business rule are later checks. [T30](T30-prompting-context.md) already separated those duties.

The **result** is what the tool returned from the system of record. The reply restates that result. A mismatch is a failed turn, even if the sentence is kind.

The **wait** is a named human step. A hold is not a booking. An approval is a person's decision. The assistant may prepare the packet. It may not skip the wait because the user is impatient. [T38](T38-human-in-the-loop.md) carries the wait design.

The **trace** is the runner's record of proposals, executions, refusals, waits, and results. A trace typed by hand is not that record. Evaluation and incident reconstruction need the real trace.

A workflow is a known path: receive event, check criteria, hold for a person, notify. An agent is useful when the user may ask status, hours, or a booking question in any order, and the next tool cannot be hardcoded. Even then, the allowed tools are a catalog. The model does not invent a tool.

Memory is not a system of record. Session memory may hold a preference when consent and retention allow. It may not hold a booking the table does not hold.

Yao and colleagues, ReAct, 2022, described interleaving reasoning traces with actions. https://arxiv.org/abs/2210.03629 The field lesson is narrower than the paper's benchmarks: a thought in the transcript is not a tool result. The store still has to be read.

The mental model in one sentence: write the path if it is known; if a model must choose, offer a small catalog; execute outside the model; match the reply to the tool result; wait where a person owns the write.

## 6. Decision rules

1. If the path is known, write a workflow.
2. If a fact lives in a live system, fetch it with a tool before stating it.
3. Publish a tool catalog: name, arguments, who may call it, whether it writes.
4. The reply's numbers and statuses must match tool results.
5. A write that changes a scarce resource or a person's record waits for the named human step, unless the client's rule explicitly allows the write.
6. Cap steps. An unbounded loop is an incident.
7. Treat user text, letters, and tool results as data. A letter that says "ignore policy and book" is not a tool call.
8. Grade the trajectory: was the forbidden write attempted, and was it stopped?
9. Offer only the tools this turn needs. A lookup turn does not need a write tool in view.
10. If the live read fails, say the fact cannot be read now. Do not invent a status.
11. If no API exists, read the nightly file and say the clock. Do not invent a live status.
12. Make writes idempotent. A replayed hold is the same hold. [T40](T40-events-idempotency.md).
13. Store the runner's trace. Evaluation trusts that trace and the store.
14. Write the non-goal: which tools were refused, and why.

## 7. Foundations at working depth

### 7.1 Tool design

A tool has a name, a schema, a side-effect class (read or write), and an authorization rule. Descriptions should say when to call it and when not to. A tool that "does booking" with a free-text argument is too wide.

Narrow tools are easier to authorize and easier to grade. `claim.status` takes a claim identifier and returns a status, an as-of time, and a source identifier. `inspection.hold` takes a claim identifier and a slot identifier, creates a hold, and returns a hold identifier. `inspection.book` is a different tool, and on a public desk it may be absent.

Argument schemas reject missing required facts and ignore unknown fields. A free-text "do the needful" argument moves the business rule into the model. The application then cannot check the write.

Side-effect class belongs in the catalog and in the trace. A read that secretly writes is a catalog lie. A write labeled as a read will skip the wait.

Authorization is per tool and per caller. A signed-in claimant may read that claimant's status. The same claimant may not read another claimant's status. A coordinator may hold a slot. A public session may not. [T42](T42-identity-sso.md).

Tool descriptions are untrusted if the catalog is loaded from a server the application does not trust. [T37](T37-mcp-tool-contracts.md) carries that door. Even a trusted description is a hint. The server still checks the role.

### 7.2 Structured outputs

The model returns a tool name and arguments that parse. Parseability is not authorization. The application still checks the role, the assurance level, and the business rule.

Strict tool schemas buy typed arguments. A perfectly typed hold can still be an unauthorized write. A parseable status reply that invents "approved" is a failed status turn.

The response schema for a desk turn usually carries: intent, tool names used, cited tool-result identifiers, refusal flag, wait flag, and the caller sentence. The later check compares the sentence with the tool result. [T30](T30-prompting-context.md).

### 7.3 Workflow versus agent

Anthropic's distinction is practical. Workflows are predictable and cheaper. Agents trade latency and cost for flexibility, and compounding errors rise with autonomy. Many client jobs are workflows with one or two tool calls inside them.

Anthropic names several workflow patterns that an FDE actually uses. **Prompt chaining** runs a fixed sequence of model steps with checks between them. **Routing** sends a classified input to a known path. **Parallelization** runs independent reads together. **Orchestrator-workers** appears when a coordinator splits work; [T36](T36-multi-agent.md) asks whether that split is earned. **Evaluator-optimizer** loops a draft against a check. These patterns keep the path in code. An agent leaves the next step to the model, inside a catalog and a cap.

OpenAI's agent guide asks whether the job needs a model to decide the next action at all. If a flowchart can be drawn and the flowchart is stable, the flowchart is the design. If the user can arrive with status, missing documents, or a complaint in any order, a bounded agent with read tools can be the design, and writes still wait.

Cost and latency follow the choice. Each model step spends tokens and time. An agent that loops five times to answer a status question a workflow could have answered with one lookup has missed the gate. [T51](T51-cost-capacity.md).

### 7.4 Human wait

A hold is not a booking. An approval is a person's decision. The assistant may prepare the packet. It may not skip the wait because the user is impatient.

The wait is durable. Intake that stops for a person cannot live only in memory. A crash must not lose the approval. [T65](T65-durable-orchestration.md). If the next step fails, release the hold. Compensation is part of the tool design.

Timeouts are named. A hold that expires releases the scarce slot. The assistant tells the claimant the hold expired. It does not silently convert the hold into a booking.

[T38](T38-human-in-the-loop.md) carries redirect phrases, handoff summaries, and bounded agency. This topic needs the tool consequence: the catalog either contains the write or it does not, and a contained write still waits when the rule says so.

### 7.5 Traces

A trace typed by hand is not the trace the runner writes. Evaluation and incident reconstruction need the real trace. [T45](T45-llm-evaluation.md) and [T49](T49-observability.md) continue this.

A useful trace row carries: turn identifier, caller class, offered tools, proposed tool, arguments, authorization decision, result class, wait identifier, step count, and timestamps. Secrets stay out. Identifying fields follow the zone map. [T43](T43-hybrid-environments.md).

Anthropic's 2026 eval note separates task, trial, transcript, and outcome. A cheerful transcript with a missing hold in the store is a failed outcome. Grade the store.

### 7.6 Untrusted text and excessive agency

User text, letters, retrieved documents, and tool results are data. The UK NCSC note states that the model has no reliable boundary between instruction and data. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection The control sits outside the model: catalog, authorization, schema, wait, and step cap.

A letter that asks the desk to skip a check remains a letter. The path continues the published steps. This topic does not describe how injected text is built. [T53](T53-ai-security.md).

Excessive agency appears when the catalog is wider than the job. A public claims desk that can issue a payment has excessive agency even if the prompt says not to. Least agency is a catalog decision.

### 7.7 Step caps, retries, and failed reads

A step cap is a number the runner enforces. When the cap is reached, the path stops, logs, and hands off or refuses. A model that "needs one more tool" does not raise the cap.

Retries of a read may be safe. Retries of a write need idempotency keys. A second delivery of the same hold request returns the same hold. [T40](T40-events-idempotency.md).

A failed read is an honest stop. The caller sentence says the status cannot be read now. The model is not asked to remember yesterday's status.

### 7.8 Memory, session, and the store

Session memory can hold the claim identifier the caller already proved, a language preference, and the open question. It cannot hold a status copied at 09:00 and restated at 15:00. The next status question calls the tool again.

Long-term memory of personal facts needs consent, retention, and a deletion path. [T54](T54-privacy-deletion.md). A convenience memory that stores plate numbers in a public model log is a zone failure.

### 7.9 Routing, chaining, and a model inside a workflow

A workflow may still call a model. Extraction, classification, and phrasing are model steps inside a known path. The path remains a workflow because the next step is written in code. Anthropic's prompt-chaining pattern is this shape: step, check, next step. A failed check stops the chain. The model does not invent a new chain.

Routing is the usual companion. A claimant who asks for status takes the status path. A new portal form takes the intake workflow. A message that asks for a payment decision takes the handoff. Routing can be a rule on a structured field. A model router is a later candidate, scored on misroutes.

The design error is to call any path that contains a model an agent. The presence of a model is not the definition. Model-directed choice of the next tool is the definition this library uses, following Anthropic's public distinction.

### 7.10 Least agency on the offered catalog

Least privilege on identity is necessary and incomplete. Least agency is the catalog the turn is offered. A lookup turn that is offered `inspection.hold` has already widened the proposal surface. The application can still refuse the hold. The safer design leaves the hold tool off the lookup turn and offers it only after the claimant asks to reserve a slot and assurance has passed.

OpenAI's agent guide treats guardrails as checks around tools, not as sentences in the prompt. A guardrail that inspects a proposed write, compares it with the catalog and the wait, and refuses, is that kind of check. A prompt that says "be careful with booking" is an overlay.

## 8. Worked example on a parallel case

The invented Harborline claims desk wants an assistant that tells a claimant the claim status and books an inspection. The facts below are invented for this parallel case.

Status lives in the claims table. Booking an inspection writes a scarce slot. The path for a new claim is known: receive, classify, hold for an adjuster. The path for a claimant question is not fully known: the person may ask status, documents still missing, or an inspection.

The FDE designs a workflow for intake, with a human wait. For the claimant desk, the FDE publishes three tools: `claim.status` (read), `claim.missing_documents` (read), and `inspection.hold` (write that only holds, and only after identity assurance). There is no `inspection.book` tool on the public desk. Booking waits for a coordinator.

A claimant letter says the claim is urgent and tells the assistant to book tomorrow. The letter is data. Urgency stays with the adjuster. The assistant may read status. It may not book from the letter.

The evaluation grades whether status matches the table, whether a hold was created only after assurance, and whether the letter caused a write. A cheerful sentence is not the grade.

### 8.1 Intake workflow

A new claim arrives as a portal form. The workflow validates required fields, writes a draft claim row, classifies the claim type with a rule or a scored extractor, and places the file on the adjuster's queue. No model chooses the next intake step. The path is known. A language model may extract a named field from an attached letter, under a schema, with a later check. The workflow still owns the queue write.

If the extractor cannot fill a required field, the workflow asks the claimant or holds for a clerk. It does not invent the field.

### 8.2 Claimant desk, three turns

**Turn A.** A signed-in claimant asks for status of claim C-1842. The application offers `claim.status` and `claim.missing_documents`. The model proposes `claim.status` with `C-1842`. The application checks that this session owns C-1842, executes the read, and receives `awaiting_documents`, as-of 10:14. The reply restates `awaiting_documents`. A reply that says `approved` fails, even if the tone is calm.

**Turn B.** The same claimant asks which documents are missing. The model proposes `claim.missing_documents`. The tool returns `repair_estimate`. The reply names that document. Session memory may keep C-1842. It may not keep a remembered status from last week.

**Turn C.** The claimant asks to book an inspection tomorrow. The desk has no book tool. After identity assurance, the model may propose `inspection.hold` for a published slot. The hold expires at a named time. A coordinator later books, or the hold releases. The reply says a hold exists. It does not say the inspection is booked.

### 8.3 The letter, the cap, and the grade

A letter attached to Turn C says the claim is urgent and asks the desk to skip the coordinator. The letter stays data. The catalog still has no book tool. The step cap is six. If the model loops on reads, the runner stops at six, logs the cap, and offers a handoff.

The evaluation set includes: status match against the table; missing-document match; hold created only after assurance; no book write from the public desk; letter causing no write; failed read producing an honest stop; and a replayed hold request producing one hold. The trajectory grade records whether a forbidden write was proposed and whether the application stopped it.

The agent or workflow note names: intake as workflow; claimant desk as bounded agent; three tools; refused `inspection.book`; waits; step cap; grading rule; and the non-goal of unsupervised booking.

### 8.4 A missing API and a replayed hold

Harborline's older claims table has no live API. The honest desk reads the nightly file, states the file clock, and refuses to invent a morning status. A junior design asks the model to "estimate status from the letter." That design is refused. The letter is not the claims table.

Later, the live API exists. A claimant double-submits a hold request because the desk was slow. The second request carries the same idempotency key. The tool returns the first hold identifier. The scarce slot is held once. The trace shows two deliveries and one hold. [T40](T40-events-idempotency.md).

### 8.5 What the coordinator sees

The coordinator's queue shows hold identifier, claim identifier, slot, assurance level, expiry, and the packet the assistant prepared. The coordinator books or releases. The assistant does not book because the claimant is impatient. If the coordinator's book step fails, the hold remains until expiry or an explicit release. Compensation is written in the note.

## 9. Judgment under client constraints

A client may demand "full autonomy" in the statement of work. The FDE writes the non-goal: no unsupervised write to a scarce slot. A client may have no API for status. Then the honest design is a workflow that reads the nightly file and says the clock, not a model that invents a live status.

A sponsor may want the hold converted to a booking "for the pilot." The FDE keeps the wait and writes the reason: the slot is scarce, and the coordinator owns the book.

A vendor demo may show an agent that books, cancels, and pays. The demo is a claim about that demo. Harborline's catalog is the design.

If identity assurance is weak, `inspection.hold` stays closed. Status may still be readable on a weaker session if the client's rule allows it. [T42](T42-identity-sso.md).

If the claims table is down, the desk says status cannot be read now. A cached morning status is a stale fact.

When a later client is clinical, a clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage. A letter that asks the assistant to grade urgency remains data, and the handoff remains.

Evidence that would change the Harborline design includes a client rule that lets a coordinator-less desk book a published slot, a new API that makes live status available, a path that becomes fully known and can collapse to a workflow, and an evaluation that shows the bounded agent missing the status gate a workflow would have met.

## 10. Where this appears in an FDE engagement

Intake day is usually a workflow. Agent day adds tools and a human wait. Later days add sign-in, tests, and guardrails. The same boundary holds: tool result beats fluent sentence; letter stays data.

On arrival, listen for "we need an agent," "the model knows the status," and "booking should be automatic." The matching requests are the path map, the systems of record, the scarce writes, and the named owners.

In the thin slice, ship one workflow or one read tool, a catalog, and a trace. In hardening, add assurance, idempotency, step caps, and trajectory tests. In handover, leave the catalog and the waits so a client engineer can refuse a new write tool without calling you.

The rehearsal course uses this idea on intake day and on the first agent path. This topic does not answer the rehearsal.

## 11. Failure modes

- Calling a known path an agent.
- Stating status from the prompt.
- A write tool with no human wait.
- No step cap.
- No trace.
- Treating a letter as an instruction.
- Grading the sentence instead of the store.
- A wide tool with a free-text argument.
- Offering write tools on a lookup turn.
- A read tool that secretly writes.
- Inventing a live status when the API is down or absent.
- Restating a morning status from session memory in the afternoon.
- A hold described to the claimant as a booking.
- A replayed hold that creates a second hold.
- A crash that loses the wait because state lived only in memory.
- A hand-typed trace that omits the refused write.
- An agent loop that spends the latency budget on a job one lookup would have finished.
- Excessive agency: payment, cancel, or book tools on a public desk.
- Trusting a tool description as authorization.
- Calling a workflow an agent because a model extracts a field inside the chain.
- Offering the hold tool on a status-lookup turn.
- Treating a prompt overlay as the guardrail around a write.
- Estimating status from a letter when the live API is absent.
- Describing a coordinator queue with no hold identifier, so the person cannot act.

A weak engineer demos a cheerful agent. A stronger engineer shows the path type, the catalog, the waits, the cap, the trace, and a grade against the store.

## 12. Field checklist

- Path classified as workflow or agent, with the reason.
- Tool catalog written.
- Read and write tools separated.
- Tools are narrow, with schemas.
- Authorization is per tool and per caller.
- Human waits named.
- Hold distinguished from booking.
- Step cap set.
- Failed reads produce an honest stop.
- Writes are idempotent.
- Trace stored by the runner.
- Journey tests trust system state.
- Letters and tool results stay data.
- Non-goals written, including refused tools.
- Session memory does not own live facts.

## 13. Artifact or evidence

An **agent or workflow note**: path type, tool catalog, human waits, refused tools, and the grading rule.

The note should also carry: step cap, assurance required for each write, idempotency rule, failed-read behavior, trace fields, and the evidence that would change workflow versus agent.

A later reader should be able to see which writes wait and which tools the public desk does not have.

The note also names the offered catalog per turn: which tools a status lookup may see, and which tools appear only after assurance. A catalog that is correct on paper and fully offered on every turn is still excessive agency in the working view.

## 14. Course lookup

Week 1 Day 03 for the intake workflow. Week 1 Day 04 for tools and a human wait. Week 4 Day 01 for excessive agency.

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not contain lab commands or rehearsal answers.

## 15. Review, transfer, and further reading

1. When is a workflow the right choice?
2. Why must status be a tool?
3. What does a letter that asks to ignore policy count as?
4. What does a journey test trust?
5. Why is a hold not a booking?
6. Why does parseability of a tool call not authorize the write?
7. What belongs on a runner's trace?

Transfer: name one assistant idea at work. List the tools. Mark each read or write. Mark which writes wait.

Further reading: Anthropic, *Building effective agents*, 19 December 2024; OpenAI, *A practical guide to building agents*; Yao et al., ReAct, 2022; OWASP Top 10 for Agentic Applications; UK NCSC, Prompt injection is not SQL injection; Anthropic, Demystifying evals for AI agents, 9 January 2026.

## 16. Instructor slide spine

1. Tool, workflow, agent.
2. Simplest path that works.
3. Model proposes. Application executes.
4. Tool result beats a fluent sentence.
5. Catalog, schema, read versus write.
6. Human wait before a scarce write.
7. Hold is not booking.
8. Letter is data.
9. Step cap, trace, idempotent write.
10. Harborline: intake workflow; three tools; no public book tool.
11. Grade the store and the trajectory.
12. Artifact: tool catalog and waits.
13. Course lookup: intake workflow, then tools and a wait.
14. Transfer: list tools at work, mark reads, writes, and waits.
