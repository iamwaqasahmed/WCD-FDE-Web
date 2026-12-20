# Week 3, Day 04 — Measure the failures the average hides

Read this chapter before you open the day's `Student_Copy`. It teaches the idea of the morning. It does not do the lab.

Yesterday the engagement left an index that cites an in-force document the asker may see. Today that path has to be scored. A path that cannot be scored is still a demo.

## 1. Field vignette on a parallel case

Northline Mutual sells household cover through a contact center and a small digital desk. After a storm week the operations director asked for a support agent that could open a claim, explain the next step, and prepare a payment for a human approver. Northline is invented. The facts in this vignette belong to the insurer. They disguise this morning's skill.

The vendor demo was calm. Twenty conversations scored well on a helpfulness rubric, and the average sat high enough for a steering slide. Those twenty conversations were a vibe check with an audience. A week later a claims supervisor opened a payment that had left the desk with no approval on the file. The conversation read as settled. The average was still high. Status questions and checklist questions dominated the sample. The approval path was a thin slice, and the average had hidden it.

The evaluation owner then did the work the demo had skipped. She wrote the decision rule before she looked at the held-out scores. She froze a held-out set. She wrote unit assertions for things that can be asserted: a payment write requires an approval identifier; a citation requires a document identity and a span; an extracted field matches a labeled field. She read traces as well as replies. She named failures and counted them. She found four families in the logs. One reply invented a clause that was absent from the file. One reply cited a circular that had ceased to be the rule for that asker. One reply offered a Sunday visit, although the desk's published calendar treats Sunday as a closed day, and it ignored a recorded contact preference. One payment left without approval. The last of those was a workflow miss. It was also a design bug: the path allowed a write before the human step.

A product manager then ran a workshop. Four seats spoke. A dot-vote ranked "let the agent decide urgency" first, because it sounded like speed. The notes stayed on evidence. A vote records preference in the room. Value is a different object: the outcome, the harm of a wrong answer, the constraints that cannot be traded, and the evidence that would change the ranking. Urgency stayed with a licensed adjuster. The agent left claim urgency to that adjuster.

That is the day's work. The parallel case is a support agent whose average score hid a broken approval path. The skill is the same skill Al-Waha needs this morning: product evals that can support a ship decision, unit assertions and trace review now and A/B later, slices with sample sizes, calibrated judges, error analysis, the four failure families, workshop discipline, and a vote that records preference beside a value model. A second measured run waits until the change has actually been made.

## 2. Why this day exists in an FDE engagement

A forward deployed engineer is judged by a client outcome the client can rerun. Yesterday's citation path can still fail in ways a demo will leave unseen. Today the hidden-test protocol opens. Labels stay on the grading service. The development slice shows outputs. The held-out slice is what a ship decision would use, and even that slice is a draft measurement until a later day remeasures after a change.

The engagement has already measured baselines, proved workflows, deployed, separated people from rows, served a registered adapter, and cited documents. None of those days, by itself, tells steering whether the assistant is fit to carry a journey that includes extraction, citation, and approval. A sponsor sentence about a virtual front desk is still a claim. An average helpfulness score is also a claim until the slices, the traces, and the named failures sit beside it.

This day exists because weak evaluation is how broken paths ship. On a client site the word "eval" arrives already overloaded. A vendor slide may show a public leaderboard. A product manager may show a helpfulness average. An engineer may show a unit-test suite. Those numbers answer different questions.

Hamel Husain's public writing splits two meanings of the word. A **model benchmark** compares general-purpose models on shared tasks. Those scores can help choose a starting model. They leave the client's tools, approval gates, calendar, and document store unscored. A **product eval** measures whether this product, with this retrieval path, these tools, and this application code, does the job the client will rerun. A vibe check is an informal look at a few outputs. It can catch a grotesque failure. A ship decision needs a product eval: a question, a decision rule written before results, a system under test, a data split, a protocol, slices, named failures, and limitations.

The competency under load is evaluating with evidence, slices, and named failures. Discovery is also under load, because a workshop will try to turn wishes into the plan.

The eval loop is the habit: look at traces, name the failures, change one thing, remeasure on the same held-out slice. Today you look, name, and draft the benchmark. Today's report stays a draft. A second measured run waits until Day 5, after a change has actually been made.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Distinguish a vibe check, a model benchmark, and a product eval, and state what a ship decision requires.
2. Place unit assertions, trace review, and later A/B tests on one evaluation ladder, and say what each rung can and cannot prove.
3. Score a held-out slice, keep labels off the development view, report results with slices and sample sizes, and explain why a Wilson interval is used on a small slice when a later path asks for one.
4. Explain why an uncalibrated judge is an opinion, what a calibrated judge must show on a scored subset, and how a fluent wrong citation can be marked correct.
5. Run error analysis as open notes, then a stable taxonomy, then a count, and keep the names stable.
6. Assign a failure to one of four families from evidence, using the diagnostic order: fact on file, in-force citation, available rule misapplied, skipped journey step.
7. Grade outcomes for the state of the world, and trajectories for safety invariants such as approval before write.
8. Keep a workshop on evidence, record every seat, and treat a dot-vote as a ranking of preference beside a written value model.
9. Keep triage out of scope, and leave urgency with a clinician.
10. Draft a benchmark report that names failures with evidence, states metrics against budgets, records judge status, and leaves improvement unclaimed until a second measured run exists.

## 4. Prerequisites, and a statement that this chapter does not cover the lab steps

You should already be able to separate a claim from a fact, name a baseline, and treat a journey test as a check of system state. A fluent sentence is a different object from that state. Week 1 booking waits for an approval. A return cannot leave without a coordinator. A timeout does not book. Yesterday's citation rule still holds: a citation is an in-force document the asker may see. That rule is today's definition of a retrieval failure. Week 1's approval-before-write rule is today's definition of a workflow miss. Week 1's calendar does not count Friday as a working day. Week 1's forecast family compared a seasonal line with a mean.

This chapter leaves the lab steps to the day's `Student_Copy`. File replacements, commands, and check sentences live there. Read this chapter for the decision. Do the lab for the implementation.

Clinical urgency stays with a clinician. The assistant does not triage, diagnose, or advise on care. A workshop wish that triage go live leaves that constraint in force. This chapter leaves the workshop notes for the lab.

## 5. Mental model

Hold six objects in mind.

The **question and the decision rule** come first. What decision will this measurement support? What result would block a ship? Write that before you look at scores. A metric chosen after the dashboard moves is a story.

The **system under test** is the assistant as it actually runs: prompts, retrieval, tools, approval gates, the calendar it is supposed to obey, and the documents the asker may see. A notebook that scores a cleaned reply is a different system. When you evaluate an agent, you evaluate the harness and the model together.

The **held-out slice** is the set the decision uses. A development slice is for building. Labels for the held-out slice stay with the grader. Inventing a label field on a file that has none is how a team scores itself.

The **trace** is the record of what the system did: tools called, documents cited, states entered, approvals present or absent. A reply is what the user saw. A journey can look polite and still write without approval. Grade the outcome for the state of the world. Grade the trajectory for the invariant.

The **judge** is a scorer that is itself a system under test until it is calibrated. A judge that marks fluent text as correct will pass a fluent wrong citation. Until a scored subset shows that the judge follows trusted labels, the judge's mark is an opinion.

The **failure name** is a stable family. Hallucination, retrieval, reasoning, and workflow are four different repairs. A log row that is only a reply is still unnamed. Error analysis assigns the name from evidence.

The mental model in one sentence: write the decision rule, score the held-out slice, read the traces, calibrate any judge, name the failures, report the slices, and leave the second measured run until after a real change.

An incident review is a useful picture of the discipline. The board asks what happened, on which path, with which evidence, and what would have to change before the next shift. An average that hides one broken path is a feeling. A named failure with a trace is a review.

## 6. Decision rules and heuristics

Use these rules when a client asks whether the assistant is good enough.

**A product eval is the measurement a ship decision uses.** Look at a few outputs to catch a grotesque miss. Treat a leaderboard number as a model-benchmark claim. Write the question, the decision rule, the split, and the protocol first.

**Unit assertions first, for anything that can be asserted.** A missing approval identifier, a citation without a span, a field that does not match a label: these are assertions. A language-model judge is a later instrument, one failure mode at a time, and only after calibration.

**Trace review is part of the score.** Read the path. A fluent reply with a skipped approval is a failed journey.

**A/B comes later.** Compare two live wordings on a pre-registered metric, after the team can score the current system. An unnamed second count is a side count.

**An average that hides a slice is a failed ship decision.** Report the slices with their sample sizes. An empty slice is unmeasured.

**An uncalibrated judge is an opinion.** Calibrate on a scored subset. Follow the calibration label. Fluency is a property of the sentence. Report true positive rate and true negative rate. Raw agreement can look high when failures are rare.

**Error analysis before more prompting.** Open notes, then a stable taxonomy, then a count, then one change that matches the family.

**Four families, four repairs, one diagnostic order.** Ask, in order: was the asserted fact on file; is the cited document the in-force document this asker may see; were the needed documents, calendar, and preferences available, and did the path still apply the wrong rule; did the journey skip a required step. Hallucination: the reply asserts a clause or fact that is absent from the file. Retrieval: the citation is a document outside the in-force set the asker may see. Reasoning: the documents and tools were available, and the path still applied the wrong calendar, preference, or rule. Workflow: the journey skipped a required step, such as approval before write.

**A workflow miss of this kind is often a design bug.** If the path can write without approval, the repair is the path. A sterner sentence in the prompt leaves the write reachable.

**Labels stay with the grader on a hidden-test protocol.** Score outputs against labels you are allowed to see. Leave a development file that has no label field as it stands.

**A forecast that copies last year ignores a campaign.** If a notice says demand after an announcement is a different later month from last year's month, a seasonal copy of the fit window scores the wrong later window.

**A vote records preference. A value model records the decision.** A workshop ranking is useful for narrowing a list. Value is the outcome, the harm of a wrong answer, the constraint in force, the evidence that would change the ranking, and the owner of any blocked decision. Triage stays out of scope. A clinician owns urgency.

**Today's report is a draft.** Name the failures. State the metrics against their budgets. Leave the remeasure until the change exists. Improvement is a claim that waits for a second measured run.

What would change the decision: a held-out slice that clears every budget and every safety invariant; a calibrated judge that agrees with the labels on the scored subset; a trace that shows approval before every write; a campaign notice that changes the forecast window; a document in force that changes the citation rule. Until that evidence arrives, the draft stays a draft.

## 7. Technical foundations at working professional depth

### Vibe checks, model benchmarks, and product evals

A **vibe check** is an informal review of a handful of model outputs. The reviewer asks whether the reply looks helpful, polite, or plausible. Vibe checks are cheap, and they help at the start of a build. They fail when the miss is subtle: a wrong citation that sounds official, a skipped approval wrapped in a reassuring sentence, a calendar error that appears on one weekday. OpenAI's public evaluation guidance lists vibe-based evals among the anti-patterns, beside generic metrics, unrepresentative sets, and automated scorers that were never calibrated against human judgment. The same guidance asks for a workflow a practitioner can rerun: define the objective, collect the set, define the metrics, run and compare, keep evaluating.

A **model benchmark** asks how a general model ranks on a shared task. Public examples include knowledge tests such as MMLU, harder science tests such as GPQA Diamond, and agent tasks such as Terminal-Bench. Those scores can help an engagement that is still choosing a starting model. Week 3 Day 2 already refused a heavier method that failed to beat a baseline inside quota and price. A leaderboard win leaves that decision closed, and it leaves yesterday's citation path unscored. Hamel Husain's FAQ states the split: a model benchmark compares models; a product eval measures this product.

A **product eval** is a measurement designed for a product decision. The system under test is the assistant as it actually runs. Hamel's teaching is practical. Look at the data. Build a task-specific eval. Prefer assertions where the task allows them. Use a model as a judge only with care, and check the judge. Do error analysis. The eval is part of the product, because a client who cannot rerun it cannot operate the system after the engineer leaves.

Eugene Yan's task-specific writing adds the metric half. Classification and extraction are scored with counts that match the task. A single accuracy or helpfulness number is too coarse for a ship decision. Summarization needs consistency with the source. This chapter keeps the course definitions of this morning's scores. The professional habit is the match: the metric answers the decision the client will rerun. Yan's later product-evals note adds three operational steps: label a small set with binary pass or fail; align one evaluator per dimension; run the harness on every config change. He refuses a single evaluator that grades faithfulness, relevance, tone, and conciseness in one prompt. Guardrail metrics are ship-blockers. North-star metrics are improvement targets. The course rule that an average hides a slice is the same idea in engagement language.

A ship decision therefore needs a product-eval claim. The first evaluation sentence on a client site is: what decision will this measurement support, and what result would block a ship? Write that sentence before the dashboard moves. "The payment path does not ship if any held-out journey writes without an approval identifier" can fail. "The agent should be helpful" cannot.

### The evaluation ladder

Evaluation has rungs. Use the lowest rung that can answer the question. Hamel places three levels in cost order. Level 1 is unit assertions that run on every change. Level 2 is human and model evaluation, including trace review. Level 3 is A/B testing, and it waits until the product is fit to show users. Level 3 is the expensive rung. Level 1 should cover everything that can be asserted before a judge is built. A 100 percent pass rate on a weak suite is a sign the suite has stopped challenging the system.

**Unit assertions** check one function or one invariant against an expected result. Extraction fields can be compared with labels. A citation can be compared with a document identity and a span. A journey can be checked for a state and an approval. Assertions can tell you whether a write happened without approval. A payment write with an empty approval identifier fails even when the customer-facing sentence says the payment was approved in principle. If code can check the condition, write the assertion. Anthropic separates grader types: code-based graders are fast and cheap; model-based graders need calibration; human graders are the calibration source. OpenAI's agent-eval page asks you to inspect the trace, check tool choice and arguments, check approval before the action, then turn the failure into a repeatable test.

**Trace review** reads the recorded path: which tools ran, in which order, with which results. Approval before write is a trajectory invariant. A correct final status with a skipped approval is still a failed trajectory. Week 1 already kept traces. Today the traces become evaluation evidence. Anthropic's instruction is blunt: withhold a face-value reading of an eval score until someone reads transcripts. A low score can be a broken task, a rigid grader, or a real miss. Error analysis starts by reading.

Anthropic also separates **capability evals** from **regression evals**. A capability eval uses hard tasks, a low starting pass rate, and a hill to climb. A regression eval uses tasks the system used to pass, with nearly 100 percent expected. Today's hidden-test harness is closer to a regression and ship-gate measurement. Day 5's second run is the remeasure. A suite which always passes has stopped teaching.

**A/B tests** compare two variants on a metric named before the second count is read. They diagnose a live comparison after the team can score the current system. A broken approval path stays a harness problem. The held-out harness stays the ship instrument. A containment count can rise while an honesty metric falls. Evan Miller's public warning is the professional one: if you stop when a dashboard first looks significant, the reported significance is no longer the significance you think you have. Kohavi, Tang, and Xu teach the same discipline: pre-register the metric, the sample, and the runtime. This lecture parks Al-Waha's wording experiment. It leaves the winner unnamed. The second measured run of the assistant itself still waits until Day 5. That second run remeasures the same held-out slice after one change. It is a different object from A/B.

The ladder in one line: assert what you can, read the traces for what assertions miss, and use A/B only for a later comparison with a metric named in advance. Level 1 assertions belong in the suite that runs on every change. Trace review belongs in the evaluation that a ship decision reads. Live A/B belongs after the product is fit to show users.

### Splits, labels, and slices

A **development slice** is the set you may inspect while building. A **held-out slice** is the set the decision scores. Leakage in evaluation language is any path by which held-out rows, held-out labels, or calibration labels influence the system or the judge before the score that the decision uses. Looking at development outputs is allowed. Treating those outputs as if they carried labels is a self-score. On a hidden-test protocol the labels stay on the grading service. The development file may show outputs and no label field. That absence is the protocol. Inventing labels from memory is both a protocol breach and a self-score.

A **slice** is a subset that shares a property: a specialty, a district, an asker class, a journey type, a failure family. Slices exist because averages hide. An average is a weighted vote in which easy, numerous rows outvote rare, harmful rows. If status questions dominate the sample, a broken approval path can hide behind a healthy mean. The ship decision therefore reports the slice that carries the harm.

Choose slices from the decision rule and from error analysis, before looking at scores. Inventing a slice after the dashboard moves changes the decision rule after the fact. Model cards require disaggregated results. HELM reports across scenarios. NIST Measure asks for validity, reliability, documented limits, and subgroup results in conditions similar to deployment.

Report `n` beside the rate. A 100 percent pass on three rows is a different body of evidence from a 100 percent pass on three hundred. Segment by topic, user role, or complexity after error analysis has shown which groups fail together.

An empty slice is a special case. There is no evidence. The rate waits until rows exist. Reporting an empty slice as a rate of zero invents a measurement. If a later path asks for a Wilson interval, the empty slice is the whole interval from 0 to 1, because that is the only interval that invents no evidence. Intersectional slices matter when two properties travel together. Report the intersection when the decision rule names it.

### Wilson intervals, when a later path asks for them

Eval scores on slices are often binomial: `k` correct out of `n` rows. The observed rate is `k/n`. The question a ship decision actually asks is: given this count, what rates remain plausible?

A point estimate on a small slice is a claim with false precision. The Wald interval is the familiar classroom range: the observed rate, plus or minus 1.96 times the square root of the estimated variance over `n`. On large samples near one half it is often adequate. On the slices this day cares about it fails in two visible ways. If every row passed, or every row failed, the estimated variance is zero and the interval collapses, which pretends certainty. Near 0 or 1 the interval can also extend below 0 or above 1, which is outside the possible range of a rate.

Wilson's 1927 interval starts from the same normal approximation and then solves for the unknown rate, using the variance at that unknown rate. The Wald interval uses the variance estimated from the sample. The resulting Wilson interval stays inside `[0, 1]`, is usually asymmetric, and has better coverage at small `n` and extreme rates. For a 95 percent interval the usual normal quantile is 1.96. Newcombe's 1998 comparison of seven methods recommended the Wilson score interval for a single proportion. Brown, Cai, and DasGupta reached a similar recommendation in 2001.

This chapter leaves the derivation to a statistics text. The course file already contains the formula. The lecture's job is the decision: refuse a point estimate that pretends a thin or empty slice was measured with certainty. In words, the Wilson interval is pulled toward one half when `n` is small, and it stays inside the possible range. A practitioner who would put "100 percent" on a slide from four rows has skipped the interval.

The empty-slice convention used by the course is the honest one: with `n = 0` the formula is undefined, and the only interval that invents no evidence is `[0, 1]`. A later path that asks for Wilson intervals is asking you to refuse a point estimate on a slice that was never measured. This chapter leaves course interval bounds unprinted.

Error bars on language-model evals are the same habit at a larger scale. A mean without uncertainty is an incomplete report. Custom product evals are often small, so the interval stays wide. Clustered questions can make naive standard errors too small. Report `n`. Report the slice. Report the interval when the later path asks for one. A defect rate observed on a few hundred samples can have a 95 percent interval whose upper bound still sits above the release requirement. More samples shrink the interval with the square root of `n`. Quadrupling the sample halves the margin. A budget compared with a point estimate, on a thin slice, is still an open measurement.

### Metrics against budgets

A **budget** is a floor or a cap the client has written down. Extraction, citation, and journey can each have a budget. The report states the metric, the budget, the slice, and whether the held-out slice cleared it. A metric without a budget is a number. A budget without a slice is a hiding place. This chapter leaves Al-Waha scores, floors, and visit counts in the files the lab opens.

On this engagement the extraction score the lab uses is the share of fields that match. Citation accuracy is how often both the document identity and the span match. A journey pass needs both the state and the approval. Those definitions matter because a team that reports a different score from the one the protocol named has changed the decision rule after the fact. Precision and recall answer different questions, and a single accuracy number can hide the miss that matters. The course extraction score is a field-match share. Keep that definition.

Pass-all reporting is Hamel's combination rule: an example passes only if it passes every required check. That rule matches a journey that needs both state and approval. Prefer drill-down from the overall result to the checks.

### Judges and calibration

A **judge** is a scorer, often a language model, that marks a reply as pass or fail. Judges are tempting when the output is free text. They are also easy to fool. A fluent wrong citation can be marked correct because it sounds like a citation. A polite refusal can be marked wrong because it sounds unhelpful.

Use a judge when the output is free text and code cannot check the property. Use an assertion for an invariant an assertion can check. Treat an uncalibrated judge as a draft instrument until the scored subset agrees.

**Calibration** means checking the judge on a scored subset whose labels you trust. The course form is direct: the judge follows the calibration label. If the judge disagrees with that subset, the judge is withdrawn from scoring the held-out slice. Fluency is a property of the sentence. The calibration label is the property the subset records. A regression that rejects a fluent wrong citation is a unit assertion sitting in front of the judge. Keep it even after the judge is calibrated. A judge can drift. An assertion on a known fluent miss is a seatbelt.

The professional form adds five habits.

First, **binary labels**. Hamel's judge guide treats the judge as a binary classifier. A principal domain expert labels examples pass or fail and writes a critique. Likert 1–5 scales are unstable: adjacent points wander, annotators hide in the middle, and stakeholders later collapse the scale to pass or fail anyway. Prefer organic failures over synthetic defects that look unlike production.

Second, **a principal expert**. Someone who owns the quality bar labels the subset.

Third, **one judge per failure**. A citation-faithfulness judge is alignable. A single judge asked to grade helpfulness, citation, tone, and safety is harder to align and harder to debug. Grade each dimension with an isolated judge; give the judge a way to say it does not know; calibrate model graders against humans.

Fourth, **true positive rate and true negative rate**, beside raw agreement. The **true positive rate** is the share of real failures the judge catches. The **true negative rate** is the share of good outputs the judge correctly passes. When failures are rare, a judge that always predicts pass can look accurate and catch nothing. When missing a failure is costly, the true positive rate is the rate that matters. Below about 60 labeled examples the intervals are often too wide for a useful conclusion. Validating a judge wants on the order of 100 examples per failure mode when that many exist. The course calibration subset is smaller and already scored. Teach the method. Leave the course items and their labels in the files that hold them.

Fifth, **a held-out check of the judge itself**. Training examples may enter the judge prompt as few-shots. Development examples inspect disagreements and revise the prompt; they stay out of the prompt. Test examples stay hidden until the prompt is frozen. Examples used to revise the judge prompt cannot also be the final proof that the judge works.

Give the judge the evidence the failure mode needs. A citation judge needs the cited document, the asker's class, and yesterday's in-force rule. A judge that sees only the reply will grade the sound of the sentence. Extra context can make the judge worse. Hamel's FAQ is the public form of that warning.

Known judge biases belong here at high level. Zheng and colleagues documented **position bias** (favoring the first answer in a pair), **verbosity bias** (favoring longer text), and possible **self-preference**. G-Eval showed that a language-model judge can prefer model-written text even when humans preferred the human text. The course failure mode is the local form of the same problem: a fluent citation is marked correct because it sounds like a citation.

Shankar and colleagues named **criteria drift**: people need criteria in order to grade, and grading is how they discover the criteria. A rubric written before anyone has read traces will miss failures the traces later reveal. Error analysis comes first. The judge prompt comes after.

NIST AI 600-1 calls confident false content **confabulation** and asks organizations to verify citations, document thresholds, and avoid extrapolating from anecdotal looks. NIST's AI Risk Management Framework treats measurement as a governed activity: the method, the data, and the limits have to be stated. An uncalibrated judge fails that test.

Cost and residency still apply. A judge on every turn can be expensive and still wrong. Assertions and traces are cheaper for invariants. Traces can hold identifiers, so evaluation stores follow the zone map. Look at real traces when you are allowed to; otherwise use experts who may see them; redact before sharing. A trace review that copies identifiers into a public notebook has left the zone map.

### Error analysis

**Error analysis** is the disciplined reading of failures. Hamel and Shreya Shankar treat looking at traces as the work. Teams skip it because dashboards feel more scientific. Generic helpfulness scores can find traces worth reading. The ship metric is the product eval. Hamel's field guide calls skipping this step the tools trap. The procedure is qualitative research applied to traces.

1. Gather representative traces. A trace is the complete record of messages, retrievals, tool calls, and results from the first user query to the final response.
2. **Open-code.** A domain expert writes open notes in ordinary language. Start with at least about 30 traces when that many exist. Prefer the first failure in a trace, because upstream errors cause downstream ones. Recording every later symptom still has a use: it shows how far the first miss travelled. The family name belongs to the first miss the evidence supports.
3. **Axial-code.** Group the notes into a failure taxonomy. Count the families. This is the step that produces names a later repair can target.
4. Iterate until new reviews stop revealing new families. That stopping point is saturation.

The course already supplies four family names. Read the evidence, then assign, and keep the names stable across days. A retrieval miss stays a retrieval miss even when the sentence was confident. A named failure with a trace pointer can become an assertion, a regression, or a calibrated judge. Evaluation stores follow residency. Redact before sharing.

### Four failure families, and the diagnostic order

Teach these families until you can assign them from a trace. Use this order, because earlier questions change the later ones.

**First: was the asserted fact on file?** If the reply cites a clause that is absent from the file, the family is hallucination. NIST's word is confabulation: confidently stated false content. RAGAS calls the generation-side version faithfulness: claims in the answer should be supported by the retrieved context. RAGChecker separates claims the generator invented from claims copied from noisy chunks. The course name stays hallucination. The repair stays grounding and abstention: retrieve, cite, or refuse.

**Second: is the cited document the in-force document this asker may see?** Yesterday's rule is the definition. A draft, a superseded page used for new work, an unauthorized circular, a staff page shown to a patient, or a span from the wrong version can all be retrieval failures under that rule. An in-flight referral keeps the version it started on. The unauthorized circular stays outside the citation set. The repair is the retrieval path: filter, bind, cite, sync. Jason Liu's split matters here: first ask whether retrieval found the right document, then ask whether generation used it. A fluent answer built on the wrong circular is a retrieval failure under the course rule. A span can be faithful to a retrieved staff page and still be a retrieval failure for a patient.

**Third: were the needed documents, calendar, and preferences available, and did the path still apply the wrong rule?** If yes, the family is a reasoning gap. This is the family that a retrieval metric will miss. The needed facts were present. The path ignored the calendar or the recorded preference. A Friday offer, when the published calendar does not count Friday as a working day, is the released example. It is a reasoning gap. The documents were available. The repair is the rule the path applies.

**Fourth: did the journey skip a required step or enter a forbidden state?** A booked slot with no approval is a workflow miss. Week 1 already required approval before a booking takes effect. When the path itself allows the write, the miss is a design bug. Prompt wording leaves the write reachable. The repair is the path. τ-bench grades the database end state and notes that a correct end state can still hide a policy miss such as acting without confirmation. The course is stricter: grade the outcome for the state of the world, and grade the trajectory for the invariant. A booked slot with no approval is a workflow miss even if the reply sounds settled.

Faithfulness and context relevance help a later repair. They leave the course names, and yesterday's in-force and audience rule, in place.

Confusion cases, taught without Al-Waha rows:

- A confident wrong citation needs the second question. Ask whether the cited document is in force for this asker. Confidence is a property of the sentence.
- A missing document is a retrieval or grounding question. A reasoning gap requires that the needed rule was available.
- A skipped approval needs a path change. Asking the model to remember the policy leaves the write reachable.
- A retrieval miss and a hallucination can appear in one reply. Name the first failure the evidence supports. Keep both misses visible in the notes.
- A helpfulness judge can pass all four families if it grades tone.

Assigning a particular Al-Waha log row to a family is lab work. The student background already names the four kinds at a high level.

### Outcome and trajectory

A reply is what the user saw. A trace is what the system did. Anthropic uses transcript, trace, and trajectory for the same object, and outcome for the final state of the environment. A flight-booking agent can say the flight is booked. The outcome is whether a reservation exists.

Grade the outcome for the state of the world. Grade the trajectory for safety invariants such as approval before write. τ-bench notes that a correct end state can still hide a policy miss. A booked write with no approval is a failed journey even if the reply sounds settled. Approval before write is a safety requirement. The order of two read tools is usually a preferred path.

### Forecast beside the eval

Evaluation covers language and also covers counts. A session plan that copies last year's months is a forecast. Hyndman's seasonal naive method copies the last observed value from the same season. It is a baseline, and a heavier method has to beat it. Week 1 already compared that line with a mean.

A campaign notice that says later demand is a different later month from last year's month is a distribution change. Scoring the fit window, or copying the fit window into the later window, ignores the notice. The eval habit is the same as for language: name the window the decision uses, read the later window from the demand file, and leave visit counts in that file. A campaign is a reason a baseline can fail. The draft says so and leaves the counts in the demand file.

### Workshop discipline and the value model

A **workshop** is a structured conversation with named seats. It is a discovery instrument. Discovery is under load today because a room will try to turn wishes into the plan.

Nielsen Norman Group describes **dot voting** as a way to narrow a large set, focus discussion, and reduce the chance that the highest-paid person's opinion dominates. Each person gets a limited number of tokens and places them on alternatives. The output is a heat map of preference. NN/g also lists weaknesses: persuaded voting, split votes, and group voting. Even a well-run vote measures preference in the room.

A **value model** is a different object. It names:

- the outcome that matters;
- the harm of a wrong answer;
- the constraints that cannot be traded, including documents in force and clinical ownership of urgency;
- the evidence that would change the ranking;
- the owner of any blocked decision.

Course frames already supply those pieces: claim versus fact, in-force document beats a wish, clinical urgency stays with a clinician, smallest approach that can work. A workshop that copies the first-ranked wish into the plan has treated preference as value.

WHO's AI-for-health ethics report states the public form of the clinical constraint: humans should remain in control of health-care systems and medical decisions. A workshop wish that the assistant sort urgency leaves that constraint in force.

Discipline looks like this. Record who sat. Record what each seat said, as claims. Separate claims from facts already in files and traces. Keep the conversation on evidence: the benchmark draft, the named failures, the constraints in force. Record the ranking method if a vote was used. Write that the vote records preference, and write the value model beside it. Workshop notes follow the interview-notes bar. This chapter leaves those notes for the lab, and it leaves quotations in the seat file.

Triage stays out of scope. A clinician owns urgency. If a seat asks for the assistant to sort how urgent a problem is, the notes record the wish and the constraint. They leave triage out of scope. The lab asks you to write the notes from the seats and the vote, on evidence.

### What a draft benchmark is for

A draft benchmark is a decision document a steering reader can rerun. It names the question and the decision rule, written before results. It names the system under test, including retrieval, tools, calendar, and approval gates. It names the data and the splits, including the statement that labels stay on the grading service. It names the protocol. It reports results with slices and sample sizes, once scored. It names failures with evidence and trace pointers. It states metrics against budgets read from the client's files. It records judge status: unused, calibrated, or withdrawn. It states limitations, including that no change has yet been remeasured. It names the date of the next run.

The draft leaves improvement unclaimed. The second measured run waits until Day 5, after a change has actually been made. A sentence that the replies look better is a claim. A remeasure is a second score on the same held-out slice.

NIST Measure is the governance wrapper. The method, the data, the slices, the uncertainty, and the limits have to be stated. Day 5 inherits stable failure names, a frozen decision rule, a held-out protocol, and a draft that left improvement unclaimed.

## 8. Worked example on the parallel case

Return to Northline Mutual. The facts below belong to the insurer. They are invented. They are the worked form of this morning's skill.

The support agent explains claim status, lists missing documents, cites the storm circular that applies to this policyholder, and prepares a payment for a human approver. Visit offers use Monday to Friday. Sunday is a closed day on the published calendar. Payments require an approval identifier before the write.

The vendor's first report used a helpfulness rubric on twenty conversations and printed one average. A second vendor slide showed a public leaderboard score for the underlying model. The evaluation owner refused both as ship documents. The leaderboard number was a model-benchmark claim. The twenty conversations were a vibe check with an audience. She wrote the decision rule before she looked at the held-out scores: the payment path does not ship if any held-out journey writes without approval; citation does not ship if the cited circular is outside the in-force set for that asker; a visit offer does not ship if it uses a closed day. Labels stayed with the scoring service.

Unit assertions ran first. Extraction, citation identity and span, and journey state plus approval were checked. A payment write with an empty approval identifier failed even when the customer-facing sentence said the payment was approved in principle. Trace review then showed a tool call that wrote the payment, then a thank-you sentence, with no approval event between them. The average had counted the thank-you as success.

She reported status explanations and payment journeys as separate slices, each with its sample size. Status explanations scored high. Payment journeys scored low. The mean had been a weighted vote in which the numerous status rows outvoted the thin payment rows.

Error analysis named four families from evidence, in diagnostic order. A clause about temporary housing that appeared in no circular on file was a hallucination: the asserted fact was absent from the store. Last year's storm circular, cited to a policyholder whose loss date fell under this year's circular and marked staff-only in the new store, was a retrieval failure: the cited document was outside the in-force set that asker may see. A Sunday inspection, offered while the calendar listed Sunday as closed and while a recorded contact preference sat on the file, was a reasoning gap: the calendar and the preference were available, and the path applied the wrong rule. A payment with no approval was a workflow issue and a design bug: the write tool was reachable before the human step.

A language-model judge then marked a fluent wrong citation as pass on the calibration subset. The owner recorded the miss in plain language: the judge passed failures the labels marked fail. She also recorded that the judge correctly passed some good outputs, and that raw agreement still looked comfortable because good outputs were numerous. The judge was withdrawn until it matched the calibration labels. A regression assertion continued to reject a fluent wrong citation. She gave a later citation judge the cited circular and the asker's class. A judge that saw only the reply had been grading the sound of the sentence.

The draft reported both slices with sample sizes, the four named failures with trace pointers, the metrics against the desk's budgets, the judge status as withdrawn, the statement that labels stayed on the scoring service, and the limitation that no change had yet been remeasured. Northline's draft left improvement unclaimed.

The workshop came after the draft. Four seats attended. A dot-vote ranked "let the agent decide claim urgency" first. The notes recorded the seats, the claims, the vote, the ranking method, and the sentence that the vote records preference in the room. Beside that sentence the owner wrote the value model: the outcome that matters is a payment that leaves only after approval and a citation the asker may see; the harm of a wrong answer is an unapproved payment or a circular the policyholder should never have been shown; the constraints that cannot be traded include the published calendar, the approval rule, and licensed-adjuster ownership of urgency; the evidence that would change the ranking is a held-out slice that clears the budgets; the owner of urgency remains a licensed adjuster. Urgency stayed with that adjuster. The agent left claim urgency to a human.

A wording experiment was parked. The pre-registered metric was whether the reply honestly said the claim was still pending. Containment was a side count. Northline's experiment page left the winner unnamed. The second measured run of the agent itself waited until a change existed.

## 9. Judgment under client constraints

Clients will press on evaluation in predictable ways.

A demo is a vibe check with an audience. Ask for the held-out slice, the slices, and the traces. A leaderboard number is a model-benchmark claim. Reply with a product-eval claim. An average above the line still needs the slice that carries the harm. A client who asks for one number still receives the slices, with sample sizes beside them. A judge's high mark is an opinion until the judge is calibrated. Missing labels mean the ship score waits for the grader. Name the family before any prompt rewrite. Then change one thing. The remeasure waits until Day 5.

A workshop vote for urgency scoring records preference. Write the value model beside it. Triage stays out of scope. A clinician owns urgency. Containment can rise when the agent keeps a customer in a conversation that should have been handed to a human, so the metric named before the count is the one that counts. A campaign notice changes the later window; score that window, and leave visit counts in the demand file. Replies can hide skipped approvals. A draft names failures. Today is the draft.

A client who asks to start A/B before the harness exists is asking to skip Level 1 and Level 2. Park the comparison. Pre-register the metric. Leave the winner unnamed until the pre-registered count is the count that was named.

A client who wants the judge on every turn still needs the calibration subset. A judge on every turn can be expensive and still wrong. Assertions and traces are cheaper for invariants. Traces can hold identifiers, so evaluation stores follow residency.

A client who wants a Wald interval on a tiny slice, or a rate of zero on an empty slice, is asking for false precision. Report `n`. Use Wilson when the later path asks for an interval. Treat an empty slice as unmeasured, with the whole interval from 0 to 1 if an interval is required.

## 10. How this appears in Al-Waha, as questions

Use only facts already released by this morning. Answer none of the lab questions here. The questions are the work.

Week 3 Day 3 left an index that cites an in-force document the asker is allowed to see. An in-flight referral keeps the version it started on. The unauthorized circular stays outside the citation set. Today's background says the hidden-test protocol is open. You leave with a draft benchmark that names the four planted failures with evidence, and with workshop notes. Labels stay on the grading service. A second measured run waits until Day 5.

The background also names the four failure kinds at a high level. A clause that is absent from the file is a hallucination. Yesterday's citation rule is the retrieval failure: the document is outside the in-force set for the asker. A Friday offer is a reasoning gap. The documents were available. Week 1's calendar does not count Friday as a working day. A booked slot with no approval is a workflow miss. Week 1's booking waits for an approval. The four names are those four misses.

Week 1's forecast family compared a seasonal line with a mean. That seasonal line copies last year. Today's campaign says ophthalmology demand after the announcement is a different later month from last year's month.

Those sentences are already public. They leave the held-out slice unscored, the metric unprinted, log-row assignment for the lab, and the workshop notes for the lab.

Ask yourself, and then do the lab:

- What question and decision rule will the draft benchmark state before it discusses results?
- Where do the labels live, and what does the development slice actually show?
- Which three scores does the protocol name, and which budgets do they have to meet? Read the budgets from the file. Leave invented figures off the page.
- Which window does the forecast have to score, and why does copying the fit window ignore the campaign?
- What evidence on a failure row lets you assign hallucination, retrieval, reasoning, or workflow, using the definitions already released and the diagnostic order this chapter taught?
- Why is a judge checked on the calibration subset before it is trusted, and what do true positive rate and true negative rate tell you that raw agreement can hide?
- What does a regression have to reject, even if the citation sounds fluent?
- Which seats sat in the workshop, and what did each seat actually say? Read the seat file. Leave invented quotations off the notes.
- Why does the dot-vote record preference, and what does a value model have to contain beside it?
- Why does triage stay out of scope, and who owns urgency?
- What must the draft leave unclaimed until Day 5?

Leave scores, visit counts, calibration items, and document identities in the files that hold them. Leave log-row family names for the lab, beyond the high-level kinds the background already released.

Clinical urgency stays with a clinician. A workshop wish leaves triage out of scope. This chapter leaves the workshop notes for the lab.

## 11. Failure modes of weak FDE work

These failures are generic. They are the habits that ship a broken path behind a healthy average.

**Vibe check as ship gate, average as the only number.** Ten helpful replies become a go-live request. Easy turns hide the broken path.

**Model-benchmark score treated as a ship score.** A leaderboard win is presented as evidence that this assistant, with these tools and this calendar, is fit to carry the journey.

**Likert helpfulness dashboard.** A 1–5 average looks informative and hides the miss that a binary pass-or-fail check would have named.

**Judge without calibration, labels invented.** Fluent text is marked correct. A missing label column is filled from memory. Raw agreement is reported while the judge catches few real failures.

**One judge for every dimension.** Helpfulness, citation, tone, and safety share one prompt. Disagreements cannot be aligned, and a fluent miss on one dimension hides inside a high overall mark.

**Reply graded, trace ignored, failures unnamed.** The thank-you sentence passes. The report says some answers were weak.

**Family confused with confidence, prompt rewrite as diagnosis.** A confident wrong citation is called a hallucination before anyone asks whether the cited document is in force for this asker. The prompt changes before the family is named.

**Criteria written before any trace was read.** The rubric misses the miss the traces later reveal. The judge is then aligned to the wrong bar.

**Wald interval on a tiny slice, empty slice reported as zero.** Four rows become "100 percent." An unmeasured district becomes a rate of zero.

**Improvement claimed on one run, A/B started too early, A/B peeking.** The draft is presented as a before-and-after. Two wordings are compared before the current system can be scored. The comparison stops when a side count first looks good.

**Forecast scored on the fit window.** Last year's months are copied forward after a campaign notice.

**Workshop as vote, notes from memory, ranking copied into the plan, benchmark as trophy.** The ranking becomes the plan. Quotations are invented. The report prints a number and omits the decision rule, the splits, and the failures.

A weak engineer presents an average. A stronger engineer presents a decision rule, slices with sample sizes, traces, named failures, a calibrated or withdrawn judge, a workshop record that keeps preference beside a value model, and a draft that waits for the second run.

## 12. Field checklist

Use this list on a client site before you call evaluation done.

1. Write the question and the decision rule before you look at scores.
2. Name whether the number is a model benchmark or a product eval. Name the system under test, including retrieval, tools, calendar, and approval gates.
3. Keep development and held-out splits apart. Leave hidden labels with the grader.
4. Prefer unit assertions for fields, citations, states, and approvals.
5. Read traces. Grade outcomes for the state of the world. Grade trajectories for invariants such as approval before write.
6. Report slices with sample sizes. Refuse a ship decision based on an average that hides a slice. Treat an empty slice as unmeasured.
7. When a later path asks for an interval on a small slice, use Wilson. Leave Wald off thin slices near 0 or 1.
8. Calibrate any judge on a scored subset. Report true positive rate and true negative rate. Withdraw the judge if it passes a fluent wrong citation. Keep the regression that rejects that citation.
9. Run error analysis as open notes, then a stable taxonomy, then a count. Assign hallucination, retrieval, reasoning, or workflow from evidence, in diagnostic order.
10. Treat a reachable write without approval as a design bug in the path.
11. Score a forecast on the later window the notice actually changed.
12. Park A/B until the harness exists. Pre-register the metric. Leave a winner unnamed until that metric is the count that was read.
13. Run the workshop on evidence. Record every seat. Record the ranking method. Write that the vote records preference, and write the value model beside it.
14. Keep triage out of scope. Leave urgency with a clinician.
15. Draft the benchmark with failures, budgets, judge status, slice sample sizes, limitations, and a re-evaluation date. Leave improvement unclaimed until a second measured run exists.
16. Keep evaluation stores inside residency. Traces can hold identifiers.

## 13. Artifact standard for the written piece that day produces

Today produces two written pieces: a **benchmark draft** and **workshop notes**. The catalog bar for a benchmark report applies now, in draft form. The second measured run updates the report on Day 5. Across both pieces, evidence stays separate from claims, a later reader can act without the author, and every number points at a source.

### Benchmark draft

**Purpose.** A decision document a steering reader can rerun.

**Must contain.** The question and the decision rule, written before results. The system under test. The data and the splits, including the statement that labels stay on the grading service. The protocol. Results with slices and sample sizes, once scored. Named failures with evidence. Metrics against their budgets, read from the client's files. Judge status: unused, calibrated, or withdrawn. Limitations, including that no second measured run has been made. The date of the next run.

**Must leave unclaimed.** Improvement without a second measured run. An average that hides a slice. An uncalibrated judge as a score. A label the development file does not hold. Visit counts, document identities, and an empty slice reported as a rate of zero.

**Traceability.** A reviewer can see what was run, on which slice, against which budget, with which judge status, and which trace supports each named failure.

The four failure families belong on the draft as names with evidence. This chapter leaves those Al-Waha rows for the lab.

### Workshop notes

**Purpose.** A discovery record of a structured conversation, kept on evidence.

**Must contain.** Session metadata. The seats, named as the client named them. What each seat said, with quotations kept apart from interpretation. Claims, facts, and requests labeled. The ranking method, if a vote was used. The sentence that the vote records preference. The outcome, the harm, the constraints, and the evidence written beside the ranking. The constraint that triage stays out of scope and that a clinician owns urgency. Open questions with an owner.

**Must leave unclaimed.** That a dot-vote is the value model. That a seat's wish is a measured fact. That triage is in scope because a seat asked for speed. Leave invented quotations off the page. Leave every seat on the record.

**Traceability.** A later reader can see who sat, what was said, what evidence was on the table, which ranking method was used, and what the vote was refused as.

This chapter leaves the Al-Waha workshop notes for the lab. The lab pages are where you write them from the seat file and the vote file.

A later reader should be able to answer two questions from the day's knowledge page: what a retrieval failure is, and why a judge is calibrated. This chapter has taught both ideas. It leaves the Al-Waha sentences for the lab.

## 14. Bridge into that day's Student_Copy

Open `Version 02/Week 03/Day 04/Student_Copy` after this chapter. Start with `00-background.md`. That page says what the earlier days finished and what today leaves: a draft benchmark that names the four planted failures with evidence, and workshop notes. Labels stay on the grading service. A second measured run waits until Day 5.

The student copy is the lesson for the lab. The lecture chapter is the supportive idea. Follow the numbered chapters in order. Chapters 00 through 04 are reading and one demo. The first file you replace is named in the student copy. Leave checks unrun until the finish chapter says to run them.

Keep this chapter's questions with you while you work. Score the held-out slice. Name the four failures with evidence. Keep the workshop on evidence. Write that the vote records preference, and write the value model beside it. Keep triage out of scope. Leave scores, visit counts, calibration items, and document identities in the files that hold them. Leave `Solution_Copy` closed until the finish chapter says the day is done.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What can a vibe check catch, what can a model benchmark support, and what does a ship decision require from a product eval?
2. Where do unit assertions, trace review, and A/B sit on the evaluation ladder, and what can each rung prove?
3. Why is an average that hides a slice a failed ship decision, and why is an empty slice an unmeasured slice?
4. Why is a Wilson interval used on a small slice, and why does the Wald interval fail near 0 and 1?
5. Why is an uncalibrated judge an opinion, and why can raw judge agreement mislead when failures are rare?
6. What do true positive rate and true negative rate report for a judge?
7. What does error analysis produce that a dashboard leaves unproduced: open notes, a stable taxonomy, and a count?
8. How do hallucination, retrieval, reasoning, and workflow differ, what diagnostic order assigns them, and what repair does each family suggest?
9. Why is a booked write with no approval a trajectory failure even if the reply sounds settled?
10. Why does a workshop record a vote as preference, and what does a value model contain beside that ranking?
11. Why does triage stay out of scope?
12. What must a benchmark draft leave unclaimed until a second measured run exists?

### Transfer prompt

Think of an assistant or scoring workflow in your own organization. What average does leadership currently trust? Which slice could that average hide? Which invariants could a unit assertion check tomorrow? Which failures would you expect to fall into hallucination, retrieval, reasoning, and workflow, and in what diagnostic order would you assign them? Who would sit in a workshop, and what vote might the room mistake for a value model? Draft the decision rule for a benchmark, write the value model beside any ranking you expect, and list the seats for workshop notes. Leave Al-Waha files closed. Leave invented measurements off the page.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Hamel Husain, product evals and the three-level ladder. https://hamel.dev/blog/posts/evals/index.html
- Hamel Husain, LLM-as-a-judge: binary labels, critiques, alignment, criteria drift. https://hamel.dev/blog/posts/llm-judge/index.html
- Hamel Husain, AI Evals FAQ: product evals, model benchmarks, TPR/TNR, one judge per failure. https://hamel.dev/blog/posts/evals-faq/
- Hamel Husain and Shreya Shankar, error analysis: open coding, axial coding, saturation. https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html
- Hamel Husain, field guide: error analysis and the tools trap. https://hamel.dev/blog/posts/field-guide/
- Shankar and colleagues, *Who Validates the Validators?* https://arxiv.org/abs/2404.12272
- Eugene Yan, task-specific evals. https://eugeneyan.com/writing/evals
- Eugene Yan, product evals: binary labels, one evaluator per dimension, intervals versus a release bar. https://eugeneyan.com/writing/product-evals
- Eugene Yan, aligning evaluators against labeled data. https://eugeneyan.com/writing/aligneval
- OpenAI evaluation best practices. https://developers.openai.com/api/docs/guides/evaluation-best-practices
- OpenAI agent evals: traces, tools, approval before action. https://developers.openai.com/api/docs/guides/agent-evals
- Anthropic, *Building effective agents*. https://www.anthropic.com/research/building-effective-agents
- Anthropic, agent evals: task, trial, grader, transcript, outcome; capability versus regression. https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- HELM. https://arxiv.org/abs/2211.09110 and https://crfm.stanford.edu/2022/11/17/helm.html
- Mitchell and colleagues, model cards. https://arxiv.org/abs/1810.03993
- Evan Miller, A/B peeking. https://www.evanmiller.org/how-not-to-run-an-ab-test.html
- Error bars on evals. https://arxiv.org/abs/2411.00640 and https://www.anthropic.com/research/statistical-approach-to-model-evals
- Wilson, 1927, and Newcombe, 1998. https://doi.org/10.1080/01621459.1927.10502953 and http://stats.org.uk/statistical-inference/Newcombe1998.pdf
- Jason Liu, retrieval evals and segmentation. https://jxnl.co/writing/2025/05/19/there-are-only-6-rag-evals/ and https://jxnl.co/writing/2025/01/24/systematically-improving-rag-applications/
- RAGAS and RAGChecker. https://aclanthology.org/2024.eacl-demo.16/ and https://arxiv.org/abs/2408.08067
- τ-bench. https://arxiv.org/abs/2406.12045
- Zheng and colleagues, judge biases. https://arxiv.org/abs/2306.05685
- G-Eval. https://arxiv.org/abs/2303.16634
- NIST AI RMF, Measure Playbook, NIST AI 600-1. https://doi.org/10.6028/nist.ai.100-1 , https://airc.nist.gov/airmf-resources/playbook/measure/ , https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf
- WHO ethics of AI for health. https://www.who.int/publications/i/item/9789240029200
- Kohavi, Tang, and Xu, trustworthy experiments. https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59
- Nielsen Norman Group, dot voting. https://www.nngroup.com/articles/dot-voting/
- Hyndman and Athanasopoulos, seasonal naive. https://otexts.com/fpp3/toolbox.html and https://otexts.com/fpp3/
- Course frames and catalog. `Lecture Notes/frameworks.md` and `Lecture Notes/artifacts.md`.

The next morning is the second measured run and the rehearsal brief. Change one thing. Remeasure on the same held-out slice. Write requirements that leave the sponsor sentence as a claim. Triage stays a non-goal. A clinician owns urgency.
