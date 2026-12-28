# T26 — Approach families and the smallest method that can work

This topic is about **approach families**. An approach family is the kind of method that can carry a named decision: a query, a rule, a workflow, classical machine learning, a forecast, extraction, retrieval, a tool call, an adapter, or a language model. The decision this topic trains is which family to choose, which heavier family to refuse, and what evidence would reopen the choice. When a named person already owns the decision, the work is **blocked**. Blocked is a complete outcome of the procedure.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A forward deployed engineer sits with one client and leaves a path the client can run. Before any path is built, the engineer names the decision, the user, the system of record, and the harm of a wrong answer. Only then does a family appear.

The **system of record** is the system that holds the fact. A number on a slide is a display. A **baseline** is the simple score a heavier method has to beat. A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. Those course words keep their course meanings here.

The smallest method that can work is the cheapest family that can clear a measured gate. A measured gate names the metric, the rival, and the constraints that still bind: cost, latency, privacy, residency, and ownership. A language model is a later candidate. It becomes a candidate after cheaper families have been tried against the same gate, and after leftover failures have been named.

This topic trains four acts.

1. Name the decision, the owner, the fact, and the harm.
2. Choose the cheapest family that can clear the gate, including blocked when a person owns the decision.
3. Refuse a heavier family that has not beaten the baseline on the same split, or that fails a constraint the cheaper family already meets.
4. Write the evidence that would change the family after a later file arrives.

A vocabulary list of model names is incomplete. The topic is done when a practitioner can defend a family, mark blocked work, and say what a weak engineer would have built instead.

## 2. Why an FDE needs it

Clients often arrive with a product sentence: an assistant, a copilot, a counter, a model that "knows the operation." That sentence is a claim about a proposed hire. The jobs underneath it are usually older: a count in a table, a written rule, a known path, a future volume, a named field in a letter, a circular that changed last week, a live status, a leftover form failure, or a decision a named person already holds.

Google's Rules of Machine Learning tell a team to ship on a heuristic when machine learning is unused, and to design metrics before a model is formalized. Chip Huyen names the matching generative-AI error: a model on a job that already has a cheaper method, including call-volume prediction. OpenAI tells a team to keep a deterministic path when that path can do the work. Anthropic draws the same line: simplest path first, a workflow when the steps can be written down, an agent when the number of steps cannot be predicted.

An FDE who starts from model names will assign a language model to a query, a clock, a live record, or a person-owned decision. A fluent status sentence can disagree with the register. Hours stored in weights go stale the morning a circular changes. A leaking split looks strong and fails on the next identity. A person-owned decision that a model ranks has moved accountability without a stage gate.

The engagement lifecycle places this choice after discovery and before the thin slice. Measurement and family choice come first. Construction waits. A later morning can still change a family when a new file arrives.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Name the ten families and the decision each carries: query, rule, workflow, classical machine learning, forecast, extraction, retrieval, tool call, adapter, and language model.
2. Mark work as blocked when a named person already owns the decision, and write the reopener.
3. Run the smallest-approach procedure from decision and owner through rival, refused heavier family, and reopener.
4. Separate a query, a rule, and a workflow, and place a match rule with those no-model families.
5. Say when classical machine learning, a forecast, extraction, retrieval, or a tool call is the first candidate.
6. Keep a language model as a later candidate, retrieve missing facts, and propose an adapter only for leftover form or behavior after a prompt baseline.
7. Produce an approach-memo row that a later reader can defend without calling you.

## 4. Prerequisites

Read these topics first.

- [T15 Problem framing and use-case selection](T15-problem-framing.md). A product sentence unpacks into jobs. A use case names a user, a decision, and a harm. Family choice starts from that framed job.
- [T16 Baselines and measurement design](T16-baselines-measurement.md). The metric comes before the family. A baseline is the rival. A said number stays a claim. A measured number points at a print or a file.

Helpful neighbors: [T14](T14-workflow-mapping.md) for the path a workflow family will later encode, and [T04](T04-outcome-metrics.md) for the success event the desk will feel. Later topics go deeper on single families: [T27](T27-classical-ml.md), [T28](T28-forecasting.md), [T29](T29-llm-fundamentals.md), [T30](T30-prompting-context.md), and [T31](T31-prompt-retrieve-adapt.md). This topic is the choice among families.

You should already be able to separate a claim, a request, and a fact, and to treat a document **in force** as stronger than a leader's wish. A document is in force when its status, dates, and site make it the rule today.

## 5. Mental model

Hold eight pictures.

**A family is a kind of method, chosen for a decision.** The family word is the last line of a short argument. The argument names the decision, the owner, where the fact lives, and the harm of a wrong answer.

**Blocked is a complete family outcome.** If a named person already owns the decision, the engineering work stops at that ownership. A cheaper model, a local model, and a high claimed impact leave the row blocked. A written rule that later specifies a narrow class can reopen a residual query. Residual judgment stays with the person.

**Where the fact lives chooses the first candidate.** A table fact starts with a query, a rule, or a workflow. A future count starts with a seasonal baseline. A named field in text starts with extraction. A score from labeled columns can become classical machine learning after a leakage-safe split and a consistent label. A changing document starts with retrieval and a citation. A live record starts with a tool call. A language model enters when those families leave a remaining language job.

**No-model is a family group, and the three members stay distinct.** A **query** reads a fact that already sits in a named table. A **rule** applies a written condition that already specifies the decision. A **workflow** orchestrates steps through a predefined path. A match or a record-linkage disposition can sit with this group: two spellings of one identity are a linkage rule, with possible matches parked for a person.

**A baseline is the rival.** The current desk, a dummy majority, a one-feature heuristic, a keyword share, a closed list, seasonal naive, a mean line, a last-value naive line, and a prompt evaluation set are rivals of different families. A weak honest line still counts. A strong leaking line stays in the notes as a warning.

**A language model is a later candidate with two leftover axes.** OpenAI's public accuracy guide splits leftover language-model work into a **context** axis and a **behavior** axis. Missing, stale, or private facts sit on the context axis. Inconsistent format, tone, and instruction-following sit on the behavior axis. Retrieval and reference text repair context. Clearer instructions, examples, and later adaptation repair behavior.

**An adapter is leftover form or behavior after a prompt baseline.** An **adapter**, in this course, is a small registered fine-tune attached to an approved base. Weights are a weak store for a fact that changes by circular. A published fact that changes stays a retrieval question.

**A heavier method ships only after it beats the baseline and still meets the gates.** Cost, latency, privacy, residency, and ownership bind after the score. A cheap model on the wrong family remains the wrong family. Residency can close a public rate. Ownership can close a model that is cheap and local.

The morning loop is: unpack the product sentence into jobs; mark every leader figure as a claim; name the system of record; design the metric; print the simple rival; write one memo row per job; rank without promoting a wish.

## 6. Decision rules

Use these rules when the folder is thick and the room wants a model name.

1. **Design the metric before the family.** Name the unit, the clock, the success event, the slice, and the rival. T16 carries the measurement design.
2. **If a person already owns the decision, mark the work blocked.** In a health setting, a clinician assigns urgency. The assistant hands emergency wording to a human. These topics give no care protocol.
3. **Prefer a query when the fact already sits in a named table and the decision is a read.** The reply matches the query result.
4. **Prefer a rule when a written condition already specifies the decision.** Name the inputs, the threshold or closed list, and the action.
5. **Prefer a workflow when the path is known and consistency matters.** Keep a deterministic path when that path can do the work. An agent waits until the number of steps cannot be predicted.
6. **Prefer a forecast family for a future count or value.** Start with seasonal naive, mean, and last-value naive. Score on a later window.
7. **Prefer extraction when the job is a named field in text.** A closed official list measures official-name coverage. Everyday wording still has to be read.
8. **Prefer classical machine learning for a score from labeled columns, after a consistent label and a leakage-safe split.** Hold out the unit you will see at prediction time.
9. **Prefer retrieval when the answer is a document that can change.** Start with BM25, filter to the document in force, and cite the span the reader may see.
10. **Prefer a tool call when the fact lives in a live system.** The application executes. The reply matches the tool result. Place the call inside a workflow when the path is known.
11. **If a language model is still required, start with a prompt and an evaluation set.** Diagnose leftover failures on the context axis and the behavior axis.
12. **Retrieve for missing facts. Adapt weights only for leftover form or behavior** after a scored prompt baseline.
13. **Join two families only when the problem needs both.** Most problems take one family.
14. **Keep the current process as a rival.** Google Rule 25: the decision the desk takes matters more than a pretty score.
15. **Write what would change the family, and rank without promoting a wish.**
16. **Keep identifying sample rows out of prompts.** User text, letters, retrieved documents, and tool text are untrusted inputs.
17. **Measurement and choice come before the thin slice.** A family memo is the professional product of the choice.

## 7. Foundations at working depth

### 7.1 The decision procedure

Name five objects before a family word: the **decision** and its moment; the **owner**, blocked when that owner is a named person whose judgment the organization already requires; the **fact location**; the **harm** of a wrong answer; and the **gate**, meaning metric, rival, and remaining constraints. Then walk the course order: blocked if a person owns the decision; query, rule, or workflow if the fact is in a table; seasonal baseline for a future count; extraction for a named field in text; classical machine learning on a leakage-safe split for a score from labeled columns; retrieval and citation for a changing document; a tool call for a live fact, inside a workflow when the path is known; a prompt and evaluation set if a language model is still required. Retrieve for missing facts. Adapt weights only for leftover form or behavior. The **model register** is the system of record for serving. An alias, a slide, or an unapproved hash is a display.

### 7.2 Query

A query is a read against the system of record. SQL is the usual form. The professional properties are determinism, a named clock, and a reply that matches the returned row. Use a query for a count, a stored status field, an on-hand quantity, a median on a named start column, or a list filtered by a stored key.

Name event time and processing time when the query feeds a wait or a cycle figure. **Event time** is when the business fact happened. **Processing time** is when a system recorded it. A mart can be the table a chart reads and still disagree with the operational register. Name both when they disagree.

When a fact lives in a table, compare a SQL path with a token path after the family is named. Count tokens, read today's rates from the client's current sheet, and place that product beside the query path. Freeze no vendor brochure price. Residency can close the cheaper public rate. A token path that restates a table fact still loses on family. The rival is the current report. The reopener is a missing table or a clock the board later changes.

### 7.3 Rule

A rule is a written condition that already specifies the decision. The inputs, the threshold or closed list, and the action are named. Use a rule when policy already says what happens: reorder below a published minimum; return a file when a required drawing is absent; route a closed-list emergency phrase to a human. The system of record is the document or configuration in force. A draft is a display.

The rival is the current human application of the same rule. A classifier trained to rediscover a published threshold is the refused heavier family. If the decision is the condition, write rule. If the decision is the sequence of steps, write workflow. A residual class the written rule leaves to a person stays with that person.

### 7.4 Workflow

A workflow orchestrates steps through a predefined code path. Anthropic distinguishes this from an agent: a workflow follows a path the engineer wrote; an agent lets the model direct its own process and tool use. Use a workflow when the steps can be written down and consistency matters. Compounding errors stay smaller because the path does not invent extra turns.

Use a workflow for intake, booking and release, issue of a part, a known approval chain, or a status path that always fetches one record and then replies. A human step belongs on the path when a write is irreversible or when a person still owns the next decision. T38 carries human-in-the-loop depth. The rival is the current desk path. An open-ended agent loop on a path the supervisors can already recite is the refused heavier family. A tool call can sit inside a workflow. Write both when both are true.

### 7.5 Classical machine learning

Classical machine learning produces a score or a class from columns in a table. It becomes a candidate when the label is a column, the features exist before the decision moment, and a cheaper dummy or heuristic fails the gate the desk cares about.

The label is a data object. Andrew Ng treats a consistent outcome definition as a first lever. Two clerks who mark the same event with different clocks have produced two labels under one column name. Write the label rule, the marker, and the clock before a score enters the memo.

Leakage is information the model can see while it is built and scored, and will lack at prediction time. Hold out the unit you will see at prediction time. A **row split** can place the same identity on both sides. A **person split**, or the matching identity split for a work order or a vessel, keeps that identity entirely in or entirely out. Leave unread any column filled after the event that repeats the label. Fit imputers, scalers, and vocabularies on training rows only. Print dummy majority beside accuracy, precision, recall, and F1 when the classes are uneven. The memo uses the honest split. T16 and T27 carry the checklist.

### 7.6 Forecast

A forecast is a statement about a future count or a future value. Hyndman and Athanasopoulos define mean, naive, seasonal naive, and drift as the simple rivals. For monthly data, seasonal naive sets every future March equal to the last observed March.

Train on earlier periods. Score on a later window. A random shuffle of months is temporal leakage. MAE stays in the units of the series. MASE scales that error when two series must be compared. Pinball grades a quantile forecast when the desk staffs to a cover level. MAPE is a poor default: it is undefined at zero and unstable near zero. T28 carries the forecast depth. The rival is the closer of seasonal naive, mean, and last-value naive on the same later window.

### 7.7 Extraction

Extraction pulls one named field out of text and gives it a name: a part number, a policy number, a district, a date, or a document type. The success event is that the field was present in the source and correctly named in the output. A closed official list measures coverage of official names. Everyday wording and shop slang stay uncounted on that list.

Structured output can constrain the reply to a schema. Shape is parseable. Truth remains a separate check against the source text. Extraction can be a prompt with a schema, a classical sequence model, or a later adapter if leftover form remains. The family word on the first memo is extraction. Join retrieval when a return or a citation still has to name the rule in force.

### 7.8 Retrieval

Retrieval answers from a document or a table the reader may see, and cites that source. The weights stay as they were. The course also calls this RAG when a language model phrases the retrieved span. Huyen's public guidance is to use retrieval for facts that change: a circular, an hours table, a required-document list, a site-specific safety notice.

Start with **BM25** when term matching can find the page. BM25 scores a document against a query by the terms they share. A rare term weighs more than a common term. Term frequency saturates. Length normalization keeps a long page from winning merely by being long. Robertson and Zaragoza's 2009 review is the public statement. A hyphenated circular code can miss under embeddings and hit under BM25. The first retrieval path is lexical ranking, an in-force filter, and a citation rule.

A search hit is a candidate. A citation is the in-force span the asker may see. A superseded circular can rank high and still fail citation. Audience matters: public, staff, or restricted. The rival is the clerk's current lookup, or BM25 without a vector store. Fine-tuning used to store this season's hours is the refused heavier family. On OpenAI's matrix, an absent circular is a context failure. A present page written in the wrong form is a behavior failure.

### 7.9 Tool call

A tool is one action the application may call. A tool call is required when a fact lives in a live system and must be fetched before it can be stated. The model proposes. The application executes. A number in the reply matches the tool result. Structured output buys parseability of the tool arguments. Authorization and the live row remain outside the schema.

Use a tool call for live status, a moving on-hand quantity, a queue count, or any figure that would drift if it were written into a prompt. The register row is the grade. Place the call inside a workflow when the path is known: identify the record, fetch the field, reply, stop. Use an agent only when the number of steps cannot be predicted. T35 carries tools, workflows, and agents. User text and tool text are untrusted inputs. The application still checks authorization before it executes.

### 7.10 Language model

A language model predicts tokens from context. It is a candidate when the remaining job is language: phrasing a retrieved page, proposing a tool call, filling a schema from messy text, or following a house style. A cheaper family already holds the job when the fact is a table query, a written rule or workflow, a future count, a live record, or a person-owned decision.

If a language model is still required, start with a prompt and an evaluation set. OpenAI's accuracy guide treats that start as the usual path, because the evaluation set forces a definition of success.

| Leftover failure | Axis | First lever |
| --- | --- | --- |
| Missing, stale, or private fact | Context | Retrieve, add reference text, or call a tool |
| Inconsistent format, tone, or instruction-following | Behavior | Clearer instructions, examples, schema; later an adapter |
| Live fact answered from memory | Family error | Tool call |
| Person-owned decision | Ownership | Blocked |

The levers stack when both context and behavior remain. Extra retrieved context can add noise to a form task the model had already learned. The rival is the prompt baseline on the same evaluation set.

### 7.11 Adapter

An adapter is a small registered fine-tune. The base model stays frozen. The adapter learns leftover form or behavior from allowed examples and is registered before it is served. LoRA and QLoRA fit that adapter inside a quota. T34 carries adaptation depth.

Use an adapter when a scored prompt baseline still fails on form or behavior: house shorthand, a required schema, a stable intent class, a catalog name in the client's form. Hours, fees, required drawings, and circular checklists remain retrieval. An adapter can memorize identifiers from training text. Training material is labeled, scanned, and kept in the allowed zone. The rival is the repaired prompt on the same slice. An adapter ships only if it beats that baseline and still meets cost, latency, privacy, quota, and ownership gates.

### 7.12 Blocked work, match, and the reason cell

Blocked means a named person already owns the decision. Record the owner, the harm of a machine ranking, and the refused build. A claimed annual impact, a cheap local model, and a sponsor sentence leave the row blocked. A reopener exists when a written rule later specifies a narrow class that a query can move, leaving residual judgment with the person. In a health setting, clinical urgency stays with a clinician. Emergency wording is handed to a human. The assistant does not grade urgency, diagnose, or advise on care.

Two spellings of one identity are a record-linkage problem. Fellegi and Sunter yield match, possible match, and non-match. Possible matches go to a clerical review. A false merge is usually worse than a missed link. On a family memo, this job is no-model.

Cost is a later gate. Residency comes first. Identifying fields stay in the zone the client allows. Logs, traces, embeddings, backups, and vendor telemetry are copies. The reason cell names the decision, the metric, the system of record, the rival, the refused heavier family, and the reopener.

## 8. Worked example on a parallel case

Qasr Industrial is an invented two-site manufacturer. Qasr North and Qasr South run maintenance desks and a shared spare-parts catalog. Nothing in this vignette is a real plant, a real technician, or a real incident record. The figures below are invented for this parallel case.

The maintenance director asks for "an AI stores copilot, live before the summer shutdown, that answers every technician, issues every part, and decides which machines may restart after a stop." That sentence is a claim.

The invented folder lists ten jobs.

1. Technicians ask for the on-hand count of a named catalog item.
2. The written stores policy already says when to raise a purchase.
3. A part issue follows a known path: request, store check, supervisor confirm, issue.
4. Some work orders miss the promised return-to-service window.
5. Monthly consumption of a critical gasket misses the busy months.
6. Technician notes name parts in shop slang, and the catalog needs a named part number.
7. Isolation steps live in a site circular that changed last month.
8. The desk is asked where a named work order stands.
9. After a prompt baseline, replies still write catalog names in shop slang and skip the required part-number form.
10. The sponsor wants the copilot to decide which stopped machines may restart.

A board pack prints a median return-to-service of 11 hours and names the column `opened_at`. The column name is a fact. The median is a claim. A vendor note gives a containment of 68 percent from another manufacturer's pilot and states that the pilot is not Qasr. Containment is a handling share. The sponsor's office claims an annual impact of 3.4 million riyals. That figure stays in the claims table.

Counted figures from the invented catalog extract sit beside those claims. Catalog item GS-441 shows 17 units on hand at Qasr North. The operational work-order register, started at first complete isolation, shows a median of 16 hours among closed orders, and still holds 23 orders with no return-to-service time. Naming the clock remains the first act.

### 8.1 Design the metric, then print simple rivals

**On-hand.** Unit: catalog item at a named site. Success event: the reply states the catalog count. Rival: the clerk lookup. GS-441 at Qasr North is 17.

**Reorder.** Success event: a purchase is raised when on-hand is below the published minimum. The policy in force sets the GS-441 minimum at 12. On-hand 17 leaves the purchase unraised.

**Issue path.** Success event: the request reaches issue or a named refusal, with supervisor confirm recorded before issue. Rival: the current desk path.

**Missed window.** Unit: the work order. Features must exist before the promised window ends. Rival: dummy majority, then a one-feature heuristic, on a split that keeps an asset identity entirely in or entirely out. On 150 invented scoring orders, 108 returned inside the window and 42 missed. Dummy accuracy is 0.72, with miss-recall 0.00. The one-feature rule flags a miss when the same asset already missed once in the prior 90 days. On the identity split it scores accuracy 0.49 and miss-recall 0.55. A row split prints accuracy 0.83. The memo uses the identity line. A post-close column that repeats the miss stays unread.

**Note field.** On 60 invented notes, 21 contain a catalog code from the closed list. Shop names such as "the big gasket" stay uncounted.

**Circular.** Success event: the reply cites the circular in force for that site and date, and the steps match the cited page.

**Status.** On 50 invented messages, 14 contain the word "status." Nineteen ask "Where is my work order?" and omit that word. The keyword line is kept and marked weak.

**Form.** Success event: the catalog-name reply uses the catalog part number and the catalog short name. Rival: the scored prompt on the same evaluation set.

**Volume.** Train on 2024 and 2025. Score 2026. Invented GS-441 issues per month:

| Month | 2024 | 2025 | 2026 |
| --- | --- | --- | --- |
| January | 18 | 19 | 20 |
| February | 17 | 18 | 18 |
| March | 22 | 23 | 24 |
| April | 31 | 32 | 33 |
| May | 44 | 46 | 45 |
| June | 51 | 53 | 54 |
| July | 29 | 30 | 31 |
| August | 21 | 22 | 22 |
| September | 24 | 25 | 26 |
| October | 36 | 37 | 38 |
| November | 41 | 42 | 43 |
| December | 20 | 21 | 22 |

The mean of the 24 training months is 30.1 issues, with MAE 9.3 on 2026. Last-value naive uses December 2025, 21, and the MAE is 11.0. Seasonal naive uses the 2025 value of the same month, and the MAE is 0.8. A heavier forecast must beat 0.8 MAE on this same later window.

### 8.2 Assign a family and write the reason

**On-hand count.** Family: query. System of record: the spare-parts catalog. The fact already sits in a named table. Refused: a language model that estimates stock from memory. Reopener: a catalog that cannot return site-level on-hand.

**Purchase trigger.** Family: rule. System of record: the stores policy in force. The written minimum already specifies the decision. Refused: a classifier trained to rediscover the published minimum. Reopener: a policy revision.

**Part issue.** Family: workflow. System of record: the issue book, with supervisor confirm as a named step. The path is known, and issue is a write that waits for a person. Refused: an agent loop on a path the supervisors can recite. Reopener: a live issue interface that did not exist this morning.

**Missed return-to-service window.** Family: classical machine learning. System of record: the work-order register. Measured cell: identity-split accuracy 0.49 and miss-recall 0.55, with dummy accuracy 0.72 and leaking row-split accuracy 0.83 in the notes. Refused: the row-split score. Reopener: an issue workflow that already prevents the miss. The label rule still has to say what a miss is.

**Monthly gasket plan.** Family: forecast. System of record: the monthly issue table. Measured cell: seasonal naive MAE 0.8, with mean MAE 9.3 and last-value naive MAE 11.0 in the notes. Refused: a language model asked to predict the busy months. Reopener: a structural break that ends the old season.

**Part number in a technician note.** Family: extraction. System of record: the note, with the catalog as the closed list of legal codes. Measured cell: the closed-list line, marked as official-code coverage. Reopener: a structured catalog code already present on every note. If a refused issue still has to cite the catalog rule in force, join retrieval.

**Isolation steps.** Family: retrieval. System of record: the safety circular store. Start with BM25, filter to the circular in force, and cite the page. Refused: fine-tuning to store this month's isolation steps. Reopener: a structured isolation table. Identifying incident text stays in the allowed zone.

**Where a work order stands.** Family: tool call, inside a workflow. System of record: the work-order register. The reply matches the tool result. Measured cell: the keyword line, marked weak. Refused: a prompt that answers from memory. Reopener: a public status page the technician can already open.

**Catalog-name form after the prompt baseline.** Family: adapter, and only after the prompt baseline is scored. System of record: the model register, once an adapter is proposed. The leftover failure is form. Rival: the repaired prompt on the same evaluation set. Refused: an adapter proposed before the prompt baseline; an adapter trained to store on-hand counts or isolation steps.

**Machine restart after a stop.** Family: blocked. System of record: the named safety officer. A person already owns the decision. Refused: a language model that ranks machines as safe to restart. Reopener: a written rule that moves a narrow administrative class by a query, leaving residual restart judgment with the officer.

A language model remains a later candidate on two jobs only after the cheaper family is in place: phrasing a cited isolation page, and proposing the status tool call. The model proposes. The application executes.

### 8.3 Write the brief, and refuse

The brief keeps claims in the claims table, sizes with kinds, and a ranking that talks about jobs and files. You refuse a language model for the on-hand count, the purchase rule, the issue path, the monthly plan, the live status, and the officer's restart call. You refuse the vendor percent as Qasr's containment, the board median as a measurement, the row split, dummy accuracy as a miss detector, an adapter before the prompt baseline, and a build of the copilot on the measurement morning. You also write the reopeners.

## 9. Judgment under client constraints

Leaders' numbers arrive with politics attached. The largest money line is a ranking input. The first engineering act may still be to name a clock. Mark the director's ranking as the director's ranking. A ranking that copies the sponsor sentence has promoted a wish.

A board chart is a political object. Name the column. Keep the median as a claim. Write that a wait improved or worsened only when a measurement you hold, on a named clock, supports the sentence. Vendors sell containment. A claimed annual impact belongs in the claims table. Family choice and a person-owned decision stay independent of that figure.

Residency and classification come first. Identifying technician notes, incident text, and personal identifiers stay in the zone the client allows. A public-cloud model is for content the client has classed as public. Cost is a later gate. Write what would change the choice.

A possible-match identity stays in a review bucket. A weak honest baseline stays in the memo. A strong leaking baseline stays in the notes as a warning.

If the client is a health organization, a clinician assigns urgency. The assistant routes emergency wording to a human. These topics give no care protocol. The same blocked habit applies to a licensed adjuster on a coverage denial, a harbor master on a berth in a named weather window, or a safety officer on a restart.

A quota can close a large adapter. A stage gate can close a write path until a named owner signs. A missing live interface can close a tool call and leave a clerk lookup as the honest path. Write the constraint beside the family. Judgment on this topic is the memo.

## 10. Where this appears in an FDE engagement

Family choice appears whenever a client names problems and asks for a system. The first engagement movement that loads this topic is measurement and choice: leaders' figures arrive, baselines print, and each problem receives a family and a reason. The thin slice that follows must respect the family. A status job that was a tool call stays a tool call. An intake path that was a workflow stays a workflow. A person-owned decision stays blocked when a later assistant is allowed to speak.

The same choice returns when a later file arrives. A structured table can turn a retrieval job into a query. A leftover form failure can open an adapter after a prompt baseline. A later program week often revisits customization. Those first families stay on the revised memo.

The rehearsal client for this program is the fictional Al-Waha Health Cluster. This topic does not assign families to Al-Waha problems. Those assignments wait for the day's files, the printed baselines, and your own memo.

On a later client the nouns change. The procedure does not. Discovery interviews feed this choice. A clerk who already looks up a circular code is evidence that lexical retrieval is the current process. A supervisor who recites the issue path is evidence that a workflow is writable. A safety officer who already signs restarts is evidence that the row is blocked.

## 11. Failure modes

These failures are generic. They leave any rehearsal client's family assignments to that client's files.

Every problem receives a language model. The metric is designed after the model. A slide number is treated as the system of record. A claim is pasted into a measured cell. Query, rule, and workflow are collapsed into one unnamed model job. A known path becomes an agent. A live status is answered from memory. A changing circular is stored in weights. An adapter is proposed before a prompt baseline. Retrieval and adaptation are swapped. A future count is handed to a language model. A classical score enters the memo from a leaking split. Dummy majority is skipped. Seasonal naive is skipped. Blocked work is left unmarked. The ranking copies the sponsor. The reason cell is empty. Protected samples enter a prompt. The measurement morning becomes a build.

A second failure refuses every language model, including the leftover job of phrasing a cited page or proposing a tool call. The smallest method that can work includes a language model when the remaining job is language and the cheaper families have already been used.

A third failure stacks families on every row without a reason. Most problems take one family. A fourth failure lets a frozen brochure price choose a token path for a table fact. Family still follows the fact location.

The opposite habit is a metric, a baseline, a system of record, a family, and a reason.

## 12. Field checklist

- Treat leader figures as claims. Design the metric before the family.
- Name the decision, the owner, the fact location, and the harm. Mark blocked work when a person owns the decision.
- Table fact: query, rule, or workflow. Future count: seasonal baseline. Named field: extraction. Labeled columns: classical machine learning after an honest split. Changing document: retrieval and citation. Live fact: tool call.
- Language model last: prompt and evaluation set, then retrieval for missing facts, then an adapter only for leftover form or behavior.
- Name the system of record and the rival on every row. Compare SQL with tokens after the family is named.
- Keep identifying samples out of prompts. Write the reopener. In a health setting, leave clinical urgency with a clinician.

## 13. Artifact or evidence

The learner should be able to produce an **approach memo**. A later designer must be able to see the choice without calling the author.

For every problem the memo contains the problem in the desk's nouns; the decision, the user, and the harm; the family, including blocked when a person owns the decision; the measured or claimed size, labeled as such; the named metric; the citation; the system of record; the reason the family fits; the refused heavier family; and the reopener.

The system of record is a system: the register, the catalog, the issue book, the mart the chart actually reads, the document store, the volume table, or the named person who owns the decision. If a mart and a register disagree, name both. A sponsor money figure stays in the claim kind. Every measured cell points at a baseline line or a file.

The reason cell is an argument. A later reader should see why a query beat a token path, why a rule beat a classifier, why a workflow beat an agent, why a seasonal line is the forecast rival, why a live fact required a tool, why an adapter waited for a prompt baseline, and why a person-owned decision stayed blocked.

A second piece of evidence is a one-page refusal list: the heavier families you will not build this morning, and the constraint or the baseline that closed them. A family without a rival is a preference.

## 14. Course lookup

Open this topic on **Week 1 Day 02**, when the morning measures problems and chooses the smallest approach. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not unlock the day and does not contain lab answers.

The [course map](course-map.md) lists the other topics that morning typically needs: [T04](T04-outcome-metrics.md), [T07](T07-sql-messy-data.md), [T16](T16-baselines-measurement.md), [T27](T27-classical-ml.md), [T28](T28-forecasting.md), and [T31](T31-prompt-retrieve-adapt.md). T16 is the measurement prerequisite. T27 and T28 deepen two families after this topic has chosen them. T31 deepens the language-model customization split.

Week 1 Day 03 builds a thin slice that must respect the families chosen on Day 02. Week 3 Day 02 revisits prompt, retrieval, and adaptation on top of those families.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which four acts does that decision require?
2. Why does a metric come before a family?
3. What does blocked mean, and why does a cheap local model leave a person-owned decision blocked?
4. How do a query, a rule, and a workflow differ?
5. When is classical machine learning a candidate, and which two objects must exist before a score enters a memo?
6. Why does a future count start with seasonal naive, mean, and last-value naive?
7. Why start retrieval with BM25, an in-force filter, and a citation rule?
8. Why must a live status match a tool result?
9. What are the two leftover axes of a language-model evaluation, and when is an adapter a candidate?
10. On the Qasr Industrial desk, which family did each of the ten jobs receive, and which job stayed blocked?
11. What must a reason cell contain besides the family word?
12. What evidence would reopen a family after a later file arrives?

### Transfer prompt

Choose a real desk you know: a factory stores counter, a port gate, an insurer's claims intake, a municipal permit desk, a benefits portal. Keep rehearsal-client names off the page. Write one page. List eight to ten operational jobs. Mark definitions, clocks, identity jobs, and person-owned decisions. For each job, name the decision, the user, the harm, the system of record, the unit, the clock, and the rival. Assign a family and write a reason. Mark blocked work. Name one table fact for a query, one live fact for a tool, one changing document for BM25, one leftover form failure that could justify an adapter, and one leader figure marked as a claim. Name one job for which a language model would be the wrong first tool. Bring the page to the next teaching morning.

### Further reading

Summaries only. Open the page for the primary statement. Course frameworks: [Smallest approach that can work](<../Lecture Notes/frameworks.md>). Google Rules of Machine Learning: https://developers.google.com/machine-learning/guides/rules-of-ml. Huyen pitfalls, 16 January 2025: https://huyenchip.com/2025/01/16/ai-engineering-pitfalls.html. Huyen, *AI Engineering*. OpenAI accuracy guide: https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy. OpenAI agent guide: https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/. Anthropic, Building effective agents, 19 December 2024: https://www.anthropic.com/engineering/building-effective-agents. Ng, data-centric AI. Hyndman and Athanasopoulos, *FPP3*: https://otexts.com/fpp3/. Robertson and Zaragoza, BM25, 2009. Fellegi and Sunter, 1969. Hamel and Shankar, evals FAQ: https://hamel.dev/blog/posts/evals-faq/. Public sources date. Nothing here is legal advice. Course laws stay fictional.

## 16. Instructor slide spine

Keep 8 to 14 lean slides. One idea each. Few words. The topic is the after-class reference.

1. **Title.** Approach families. The smallest method that can work.
2. **The decision.** Name the decision, the owner, the fact, the harm. Then choose a family.
3. **Blocked.** A named person owns the decision. Record the owner. Stop the build.
4. **Where the fact lives.** Table, rule, path, series, text, document, live system, leftover form, person.
5. **No-model, three words.** Query reads. Rule decides. Workflow sequences.
6. **Score and count.** Classical machine learning after an honest split. Forecast after a seasonal rival.
7. **Text and documents.** Extraction names a field. Retrieval cites a document in force.
8. **Live facts.** Tool call. Reply matches the tool result. Workflow when the path is known.
9. **Language model last.** Prompt and evaluation set. Context axis. Behavior axis.
10. **Adapter.** Leftover form or behavior after a prompt baseline. Changing facts stay retrievable.
11. **The gate.** Beat the baseline. Meet cost, latency, privacy, residency, ownership.
12. **Qasr, one row.** On-hand count is a query. Restart stays blocked. Isolation is retrieval.
13. **The memo.** Family, metric, system of record, rival, refused heavier family, reopener.
14. **Lookup.** Week 1 Day 02. Measure, then choose. Build on a later morning.
