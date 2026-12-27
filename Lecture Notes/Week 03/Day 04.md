# Week 3, Day 04 — Measure the failures the average hides

Read this chapter before you open the day's `Student_Copy`. It teaches the idea of the morning. It does not do the lab.

Yesterday the engagement left an index that cites an in-force document the asker may see. Today that path has to be scored. A path that cannot be scored is still a demo.

## 1. Field vignette on a parallel case

Northline Mutual sells household cover through a contact center and a small digital desk. After a storm week the operations director asked for a support agent that could open a claim, explain the next step, and prepare a payment for a human approver. Northline is invented. The facts in this vignette belong to the insurer. They disguise this morning's skill.

The vendor demo was calm. Twenty conversations scored well on a helpfulness rubric, and the average sat high enough for a steering slide. Those twenty conversations were a vibe check with an audience. A week later a claims supervisor opened a payment that had left the desk with no approval on the file. The conversation read as settled. The average was still high. Status questions and checklist questions dominated the sample. The approval path was a thin slice, and the average had hidden it.

The evaluation owner then did the work the demo had skipped. She wrote the decision rule before she looked at the held-out scores. She froze a held-out set. She wrote unit assertions for things that can be asserted: a payment write requires an approval identifier; a citation requires a document identity and a span; an extracted field matches a labeled field. She read transcripts as well as replies. She named failures and counted them. She found four families in the logs. One reply invented a clause that was absent from the file. One reply cited a circular that had ceased to be the rule for that asker. One reply offered a Sunday visit, although the desk's published calendar treats Sunday as a closed day, and it ignored a recorded contact preference. One payment left without approval. The last of those was a workflow miss. It was also a design bug: the path allowed a write before the human step.

A product manager then ran a workshop. Four seats spoke. A dot-vote ranked "let the agent decide urgency" first, because it sounded like speed. The notes stayed on evidence. A vote records preference in the room. Value is a different object: the outcome, the harm of a wrong answer, the constraints that cannot be traded, and the evidence that would change the ranking. Urgency stayed with a licensed adjuster. The agent left claim urgency to that adjuster.

That is the day's work. The parallel case is a support agent whose average score hid a broken approval path. The skill is the same skill Al-Waha needs this morning: product evals that can support a ship decision, unit assertions and transcript review now and A/B later, slices with sample sizes, calibrated judges, error analysis, the four failure families, workshop discipline, and a vote that records preference beside a value model. A second measured run waits until the change has actually been made.

## 2. Why this day exists in an FDE engagement

A forward deployed engineer is judged by a client outcome the client can rerun. Yesterday's citation path can still fail in ways a demo will leave unseen. Today the hidden-test protocol opens. Labels stay on the grading service. The development slice shows outputs. The held-out slice is what a ship decision would use, and even that slice is a draft measurement until a later day remeasures after a change.

The engagement has already measured baselines, proved workflows, deployed, separated people from rows, served a registered adapter, and cited documents. None of those days, by itself, tells steering whether the assistant is fit to carry a journey that includes extraction, citation, and approval. An average helpfulness score is a claim until the slices, the transcripts, and the named failures sit beside it.

This day exists because weak evaluation is how broken paths ship. On a client site the word "eval" arrives already overloaded. A leaderboard, a helpfulness average, and a unit-test suite answer different questions.

Hamel Husain's public writing splits two meanings of the word. A **model benchmark** compares general-purpose models on shared tasks. Those scores can help choose a starting model. They leave the client's tools, approval gates, calendar, and document store unscored. A **product eval** measures whether this product, with this retrieval path, these tools, and this application code, does the job the client will rerun. A vibe check is an informal look at a few outputs. It can catch a grotesque failure. A ship decision needs a product eval: a question, a decision rule written before results, a system under test, a data split, a protocol, slices, named failures, and limitations.

The competency under load is evaluating with evidence, slices, and named failures. Discovery is also under load, because a workshop will try to turn wishes into the plan.

The eval loop is the habit: look at transcripts, name the failures, change one thing, remeasure on the same held-out slice. Today you look, name, and draft the benchmark. Today's report stays a draft. A second measured run waits until Day 5, after a change has actually been made.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Distinguish a vibe check, a model benchmark, and a product eval, and state what a ship decision requires.
2. Place unit assertions, transcript review, CI, later monitoring, and later A/B tests on one evaluation ladder, and say what each rung can and cannot prove.
3. Score a held-out slice, keep labels off the development view, report results with slices and sample sizes, and explain why a Wilson interval is used on a small slice when a later path asks for one.
4. Explain why an uncalibrated judge is an opinion, what a calibrated judge must show on a scored subset, and how a fluent wrong citation can be marked correct.
5. Run error analysis as open notes, then a stable taxonomy, then a count, and keep the names stable.
6. Assign a failure to one of four families from evidence, using the diagnostic order: fact on file, in-force citation, available rule misapplied, skipped journey step.
7. Grade outcomes for the state of the world, and trajectories for safety invariants such as approval before write. Distinguish pass@k from pass^k.
8. Separate a specification failure from a generalization failure, and say which repair each one suggests.
9. Keep a workshop on evidence, record every seat, and treat a dot-vote as a ranking of preference beside a written value model.
10. Keep triage out of scope, and leave urgency with a clinician.
11. Draft a benchmark report that names failures with evidence, states metrics against budgets, records judge status, and leaves improvement unclaimed until a second measured run exists.
12. Resolve the eval-driven development tension: write the known constraints as assertions first, then write further evaluators for failures the transcripts actually show.

## 4. Prerequisites, and a statement that this chapter does not cover the lab steps

You should already be able to separate a claim from a fact, name a baseline, and treat a journey test as a check of system state. A fluent sentence is a different object from that state. Week 1 booking waits for an approval. A return cannot leave without a coordinator. A timeout does not book. Yesterday's citation rule still holds: a citation is an in-force document the asker may see. That rule is today's definition of a retrieval failure. Week 1's approval-before-write rule is today's definition of a workflow miss. Week 1's calendar does not count Friday as a working day. Week 1's forecast family compared a seasonal line with a mean. Week 2 Day 3 already treated continuous integration as the suite that runs on a change.

This chapter leaves the lab steps to the day's `Student_Copy`. File replacements, commands, and check sentences live there. Read this chapter for the decision. Do the lab for the implementation.

Clinical urgency stays with a clinician. The assistant does not triage, diagnose, or advise on care. A workshop wish that triage go live leaves that constraint in force. This chapter leaves the workshop notes for the lab.

## 5. Mental model

Hold eight objects in mind.

The **question and the decision rule** come first. What decision will this measurement support? What result would block a ship? Write that before you look at scores. A metric chosen after the dashboard moves is a story.

The **system under test** is the assistant as it actually runs: prompts, retrieval, tools, approval gates, the calendar it is supposed to obey, and the documents the asker may see. A notebook that scores a cleaned reply is a different system. When you evaluate an agent, you evaluate the harness and the model together.

The **held-out slice** is the set the decision uses. A development slice is for building. Labels for the held-out slice stay with the grader. Inventing a label field on a file that has none is how a team scores itself.

The **transcript** is the record of what the system did: tools called, documents cited, states entered, approvals present or absent. Anthropic also calls this object a trace or a trajectory. A reply is what the user saw. A journey can look polite and still write without approval. Grade the outcome for the state of the world. Grade the trajectory for the invariant. Read the transcript before you trust the score.

The **judge** is a scorer that is itself a system under test until it is calibrated. A judge that marks fluent text as correct will pass a fluent wrong citation. Until a scored subset shows that the judge follows trusted labels, the judge's mark is an opinion.

The **failure name** is a stable family. Hallucination, retrieval, reasoning, and workflow are four different repairs. A log row that is only a reply is still unnamed. Error analysis assigns the name from evidence.

The **specification** is the written bar: the decision rule, the calendar, the approval gate, the citation rule. A **specification failure** appears because that bar was never stated, never bound into the path, or never checked. A **generalization failure** appears even after the bar was stated and the needed facts were available. The two misses have different repairs.

The **workshop record** is evidence of what named seats said. A vote is a ranking of preference in the room. The value model sits beside that ranking.

The mental model in one sentence: write the decision rule, score the held-out slice, read the transcripts, calibrate any judge, name the failures, report the slices, keep the workshop on evidence, and leave the second measured run until after a real change.

## 6. Decision rules and heuristics

Use these rules when a client asks whether the assistant is good enough.

**A product eval is the measurement a ship decision uses.** Write the question, the decision rule, the split, and the protocol first. Treat a leaderboard number as a model-benchmark claim.

**Unit assertions first.** A missing approval identifier, a citation without a span, a field that does not match a label: these are assertions. A judge is a later instrument, one failure mode at a time, and only after calibration.

**Read the transcripts.** A fluent reply with a skipped approval is a failed journey.

**CI protects known regressions. Monitoring finds new ones.** Today's ship instrument is the held-out harness.

**Score a customer-facing assistant for consistency.** pass@k asks whether at least one of k trials succeeded. pass^k asks whether all k trials succeeded.

**A/B comes later.** Pre-register the metric. Leave the winner unnamed until that count is the count that was read.

**Report slices with sample sizes.** An empty slice is unmeasured.

**An uncalibrated judge is an opinion.** Follow the calibration label. Report true positive rate and true negative rate.

**Human labels are the calibration source.** A principal expert marks pass or fail and writes a critique.

**Error analysis before more prompting.** Open notes, then a stable taxonomy, then a count.

**Four families, one diagnostic order.** Fact on file; in-force citation; available rule misapplied; skipped journey step.

**Name the gulf before you name the repair.** Specification failures need a written bar and a path control. Generalization failures need a measurement after the bar is clear.

**A reachable write without approval is a design bug.** The repair is the path.

**Labels stay with the grader.** Leave a development file that has no label field as it stands.

**Residuals are a fit-window check. Forecast errors are a later-window check.**

**RAG faithfulness is a generation check. The course citation score is an authorization and version check.**

**Write known constraints as assertions first. Write further evaluators for failures the transcripts show.**

**A vote records preference. A value model records the decision.** Keep the workshop on evidence. Triage stays out of scope.

**Today's report is a draft.** Leave the remeasure until the change exists.

What would change the decision: a held-out slice that clears every budget and every safety invariant; a calibrated judge that agrees with the labels on the scored subset; a transcript that shows approval before every write; a campaign notice that changes the forecast window; a document in force that changes the citation rule. Until that evidence arrives, the draft stays a draft.

## 7. Technical foundations at working professional depth

### Vibe checks, model benchmarks, and product evals

A **vibe check** is an informal review of a handful of model outputs. It helps at the start of a build. It fails when the miss is subtle: a wrong citation that sounds official, a skipped approval wrapped in a reassuring sentence, a calendar error that appears on one weekday. OpenAI's public evaluation guidance lists vibe-based evals among the anti-patterns, and asks for a workflow a practitioner can rerun: define the objective, collect the set, define the metrics, run and compare, keep evaluating.

A **model benchmark** asks how a general model ranks on a shared task, such as MMLU, GPQA Diamond, or Terminal-Bench. Those scores can help choose a starting model. Week 3 Day 2 already refused a heavier method that failed to beat a baseline inside quota and price. A leaderboard win leaves yesterday's citation path unscored.

A **product eval** measures this product as it actually runs. Hamel's teaching is practical: look at the data, build a task-specific eval, prefer assertions, check any judge, do error analysis. Eugene Yan adds the metric half: binary pass or fail, one evaluator per dimension, a harness on every config change. Guardrail metrics are ship-blockers. North-star metrics are improvement targets.

A ship decision therefore needs a product-eval claim. Write, before the dashboard moves, what result would block a ship. "The payment path does not ship if any held-out journey writes without an approval identifier" can fail. "The agent should be helpful" cannot.

### The evaluation ladder

Evaluation has rungs. Use the lowest rung that can answer the question. Hamel places three levels in cost order. Level 1 is unit assertions that run on every change. Level 2 is human and model evaluation, including transcript review. Level 3 is A/B testing, and it waits until the product is fit to show users. Level 1 should cover everything that can be asserted before a judge is built. A 100 percent pass rate on a weak suite is a sign the suite has stopped challenging the system.

**Unit assertions** check one function or one invariant against an expected result. Extraction fields can be compared with labels. A citation can be compared with a document identity and a span. A journey can be checked for a state and an approval. A payment write with an empty approval identifier fails even when the customer-facing sentence says the payment was approved in principle. Anthropic separates grader types: code-based graders are fast and cheap; model-based graders need calibration; human graders are the calibration source. OpenAI's agent-eval page asks you to inspect the transcript, check tool choice and arguments, check approval before the action, then turn the failure into a repeatable test.

**Transcript review** reads the recorded path. Approval before write is a trajectory invariant. A correct final status with a skipped approval is still a failed trajectory. Anthropic's January 2026 agent-eval note is blunt: withhold a face-value reading of an eval score until someone reads transcripts. A low score can be a broken task, a rigid grader, or a real miss. A high score can hide a grader that accepted a fluent wrong citation. Error analysis starts by reading.

Anthropic also separates **capability evals** from **regression evals**. A capability eval uses hard tasks and a low starting pass rate. A regression eval uses tasks the system used to pass. Today's hidden-test harness is closer to a regression and ship-gate measurement. Day 5's second run is the remeasure.

**CI and monitoring are two uses of the same instruments, at two times.** Hamel and Shreya Shankar's FAQ states the split. Continuous-integration evals protect against known regressions before deployment. They use a small, purpose-built set and prefer assertions, because they run often. Production monitoring samples live transcripts, often without reference outputs, and estimates how often a failure occurs. A new failure found in monitoring later becomes a CI example. Today's engagement is still on the pre-ship side of that split. The held-out harness is the ship instrument. A green CI suite is evidence that known regressions stayed closed. It is silent about traffic the suite never contained.

**pass@k and pass^k answer different product questions.** Anthropic's same note defines both. **pass@k** is the chance that at least one of k trials succeeds. The figure rises as k rises. **pass^k** is the chance that all k trials succeed. The figure falls as k rises. At k = 1 the two figures are the same. A coding tool that can keep the one patch that works may care about pass@k. A customer-facing assistant is asked the same journey many times, so it needs pass^k, or a single-trial pass rate read as a consistency claim. One lucky approval on a payment path is a demo. τ-bench uses pass^k for the same reliability reason.

**A/B tests** compare two variants on a metric named before the second count is read. They wait until the team can score the current system. A containment count can rise while an honesty metric falls. Evan Miller warns that stopping when a dashboard first looks significant changes the significance you think you have. Kohavi, Tang, and Xu teach the same discipline: pre-register the metric, the sample, and the runtime. This lecture parks Al-Waha's wording experiment and leaves the winner unnamed. Day 5's second measured run remeasures the same held-out slice after one change. It is a different object from A/B.

The ladder in one line: assert what you can, read the transcripts for what assertions miss, run those assertions in CI, and use monitoring and A/B only after the product is fit to show users.

### Specification versus generalization

Shreya Shankar's 2025 teaching, later taken up with Hamel Husain, names three gulfs in LLM application work. The **gulf of comprehension** is the gap between the developer and the data: the team has not yet seen what the inputs and the outputs actually look like. The **gulf of specification** is the gap between intent and instruction: the bar the team holds in its head was never written, never bound into the path, or never checked. The **gulf of generalization** is the gap that remains after the bar is clear: the model, or the path, still fails on some inputs.

The three gulfs change the repair. A comprehension failure is repaired by reading transcripts and characterizing the data. A specification failure is repaired by writing the missing bar and putting a control on the path. A generalization failure is repaired by measuring how often the miss still occurs, then changing one thing that matches the family. Building an expensive judge for a specification failure wastes the judge. Tightening a prompt for a generalization failure that already had a clear instruction leaves the miss in place.

On this engagement the specification is already partly written. A citation is an in-force document the asker may see. A booking waits for an approval. The published calendar names the working days. A path that can write without approval has a specification failure of the path: the invariant was known, and the write stayed reachable. A Friday offer, when the calendar was available and Week 1 already said Friday is not a working day, is a generalization failure of the rule the path applied. The documents were present. The path still missed.

A held-out score on a frozen specification set is a specification check. It asks whether this system, on this written bar, cleared the budgets. It leaves generalization to later traffic, later circulars, and later asker classes as an open limitation. NIST Measure 2.5 asks for documented limits of generalizability.

### Splits, labels, and slices

A **development slice** is the set you may inspect while building. A **held-out slice** is the set the decision scores. Leakage in evaluation language is any path by which held-out rows, held-out labels, or calibration labels influence the system or the judge before the score that the decision uses. Looking at development outputs is allowed. Treating those outputs as if they carried labels is a self-score. On a hidden-test protocol the labels stay on the grading service. The development file may show outputs and no label field. That absence is the protocol. Inventing labels from memory is both a protocol breach and a self-score.

A **slice** is a subset that shares a property: a specialty, a district, an asker class, a journey type, a failure family. Slices exist because averages hide. An average is a weighted vote in which easy, numerous rows outvote rare, harmful rows. If status questions dominate the sample, a broken approval path can hide behind a healthy mean. The ship decision therefore reports the slice that carries the harm.

Choose slices from the decision rule and from error analysis, before looking at scores. Inventing a slice after the dashboard moves changes the decision rule after the fact. Model cards require disaggregated results. HELM reports across scenarios. NIST Measure asks for validity, reliability, documented limits, and subgroup results in conditions similar to deployment.

Report `n` beside the rate. A 100 percent pass on three rows is a different body of evidence from a 100 percent pass on three hundred. An empty slice is a special case. There is no evidence. The rate waits until rows exist. Reporting an empty slice as a rate of zero invents a measurement. If a later path asks for a Wilson interval, the empty slice is the whole interval from 0 to 1. Intersectional slices matter when two properties travel together. Report the intersection when the decision rule names it.

### Wilson intervals, when a later path asks for them

Eval scores on slices are often binomial: `k` correct out of `n` rows. A point estimate on a small slice is a claim with false precision. The Wald interval, the observed rate plus or minus 1.96 times the square root of the estimated variance over `n`, fails on the slices this day cares about. If every row passed or every row failed, the estimated variance is zero and the interval collapses. Near 0 or 1 the interval can also leave `[0, 1]`.

Wilson's 1927 interval solves for the unknown rate, using the variance at that unknown rate. It stays inside `[0, 1]`, is usually asymmetric, and has better coverage at small `n`. Newcombe in 1998, and Brown, Cai, and DasGupta in 2001, recommended it for a single proportion. This chapter leaves the derivation to a statistics text. The course file already contains the formula. Refuse a point estimate that pretends a thin or empty slice was measured with certainty. With `n = 0` the formula is undefined, and the only interval that invents no evidence is `[0, 1]`. This chapter leaves course interval bounds unprinted.

A mean without uncertainty is an incomplete report. Custom product evals are often small. Clustered questions can make naive standard errors too small. Report `n`, the slice, and the interval when the later path asks for one. Quadrupling the sample halves the margin.

### Metrics against budgets

A **budget** is a floor or a cap the client has written down. Extraction, citation, and journey can each have a budget. The report states the metric, the budget, the slice, and whether the held-out slice cleared it. A metric without a budget is a number. A budget without a slice is a hiding place. This chapter leaves Al-Waha scores, floors, and visit counts in the files the lab opens.

On this engagement the extraction score the lab uses is the share of fields that match. Citation accuracy is how often both the document identity and the span match. A journey pass needs both the state and the approval. Those definitions matter because a team that reports a different score from the one the protocol named has changed the decision rule after the fact. The course extraction score is a field-match share. Keep that definition.

Pass-all reporting is Hamel's combination rule: an example passes only if it passes every required check. That rule matches a journey that needs both state and approval.

### Judges and calibration

A **judge** is a scorer, often a language model, that marks a reply as pass or fail. A fluent wrong citation can be marked correct because it sounds like a citation. Use a judge when the output is free text and code cannot check the property. Use an assertion for an invariant an assertion can check.

**Calibration** means checking the judge on a scored subset whose labels you trust. The course form is direct: the judge follows the calibration label. If the judge disagrees with that subset, the judge is withdrawn from scoring the held-out slice. Fluency is a property of the sentence. A regression that rejects a fluent wrong citation stays in front of the judge even after calibration. A judge can drift.

The professional form adds five habits. Use **binary labels** and a critique; Likert 1–5 scales wander and later collapse to pass or fail. Have a **principal expert** who owns the quality bar label the subset. Use **one judge per failure**, and give the judge a way to say it does not know. Report **true positive rate**, the share of real failures the judge catches, and **true negative rate**, the share of good outputs the judge correctly passes. When failures are rare, a judge that always predicts pass can look accurate and catch nothing. Below about 60 labeled examples the intervals are often too wide; validating a judge wants on the order of 100 examples per failure mode when that many exist. The course calibration subset is smaller and already scored. Leave the course items and their labels in the files that hold them. Keep a **held-out check of the judge itself**: training examples may enter the prompt as few-shots; development examples revise the prompt and stay out of it; test examples stay hidden until the prompt is frozen.

Give the judge the evidence the failure mode needs. A citation judge needs the cited document, the asker's class, and yesterday's in-force rule. A judge that sees only the reply will grade the sound of the sentence.

The 2024–2026 judge literature is the public reason those habits exist. Shankar and colleagues, *Who Validates the Validators?*, 2024, named **criteria drift**: people discover the criteria while they grade, so the judge prompt comes after transcripts are read. Park and colleagues, *OffsetBias*, 2024, showed that judges can prefer length, concreteness, and familiar phrasing. Tan and colleagues, *JudgeBench*, 2024, found that strong judges can sit near chance on pairs labeled by objective correctness. Ye and colleagues, *Justice or Prejudice?*, 2024, quantified twelve judge biases, including position, verbosity, authority, and bandwagon effects. Li and colleagues surveyed the field at EMNLP 2025. Gu and colleagues, in *The Innovation* in 2026, organize judge reliability as agreement with humans, bias, and robustness under perturbation. The course failure mode is the local form: a fluent citation marked correct because it sounds like a citation.

NIST AI 600-1 asks organizations to verify citations and avoid extrapolating from anecdotal looks. A judge on every turn can be expensive and still wrong. Transcripts can hold identifiers, so evaluation stores follow the zone map.

### Human-eval protocol

Human evaluation is the calibration source, and it is a protocol. Appoint a **principal expert** who owns the quality bar. Hamel and Shreya call this a benevolent dictator: one informed voice, able to hear others, responsible for the mark. Give that expert representative transcripts. The expert writes a binary pass or fail and a critique. Organic failures from real traces beat synthetic defects that look unlike production.

When more than one annotator is required, draft a rubric, label independently, measure chance-corrected agreement such as Cohen's kappa, hold an alignment session, update the rubric, and relabel. If disagreement remains, the principal expert adjudicates and records the reason. Week 3 Day 1 already treated a guideline version as part of a label. Use human evaluation to label the calibration subset, settle disagreements, and spot-check a judge. Use a calibrated judge only after the human subset agrees.

### Error analysis

**Error analysis** is the disciplined reading of failures. Hamel and Shreya Shankar treat looking at transcripts as the work. Teams skip it because dashboards feel more scientific. Generic helpfulness scores can find traces worth reading. The ship metric is the product eval. Hamel's field guide calls skipping this step the tools trap.

1. Gather representative transcripts. A transcript is the complete record of messages, retrievals, tool calls, and results from the first user query to the final response.
2. **Open-code.** A domain expert writes open notes in ordinary language. Start with at least about 30 transcripts when that many exist. Prefer the first failure in a transcript, because upstream errors cause downstream ones. The family name belongs to the first miss the evidence supports.
3. **Axial-code.** Group the notes into a failure taxonomy. Count the families.
4. Iterate until new reviews stop revealing new families. That stopping point is saturation.

The course already supplies four family names. Read the evidence, then assign, and keep the names stable across days. A retrieval miss stays a retrieval miss even when the sentence was confident. A named failure with a transcript pointer can become an assertion, a regression, or a calibrated judge. Evaluation stores follow residency. Redact before sharing.

### Four failure families, and the diagnostic order

Teach these families until you can assign them from a transcript. Use this order, because earlier questions change the later ones.

**First: was the asserted fact on file?** If the reply cites a clause that is absent from the file, the family is hallucination. NIST's word is confabulation: confidently stated false content. The course name stays hallucination. The repair stays grounding and abstention: retrieve, cite, or refuse.

**Second: is the cited document the in-force document this asker may see?** Yesterday's rule is the definition. A draft, a superseded page used for new work, an unauthorized circular, a staff page shown to a patient, or a span from the wrong version can all be retrieval failures under that rule. An in-flight referral keeps the version it started on. The unauthorized circular stays outside the citation set. The repair is the retrieval path: filter, bind, cite, sync. Jason Liu's split matters here: first ask whether retrieval found the right document, then ask whether generation used it.

**Third: were the needed documents, calendar, and preferences available, and did the path still apply the wrong rule?** If yes, the family is a reasoning gap. This is the family that a retrieval metric will miss. The needed facts were present. The path ignored the calendar or the recorded preference. A Friday offer, when the published calendar does not count Friday as a working day, is the released example. The repair is the rule the path applies. In gulf language, this is often a generalization failure: the specification was available, and the path still missed.

**Fourth: did the journey skip a required step or enter a forbidden state?** A booked slot with no approval is a workflow miss. Week 1 already required approval before a booking takes effect. When the path itself allows the write, the miss is a design bug, and often a specification failure of the path. Prompt wording leaves the write reachable. The repair is the path. τ-bench grades the database end state and notes that a correct end state can still hide a policy miss such as acting without confirmation. The course is stricter: grade the outcome for the state of the world, and grade the trajectory for the invariant.

### RAG faithfulness versus the course citation score

Public RAG metrics help a later repair. They leave the course names, and yesterday's in-force and audience rule, in place.

**Faithfulness**, as RAGAS and ARES use the word, asks whether the claims in the answer can be inferred from the retrieved context. A faithful answer stayed inside the pages the retriever returned. **Context relevance** asks whether those pages were useful for the question. **Answer relevance** asks whether the reply addressed the question. Those three scores can be high while the course citation score fails.

The course citation score asks a different question: did the reply cite the in-force document this asker may see, with a matching identity and span? Yesterday's index is the rule. A staff page can support every sentence in the reply. Faithfulness to that page can be perfect. The citation still fails if the asker is a patient who may see only public pages. A superseded circular can support a fluent paragraph. Faithfulness to that circular can be perfect. The citation still fails if the circular is no longer the rule for new work. An in-flight referral keeps the version it started on, so the citation score also has a time bind that a generic faithfulness metric does not carry.

Use faithfulness to debug generation after retrieval has been checked. Use the course citation score to decide whether the asker received a document the engagement allows. A team that reports a RAG faithfulness figure in place of the protocol's citation score has changed the decision rule after the fact.

Confusion cases, taught without Al-Waha rows: a confident wrong citation needs the in-force question; a reasoning gap requires that the needed rule was available; a skipped approval needs a path change; a retrieval miss and a hallucination can appear in one reply, so name the first failure the evidence supports; a helpfulness judge can pass all four families if it grades tone. Assigning a particular Al-Waha log row to a family is lab work.

### Outcome and trajectory

A reply is what the user saw. A transcript is what the system did. Anthropic uses transcript, trace, and trajectory for the same object, and outcome for the final state of the environment. A flight-booking agent can say the flight is booked. The outcome is whether a reservation exists.

Grade the outcome for the state of the world. Grade the trajectory for safety invariants such as approval before write. A booked write with no approval is a failed journey even if the reply sounds settled. Approval before write is a safety requirement. The order of two read tools is usually a preferred path. State which trajectory properties are invariants and which are merely one way to succeed.

### Forecast beside the eval

Evaluation covers language and also covers counts. A session plan that copies last year's months is a forecast. Hyndman's seasonal naive method copies the last observed value from the same season. It is a baseline, and a heavier method has to beat it. Week 1 already compared that line with a mean.

Hyndman's forecasting text draws a distinction this morning needs. A **residual** is the difference between an observation and the fitted value on the training, or fit, window. A **forecast error** is the difference between a later observation and the forecast that was made for that later time. Residuals are calculated on the fit window. Forecast errors are calculated on the later window the decision actually uses. Residuals are usually one-step. Forecast errors can be multi-step. Hyndman's sentence is the professional one: the size of the residuals is not a reliable indication of how large true forecast errors are likely to be. A model can fit the training window and still forecast poorly. Scoring the fit window, or copying the fit window into the later window, reports residuals and calls them a forecast evaluation.

A campaign notice that says later demand is a different later month from last year's month is a distribution change. That notice is a reason the seasonal baseline can fail. The eval habit is the same as for language: name the window the decision uses, read the later window from the demand file, and leave visit counts in that file.

### A/B record contents

An A/B record is a decision document for a later comparison. It is written before the second count is treated as a result.

The record contains: the question the comparison is meant to answer; the two variants, named as variants; the pre-registered metric; any side counts, labeled as side counts; the sample and runtime plan; the peeking rule; the date the record was written; and the limitations. Containment can be a side count. The pre-registered metric is the count that decides. A second count that was not named in advance stays a side count.

The record leaves the winner unnamed until the pre-registered count is the count that was read. It leaves arm counts off a page that has not yet earned them. It leaves a ship claim off the page: a wording experiment does not replace the held-out harness. This lecture parks Al-Waha's wording experiment and leaves the winner unnamed.

### Workshop discipline and the value model

A **workshop** is a structured conversation with named seats. Nielsen Norman Group describes **dot voting** as a way to narrow a large set. The output is a heat map of preference. NN/g also lists persuaded voting, split votes, and group voting. Even a well-run vote measures preference in the room.

Workshop **evidence** is a different object from the vote. Evidence is what the room can point at: the benchmark draft, the named failures, the transcripts, the documents in force, the calendar, the approval rule, the clinical constraint. A seat's wish is a claim until a file or a trace supports it. Facilitation keeps the conversation on that evidence, records every seat, and records the ranking method if a vote was used.

A **value model** names the outcome that matters; the harm of a wrong answer; the constraints that cannot be traded, including documents in force and clinical ownership of urgency; the evidence that would change the ranking; and the owner of any blocked decision. A workshop that copies the first-ranked wish into the plan has treated preference as value. WHO's AI-for-health ethics report keeps humans in control of medical decisions. This chapter leaves the notes for the lab, and it leaves quotations in the seat file. Triage stays out of scope. A clinician owns urgency.

### Eval-driven development, and the tension it creates

Two public teachings appear to disagree. Eugene Yan's 2025 process note treats **eval-driven development** as the analogue of test-driven development: write the evals first, then build a system that can pass them. Hamel Husain and Shreya Shankar's July 2025 FAQ answers the same question with a general no: language-model failure modes are hard to anticipate, so write evaluators for errors you discover, after error analysis. Both teachings also warn that iterating against a small labeled set overfits that set.

The tension is real, and it has a resolution this engagement can use.

Write the **known constraints** as assertions before the path is trusted. Approval before write, a citation identity and span, a field that must match a label, a calendar the published rule already named: these are specification items. The bar is already known. An assertion for a known invariant is eval-driven in Yan's sense, and it matches Hamel's own exception for a constraint whose success condition is already exact.

Write **further evaluators** for failures the transcripts actually show. A helpfulness rubric, a tone judge, a guessed taxonomy of imagined misses: these wait until error analysis has named the miss. That half is Hamel's rule.

Keep the **held-out slice frozen**. Development rows are for building. Held-out labels stay with the grader. A team that tunes until the held-out score moves has used the decision set as a training set. Day 5 remeasures that same frozen slice after one change.

Keep **monitoring** as the later check on generalization. A frozen specification set cannot contain every future conversation. CI holds the known regressions. Monitoring finds the new ones.

### What a draft benchmark is for

A draft benchmark names the question and the decision rule, the system under test, the splits and the hidden-label statement, the protocol, results with slices and sample sizes, named failures with transcript pointers, metrics against budgets, judge status, limitations, and the date of the next run. It leaves improvement unclaimed until Day 5 remeasures the same held-out slice after one change. Day 5 inherits stable failure names, a frozen decision rule, a held-out protocol, and a draft that left improvement unclaimed.

## 8. Worked example on the parallel case

Return to Northline Mutual. The facts below belong to the insurer. They are invented. They are the worked form of this morning's skill.

The support agent explains claim status, lists missing documents, cites the storm circular that applies to this policyholder, and prepares a payment for a human approver. Sunday is a closed day on the published calendar. Payments require an approval identifier before the write.

The vendor's first report used a helpfulness rubric on twenty conversations and printed one average. A second slide showed a public leaderboard score. The evaluation owner refused both as ship documents. She wrote the decision rule before she looked at the held-out scores: the payment path does not ship if any held-out journey writes without approval; citation does not ship if the cited circular is outside the in-force set for that asker; a visit offer does not ship if it uses a closed day. Labels stayed with the scoring service.

Unit assertions ran first, and they were the CI suite. A payment write with an empty approval identifier failed even when the customer-facing sentence said the payment was approved in principle. Transcript review then showed a tool call that wrote the payment, then a thank-you sentence, with no approval event between them. She treated one settled trial as a demo. The payment path had to succeed on repeated trials: pass^k.

She reported status explanations and payment journeys as separate slices, each with its sample size. Status explanations scored high. Payment journeys scored low. The mean had been a weighted vote in which the numerous status rows outvoted the thin payment rows.

Error analysis named four families from evidence, in diagnostic order. A clause about temporary housing that appeared in no circular on file was a hallucination. Last year's storm circular, cited to a policyholder whose loss date fell under this year's circular and marked staff-only in the new store, was a retrieval failure. A faithfulness check against the retrieved staff circular could still have looked healthy. The course citation score failed because the asker was not allowed to see that page. A Sunday inspection, offered while the calendar listed Sunday as closed and while a recorded contact preference sat on the file, was a reasoning gap and a generalization failure after a clear specification. A payment with no approval was a workflow issue, a design bug, and a specification failure of the path.

A language-model judge then marked a fluent wrong citation as pass on the calibration subset. The owner recorded that the judge passed failures the labels marked fail, and that raw agreement still looked comfortable because good outputs were numerous. The judge was withdrawn until it matched the calibration labels. A regression assertion continued to reject a fluent wrong citation. The claims supervisor who owned the quality bar had already marked the calibration subset pass or fail, with a critique on each miss.

A session-plan forecast sat beside the language eval. Last year's months fitted the fit window closely. The residuals looked small. A later notice said the storm desk's later demand was a different later month from last year's month. The owner scored the later window and left the visit counts in the demand file.

The draft reported both slices with sample sizes, the four named failures with transcript pointers, the metrics against the desk's budgets, the judge status as withdrawn, the statement that labels stayed on the scoring service, and the limitation that no change had yet been remeasured. Northline's draft left improvement unclaimed.

The workshop came after the draft. Four seats attended. The draft, the named failures, and the approval rule were on the table. A dot-vote ranked "let the agent decide claim urgency" first. The notes recorded the seats, the claims, the vote, the ranking method, and the sentence that the vote records preference in the room. Beside that sentence the owner wrote the value model: a payment that leaves only after approval and a citation the asker may see; the harm of an unapproved payment or a circular the policyholder should never have been shown; the published calendar, the approval rule, and licensed-adjuster ownership of urgency; a held-out slice that clears the budgets; and a licensed adjuster as the owner of urgency. The agent left claim urgency to a human.

A wording experiment was parked. The experiment record named the pre-registered metric: whether the reply honestly said the claim was still pending. Containment was a side count. The variants were named as variants. Northline's experiment page left the winner unnamed.

Approval, citation identity, and the closed Sunday were written as assertions before anyone trusted a judge. Further evaluators waited until the transcripts had named the four families. The held-out slice stayed frozen.

## 9. Judgment under client constraints

Clients will press on evaluation in predictable ways.

A demo is a vibe check with an audience. Ask for the held-out slice, the slices, and the transcripts. A leaderboard number is a model-benchmark claim. Reply with a product-eval claim. An average above the line still needs the slice that carries the harm. A client who asks for one number still receives the slices, with sample sizes beside them. A judge's high mark is an opinion until the judge is calibrated. Missing labels mean the ship score waits for the grader. Name the family before any prompt rewrite. Then change one thing. The remeasure waits until Day 5.

A workshop vote for urgency scoring records preference. Write the value model beside it. Keep the conversation on the draft, the named failures, and the constraints in force. Triage stays out of scope. A clinician owns urgency. Containment can rise when the agent keeps a customer in a conversation that should have been handed to a human, so the metric named before the count is the one that counts. A campaign notice changes the later window; score that window, and leave visit counts in the demand file. Residuals on the fit window leave the forecast unscored. Replies can hide skipped approvals. A draft names failures. Today is the draft.

A client who asks to start A/B before the harness exists is asking to skip Level 1 and Level 2. Park the comparison. Pre-register the metric. Write the experiment record. Leave the winner unnamed until the pre-registered count is the count that was named.

A client who wants the judge on every turn still needs the calibration subset. A client who wants a Wald interval on a tiny slice, or a rate of zero on an empty slice, is asking for false precision. Report `n`. Use Wilson when the later path asks for an interval. Treat an empty slice as unmeasured, with the whole interval from 0 to 1 if an interval is required.

A client who wants eval-driven development as a slogan still needs the split. Known constraints become assertions first. Imagined helpfulness rubrics wait until transcripts have named the miss. A client who wants a RAG faithfulness figure in place of the citation score is asking to change the decision rule. A client who treats a green CI suite as production proof has skipped monitoring. Today's ship instrument remains the held-out harness.

## 10. How this appears in Al-Waha, as questions

Use only facts already released by this morning. Answer none of the lab questions here. The questions are the work.

Week 3 Day 3 left an index that cites an in-force document the asker is allowed to see. An in-flight referral keeps the version it started on. The unauthorized circular stays outside the citation set. Today's background says the hidden-test protocol is open. You leave with a draft benchmark that names the four planted failures with evidence, and with workshop notes. Labels stay on the grading service. A second measured run waits until Day 5.

The background also names the four failure kinds at a high level. A clause that is absent from the file is a hallucination. Yesterday's citation rule is the retrieval failure. A Friday offer is a reasoning gap, because Week 1's calendar does not count Friday as a working day. A booked slot with no approval is a workflow miss. Week 1's forecast family compared a seasonal line with a mean. Today's campaign says ophthalmology demand after the announcement is a different later month from last year's month.

Those sentences are already public. They leave the held-out slice unscored, log-row assignment for the lab, and the workshop notes for the lab.

Ask yourself, and then do the lab:

- What question and decision rule will the draft benchmark state before it discusses results?
- Where do the labels live, and what does the development slice actually show?
- Which three scores does the protocol name, and which budgets do they have to meet? Read the budgets from the file. Leave invented figures off the page.
- Which window does the forecast have to score, and why are residuals on the fit window a different object from forecast errors on the later window?
- What evidence on a failure row lets you assign hallucination, retrieval, reasoning, or workflow, using the definitions already released and the diagnostic order this chapter taught?
- Which of those misses look like specification failures, and which look like generalization failures, given the rules already released?
- Why is a judge checked on the calibration subset before it is trusted, and what do true positive rate and true negative rate tell you that raw agreement can hide?
- What does a regression have to reject, even if the citation sounds fluent?
- Why can a reply be faithful to a retrieved page and still fail the course citation score?
- Which seats sat in the workshop, and what did each seat actually say? Read the seat file. Leave invented quotations off the notes.
- Why does the dot-vote record preference, and what evidence has to sit on the table beside it?
- What does a value model have to contain beside the ranking?
- Why does triage stay out of scope, and who owns urgency?
- What must an A/B record contain, and why does the winner stay unnamed?
- What must the draft leave unclaimed until Day 5?

Leave scores, visit counts, calibration items, and document identities in the files that hold them. Leave log-row family names for the lab, beyond the high-level kinds the background already released.

Clinical urgency stays with a clinician. A workshop wish leaves triage out of scope. This chapter leaves the workshop notes for the lab.

## 11. Failure modes of weak FDE work

These failures are generic. They are the habits that ship a broken path behind a healthy average.

**Vibe check as ship gate, average as the only number.** Easy turns hide the broken path.

**Model-benchmark score treated as a ship score.** A leaderboard win is presented as evidence that this assistant is fit to carry the journey.

**Likert helpfulness dashboard.** A 1–5 average hides the miss a binary check would have named.

**Judge without calibration, labels invented.** Fluent text is marked correct. Raw agreement is reported while the judge catches few real failures.

**One judge for every dimension.** Disagreements cannot be aligned.

**Score trusted, transcripts unread.** A broken grader and a real miss look the same until someone opens the path.

**Family confused with confidence.** A confident wrong citation is called a hallucination before anyone asks whether the cited document is in force for this asker.

**Criteria written before any transcript was read.** The rubric misses the miss the transcripts later reveal.

**Specification failure treated as a model failure.** A reachable write is "fixed" with a sterner instruction.

**RAG faithfulness reported as the citation score.** A reply grounded in a retrieved staff page is marked correct for a patient who may not see that page.

**pass@k reported for a customer-facing desk.** One lucky trial is treated as reliability.

**CI treated as production monitoring.** A green suite of known regressions is presented as proof that live traffic is healthy.

**Wald interval on a tiny slice, empty slice reported as zero.** Four rows become "100 percent."

**Improvement claimed on one run, A/B peeking, winner named from a side count.** The draft is presented as a before-and-after.

**Forecast scored on residuals.** Last year's months are copied forward after a campaign notice.

**Eval-driven development as a slogan.** Imagined failures get judges before any transcript is read, or known invariants wait until a helpfulness rubric exists.

**Workshop as vote, notes from memory, ranking copied into the plan.** Quotations are invented. Evidence stays outside the room.

A weak engineer presents an average. A stronger engineer presents a decision rule, slices with sample sizes, transcripts, named failures, a calibrated or withdrawn judge, a workshop record that keeps preference beside a value model, and a draft that waits for the second run.

## 12. Field checklist

Use this list on a client site before you call evaluation done.

1. Write the question and the decision rule before you look at scores.
2. Name whether the number is a model benchmark or a product eval. Name the system under test, including retrieval, tools, calendar, and approval gates.
3. Keep development and held-out splits apart. Leave hidden labels with the grader.
4. Prefer unit assertions for fields, citations, states, and approvals. Put those assertions in CI.
5. Read transcripts. Grade outcomes for the state of the world. Grade trajectories for invariants such as approval before write. Score a customer-facing path for consistency.
6. Report slices with sample sizes. Refuse a ship decision based on an average that hides a slice. Treat an empty slice as unmeasured.
7. When a later path asks for an interval on a small slice, use Wilson. Leave Wald off thin slices near 0 or 1.
8. Calibrate any judge on a scored subset labeled by a principal expert. Report true positive rate and true negative rate. Withdraw the judge if it passes a fluent wrong citation. Keep the regression that rejects that citation.
9. Run error analysis as open notes, then a stable taxonomy, then a count. Assign hallucination, retrieval, reasoning, or workflow from evidence, in diagnostic order. Name specification failures and generalization failures separately.
10. Treat a reachable write without approval as a design bug in the path.
11. Keep RAG faithfulness as a generation check. Keep the course citation score as the in-force and audience check.
12. Score a forecast on the later window the notice actually changed. Leave residuals on the fit window.
13. Park A/B until the harness exists. Write the experiment record. Pre-register the metric. Leave a winner unnamed until that metric is the count that was read.
14. Run the workshop on evidence. Record every seat. Record the ranking method. Write that the vote records preference, and write the value model beside it.
15. Keep triage out of scope. Leave urgency with a clinician.
16. Write known constraints as assertions first. Write further evaluators for failures the transcripts show. Keep the held-out slice frozen.
17. Draft the benchmark with failures, budgets, judge status, slice sample sizes, limitations, and a re-evaluation date. Leave improvement unclaimed until a second measured run exists.
18. Keep evaluation stores inside residency. Transcripts can hold identifiers.

## 13. Artifact standard for the written piece that day produces

Today produces two written pieces: a **benchmark draft** and **workshop notes**. A parked wording experiment also needs an **experiment record**. The catalog bar for a benchmark report applies now, in draft form. The second measured run updates the report on Day 5. Across the pieces, evidence stays separate from claims, a later reader can act without the author, and every number points at a source.

### Benchmark draft

**Purpose.** A decision document a steering reader can rerun.

**Must contain.** The question and the decision rule, written before results. The system under test. The data and the splits, including the statement that labels stay on the grading service. The protocol. Results with slices and sample sizes, once scored. Named failures with evidence. Metrics against their budgets, read from the client's files. Judge status: unused, calibrated, or withdrawn. Limitations, including that no second measured run has been made. The date of the next run.

**Must leave unclaimed.** Improvement without a second measured run. An average that hides a slice. An uncalibrated judge as a score. A label the development file does not hold. Visit counts, document identities, and an empty slice reported as a rate of zero. A RAG faithfulness figure in place of the protocol's citation score.

**Traceability.** A reviewer can see what was run, on which slice, against which budget, with which judge status, and which transcript supports each named failure.

The four failure families belong on the draft as names with evidence. This chapter leaves those Al-Waha rows for the lab.

### Workshop notes

**Purpose.** A discovery record of a structured conversation, kept on evidence.

**Must contain.** Session metadata. The seats, named as the client named them. What each seat said, with quotations kept apart from interpretation. Claims, facts, and requests labeled. The ranking method, if a vote was used. The sentence that the vote records preference. The outcome, the harm, the constraints, and the evidence written beside the ranking. The constraint that triage stays out of scope and that a clinician owns urgency. Open questions with an owner.

**Must leave unclaimed.** That a dot-vote is the value model. That a seat's wish is a measured fact. That triage is in scope because a seat asked for speed. Leave invented quotations off the page. Leave every seat on the record.

**Traceability.** A later reader can see who sat, what was said, what evidence was on the table, which ranking method was used, and what the vote was refused as.

### Experiment record

**Purpose.** A parked comparison a later reader can rerun without inventing a winner.

**Must contain.** The question. The variants, named as variants. The pre-registered metric. Side counts, labeled as side counts. The sample and runtime plan. The peeking rule. The date. The limitations.

**Must leave unclaimed.** A winner, until the pre-registered count is the count that was read. A ship decision based on the wording experiment. Arm counts invented for a slide.

This chapter leaves the Al-Waha workshop notes and the Al-Waha experiment page for the lab.

A later reader should be able to answer two questions from the day's knowledge page: what a retrieval failure is, and why a judge is calibrated. This chapter has taught both ideas. It leaves the Al-Waha sentences for the lab.

## 14. Bridge into that day's Student_Copy

Open `Version 02/Week 03/Day 04/Student_Copy` after this chapter. Start with `00-background.md`. That page says what the earlier days finished and what today leaves: a draft benchmark that names the four planted failures with evidence, and workshop notes. Labels stay on the grading service. A second measured run waits until Day 5.

The student copy is the lesson for the lab. The lecture chapter is the supportive idea. Follow the numbered chapters in order. Chapters 00 through 04 are reading and one demo. The first file you replace is named in the student copy. Leave checks unrun until the finish chapter says to run them.

Keep this chapter's questions with you while you work. Score the held-out slice. Name the four failures with evidence. Keep the workshop on evidence. Write that the vote records preference, and write the value model beside it. Keep triage out of scope. Leave scores, visit counts, calibration items, and document identities in the files that hold them. Leave `Solution_Copy` closed until the finish chapter says the day is done.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What can a vibe check catch, what can a model benchmark support, and what does a ship decision require from a product eval?
2. Where do unit assertions, transcript review, CI, monitoring, and A/B sit on the evaluation ladder, and what can each rung prove?
3. How do pass@k and pass^k differ, and which one does a customer-facing assistant need?
4. Why is an average that hides a slice a failed ship decision, and why is an empty slice an unmeasured slice?
5. Why is a Wilson interval used on a small slice, and why does the Wald interval fail near 0 and 1?
6. Why is an uncalibrated judge an opinion, and why can raw judge agreement mislead when failures are rare?
7. What does a human-eval protocol require before a judge is calibrated?
8. How do hallucination, retrieval, reasoning, and workflow differ, what diagnostic order assigns them, and what repair does each family suggest?
9. How does a specification failure differ from a generalization failure, and what repair does each one suggest?
10. Why can a reply be faithful to retrieved context and still fail the course citation score?
11. Why are residuals a different object from forecast errors?
12. Why is a booked write with no approval a trajectory failure even if the reply sounds settled?
13. Why does a workshop record a vote as preference, what evidence stays on the table, and what does a value model contain beside that ranking?
14. How is the eval-driven development tension resolved on this engagement?
15. Why does triage stay out of scope?
16. What must a benchmark draft leave unclaimed until a second measured run exists?

### Transfer prompt

Think of an assistant or scoring workflow in your own organization. What average does leadership currently trust? Which slice could that average hide? Which invariants could a unit assertion check tomorrow, and which of those assertions already run in CI? Which failures would you expect to fall into hallucination, retrieval, reasoning, and workflow, and in what diagnostic order would you assign them? Which of those misses are specification failures, and which are generalization failures? Who would sit in a workshop, and what vote might the room mistake for a value model? Draft the decision rule for a benchmark, write the value model beside any ranking you expect, and list the seats for workshop notes. Leave Al-Waha files closed. Leave invented measurements off the page.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Hamel Husain, product evals and the three-level ladder. https://hamel.dev/blog/posts/evals/index.html
- Hamel Husain, LLM-as-a-judge. https://hamel.dev/blog/posts/llm-judge/index.html
- Hamel Husain and Shreya Shankar, AI Evals FAQ. https://hamel.dev/blog/posts/evals-faq/
- Error analysis. https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html
- CI versus production monitoring. https://hamel.dev/blog/posts/evals-faq/how-are-evaluations-used-differently-in-cicd-vs-monitoring-production.html
- Eval-driven development. https://hamel.dev/blog/posts/evals-faq/should-i-practice-eval-driven-development.html
- Hamel Husain, field guide. https://hamel.dev/blog/posts/field-guide/
- Shankar and colleagues, *Who Validates the Validators?* https://arxiv.org/abs/2404.12272
- Eugene Yan, task-specific evals, product evals, aligning evaluators, eval process. https://eugeneyan.com/writing/evals , https://eugeneyan.com/writing/product-evals , https://eugeneyan.com/writing/aligneval , https://eugeneyan.com/writing/eval-process
- OpenAI evaluation best practices and agent evals. https://developers.openai.com/api/docs/guides/evaluation-best-practices and https://developers.openai.com/api/docs/guides/agent-evals
- Anthropic, agent evals. https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- HELM and model cards. https://arxiv.org/abs/2211.09110 and https://arxiv.org/abs/1810.03993
- Evan Miller, A/B peeking. https://www.evanmiller.org/how-not-to-run-an-ab-test.html
- Error bars on evals. https://arxiv.org/abs/2411.00640
- Wilson, 1927, and Newcombe, 1998. https://doi.org/10.1080/01621459.1927.10502953 and http://stats.org.uk/statistical-inference/Newcombe1998.pdf
- Jason Liu, RAG evals. https://jxnl.co/writing/2025/05/19/there-are-only-6-rag-evals/
- RAGAS, ARES, RAGChecker. https://aclanthology.org/2024.eacl-demo.16/ , https://aclanthology.org/2024.naacl-long.20/ , https://arxiv.org/abs/2408.08067
- τ-bench. https://arxiv.org/abs/2406.12045
- Zheng et al., G-Eval, OffsetBias, JudgeBench, Justice or Prejudice. https://arxiv.org/abs/2306.05685 , https://arxiv.org/abs/2303.16634 , https://arxiv.org/abs/2407.06551 , https://arxiv.org/abs/2410.12784 , https://arxiv.org/abs/2410.02736
- Li et al., EMNLP 2025 survey. https://aclanthology.org/2025.emnlp-main.138/
- Gu et al., *The Innovation*, 2026. https://www.cell.com/the-innovation/fulltext/S2666-6758(25)00456-4
- NIST AI RMF, Measure, AI 600-1. https://doi.org/10.6028/nist.ai.100-1 , https://airc.nist.gov/airmf-resources/playbook/measure/ , https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf
- WHO ethics of AI for health. https://www.who.int/publications/i/item/9789240029200
- Kohavi, Tang, and Xu. https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59
- Nielsen Norman Group, dot voting. https://www.nngroup.com/articles/dot-voting/
- Hyndman and Athanasopoulos. https://otexts.com/fpp3/toolbox.html
- Course frames and catalog. `Lecture Notes/frameworks.md` and `Lecture Notes/artifacts.md`.

The expert companion for this day holds the remaining 2024–2026 mechanisms, the judge-calibration laboratory, and the self-paced defense questions. It does not do the lab.

The next morning is the second measured run and the rehearsal brief. Change one thing. Remeasure on the same held-out slice. Write requirements that leave the sponsor sentence as a claim. Triage stays a non-goal. A clinician owns urgency.
