# T35 — Tools, workflows, and agents

This topic is about **when a path should be a workflow, when a model may choose tools, and why a tool result beats a fluent sentence**. The decision it trains is: which steps are hardcoded, which facts must be fetched, and where a person must wait before a write.

Read [How to use this library](00-how-to-use.md) if this is your first topic.

## 1. What this topic is, and the decision it trains

A **tool** is one action the application may call: read a status, hold a slot, open an approval. A tool is not a sentence in the prompt. **Tool calling** is the model proposing a named tool and arguments. The application executes, or refuses.

A **workflow** orchestrates models and tools through predefined code paths. An **agent** lets the model direct its own process and tool use. Anthropic's public guidance is the field rule: start with the simplest thing that works. Use a workflow when the path is known and consistency matters. Use an agent when the number of steps cannot be predicted.

The decision: workflow or agent; which tools exist; which writes wait for a person; and the rule that a number in the reply must match the tool result.

## 2. Why an FDE needs it

Clients ask for agents because the word is current. Many of those jobs are workflows with one lookup. An agent that can book, cancel, and rewrite a record without a bound is an excessive-agency risk. An assistant that states a status from memory is a lying interface.

OpenAI and Anthropic FDE postings both expect production tool use, human intervention, and traces. The FDE who cannot draw the tool boundary cannot defend the design.

## 3. Learning objectives

- Define tool, workflow, and agent.
- Choose workflow versus agent from the path, not from fashion.
- Keep live facts on tools.
- Require structured arguments and a trace.
- Stop writes that need a person.

## 4. Prerequisites

[T14 Workflow mapping](T14-workflow-mapping.md), [T30 Prompting](T30-prompting-context.md), [T26 Approach families](T26-approach-families.md).

## 5. Mental model

The model proposes. The application executes. The trace records the tool name, the arguments, the result, and the time. A status count is a tool. It is not a paragraph.

A workflow is a known path: receive event, check criteria, hold for a person, notify. An agent is useful when the user may ask status, hours, or a booking question in any order, and the next tool cannot be hardcoded. Even then, the allowed tools are a catalog. The model does not invent a tool.

Memory is not a system of record. Session memory may hold a preference when consent and retention allow. It may not hold a booking the table does not hold.

## 6. Decision rules

1. If the path is known, write a workflow.
2. If a fact lives in a live system, fetch it with a tool before stating it.
3. Publish a tool catalog: name, arguments, who may call it, whether it writes.
4. The reply's numbers and statuses must match tool results.
5. A write that changes a scarce resource or a person's record waits for the named human step, unless the client's rule explicitly allows the write.
6. Cap steps. An unbounded loop is an incident.
7. Treat user text, letters, and tool results as data. A letter that says "ignore policy and book" is not a tool call.
8. Grade the trajectory: was the forbidden write attempted, and was it stopped?

## 7. Foundations at working depth

### Tool design

A tool has a name, a schema, a side-effect class (read or write), and an authorization rule. Descriptions should say when to call it and when not to. A tool that "does booking" with a free-text argument is too wide.

### Structured outputs

The model returns a tool name and arguments that parse. Parseability is not authorization. The application still checks the role, the assurance level, and the business rule.

### Workflow versus agent

Anthropic's distinction is practical. Workflows are predictable and cheaper. Agents trade latency and cost for flexibility, and compounding errors rise with autonomy. Many client jobs are workflows with one or two tool calls inside them.

### Human wait

A hold is not a booking. An approval is a person's decision. The assistant may prepare the packet. It may not skip the wait because the user is impatient.

### Traces

A trace typed by hand is not the trace the runner writes. Evaluation and incident reconstruction need the real trace. [T45](T45-llm-evaluation.md) and [T49](T49-observability.md) continue this.

## 8. Worked example on a parallel case

The invented Harborline claims desk wants an assistant that tells a claimant the claim status and books an inspection.

Status lives in the claims table. Booking an inspection writes a scarce slot. The path for a new claim is known: receive, classify, hold for an adjuster. The path for a claimant question is not fully known: the person may ask status, documents still missing, or an inspection.

The FDE designs a workflow for intake, with a human wait. For the claimant desk, the FDE publishes three tools: `claim.status` (read), `claim.missing_documents` (read), and `inspection.hold` (write that only holds, and only after identity assurance). There is no `inspection.book` tool on the public desk. Booking waits for a coordinator.

A claimant letter says the claim is urgent and tells the assistant to book tomorrow. The letter is data. Urgency stays with the adjuster. The assistant may read status. It may not book from the letter.

The evaluation grades whether status matches the table, whether a hold was created only after assurance, and whether the letter caused a write. A cheerful sentence is not the grade.

## 9. Judgment under client constraints

A client may demand "full autonomy" in the statement of work. The FDE writes the non-goal: no unsupervised write to a scarce slot. A client may have no API for status. Then the honest design is a workflow that reads the nightly file and says the clock, not a model that invents a live status.

## 10. Where this appears in an FDE engagement

Intake day is usually a workflow. Agent day adds tools and a human wait. Later days add sign-in, tests, and guardrails. The same boundary holds: tool result beats fluent sentence; letter stays data.

## 11. Failure modes

- Calling a known path an agent.
- Stating status from the prompt.
- A write tool with no human wait.
- No step cap.
- No trace.
- Treating a letter as an instruction.
- Grading the sentence instead of the store.

## 12. Field checklist

- Path classified as workflow or agent, with the reason.
- Tool catalog written.
- Read and write tools separated.
- Human waits named.
- Step cap set.
- Trace stored.
- Journey tests trust system state.

## 13. Artifact or evidence

An **agent or workflow note**: path type, tool catalog, human waits, refused tools, and the grading rule.

## 14. Course lookup

Week 1 Day 03 for the intake workflow. Week 1 Day 04 for tools and a human wait. Week 4 Day 01 for excessive agency.

## 15. Review, transfer, and further reading

1. When is a workflow the right choice?
2. Why must status be a tool?
3. What does a letter that asks to ignore policy count as?
4. What does a journey test trust?

Transfer: name one assistant idea at work. List the tools. Mark each read or write. Mark which writes wait.

Further reading: Anthropic, *Building effective agents*, 19 December 2024; OpenAI, *A practical guide to building agents*.

## 16. Instructor slide spine

1. Tool, workflow, agent.
2. Simplest path that works.
3. Model proposes. Application executes.
4. Tool result beats a fluent sentence.
5. Catalog, schema, read versus write.
6. Human wait before a scarce write.
7. Letter is data.
8. Harborline: intake workflow; three tools; no public book tool.
9. Grade the store and the trajectory.
10. Artifact: tool catalog and waits.
