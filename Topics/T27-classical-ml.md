# T27 — Classical machine learning for FDEs

This topic is about **classical machine learning as a table score**. The decision it trains is: when a score from labeled columns is the right family, what to refuse, and what evidence would change that choice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Classical machine learning**, in this library, is a score or a class produced from columns in a table, after a leakage-safe split and a consistent label. The course family word is `classical-ml`. A **table score** is that output: a number, a class, or a probability attached to one operational unit, such as a claim, a work order, a shipment, or a policy. The model maps features that exist at decision time to a label that history already recorded.

This topic trains one decision. When a named problem arrives, decide whether a table score is the right family. If it is, decide which features may be read, which split is honest, which leakage checks must pass, whether the numbers may be treated as probabilities, and whether the next act is evaluation and deployment of a known method. If it is not, refuse the table score.

**What to do.** Name the decision, the user, the harm of a wrong answer, the system of record, the label rule, the prediction moment, and the rival. Fit a simple model on a leakage-safe split. Score it against the dummy and the one-feature heuristic. Calibrate if the desk will read the number as a probability. Deploy a path the client can rerun, with the same features at serving time that the training pipeline used.

**What to refuse.** Refuse a table score when a query, a rule, a workflow, a forecast, extraction, retrieval, a tool call, or a person already holds the decision. Refuse a leaking split. Refuse a column that would be absent at prediction time. Refuse a language model asked to invent a score from prose when the columns already exist. Refuse a new architecture whose only claim is novelty. Refuse an uncalibrated number shown to a clerk as a percent chance.

**What evidence would change the decision.** A written rule that already specifies the action. A workflow that prevents the harm. A label that two clerks fill by different clocks. A later file that shows the same identity on both sides of the split. A serving path that cannot fetch a feature the training table held. A desk that needs only a rank, so calibration can wait, or a desk that will act on the number as a probability, so calibration cannot wait. A measured leftover failure after a simple model has already beaten the rival.

**What a weak engineer does instead.** Treats every operational pain as a model-fitting contest. Starts from an algorithm name. Reports a high accuracy from a row split. Reads a post-outcome column. Fits preprocessing on the full file. Shows an uncalibrated score as a probability. Invents a network before scoring a known tabular method. Leaves no serving path, no fallback, and no owner.

A table score is a family inside the approach procedure taught in [T26](T26-approach-families.md). [T16](T16-baselines-measurement.md) supplies the metric, the baseline, and the split discipline this family depends on.

## 2. Why an FDE needs it

A forward deployed engineer sits with one client and owns a production outcome. Clients arrive with tables that already hold columns and, often, a historical outcome. The sponsor's sentence is frequently "use AI on this table." The professional question is narrower. Is the decision already specified? Does a person own it? Is the job a future count? Is the fact a live record? Only after those readings fail does a table score become a candidate.

The deployment gap on this family is rarely a missing algorithm. Public libraries already fit logistic regression, random forests, and gradient-boosted trees. Grinsztajn, Oyallon, and Varoquaux, in a 2022 NeurIPS benchmark of typical tabular data, found that tree-based models remained the stronger default on medium-sized tables. The FDE who invents a custom network for a claims table has usually skipped the label rule, the prediction moment, the split, the leakage checklist, the calibration check, the serving features, and the fallback.

Google's Rules of Machine Learning treat most of this work as engineering. Rule 1: launch without machine learning when a heuristic will do. Rule 2: design metrics first. Rule 4: keep the first model simple and get the infrastructure right. Rule 16: plan to launch and iterate. Rules 29 and 37: train on the features serving will hold, and measure the gap when training and serving disagree. Sculley and colleagues showed that model code is a small part of a live system.

An FDE who cannot make this decision will either send a labeled-column job to a language model, or fit a leaking split and ship a score Monday's desk cannot reproduce.

The client will also ask for a probability. "This claim is 80 percent likely to bounce" is a different object from "this claim ranks in the top tenth of today's intake." Niculescu-Mizil and Caruana showed that several strong classifiers, including boosted trees, can rank well and still emit distorted probabilities. Calibration is part of the family when the desk will read the number as a chance.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Decide when a table score is the right family, and name the cheaper family or the blocked owner when it is not.
2. Write a label rule, a prediction moment, and a feature list in which every feature would exist, in that form, at decision time.
3. Choose a split that holds out the unit the desk will see, including a group split when one identity contributes several rows, and a time split when the claim is about a later event.
4. Run the eight-question leakage checklist, and refuse a score that fails it even when the printed number looks strong.
5. Report dummy majority, a one-feature heuristic, accuracy, precision, recall, and F1 for the class the desk cares about, on the same honest split.
6. Separate ranking from probability, read a reliability picture, and calibrate when the desk will treat the number as a chance.
7. Keep the first model simple, reuse a known tabular method, and spend the remaining time on evaluation, serving features, fallback, and a path the client can rerun.
8. Produce a table-score note that a later engineer can defend without calling you.

## 4. Prerequisites

Read these topics first.

- [T16 — Baselines and measurement design](T16-baselines-measurement.md). A table score is a measurement only after the unit, the clock, the success event, the slice, and the rival are named. Dummy majority, the one-feature heuristic, and the current process are the rivals this family must beat. A leader's figure remains a claim.
- [T26 — Approach families and the smallest method that can work](T26-approach-families.md). Classical machine learning is one family in that procedure. A query, a rule, a workflow, a forecast, extraction, retrieval, a tool call, and a person-owned decision each close a different job. This topic assumes you can already refuse those jobs when they fit.

Helpful neighbors: [T07](T07-sql-messy-data.md), [T19](T19-systems-of-record.md), [T20](T20-data-quality-pipelines.md), [T23](T23-annotation-labels.md), [T47](T47-error-analysis.md), [T28](T28-forecasting.md), and [T66](T66-model-serving.md).

This topic leaves rehearsal-client family assignment, scores, and lab lines to the day's files. Course lookup is in section 14.

## 5. Mental model

Hold eight pictures.

**A table score is a family, and a late one.** Blocked, query, rule, workflow, forecast, extraction, retrieval, and tool call each close a different job. A table score opens when history holds a label, the desk must estimate that label for a new unit, and the supporting columns exist at the prediction moment.

**The prediction moment is a clock.** Every feature is timed against that clock. A column filled after the outcome is a description of the past, even when it sits in the same extract as the features. Kaufman, Rosset, and Perlich treat leakage as illegitimate target information. Ask of every column: would this value exist, in this form, when the desk must decide?

**The unit of the split is the unit of the decision.** A **row split** holds out rows. A **group split** holds out identities, such as a claimant, a policy, a vessel, or a person. If the same identity can appear on several rows, a row split can place that identity on both sides. The memo uses the group line. scikit-learn names the grouped splitter `GroupKFold`.

**A baseline is a rival, and a weak honest rival still counts.** Dummy majority, a one-feature heuristic, and the current clerk rule are the first rivals. A later model ships only if it beats those rivals on the same honest split, and still meets cost, latency, privacy, and ownership gates. A strong leaking line stays in the notes as a warning.

**A label is a data object.** Andrew Ng's data-centric writing treats the definition of the outcome as a first-class object. Two clerks who mark "returned" by different clocks have produced two labels under one column name. A score on those labels measures the disagreement as much as it measures the desk.

**A rank and a probability are different products.** A model can order today's claims from most likely to bounce to least likely, while the number 0.80 still fails to mean that about eight in ten such claims bounce. Calibration is the check that predicted chances match observed frequencies.

**The first model is a pipeline, and a simple one.** Google Rule 4: keep the first model simple and get the infrastructure right. Logistic regression is often the first fitted rival after the heuristic. A gradient-boosted tree is often the next known method on a mixed tabular file. The FDE evaluates those known methods, then deploys the one that clears the gate.

**Serving is part of the score.** A feature that exists in last year's extract and is missing at intake tomorrow is a training-serving skew. Google Rule 29: save the features used at serving time and reuse them at training time. The FDE's job is the path the desk will run on Monday.

The working loop is: name the decision and the owner; confirm the family; write the label and the prediction moment; list legitimate features; choose the split; run the leakage checklist; print the rivals; fit a simple model; score ranking and, if needed, calibration; set the threshold with the desk; deploy with the same features, a fallback, and an owner; remeasure on later data.

## 6. Decision rules

**Rule 1. Confirm the family before fitting.** Block a person-owned decision. Keep a query, a rule, a workflow, or a forecast when that family already holds the job. Open a table score only when history holds a label and the desk must estimate that label from columns that exist at decision time.

**Rule 2. Design the metric before the algorithm.** Name the unit, the clock, the success event, the slice, and the rival.

**Rule 3. Write the label rule before trusting a score.** Name the outcome, the marker, the clock, and the guideline. Repair disagreement before fitting.

**Rule 4. Time every feature against the prediction moment.** Leave unread any column that would be absent, or that would exist in a different form, when the desk must decide.

**Rule 5. Hold out the unit the desk will see.** Use a group split when one identity contributes several rows. Use a time split when the claim is about a later event.

**Rule 6. Run the eight-question leakage checklist before any classical score enters a memo.** A lower honest score beats a higher leaking score.

**Rule 7. Fit preprocessing, imputation, resampling, and feature selection on training identities only.**

**Rule 8. Print the dummy and the one-feature heuristic on the same split.** A heavier classifier ships only if it beats those rivals and still meets the other gates.

**Rule 9. Report accuracy beside precision, recall, and F1.** Dummy accuracy can look calm while recall of the harm class is zero.

**Rule 10. Separate rank from probability.** Ranking may be enough for a review queue. Calibrate when the desk will read the number as a chance or combine it with a cost.

**Rule 11. Fit the calibrator on a slice the classifier did not train on.**

**Rule 12. Keep the first model simple.** Heuristic, then a linear model, then a known tree ensemble if a measured gap remains.

**Rule 13. Evaluate and deploy more often than invent.** Spend the scarce hours on the label, the split, the leakage check, the serving features, the fallback, the threshold owner, and the remeasurement.

**Rule 14. Train on the features serving will hold.** Log serving features. Reuse the same transformation code. Measure training-serving skew.

**Rule 15. Name the threshold owner.** The desk chooses the operating point from the harm of a miss and the cost of a false alarm.

**Rule 16. Keep a fallback** to the heuristic or the current process.

**Rule 17. Keep identifying rows in the allowed zone.** A coding assistant may see a script. Protected rows stay in the sample file.

**Rule 18. Write the reopener.** A later file can change the family.

## 7. Foundations at working depth

### 7.1 When a table score is the right family

A table score is the right family when five conditions hold together.

The decision is an estimate of a historical outcome for a new unit. History holds a label under a writable rule. The supporting features exist at the prediction moment. A cheaper family cannot already clear the measured gate. The harm is named, and a person or a written rule still owns any reserved action. A score may rank files for a clerk. Coverage and clinical urgency stay with the named owner.

When those conditions fail, refuse the family. A live status is a tool call. A changing circular is retrieval. Two spellings of one claimant are a linkage rule. A monthly intake count is a forecast. A coverage grant is blocked. Join a table score to another family only when the problem needs both. Most problems take one family.

### 7.2 Supervised learning, in operational language

**Supervised learning** fits a mapping from input columns to a known output. The historical output is the **label**. The timed input columns are the **features**. The fitted mapping is the **model**.

**Classification** emits a class, or a score that can be thresholded into a class. Name the class the desk cares about before scoring. **Regression** emits a number; the rivals are a dummy mean or median and a one-feature heuristic. **Ranking** emits an order, which is enough for a review queue and incomplete when someone will treat 0.80 as an 80 percent chance. **Unsupervised** methods have no label and cannot stand in for a labeled desk decision.

Logistic regression, a decision tree, a random forest, and a gradient-boosted tree are known tabular methods. Start there. Deep tabular networks earn a trial after those methods have been scored honestly and still miss the gate.

### 7.3 Features

A **feature** is a column the model is allowed to read at the prediction moment. Build the list from that moment backward.

Use raw operational columns that already exist at intake. Compute counts and recencies only from earlier events: "prior returns in the last twelve months" is legitimate if the twelve months end at intake. Keep a missingness flag when a blank is informative, and fit imputation on training rows only. Fit categorical encodings on training identities, and name the rule for an unseen category at serving time.

Text columns are usually a different family until named fields have been extracted. Identifiers are keys for joining and for the split; they are usually poor features. Post-outcome columns stay unread: settlement amount, a return-reason code, adjuster notes after assessment, and a final status that repeats the label.

Write the feature list as a table: name, source system, event time, available at prediction moment, transformation, and missingness rule.

### 7.4 Labels

Write the label rule with examples of a positive, a negative, and the cases that are neither.

On a claims desk, "returned" needs a clock. Returned at first intake review is one label. Returned at any later assessment is another. A claim still open has no label yet. Open cases stay out of the training label. Mixing them into the negative class teaches the model that unfinished work is success.

Name who assigned the label. If two clerks disagree on a shared slice, the guideline is unfinished. Record the guideline version beside the extract. Class frequency belongs in the note. A slice that the desk cares about stays visible beside the average.

A consistent label on a modest table beats an inconsistent label on a larger table. Spend the first labeling hours on the rule.

### 7.5 Splits

A **split** divides historical units into a training set, used to fit, and a scoring set, used to estimate how the model will behave on units it has not seen. Some pipelines add a third slice for calibration or for threshold choice. The scoring set stays untouched until the final measurement.

**Row split.** Shuffle rows and hold out a fraction. This split is honest only when each row is an independent unit the desk will see, and when no identity, duplicate, or later copy of the same unit can sit on both sides.

**Group split.** Hold out identities. If the desk will score a new policy, every claim of a held-out policy stays in the scoring set. A row split on a file where one claimant contributes many claims measures recognition of known claimants.

**Time split.** Train on earlier windows and score on a later window. Use this split when the claim is about a future event, or when a random shuffle would let next month's pattern leak into last month's training.

**Combined split.** Many operational files need both a group hold-out and a time hold-out. Write the serving question first: will Monday's unit be a new identity, a later event, or both?

**Calibration slice.** If a calibrator or a threshold will be fitted, give it a slice that the classifier did not train on. Using the final scoring set to choose the threshold and then reporting that same set as the score is a second leak.

This topic does not prescribe a lab command. It prescribes the unit, the clock, and the hold-out.

### 7.6 Leakage

This library uses **leakage** in two meanings. The scoring meaning: information the model can see while it is built and scored, and will lack at prediction time. The zone meaning: a secret or a protected row leaving the place allowed to hold it. This topic's load is the scoring meaning. Identifying rows still stay in the allowed zone.

Kaufman, Rosset, and Perlich define data leakage as illegitimate information about the target. Kapoor and Narayanan organize leakage into types that a desk can ask as eight questions.

1. **Held-out set.** Is there a scoring set the model never trained on?
2. **Training-only preprocessing.** Were imputation, scaling, resampling, and vocabulary fit on training rows only?
3. **Training-only feature selection.** Were features chosen using training rows only?
4. **Duplicates.** Does any identity or copied row sit on both sides of the split?
5. **Grouping.** If the prediction unit is a claimant, a policy, a person, or a vessel, is that identity kept entirely in or entirely out?
6. **Feature legitimacy.** Would every feature exist, in this form, at prediction time?
7. **Time order.** If the claim is about a future event, are scoring rows later than training rows?
8. **Hard cases.** Do the scoring rows include the other sites, seasons, and hard cases the desk will actually see?

TRIPOD+AI, used here as an operational checklist and never as a care protocol, asks the same two facts in reporting language. Item 12a asks how the data were partitioned and asks authors to confirm that leakage did not cross the partitions, including leakage of individuals. Item 9b asks when each predictor was measured.

A leaking score is unusable even when it is high. Record it in the notes as the leaking comparison. Put the honest line in the memo.

### 7.7 Metrics, rivals, and the class the desk cares about

Name true positive, false positive, false negative, and true negative for the harm class. **Accuracy** is the share classified correctly. A dummy that always predicts the majority class can post a high accuracy and still catch none of the returns. **Precision** is true positives divided by predicted positives. **Recall** is true positives divided by actual positives. **F1** is their harmonic mean. Print dummy majority and the one-feature heuristic on the same split.

When the model emits a score, a **ROC curve** plots true-positive rate against false-positive rate, and a **precision-recall curve** plots precision against recall. On an uneven file, precision-recall is usually the more honest picture of the desk's burden. The desk still chooses the threshold. For regression, print dummy mean or median, a one-feature heuristic, and MAE in the outcome's units. MAPE is a poor default.

### 7.8 Calibration

A classifier is **calibrated** when the numbers it emits as probabilities match observed frequencies. scikit-learn's calibration guide states the operational test: among units given a predicted probability near 0.8, about 80 percent should belong to the positive class.

Ranking quality and calibration are different. A model can put the true returns above the true completes and still emit 0.95 on files that bounce only half the time. Niculescu-Mizil and Caruana documented those distortions and showed that a later calibration step can repair them.

A **reliability diagram**, also called a calibration curve, bins predicted probabilities and plots the observed positive rate in each bin against the mean predicted probability in that bin. A calibrated model sits near the diagonal.

**Platt scaling**, also called sigmoid calibration, fits a logistic map from the model's score to a probability. It is the usual first repair when the distortion is sigmoid-shaped, and it is the safer repair when the calibration slice is small.

**Isotonic regression** fits a monotone stepwise map. It can repair a wider range of distortions. It needs more data, often on the order of a thousand calibration examples, or it overfits.

Fit the calibrator on held-out scores. Training scores are too confident. After calibration, check ranking again.

**Brier score** is the mean squared difference between the predicted probability and the 0-or-1 outcome. Report it when the desk will use probabilities. Keep precision and recall at the chosen threshold beside it.

Calibration also drifts. Recheck reliability on later labeled data. Recalibrate when the diagram has moved and the desk still needs chances. If the desk needs only a rank, write that, and leave the percent sign off.

### 7.9 Thresholds, costs, and the desk decision

A score becomes an action when someone sets a threshold or a review budget. Flag every claim above 0.60. Review the top 40 files each morning. Send the middle band to a clerk.

The threshold is a desk decision. A missed return costs rework and aging. A false alarm costs a broker request and a clerk's hour. Choose the operating point with the person who owns the queue. Record precision, recall, and the expected daily flag count at that point.

Google Rule 25 is utilitarian performance: the quality of the decision the desk actually takes. A model that raises ROC-AUC and floods the morning queue has not improved the desk.

When the action is reserved to a named professional, the score may inform and the professional still decides. In a health setting, a clinician assigns urgency. A table score does not triage. These notes give no care protocol.

### 7.10 Known methods, and the habit of evaluating before inventing

The FDE tabular sequence is short.

1. Current process, as a rival.
2. Dummy majority or dummy mean.
3. One-feature heuristic, using a column that exists at decision time.
4. A linear model, usually logistic regression for a class.
5. A known tree ensemble, if the linear model leaves a measured gap the desk still needs closed.
6. Calibration, if probabilities will be used.
7. A serving path, a fallback, and a remeasurement on later data.

Stop when the gate is cleared. A later architecture needs a measured leftover failure, a serving environment that can run it, and a reason the known method cannot close the gap. Hyperparameter search on the scoring set is leakage. Search on a training or validation slice, then score once on the untouched set.

Public methods already exist. The client's missing pieces are usually the honest split, the legitimate features, the calibrated number, the Monday path, and the owner. The FDE who invents first usually deploys last, or never.

### 7.11 From a fitted score to a path the client can run

A notebook score is a measurement. A deployed score is a path. **Batch scoring** writes a score onto last night's open units, using the same feature code as training. **Online scoring** returns a score when a unit arrives, inside a latency budget, with a fallback when a fetch fails.

**Training-serving skew** is the gap between training features and serving features. Google Rule 32: reuse code between training and serving. Google Rule 37: measure the skew. If the model service is down, or a required feature is missing, the desk uses the heuristic or the current process.

Watch score distribution, feature missingness, flag volume, and later precision and recall when labels arrive. Name who may change the threshold, retrain, or turn the score off. Leave the feature table, the split rule, the leakage answers, the rival lines, the calibration picture, the threshold, the fallback, and the remeasurement clock.

## 8. Worked example on a parallel case

Return to **Rimal Mutual**, an invented regulated insurer. Nothing in this section is a real claimant's record. Every count below is invented for this parallel case.

The claims operations director asks for "an AI that reads every claim and decides which files are urgent." That sentence is a claim. Coverage stays with a named adjuster. The intake desk has a narrower pain: some claims return because a required paper was missing at first review. The desk wants, at intake, an estimate of which claims are likely to be returned. The outcome lives in the intake-review register. The checklist flags live in the intake packet table.

### 8.1 Confirm the family

The director's urgency sentence stays blocked. A live "where is this claim" question is a tool call against the claim record. Policy wording is retrieval of a document in force. Monthly intake volume is a forecast. Two spellings of one claimant are a linkage rule. A missing-document flag that already says "this packet lacks the police report, return it" is a rule, and it remains the first rival.

The leftover job is an estimate, at intake, of a later return, using columns that exist at intake. History holds a label. The cheaper rule catches some returns and misses others. That leftover is a table-score candidate, after the label rule is written.

### 8.2 Label, moment, and features

**Label rule, guideline R-3.** A claim is a return when intake review sends it back to the broker for a missing required paper within two working days of intake. A claim accepted into assessment is a complete. A claim still open at the extract date is unlabeled and stays out of training and scoring. Two senior clerks marked a shared slice of 40 claims and disagreed on three late same-day repairs. The guideline was revised: a same-day broker repair that intake accepts counts as complete.

**Prediction moment.** The moment the intake packet is first saved, before intake review.

**Legitimate features.** Product line, channel, broker tier, count of required papers present at first save, days from incident to intake, prior R-3 returns on the same policy in the twelve months before this intake, and a missingness flag for broker tier.

**Unread columns.** `return_reason_code`, filled after the return. `settlement_amount`, filled after assessment. `final_claim_status`. Adjuster notes written after review.

**Unit and split.** The honest split holds out policies: every claim of a held-out policy stays on one side. A row split is computed only as the leaking comparison. Training uses intakes from January through September. Scoring uses intakes from October through December of held-out policies. Preprocessing is fitted on training policies only.

### 8.3 Leakage checklist on this file

Held-out set: October to December claims of held-out policies. Training-only preprocessing: yes, after a first full-file fill of missing broker tier was discarded. Training-only feature selection: yes. Duplicates: two copied claim rows were removed. Grouping: policy hold-out. Feature legitimacy: the post-outcome columns stay unread. Time order: scoring intakes are later. Hard cases: a new motor product launched in October is reported as its own slice.

### 8.4 Invented scoring counts

The scoring set holds 240 labeled claims. Of those, 168 were complete and 72 were returns. Return prevalence is 0.30. Majority class is complete.

| Rule | True return, flagged | True return, missed | True complete, flagged | True complete, left alone |
| --- | --- | --- | --- | --- |
| Dummy majority: always predict complete | 0 | 72 | 0 | 168 |
| Missing-paper heuristic | 48 | 24 | 36 | 132 |
| Logistic regression, honest split | 51 | 21 | 29 | 139 |
| Gradient-boosted tree, honest split, then thresholded | 54 | 18 | 27 | 141 |

**Dummy majority.** Accuracy = 0.70. Return-recall = 0. F1 = 0. Dummy accuracy 0.70 looks calm and catches no return.

**Missing-paper heuristic.** Accuracy = 0.75. Return-recall = 0.67. Return-precision = 0.57. F1 = 0.62. The heuristic beats dummy accuracy and catches two thirds of returns. It also flags 36 completes.

**Leaking row split.** The same heuristic on a row split prints accuracy 0.86. That line stays in the notes. The memo does not use 0.86.

**Logistic regression, honest split.** Accuracy = 0.79. Return-recall = 0.71. Return-precision = 0.64. F1 = 0.67.

**Gradient-boosted tree, honest split.** Accuracy = 0.81. Return-recall = 0.75. Return-precision = 0.67. F1 = 0.71. No custom network was fitted.

A first draft of the tree, trained with `return_reason_code` included, printed accuracy 0.97. That line is refused. The column is absent at intake.

### 8.5 Calibration on the invented tree

The desk wants to tell a clerk that a packet is about 70 percent likely to bounce, and wants to combine that chance with a rework cost. Ranking is therefore not enough.

On a calibration slice held out from the tree fit, the uncalibrated tree's 0.70 to 0.80 bin had a mean predicted probability of 0.76 and an observed return rate of 0.51. Platt scaling was fitted on that calibration slice. After scaling, the same bin's mean predicted probability was 0.54 and the observed rate on the final scoring set was 0.52. Brier score on the scoring set moved from 0.19 uncalibrated to 0.16 calibrated. Ranking metrics stayed within rounding of the uncalibrated tree.

The clerk screen, if it shows a percent, shows the calibrated number. The uncalibrated score may still rank the morning queue.

### 8.6 Threshold, fallback, and deploy path

The intake supervisor owns the threshold. At the chosen operating point, the scoring window would have flagged 81 claims, of which 54 were returns. The current desk can review about 90 flagged packets in a morning. The dummy flags none. The heuristic flags 84 and catches 48. The tree-plus-threshold path catches 54 and stays inside the review budget.

Fallback: if broker tier or the prior-return count cannot be fetched, the batch writes the missing-paper heuristic. Serving: a nightly batch scores packets saved that day, using the same feature code as training. Features are logged. The first remeasurement of precision and recall waits until R-3 labels exist for a later two-week window.

Refused: the director's urgency model; a language model asked to read the packet while the columns already exist; the row-split 0.86; the 0.97 leaking-feature tree; an uncalibrated 0.76 shown as a 76 percent chance; a custom network proposed before the tree was served.

Reopener: a portal change that makes the required-paper flags reliable enough for a rule to clear the gate; a guideline failure that reopens R-3; a serving feed that cannot supply prior returns.

## 9. Judgment under client constraints

Leaders will ask for a model name. Give them the decision, the family, the honest score, and the refused options. Keep a high leaking number in the notes. Put the honest line in the memo.

Claimant identifiers stay in the zone the client allows. A coding assistant may see a script. Identifying sample rows stay in the sample file. Cost is a later gate. Prefer the known method the client's environment can train and serve.

A score may rank. A named adjuster still grants or refuses coverage. A named supervisor still owns the threshold. In a health setting, a clinician assigns urgency, emergency wording is handed to a human, and an assistant does not triage.

A one-day heuristic in production beats a leaking model in a notebook. Plan to launch the simple path and iterate. Write what would change the decision.

## 10. Where this appears in an FDE engagement

This topic appears whenever a client table holds a historical outcome and someone proposes a score.

**Discovery and measurement.** T16 asks you to mark claims, name the system of record, and print baselines. T26 asks you to match each problem to a family. This topic is the depth behind one of those families. A table in the folder shows that columns exist. The family test still has to run.

**Approach memo.** When a row's family is a table score, the reason cell names the label, the prediction moment, the split, the rival, the refused leaking line, and the reopener.

**Build and deploy.** Later the same family returns as a path: feature code, batch or online scoring, fallback, monitoring, and an approved artifact. T66 and T48 hold serving and release.

**Evaluation and error analysis.** After a first honest score, leftover misses are named and remeasured. T47 holds that loop. Repairing a label, a feature clock, or a threshold is the more common act.

**The rehearsal client.** On Week 1 Day 02 the rehearsal engagement asks you to measure named problems and choose the smallest family. This topic does not say which of those problems, if any, is a table score. It does not print that client's baselines, splits, or scores. Carry questions into the files: which decisions are estimates of a historical label; which columns would be absent at prediction time; which identity must be held out; which printed line is honest; which person-owned decision stays blocked.

**Later reuse.** A score from labeled columns remains a table score. A changing document remains retrieval. A person-owned decision remains blocked.

**a later client, and later clients.** Run the family test, the label rule, the split, the leakage checklist, and the calibration question before you fit. Leave a note the client's analyst can rerun.

## 11. Failure modes

These failures are generic. They leave rehearsal-client answers to the lab.

Every table becomes a model. The algorithm is chosen first. The label is treated as given. A post-outcome column is read. A row split is used when identities repeat. Preprocessing sees the full file. Dummy majority is skipped. A leaking line is preferred because it is stronger. A rank is shown as a probability. The calibrator is fitted on training scores. The scoring set chooses the threshold and also reports the score. A custom architecture is invented before known methods are served. Training features and serving features diverge. No fallback exists. Identifying rows enter a prompt or a public training job. The threshold has no owner. The morning becomes a build.

The opposite habit is a family test, a label rule, a timed feature list, an honest split, a leakage checklist, a rival, a simple known model, a calibration check when chances will be quoted, a threshold owner, a fallback, and a remeasurement clock.

## 12. Field checklist

- Name the decision, the user, the harm, and the owner. Mark person-owned decisions blocked.
- Confirm that a cheaper family cannot already clear the gate.
- Design the metric: unit, clock, success event, slice, rival.
- Write the label rule, the marker, the clock, and the guideline version.
- Set the prediction moment. List features with source, event time, and availability at that moment.
- Leave unread any column that would be absent at prediction time.
- Hold out the unit the desk will see. Use a group split when identities repeat. Use a time split when the claim is about a later event.
- Fit preprocessing on training identities only.
- Run the eight-question leakage checklist. Keep a leaking line in the notes. Put the honest line in the memo.
- Print dummy majority and the one-feature heuristic on the same split. Report accuracy, precision, recall, and F1 for the class the desk cares about.
- Keep the first fitted model simple. Prefer a known tabular method.
- If the desk will quote a chance, draw a reliability picture, calibrate on a held-out slice, and report Brier beside the threshold metrics.
- Let the desk owner set the threshold from harm, false-alarm cost, and review capacity.
- Train on the features serving will hold. Measure training-serving skew.
- Ship a fallback. Name the remeasurement clock and the owner.
- Keep identifying rows in the allowed zone and out of prompts.
- Write the refused options and the reopener.

## 13. Artifact or evidence

The learner should be able to produce a **table-score note**. A later engineer must be able to defend the family and rerun the score without calling the author.

The note contains the decision, the user, the harm, and the owner of any reserved action; the family, with cheaper families refused and why; the label rule, marker, clock, guideline version, class frequencies, and unlabeled open cases; the prediction moment and the feature table; the split, including any calibration slice; the eight leakage answers; rival lines on the same honest split; model lines with accuracy, precision, recall, and F1 for the named class; calibration evidence if chances will be quoted; the threshold, the owner, the expected flag count, and the review capacity; the serving path, the fallback, the remeasurement clock, and the named operator; refused options; and the reopener.

Every measured number points at a print or a file you hold. Every leader figure stays a claim. A notebook may sit beside the note. The note is the professional bar.

## 14. Course lookup

Open this topic on **Week 1 Day 02**, when the morning measures problems and chooses the smallest approach. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not unlock that day and does not contain that day's answers.

The same idea returns whenever a later morning asks whether a labeled table still belongs on classical machine learning, including Week 3 Day 02 as a family check beside retrieval and adaptation. Serving, monitoring, and handover of a fitted score sit with the later operations topics.

Use the [course map](course-map.md) for the full day list. Topics stay open for the whole course.

## 15. Review, transfer, and further reading

### Review questions

1. When is a table score the right family, and which five conditions must hold together?
2. Which cheaper families, and which blocked owner, close a problem before a table score opens?
3. Why is the prediction moment a clock, and which columns stay unread even when they sit in the same extract?
4. What is the difference between a row split and a group split, and which line does a memo use when identities repeat?
5. Recite the eight-question leakage checklist. Why does a lower honest score beat a higher leaking score?
6. Why must dummy majority and a one-feature heuristic print on the same split as the model?
7. Why can dummy accuracy look strong while recall of the harm class is zero?
8. What is the difference between a rank and a probability? When may calibration wait, and when must it not wait?
9. Why is a calibrator fitted on a slice the classifier did not train on?
10. What does a reliability diagram show, and when is Platt scaling preferred to isotonic regression?
11. Who owns the threshold, and which two harms set it?
12. What does "evaluate and deploy more often than invent" require on a client table?
13. What is training-serving skew, and what fallback should exist when a feature feed fails?
14. What must a table-score note contain so a later engineer can rerun the score?
15. On a new client table, which questions do you carry into the files before you fit?

### Transfer prompt

Choose a real desk you know: an insurer's claims intake, a factory spare-parts store, a logistics control tower, a municipal permit desk, a benefits portal. Keep rehearsal-client names off the page.

Write one page. Run the family test on one decision that might look like a table score. If the family stays open, write the label rule, the prediction moment, five legitimate features, one unread column, the split unit, the dummy and heuristic rivals, whether the desk needs a rank or a probability, the Monday path, the fallback, and the threshold owner. Name the known method you would evaluate first.

Bring the page to the next teaching morning. Keep rehearsal-client family assignments off the page.

### Further reading

Summaries only. Open the primary page when you need the statement.

- Google, Rules of Machine Learning. https://developers.google.com/machine-learning/guides/rules-of-ml
- Huyen, *AI Engineering*. https://www.oreilly.com/library/view/ai-engineering/9781098166298/
- Grinsztajn, Oyallon, and Varoquaux, NeurIPS 2022. https://arxiv.org/abs/2207.08815
- Kaufman, Rosset, and Perlich, TKDD 2012. https://dl.acm.org/doi/10.1145/2382577.2382579
- Kapoor and Narayanan, *Patterns*, 2023. https://arxiv.org/abs/2207.07048
- TRIPOD+AI, BMJ 2024. https://www.bmj.com/content/385/bmj-2023-078378
- Ng, data-centric AI. https://www.deeplearning.ai/the-batch/data-centric-ai-development-part-2-a-critical-shift-in-perspective
- Yan, task-specific evals. https://eugeneyan.com/writing/evals/
- Niculescu-Mizil and Caruana, ICML 2005. https://doi.org/10.1145/1102351.1102430
- scikit-learn calibration. https://scikit-learn.org/stable/modules/calibration.html
- scikit-learn dummy classifiers and GroupKFold. https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html
- Sculley et al., NeurIPS 2015. https://proceedings.neurips.cc/paper_files/paper/2015/file/86df7dcfd896fcaf2674f757a2463eba-Paper.pdf
- Saito and Rehmsmeier, PLOS ONE 2015. https://doi.org/10.1371/journal.pone.0118432
- NIST AI RMF, Measure. https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10

## 16. Instructor slide spine

Keep slides lean. One idea each. The topic is the after-class reference. Leave the lab and the rehearsal-client family assignment to the day's own work.

1. **The decision.** When is a table score the right family, and what do you refuse?
2. **Family test.** Person-owned, query, rule, workflow, forecast, extraction, retrieval, tool call, then table score.
3. **Prediction moment.** Every feature is timed. Post-outcome columns stay unread.
4. **Label rule.** Marker, clock, guideline. Open cases stay unlabeled.
5. **Split the unit the desk will see.** Row split, group split, time split.
6. **Eight leakage questions.** A lower honest score beats a higher leaking score.
7. **Rivals first.** Dummy, heuristic, then a simple known model. Print recall of the harm class.
8. **Rank versus probability.** Reliability diagram. Calibrate when a clerk will hear a percent.
9. **Evaluate and deploy more often than invent.** Known tabular methods. Monday path, fallback, owner.
10. **Training-serving skew.** Same features, same code, logged at serving time.
11. **Parallel case, one picture.** Rimal intake: family, honest split, refused leaking line, calibrated chance, threshold owner.
12. **Table-score note.** What a later engineer must be able to rerun.
13. **Course lookup.** Week 1 Day 02. Questions into the files. No family assignment on the slide.
14. **Transfer.** A real desk, a family test, a split, a rival, a rank-or-probability choice.
