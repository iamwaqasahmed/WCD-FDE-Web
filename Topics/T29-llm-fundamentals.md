# T29 — Large language model fundamentals

This topic is about **what a large language model is, and what it is not**, when an FDE has to defend a design to a client. The decision it trains is: whether a language model belongs in this step at all, which model class fits the latency and cost budget, and what evidence would change that choice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **large language model**, or LLM, is a model trained to predict the next token in a sequence. A **token** is a chunk of text the model reads and writes: a word, a word piece, or a punctuation mark, depending on the tokenizer. The model does not look up a stored answer. It produces a continuation that is statistically likely given the tokens already in view.

A **context window** is the maximum number of tokens the model can attend to in one call. Text that does not fit is absent. Pasting a whole policy manual into a prompt is not a retrieval system. It is a hope that the window is large enough and that the relevant clause will be noticed.

**Generation** is next-token prediction repeated until a stop condition. The output can be fluent and still be false. **Hallucination**, in field language, is a fluent statement that is not supported by a tool result, a retrieved span, a table, or a measurement the engineer holds. The word is useful only if the engineer then names the missing support.

The decision this topic trains has four parts.

What to do. Name the job. Ask whether the fact already lives in a table, a document, a live record, or a time series. If a language model is still required, choose a model class against a latency budget, a cost budget, a residency rule, and an evaluation set. Keep a prompt baseline. Measure.

What to refuse. Refuse a language model as the first tool when a query, a rule, or a workflow can clear the gate. Refuse a model choice made from a vendor slide. Refuse a context window used as a substitute for retrieval. Refuse a fluent sentence treated as a booking, a status, or a citation.

What evidence would change the decision. A measured baseline that already clears the gate. A residency ruling that forbids the public model. A latency budget the chosen model cannot meet. An evaluation that shows the cheaper model is enough.

What a weak engineer does instead. The weak engineer starts with the largest public model, pastes the client's documents into the prompt, and treats a confident paragraph as the system of record.

## 2. Why an FDE needs it

Clients arrive with a product sentence: a desk, a copilot, an assistant. The FDE has to explain, in ordinary language, why a model can write a plausible status and still be the wrong owner of the status. OpenAI's public FDE writing names the **deployment gap**: a model can look capable on a benchmark while the client's work still cannot use it. Closing that gap starts with an honest account of what the model does.

Job postings in 2026 ask for LLM experience. They also ask for production judgment. An FDE who cannot explain tokens, context, hallucination, latency, and cost cannot defend a design to a security team or a finance owner.

This topic does not teach model training. An FDE rarely trains a foundation model. The FDE chooses, prompts, retrieves, tools, evaluates, and serves.

## 3. Learning objectives

After this topic, the reader can:

- Define token, context window, generation, and hallucination in working language.
- Separate a language-model step from a query, a rule, a retrieval, and a tool call.
- Choose a model class against latency, cost, residency, and an evaluation set.
- Explain why a fluent sentence is not evidence.
- Write a short model-choice note a later reader can defend.

## 4. Prerequisites

Read [T26 Approach families](T26-approach-families.md) so that a language model stays a later candidate. [T04 Outcome ownership](T04-outcome-metrics.md) supplies the metric the model must serve. [T12 Coding assistants](T12-coding-assistants.md) covers what may enter a prompt.

## 5. Mental model

Treat the model as a **probabilistic writer** sitting behind an application. The application owns identity, authorization, tools, retrieval, logging, and the business rule. The model proposes text or a structured object. The application decides whether that proposal may be shown or executed.

Three levers change model behavior, in the order Chip Huyen and OpenAI's accuracy guides both emphasize:

1. **Prompt and evaluation.** Change the instruction and the test set first.
2. **Context.** Give the model the facts it lacks, through retrieval or a tool, rather than hoping the weights remember a circular that changed last week.
3. **Model.** Change the model class, or adapt weights, only after the first two levers have been measured.

A larger model is not automatically the right model. A smaller local model can win on residency, latency, and cost when the job is form, classification, or a narrow extraction. A public model can win on a hard reasoning step over public content. The choice is a measured trade, not a brand preference.

## 6. Decision rules

1. If the fact lives in a table, start with a query.
2. If the job is a named field in text, start with extraction and a schema.
3. If the answer is a document that can change, retrieve and cite. Do not paste the corpus into the prompt.
4. If the fact lives in a live system, call a tool. The number in the reply must match the tool result.
5. If a language model is still required, start with a prompt and an evaluation set.
6. Choose the smallest model that clears the measured gate inside the latency, cost, and residency rules.
7. Name the model version. A silent vendor upgrade is a change.
8. Keep identifying fields out of a public model. The prompt is not the only copy: logs, traces, and vendor telemetry count.

## 7. Foundations at working depth

### Tokens and cost

Vendors price by tokens in and tokens out. A long system prompt paid on every turn is an operating cost. A retrieved span that is longer than the question is often still cheaper than a wrong answer, but it is not free. Estimate tokens per completed task before build. Measure them after.

### Context window

The window holds the system instruction, the conversation, the retrieved spans, and the tool results. When the window fills, older turns drop or must be compacted. Compaction is a design choice: keep the decision, the open question, and the tool facts; drop the courtesy. A long conversation that silently drops the approval rule is a safety failure.

### Why hallucination happens

The model is rewarded for likely continuations, not for consulting the client's system of record. If the status lives in a booking system, the model must not be asked to remember it. If the hours live in a circular, the model must not be asked to recall last month's hours. Grounding is an architecture choice.

### Latency

A user-facing turn has a budget. Retrieval, tool calls, and generation all spend it. A batch job can wait. A live desk cannot. Cold start on a newly scaled replica spends the budget before the first token. [T66](T66-model-serving.md) carries the serving machinery.

### Model choice

Compare models on the client's evaluation set, not on a public leaderboard alone. A leaderboard score is a claim about that benchmark. Record: model name, version, zone, price, latency on the client's hardware or endpoint, and the score on the held-out slice.

### Structured output

A schema makes the reply parseable. It does not make the reply true, authorized, or compliant with a business rule the schema cannot express. [T30](T30-prompting-context.md) carries that distinction.

## 8. Worked example on a parallel case

The invented Qasr Port Authority wants "an AI desk that tells every driver when to arrive." The digital lead pastes a vendor figure: 70 percent containment on a national logistics pilot.

The FDE writes the figure as a claim about that pilot. Qasr has not measured containment. The floor's nouns are slot, truck, driver, gate, and queue. The system of record for a slot is the gate booking table. The system of record for a queue is the gate log.

A junior engineer proposes the largest public model, with the last ninety days of gate logs pasted into the prompt.

The FDE refuses that design.

- A driver's booked slot is a query against the booking table. A language model is the wrong owner of that fact.
- "When should I arrive" depends on queue time, which is a forecast or a live measurement, not a paragraph.
- Ninety days of logs will not fit a context window reliably, and the logs contain plate numbers. Those fields stay in the private zone.
- Containment on a national pilot is not Qasr's baseline.

The thin slice that remains for a language model, if any, is narrower: turn a structured status into a short bilingual sentence after the tool has returned the slot. The evaluation set is twenty real driver questions with known tool answers. The model is scored on whether the sentence matches the tool result, not on whether it sounds helpful.

The model-choice note names a small local model for that sentence step, a public model only for public port notices, and a refusal to let either model invent a slot.

## 9. Judgment under client constraints

A client may already have bought a public model contract. The contract does not override residency. A client may want one model for every step. One model is simpler to operate and can still be the wrong model for a private extraction step.

A security reviewer will ask where prompts go, how long they are kept, and whether the vendor trains on them. Those are three facts. The client's assistant-use rule is a fourth. [T12](T12-coding-assistants.md) and [T43](T43-hybrid-environments.md) carry the handling.

If the evaluation set is empty, the honest statement is that the model has not been shown to do the job. A demo on three friendly questions is not that evidence.

## 10. Where this appears in an FDE engagement

On arrival, the FDE hears a product sentence and unpacks the jobs. On measurement day, the FDE matches each job to a family and treats a language model as a later candidate. On the first agent day, the FDE keeps status on a tool. On adaptation day, the FDE asks whether leftover failures are form or missing facts. On serving day, the FDE names the model hash and the zone.

The rehearsal course uses this idea throughout. This topic does not answer the rehearsal. It supplies the mental model the rehearsal assumes.

## 11. Failure modes

- Starting with a language model because the sponsor named one.
- Pasting a corpus into the prompt and calling it retrieval.
- Treating a fluent status as the booking table.
- Choosing a model from a leaderboard with no client evaluation set.
- Ignoring tokens, latency, and residency until the invoice or the security review arrives.
- Letting a silent model-version change ship without a regression run.
- Sending identifying fields to a public model because the prompt "needed context."

## 12. Field checklist

- The job is named, with the system of record.
- A cheaper family was considered and either used or refused with a reason.
- Token, latency, and cost budgets are written.
- The model name, version, and zone are written.
- Identifying fields are mapped. Public-model use is limited to content the client has classed as public.
- An evaluation set exists, or the absence is named as an open gate.
- The prompt baseline is the rival any heavier adaptation must beat.

## 13. Artifact or evidence

The learner should be able to produce a **model-choice note**:

- Job and system of record
- Why a language model is or is not required
- Model name, version, zone
- Latency and cost budget
- Evaluation set and current score, or the statement that none exists yet
- Refused alternatives
- What evidence would change the choice

## 14. Course lookup

Open this topic on Week 1 Day 02, when families are chosen, and on Week 1 Day 04, when a patient-facing path uses a model beside tools. It remains useful on Week 3 Day 02 and Week 4 Day 03.

## 15. Review, transfer, and further reading

1. What does a language model actually do on each call?
2. Why is a context window not a retrieval system?
3. What is the difference between a fluent sentence and a supported sentence?
4. Which three levers should be tried, and in what order?
5. What belongs in a model-choice note?

Transfer: name one job in your own organization where a language model is currently proposed. Name the system of record. Name the cheaper family you would try first.

Further reading: Chip Huyen, *AI Engineering*; OpenAI, Optimizing LLM accuracy; Google, Rules of Machine Learning; OpenAI, *What FDE means at OpenAI*, 22 October 2026.

## 16. Instructor slide spine

1. A language model predicts the next token. It does not look up the client's record.
2. Token, context window, generation, hallucination.
3. The application owns identity, tools, and the business rule.
4. Three levers: prompt and evals, context, then model.
5. A fluent sentence is not a booking, a status, or a citation.
6. Choose the smallest model that clears the measured gate.
7. Latency, cost, and residency are part of the choice.
8. Qasr: slot is a query; queue is a measurement; the model may only phrase a tool result.
9. Refuse: corpus in the prompt, leaderboard choice, identifying fields on a public model.
10. Artifact: model-choice note.
11. Course lookup: family choice, then the first agent path.
12. Transfer: one job at home, system of record, cheaper family first.
