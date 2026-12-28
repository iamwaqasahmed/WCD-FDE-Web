# T29 — Large language model fundamentals

This topic is about **what a large language model is, and what it is not**, when an FDE has to defend a design to a client. The decision it trains is: whether a language model belongs in this step at all, which model class fits the latency and cost budget, and what evidence would change that choice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **large language model**, or LLM, is a model trained to predict the next token in a sequence. A **token** is a chunk of text the model reads and writes: a word, a word piece, or a punctuation mark, depending on the tokenizer. The model does not look up a stored answer. It produces a continuation that is statistically likely given the tokens already in view.

A **context window** is the maximum number of tokens the model can attend to in one call. Text that does not fit is absent. Pasting a whole policy manual into a prompt is a hope that the window is large enough and that the relevant clause will be noticed. A retrieval system is a different design: the application finds the span, binds it, and only then asks the model to write.

**Generation** is next-token prediction repeated until a stop condition. The output can be fluent and still be false. **Hallucination**, in field language, is a fluent statement that is not supported by a tool result, a retrieved span, a table, or a measurement the engineer holds. The word is useful only if the engineer then names the missing support.

The decision this topic trains has four parts.

What to do. Name the job. Ask whether the fact already lives in a table, a document, a live record, or a time series. If a language model is still required, choose a model class against a latency budget, a cost budget, a residency rule, and an evaluation set. Keep a prompt baseline. Measure.

What to refuse. Refuse a language model as the first tool when a query, a rule, or a workflow can clear the gate. Refuse a model choice made from a vendor slide. Refuse a context window used as a substitute for retrieval. Refuse a fluent sentence treated as a booking, a status, or a citation.

What evidence would change the decision. A measured baseline that already clears the gate. A residency ruling that forbids the public model. A latency budget the chosen model cannot meet. An evaluation that shows the cheaper model is enough.

What a weak engineer does instead. The weak engineer starts with the largest public model, pastes the client's documents into the prompt, and treats a confident paragraph as the system of record.

## 2. Why an FDE needs it

Clients arrive with a product sentence: a desk, a copilot, an assistant. The FDE has to explain, in ordinary language, why a model can write a plausible status and still be the wrong owner of the status. OpenAI's public FDE writing names the **deployment gap**: a model can look capable on a benchmark while the client's work still cannot use it. Closing that gap starts with an honest account of what the model does.

Job postings in 2026 ask for LLM experience. They also ask for production judgment. An FDE who cannot explain tokens, context, hallucination, latency, and cost cannot defend a design to a security team or a finance owner.

This topic does not teach model training. An FDE rarely trains a foundation model. The FDE chooses, prompts, retrieves, tools, evaluates, and serves. Adaptation of leftover form is a later topic, after a prompt baseline. [T31](T31-prompt-retrieve-adapt.md) and [T34](T34-lora-model-register.md) carry that later decision.

A security reviewer will ask where the tokens go. A finance owner will ask what a completed task costs. An operations owner will ask what happens when the vendor silently changes the model. Those three questions sit on this topic. The answers are architectural: zone, token budget, named version, and a regression run.

## 3. Learning objectives

After this topic, the reader can:

- Define token, context window, generation, and hallucination in working language.
- Separate a language-model step from a query, a rule, a retrieval, and a tool call.
- Choose a model class against latency, cost, residency, and an evaluation set.
- Explain why a fluent sentence is not evidence.
- Describe prefill, decode, sampling, and a knowledge cutoff at working depth.
- Estimate tokens per completed task before build, and measure them after.
- Write a short model-choice note a later reader can defend.

## 4. Prerequisites

Read [T26 Approach families](T26-approach-families.md) so that a language model stays a later candidate. [T04 Outcome ownership](T04-outcome-metrics.md) supplies the metric the model must serve. [T12 Coding assistants](T12-coding-assistants.md) covers what may enter a prompt.

Useful neighbors: [T16](T16-baselines-measurement.md) for the baseline a heavier model must beat, [T19](T19-systems-of-record.md) for the store that owns the fact, [T30](T30-prompting-context.md) for the working view and the schema, [T43](T43-hybrid-environments.md) for zone and copies, [T51](T51-cost-capacity.md) for commercial timing, and [T66](T66-model-serving.md) for serving machinery.

Course words keep the course meanings. A **claim** is their sentence. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **baseline** is the simple score a heavier method has to beat. A **zone** is a place a system can run. A document is **in force** when its status, dates, and site make it the rule today.

## 5. Mental model

Treat the model as a **probabilistic writer** sitting behind an application. The application owns identity, authorization, tools, retrieval, logging, and the business rule. The model proposes text or a structured object. The application decides whether that proposal may be shown or executed.

Hold five objects.

The **tokenizer** turns text into tokens and tokens back into text. The same sentence can cost different token counts on two vendors, and on one vendor after a tokenizer change. Arabic, English, digits, and punctuation do not share one cost.

The **context window** is the working view of one call. It holds the system instruction, the conversation, the retrieved spans, and the tool results. Tokens outside the window are absent. Tokens inside the window are not equally used. Liu and colleagues, *Lost in the Middle*, 2023, showed that models use the middle of a long context less reliably. https://arxiv.org/abs/2307.03172

The **weights** are the trained parameters. They hold statistical regularities from pretraining, and from any later adaptation. They do not hold this morning's booking table. A **knowledge cutoff** is the date after which the pretraining corpus stopped. A circular issued after that date is absent from the weights unless the application supplies it.

The **sampler** turns a probability distribution over the next token into one chosen token. Temperature, top-p, and a seed change how varied the continuations are. Two calls with the same prompt can still differ. A fluent sample is one continuation, not a lookup.

The **application** sits around the writer. It fetches live facts, retrieves documents the asker may see, checks authorization, logs the call, and compares the proposal with the store. The model never becomes the system of record by writing a confident sentence.

Three levers change model behavior, in the order Chip Huyen and OpenAI's accuracy guides both emphasize:

1. **Prompt and evaluation.** Change the instruction and the test set first.
2. **Context.** Give the model the facts it lacks, through retrieval or a tool, rather than hoping the weights remember a circular that changed last week.
3. **Model.** Change the model class, or adapt weights, only after the first two levers have been measured.

A larger model is not automatically the right model. A smaller local model can win on residency, latency, and cost when the job is form, classification, or a narrow extraction. A public model can win on a hard reasoning step over public content. The choice is a measured trade, not a brand preference.

The mental model in one sentence: the model writes a likely continuation from the tokens in view; the application owns the fact, the permission, and the decision to show or execute.

## 6. Decision rules

1. If the fact lives in a table, start with a query.
2. If the job is a named field in text, start with extraction and a schema.
3. If the answer is a document that can change, retrieve and cite. Do not paste the corpus into the prompt.
4. If the fact lives in a live system, call a tool. The number in the reply must match the tool result.
5. If a language model is still required, start with a prompt and an evaluation set.
6. Choose the smallest model that clears the measured gate inside the latency, cost, and residency rules.
7. Name the model version. A silent vendor upgrade is a change.
8. Keep identifying fields out of a public model. The prompt is not the only copy: logs, traces, and vendor telemetry count.
9. Treat a knowledge cutoff as a reason to retrieve. A circular issued after the cutoff is a context job.
10. Pin sampling for evaluation. A scored slice uses a named temperature, and often a low temperature, so a later run can be compared.
11. Separate a user-facing turn from a batch job. The live desk has a first-token budget. The overnight report can wait.
12. Write what would change the choice: a cheaper model that later clears the gate, a residency ruling, a latency miss, or an empty evaluation set.

## 7. Foundations at working depth

### 7.1 Tokens and cost

A tokenizer maps text to integers the model can consume. Byte-pair encoding, described by Sennrich, Haddow, and Birch in 2016, is a common family: frequent character pairs merge until a vocabulary is filled. https://arxiv.org/abs/1508.07909 The FDE does not need to implement a tokenizer. The FDE needs to know that token count is a property of the tokenizer, the language, and the text, and that vendors price by tokens in and tokens out.

A long system prompt paid on every turn is an operating cost. A retrieved span that is longer than the question is often still cheaper than a wrong answer, but it is not free. Estimate tokens per completed task before build. Measure them after. Include the instruction, the tool descriptions, the retrieved spans, the conversation, and the output. A bilingual desk often spends more tokens on Arabic than a naive English estimate assumed. Measure on the client's languages.

Prompt caching, covered in [T30](T30-prompting-context.md), can reduce the cost of a stable prefix. A cache hit is a performance fact. The later check still compares the reply with the store. Prices date quickly. Read today's rates from the client's current sheet. [T51](T51-cost-capacity.md) carries procurement timing.

### 7.2 Context window

The window holds the system instruction, the conversation, the retrieved spans, and the tool results. When the window fills, older turns drop or must be compacted. Compaction is a design choice: keep the decision, the open question, and the tool facts; drop the courtesy. A long conversation that silently drops the approval rule is a safety failure.

A large advertised window is a ceiling. It is not a retrieval system. Pasting ninety days of operational logs into the prompt spends the budget, hides the relevant row, and often copies identifying fields into a place the zone forbids. Liu and colleagues' lost-in-the-middle result is the public warning that more tokens in the middle of a long prompt can be used less reliably. The application still has to choose which tokens belong.

On-demand loading is the usual repair. Keep identifiers in the window. Fetch the needed span or the live row when the turn needs it. [T30](T30-prompting-context.md) carries the budget, compaction, and cache design.

### 7.3 What generation actually does

Vaswani and colleagues, 2017, described the transformer architecture that most current language models use: attention over the tokens in view, then a prediction of the next token. https://arxiv.org/abs/1706.03762 The FDE does not need to derive the attention equations. The FDE needs the operational picture. On each step the model scores a distribution over the vocabulary. The sampler picks one token. The chosen token is appended. The process repeats until a stop token, a length cap, or an application stop.

**Prefill** reads the input tokens and builds the internal state. **Decode** emits output tokens one after another. Prefill cost grows with the input. Decode cost grows with the output and with how many concurrent requests share the serving pool. A long pasted corpus spends prefill before the first useful output token. [T66](T66-model-serving.md) carries batching, cold start, and the serving pool.

**Temperature** scales the distribution. A low temperature concentrates on the most likely tokens. A higher temperature admits less likely tokens and more variation. **Top-p**, or nucleus sampling, keeps the smallest set of tokens whose probabilities sum to p. Holtzman and colleagues, 2020, described nucleus sampling as a way to avoid degenerate repetition while still allowing variation. https://arxiv.org/abs/1904.09751 For a status sentence that must match a tool result, a low temperature is the usual evaluation setting. For a draft that a person will edit, a modest temperature can be acceptable. The setting is named in the model-choice note.

Non-determinism remains even at a named temperature, unless the platform also pins a seed and the serving stack is deterministic. Evaluation therefore uses a held-out slice, a named model version, and a named sampling setting. A demo on three friendly questions is a different object.

### 7.4 Why hallucination happens

The model is rewarded for likely continuations, not for consulting the client's system of record. If the status lives in a booking system, the model must not be asked to remember it. If the hours live in a circular, the model must not be asked to recall last month's hours. Grounding is an architecture choice.

Ji and colleagues, 2023, surveyed hallucination in natural language generation and separated intrinsic hallucination, which contradicts the source, from extrinsic hallucination, which adds unsupported content. https://arxiv.org/abs/2202.03629 In field work the useful question is narrower: which support is missing. A status with no tool result is unsupported. A citation with no in-force span is unsupported. A queue time with no measurement or forecast is unsupported.

A knowledge cutoff makes the failure ordinary. The weights can write a plausible hours sentence for a port whose circular changed last week. Fluency is the training objective showing through. The repair is retrieval of the circular in force, or a tool call against the published table. Baking last month's hours into weights stores a changing fact on the wrong clock. [T31](T31-prompt-retrieve-adapt.md) carries that split.

OpenAI's public accuracy guide places missing, stale, or proprietary knowledge on a context axis, and inconsistent format, tone, or instruction-following on a behavior axis. Hallucinated facts are usually a context failure. A house style that remains wrong after the facts are supplied is a behavior failure. Name the class before naming the lever.

### 7.5 Latency

A user-facing turn has a budget. Retrieval, tool calls, and generation all spend it. A batch job can wait. A live desk cannot. Cold start on a newly scaled replica spends the budget before the first token. [T66](T66-model-serving.md) carries the serving machinery.

Time to first token is the wait before the user sees anything. Time to last token is the wait until the sentence is complete. A streaming interface can hide some of the decode wait. It cannot hide a slow tool, a cold replica, or a prefill over a stuffed window. Write both budgets when the desk is live.

A smaller model often wins the latency gate on a narrow sentence step. A larger model may still be required for a hard public reasoning step. Measure on the client's endpoint or hardware. A vendor brochure latency is a claim about that vendor's test.

### 7.6 Model choice

Compare models on the client's evaluation set, not on a public leaderboard alone. A leaderboard score is a claim about that benchmark. Record: model name, version, zone, price, latency on the client's hardware or endpoint, and the score on the held-out slice.

Model classes an FDE actually chooses among:

- A **public hosted model**, used only for content the client has classed as public, inside the contract's retention and training terms.
- A **private hosted model** in a named region or tenant, when the contract and the residency ruling allow it.
- A **local small model** on client hardware, when residency, latency, or cost favor a narrow job.
- A **specialized model** for a narrow task such as embedding, reranking, or classification, which is a different object from the chat model.

Mitchell and colleagues, 2019, proposed **model cards**: a short record of intended use, evaluation, and limitations. https://arxiv.org/abs/1810.03993 A client model-choice note is a local form of that habit. It names the job, the zone, the version, and the score. It does not paste a vendor card as if it were the client's evaluation.

A silent vendor upgrade is a change. Pin the version the evaluation used. When the vendor retires that version, rerun the held-out slice before the new version serves. [T48](T48-deployment-release.md) carries release discipline. [T34](T34-lora-model-register.md) carries the register when an adapter is involved.

### 7.7 Structured output

A schema makes the reply parseable. It does not make the reply true, authorized, or compliant with a business rule the schema cannot express. [T30](T30-prompting-context.md) carries that distinction.

Constrained decoding can force a completed reply to fit a declared shape. The shape can require a status field. The field still has to match the tool result. A parseable invented slot is still an invented slot.

### 7.8 Copies, zone, and untrusted text

The prompt is one copy of the tokens. Logs, traces, caches, evaluation stores, and vendor telemetry are further copies. [T43](T43-hybrid-environments.md) maps those copies. Identifying fields stay in the allowed zone. A public-model path is for content the client has classed as public.

User text, letters, retrieved documents, and tool results are untrusted inputs. The UK National Cyber Security Centre note of 8 December 2025 states that current language models do not enforce a security boundary between instructions and data inside a prompt. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection This topic teaches the defensive consequence: the application still owns authorization, tools, and the business rule. Attack construction stays out. [T53](T53-ai-security.md) carries the security detail.

### 7.9 What a language model is not

A language model is not a database, a booking system, a forecast, a citation engine, or a named professional. It can draft a sentence after those owners have spoken. It can extract a field from a letter when a schema and a later check exist. It can classify a public notice. Those are jobs. Inventing a slot, recalling a queue, or grading urgency are jobs that belong elsewhere.

Google's Rules of Machine Learning still apply at the family level: start with a simple baseline, and add complexity only when the measured gate requires it. https://developers.google.com/machine-learning/guides/rules-of-ml A query that already returns the booked slot is that baseline.

## 8. Worked example on a parallel case

The invented Qasr Port Authority wants "an AI desk that tells every driver when to arrive." The digital lead pastes a vendor figure: 70 percent containment on a national logistics pilot. The figures below are invented teaching figures for this parallel case.

The FDE writes the figure as a claim about that pilot. Qasr has not measured containment. The floor's nouns are slot, truck, driver, gate, and queue. The system of record for a slot is the gate booking table. The system of record for a queue is the gate log. Driver names, plate numbers, and phone numbers are identifying fields. Public port notices are classed as public.

A junior engineer proposes the largest public model, with the last ninety days of gate logs pasted into the prompt.

The FDE refuses that design.

- A driver's booked slot is a query against the booking table. A language model is the wrong owner of that fact.
- "When should I arrive" depends on queue time, which is a forecast or a live measurement, not a paragraph. [T28](T28-forecasting.md) carries the forecast family.
- Ninety days of logs will not fit a context window reliably, and the logs contain plate numbers. Those fields stay in the private zone.
- Containment on a national pilot is not Qasr's baseline.
- The model's knowledge cutoff cannot hold this morning's gate state.

The thin slice that remains for a language model, if any, is narrower: turn a structured status into a short bilingual sentence after the tool has returned the slot. The evaluation set is twenty real driver questions with known tool answers. The model is scored on whether the sentence matches the tool result, not on whether it sounds helpful.

### 8.1 Walk three driver questions

**Question A.** A driver asks, in Arabic, for the booked slot of truck 4418. The application looks up the booking table. The table returns gate 3, 14:30, status confirmed. The language model receives that structured result and writes a short Arabic sentence. The evaluation checks that the sentence names gate 3 and 14:30. A fluent sentence that names gate 2 fails, even if the Arabic is elegant.

**Question B.** A driver asks when to arrive. Arrival depends on current queue time at gate 3. The application reads the gate log or the forecast the operations owner already trusts. The model may phrase the measured wait. The model may not invent a wait from last week's pattern in the weights.

**Question C.** A driver pastes a public port notice and asks what it means. The notice is classed as public. A public model may draft a short explanation, with the notice cited. The reply still leaves slot and queue on the tools.

### 8.2 Token, latency, and zone on the same desk

The FDE estimates tokens for Question A: a short instruction, the tool result, the driver question, and a short bilingual reply. The stuffed-log design would have spent the window on ninety days of identifying rows. The thin slice keeps identifying fields in the private zone. The sentence step can run on a small local model if that model clears the bilingual evaluation. Public notices may use a public model. The model-choice note records both paths.

Latency is measured on Qasr's endpoint. Time to first token includes the booking lookup. A cold replica that misses the desk budget is a serving problem, not a prompt problem. Sampling for the evaluation is pinned at a low temperature so a later regression run can be compared.

### 8.3 The model-choice note

The model-choice note names a small local model for the sentence step, a public model only for public port notices, and a refusal to let either model invent a slot. It records the twenty-question evaluation set, the current score or the statement that scoring has not yet run, the latency budget, the token estimate, the zone map, and the refused alternatives: largest public model, corpus in the prompt, and a leaderboard choice with no Qasr slice.

A later reader can reopen the choice if the small model fails the bilingual slice, if a residency ruling closes the public-notice path, or if a measured query-and-template path already writes an acceptable sentence without a language model.

## 9. Judgment under client constraints

A client may already have bought a public model contract. The contract does not override residency. A client may want one model for every step. One model is simpler to operate and can still be the wrong model for a private extraction step.

A security reviewer will ask where prompts go, how long they are kept, and whether the vendor trains on them. Those are three facts. The client's assistant-use rule is a fourth. [T12](T12-coding-assistants.md) and [T43](T43-hybrid-environments.md) carry the handling.

If the evaluation set is empty, the honest statement is that the model has not been shown to do the job. A demo on three friendly questions is not that evidence.

A finance owner may ask for the cheapest token path. The engineer prices the path that residency allows, including retrieved tokens, tool-result tokens, and retries. A cheaper public model that cannot receive plate numbers is not a candidate for the private sentence step.

A vendor may offer a larger window as the retrieval design. The engineer keeps retrieval, citation, and the booking query. A larger window raises the ceiling. It leaves lost-in-the-middle, identifying copies, and freshness as open problems.

A leader may ask the model to "know the port." The engineer unpacks the jobs: slot query, queue measurement or forecast, public-notice explanation, bilingual phrasing. One model that "knows the port" collapses those jobs.

When a later client is clinical, a clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage. A fluent clinical paragraph is still not a care protocol.

Evidence that would change the Qasr choice includes a template path that already writes an acceptable bilingual sentence, a small local model that fails the held-out slice, a latency miss on the live desk, and a classification change that moves a field from public to identifying.

## 10. Where this appears in an FDE engagement

On arrival, the FDE hears a product sentence and unpacks the jobs. On measurement day, the FDE matches each job to a family and treats a language model as a later candidate. On the first agent day, the FDE keeps status on a tool. On adaptation day, the FDE asks whether leftover failures are form or missing facts. On serving day, the FDE names the model hash and the zone.

The rehearsal course uses this idea throughout. This topic does not answer the rehearsal. It supplies the mental model the rehearsal assumes.

Questions to carry into the work:

1. What is the job, and where does the fact live?
2. Which cheaper family was considered?
3. If a model remains, which class, version, and zone?
4. What are the token, latency, and cost budgets?
5. What evaluation set exists, and what does it score?
6. Which identifying fields may travel, and which copies count?
7. What evidence would change the choice?

On a later real-client project the nouns change. The questions stay.

## 11. Failure modes

- Starting with a language model because the sponsor named one.
- Pasting a corpus into the prompt and calling it retrieval.
- Treating a fluent status as the booking table.
- Choosing a model from a leaderboard with no client evaluation set.
- Ignoring tokens, latency, and residency until the invoice or the security review arrives.
- Letting a silent model-version change ship without a regression run.
- Sending identifying fields to a public model because the prompt "needed context."
- Treating a large context window as a substitute for a query or a citation.
- Scoring a demo at an unnamed temperature, then shipping a different sampling setting.
- Asking the weights to recall a fact issued after the knowledge cutoff.
- Grading the sentence for helpfulness while the tool result said something else.
- Leaving bilingual token cost unmeasured, then missing the invoice.
- Treating a model card or a vendor slide as the client's evaluation.
- Letting a long conversation drop the approval rule during silent truncation.
- Asking the model to own a live queue, a forecast, or a named professional's decision.

A weak engineer demos a fluent paragraph. A stronger engineer shows the job, the system of record, the model class, the zone, the evaluation set, and the refused alternatives.

## 12. Field checklist

- The job is named, with the system of record.
- A cheaper family was considered and either used or refused with a reason.
- Token, latency, and cost budgets are written.
- The model name, version, and zone are written.
- Sampling settings for evaluation are named.
- Identifying fields are mapped. Public-model use is limited to content the client has classed as public.
- An evaluation set exists, or the absence is named as an open gate.
- The prompt baseline is the rival any heavier adaptation must beat.
- Knowledge cutoff is treated as a reason to retrieve changing facts.
- Copies in logs, traces, caches, and vendor telemetry are on the zone map.
- A silent version change triggers a regression run.
- Healthcare language stays operational when the client is clinical.

## 13. Artifact or evidence

The learner should be able to produce a **model-choice note**:

- Job and system of record
- Why a language model is or is not required
- Model name, version, zone
- Latency and cost budget
- Token estimate per completed task
- Sampling setting used for evaluation
- Evaluation set and current score, or the statement that none exists yet
- Identifying fields and allowed copies
- Refused alternatives
- What evidence would change the choice

A later reader should be able to apply the note without calling the author: which jobs stay on a query, which sentence step the model may phrase, and which path is closed.

## 14. Course lookup

Open this topic on Week 1 Day 02, when families are chosen, and on Week 1 Day 04, when a patient-facing path uses a model beside tools. It remains useful on Week 3 Day 02 and Week 4 Day 03.

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not contain lab commands or rehearsal answers.

## 15. Review, transfer, and further reading

1. What does a language model actually do on each call?
2. Why is a context window not a retrieval system?
3. What is the difference between a fluent sentence and a supported sentence?
4. Which three levers should be tried, and in what order?
5. What belongs in a model-choice note?
6. Why does a knowledge cutoff push changing facts onto retrieval?
7. Why must evaluation pin the model version and the sampling setting?

Transfer: name one job in your own organization where a language model is currently proposed. Name the system of record. Name the cheaper family you would try first.

Further reading: Chip Huyen, *AI Engineering*; OpenAI, Optimizing LLM accuracy; Google, Rules of Machine Learning; OpenAI, *What FDE means at OpenAI*, 22 October 2026; Vaswani et al., Attention is all you need, 2017; Liu et al., Lost in the Middle, 2023; Ji et al., Survey of hallucination in natural language generation, 2023; Mitchell et al., Model cards for model reporting, 2019; UK NCSC, Prompt injection is not SQL injection, 8 December 2025.

## 16. Instructor slide spine

1. A language model predicts the next token. It does not look up the client's record.
2. Token, context window, generation, hallucination.
3. The application owns identity, tools, and the business rule.
4. Three levers: prompt and evals, context, then model.
5. Prefill, decode, sampling, knowledge cutoff.
6. A fluent sentence is not a booking, a status, or a citation.
7. Choose the smallest model that clears the measured gate.
8. Latency, cost, and residency are part of the choice.
9. Qasr: slot is a query; queue is a measurement; the model may only phrase a tool result.
10. Refuse: corpus in the prompt, leaderboard choice, identifying fields on a public model.
11. Artifact: model-choice note.
12. Course lookup: family choice, then the first agent path.
13. Transfer: one job at home, system of record, cheaper family first.
