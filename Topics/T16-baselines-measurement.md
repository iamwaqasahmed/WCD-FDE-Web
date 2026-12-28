# T16 — Baselines and measurement design

This topic is about **the simple score a heavier method must beat**, and about the measurement design that makes that score honest. The decision it trains is: what quantity will decide, which rival already holds the job, which split and which clock keep the score usable, and what evidence would let a heavier method ship.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **baseline** is the simple score a heavier method has to beat. In this library the word keeps that course meaning. A dummy that always predicts the most frequent class is a baseline. A one-feature rule is a baseline. Last year's same month is a baseline. The live desk, the clerk's current match, and the written rule already in force are baselines. A later classifier, a later forecast, or a later assistant earns a ship claim only after it beats that rival on the same split, the same later window, and the same named metric.

**Measurement design** is the work that happens before any of those scores are trusted. A **metric** is a named quantity with a unit, a clock, a success event, a slice, and a rival. Google's Rules of Machine Learning tell a team to design and implement metrics first. The course frame **metric before family** is the same demand: name the unit, the clock, the success event, the slice, and the rival before choosing a family. Family choice belongs to [T26](T26-approach-families.md). This topic trains the measurement that family choice depends on.

The decision has four parts. Do this: design the metric; mark every figure as said, counted, or measured; run the simple rival; hold out the identity the desk will see; leave unread any column absent at prediction time; train on the past and score later when the job is a future count. Refuse this: a family chosen before the metric; a leader's figure in a measured cell; a row-level split when the same identity can sit on both sides; a post-outcome column; shuffled months; accuracy alone on an uneven class; fit-window residuals sold as a forecast evaluation; a heavier method that has left the rival unbeaten. Evidence that would change the decision includes a later file that changes the unit, clock, or label; a campaign notice that ends the old season; a workflow that already prevents the miss; and a stable identity that makes a person-level split possible. A weak engineer names a model, then looks for a flattering number. The stronger engineer names the quantity, prints the rival, and lets the heavier method earn its place.

**Leakage**, in the scoring meaning used here, is information the method can see while it is built and scored, and will lack at prediction time. Kaufman, Rosset, and Perlich define leakage as illegitimate target information. Identifying sample rows still stay out of prompts.

A **row-level split** assigns rows to training and scoring without regard to identity. A **person-level split** keeps an identity entirely in training or entirely in scoring. On a health-cluster desk the identity is the person. On a port desk the identity may be the vessel, the shipping agent, or the truck visit. The course phrase "person-level versus row-level" is the general requirement: hold out the unit you will see at prediction time.

A **seasonal naive forecast** copies the last observed value from the same season. For monthly data, every future March equals the last observed March. Hyndman and Athanasopoulos treat seasonal naive as the seasonal benchmark a new method must face.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client, owns a production outcome, and leaves something the client can run. Leaders arrive with figures. Vendors arrive with containment percents. A containment percent is the share of conversations a bot handles without handing the person to a human. Those figures are **claims** until a file or a baseline supports them. A **claim** is their sentence, or a figure they published. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **request** is what you will do next. [T04](T04-outcome-metrics.md) trains outcome ownership. This topic trains the measurement that turns a claimed size into a rival a heavier method must beat.

Without a baseline, a heavier method has no rival. A classifier that posts a high accuracy on a leaking split can look like progress. A dummy that always predicts the common class can post a high accuracy and catch none of the misses the desk cares about. A seasonal naive line with a small mean absolute error can already be close enough that a language model asked to "predict the busy months" has little useful work left.

Without measurement design, the score answers the wrong question. Accuracy, mean absolute error, and containment answer different questions. A wait chart that starts at the clerk's typing date measures processing time. A wait chart that starts at first line-ashore measures a different business clock. **Event time** is when the business fact happened. **Processing time** is when a system recorded it. [T07](T07-sql-messy-data.md) trains the reading of those files. This topic trains the habit of naming the clock before trusting the figure.

An early morning measures the current desk. A later morning scores a built path. Both share one habit: name the quantity, freeze the split, keep the rival, and refuse an average that hides the slice that carries the harm. Google Rule 1 prefers a heuristic when a heuristic will do. Rule 2 designs metrics first. Rule 25 scores the decision the desk actually takes. Rule 33 trains on the past and tests on the future when the job is a future event. NIST treats Measure as a named function. Hamel Husain and Shreya Shankar split a model benchmark from a product evaluation. Chip Huyen lists call-volume prediction among jobs that already have a cheaper method. An FDE who cannot design a measurement will over-build a model the dummy already matches, or under-claim because miss-recall was never printed beside dummy accuracy.

## 3. Learning objectives

By the end of this topic you should be able to name the professional rival set; design a metric before a family; mark numbers as said, counted, or measured; report dummy majority beside accuracy, precision, recall, and F1; run the eight-question leakage checklist; use a person-level split when an identity can produce many rows; score seasonal naive, mean, and last-value naive on a later window with MAE; separate residuals from forecast errors; write a measurement design note with a reopener; and carry the same habit into a later evaluation morning.

## 4. Prerequisites

Read these topics first.

- [T04 — Outcome ownership and success metrics](T04-outcome-metrics.md). A baseline is useful only after someone has named the client outcome the measurement is supposed to serve. T04 trains the difference between a hoped-for reduction and a metric with a denominator, a window, a clock, and a source.
- [T07 — SQL and messy enterprise data](T07-sql-messy-data.md). Baselines are computed from files. Duplicate identities, two clocks on one wait, a mart that disagrees with the operational register, and a column filled after the event all appear first as messy data.

You should already be able to separate a claim, a request, and a fact, and to treat a document in force as stronger than a wish. [T15](T15-problem-framing.md) helps if the incoming folder still mixes symptoms with decisions. [T19](T19-systems-of-record.md) helps if the chart and the register already disagree.

This topic teaches the measurement a later family choice and a later evaluation will need. Lab commands, paste blocks, check strings, gold labels, and rehearsal-client family assignments stay with the course days.

## 5. Mental model

Hold five pictures. The metric is the question: until unit, clock, success event, slice, and rival are named, a score is a decoration. The baseline is the rival a heavier method must beat on the same split, after cost, latency, privacy, and ownership gates. The split follows the prediction unit, and time is a split when the claim is about a future count. The clock is part of the metric: event time and processing time can disagree, and open cases belong beside a median. Said, counted, and measured stay three kinds. A weak honest line still counts. A strong leaking line stays in the notes.

The working loop is short. Read the folder. Mark every leader figure as a claim. Design the metric. Inspect identities, clocks, and post-outcome columns. Run the rival. Write the honest line, any leaking comparison, and the reopener.

## 6. Decision rules

**Rule 1. Design the metric before the family.** Name the unit, the clock, the success event, the slice, and the rival. Point the later family conversation at [T26](T26-approach-families.md) after the measurement exists.

**Rule 2. A heavier method must beat the simple score on the same honest comparison.** Same split. Same later window. Same named metric. Same slice that carries the harm.

**Rule 3. Mark every number as said, counted, or measured.** A said number stays out of a measured cell. A vendor figure stays attached to the site that produced it.

**Rule 4. Keep the current process as a rival.** The live desk, the clerk's match, last year's month, and the written rule already in force are baselines.

**Rule 5. Hold out the unit you will see at prediction time.** Use a person-level split when the unit is a person, a vessel, an agent, or any identity that can produce many rows. Enter the person-level line in the measurement.

**Rule 6. Leave a column unread if it would be absent at prediction time.** A column filled after the outcome, a flag that repeats the label, and a note written after the result all fail that question.

**Rule 7. Fit preprocessing on training identities only.** Imputation, scaling, resampling, vocabulary, and feature selection that see the scoring rows have leaked the hold-out set into the build.

**Rule 8. Train on the past and score on a later window when the job is a future event or a future count.** A random month split is temporal leakage.

**Rule 9. For a future count, keep seasonal naive, mean, and last-value naive.** Score on later data with MAE. The closer of those three lines is the rival a heavier forecast must beat. MASE binds across units. Pinball binds on a quantile. MAPE is a poor default.

**Rule 10. Report the class the desk cares about.** Print dummy majority, precision, recall, and F1 beside accuracy.

**Rule 11. Write the label rule before you trust a classical score.** Two clerks who mark "missed slot" by different clocks have produced two labels.

**Rule 12. Keep a keyword or closed-list line when it was printed, and write why it is weak when the operational question and the word diverge.**

**Rule 13. Score a forecast on the later window the decision uses.** Residuals on the fit window check the fit.

**Rule 14. Report the slice that carries the harm beside the average.**

**Rule 15. Write what would change the measurement.** A later file, a new clock, a campaign notice, or a stable identity can make today's rival incomplete.

**Rule 16. Keep identifying sample rows out of prompts.** A coding assistant may see a script. Identifying rows stay in the sample file.

**Rule 17. A person-owned decision stays outside a score.** If a named officer already owns the call, the decision stays with that officer. In a health setting, a clinician assigns urgency. The assistant hands emergency wording to a human.

## 7. Foundations at working depth

### 7.1 Metric design: unit, clock, success event, slice, rival

**Unit.** One observation: a vessel call, a shipping agent, a claim, a message, a month, or a session. If the same identity can produce many rows, the evaluation unit is the identity. A rate computed on rows will over-weight frequent callers and will leak if those callers sit on both sides of the split.

**Clock.** When the counted interval starts and stops. A waiting time can start at first line, at pilot onboard, at berth assignment, or at the hour a clerk typed the row. Name whether the clock is event time or processing time. Count open cases beside a median of decided cases.

**Success event.** What counts as done, missed, returned, answered, or still open. Each success event needs a written rule. A success metric also names numerator, denominator, window, clock, and source. A hoped-for reduction with no offered-call denominator is a claim. That habit is trained in [T04](T04-outcome-metrics.md).

**Slice.** The subset that must stay visible beside the average. Choose slices from the decision, before looking at scores. Report the sample size beside the rate. An empty slice is unmeasured.

**Rival.** The simple line a heavier method must beat on the same split and the same later window. A metric without a rival cannot support a ship claim for a heavier method.

Google SRE practice makes the same demand: until the service level indicator is named, a chart is a picture. A **model benchmark** compares general models on a shared task. A **product evaluation** measures whether this product does the job the client will rerun. An early baseline of the current desk is a product measurement.

### 7.2 Said, counted, and measured

A **said** number is copied from a leader, a vendor, or a slide. A **counted** number is a count you made from a file you hold. A **measured** number is a baseline print, or a recomputation you can defend from a named file and a named clock.

A board pack can print a median waiting time and name the column the chart uses as the start of the wait. The column name can be a fact. The median remains a said number until you recompute it. A count of calls still open with no departure time is a counted number. A seasonal error printed by a baseline is a measured number. Keep the three kinds in separate cells.

### 7.3 The professional baseline set

**Current human process.** The live desk, the clerk's match, last year's published plan, the written rule already in force. If the desk already copies last year's month into the plan, that copy is a rival.

**Dummy majority or dummy mean.** A dummy classifier can always predict the most frequent class. A dummy regressor can always predict the mean or the median. On an uneven file the dummy majority can post a high accuracy and a miss-recall of zero. Print both.

**One-feature heuristic.** Guess from a single labeled column that exists before the event. If the heuristic already matches a later model on the person-level split, the later model has left the extra machinery unearned.

**Keyword share.** Count texts that contain one word. Mark the line weak when the operational question and the word diverge. Callers who ask "when will we berth" may omit the word "wait."

**Closed list.** Count texts that contain a term from an official list. The line measures coverage of the list. Extraction still has to read the language the desk actually receives.

**Last-value naive, mean, and seasonal naive.** Last-value naive repeats the most recent observation. The mean method repeats the training-window average. Seasonal naive repeats the last observed value of the same season. Keep all three until the later-window errors are printed.

**A weak honest line kept on purpose.** A person-level score can look worse than a row-level score. Keep the honest line. Weakness tells the later method how much work remains.

A heavier classifier ships only if it beats the dummy and the one-feature heuristic on the same honest split. A heavier forecast ships only if it beats the closer of the seasonal, mean, and last-value lines on the same later window.

### 7.4 Classification metrics

A **classifier** assigns a class. Name the class the desk cares about. On a missed-slot job that class is a miss.

A **true positive** is a miss the rule flagged. A **false positive** is a kept slot the rule flagged as a miss. A **false negative** is a miss the rule called kept. A **true negative** is a kept slot the rule left as kept.

**Accuracy** is the share of units classified correctly. **Precision**, for the miss class, is true positives divided by predicted misses. **Recall**, for the miss class, is true positives divided by actual misses. **F1** is the harmonic mean of precision and recall: `2 × precision × recall / (precision + recall)`. A dummy that never predicts a miss has recall zero, so F1 is zero even when accuracy looks comfortable.

Eugene Yan warns that accuracy is too coarse. Print the dummy majority on the same split. On an uneven miss file, prefer a precision-recall picture: false-positive rate uses the large kept class and can look calm while precision collapses. The desk chooses the threshold from the harm of a missed slot and the cost of an extra call.

### 7.5 Labels as a data object

A **label** is the outcome value attached to a unit. Andrew Ng treats the definition of that value as a first-class object. If two clerks mark the same vessel call with different clocks, the file holds two labels under one column name.

Make the label instruction explicit, with examples of a miss, a kept slot, a late arrival that still counts as kept, and a cancelled call that is neither. Record the guideline version. [T23](T23-annotation-labels.md) trains that work in full. A classical score on inconsistent labels is a measurement of the disagreement. REFORMS and TRIPOD+AI both ask how the outcome was defined and assessed.

### 7.6 Leakage at working depth

Ask of every feature: would this value exist, in this form, at the moment the desk must decide?

Kapoor and Narayanan organize leakage into types that a field engineer can run as an **eight-question leakage checklist**.

1. **Held-out set.** Is there a scoring set the method never trained on?
2. **Training-only preprocessing.** Were imputation, scaling, resampling, and vocabulary fit on training rows only?
3. **Training-only feature selection.** Were features chosen using training rows only?
4. **Duplicates.** Does any identity or copied row sit on both sides of the split?
5. **Grouping.** If the prediction unit is a person, a vessel, an agent, or a claim file, is that identity kept entirely in or entirely out?
6. **Feature legitimacy.** Would every feature exist, in this form, at prediction time? A post-outcome column or a "delayed" flag written after departure fails this question.
7. **Time order.** If the claim is about a future event or count, are scoring rows later than training rows?
8. **Hard cases.** Do the scoring rows include the other sites, seasons, and hard cases the desk will actually see?

A lower honest score beats a higher leaking score. Fit imputers, scalers, and vocabularies on training identities only.

TRIPOD+AI Item 12a asks how the data were partitioned, including leakage of individuals. Item 9b asks when each predictor was measured. On a health-cluster desk the unit is the person. RSNA CLAIM Item 20 asks that medical partitions be disjoint at the patient level or higher. These notes give no care protocol. REFORMS module 6 is the leakage module: training-only preprocessing, grouped duplicates, and legitimate features. Leakage also appears later, when held-out labels influence a built path or a judge. [T45](T45-llm-evaluation.md) trains that protocol.

### 7.7 Person-level versus row-level splits

A table is stored as rows. A desk often acts on identities. Those two grains diverge whenever one person, vessel, agent, or claim file produces several rows.

A **row-level split** assigns each row independently, or by a mechanical rule such as "every fifth row." The same identity can contribute training rows and scoring rows. A method that memorizes agent-specific habits will look skilled on scoring rows of identities it already saw. The desk's question is usually how well the method handles an identity it has yet to see.

A **person-level split** holds out identities. Every row of a held-out identity stays in scoring. scikit-learn's `GroupKFold` is the named splitter for grouped cross-validation. The requirement is the grouping.

On a port waiting-time desk, choose the grouping key from the metric. If one shipping agent files many calls, the agent is the identity. If the file holds only free-text names, identity resolution comes first. [T21](T21-identity-resolution.md) trains match, possible match, and non-match. A person-level split on unresolved spellings still behaves as a row-level split, because "Northwind Lines" and "N. Wind Lines" can land on opposite sides.

Print both lines when both were computed. Enter the person-level line in the measurement. Keep the row-level line in the notes as the leaking comparison. A large gap between the two lines is evidence that identity carried the row-level score.

Time-aware jobs add a second hold-out. When the claim is about a future event, training rows are earlier and scoring rows are later. The strict form is a later window of identities the training window never held. When the file is small, write which of those two scores the split actually measured.

### 7.8 Seasonal naive forecasts

A **forecast** is a statement about a future count or a future value. Monthly vessel arrivals are a time-series job. Hyndman and Athanasopoulos define **mean** as the training-window average, **last-value naive** as the last observation, and **seasonal naive** as the last observed value from the same season. For monthly data, March next year equals March this year. Train on earlier periods and score on a later window.

**MAE** averages absolute later-window errors and stays in the units of the series. On one monthly series, MAE is the decision number. The closer of seasonal naive, mean, and last-value naive is the rival a heavier forecast must beat. **MASE** scales those errors by the in-sample MAE of seasonal naive. A MASE below 1 means the forecast beat that in-sample rival. MASE binds when two series with different units must be compared.

**Pinball** grades a quantile forecast. Under-forecasting a high quantile is penalized more heavily than over-forecasting it. Pinball binds when the desk staffs to a high quantile. **MAPE** divides each absolute error by the observed value. It is undefined at zero, unstable near zero, and a poor default. **RMSE** binds when a single large miss is the harm. **Rolling origin** moves the forecast origin forward, using only earlier months in each training window. One later window is enough to choose a rival.

A campaign notice or a new liner service can end the old season. That notice is a reason the seasonal baseline can fail. Name the window the decision uses, and leave the counts in the volume file.

### 7.9 Residuals and forecast errors

A **residual** is the difference between an observation and the fitted value on the fit window. Residuals check whether a method has captured the information in that window. Several methods can leave tidy residuals and still forecast poorly.

A **forecast error** is the later observation minus the forecast that was made for that later time. Residuals are calculated on the fit window. Forecast errors are calculated on the later window the decision actually uses. Hyndman's sentence is the professional one: the size of the residuals is not a reliable indication of how large true forecast errors are likely to be.

Scoring the fit window reports residuals and calls them a forecast evaluation. A session plan that copies last year's months is a forecast. The decision still needs the later window.

### 7.10 Clocks, marts, and the system of record

The **system of record** is the system that holds the fact. A number on a slide is a display. A **mart** is a prepared table built for reporting. It can be the table the chart reads and still disagree with the operational register.

Akidau and colleagues separate event time from processing time. A wait chart that names a start column has named a clock. Whether that clock is the business clock is a second question. [T19](T19-systems-of-record.md) trains this distinction in full. A baseline computed on the wrong clock is a precise rival for the wrong job. Name the system, the clock, the population, and the open cases before you print a median or a miss rate.

### 7.11 From a desk baseline to a later product evaluation

An early baseline measures the current desk. A later morning measures a built path. The later morning still writes the question and the decision rule before looking at scores, freezes a held-out slice, reports slices with sample sizes, and scores a forecast on the later window. A heavier adapter, a new prompt, or a new retrieval setting ships only if it beats the previous rival on the same held-out slice, after one change, on a second measured run. This topic supplies the measurement design that [T45](T45-llm-evaluation.md) and [T47](T47-error-analysis.md) assume.

## 8. Worked example on a parallel case

Return to an invented client: **Qasr Gate Port Authority**. Qasr Gate runs a vessel-call desk, a truck-gate desk, and a monthly berth plan. The figures below are invented for this parallel case. They are distinct from any rehearsal-client file. Identifying vessel and agent text stays out of prompts.

The operations director asked for "an AI waiting-time board, live before the peak season, that predicts every delay, answers every agent, and decides which calls are urgent enough to jump the queue." That sentence is a claim. This section designs the measurements a later choice would need.

### 8.1 Mark the claims, then name the clocks

The board pack prints a median of 11 hours to berth and names the column `typed_at`. The column name is a fact. The median is a said number until it is recomputed. A vendor note gives a containment of 68 percent from a regional port pilot and states that the pilot is a different site from Qasr Gate. The director ranks missed berth slots first, then unanswered agent messages, then monthly plan error. That ranking stays the director's ranking. The sponsor's office claims an annual impact of 3.1 million riyals. That figure stays in the claims table.

Two counted figures come from the invented operational register. Forty-four vessel calls are still open with no departure time. The operational register, started at first line, shows a median of 16 hours among departed calls. `typed_at` is a processing-time start. First line is an event-time start. Open calls belong beside the median.

### 8.2 Design four metrics, then run the rivals

**Missed-slot metric.** Unit: the shipping agent, because the same agent can hold several vessel-call rows. Clock: features must exist before the scheduled berth window. Success event: the vessel missed the assigned slot, under a written label rule. Slice: first-time agents beside repeat agents. Rival: dummy majority, then the one-feature heuristic, on an agent-level split.

The invented label rule: a miss is a vessel that was still short of all-fast inside the assigned window, excluding cancelled calls.

The invented agent-level scoring set holds 200 agents. Of those, 140 kept the slot and 60 missed. Majority class is kept, at 140 / 200 = 0.70.

A dummy that always predicts "kept" scores accuracy 0.70, miss-recall 0.00, and F1 0. A one-feature rule flags a miss when the agent already has at least one earlier miss. On the agent-level split: true misses flagged 36, misses called kept 24, kept calls flagged 70, kept calls left alone 70. Accuracy = 0.53. Miss-recall = 0.60. Miss-precision = 0.340. F1 = 0.434.

A row-level split on the same invented file prints accuracy 0.83. That line is a leaking comparison. The same agent sits on both sides. The measurement uses the agent-level line. A column filled after departure that repeats whether the vessel missed stays unread.

Dummy accuracy 0.70 catches no miss. Heuristic recall 0.60 also flags 70 agents who kept the slot. A later classical model must beat both lines on this same agent-level split, after the leakage checklist, the label rule, and the cost and ownership gates.

**Message metric.** Unit: the inbound agent message. Success event: the agent asked for the live berth state of a named vessel call, and the desk returned that state. Rival: the keyword share. On the invented sample, 36 of 120 texts contain the word "wait," a share of 0.300. Fifty-one texts ask "when will we berth" and omit that word. The keyword line is kept, and the sentence beside it says that the line misses the real question. The live state lives in a live record.

**Cargo-class metric.** Unit: the vessel call. Success event: a cargo class was present and could be given a field name from the official list. Rival: the closed cargo-class list. On the invented sample, 21 of 50 texts name a class from the official list. Everyday wording, including "reefer boxes" and "project steel," stays uncounted. The closed list measures official-name coverage.

**Arrival metric.** Unit: vessel arrivals in a calendar month. Clock: event month of first line. Rival: seasonal naive, mean, and last-value naive, scored by MAE on the later year.

The invented arrivals, vessels per month, are:

| Month | 2024 | 2025 | 2026 |
| --- | --- | --- | --- |
| January | 118 | 121 | 123 |
| February | 112 | 114 | 116 |
| March | 141 | 145 | 147 |
| April | 168 | 171 | 174 |
| May | 192 | 196 | 199 |
| June | 201 | 205 | 208 |
| July | 176 | 179 | 181 |
| August | 154 | 157 | 159 |
| September | 149 | 152 | 154 |
| October | 173 | 176 | 178 |
| November | 188 | 191 | 194 |
| December | 130 | 133 | 135 |

Train on 2024 and 2025. Score 2026. The training mean is 3,842 / 24 = 160.083 vessels. Mean MAE on 2026 is 25.0 vessels. Last-value naive uses December 2025, 133, for every 2026 month. Last-value MAE is 35.5 vessels. Seasonal naive uses the 2025 value of the same month. The absolute errors sum to 28. Seasonal naive MAE is 2.3 vessels.

Seasonal naive is the closer simple line. A heavier forecast must beat 2.3 MAE on this same later window.

In-sample seasonal naive MAE on 2025 versus 2024 is 3.167. Seasonal naive MASE on 2026 is 0.74. Mean MASE is 7.89. Last-value MASE is 11.21. On this one arrival series, MAE remains the decision number.

If the berth office later staffs to a 0.90 quantile of busy months, pinball binds beside MAE. A candidate that under-covers May 2026 can look closer on point MAE and still fail the cover-level decision.

A later notice that a new liner service starts in March 2027 would end the old season. Until that notice arrives, seasonal naive MAE 2.3 is the line a heavier forecast must beat.

### 8.3 Write the measurement, and refuse

The measurement design note keeps claims in the claims table. It refuses row-level accuracy 0.83 as a ship comparison, dummy accuracy 0.70 as a miss detector, keyword share 0.300 as a status solution, mean MAE 25.0 and last-value MAE 35.5 as the closer forecast rivals, the board median of 11 hours as a measurement, the vendor percent as Qasr Gate's containment, a language-model busy-month forecast that has left seasonal naive unbeaten, and a score that uses the post-departure miss flag. The duty officer owns the urgency call.

The note also writes the reopeners. A stable agent identifier would make the agent-level split cleaner. A booking workflow that already prevents the miss would change the missed-slot job. A structured cargo code would change the cargo-class job. A new liner service would change the arrival rival.

## 9. Judgment under client constraints

Leaders' numbers arrive with politics attached. The largest money line is a ranking input. The first engineering act may still be to name a clock. Mark the director's ranking as the director's ranking. A ranking that copies the sponsor sentence has promoted a wish.

A board chart is a political object. Name the column. Keep the median as a claim. Write that waiting improved or worsened only when a measurement you hold, on a named clock, supports the sentence. Vendors sell containment. Containment is a handling share. A claimed annual impact belongs in the claims table.

A client will ask for one number. Give the number, and give the slice, the split, the rival, and the sample size beside it. A client will prefer the stronger leaking score. Keep that score in the notes. Enter the honest line. A client will ask why last year's month is allowed to beat a named model. Answer with the later-window MAE. A client will ask to shuffle months so the sample looks larger. Refuse. The job is a future count.

If the client is a health cluster, a clinician assigns urgency. The assistant routes emergency wording to a human. These notes give no care protocols. Identifying sample text stays out of prompts. Cost is a later gate. Residency and classification come first.

A possible-match identity stays in a review bucket. A weak honest baseline stays in the note. A strong leaking baseline stays in the notes as a warning. Judgment today is the measurement. The note is the rival.

## 10. Where this appears in an FDE engagement

This topic appears whenever a client asks for a heavier method and the desk already has a simple rival.

It appears on the morning when leaders' figures arrive. The work is to design the metric, run the simple rivals, and keep said, counted, and measured in separate cells. Family assignment waits until the files and the printed lines are in hand.

It appears whenever a table score is proposed: unit, label rule, person-level split, post-outcome columns, and dummy beside accuracy and recall. It appears whenever a monthly plan is proposed: season, later window, seasonal naive beside mean and last-value naive, and MAE as the decision number. It appears whenever a keyword or a closed list is offered as a solution: the printed line measures word coverage.

It appears on a later evaluation morning. A built path is scored on a held-out slice. A forecast beside that path is still scored on the later window. A heavier change ships only after it beats the previous rival on the same comparison.

On the rehearsal client, Al-Waha Health Cluster, the same questions apply. Leaders' figures arrive. Samples can be scored. A later morning asks whether a built path is fit to carry a journey. This topic leaves the rehearsal files, the printed lines, and the family choices to the course days.

Questions to carry into an engagement:

1. What is the unit, the clock, the success event, the slice, and the rival?
2. Which incoming figures are said, which counts are counted, and which prints are measured?
3. Which identity can appear on more than one row, and which split keeps that identity entirely in or entirely out?
4. Which columns would be absent at prediction time?
5. For a future count, what do seasonal naive, mean, and last-value naive print on the later window?
6. Which class does the desk care about, and what do dummy accuracy and miss-recall each say?
7. What evidence would change the rival, the clock, or the split?

## 11. Failure modes

Weak measurement work has a recognizable shape. The family is chosen before the metric. A leader's median or a vendor percent is pasted into a measured cell. A row-level split lets the same identity sit on both sides, and the stronger score enters the memo. A post-outcome column is used as a feature. Preprocessing sees the scoring rows. Months are shuffled. The dummy is skipped. Accuracy is reported alone while miss-recall is zero. Seasonal naive is skipped. MAPE is treated as the default. Residuals on the fit window are sold as forecast skill. A keyword line is treated as the operational solution. An average hides the slice that carries the harm. Labels are treated as given. Identifying rows enter a prompt. The reopener is left unwritten. A person-owned decision, including clinical urgency in a health setting, is scored as a class.

A weak engineer presents a score. A stronger engineer presents a metric, a rival, an honest split, a later window, and the refused leaking comparison.

## 12. Field checklist

- Treat the sponsor sentence and every leader figure as claims. Name the file.
- Design the metric before the family: unit, clock, success event, slice, rival.
- If a column name is printed, record the column as a fact and the number as a claim.
- Name event time and processing time. Count open cases beside a median.
- Keep a vendor figure attached to the site that produced it.
- Keep identifying sample text out of prompts.
- Keep the current process as a rival. Print dummy, heuristic, keyword, closed list, seasonal, mean, and last-value lines as the job requires.
- On a classification job, print accuracy, precision, recall, F1, and dummy majority.
- Write the label rule, the marker, and the clock before trusting a classical score.
- Hold out the unit you will see at prediction time. Use the person-level line when the unit is an identity that can produce many rows.
- Run the eight-question leakage checklist. Leave unread any column that would be absent at prediction time.
- Train on the past and score on a later window for a future count. Use MAE. Refuse MAPE as the default.
- Keep residuals on the fit window. Score forecast errors on the later window.
- Report the slice that carries the harm, with its sample size.
- Write the evidence that would change the rival, the clock, or the split.
- In a health setting, leave clinical urgency with a clinician.

## 13. Artifact or evidence

The learner should be able to produce a **measurement design note**. A later reader must be able to rerun the measurement without calling the author.

**Purpose.** A decision document that names the quantity, the rival, the split, and the honest printed lines a heavier method must beat.

**Must contain.** The decision the measurement will support. The metric: unit, clock, success event, slice, and rival. A claims table of said figures. Counted figures attached to a named file, clock, and population. The split rule, with the identity named. The eight-question leakage checklist. The label rule when a classical score is in view. Baseline prints labeled as measured. For a classification job: accuracy, precision, recall, F1, and dummy majority on the honest split. For a forecast job: MAE of seasonal naive, mean, and last-value naive on the later window. The honest line a heavier method must beat. Limitations. The reopener.

**Must leave unclaimed.** A said number as a measurement. A leaking score as a ship comparison. Dummy accuracy as a miss detector. A keyword share as proof that the live fact was returned. Improvement of a heavier method that has left the rival unbeaten. A family assignment the measurement note was asked to leave for a later choice.

**Traceability.** Every measured cell points at a baseline print or a named file. Every said cell points at the page that published it.

On a later evaluation morning the same note grows into a benchmark draft. [T45](T45-llm-evaluation.md) states that later bar.

## 14. Course lookup

Open this topic when a course morning needs a baseline, a leakage-safe split, a seasonal rival, or a metric named before a family.

- **Week 1 Day 02.** Leaders' figures arrive. The morning designs metrics, runs simple baselines, and writes an approach memo. This topic carries the measurement half: metric before family, said versus measured, leakage, person-level versus row-level splits, and seasonal naive beside mean and last-value naive. Family assignment for the rehearsal client stays with the day's files.
- **Week 3 Day 04.** A built path is scored. This topic carries the shared measurement habit: a decision rule before scores, a held-out slice, a slice that carries the harm, and a forecast scored on the later window. Product-evaluation protocol, judges, and error analysis sit in [T45](T45-llm-evaluation.md) and [T47](T47-error-analysis.md).

The [course map](course-map.md) lists the other topics those mornings typically need. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic stays a lookup. Lab answers stay in the day's files.

## 15. Review, transfer, and further reading

### Review questions

1. What is a baseline, and which rivals belong in the professional set?
2. Which five questions design a metric before a family?
3. Why does a leader's figure remain a claim after you can point at the page?
4. Why can dummy accuracy look strong while miss-recall is zero?
5. Recite the eight leakage questions. Which one does a post-outcome column fail?
6. Why does a repeating identity require a person-level split?
7. Which TRIPOD+AI items cover partition, leakage, and predictor timing?
8. Define seasonal naive, mean, and last-value naive. When do MAE, MASE, and pinball bind, and why is MAPE a poor default?
9. Why are residuals a different object from forecast errors?
10. On Qasr Gate, which missed-slot line and which arrival line did the measurement use?
11. What must a measurement design note contain and leave unclaimed?
12. Which measurement rules stay the same from an early desk baseline to a later held-out score?

### Transfer prompt

Choose a real desk you know: a port gate, an insurer's claims intake, a municipal permit counter, a factory spare-parts store, a university admissions office. Keep Al-Waha names off the page.

Write one page. Name one operational decision and design the metric. Name one leader figure, mark it as a claim, and name the baseline that would have to print before you trusted a size. Name one place a row-level split would leak, and the person-level split you would use instead. If the desk scores a miss, write dummy majority accuracy beside miss-recall. If the desk plans a monthly count, name seasonal naive, mean, and last-value naive as rivals. Name one column you would leave unread because it would be absent at prediction time. Name one piece of evidence that would change the rival or the split.

Bring the page to the next teaching morning. Keep rehearsal-client family assignments off the page.

### Further reading

Public sources are summarized. Open the page when you need the primary statement.

- Google, Rules of Machine Learning. https://developers.google.com/machine-learning/guides/rules-of-ml
- Google SRE, service level objectives. https://sre.google/sre-book/service-level-objectives/
- NIST AI RMF, Measure. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- Hyndman and Athanasopoulos, *FPP3*. https://otexts.com/fpp3/toolbox.html , https://otexts.com/fpp3/accuracy.html , https://otexts.com/fpp3/tscv.html
- Kaufman, Rosset, and Perlich, TKDD 2012. https://dl.acm.org/doi/10.1145/2382577.2382579
- Kapoor and Narayanan, 2023. https://arxiv.org/abs/2207.07048
- REFORMS, 2024. https://www.science.org/doi/10.1126/sciadv.adk3452
- TRIPOD+AI, BMJ 2024. https://www.bmj.com/content/385/bmj-2023-078378
- scikit-learn dummy estimators and GroupKFold. https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html , https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html
- Eugene Yan, task-specific evals. https://eugeneyan.com/writing/evals/
- Saito and Rehmsmeier, 2015. https://doi.org/10.1371/journal.pone.0118432
- Hamel Husain and Shreya Shankar, evals FAQ. https://hamel.dev/blog/posts/evals-faq/
- Chip Huyen, AI engineering pitfalls. https://huyenchip.com/2025/01/16/ai-engineering-pitfalls.html
- Andrew Ng, data-centric AI. https://www.deeplearning.ai/the-batch/data-centric-ai-development-part-2-a-critical-shift-in-perspective
- Akidau et al., VLDB 2015. https://www.vldb.org/pvldb/vol8/p1792-Akidau.pdf
- Roberts et al., 2021, and RSNA CLAIM Item 20. https://www.nature.com/articles/s42256-021-00307-0 , https://rsna.github.io/claim/item-20.html
- Course frames: `Lecture Notes/frameworks.md`, metric before family, and metric with a denominator.

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **Baseline.** The simple score a heavier method must beat.
2. **Metric before family.** Unit, clock, success event, slice, rival.
3. **Said, counted, measured.** Three kinds. A said number stays out of a measured cell.
4. **Professional rivals.** Current process, dummy, heuristic, keyword, closed list, seasonal, mean, last-value.
5. **Uneven classes.** Dummy accuracy beside miss-recall.
6. **Leakage.** Eight questions. A post-outcome column stays unread.
7. **Person-level versus row-level.** Hold out the identity the desk will see.
8. **Honest line, leaking line.** The measurement uses the honest line.
9. **Seasonal naive.** Last year's same month, scored on a later window.
10. **MAE on one series.** MASE across units. Pinball on a quantile. MAPE is a poor default.
11. **Residuals versus forecast errors.** Fit window versus later window.
12. **Qasr Gate.** Agent-level miss split. Keyword share marked weak. Seasonal naive MAE as the arrival rival.
13. **Refuse.** Family before metric. Claim in a measured cell. Row-level leak. Shuffled months.
14. **Artifact.** Measurement design note: metric, split, rival, honest print, reopener.
