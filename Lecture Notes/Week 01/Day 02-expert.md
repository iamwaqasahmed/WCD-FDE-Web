# Week 1 Day 02 expert companion — Measure, score, and defend the smallest approach

Read the morning chapter first: [Week 1 Day 02](<Day 02.md>). This companion is the optional companion. It works classification arithmetic on invented Wadiyan counts, compares precision-recall with ROC, scores a forecast-error zoo with invented MASE and pinball, works OpenAI's context-versus-behavior matrix, prices a SQL path against a token path without freezing a rate, and holds the full leakage checklist beside REFORMS, TRIPOD+AI, and PROBAST+AI. It then teaches BM25 mechanics and 2024–2026 evaluation practice.

The companion stays student-safe. It does not assign families to the rehearsal client's nine problems. It does not print that client's wait figures, prices, or scores. Lab steps stay in the matching simulation morning. Al-Waha answers stay in the day's files.

Wadiyan remains the invented municipal permit desk. Every count, error, and ranking below is invented for this parallel case.

## 1. Classification arithmetic on invented Wadiyan counts

The morning named the attendance lines as accuracy and added miss-recall. This section shows the counts that produce those rates, so a later reader can recompute them.

The invented person-split scoring set holds 200 applicants. Of those, 128 attended and 72 missed. The positive class is a miss, because that is the harm the desk cares about. Majority class is attend, at 128 / 200 = 0.64.

A **confusion matrix** is the four-count table behind every later score.

| Rule | True miss, flagged | True miss, called attend | True attend, flagged | True attend, left alone |
| --- | --- | --- | --- | --- |
| Dummy majority: always predict attend | 0 | 72 | 0 | 128 |
| One-feature heuristic, person split | 42 | 30 | 88 | 40 |

**Dummy majority.** Accuracy = (0 + 128) / 200 = 0.64. Miss-recall = 0 / 72 = 0.00. Miss-precision is undefined, because the dummy never predicts a miss; some libraries print 0. F1 is 0, because recall is 0. The morning's dummy accuracy 0.64 and dummy miss-recall 0.00 are these rates.

**One-feature heuristic, person split.** The rule flags a miss when the applicant already has at least one earlier miss. Accuracy = (42 + 40) / 200 = 0.41. Miss-recall = 42 / 72 = 0.583, reported as 0.58. Miss-precision = 42 / (42 + 88) = 0.323. F1 = 2 × 0.323 × 0.583 / (0.323 + 0.583) = 0.416. The morning's person-split accuracy 0.41 and miss-recall 0.58 are these rates. The heuristic catches some misses and still loses to dummy accuracy, because it flags 88 applicants who attended.

**Row split, leaking comparison.** The morning printed row-split accuracy 0.81. That line is a leaking comparison. It is named here as accuracy so the two splits stay comparable. It does not enter the memo.

Read the four rates as desk decisions. Dummy accuracy 0.64 looks calm and catches no miss. Heuristic recall 0.58 catches 42 of 72 misses and also flags 88 attends. A reminder desk that can absorb 88 extra calls might still prefer the heuristic's recall. A desk that cannot absorb those calls needs a later model that raises recall without flooding precision. Either way, accuracy alone hid the choice.

A later model on the same invented person split might print accuracy 0.71, miss-recall 0.64, miss-precision 0.58, and F1 0.61. Those invented rates beat dummy accuracy and heuristic recall. They still have to clear the eight-question leakage checklist, the label rule, and the cost and ownership gates. A score is a measurement only after those checks pass.

Yan’s public eval note is the classroom form of this reading: accuracy is too coarse, and a useful report splits recall and precision. Print dummy majority on the same split. A heavier classifier that cannot beat dummy accuracy 0.64, and that cannot raise miss-recall above 0.58 without flooding the desk, has not earned a ship claim.

Specificity, the share of attends left alone, is 128 / 128 = 1.00 for the dummy and 40 / 128 = 0.313 for the heuristic. Specificity is the complement of the false-positive rate. It belongs in the notes when a clerk asks how many good applicants the rule will bother.

## 2. Precision-recall versus ROC

A classifier that emits a score, rather than a hard class, can be graded across thresholds. Two curves do that grading. They answer different questions.

A **ROC curve** plots true-positive rate against false-positive rate as the threshold moves. True-positive rate is recall. False-positive rate is false positives divided by actual negatives. **ROC-AUC** is the area under that curve. A coin-flip ranker sits near 0.5. A perfect ranker sits at 1.0.

A **precision-recall curve** plots precision against recall as the threshold moves. **PR-AUC** is the area under that curve. A random ranker sits near the prevalence of the positive class. On the invented Wadiyan scoring set that prevalence is 72 / 200 = 0.36. A perfect ranker sits at 1.0.

The two curves diverge when classes are uneven. False-positive rate uses the large attend class in the denominator. A rule can add many false alarms and still move false-positive rate only a little, so ROC-AUC can look calm. Precision uses predicted misses in the denominator. The same false alarms drop precision sharply. On an uneven miss file, PR-AUC and the precision-recall curve are the more honest pictures of the desk's burden.

Work a threshold on the invented heuristic scores. Suppose the one-feature rule is the hard threshold already scored above: recall 0.58, precision 0.32, false-positive rate 88 / 128 = 0.69. A stricter threshold that flags only applicants with two earlier misses might print recall 0.31, precision 0.55, false-positive rate 0.22. ROC would show the drop in false-positive rate. Precision-recall would show the rise in precision and the fall in recall. The desk chooses the threshold from the harm of a missed inspection and the cost of an extra call. The curve does not choose for the desk.

Saito and Rehmsmeier's 2015 PLOS ONE note is the public warning: on imbalanced data, precision-recall plots are more informative than ROC plots, because ROC can look optimistic when negatives dominate. Yan repeats the operational habit: report recall and precision, and use PR-AUC when the model emits scores. ROC-AUC remains useful when both classes matter equally and the question is ranking quality across thresholds. This morning's attendance job is a miss-detection job. Prefer precision-recall.

A dummy majority has no ranking. Its ROC-AUC is 0.5 if a library is forced to score it. Its PR baseline is the miss prevalence, 0.36. A later model whose PR-AUC sits near 0.36 has not beaten the dummy on the class the desk cares about.

## 3. Forecast error zoo, with invented MASE and pinball

The morning kept MAE as the forecast decision on the invented Wadiyan volumes. Train on 2024 and 2025. Score 2026. Seasonal naive MAE is 1.7 inspections. Mean MAE is 16.5. Last-value naive MAE is 18.7. This section places those lines in a zoo and adds scaled and quantile errors.

**MAE** stays in inspections. Seasonal naive absolute errors on 2026 are 1, 2, 1, 3, 2, 2, 2, 1, 1, 2, 2, 1. Their sum is 20. MAE = 20 / 12 = 1.667, reported as 1.7.

**RMSE**, root mean squared error, squares the errors, averages, and takes the square root. Seasonal naive squared errors sum to 38. MSE = 38 / 12 = 3.167. RMSE = 1.78. RMSE punishes a large miss more than MAE. On this series the two sit close, because no 2026 month is a wild miss under seasonal naive. RMSE binds when a single large miss is the harm, such as a month the plan cannot staff.

**MAPE** divides each absolute error by the observed 2026 count. Seasonal naive MAPE on this invented year is about 2.5 percent. The percent looks tidy. It is still a poor default. A closed month with zero inspections makes MAPE undefined. A near-zero month makes one error dominate. MAPE also penalizes over-forecasts and under-forecasts unequally. Hyndman and Athanasopoulos prefer MAE on one series and MASE when a scaled comparison is required.

**MASE** scales each forecast error by the in-sample MAE of a naive rival. For this monthly series the scaling rival is seasonal naive on the training window. The 2025-versus-2024 absolute errors are 2, 1, 3, 2, 3, 2, 3, 2, 2, 2, 2, 2. Their sum is 26. In-sample seasonal naive MAE = 26 / 12 = 2.167.

Seasonal naive test MAE 1.667 / 2.167 = 0.77. Mean test MAE 16.5 / 2.167 = 7.61. Last-value naive test MAE 18.7 / 2.167 = 8.63. A MASE below 1 means the forecast beat the in-sample seasonal naive rival. Seasonal naive on 2026 did so, because 2026 sat slightly closer to 2025 than 2025 sat to 2024. Mean and last-value naive did not. MASE binds when the board wants a scale-free sentence, or when two series with different units must be compared. On this one inspection series, MAE remains the morning decision number. MASE is the companion check.

**Pinball**, also called quantile score, grades a quantile forecast. Hyndman's textbook form uses a factor of 2. For probability `p`, if the observation is below the forecast the score is `2(1 − p)(forecast − observation)`; if the observation is at or above the forecast the score is `2p(observation − forecast)`. Many libraries omit the 2. This companion uses Hyndman's form and says so.

Invent a 0.90 quantile forecast for May 2026, because a planner who staffs to a busy-month cover level cares about the high quantile. Observed May 2026 is 96. Seasonal naive point forecast is 94.

- Candidate A forecasts the 0.90 quantile as 98. Observation 96 is below 98. Pinball = 2 × 0.10 × (98 − 96) = 0.40.
- Candidate B forecasts the 0.90 quantile as 110. Observation 96 is below 110. Pinball = 2 × 0.10 × (110 − 96) = 2.80.
- Candidate C forecasts the 0.90 quantile as 90. Observation 96 is above 90. Pinball = 2 × 0.90 × (96 − 90) = 10.80.

Under-forecasting a high quantile is penalized more heavily than over-forecasting it. Candidate C looks closer on a point MAE and still fails the cover-level decision. Pinball binds when the desk staffs or plans to a quantile. A point MAE cannot grade that decision.

At `p = 0.5`, pinball matches absolute error, up to the factor of 2. A median forecast can be graded with MAE. A 0.90 staffing forecast cannot.

**Rolling origin, kept in view.** Hyndman's time-series cross-validation moves the forecast origin forward. A first origin trains on 2024 and scores 2025. A second origin trains on 2024–2025 and scores 2026. Each training window uses only earlier months. The morning used one later window, which is enough to choose a family. A later forecast build should roll the origin, because one lucky year can hide a seasonal break.

Mean absolute errors on the invented 2026 window still decide this morning: seasonal 1.7 beats mean 16.5 and last-value 18.7. The zoo exists so a later reader can see why MAE was chosen, when MASE or pinball would bind, and why MAPE stayed off the decision.

## 4. OpenAI context-versus-behavior matrix, worked

OpenAI's public accuracy guide frames leftover language-model work as two axes. The **context** axis covers missing knowledge, stale knowledge, and private documents the weights do not hold. The **behavior** axis covers inconsistent format, tone, style, and instruction-following. Start with a prompt and an evaluation set. Diagnose leftover failures. Pull the lever the failures name. The levers stack when both failures remain.

Work four invented Wadiyan failures.

**Failure A. Hours question, circular absent.** An applicant asks for neighborhood-office hours in the construction season. The prompt holds no circular. The model invents last year's hours. Axis: context. Lever: retrieve the in-force page, starting with BM25, and cite it. Fine-tuning last year's hours into weights would store a changing fact.

**Failure B. Hours question, circular present, form wrong.** The in-force page is in the prompt. The model answers with a paragraph that omits the Friday close the circular names, and it writes the hours as a story. Axis: behavior, with a possible remaining context gap if the circular was truncated. Lever: clearer instructions, a schema for office, day, open, and close, and examples of the required form. Retrieval of a second circular would add noise if the first page already held the fact.

**Failure C. Status question.** An applicant asks where application 1842 stands. The model writes a fluent status from memory. Axis: neither leftover language-model axis is the first diagnosis. The fact lives in a live record. The family is a tool call. OpenAI's agent guide still binds: keep the deterministic path.

**Failure D. District return.** An application names "the old souk quarter." The cadastral circular uses official district names. Axis: context for the circular, and extraction for the named field. Lever: extract the written district, retrieve the rule in force, and return the file with a citation. Fine-tuning the cadastral list into weights would freeze a circular that can change.

OpenAI's Icelandic correction case is the public illustration of a behavior problem: few-shot examples raised the score, and later retrieval after fine-tuning lowered it, because extra context added noise to a task the model had already learned. Use that illustration as a warning. Diagnose the leftover failure before stacking levers.

Huyen maps the same split in course language: retrieval for facts that change; fine-tuning for leftover form or behavior. Week 3 teaches adaptation. This morning names the axis.

## 5. SQL versus tokens, without frozen prices

When a fact lives in a table, compare a SQL path with a token path after the family is named. Freeze no vendor brochure price. Rates change. Residency can close a public rate.

The method has six steps.

1. Name the fact and the system of record. On Wadiyan status, the fact is the live state of a named application. The system of record is the application register.
2. Write the SQL path: one query, one deterministic row, one reply that matches the row.
3. Write the token path: the instruction, the question, any schema or retrieved rows, and the reply. Count input tokens and output tokens from a tokenizer, or from a conservative estimate the client accepts.
4. Read today's rates from the client's current sheet: input rate `r_in`, output rate `r_out`, and any local-versus-public split the residency rule requires. Leave last quarter's brochure out of the memo.
5. Token cost = `(input tokens × r_in) + (output tokens × r_out)`, plus latency and the copies the prompt creates in logs and traces. SQL cost is the query path the database team already runs, plus clerk time if a person still confirms.
6. Choose the cheaper allowed path that still meets the correctness gate. A token path that restates a table fact still loses on family, even when the token product looks small.

Work an invented comparison with symbols only. Suppose a status turn would send 800 input tokens and 120 output tokens. Token cost = `800 r_in + 120 r_out`. The SQL path returns one status field. If `r_in` and `r_out` later fall, the family stays a tool call, because the fact still lives in the register. If residency closes the public model, the token path is outside the candidate set even when its brochure rate is lower.

A price sheet that arrives with the figures is optional context this morning. Family choice stays with the decision procedure. Cost is a later gate, after the baseline is beaten.

Two further copies belong in the token count. The prompt is one copy. Logs, traces, and vendor telemetry are further copies. A status turn that sends applicant identity to a public model fails residency even if the token product is small. Count tokens only on a path residency allows. A local path uses the local rate from today's sheet. An external path uses the external rate, and only for content the client has classed as public.

Hours questions are a different cost shape. The fact lives in a changing circular. A SQL path cannot return this season's hours unless a structured hours table exists. The retrieval path still counts tokens, because the model phrases the cited page. The first cost question remains family: retrieve and cite, starting with BM25, rather than store the hours in weights.

## 6. Full leakage checklist, REFORMS, TRIPOD+AI, and PROBAST+AI

### Eight-question leakage checklist

Run this checklist before any classical score enters a memo. Each question maps to Kapoor and Narayanan.

1. **Held-out set.** Is there a scoring set the model never trained on? Same rows for training and scoring is L1.1.
2. **Training-only preprocessing.** Were imputation, scaling, resampling, and vocabulary fit on training rows only? Full-file fitting is L1.2.
3. **Training-only feature selection.** Were features chosen on training rows only? Full-file selection is L1.3.
4. **Duplicates.** Does any identity, application, or copied row sit on both sides? L1.4.
5. **Grouping.** If the unit is a person, applicant, or vessel, is that identity entirely in or entirely out? L3.2.
6. **Feature legitimacy.** Would every feature exist, in this form, at prediction time? A post-outcome column is L2. Kaufman, Rosset, and Perlich: illegitimate target information.
7. **Time order.** If the claim is about a future event or count, are scoring rows later than training rows? L3.1. Google Rule 33.
8. **Hard cases.** Do scoring rows include the other sites, seasons, and hard cases the desk will see? L3.3.

On the invented Wadiyan attendance sample, the row-split accuracy 0.81 fails questions 5 and often 4. The person-split accuracy 0.41 is the honest line. A column filled after the inspection that repeats whether the applicant came fails question 6.

### REFORMS

REFORMS, published in *Science Advances* in 2024 by Kapoor, Narayanan, and colleagues, is a 32-item reporting checklist in eight modules: study goals; computational reproducibility; data quality; data preprocessing; modeling; data leakage; metrics and uncertainty; generalizability and limitations. This morning uses it as a desk habit, not as a paper appendix.

Module 3 asks for the outcome definition, class frequencies, and missingness. Module 4 asks for every transformation from raw file to model file, and warns that data-dependent transforms belong inside splits. Module 6 is the leakage module: preprocessing and modeling use training information only; dependencies and duplicates stay inside one partition; every feature is legitimate. Module 7 asks that the metric used to select the model be suitable for the task. Accuracy alone on an uneven miss file fails that suitability question.

### TRIPOD+AI

TRIPOD+AI, BMJ 2024, is a reporting statement for clinical prediction models that use regression or machine learning. This companion uses it operationally. It is not a care protocol. A clinician assigns urgency. These notes give no care advice.

Operational items for this morning:

- **Item 9b, predictor timing.** Define each predictor, including how and when it was measured. Predictors should be measured before or at the time the model is intended to be used.
- **Item 12a, partition and leakage.** Describe how data were partitioned. Confirm that leakage did not cross the partitions, including leakage of individuals when one person contributes several rows.
- **Item 11, missing data.** Describe missing-data handling. Imputation fitted across train and test leaks.
- **Item 8, outcome.** Define the outcome and how it was assessed. This is the label rule in reporting language.

On a permit desk the same items apply with applicant as the unit. On a health-cluster desk the unit is the person. Roberts et al. and RSNA CLAIM Item 20 already required patient-level disjoint partitions.

### PROBAST+AI

PROBAST+AI, BMJ 2025, assesses quality, risk of bias, and applicability of prediction models that use regression or AI methods. It has two parts. Model development is assessed for quality and applicability, with 16 signalling questions. Model evaluation is assessed for risk of bias and applicability, with 18 signalling questions. Both parts use four domains: participants and data sources, predictors, outcome, and analysis.

Use the domains as operational questions. Participants: does the scoring set match the people the desk will see? Predictors: were they defined, timed, and available at decision time? Outcome: was the label defined and assessed without leaking the predictors? Analysis: was the split honest, was the metric suitable, and were participants kept from overlapping train and evaluation? Applicability asks whether the model matches the intended use. A leaking Wadiyan row split fails the analysis domain even if the participants look right.

PROBAST+AI separates development quality from evaluation bias. A model can be carefully fitted and still be scored on a leaking split. The morning's rule stands: a lower honest score beats a higher leaking score.

Work the invented Wadiyan attendance file through the three reporting tools. REFORMS module 3: 200 scored applicants, 72 misses, label defined as a missed inspection on the booked date. REFORMS module 6: person split, training-only preprocessing, post-outcome attendance column left unread. TRIPOD+AI 12a: partition by applicant; no applicant on both sides. TRIPOD+AI 9b: earlier-miss count exists before the inspection date. PROBAST+AI analysis: the row-split 0.81 is a biased evaluation; the person-split 0.41 is the evaluation the memo may use. Participants domain: first-time applicants stay visible as a slice if the file allows. Outcome domain: two clerks who start the miss clock at different hours fail the label rule before any model is fitted.

These tools do not choose the family. They decide whether a classical score is honest enough to enter the memo. A blocked person-owned decision never reaches them. A query never needs them. They bind when a score from labeled columns is the candidate family.

## 7. BM25 mechanics

BM25 ranks documents by shared terms. Robertson and Zaragoza's 2009 review is the public statement. The scoring form used in public implementations is:

`score(D, Q) = Σ IDF(t) × [tf × (k1 + 1)] / [tf + k1 × (1 − b + b × dl / avdl)]`

**IDF**, inverse document frequency, is high when few documents contain the term. A circular code that appears on one page is a strong hit. A common word is a weak hit. A usual IDF form is `log((N − df + 0.5) / (df + 0.5))`, where `N` is the document count and `df` is the number of documents that contain the term.

**tf** is term frequency in the document. The factor `k1` controls saturation. Typical public values sit between 1.2 and 2.0. As `tf` grows, the term's contribution approaches a ceiling. The second "inspection" adds less than the first.

**b** controls length normalization. Typical public value is about 0.75. `dl` is document length. `avdl` is average document length. `b = 0` turns length normalization off. `b = 1` scales fully by relative length.

Work an invented Wadiyan lookup. Query: `Ramadan hours neighborhood office`. Document A is a two-page circular that uses "hours" twelve times and never names the neighborhood office. Document B is a short notice that names "neighborhood office" and "Ramadan hours" once each. BM25 prefers B, because the rare office name and the season phrase weigh more than repeated common words, and because B is not rewarded for length. A dense embedding might rank a paraphrased staff note above B. Hybrid fusion belongs to Week 3 Day 03. This morning's start is BM25, an in-force filter, and a citation.

A hyphenated code such as `WD-CIRC-2026-04` should be kept as one token if the desk searches by circular identity. Splitting the code into fragments weakens the lexical hit that BM25 is good at.

A numeric sketch, with invented collection statistics, shows the weights. Suppose the store holds 400 notices. The term "hours" appears in 180 notices. The term "neighborhood" appears in 12. IDF is higher for "neighborhood." Document B contains each query term once and is near average length. Document A contains "hours" twelve times and is twice average length. Saturation keeps A's extra "hours" from dominating. Length normalization keeps A's extra pages from dominating. B ranks first. The in-force filter then decides whether B may be cited. A superseded hours page can rank high and still fail citation.

BM25 scores are unbounded and query-dependent. Cosine scores live on another scale. Adding the two raw scores is a later hybrid mistake. Week 3 Day 03 teaches rank fusion. This morning stops at lexical ranking, an in-force keep, and a citation.

## 8. Evaluation practice, 2024–2026

This morning's baselines are already a product measurement of the current desk. Later evaluation days will score a built path. The 2024–2026 public practice that binds now is smaller.

**Look at the traces.** Hamel Husain and Shreya Shankar treat error analysis as the work. Read real failures before trusting a generic score. A minimum viable setup starts with a handful of examples, a decision rule, and a look at what failed.

**Product eval versus model benchmark.** A leaderboard score can help choose a starting model. It leaves this desk's tools, documents, and clocks unscored. Hamel's FAQ states the split. This morning's dummy, keyword, closed-list, and seasonal lines are product measurements.

**Task-specific metrics.** Yan: classification and extraction are scored with counts that match the task. Accuracy is too coarse. Use precision and recall. Prefer assertions where the task allows them.

**Binary labels.** Hamel prefers pass or fail over a 1–5 scale for many product checks. A status reply either matches the tool result or it does not. A citation either names the in-force page or it does not.

**OpenAI evaluation practice.** Task-specific tests, human calibration, and, for agents, grading of tool use and the state of the world. A fluent status sentence is not the grade. The register row is the grade.

**Anthropic, January 2026.** An eval has a task, trials, a grader, a transcript, and an outcome. The outcome is the state of the world. A booking agent that says the flight is booked is graded on whether the reservation exists. The same habit applies to a permit status: the reply is graded against the live record.

**Huyen.** Keep human evaluation. An automatic judge left uncalibrated is not evidence. Start simple. Skip generative AI when a cheaper method holds the job.

**Ng.** Labels are data. Inconsistent marking makes a later eval measure the disagreement.

Week 3 Day 04 will add slices, judges, and intervals. Today the habit is: name the metric, print the dummy, keep the honest split, look at the failures, and refuse a generic score that cannot answer the desk's question.

A 2024–2026 eval that this morning can already run is a four-line product check on Wadiyan hours. Task: answer with the in-force hours for the named office and date. Grader: the cited page is in force, the office matches, and the hours match the page. Outcome: the applicant received those hours. A fluent paragraph with no citation fails. A citation to last year's circular fails. A vendor containment percent does not enter this check. Containment is a handling share. The product eval asks whether the hours were right and cited.

Hamel's ladder still orders the work. Unit assertions first, where the task allows them. Trace review next. A later A/B test waits until a path exists to show users. This morning has no assistant to A/B. It has baselines, labels, splits, and a memo. Those are the evals that choose the family.

## 9. Companion review questions

1. Recompute dummy accuracy, miss-recall, precision, and F1 from the invented 200-applicant table. Why is dummy F1 zero?
2. Why can ROC-AUC look calm on an uneven miss file while precision-recall shows the desk's burden?
3. Compute seasonal naive MASE from the invented in-sample MAE 2.167 and test MAE 1.667. Why is MAE still the morning decision on this one series?
4. Score the three invented May 0.90 quantile forecasts with Hyndman's pinball form. Which candidate fails the cover-level decision?
5. Place the four invented Wadiyan failures on OpenAI's two axes, or say why a failure is not a language-model leftover.
6. Walk the six-step SQL-versus-token method without naming a frozen rate.
7. Recite the eight leakage questions, and name the REFORMS module that owns leakage.
8. Which TRIPOD+AI items cover partition, leakage, and predictor timing? Which PROBAST+AI domains would a leaking row split fail?
9. In the BM25 formula, what do `k1` and `b` each control? Why does a rare office name beat a repeated common word?
10. What is the difference between a model benchmark and a product eval, and why does a status reply get graded on the register row?

## 10. Further reading

Summaries only. Open the page for the primary statement.

**Morning chapter.** [Week 1 Day 02](<Day 02.md>). Metric, baseline, family, Wadiyan worked example, Al-Waha questions.

**OpenAI, Optimizing LLM accuracy.** Context axis and behavior axis. https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy

**Hamel Husain and Shreya Shankar, AI evals FAQ.** Product evals, traces, binary checks. https://hamel.dev/blog/posts/evals-faq/

**Eugene Yan, task-specific LLM evals.** Precision, recall, ROC, precision-recall. https://eugeneyan.com/writing/evals/

**Saito and Rehmsmeier, PLOS ONE 2015.** Precision-recall on imbalanced data. https://doi.org/10.1371/journal.pone.0118432

**Andrew Ng, data-centric AI.** Consistent labels. https://www.deeplearning.ai/the-batch/data-centric-ai-development-part-2-a-critical-shift-in-perspective

**Hyndman and Athanasopoulos, *FPP3*.** MAE, RMSE, MAPE, MASE, pinball. https://otexts.com/fpp3/accuracy.html

**Kapoor and Narayanan, leakage taxonomy.** https://arxiv.org/abs/2207.07048

**REFORMS, Science Advances 2024.** https://www.science.org/doi/10.1126/sciadv.adk3452 , checklist https://reforms.cs.princeton.edu/

**TRIPOD+AI, BMJ 2024.** https://www.bmj.com/content/385/bmj-2023-078378

**PROBAST+AI, BMJ 2025.** https://www.bmj.com/content/388/bmj-2024-082505

**Robertson and Zaragoza, BM25 and Beyond, 2009.** https://doi.org/10.1561/1500000019

**Anthropic, Demystifying evals for AI agents, 9 January 2026.** Task, trial, transcript, outcome. https://www.anthropic.com/research/demystifying-evals-for-ai-agents

**OpenAI evaluation best practices and agent evals.** https://developers.openai.com/api/docs/guides/evaluation-best-practices , https://developers.openai.com/api/docs/guides/agent-evals

**scikit-learn dummy classifier and grouped splits.** https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html , https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html

Healthcare language stays operational. A clinician assigns urgency. Course laws are fictional. Nothing here is legal advice. The lab remains the place where the rehearsal client's files are read and the families are chosen.
