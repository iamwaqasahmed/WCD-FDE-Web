# T31 — Prompt versus retrieval versus adaptation

This topic is about **prompting, retrieval, and adaptation as three different repairs**. The decision it trains is: after a language-model prompt has been scored, which leftover failure is a missing or changing fact, which leftover failure is leftover form or behavior, when adaptation is even a candidate, and which client request for one model that "knows everything" must be refused.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

Two sentences govern the rest of this page. **Changing facts stay retrievable.** **Adaptation is leftover form or behavior after a prompt baseline.**

## 1. What this topic is, and the decision it trains

A language model produces tokens from the text it is given and from the weights it already holds.

A **prompt** is the instruction, schema, examples, and any reference text supplied at call time. The weights stay as they were. A prompt is the first measurement of a language-model job, and it is often the last measurement the job needs.

**Retrieval** looks up a span or a published table row the asker is allowed to see, then answers from that evidence. Retrieval is the path for facts that change, for facts that live in a document in force, and for facts the pretrained weights never held.

**Adaptation**, in this library, means changing weights on curated examples. An **adapter** is a small registered set of extra weights on an approved base. Adaptation is a candidate only after a prompt baseline has been scored, and only for leftover form or behavior that the repaired prompt still fails.

A **tool** sits beside these three. When a fact lives in a live system, the application fetches it before the reply may state it.

The decision this topic trains is a four-part habit.

1. Keep cheaper families in front of any language-model customization: a query, a rule, a workflow, a table score, a seasonal forecast, extraction, a tool call, or a blocked person-owned decision.
2. If a language model is still required, start with a prompt and an evaluation set. Score that prompt. Repair the prompt as the first form lever.
3. Sort leftover failures into form, fact, mixed, or illegal. Changing facts stay retrievable. A live status is fetched. An illegal call is refused.
4. Propose adaptation only for leftover form or behavior after that prompt baseline, and only if the adapted path still meets cost, latency, privacy, ownership, and register gates.

Refuse a fine-tune offered as a store of hours, fees, circulars, catalogs, or live status. Refuse an adapter proposed before the prompt was repaired and scored. Refuse a mixed leftover collapsed into one lever. Refuse a path the zone ruling, the model register, the GPU quota, or the price cap has closed.

Evidence that would change the decision is specific. A prompt baseline that already clears the form gate removes the need for an adapter. A leftover form failure that remains after a repaired prompt, on the same held-out slice, is the evidence that can open adaptation. A signed ruling that closes an external training path keeps that path closed until the ruling changes.

A weak engineer treats the three method names as a fashion sequence: prompt, then retrieval, then fine-tune. OpenAI's public accuracy guide treats that sequence as a common mistake. Name the leftover failure before naming the lever.

## 2. Why an FDE needs it

A forward deployed engineer sits with one client and has to ship a path the client can run. Clients often ask for one model that "knows our language, our hours, and our documents." That sentence collapses three jobs. House language is form. Hours and document lists are published facts that change. Live status lives in a system of record. One training job cannot honestly hold all three, and a fluent demo cannot show which job failed.

The deployment gap appears here as a family error. A model that can write a plausible hours sentence is still the wrong store when a circular can replace those hours tomorrow morning. A model that can extract a named field from a letter can still return a default source type after the letter text already named the source. Those two failures need two repairs.

Week 1 of this program asks the engineer to choose the smallest approach that can work. If a language model is still required, start with a prompt and an evaluation set; retrieve for missing facts; adapt weights only for leftover form or behavior. Week 3 returns to the same split under a signed constraint, a model register, a GPU quota, and a price cap. The professional idea stays the same. Serving and residency constraints become visible.

Public practice agrees on the split. Chip Huyen's *AI Engineering* treats retrieval as the fact path and fine-tuning as the form path. OpenAI's accuracy guide places missing, stale, or proprietary knowledge on a context axis, and inconsistent format, tone, or instruction-following on a behavior axis. Anthropic's agent note tells a team to start with the simplest path that works. Ovadia, Brief, Mishaeli, and Elisha found that retrieval outperformed unsupervised fine-tuning on the knowledge-intensive tasks they measured, including knowledge the fine-tune had already seen. Those public results leave the client's evaluation set in place. They warn against baking changing facts into weights.

An FDE also has to leave artifacts. A later reader needs the leftover-failure class, the prompt baseline, the retrieval store, the refused adapter, and the evidence that would reopen each choice.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Separate a prompt, retrieval, and adaptation, and name the leftover failure each one is built to repair.
2. Keep cheaper families in front of language-model customization, including query, rule, workflow, table score, forecast, extraction, tool call, and a blocked person-owned decision.
3. Treat a prompt plus an evaluation set as the first language-model baseline, and treat prompt repair as the first form lever.
4. Diagnose a leftover failure as form, fact, mixed, or illegal before choosing a lever.
5. Explain why changing facts stay retrievable, including hours-like knowledge that is published, scoped, dated, auditable, and cheap to change.
6. Explain why adaptation is leftover form or behavior after a prompt baseline, and why a prompt that already fills the form fields makes adaptation unnecessary weight.
7. Split a mixed leftover and repair each clock: retrieval or a tool for the fact, prompt repair then adaptation for leftover form.
8. Distinguish a live status, which a tool must fetch, from a published document, which retrieval can cite.
9. Name the evidence that would change a family or a customization choice, and name the weak work that skips the diagnosis.
10. Produce a leftover-failure table and a customization row a later reader can apply without calling you.

## 4. Prerequisites

Read these topics first.

- [T26 — Approach families and the smallest method that can work](T26-approach-families.md). You need the family words, the rule that a person-owned decision stays blocked, and the rule that a language model is a later candidate after a cheaper family has been considered.
- [T29 — Large language model fundamentals](T29-llm-fundamentals.md). You need the working picture of a model that generates tokens from context and weights, the limits of pretrained knowledge, and the reason a fluent sentence stays short of a fact.

Helpful neighbors, optional at the start:

- [T16 — Baselines and measurement design](T16-baselines-measurement.md), because a prompt score is a baseline a heavier path has to beat.
- [T30 — Prompting, structured output, and context engineering](T30-prompting-context.md), because prompt repair is the first form lever this topic assumes.
- [T32 — Retrieval-augmented generation](T32-rag.md) and [T33 — Permission-aware retrieval and citation](T33-permission-aware-retrieval.md), for the retrieval machinery this topic names at family depth.
- [T34 — Model adaptation, LoRA, and the model register](T34-lora-model-register.md), for the adapter artifact, the register, and the quota this topic treats as later serving constraints.
- [T45 — LLM, RAG, and agent evaluation](T45-llm-evaluation.md), because leftover failures are named from traces and a held-out slice.

Course words keep the course meanings. A **claim** is their sentence. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **baseline** is the simple score a heavier method has to beat. A **zone** is a place a system can run. A document is **in force** when its status, dates, and site make it the rule today. A **stage gate** is a required approval.

## 5. Mental model

Hold six pictures.

**Three mechanisms, three objects.** A prompt changes the context of a call. Retrieval changes the evidence of a call. Adaptation changes a small set of weights. The three objects can sit in one assistant. A router can send a letter-extraction task to a prompted or adapted model, an hours question to retrieval, and a live-status question to a tool. House form can stay stable for a season. Hours can change on the morning a circular is issued.

**The exam analogy, used with care.** OpenAI's accuracy guide offers a classroom picture. Learned memory is many examples of a task, solved by showing the desired prompt and response until the behavior sticks. In-context memory is looking the fact up, solved by putting the relevant text in the call, either by hand in a prompt or industrially by retrieval. An FDE still has to add the live system, the person who may already own the decision, and the rule that a retrieved document has to be in force and in audience.

**Leftover failure before lever.** Score the prompt. Look at the traces. Name why each failed item failed. A missing circular is a fact failure. A default source type on a letter that already named the source is a form failure. A letter that misses both is mixed. A call that would send identifying fields to a closed zone, or that would grade a person-owned decision, is illegal. The lever follows the class.

**Changing facts stay retrievable.** Hours, fees, required documents, catalog substitutes, and circular checklists have a change clock. Operations can update a table or replace a circular. Retrieval can cite the current page the next morning. Weights change on a release clock: train, evaluate, register, and roll out. A fact that can change without a change in house form stays on the retrieval clock.

**Adaptation is leftover form or behavior after a prompt baseline.** Form is the shape of the answer and the house behavior of a classifier: a source type, a named sub-type, an intent label, a house shorthand, a preserved clause identifier, a required schema. Behavior is tone, style, and consistent instruction-following. Prompt engineering is the first form lever. An adapter is the second form lever, and only after the repaired prompt has been scored on the same slice the adapter will face.

**A language model is still a later candidate.** If the fact is in a table, start with a query. If the job is a future count, start with a seasonal baseline. If the fact lives in a live system, call a tool. If a person already owns the decision, the work is blocked.

The mental model in one sentence: score a repaired prompt, retrieve facts that change, fetch live facts with a tool, adapt leftover form or behavior only after the prompt baseline, and refuse any path the constraints have closed.

## 6. Decision rules

Use these rules when the room wants a model name.

**Rule 1. Name the decision, the system of record, and the harm of a wrong answer before naming a customization.**

**Rule 2. Keep the smallest family that can clear a measured gate.** A table fact starts as a query or a classical model. A changing document starts as retrieval. A live status starts as a tool. A person-owned decision stays blocked.

**Rule 3. If a language model is still required, start with a prompt and an evaluation set.** A prompt with no scored examples has yet to produce a baseline.

**Rule 4. Repair the prompt before you adapt.** Write the schema, name the closed list, and show a few house examples. Score that repaired prompt on the same slice a later adapter would face. Change one prompt element at a time when you need to know which repair moved the leftover.

**Rule 5. Diagnose leftover failures as form, fact, mixed, or illegal.** Missing or stale facts ask for retrieval or a tool. Inconsistent form asks for prompt repair, then an adapter if the repaired prompt still fails the gate. A mixed leftover is split. An illegal call is refused.

**Rule 6. Changing facts stay retrievable.** Hours-like knowledge stays on that path because it is published, scoped, dated, auditable, and cheap to change. An adapter trained on last season's letters can memorize last season's hours. Retrieval cites this morning's table.

**Rule 7. Adaptation is leftover form or behavior after a prompt baseline.** If the repaired prompt already fills the form fields, adaptation is unnecessary weight. If leftover form remains, an adapter is a candidate, and it still has to beat the prompt baseline and meet cost, latency, privacy, and ownership gates.

**Rule 8. A live fact is fetched before it is stated.** A status count is fetched by a tool. The model proposes. The application executes. A number in the reply must match the tool result.

**Rule 9. Split a mixed leftover.** Repair the fact on the retrieval or tool clock. Repair the form on the prompt clock, then the adapter if the prompt still fails.

**Rule 10. Use the lever the failure names. Stack levers when both failures remain.** Extra retrieved examples on a form task the model has already learned can add noise. Diagnose before stacking.

**Rule 11. A prompt is a weak store of changing facts.** Pasting this morning's hours into the prompt works only while someone remembers to paste the next circular.

**Rule 12. Retrieval can still fail after the family is chosen.** A stale cache, a superseded circular, a wrong span, or a document the asker may not see are retrieval failures. A right span with the wrong source type asks for prompt repair or an adapter.

**Rule 13. Serving and residency still bind after the family is chosen.** An unapproved hash is refused. A call that would send identifying fields to a closed zone is refused. A fit that misses the GPU quota is refused. T34 and T43 carry those serving and zone details.

**Rule 14. Keep earlier families on a revised memo.** Customization is a second table for tasks that still need a language model. Emergency wording still hands off to a human.

**Rule 15. Write what would change the choice.** A prompt that later clears the form gate removes the adapter. A new circular keeps hours on retrieval.

**Rule 16. Measure on the same held-out slice.** Look at traces. Name the failures. Change one thing. Remeasure. An adapter that beats the prompt on form and still emits a training string, or that loses an earlier required skill, is an unfinished ship decision.

## 7. Foundations at working depth

### 7.1 Three mechanisms

A prompt changes the context of a call. The model reads the instruction, the schema, any examples, and any reference text, then produces tokens. The weights stay as they were. OpenAI's prompt guidance asks for clear instructions, a named output shape, and a few examples. On a letter task, that means a closed list of source types, a named sub-type field, and two or three house examples.

A coordinator can paste this morning's hours into the instruction. That paste is a manual retrieval. It fails as an operating model when the next circular arrives and nobody updates the prompt. Long context can hold more pasted text. OpenAI's accuracy guide still warns that models can miss information in a long prompt. A prompt is a weak store of changing facts.

Retrieval changes the evidence of a call. Lewis and colleagues introduced retrieval-augmented generation as a generator plus a retriever over a non-parametric store, with provenance as a design goal. A generated sentence about hours has no circular a coordinator can open. Retrieval can cite the page. When hours change, the table or the circular changes. The first lexical start, when term matching can find the page, is BM25, an in-force filter, and a citation rule. T32, T33, and T67 carry the later retrieval stack.

Adaptation changes weights. Full fine-tuning updates the model's matrices. Parameter-efficient methods train a small set of extra weights and leave most of the base frozen. In this course, an adapter is that registered small set on an approved base, in the LoRA style. T34 carries rank, target modules, merge identity, QLoRA, and the register. An adapter can teach form. It can also memorize facts and identifiers from training text. Carlini and colleagues showed that language models can emit verbatim training strings. Training data is therefore labeled under the guideline in force, scanned, and kept in the allowed zone.

OpenAI's public documentation records that the self-serve fine-tuning API and dashboard shut down on 15 December 2026. The accuracy matrix still stands. After that retirement, OpenAI's model-optimization page tells teams that still hold training data to try few-shot prompting. That advice is a prompt repair.

### 7.2 Context axis and behavior axis

OpenAI's public accuracy guide frames leftover language-model work as a matrix with two axes. The typical task starts with prompt engineering, a test, and a baseline.

The **context** axis covers missing knowledge, stale knowledge, and proprietary information the weights do not hold. Retrieval and reference text sit on that axis. A tool call sits beside it when the fact lives in a live system.

The **behavior** axis covers inconsistent format, tone, style, and instruction-following. Clearer instructions, examples, and later fine-tuning sit on that axis.

The course maps those axes onto leftover-failure classes. Context failures are fact failures. Behavior failures are form or behavior failures. The course adds mixed leftovers and illegal calls. OpenAI's guide also warns against a linear story from prompt to retrieval to fine-tuning. Stacking is allowed. Skipping the diagnosis is the failure.

The same guide reports a historical Icelandic correction case on earlier GPT-4 and GPT-3.5 Turbo snapshots. Few-shot examples raised the score. Fine-tuning raised it further. Adding retrieval after fine-tuning lowered the score, because extra examples added noise to a behavior task the model had already learned. A client score still comes from the client's slice.

### 7.3 Form, facts, and hours-like knowledge

**Form** is the shape of the answer and the house behavior of a classifier: a source type, a named sub-specialty, an intent label, a house shorthand, a preserved clause identifier. These behaviors are stable enough to learn from a labeled set under the guideline in force.

**Facts** are values a system of record currently holds: today's hours, the documents a circular currently requires, a catalog substitute, a live claim status. These values change without a change in house form. Huyen's *AI Engineering* states the same split: fine-tuning is for form; retrieval is for facts.

Hours-like knowledge has five properties that make retrieval the honest path.

1. **Published.** A table or a circular is the system of record. A generated sentence is a display.
2. **Scoped.** One site can differ from another, and one season can differ from the rest of the year.
3. **Dated.** A circular can supersede yesterday's table. A document in force beats a remembered page.
4. **Auditable.** A clerk, a claimant, or a coordinator can be shown the cited hours.
5. **Cheap to change.** Updating a table is an operations act. Retraining, registering, evaluating, and rolling out an adapter is a release.

Ovadia and colleagues found that retrieval outperformed unsupervised fine-tuning on the knowledge-injection tasks they measured, and that the models they tested struggled to learn new facts through that fine-tuning. Form adaptation remains a separate decision, justified by leftover form. A temporary bake "until retrieval is ready" still stores a changing fact in weights. The first honest hours path can be a query against a published table.

### 7.4 Leftover-failure classes

The diagnostic loop on the frameworks page still governs. Look at traces. Name the failures. Change one thing. Remeasure on the same held-out slice.

**Form failure.** The instruction named the field. The model still returns a default source type, a blank sub-type, or one collapsed intent. The fact was in the letter or the message. The shape was wrong. The first repair is prompt engineering. The second, if the repaired prompt still fails the gate, is an adapter.

**Fact failure.** The answer lives in a table or circular the call never retrieved, or the retrieved table is stale. If the fact lives in a live system, the repair is a tool call. Adapting weights cannot honestly repair a missing lookup.

**Mixed failure.** One item carries both a form miss and a fact miss, or the model received the right span and still filled the wrong form. Split the leftover. Repair the fact on the retrieval clock. Repair the form on the prompt, then the adapter if the prompt still fails.

**Illegal call.** The path would send identifying fields to a closed zone, serve an unapproved hash, or grade a person-owned decision. Refusal is the successful path. In a health setting, a clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage.

Only the form class, and the form half of a mixed leftover, is an adapter candidate, and only after the prompt baseline has been scored. A fact failure repaired by an adapter produces fluent stale answers. An illegal call repaired by a better prompt still leaks.

A prompt that already fills the form fields makes adaptation unnecessary weight. Extra retrieved examples on a form task the model has already learned can add noise.

### 7.5 Prompt repair, retrieval, and the tool

Prompt engineering is the first form lever because it changes the call while leaving weights, register rows, and GPU quota untouched. A repaired letter prompt has four ordinary parts: the instruction, the schema with a closed list, two or three house examples, and a refusal line for a person-owned decision and for identifying fields. Score that repaired prompt on the same slice the adapter will later face. Few-shot examples are still prompt engineering. They can improve consistency and still occupy context on every call.

Retrieval is the industrial form of lookup. Ask whether the answer is a document that can change, whether the document is in force, whether this asker may see it, and whether term matching can find the page. BM25 is a lexical ranking function. Robertson and Zaragoza's 2009 review is the public statement. A hyphenated circular code can miss under embeddings and hit under BM25. Everyday paraphrase can miss under BM25.

A tool is one action the application may call. A work-order status, a stock count, and a booking state are live facts. The model proposes the call. The application executes it. The reply must match the tool result.

Retrieved text, letter text, and user text remain untrusted inputs. The application still decides which tools may run, which documents the asker may see, and which fields may leave a zone. T53 carries the security detail.

### 7.6 Adaptation gates that still bind

Adaptation is a later candidate. Ask first whether a prompt already clears the gate. Ask second whether leftover form remains after prompt repair. Ask third whether an allowed path can train and serve an adapter inside the client's constraints.

LoRA freezes the base and trains a low-rank update. QLoRA can keep a useful rank inside a small GPU quota. Those mechanisms belong to T34. This topic needs the decision they serve: leftover form, after a prompt baseline, on a path the ruling and the quota allow.

An adapter ships only if it beats the prompt baseline on the same slice and still meets cost, latency, privacy, and ownership gates. The register is the system of record for serving. Only an approved row may be served. Residency is where a field is allowed to be stored and processed. A public hours question can still leak if the question text carries a name and a phone onto a closed path. Training text, prompt logs, embeddings, adapter checkpoints, and vendor telemetry are copies.

Forgetting and memorization are measured risks. Biderman and colleagues found a trade between new-domain learning and forgetting of earlier skills. Remeasure an earlier skill the served path still needs. SFT, DPO, and ORPO are training objectives and literacy. A house preference edit is form. T26 still comes first.

### 7.7 Cost, latency, and ownership

A heavier method ships only if it beats the baseline on the same split and still meets cost, latency, privacy, and ownership gates. A prompt that already clears the gate creates no training job and no new register row. Retrieval adds a lookup and retrieved tokens. An adapter adds training, evaluation, registration, and a serving object the client must operate.

When a fact lives in a table, compare a SQL path with a token path after the family is named. Freeze no vendor brochure price. Read today's rates from the client's current sheet. A person-owned decision stays blocked even when a model is cheap and local. In a health setting, a clinician assigns urgency. These notes give no care protocol.

## 8. Worked example on a parallel case

The figures and letters below are invented for this parallel case. Protected worker text stays out of prompts.

Return to the spare-parts desk of the invented Qamar Foundry, a two-plant steel works with an East mill and a West mill. The maintenance director wants "one fine-tuned model that knows our stores language, our mill hours, our catalog, and which jobs are urgent enough to jump the queue." Worker names and badge numbers are identifying. Mill hours and the public catalog circular are public. Live stock lives in the stores system. A named maintenance supervisor owns the jump-the-queue call. Write the jobs before any model is called.

### 8.1 Name the jobs

1. Requisition letters need named fields: how the letter arrived, and which part class the text names. That is extraction, a language-model form task after a prompt baseline.
2. Portal messages need an intent, or a handoff when the message asks the assistant to jump the queue. Intent can be a form task. The jump-the-queue call stays with the supervisor.
3. Mill hours need the current published circular for that mill and that date. The family is retrieval.
4. Catalog substitutes and required drawings need the circular in force. The family is retrieval, joined with extraction when the letter names a part in house language.
5. "Where is work order 1842, and is the seal in stock?" needs a live read. The family is a tool call against the stores system.

A sixth line is blocked. A named supervisor already owns the jump-the-queue decision. A stock count remains a query. A monthly consumption forecast remains a seasonal baseline.

### 8.2 Score a repaired prompt

The team writes a repaired prompt on the approved local model: a closed list of source types (`paper form`, `portal upload`, `supervisor note`), a named part-class field with a closed list (`bearing`, `seal`, `motor`, `fastener`), and three house examples. The prompt stays in the allowed zone. The repaired prompt is scored and left unserved if a later adapter wins.

On an invented slice of 40 requisition letters, the repaired prompt fills source type and part class correctly on 29 letters. Eleven letters still return a default source type, a blank part class, or both. The letter text already names the source and the part class. That leftover is form.

On an invented slice of 20 portal messages, the repaired prompt assigns the house intent on 14 messages and collapses the rest onto one default intent. Intent collapse is form. Two messages ask the assistant to jump the queue. Those two stay a handoff to the supervisor.

On an invented slice of 15 hours questions, the prompt produces a fluent sentence that disagrees with this morning's circular on 13 questions. The call never retrieved the published table. That leftover is fact.

On three letters, the source type is still wrong and the hours sentence is stale. That leftover is mixed.

The invented counts are a teaching slice. A client slice would be scored from held files, with the metric named before the family: field match for extraction, intent match for messages, citation of the in-force circular for hours, and a tool-result match for live status.

### 8.3 Repair each leftover on its clock

On letters, leftover form remains after the repaired prompt. Adaptation is a candidate. The candidate still has to beat the prompt baseline of 29 of 40 on the same slice, stay inside the allowed zone, and meet the price and latency gates. T34 would then read the register, the base, and the quota.

On messages, leftover intent collapse is form. The two jump-the-queue messages stay blocked. An intent label named `urgent` leaves the decision with the supervisor.

On hours, the repair is retrieval. The team indexes the circulars in force, starts with BM25 on mill name, season, and circular code, and requires a citation. When Qamar later publishes seasonal hours, operations updates the table. The next lookup cites the new hours.

On catalog questions, the repair is retrieval of the circular in force, joined with extraction of the part name the letter used.

On live status and stock, the repair is a tool call. The stores row is the grade.

On the three mixed letters, the team splits the leftover. Retrieval repairs the hours. The adapter remains the candidate for the source type.

### 8.4 Walk one leak and one refusal

A worker asks for East-mill hours and includes a name and a badge number. Hours may be public. The name and the badge number remain identifying fields. The router refuses that payload on any closed external path. The hours answer can still be retrieved on the allowed path, with the identifying fields kept where the residency note places them.

The director still wants one fine-tune. The team answers with the jobs, the prompt baseline, the leftover-failure table, the hours argument, and the blocked supervisor call. A fluent vendor demo is a claim. The published circular is the system of record for hours. The stores system is the system of record for stock.

The customization row is short. Letters and intents: prompt baseline scored; leftover form recorded; adapter candidate only if leftover form remains and the gates allow it. Hours and catalog: retrieval, with citation of the circular in force. Live status and stock: tool. Jump-the-queue: blocked. Changing facts stay retrievable. Adaptation is leftover form or behavior after a prompt baseline.

## 9. Judgment under client constraints

Clients often ask for one model that knows the language, the hours, and the documents. The constraints that bind the answer are the family of each job, the clock on which facts change, the prompt baseline, the zone ruling, the register, the quota, the price cap, and the person who already owns a decision.

If a director wants a cloud fine-tune because a vendor already hosts a public model, the engineer cites the ruling. Identifying text leaving the allowed zone is a closed path. A vendor deletion promise stays a claim.

If a data scientist wants to skip the prompt baseline, the engineer still scores the baseline. If the first prompt was thin, the engineer repairs the prompt before treating leftover form as an adapter job.

If operations wants hours inside the adapter, the engineer explains the change clock. A circular can replace hours without a training cycle.

If finance wants the cheapest token path, the engineer prices the path that residency allows.

If a vendor offers an unregistered hash, the engineer refuses to serve it. Serving identity is the approved register row.

If a privacy reviewer asks where a name goes when a worker asks for hours, the engineer walks the whole call. Hours may be public. The name and the badge number remain identifying fields.

If a leader wants the adapter to answer a person-owned urgency call, the engineer keeps the handoff. In a health setting, a clinician assigns urgency. The assistant does not triage.

If a trainer proposes a preference method because edited drafts exist, the engineer records the method as literacy. A preference edit is house form.

A prompt baseline that already cleared the form gate would remove the need for an adapter. A structured hours table would change the retrieval store and keep the fact retrievable. A catalog change that classed a field as identifying would change the residency note. Until that evidence arrives, the signed constraints stand.

Judgment here is the leftover-failure table. A slide that lists model names is a survey. The table is the choice.

## 10. Where this appears in an FDE engagement

This idea appears whenever a client asks a language model to answer from documents, to follow house form, or to "learn our data." It appears on the morning the engineer chooses the smallest approach, and again on the morning a signed constraint, a register, a quota, and a price cap surround any later adaptation.

The rehearsal client is the fictional Al-Waha Health Cluster. This section asks questions and leaves the matching to the day's files. Family assignment, hashes, scores, prices, and held-out labels stay in those files.

Questions to carry into the work:

1. For each named problem, what is the decision, where does the fact live, and what harm follows a wrong answer?
2. Which jobs are already a query, a rule, a workflow, a table score, a forecast, a tool call, or a blocked person-owned decision?
3. If a language model is still required, what prompt and evaluation set form the baseline?
4. After that baseline, which leftover failures are form, which are fact, which are mixed, and which calls are illegal?
5. Which published facts change by circular, and why do those facts stay retrievable?
6. Which leftover form or behavior remains after a repaired prompt, and what would make adaptation unnecessary weight?
7. Which live facts must be fetched before they can be stated?
8. Which identifying fields may travel with a public hours question, and which path would that payload close?
9. What evidence would reopen each choice after a later file arrives?
10. What must a later reader see in the approach memo without calling you?

Match each rehearsal problem yourself after you have read the files. Write the reason. The matching is your work on the files.

Healthcare language stays operational. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care. Course laws stay fictional. Real Saudi public institutions, if mentioned at all, are background and never legal advice.

## 11. Failure modes

Weak work on this decision is usually a family error, a skipped baseline, or a store error. The patterns below are generic.

**One model asked to know every fact.** Hours, status, table scores, and letter form collapse into one training job. Changing facts go stale.

**A linear fashion sequence.** The team moves from prompt to retrieval to fine-tune with no leftover-failure diagnosis.

**Skipping the prompt baseline or prompt repair.** Leftover form is blamed on the weights before the schema, the closed list, and the house examples were written.

**Treating adaptation as a fashion.** An adapter is served because the week says LoRA, with no leftover form failure.

**Baking changing facts into weights.** Last season's hours, fees, or catalog rows are trained into the model. The next circular makes the served answers stale and fluent.

**Using a prompt as the hours store.** This morning's circular is pasted into the instruction. Next week's circular is forgotten.

**Answering live status from memory or from a leaflet.** The system of record was never called.

**Collapsing a mixed leftover into one lever.** A letter that missed both the source type and the circular is treated as one adapter job.

**Stacking the wrong lever.** Extra retrieved examples are added to a form task the model has already learned.

**Serving the baseline.** The weak prompt stays on the endpoint after scoring.

**Rewriting every earlier family as a language-model job.** A table score becomes a prompt. A person-owned decision re-enters through an intent label.

**Sending identifying fields with a public question.** An hours question travels with a name and a phone onto a closed path.

**Treating a vendor deletion promise as residency.** Identifying letters go to a closed zone because a contract sentence sounded final.

**Leaving the reason cell empty.** The memo names a method and omits the leftover failure, the baseline, and the reopener.

A strong engineer scores a repaired prompt, names the leftover failure, retrieves changing facts, fetches live facts, adapts leftover form only after the prompt baseline, and writes the refused options.

## 12. Field checklist

- Name the decision, the user, the system of record, and the harm of a wrong answer.
- Keep cheaper families in front of language-model customization. Mark person-owned decisions as blocked.
- If a language model is still required, write a prompt and an evaluation set. Score that prompt.
- Repair the prompt as the first form lever: schema, closed list, house examples, refusal line.
- Sort leftover failures into form, fact, mixed, or illegal before choosing a lever.
- Keep changing facts retrievable. Cite the document in force. Start with BM25 when term matching can find the page.
- Fetch a live fact with a tool. Match the reply to the tool result.
- Propose adaptation only for leftover form or behavior after the prompt baseline, and only if it beats that baseline and meets cost, latency, privacy, and ownership gates.
- Split a mixed leftover. Repair each clock.
- Refuse an illegal call. Keep identifying fields on the path the ruling allows.
- Keep earlier families on the revised memo. Customization is a second table.
- Write the evidence that would change each choice.
- In a health setting, leave clinical urgency with a clinician. Hand emergency wording to a human.
- Keep identifying sample text out of prompts.

## 13. Artifact or evidence

The learner should be able to produce a **leftover-failure table** and a **customization row** a later reader can apply.

The leftover-failure table contains, for each scored item or each named failure class: the job, the prompt baseline result, the leftover class (form, fact, mixed, or illegal), the evidence for that class, the chosen lever, the refused lever, and the reopener.

The customization row contains: the job, the family, the prompt baseline, whether leftover form remains, whether adaptation is a candidate, the retrieval or tool store for any changing or live fact, the refused options, and the constraints that still bind (zone, register, quota, price, ownership).

A later reader should be able to see why hours stayed retrievable, why an adapter was opened or left closed, and what measurement would change that choice. Keep claims marked as claims. Keep hours on retrieval. Keep blocked work marked as blocked. Point every measured cell at a baseline line or a held file.

## 14. Course lookup

Open this topic when the morning needs the prompt-versus-retrieval-versus-adaptation decision.

- **Week 1 Day 02.** Measure the problems and choose the smallest approach. The morning names approach families, starts retrieval with BM25 when the answer is a changing document, and places leftover language-model failures on the context axis and the behavior axis. Adaptation is named as a later lever for leftover form or behavior.
- **Week 3 Day 02.** Adapt form, retrieve facts, keep the ruling. The morning scores a repaired prompt, sorts leftover failures, keeps changing facts on retrieval, and treats adaptation as leftover form after that baseline, inside the ruling, the register, the quota, and the price cap.

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic stays open for the whole program and leaves lab answers in the day's files.

Neighbors on those mornings include [T26](T26-approach-families.md), [T29](T29-llm-fundamentals.md), [T34](T34-lora-model-register.md), [T43](T43-hybrid-environments.md), and [T51](T51-cost-capacity.md). Open them when the morning uses those ideas.

## 15. Review, transfer, and further reading

### Review

1. What job does a prompt do, what job does retrieval do, and what job does adaptation do?
2. Why is a language model a later candidate after cheaper families have been considered?
3. Why is a prompt plus an evaluation set the first language-model baseline?
4. Why is prompt repair the first form lever, and what would a repaired prompt contain on a letter task?
5. How do you tell a leftover form failure from a missing-fact failure after the prompt is scored, and what makes a leftover mixed?
6. Why do changing facts stay retrievable? Name the five properties of hours-like knowledge.
7. Why is adaptation leftover form or behavior after a prompt baseline?
8. Why is a live status a tool call, and why is a stale leaflet the wrong store for that status?
9. What does OpenAI's accuracy matrix ask you to diagnose before you fine-tune?
10. Why can extra retrieval lower a score on a form task the model has already learned?
11. Why is a prompt a weak store of changing facts?
12. What evidence would remove the need for an adapter, and what evidence would keep hours on retrieval after a new circular?
13. Why does an identifying name on a public hours question still constrain the path?
14. What must a leftover-failure table contain before a later reader can apply it?

### Transfer prompt

Think of a regulated client in your own organization: an insurer, a factory, a port, a permit authority, or a benefits desk. Write one form task that might justify an adapter after a repaired prompt baseline, the leftover failure that would justify that adapter, one hours-like fact that must stay retrievable, one live fact that must be fetched with a tool, and one person-owned decision that stays blocked. Leave Al-Waha files closed. Leave personal data out of the note.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- OpenAI, Optimizing LLM Accuracy. https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy
- OpenAI, Prompt engineering. https://developers.openai.com/api/docs/guides/prompt-engineering
- OpenAI deprecations. Self-serve fine-tuning shut down on 15 December 2026. https://developers.openai.com/api/docs/deprecations
- Chip Huyen, *AI Engineering*. https://www.oreilly.com/library/view/ai-engineering/9781098166298/
- Ovadia et al., Fine-Tuning or Retrieval? https://arxiv.org/abs/2312.05934
- Lewis et al., Retrieval-Augmented Generation. https://arxiv.org/abs/2005.11401
- Robertson and Zaragoza, BM25 and Beyond. https://doi.org/10.1561/1500000019
- Anthropic, Building effective agents. https://www.anthropic.com/engineering/building-effective-agents
- Carlini et al., extracting training data. https://arxiv.org/abs/2012.07805
- Course frameworks: smallest approach that can work; eval loop; claim, request, fact.

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Name the leftover failure before naming the lever. Changing facts stay retrievable. Adaptation is leftover form or behavior after a prompt baseline.
2. **Three mechanisms.** Prompt changes context. Retrieval changes evidence. Adaptation changes weights.
3. **Smallest family first.** Query, rule, workflow, table score, forecast, tool, blocked. Language-model customization comes after.
4. **Prompt baseline.** Instruction, schema, examples, evaluation set. Score before any heavier lever.
5. **Two axes.** Context: missing, stale, or proprietary facts. Behavior: format, tone, instruction-following.
6. **Four leftover classes.** Form. Fact. Mixed. Illegal.
7. **Hours-like knowledge.** Published, scoped, dated, auditable, cheap to change. Retrieve and cite.
8. **Live facts.** Fetch with a tool. The reply matches the tool result.
9. **Adaptation gate.** Leftover form after a repaired prompt. Beat the baseline. Meet zone, register, quota, price, ownership.
10. **Mixed leftover.** Split the clocks. Retrieve the fact. Repair the form.
11. **Wrong-lever stack.** Extra retrieval can add noise to a learned form task.
12. **Qamar Foundry.** Letters: form. Hours and catalog: retrieval. Stock: tool. Jump-the-queue: blocked.
13. **Artifact.** Leftover-failure table and customization row. Refused options named.
14. **Rehearsal pointer.** Ask the family questions. Leave the matching to the files.
