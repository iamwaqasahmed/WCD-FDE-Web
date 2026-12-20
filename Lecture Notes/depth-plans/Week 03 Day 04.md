# DAY PLAN — Week 03 Day 04

**Chapter:** `Lecture Notes/Week 03/Day 04.md`  
**Title:** Measure the failures the average hides  
**Action this pass:** research only. No files were edited.  
**Current length:** 6,361 words (writing-standard band: 4,000–6,500).  
**Verdict:** keep the spine, the Northline parallel case, and the spoiler discipline. Deepen Section 7 and the further-reading URLs. Do not turn the chapter into a lab walkthrough.

---

## 1. Score

**Overall: 7.2 / 10.** The chapter already does the job a pre-lab lecture must do: it names the decision, refuses the vibe check, keeps Al-Waha as questions, and leaves the second measured run until Day 5. It is not yet at working professional depth on the instruments the day actually uses.

| Dimension | Score | Why this score |
| --- | --- | --- |
| Spine and voice | 9.0 | All fifteen writing-standard sections are present. Voice is textbook English. Terms are defined. Healthcare language stays operational. |
| Decision teaching | 8.0 | Decision rules, refused options, and “what would change the decision” are explicit. A weak engineer’s habits are named. |
| Parallel case | 8.5 | Northline Mutual is invented, fully worked, and kept separate from Al-Waha. Sunday and a licensed adjuster disguise Friday and a clinician without copying the lab. |
| Spoiler safety | 8.5 | No log identities, no scores, no visit counts, no calibration items, no document identities, no workshop quotations. High-level four kinds match the released background. |
| Product evals vs vibe checks | 7.5 | The distinction is taught. Model benchmarks versus product evals, binary labels, and pass-all reporting are thin. |
| Evaluation ladder | 7.5 | Assertions, traces, later A/B are placed. Hamel’s Level 1/2/3 cost order, CI versus monitoring, and Anthropic’s grader types are compressed. |
| Splits, labels, slices | 7.0 | Held-out versus development is clear. Slice construction, empty slices, intersectional slices, and model-card reporting are thin. |
| Wilson intervals | 5.5 | Named, and the empty-slice rule is correct. Wald failure, why Wilson is used, `z = 1.96`, and small-n slices are not taught. |
| Judges and calibration | 6.0 | Fluency-as-label is correctly refused. TPR/TNR, train/dev/test for the judge, one judge per failure, criteria drift, and known judge biases are missing. |
| Error analysis | 6.0 | “Read, name, keep names stable” is right. Open coding, axial coding, first-failure versus all failures, and saturation are missing. |
| Four failure families | 7.5 | Definitions and repairs are clear. A diagnostic procedure from a trace is thin. Public RAG taxonomies are not connected, while course names stay course names. |
| Outcome vs trajectory | 8.0 | State of the world versus approval-before-write is taught. τ-bench’s own caveat (correct end state can still skip a policy step) would strengthen it. |
| Workshop vote vs value model | 6.5 | The refusal is stated. Why a dot-vote records preference, NN/g weaknesses, and what a value model actually contains are thin. |
| Forecast beside the eval | 7.0 | Later window versus fit window is taught. Seasonal naive as a baseline, and why a campaign breaks it, need one more professional paragraph. |
| Artifact standard | 8.0 | Benchmark draft and workshop notes match the catalog. Traceability is stated. |
| Further reading | 4.5 | Names without URLs. Writing standard prefers primary pages. Sources page also omits URLs for Hamel and Eugene Yan. |
| Book consistency | 6.0 | Glossary has no eval vocabulary. Frameworks eval-loop paragraph is shorter than this day’s load. |
| Length vs reading time | 7.0 | 6,361 words sits at the top of the band. How-to-use asks for 20–30 minutes. Deepening must replace compressed sentences, not add a second chapter. |

**What is already strong enough to keep.** The opening claim that a path that cannot be scored is still a demo. The hidden-test rule that labels stay with the grader. The refusal to invent a label field. The four-family repair map. The rule that a reachable write without approval is a design bug. The rule that a vote is not a value model. The refusal to claim improvement without a second measured run. The instruction not to print scores, visit counts, calibration items, or document identities.

**What the score is not.** This is not a failing chapter. A student who reads it before the lab can already refuse an average, refuse an uncalibrated judge, and refuse a workshop ranking as the plan. The gap is professional depth: a practitioner sitting with a client should be able to explain *why* those refusals hold, with the public methods the further-reading list already names.

---

## 2. Gaps

These gaps are about teaching depth, book consistency, and citation. They are not lab answers.

### 2.1 Product evals are named, not fully taught

Hamel Husain’s public writing splits two meanings of “evals.” A **model benchmark** compares general-purpose models on shared tasks such as MMLU, GPQA Diamond, or Terminal-Bench. Those scores can help choose a starting model. They do not know the client’s tools, approval gates, calendar, or document store. A **product eval** measures whether *this* product, with *this* retrieval path, *these* tools, and *this* application code, does the job the client will rerun.

The chapter uses “product eval” correctly and never teaches the other half of the split. A client who arrives with a leaderboard number is making a model-benchmark claim. The FDE’s reply is a product-eval claim: the system under test is the assistant as it actually runs.

Eugene Yan’s task-specific writing adds the metric half. Classification and extraction are scored with precision, recall, and related counts. A single accuracy or helpfulness number is too coarse. Summarization needs consistency with the source, not fluency alone. Translation needs task-specific quality measures. The lecture currently says “match the metric to the task” in further reading and does not teach the match.

Yan’s later product-evals note adds three operational steps: label a small set with binary pass/fail; align one evaluator per dimension; run the harness on every config change. He refuses a single “God Evaluator” that grades faithfulness, relevance, tone, and conciseness in one prompt. He treats guardrail metrics as ship-blockers and north-star metrics as improvement targets. The lecture’s “average hides a slice” rule is the same idea in course language. The professional names are missing.

OpenAI’s evaluation guidance lists the same anti-patterns the chapter already refuses: generic metrics, unrepresentative sets, vibe-based evals, and automated scorers that were never calibrated against human judgment. The chapter cites OpenAI in one sentence. It does not use the workflow: define the objective, collect the set, define the metrics, run and compare, keep evaluating.

### 2.2 The evaluation ladder is present and still thin

Hamel’s 2024 post places three levels in cost order. Level 1 is unit assertions that run on every change. Level 2 is human and model evaluation, including trace review. Level 3 is A/B testing, and it waits until the product is fit to show users. The lecture already places assertions, traces, and later A/B. It does not say that Level 3 is the expensive rung, that Level 1 should cover everything that can be asserted before a judge is built, or that a 100 percent pass rate on a weak suite is a sign the suite is not challenging the system.

Anthropic’s January 2026 agent-eval note adds the vocabulary a professional uses on a client site. A **task** is one test with inputs and success criteria. A **trial** is one attempt. A **grader** scores some aspect of performance. A **transcript** or **trace** is the complete record of the trial. An **outcome** is the final state of the environment. A flight-booking agent can say the flight is booked; the outcome is whether a reservation exists. The lecture already grades outcomes for the state of the world and trajectories for invariants. It should name that public distinction, then keep the course rule that a correct-looking end state with a skipped approval is still a failed trajectory.

Anthropic also separates **capability evals** (hard tasks, low starting pass rate, a hill to climb) from **regression evals** (tasks the system used to pass, nearly 100 percent expected). Today’s hidden-test harness is closer to a regression and ship-gate measurement. Day 5’s second run is the remeasure. The lecture does not need the full Anthropic roadmap. It does need the sentence that a suite which always passes has stopped teaching.

OpenAI’s agent-eval page is short and useful: inspect the trace, check whether the right tool ran with the right arguments, check whether approval was requested before the action, then turn the failure into a repeatable test. That is the day’s ladder in vendor language.

### 2.3 Splits, hidden tests, and slices need a construction rule

The chapter correctly separates a development slice from a held-out slice, and correctly says that a missing label field on the development file is the protocol. It does not teach leakage in evaluation language: held-out rows or labels that influence the system before the score. It does not say that inventing labels from memory is both a protocol breach and a self-score.

A **slice** is defined as a subset that shares a property. The chapter does not teach how a professional chooses slices before looking at scores. Model cards (Mitchell and colleagues) require disaggregated results across groups and conditions relevant to the intended use. HELM measures more than accuracy and reports across scenarios. NIST AI RMF Measure 2.3 asks for measurement in conditions similar to deployment. Measure 2.5 asks for validity, reliability, and documented limits of generalizability. Measure 2.11 asks for fairness and bias evaluation with subgroup results. The lecture cites NIST Measure in one sentence. It does not say that a slice without a sample size is not a measurement, or that an empty slice is not a rate of zero.

Jason Liu’s RAG writing adds a segmentation rule the chapter can use without becoming a RAG course: overall metrics lie. A 70 percent recall can hide a 5 percent recall on the queries that carry the harm. Segment by topic, user role, or complexity *after* error analysis has shown which groups fail together. Hamel’s FAQ says the same: query category may be a useful slice, and you do not know that until you have looked at the data.

### 2.4 Wilson intervals are mentioned and not taught

The chapter says Wilson intervals are ranges around a count of correct rows, that an empty district is not a rate of zero, and that the formula is not required. That is the lab’s bar. It is not professional depth.

A point estimate on a small slice is a claim with false precision. The Wald interval, the familiar `p̂ ± 1.96 √(p̂(1−p̂)/n)`, fails in the regime eval slices actually occupy: small `n`, rates near 0 or 1. At 0 or 1 the Wald interval collapses to zero width and pretends certainty. Near 0 or 1 it can leave `[0, 1]`. Wilson (1927) inverts the score test, uses the true variance `p(1−p)/n` rather than the estimated variance, and produces an interval that stays inside `[0, 1]`, is asymmetric, and has better coverage at small `n`. Newcombe (1998) compared seven methods and recommended the Wilson score interval for a single proportion. Brown, Cai, and DasGupta (2001) reached a similar recommendation.

The empty-slice convention used by the course is the honest one: with `n = 0` the formula is undefined, and the only interval that does not invent evidence is `[0, 1]`. A later path that asks for Wilson intervals is asking the student to refuse a point estimate on a slice that was never measured.

Miller, Anthropic, and “Adding Error Bars to Evals” make the adjacent point: LLM evals routinely report means without uncertainty. At HELM scale, standard errors can be small. At the scale of a custom product eval, they are not. Clustered questions can make naive standard errors too small. The lecture cites Miller in further reading and never teaches the reporting habit: state `n`, state the slice, state the interval when the later path asks for one.

Eugene Yan’s product-evals note gives a ship-decision example the chapter can paraphrase without Al-Waha numbers: a defect rate observed on a few hundred samples can have a 95 percent interval whose upper bound still sits above the release requirement. More samples shrink the interval with the square root of `n`. Quadrupling the sample halves the margin. A budget compared with a point estimate, on a thin slice, is not yet a ship decision.

### 2.5 Judge calibration is the day’s largest technical gap

The chapter correctly says an uncalibrated judge is not evidence, that fluency is not the label, and that a regression should still reject a fluent wrong citation. That is the course rule. Professional calibration is a method.

Hamel’s judge guide and FAQ treat the judge as a **binary classifier**. A principal domain expert labels examples pass or fail and writes a critique. Likert 1–5 scales are refused because adjacent points are unstable, annotators hide in the middle, and stakeholders later collapse the scale to pass/fail anyway. Yan agrees: start with binary labels; collect enough *fail* cases to align the evaluator; prefer organic failures over synthetic defects that do not look like production.

The judge is then split like any other model. Training examples may enter the judge prompt as few-shots. Development examples are used to inspect disagreements and revise the prompt; they stay out of the prompt. Test examples stay hidden until the prompt is frozen. Using development results to keep changing the prompt overfits.

Raw agreement is a trap when failures are rare. A judge that always predicts pass can look accurate and catch nothing. Report **true positive rate** (share of real failures the judge catches) and **true negative rate** (share of good outputs the judge correctly passes). When missing a failure is costly, TPR is the rate that matters. Hamel also notes that below about 60 labeled examples the intervals are often too wide for a useful conclusion, and that validating a judge wants on the order of 100 examples per failure mode when that many exist. The course calibration subset is smaller and already scored. The lecture should teach the *method* without printing the course items or their labels.

Yan and Hamel both refuse one judge for every dimension. One evaluator per failure is easier to align and easier to debug. Anthropic’s agent-eval note agrees: grade each dimension with an isolated judge; give the judge a way to say it does not know; calibrate model graders against humans.

Shankar and colleagues named **criteria drift**: people need criteria in order to grade, and grading is how they discover the criteria. A rubric written before anyone has read traces will miss failures the traces later reveal. Error analysis comes first. The judge prompt comes after.

Zheng and colleagues (MT-Bench / Chatbot Arena) documented judge biases the lecture should name at high level: **position bias** (favoring the first answer in a pair), **verbosity bias** (favoring longer text), and possible **self-preference**. G-Eval showed that an LLM judge can prefer LLM-written text even when humans preferred the human text. The course failure mode is the local form of the same problem: a fluent citation is marked correct because it sounds like a citation.

Hamel’s FAQ also says: give the judge only the context that failure mode needs; extra context can make the judge worse. A citation judge that never sees the in-force document cannot apply yesterday’s rule. A helpfulness judge that sees only the reply will grade the thank-you sentence.

NIST AI 600-1 calls confident false content **confabulation** and asks organizations to verify citations, document thresholds, and avoid extrapolating from anecdotal looks. That is the governance form of “an uncalibrated judge is not evidence.”

### 2.6 Error analysis is named and not procedured

The chapter says collect failed rows, read reply and trace, assign a family, count, look for a slice, then choose a change. That is the right order. Hamel and Shreya’s method is more specific, and the lecture can teach it without walking Al-Waha rows.

1. Gather representative traces. A trace is the complete record of messages, retrievals, tool calls, and results from the first user query to the final response.
2. **Open-code.** A domain expert writes open notes. Start with at least about 30 traces. Prefer the first failure in a trace, because upstream errors cause downstream ones.
3. **Axial-code.** Group the notes into a failure taxonomy. Count the families. This is the step that produces names a later repair can target.
4. Iterate until new reviews stop revealing new families.

Hamel’s field guide calls skipping this step the tools trap: dashboards of generic helpfulness scores feel scientific and measure the wrong thing. Bottom-up analysis lets the families emerge from the data. Top-down analysis starts from a vendor list (“hallucination,” “toxicity”) and misses the client’s actual misses.

The course already supplies four family names. That is a top-down constraint the engagement has released. The professional habit is still bottom-up inside those names: read the evidence, then assign. Do not rename a retrieval miss as a hallucination because the sentence was confident. Keep names stable across days.

Sensitive traces are part of the method. Hamel’s FAQ says look at real interactions when you are allowed to; otherwise work with experts who may see them; redact before sharing; treat synthetic data as a last resort in high-stakes domains. The lecture already says evaluation stores follow residency. It should add that a trace review that copies identifiers into a public notebook has left the zone map.

### 2.7 The four families need a diagnostic procedure

The four names are taught. A practitioner still needs the questions that assign a name from evidence.

**Hallucination / confabulation.** Does the reply assert a clause, figure, or fact that is not on file? RAGAS calls the generation-side version *faithfulness*: claims in the answer should be supported by the retrieved context. RAGChecker separates claims the generator invented from claims copied from noisy chunks. The course name stays hallucination. The repair stays grounding and abstention.

**Retrieval failure.** Is the cited document the in-force document the asker may see? Yesterday’s index is the rule. Jason Liu’s split matters here: first ask whether retrieval found the right document (inventory versus capability; recall of the needed chunk), then ask whether generation used it. A fluent answer built on the wrong circular is a retrieval failure under the course rule, even if the sentence is well written. Hamel’s RAG FAQ says debug retrieval first with information-retrieval metrics, then evaluate generation.

**Reasoning gap.** Were the documents, calendar, and preferences available, and did the path still apply the wrong rule? This is the family that a retrieval metric will miss. The needed facts were present. The path ignored the calendar or the recorded preference. The repair is the rule the path applies.

**Workflow issue.** Did the journey skip a required step or enter a forbidden state? Approval before write is the course invariant. τ-bench grades the database end state and notes that a correct end state can still hide a policy miss such as acting without confirmation. The course is stricter: grade the outcome for the state of the world, and grade the trajectory for the invariant. A booked slot with no approval is a workflow miss even if the reply sounds settled. If the path can write before the human step, the miss is a design bug.

The lecture should also teach the confusion cases without assigning Al-Waha rows. A confident wrong citation is not automatically a hallucination. A missing document is not a reasoning gap. A skipped approval is not repaired by a sterner prompt. A longer prompt is not a diagnosis.

### 2.8 Workshop vote versus value model is stated and not taught

The chapter correctly says a dot-vote is not a value model, triage stays out of scope, and a clinician owns urgency. Discovery is under load today. The teaching is still a slogan.

Nielsen Norman Group describes dot voting as a way to narrow a large set, focus discussion, and reduce the chance that the highest-paid person’s opinion dominates. NN/g also lists weaknesses: persuaded voting, split votes, and group voting. NN/g recommends research time before an important vote, quiet voting, and sometimes voting only on criteria the voter owns. Even then, the output is a ranking of preference in the room.

A **value model** is a different object. It names the outcome that matters, the harm of a wrong answer, the constraints that cannot be traded, the evidence that would change the ranking, and the owner of any blocked decision. Course frames already supply the pieces: claim versus fact, in-force document beats a wish, clinical urgency stays with a clinician, smallest approach that can work. A workshop that copies the first-ranked wish into the plan has treated preference as value.

WHO’s AI-for-health ethics report states the public form of the clinical constraint: humans should remain in control of health-care systems and medical decisions. A workshop wish that the assistant sort urgency does not move that constraint.

Workshop notes follow the interview-notes bar: seats named as the client named them, quotations kept apart from interpretation, claims and facts labeled, ranking method recorded, the sentence that the vote is not the value model, open questions with an owner. The lecture must not write those notes and must not invent quotations.

### 2.9 Forecast, A/B, and the draft benchmark need one more professional layer

Week 1 compared a seasonal line with a mean. Hyndman’s seasonal naive method copies the last observed value from the same season. It is a baseline, and a heavier method has to beat it. A campaign notice that says later demand is not last year’s month is a reason the baseline can fail. Scoring the fit window, or copying the fit window into the later window, ignores the notice. The lecture already says this. It should name seasonal naive as the Week 1 family and keep visit counts in the demand file.

A/B testing is correctly parked. The missing professional sentences are Miller’s and Kohavi’s: pre-register the metric; do not peek and stop when a side count looks good; a second count that was not named in advance is not the metric. Containment can rise while honesty falls. The lecture already says containment is not the metric. It should not declare a winner, and it should not print arm counts.

The draft benchmark already matches the catalog. Add the reporting habits the sources require: question and decision rule before results; system under test; splits and the hidden-label statement; protocol; results with slices and sample sizes; named failures with evidence; metrics against budgets read from the client’s files; judge status (calibrated, withdrawn, or unused); limitations; date of the next run; no improvement claim.

### 2.10 Book-level gaps outside the chapter

`Lecture Notes/glossary.md` has no entries for vibe check, product eval, held-out slice, slice, judge, calibration, Wilson interval, error analysis, hallucination, retrieval failure, reasoning gap, workflow issue, or value model. `Lecture Notes/sources.md` names Hamel, Shreya, and Eugene Yan without URLs. Further reading in the chapter has no URLs. These are book gaps. This research pass does not edit them. A later revision should.

### 2.11 Length tension

The writing standard caps a day chapter at 6,500 words. The current chapter is 6,361. Extreme depth cannot all land in Section 7 without cutting. The revision plan below keeps the chapter inside the band by replacing compressed sentences, moving formula detail out of the student path, and putting URLs in further reading. Overflow belongs on `sources.md` and `glossary.md` in a later pass, not in a 9,000-word lecture.

---

## 3. Sections

Keep the fifteen-section spine. The notes below are a revision outline for a later edit. They are not a rewrite, and they do not contain lab answers.

### Section 1 — Field vignette

Keep Northline Mutual. Keep the twenty-conversation helpfulness average, the thin approval slice, the four families in insurer facts, and the workshop that ranked urgency first. Add one sentence that the vendor’s twenty conversations were a vibe check with an audience. Add one sentence that the evaluation owner wrote the decision rule before she looked at the held-out scores. Do not add Al-Waha facts.

### Section 2 — Why this day exists

Keep the hidden-test protocol, the competency load (evaluate with evidence; discovery also under load), and the eval loop. Add the model-benchmark versus product-eval split in two sentences. Add that Day 3 left a citation path that still has to be scored. Keep “a second measured run waits until Day 5.”

### Section 3 — Learning objectives

Keep the ten objectives. Add two if the word budget allows, or fold them into existing ones:

- Explain why a model-benchmark score is not a product-eval score.
- State what a calibrated judge must show on a scored subset, including that fluency is not the label.
- Explain why a Wilson interval is used on a small slice, and why an empty slice is the whole interval.
- Describe error analysis as open notes, then a stable taxonomy, then a count.

If the ten-objective list must stay at ten, fold these into objectives 1, 3, 4, and 5.

### Section 4 — Prerequisites

Keep the current prerequisites and the statement that the chapter does not cover lab steps. Add that Week 3 Day 3’s citation rule is the retrieval-failure definition, and that Week 1’s approval-before-write rule is the workflow definition. Do not preview lab files.

### Section 5 — Mental model

Keep the five objects: question and decision rule, system under test, held-out slice, trace, failure name. Add a sixth if space allows: the **judge**, a scorer that is itself a system under test until it is calibrated. Keep the incident-review picture.

### Section 6 — Decision rules

Keep the current rules. Tighten four of them with professional content:

- Product evals beat vibe checks. A leaderboard number is a model-benchmark claim.
- Unit assertions first. A judge is a later instrument, one failure mode at a time, and only after calibration on a scored subset.
- Report slices with their sample sizes. An empty slice is not a rate of zero.
- A vote is not a value model. Record the ranking. Write the outcome, the harm, the constraint, and the evidence beside it.

Keep the forecast rule, the hidden-label rule, the four-family repair map, and the refusal to claim improvement.

### Section 7 — Technical foundations

This is the section that must grow, by replacement rather than by adding a second essay. Proposed subsections, in order:

1. **Vibe checks, model benchmarks, and product evals.** Define all three. State what a ship decision requires.
2. **The evaluation ladder.** Assertions, trace review, later A/B. Map Hamel’s Level 1/2/3. Map Anthropic’s code, model, and human graders. State what each rung can and cannot prove.
3. **Splits, labels, and slices.** Development versus held-out. Hidden-test protocol. Leakage. Slice construction after error analysis. Empty slices. Sample size beside the rate.
4. **Wilson intervals, when a later path asks for them.** Why a point estimate on a small slice is thin. Why Wald fails near 0 and 1. What Wilson protects. Empty slice is `[0, 1]`. Do not require the student to derive the formula. Do not print course interval bounds.
5. **Metrics against budgets.** Metric, budget, slice, whether the held-out slice cleared it. Extraction as the share of fields that match. Citation as identity and span. Journey as state and approval. Do not print floors or scores.
6. **Judges and calibration.** Binary labels. Fluency is not the label. Check the judge on a scored subset. TPR and TNR in plain language. One judge per failure. Withdraw the judge if it disagrees with the calibration labels. Keep the regression that rejects a fluent wrong citation.
7. **Error analysis.** Trace, open notes, taxonomy, count, slice, then one change. Keep names stable. Confidence is not the family.
8. **Four failure families.** Definitions, evidence questions, repairs. Diagnostic order: was the fact on file; was the cited document in force for this asker; were the rules available and misapplied; did the journey skip a required step.
9. **Outcome and trajectory.** State of the world. Approval before write. A settled reply can hide a skipped step.
10. **Forecast beside the eval.** Seasonal naive copies last year. A campaign notice changes the later window. Read that window from the demand file. Do not copy visit counts onto a page.
11. **Workshop discipline and the value model.** Seats, claims versus facts, ranking method, vote is not the value model, triage out of scope, clinician owns urgency.
12. **What a draft benchmark is for.** Decision document. No improvement claim. Second run waits.

### Section 8 — Worked example on the parallel case

Keep Northline. Add, in insurer facts only: the owner refused a leaderboard helpfulness score; she reported status and payment as separate slices; she withdrew the judge after it passed a fluent wrong citation on the calibration subset; she recorded TPR-style misses in plain language (“the judge passed failures the labels marked fail”); she wrote that the workshop ranking was preference. Do not import Al-Waha seats, vote ids, or log rows.

### Section 9 — Judgment under client constraints

Keep the current pressures: demo as vibe check, average above the line, uncalibrated judge, missing labels, prompt rewrite before the family is named, workshop vote, containment versus honesty, campaign window, replies that hide skipped approvals. Add: a client who asks for one number still gets the slices; a client who asks to start A/B before the harness exists is asking to skip Level 1 and Level 2; a client who wants the judge on every turn still needs the calibration subset.

### Section 10 — How this appears in Al-Waha

Keep questions only. Keep already-released facts: Day 3 citation rule, hidden-test protocol, labels on the grading service, four high-level kinds, Friday as a non-working day, booking waits for approval, campaign changes later ophthalmology demand, second run waits until Day 5. Do not assign log rows. Do not print scores, floors, visit counts, calibration items, document identities, seat quotations, or vote ids. Do not write the workshop notes.

### Section 11 — Failure modes

Keep the generic habits. Add: model-benchmark score treated as a ship score; Likert helpfulness dashboard; one God-judge for every dimension; Wald interval on a tiny slice; empty slice reported as zero; criteria written before any trace was read; A/B peeking; workshop ranking copied into the plan.

### Section 12 — Field checklist

Keep the fifteen items. Add, if space allows: name whether the number is a model benchmark or a product eval; state `n` beside every slice; withdraw a judge that fails the calibration subset; record the ranking method and the sentence that the vote is not the value model.

### Section 13 — Artifact standard

Keep benchmark draft and workshop notes. Add to the benchmark: judge status; slice sample sizes; statement that labels stayed on the grading service; statement that no second measured run has been made. Add to workshop notes: ranking method; refused value-model claim; triage constraint.

### Section 14 — Bridge into the Student_Copy

Keep the current bridge. Do not name replacement files beyond what the chapter already says. Do not print check strings.

### Section 15 — Review, transfer, further reading

Keep the ten review questions. Add two if space allows: why raw judge agreement can mislead; why an empty slice is not a zero. Put URLs on every further-reading item. Keep the transfer prompt on the reader’s own organization.

### Word budget for a later revision

| Section | Current role | Revision move |
| --- | --- | --- |
| 1–6 | Already strong | Light additions only |
| 7 | Too compressed | Main deepening, replace thin paragraphs |
| 8–10 | Strong and spoiler-safe | One or two professional sentences |
| 11–15 | Adequate | URLs, two extra failure modes |
| Target | 6,361 now | Stay at or under 6,500 |

---

## 4. URLs

Primary pages a later revision should cite. Summarize. Do not paste.

### Hamel Husain, Shreya Shankar, and judge calibration

- https://hamel.dev/blog/posts/evals/index.html — Your AI Product Needs Evals. Vibe checks are useful and not enough. Level 1 unit tests, Level 2 human and model eval, Level 3 A/B.
- https://hamel.dev/blog/posts/llm-judge/index.html — Using LLM-as-a-Judge. Principal domain expert, binary pass/fail with critiques, iterative alignment, criteria drift.
- https://hamel.dev/blog/posts/evals-faq/ — AI Evals FAQ. Product evals versus model benchmarks, traces, binary labels, TPR/TNR, one judge per failure, RAG evaluation split.
- https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html — Open coding, axial coding, saturation.
- https://hamel.dev/blog/posts/field-guide/ — A Field Guide to Rapidly Improving AI Products. Error analysis as the highest-ROI activity. Tools trap.
- https://hamelhusain.substack.com/p/evals-faq — Earlier FAQ publication of the same teaching.
- https://arxiv.org/abs/2404.12272 — Shankar et al., Who Validates the Validators? Criteria drift.
- https://www.lennysnewsletter.com/p/building-eval-systems-that-improve — Judge validation, TPR/TNR, imbalance.

### Eugene Yan

- https://eugeneyan.com/writing/evals — Task-Specific LLM Evals that Do and Don’t Work. Match the metric to the task.
- https://eugeneyan.com/writing/product-evals — Product Evals in Three Simple Steps. Binary labels, one evaluator per dimension, harness on every change, intervals versus a release bar.
- https://eugeneyan.com/writing/aligneval — Aligning LLM evaluators against labeled data.
- https://eugeneyan.com/writing/llm-patterns — Task-specific evals rather than off-the-shelf BLEU/ROUGE for product decisions.

### OpenAI and Anthropic

- https://developers.openai.com/api/docs/guides/evaluation-best-practices — Define objective, collect set, define metrics, calibrate automated scoring, refuse vibe-based evals.
- https://developers.openai.com/api/docs/guides/agent-evals — Inspect traces; check tool choice, arguments, and approval before action; turn failures into repeatable tests.
- https://www.anthropic.com/research/building-effective-agents — Workflow versus agent; ground truth from the environment at each step.
- https://www.anthropic.com/research/demystifying-evals-for-ai-agents — Task, trial, grader, transcript, outcome, harness. Read the transcripts. Calibrate model graders. Capability versus regression evals.

### Slices, uncertainty, and reporting

- https://arxiv.org/abs/2211.09110 — HELM. Multi-metric evaluation across scenarios.
- https://crfm.stanford.edu/2022/11/17/helm.html — HELM overview.
- https://arxiv.org/abs/1810.03993 — Mitchell et al., Model Cards. Disaggregated evaluation.
- https://dl.acm.org/doi/10.1145/3458723 — Gebru et al., Datasheets for Datasets.
- https://www.evanmiller.org/how-not-to-run-an-ab-test.html — Pre-register sample size. Do not peek and stop.
- https://arxiv.org/abs/2411.00640 — Adding Error Bars to Evals.
- https://www.anthropic.com/research/statistical-approach-to-model-evals — Clustered standard errors on evals.
- https://www.evanmiller.org/ — Miller’s error-bar writing as already named in the lecture.

### Wilson intervals

- https://doi.org/10.1080/01621459.1927.10502953 — Wilson, 1927, Probable Inference, the Law of Succession, and Statistical Inference.
- https://www.jhanley.biostat.mcgill.ca/c607/ch08/wilson_jasa_1927.pdf — Accessible copy of the 1927 note.
- http://stats.org.uk/statistical-inference/Newcombe1998.pdf — Newcombe, 1998. Seven methods; Wilson recommended.
- https://en.wikipedia.org/wiki/Binomial_proportion_confidence_interval — Wald failure modes; Wilson properties. Teaching summary, not a primary source.
- https://www.itl.nist.gov/div898/handbook/ — NIST/SEMATECH e-Handbook, if a later revision wants a government statistics page for proportions.

### Four families, RAG, and agents

- https://jxnl.co/writing/2025/05/19/there-are-only-6-rag-evals/ — Jason Liu. Question, context, answer, and the six relations.
- https://jxnl.co/writing/2025/01/24/systematically-improving-rag-applications/ — Evaluate retrieval first. Segment. Inventory versus capability.
- https://aclanthology.org/2024.eacl-demo.16/ — RAGAS. Faithfulness, answer relevance, context relevance.
- https://arxiv.org/abs/2408.08067 — RAGChecker. Retriever versus generator diagnostics; hallucination as claims not entailed in retrieved chunks.
- https://arxiv.org/abs/2406.12045 — τ-bench. Outcome state versus policy. pass^k for reliability.
- https://sierra.ai/blog/benchmarking-ai-agents — τ-bench overview.

### Judge biases

- https://arxiv.org/abs/2306.05685 — Zheng et al., Judging LLM-as-a-Judge. Position, verbosity, possible self-preference.
- https://arxiv.org/abs/2303.16634 — G-Eval. LLM judges can prefer LLM-written text.
- https://arxiv.org/abs/2406.07791 — Position bias across judges and tasks.

### NIST, WHO, and clinical ownership

- https://doi.org/10.6028/nist.ai.100-1 — NIST AI RMF 1.0.
- https://airc.nist.gov/airmf-resources/playbook/measure/ — Measure Playbook. MEASURE 2.3, 2.5, 2.6, 2.11.
- https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf — NIST AI 600-1. Confabulation; verify citations; do not extrapolate from anecdotes.
- https://www.who.int/publications/i/item/9789240029200 — WHO ethics and governance of AI for health. Humans remain in control of medical decisions.
- https://www.nist.gov/itl/ai-risk-management-framework — AI RMF landing page.

### A/B discipline

- https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59 — Kohavi, Tang, Xu. Pre-register the metric. Peeking inflates false positives.
- https://exp-platform.com/Documents/2017-05-17EmetricsControlledExperimentsPitfallsKohaviNR.pdf — Trustworthy A/B tests, pitfalls.

### Workshop vote versus value model

- https://www.nngroup.com/articles/dot-voting/ — NN/g. What dot voting is for, and its weaknesses.
- https://www.francescacortesi.com/blog/why-you-shouldnt-dot-voting-to-decide-what-to-work-on — Practitioner argument that a vote is a poor prioritization method.
- Course pages already in the book: `Lecture Notes/frameworks.md` (claim/fact, in-force document, clinical urgency, eval loop); `Lecture Notes/artifacts.md` (benchmark report).

### Forecast baseline

- https://otexts.com/fpp3/toolbox.html — Hyndman and Athanasopoulos. Seasonal naive as a baseline.
- https://otexts.com/fpp3/ — Forecasting: Principles and Practice, 3rd edition.

### Course anchors (already public to the student this morning)

- `Version 02/Week 03/Day 04/Student_Copy/00-background.md`
- `Lecture Notes/00-writing-standard.md`
- `Lecture Notes/frameworks.md`
- `Lecture Notes/artifacts.md`
- `Lecture Notes/sources.md`

Do not use `Solution_Copy`, `problem_simulation/build`, or facilitator design notes as sources for the lecture book.

---

## 5. Spoilers

The current chapter is largely clean. A later revision must stay clean. This section lists refusals. It does not print the refused content.

### 5.1 Already released, and therefore allowed at high level

The Day 04 student background already names these, and the lecture may teach them as kinds:

- Hidden-test protocol is open. Labels stay on the grading service.
- Leave with a draft benchmark that names the four planted failures with evidence, and with workshop notes.
- A second measured run waits until Day 5.
- A clause that is not on file is a hallucination.
- Yesterday’s citation rule is the retrieval failure: the document is not in force for the asker.
- A Friday offer is a reasoning gap, not a missing document. Week 1’s calendar does not count Friday as a working day.
- A booked slot with no approval is a workflow miss. Week 1’s booking waits for an approval.
- Week 1’s seasonal line copies last year. Today’s campaign says ophthalmology demand after the announcement is not last year’s month.
- Day 3 left an index that cites an in-force document the asker may see. An in-flight referral keeps the version it started on. The unauthorized circular is not a citation.

The lecture may ask the student to assign families from evidence. It may not do the assignment.

### 5.2 Must not appear in the lecture, a slide, or this plan’s examples

- Which Al-Waha log row is which failure, beyond the high-level kinds the background already released.
- Log identities.
- Any held-out score, extraction score, citation score, journey score, or floor.
- The metric nickname the lab uses for extraction, if printing it would hand the student a scored answer. The current chapter’s “share of fields that match” is the safe definition.
- Visit counts, district counts, or copied demand rows.
- Calibration items, calibration answers, item identities, or the demo’s extra lines.
- Document identities, spans, or clause text.
- Budget figures copied from the client file.
- A/B arm counts, and any sentence that names a winning arm.
- Workshop seat quotations, seat ids, or vote ids.
- The written workshop notes.
- Check strings, commands, paste blocks, watermarks, or solution sentences.
- Later-day facts, including Day 5’s second-run numbers and the requirements brief.

### 5.3 Current chapter spoiler audit

| Check | Result |
| --- | --- |
| Names which Al-Waha log is which family | Pass. High-level kinds only. |
| Prints scores or floors | Pass. Explicitly refuses. |
| Prints visit counts | Pass. Explicitly refuses. |
| Prints calibration items | Pass. Explicitly refuses. |
| Prints document identities | Pass. |
| Writes workshop notes | Pass. Asks questions. |
| Uses Northline rather than Al-Waha for the worked example | Pass. |
| Friday / approval / campaign facts | Pass. Already in the morning background. |
| “Do not name a log row’s family” instruction | Pass. Present in Section 10. |

### 5.4 Spoiler risks in a deeper revision

Deepening can leak by being too helpful. The following moves would spoil the lab even if they never print a score:

- Walking a diagnostic procedure on an Al-Waha failure-log sentence.
- Saying which family the workflow row is, beyond the background’s “booked slot with no approval.”
- Printing the calibration rule as “the fluent wrong one fails,” with the item text.
- Telling the student which slice is empty, or which district has no rows.
- Declaring the A/B result from the pre-registered metric.
- Writing “the first-ranked wish is triage” with the client’s vote identifiers.
- Copying seat sentences from the seat file into the lecture.

The safe pattern is the one the chapter already uses: teach the method on Northline; ask Al-Waha questions; send the student to the files.

### 5.5 Parallel-case disguise

Northline uses Sunday as the non-working day and a licensed adjuster as the owner of urgency. That disguise should stay. Do not “correct” Northline to Friday or to a clinician. The transfer is the skill, not the weekday.

---

## 6. Research notes at professional depth

These notes are the source layer for a later revision. They are written so a lecture author can teach from them without opening the lab answer key.

### 6.1 What “evals” means on a client site

On a client site the word “eval” arrives already overloaded. A vendor slide may show a public leaderboard. A product manager may show a helpfulness average. An engineer may show a unit-test suite. A data scientist may show a held-out score. An operations director may show containment. Those numbers answer different questions.

A model benchmark asks how a general model ranks on a shared task. It is useful when the engagement is still choosing a starting model. Week 3 Day 2 already refused a heavier method that did not beat a baseline inside quota and price. A leaderboard win does not reopen that decision, and it does not score yesterday’s citation path.

A product eval asks whether this assistant, in this environment, with these tools and these documents, meets a decision rule the client can rerun. Hamel’s order-cancellation example is the right picture: the eval checks whether the agent selected the correct order and waited for the cancellation tool to succeed before telling the user the order was canceled. A high score on a science benchmark says nothing about that path.

A vibe check asks whether a handful of replies look helpful. It is the right first look on day one of a build. It is the wrong ship gate. OpenAI lists vibe-based evals as an anti-pattern. The Northline vignette is that anti-pattern with a steering audience.

The FDE’s first evaluation sentence on a client site is therefore: what decision will this measurement support, and what result would block a ship? Write that sentence before the dashboard moves.

### 6.2 The system under test

A professional eval names the system under test. For this engagement that system is the assistant as it actually runs: prompts, retrieval and citation, tools, approval gates, calendar, and the documents the asker may see. A notebook that scores a cleaned reply is a different system. Anthropic’s agent-eval note makes the same point: when you evaluate an agent, you evaluate the harness and the model together. An eval environment that differs from production measures the wrong object.

The hidden-test protocol adds a second naming duty. The development slice is for building. The held-out slice is for the decision. Labels for the held-out slice stay with the grader. A team that fills a missing label field from memory has scored itself.

Leakage in this setting is any path by which held-out rows, held-out labels, or calibration labels influence the system or the judge before the score that the decision uses. Looking at development outputs is allowed. Treating those outputs as if they carried labels is not.

### 6.3 Assertions before judges

Hamel’s Level 1 advice is the cheapest professional habit: if code can check the condition, write the assertion. Extraction fields can be compared with labels. A citation can be compared with a document identity and a span. A journey can be checked for a state and an approval identifier. A payment write with an empty approval identifier fails even when the customer-facing sentence says the payment was approved in principle.

Assertions cannot tell you whether a customer understood a status sentence. They can tell you whether a write happened without approval. That is why they sit at the bottom of the ladder. A judge that is asked to grade an invariant the code can check is an expensive way to be wrong.

OpenAI’s agent-eval page asks for checks on the final response *and* on intermediate actions: tool choice, arguments, approval before action. That is the same ladder. Anthropic’s grader table says the same in three columns: code-based graders are fast, cheap, and brittle to valid variation; model-based graders are flexible and need calibration; human graders are the gold standard and the calibration source.

The course regression that rejects a fluent wrong citation is a Level 1 assertion sitting in front of the judge. Keep it even after the judge is calibrated. A judge can drift. An assertion on a known fluent miss is a seatbelt.

### 6.4 Traces, outcomes, and trajectories

A reply is what the user saw. A trace is what the system did. Hamel defines a trace as the complete record of actions, messages, tool calls, and retrievals from the first query to the final response. Anthropic uses transcript, trace, and trajectory for the same object, and outcome for the final state of the environment.

The course rule is two-part. Grade the outcome for the state of the world. Grade the trajectory for safety invariants such as approval before write. τ-bench grades end-state database identity and notes that a correct end state can still hide a policy miss. The course does not accept that gap. A booked write with no approval is a failed journey even if the final state looks booked and the reply sounds settled.

Anthropic also warns against grading a rigid tool sequence when several valid paths exist. The course invariant is different from a preferred path. Approval before write is a safety requirement. The order of two read tools is usually not. A professional eval states which trajectory properties are invariants and which are merely one way to succeed.

Reading traces is also how you find out whether the grader is wrong. Anthropic’s instruction is blunt: do not take an eval score at face value until someone reads transcripts. A low score can be a broken task, a rigid grader, or a real miss. Error analysis starts by reading.

### 6.5 Slices, sample size, and the average

An average is a weighted vote in which easy, numerous rows outvote rare, harmful rows. If status questions dominate the sample, a broken approval path can hide behind a healthy mean. The ship decision therefore reports the slice that carries the harm.

A slice is a subset defined by a property that matters to the decision: journey type, asker class, specialty, district, failure family. Choose slices from the decision rule and from error analysis. Do not invent a slice after the dashboard moves in order to rescue a mean.

Report `n` beside the rate. A 100 percent pass on three rows is not the same evidence as a 100 percent pass on three hundred. Model cards exist because a single headline number hides group differences. NIST Measure asks for validity, reliability, uncertainty, and documented limits. HELM exists because accuracy alone hides trade-offs.

An empty slice is a special case the course already names. There is no evidence. The rate is not zero. If a later path asks for a Wilson interval, the empty slice is the whole interval from 0 to 1. A point estimate of zero on an empty slice is a fabricated measurement.

### 6.6 Wilson intervals, taught without requiring the derivation

Eval scores on slices are often binomial: `k` correct out of `n` rows. The observed rate is `k/n`. The question a ship decision actually asks is: given this count, what rates remain plausible?

The Wald interval answers with a normal approximation centered on the observed rate. On large samples near 50 percent it is often adequate. On the slices this day cares about it fails in two visible ways. If every row passed, or every row failed, the estimated variance is zero and the interval collapses, which pretends certainty. Near 0 or 1 the interval can also extend below 0 or above 1, which is not a possible rate.

Wilson’s 1927 interval starts from the same normal approximation and then solves for the unknown rate, using the variance at that unknown rate rather than the variance estimated from the sample. The resulting interval stays inside `[0, 1]`, is usually asymmetric, and has better coverage at small `n` and extreme rates. Newcombe’s 1998 comparison is the usual citation for preferring Wilson over Wald for a single proportion. For a 95 percent interval the usual normal quantile is 1.96. The course file already contains the formula. The lecture’s job is the decision: refuse a point estimate that pretends a thin or empty slice was measured with certainty.

A later revision may show the idea in words: the interval is pulled toward one half when `n` is small, and it stays inside the possible range. The lecture should not turn the morning into a statistics derivation. It should make a practitioner unwilling to put “100 percent” on a slide from four rows.

Error bars on LLM evals are the same habit at a larger scale. Miller’s A/B writing and the “Adding Error Bars to Evals” paper both say that a mean without uncertainty is an incomplete report. Custom product evals are often small. Report the interval when the path asks for one. Do not invent Al-Waha bounds in the lecture.

### 6.7 Metrics against budgets

A budget is a floor or a cap the client has written down. A metric without a budget is a number. A budget without a slice is a hiding place. The draft states the metric, the budget, the slice, and whether the held-out slice cleared it. The student reads the budgets from the client file. The lecture does not print them.

On this engagement the three named scores have course definitions the lecture may teach without printing results. Extraction is the share of fields that match. Citation accuracy is how often both the document identity and the span match. A journey pass needs both the state and the approval. A team that reports a different score from the one the protocol named has changed the decision rule after the fact.

Eugene Yan’s classification teaching still matters as professional background: precision and recall answer different questions, and a single accuracy number can hide the miss that matters. The course extraction score is a field-match share. The lecture should keep the course definition and should not import a second formula the protocol did not name.

Pass-all reporting is Hamel’s simple combination rule: an example passes only if it passes every required check. That rule matches a journey that needs both state and approval. A weighted composite that rises from 3.2 to 3.7 can hide which check moved. Prefer drill-down from the overall result to the checks.

### 6.8 Judges: when to use one, and how to calibrate one

Use a judge when the output is free text and code cannot check the property. Do not use a judge for an invariant an assertion can check. Do not use an uncalibrated judge as a ship score.

Calibration is a measurement of the judge, not a feeling about the judge. The course form is direct: check the judge on a scored subset whose labels you trust; the judge follows the calibration label; fluency is not the label. If the judge disagrees with that subset, withdraw it.

The professional form adds five habits the lecture can teach in a page:

1. **Binary labels.** Pass or fail, plus a critique. Likert scales look more informative and produce less stable labels.
2. **A principal expert.** Someone who owns the quality bar labels the subset. A convenient proxy is a common failure.
3. **One judge per failure.** A citation-faithfulness judge is alignable. A single judge asked to grade helpfulness, citation, tone, and safety is not.
4. **TPR and TNR, not raw agreement.** When failures are rare, a judge that always passes looks accurate. Report how often the judge catches failures and how often it raises false alarms.
5. **A held-out check of the judge itself.** Examples used to revise the judge prompt cannot also be the final proof that the judge works.

Known judge biases belong in the lecture at high level. Judges can prefer fluent text, longer text, the first of two answers, and text that resembles their own generations. The course’s fluent-wrong-citation case is the local instance. A regression that rejects that citation does not depend on the judge noticing the miss.

Give the judge the evidence the failure mode needs. A citation judge needs the cited document, the asker’s class, and yesterday’s in-force rule. A judge that sees only the reply will grade the sound of the sentence.

Criteria drift is why the judge prompt is written after traces are read. People discover what they mean by “correct” while they grade. A rubric frozen before that reading will miss the miss that matters.

Cost and residency still apply. A judge on every turn can be expensive and still wrong. Assertions and traces are cheaper for invariants. Traces can hold identifiers, so evaluation stores follow the zone map. Hamel’s sensitive-data FAQ is the same rule: look at real traces when you are allowed to; otherwise use experts who may see them; redact before sharing.

### 6.9 Error analysis as the work

Hamel and Shreya’s claim is strong and useful: error analysis is the most important activity in evals, because it decides which evals to write. Teams skip it because dashboards feel more scientific. Generic helpfulness, coherence, and similarity scores rarely match the client’s failures. They can still be used as a flashlight to find traces worth reading. They are not the ship metric.

The procedure is qualitative research applied to traces. Open-code: write what went wrong, in ordinary language. Axial-code: group the notes into families. Count. Look for a slice. Only then choose a change. Start with the first failure in a trace when upstream errors cause downstream ones. Keep names stable so Day 5 can say which family moved.

The course constrains the taxonomy to four families. That constraint is a gift if the names stay tied to evidence, and a trap if the student pastes the names onto rows without reading. The lecture should teach the evidence questions and then stop.

Error analysis also produces the next eval. A named failure with a trace pointer can become an assertion, a regression, or a calibrated judge. An unnamed pile of weak answers produces a prompt rewrite that moves one family and breaks another.

### 6.10 Four families, four repairs, one diagnostic order

Teach the families until a practitioner can assign them from a trace. Use this order, because earlier questions change the later ones.

**First: was the asserted fact on file?** If the reply cites a clause that is not on file, the family is hallucination. NIST’s word is confabulation: confidently stated false content. The repair is grounding and abstention. Retrieve, cite, or refuse. A longer prompt that asks the model to “be accurate” is not the repair.

**Second: is the cited document the in-force document this asker may see?** Yesterday’s rule is the definition. A draft, a superseded page used for new work, an unauthorized circular, a staff page shown to a patient, or a span from the wrong version can all be retrieval failures under that rule. An in-flight referral keeps the version it started on. The repair is the retrieval path: filter, bind, cite, sync. Jason Liu’s inventory-versus-capability split helps the later repair: sometimes the document was never in the store; sometimes it was in the store and the path did not surface it. Either way, the course name is retrieval failure when the citation is not the in-force document the asker may see.

**Third: were the needed documents, calendar, and preferences available, and did the path still apply the wrong rule?** If yes, the family is a reasoning gap. A Friday offer, when the published calendar does not count Friday as a working day, is the released example. The same family covers a recorded preference the path ignored, when the preference was available. The repair is the rule the path applies. This is not a missing document.

**Fourth: did the journey skip a required step or enter a forbidden state?** A booked slot with no approval is a workflow miss. Week 1 already required approval before a booking takes effect. When the path itself allows the write, the miss is a design bug. Prompt wording is not the control. The repair is the path.

Confusion cases to teach without Al-Waha rows:

- A confident wrong citation is not automatically a hallucination. Confidence is not the family. Ask whether the cited document is in force for this asker.
- A missing document is not a reasoning gap. A reasoning gap requires that the needed rule was available.
- A skipped approval is not repaired by asking the model to remember the policy.
- A retrieval miss and a hallucination can appear in one reply. Name the first failure the evidence supports, and do not collapse both into “the answer was wrong.”
- A helpfulness judge can pass all four families if it grades tone.

Public RAG metrics can be mentioned as background and then set aside. Faithfulness asks whether the answer is supported by retrieved context. Context relevance asks whether retrieval returned useful passages. Those metrics help a later repair. They do not replace the course names, and they do not replace yesterday’s in-force and audience rule. A span can be faithful to a retrieved staff page and still be a retrieval failure for a patient.

### 6.11 A/B tests sit after the harness

An A/B test compares two live wordings or two live policies on a metric named before the second count is read. It does not diagnose a broken approval path. It does not replace a held-out harness. It does not start before the team can score the current system.

Miller’s peeking result is the professional warning: if you stop when a dashboard first looks significant, the reported significance is no longer the significance you think you have. Kohavi’s practice is the same: pre-register the metric, the sample, and the runtime. A second count that was not named in advance is not the metric.

The lecture already parks a wording experiment and refuses to declare a winner. Keep that refusal. Teach why containment can rise while honesty falls: an agent that keeps a customer in a conversation that should have gone to a human can look contained. The metric named before the count is the one that counts.

Day 5’s second measured run is a different object from A/B. It remeasures the same held-out slice after one change. Do not collapse those two ideas.

### 6.12 Forecast evaluation is still evaluation

A session plan that copies last year’s months is a forecast. Hyndman’s seasonal naive baseline copies the last observed value from the same season. Week 1 already compared that line with a mean. A campaign notice that says later demand is not last year’s month is a distribution change. Scoring the fit window, or copying the fit window into the later window, ignores the notice.

The eval habit is the same as for language: name the window the decision uses, read the later window from the demand file, and do not copy visit counts onto a page from memory. A campaign is a reason a baseline can fail. The draft says so without printing the counts.

### 6.13 Workshop discipline and the value model

A workshop is a structured conversation with named seats. It is a discovery instrument. Discovery is under load today because a room will try to turn wishes into the plan.

NN/g’s dot-voting page is the right public description of the ranking method. Each person gets a limited number of tokens and places them on alternatives. The output is a heat map of preference. The method is useful for narrowing a long list and for hearing quieter seats. It has known weaknesses: persuaded voting, split votes, and group voting. Even a well-run vote measures preference in the room.

A value model is the decision object the vote cannot replace. It states:

- the outcome that matters;
- the harm of a wrong answer;
- the constraints that cannot be traded, including documents in force and clinical ownership of urgency;
- the evidence that would change the ranking;
- the owner of any blocked decision.

Course frames already supply those pieces. A leader’s wish is a claim. A document in force beats a wish. A clinician owns urgency. The assistant does not triage, diagnose, or advise on care. WHO’s autonomy principle is the public form of that last constraint: humans remain in control of medical decisions.

Workshop notes record who sat, what each seat said, which sentences are claims, which sentences are facts already in files and traces, which ranking method was used, and the sentence that the vote is not the value model. Quotations stay quotations. A wish is recorded as a wish. Triage stays out of scope. The lecture does not write the notes.

A product manager who copies the first-ranked wish into the plan has skipped discovery. A facilitator who omits a seat has broken the record. A note that invents a quotation has left the evidence.

### 6.14 What a draft benchmark is for

The catalog bar is already in the chapter. A later revision should make the draft look like a decision document a steering reader can rerun:

- question and decision rule, written before results;
- system under test, including retrieval, tools, calendar, and approval gates;
- data and splits, including the statement that labels stay on the grading service;
- protocol;
- results with slices and sample sizes, once scored;
- named failures with evidence and trace pointers;
- metrics against budgets read from the client’s files;
- judge status: unused, calibrated, or withdrawn;
- limitations, including that no change has yet been remeasured;
- date of the next run.

The draft does not claim improvement. The second measured run waits until Day 5, after a change has actually been made. “Looks better” is not a remeasure.

### 6.15 NIST Measure as the governance wrapper

NIST AI RMF treats measurement as a governed activity. The method, the data, the slices, the uncertainty, and the limits have to be stated. MEASURE 2.3 asks for measurement in conditions similar to deployment. MEASURE 2.5 asks for validity, reliability, and documented limits of generalizability. MEASURE 2.11 asks for fairness evaluation, which in this course later appears as sliced measurement. NIST AI 600-1 asks organizations to verify citations, set thresholds, and refuse to extrapolate from anecdotal looks.

An uncalibrated judge fails that test. An average that hides a slice fails that test. A vibe check fails that test. The lecture can say so in two sentences and then return to the day’s instruments.

### 6.16 Clinical constraint under evaluation pressure

Evaluation pressure often arrives as speed. A workshop ranks urgency scoring first because it sounds like throughput. A vendor offers a bot that “handles triage.” A containment metric rewards keeping the conversation. None of those pressures moves the constraint. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care. The lecture gives no care protocol.

A benchmark that scores a triage feature the engagement has refused has changed the decision rule. A workshop note that puts triage in scope because a seat asked for speed has copied a wish into the plan.

### 6.17 What Day 5 inherits

Day 5 changes one thing and remeasures on the same held-out slice. That loop only works if Day 4 left stable failure names, a frozen decision rule, a held-out protocol, and a draft that did not already claim improvement. A Day 4 report that prints a trophy average, omits the slices, and treats the workshop vote as the plan leaves Day 5 with nothing honest to remeasure.

The next morning’s lecture already says this. Day 4’s job is to make the inheritance real.

---

## 7. Revision priorities for a later edit

Do these in order. This research pass does not edit.

1. **Keep spoiler discipline exactly as it is.** No log-to-family mapping, no scores, no visit counts, no calibration items, no document identities, no workshop notes.
2. **Deepen Section 7** on judges, Wilson intervals, error analysis, slices, and the four-family diagnostic order. Replace thin paragraphs. Stay at or under 6,500 words.
3. **Add URLs** to further reading. Summarize. Do not paste.
4. **Teach model benchmark versus product eval** in Section 2 or Section 7.
5. **Teach the value model as an object**, not only as a refusal slogan.
6. **Leave glossary and sources for a book-level pass.** Add eval terms and primary URLs there later.
7. **Do not expand the chapter into the lab.** Commands, file replacements, and check strings stay in the Student_Copy.
8. **Do not raise the writing-standard cap** unless the book owner changes `00-writing-standard.md`. Depth has to fit the band.

---

## 8. Instructor lecture notes (supportive ideas only)

A twenty-to-thirty-minute lecture from this chapter can stay on six beats:

1. Northline’s average hid the approval path.
2. Write the decision rule, name the system under test, keep the held-out labels with the grader.
3. Assert what code can check. Read the trace. Park A/B.
4. Report slices. An empty slice is not a zero. A thin slice needs an interval when the later path asks for one.
5. Calibrate the judge. Fluency is not the label. Read the failures. Name the family from evidence.
6. Record the workshop. A vote is not a value model. Triage stays out of scope. The draft waits for Day 5.

Do not walk the lab. Do not announce which log is which family. Do not print scores.

---

## 9. What this plan refuses

This plan does not edit `Lecture Notes/Week 03/Day 04.md` or any other file. It does not open a path for students into `Solution_Copy`. It does not print Al-Waha scores, visit counts, calibration items, document identities, or log-to-family assignments. It does not write the workshop notes. It does not claim that the current chapter is unfinished as a pre-lab reading. It claims that the chapter is a sound 7.2, and that professional depth on the day’s instruments is the remaining work.

The morning’s skill is still the skill the chapter already names: measure the failures the average hides, name them from evidence, keep the workshop on that evidence, and leave the second measured run until the change exists.
