# T28 — Forecasting for operations

This topic is about **forecasting for operations**. The decision it trains is: when a later count or a later wait should start from a seasonal baseline, when a calendar or a campaign notice changes the later window, what a heavier method must beat, and what evidence would reopen the choice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **forecast** is a statement about a future count or a future value. An operations desk uses that statement to staff a gate, open a session, hold a cover level, or plan a campaign week. The statement is useful only when the unit, the clock, the later window, and the rival are named.

This topic trains four operational forecast jobs. **Demand** is the count of work that will arrive: trucks, applications, calls, or sessions. **Wait** is a later duration, such as median minutes from arrival to first service. **No-show** is a later count of booked units that did not arrive. **Campaign load** is the extra demand, wait, or desk work that a dated notice adds on top of the ordinary season.

The decision is practical. Start with a **seasonal baseline**: copy the last observed value from the same season. Score that line, a mean line, and a last-value line on a later window the method never trained on. Keep the closer simple line as the rival. Add calendar effects and campaign effects only when those effects are known in advance and beat the seasonal line on that same later window. Refuse a language model asked to "predict the busy months." Refuse a score computed on the fit window and presented as a forecast evaluation. Refuse a plan that copies last year's month after a notice has said the later month is a different month.

What would change the decision: a later window on which a calendar-adjusted or campaign-adjusted line beats the seasonal baseline; a structural break that ends the old season; a planning process that already copies last year's month inside the board's error tolerance; a staffing decision that needs a high quantile, so a point error is no longer the whole grade.

A weak engineer names a model first, shuffles months, reports a tidy residual, and copies last year through a campaign. A stronger engineer names the series, prints the seasonal baseline, scores the later window, and writes the notice that would make last year the wrong copy.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a client outcome the client can rerun. Session plans, gate rosters, inspection calendars, and campaign desks spend money on a later count. A plan that misses the busy months leaves empty chairs in a quiet month and queues in a busy month.

The competency under load is choosing the smallest approach that can work. A future count lives in a time series. The first candidate is a seasonal baseline. Chip Huyen lists call-volume prediction among generative-model misuses. A monthly count is a time-series job.

Google Rule 1 tells a team to launch without machine learning when a heuristic will do. Rule 2 tells the team to design metrics first. Rule 33 tells the team to train until a date and test after that date.

A board pack that says "demand will rise" is a **claim** until a file or a baseline supports a size. A vendor AI planner still has to beat the seasonal line on the later window.

Later, evaluation returns to the same idea. A campaign notice can change the later window. Residuals on the fit window leave that later window unscored. Capacity work also consumes a forecast: a peak on a surge file is a later count.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define a forecast, a time series, a forecast origin, a horizon, a seasonal period, and a later window.
2. Separate demand, wait, no-show volume, and campaign load. Name the unit and the clock of each.
3. Define mean, last-value naive, seasonal naive, and drift. Explain why seasonal naive is the first rival on a seasonal operations series.
4. Train on earlier periods and score on a later window. Explain why a random month split is temporal leakage.
5. Distinguish a residual on the fit window from a forecast error on the later window.
6. Compute mean absolute error on one series. Say when RMSE, MASE, and pinball bind. Refuse MAPE as the default.
7. Treat calendar effects as predictors known in advance: working days, closed days, moving holidays, and published hours.
8. Treat a campaign notice as a distribution change. Score the later window the notice actually changed.
9. Separate a no-show volume forecast from a booking-level no-show score.
10. Write a forecast note that names the series, the rival, the later-window error, the refused heavier family, and the reopener.
11. Transfer the method to a parallel desk without using rehearsal-client files.

## 4. Prerequisites

Read [T16 — Baselines and measurement design](T16-baselines-measurement.md) before this topic. T16 trains the habit this topic spends: name the unit, the clock, the success event, the slice, and the rival; mark a leader's figure as a claim; treat a baseline print as a measurement; keep the current process as a rival.

Helpful nearby topics, if you already have them open: [T04](T04-outcome-metrics.md) for the outcome the forecast serves; [T07](T07-sql-messy-data.md) when the series must be counted from a register; [T19](T19-systems-of-record.md) when event time and processing time disagree; [T26](T26-approach-families.md) when the forecast sits beside other families; [T27](T27-classical-ml.md) when a booking-level no-show score is proposed; [T47](T47-error-analysis.md) when a later window misses; [T51](T51-cost-capacity.md) when a forecast later drives a peak.

This topic spends T16's measurement habit on later counts.

## 5. Mental model

Hold eight pictures.

**A series is a clocked sequence.** A **time series** is observations indexed by time. The **forecast origin** is the last time the method may see. The **horizon** is how far ahead the desk needs the statement.

**The seasonal baseline comes first.** Hyndman and Athanasopoulos treat mean, naive, seasonal naive, and drift as benchmarks. Seasonal naive copies the last observed value from the same season. For monthly data, every future March equals the last observed March. A heavier method has to beat that copy.

**Four jobs, four units.** Demand is arrivals. Wait is a duration. No-show volume is missed bookings. Campaign load is the extra count a dated notice adds. MAE stays inside one unit. Cross-unit comparison needs a scaled error.

**The later window is the decision window.** Train on earlier periods. Score later periods the method never saw. Residuals live on the fit window. Forecast errors live on the later window.

**The calendar is known in advance.** Working days, closed Fridays, published hours, and moving holidays can be written at the origin. An announced campaign date is the same kind of fact. An unannounced campaign date is a claim.

**A campaign is a distribution change.** Seasonal naive assumes the later March behaves like the last observed March. A campaign notice says the later month is a different month. Score the window the notice changed. Keep the seasonal line as the rival.

**A baseline is a rival.** Copying last year, using a mean, or using last month are baselines. A weak honest seasonal line still counts. A leaking line scored on shuffled months or on the fit window is unusable.

**The forecast serves a decision.** Google Rule 25: the quality of the decision the desk takes matters more than a decorative metric. A point forecast can serve a monthly plan. A high quantile can serve a cover level.

The loop: name the series and the decision; mark leader figures as claims; print seasonal, mean, and last-value lines; score the later window; add calendar or campaign terms only as scored rivals; write the reopener.

## 6. Decision rules

Use these rules when a folder asks for a planner, a dashboard, or an "AI forecast."

1. Name the decision before the method.
2. Name the unit, the clock, and the system of record. Event time is when the work arrived. Processing time is when a system typed the row.
3. Mark every figure as said, counted, or measured.
4. Start with seasonal naive on a seasonal series. Print mean and last-value naive beside it.
5. Train on the past. Score on a later window. A shuffled month split is leakage.
6. Score forecast errors. Leave residuals on the fit window.
7. Use MAE on one series. MASE binds across units. Pinball binds on a quantile. MAPE is a poor default.
8. Add a calendar effect only as a scored rival.
9. Treat a campaign notice as a later-window change.
10. Keep no-show volume and booking-level no-show apart.
11. Keep a language model off the first tool for a monthly count.
12. A heavier method ships only if it beats the closer simple line on the same later window and still meets cost, latency, privacy, and ownership gates.
13. Write the reopener: break, calendar, campaign, or quantile decision.
14. Keep identifying rows out of prompts.
15. In a health setting, keep the forecast operational. A clinician assigns urgency.

## 7. Foundations at working depth

### 7.1 Time series, origin, horizon, and clocks

A time series used for operations is a counted sequence: one value per hour, day, week, or month. Missing periods, duplicated periods, and mixed clocks are data-quality facts. Repair them before a method is named.

The forecast origin is the last period the method may use. A plan written at the end of 2025 for 2026 has origin December 2025 and horizon twelve months. A year-ahead plan has to score a year-ahead window. Hyndman notes that residuals are usually one-step, while forecast errors can be multi-step.

**Event time** is when the truck arrived, the wait started, the slot was missed, or the campaign visit occurred. **Processing time** is when a clerk or an interface recorded the row. A wait series built from typing time will forecast the recording habit. Name both clocks when a mart and a register disagree.

The **system of record** holds the series: the register, the gate log, the slot book, or the monthly volume table. A slide remains a display.

### 7.2 Four operational series

**Demand.** Arrivals or work in a named period. The decision is a plan: sessions, lanes, or inspectors. Yearly season is why seasonal naive is the first rival.

**Wait.** A duration, often median minutes, or a count beyond a named threshold. Wait sits downstream of demand, staffing, and service time. Name median, mean, or threshold count. Open cases still waiting belong in a current-wait definition.

**No-show volume.** Booked slots the named party missed, counted by period. The decision is overbooking, reminder staffing, or released-slot recovery. A reminder-workflow change can break last year's no-show month.

Predicting whether *this* booking will miss is a classification job: a miss label, features before the slot, and a split that holds out the person. That job belongs with [T27](T27-classical-ml.md). Volume forecast and booking score live in different units.

**Campaign load.** Extra work a dated campaign creates: a spike, a raised level, or a pull-forward that empties the following month. A mid-month start needs a week or day grain, or a documented split of the month.

Forecast each series the decision uses. Convert demand into wait only through a named staffing rule.

### 7.3 Mean, naive, seasonal naive, and drift

Hyndman and Athanasopoulos define four benchmark methods.

The **mean method** sets every future value equal to the average of the training window. It ignores season and recent level. On a series with a quiet summer and a busy autumn, the mean sits between the two and misses both.

**Last-value naive** sets every future value equal to the last observation. It can work on a slowly drifting series. On a seasonal operations series it carries December's quiet or November's peak into every later month.

**Seasonal naive** sets each forecast equal to the last observed value from the same season. With monthly data, every future February equals the last observed February. Hyndman's formal statement uses the seasonal period *m* and the number of complete seasons in the horizon. The working sentence is enough: copy last year's same month.

**Drift** draws a line from the first training observation to the last and extends that line. It can help a series with a steady trend and little season. It is a further rival when the plot shows a slope.

Plot the series before choosing. A plot shows season, trend, a level shift, a campaign spike, and a closed month.

### 7.4 Training window, later window, and temporal leakage

Hyndman evaluates forecast accuracy with genuine forecasts. The training window estimates any parameters. The later window scores the forecasts. The later window should be at least as long as the horizon the desk needs. An operations desk often holds out the latest full year, because that year is the closest picture of the year the plan will meet.

Temporal leakage is any path by which later periods influence the forecast that is then scored on those periods. A random shuffle of months places later months in training. A scaler or seasonal index fitted on the full file uses the later window. A campaign flag filled from a notice that existed at the origin can be legitimate. A campaign flag filled from the observed lift is leakage.

Google Rule 33 is the engineering form: if the model is based on data until a date, test it on data after that date. Kapoor and Narayanan's leakage checklist includes time order for the same reason.

One later year is enough to choose a family on a first morning. A later build should roll the origin. Hyndman's time-series cross-validation moves the origin forward: train on an early stretch, score the next stretch, then extend the training window and score again. Each training window uses only earlier periods. One lucky year can hide a seasonal break.

### 7.5 Residuals and forecast errors

A **fitted value** is the value a method produces for a period inside the fit window. A **residual** is the observation minus that fitted value. Residuals check whether the method has used the information in the fit window. Hyndman looks for residuals that are uncorrelated and have mean near zero. Those checks can show leftover pattern. Several methods can leave tidy residuals and still forecast poorly.

A **forecast error** is the later observation minus the forecast that was made for that later time. Forecast errors are calculated on the later window the decision actually uses.

Hyndman separates the two objects in two ways. Residuals are calculated on the training set. Forecast errors are calculated on the test set. Residuals are based on one-step forecasts. Forecast errors can involve multi-step forecasts. The size of the residuals is not a reliable indication of how large true forecast errors are likely to be. The accuracy of forecasts can only be determined on data that were not used when fitting the model.

A session plan that copies last year's months can show small residuals on last year's fit, because last year resembled the year before. A later notice can change the later window. Scoring the fit window, or copying the fit window into the later window, reports residuals and calls them a forecast evaluation.

### 7.6 Error measures: MAE, RMSE, MAPE, MASE, and pinball

A forecast error stays in the units of the series. A truck-count error and a wait-minute error need a scaled comparison.

**MAE** averages the absolute forecast errors on the later window. A method that minimizes MAE leads to forecasts of the median. On one operations series, MAE is the readable decision number. The closer of seasonal naive, mean, and last-value naive on MAE is the rival a heavier forecast must beat.

**RMSE** squares the errors, averages, and takes the square root. It binds when a single large miss is the harm, such as a month the plan cannot staff.

**MAPE** divides each absolute error by the observed value. It is undefined at zero, unstable near zero, and it penalizes over-forecasts and under-forecasts unequally. A closed month makes MAPE fail. Hyndman and Athanasopoulos prefer MAE on one series and a scaled error across series. MAPE is a poor default.

**MASE** scales each forecast error by the in-sample MAE of a naive rival. For a seasonal series the scaling rival is seasonal naive on the training window. A MASE below 1 means the forecast beat that in-sample rival. MASE binds across units, or when a board wants a scale-free sentence. On one monthly demand series, MAE remains the decision number.

**Pinball**, also called the quantile score, grades a quantile forecast. A planner who staffs to a 0.90 cover cares about that high quantile. Hyndman's form uses a factor of 2: if the observation is below the forecast, the score is `2(1 − p)` times the gap; otherwise it is `2p` times the gap. Many libraries omit the 2. Say which form you used. At `p = 0.5`, pinball matches absolute error, up to that factor. Under-forecasting a high quantile is penalized more heavily. A candidate can look closer on point MAE and still fail the cover-level decision.

Report the later window, the horizon, the unit, and the measure.

### 7.7 Calendar effects

A **calendar effect** is a change caused by the published calendar: working days in a month, a closed weekday, a moving holiday, shortened hours, or a published roster change.

Hyndman treats calendar predictors as useful because their future values are known at the origin. A holiday indicator, a day-of-week indicator, and a trading-day count can enter a forecast without waiting for a future economic release. Easter is the textbook moving holiday: the date changes across years, and the effect can last several days. On monthly data it can fall in March or April, and a split month can take a proportional indicator.

Local calendars have the same structure. A published rule can treat Friday as closed or reduced-hours. A moving holiday can shorten one month and lengthen the next. A Ramadan-hours circular can change arrival timing while the yearly season keeps its shape. Those facts belong on the origin. They stay operational.

A working-day rival divides last year's same month by last year's working days, then multiplies by this year's working days. It ships when it beats raw seasonal naive on the later window. Score it before shipping it.

Closed days change the grain. A daily series that stores closed Fridays as zeros makes a weekly season look like a collapse. Drop closed days from a working-day series, or keep them and name the zeros as closed.

A heavier method can take calendar indicators. With an intercept, use one fewer indicator than the number of categories. The FDE habit is earlier: write the published calendar, build the simple calendar rival, and score it.

### 7.8 Campaign effects and other interventions

An **intervention** is a dated event that changes the series: a campaign, a rule change, a stoppage, a new reminder workflow. Hyndman models a one-period intervention as a spike and a permanent level change as a step. Operations desks often meet those two forms.

A **campaign notice** is an in-force or announced statement that a named campaign will run in a named window. The notice is a fact about the calendar of work. The lift is a forecast. Last year's same month is the rival. If the notice says later demand is a different later month from last year's month, seasonal naive can fail. Score the later window, and build a campaign-adjusted rival.

A simple campaign rival adds a lift estimated from an earlier campaign of the same kind, or scores the planner's campaign plan as a rival. The current planning process is a baseline. An unscored campaign plan is a claim.

Pull-forward matters. A campaign can move visits from the following month into the campaign month. Score the campaign window and the following window together.

A notice that arrives after the plan was frozen changes the later window. Name that window, read it from the demand file, and leave the counts in that file. Residuals on last year's ordinary months answer a fit-window question.

### 7.9 When seasonal naive fails

Seasonal naive fails in named ways. Write the failure, then score a rival.

A **structural break** ends the old season: a new terminal, a new booking rule, a new site, or a permanent hours change. A **moving calendar** shifts a holiday across month boundaries. A **campaign** lifts or moves the later window. A **trend** that seasonal naive ignores can accumulate over a long horizon. A **short history** with only one earlier season makes seasonal naive a single copy of one unusual year. A **definition change**, such as a new no-show rule or a new wait start event, makes last year a different unit.

Seasonal naive can also win for a long time. A heavier method that fails to beat it on the later window stays off the desk. Google Rule 1 still applies: launch the heuristic when the heuristic clears the gate.

### 7.10 Heavier methods, language models, and the roster

A seasonal method with trend, such as Holt-Winters, can carry level, trend, and season. An ARIMA model can carry autocorrelation and season after differencing. A regression with seasonal indicators, calendar predictors, and a campaign spike can use facts known in advance. A gradient-boosted tree on lag features can fit a rich history and still leak if the lags are built from the later window.

Each of those methods is a candidate after the seasonal baseline is printed. Each still trains on the past and scores on the later window. Each still has to beat the closer simple line on MAE, or on pinball if the decision is a quantile. A method that wins on residuals and loses on the later window stays off the plan.

When the desk staffs to a cover level, a point forecast of the median wait can look accurate and still leave the 0.90 wait uncovered. Pinball grades that cover. A wide interval that always covers leaves the desk unable to staff.

A language model can draft a paragraph about a busy season. The paragraph is a claim until it matches the series. A language model can still extract a campaign date from a notice, after a human confirms the date; draft the forecast note from a measured table; or retrieve the published calendar and cite the page in force. Those are extraction, drafting, and retrieval jobs. The count itself stays a time-series job.

A forecast becomes an operations decision through a named rule. Open sessions equal forecast demand divided by slots per session, rounded by a written rule. Staff lanes equal a quantile of arrivals when the harm is a queue. Hold a cover of inspectors equal to campaign load plus ordinary load. A demand MAE of a few trucks can still miss a lane if the rounding rule is coarse. Report the forecast error and the decision error when both are available.

## 8. Worked example on a parallel case

North Quay Port Authority is invented. It runs a truck gate, a slot book, and an inspection desk. The figures below belong to this parallel case. Identifying haulier rows stay out of prompts.

The operations director asked for "an AI planner, live before the autumn peak, that predicts demand, wait, missed slots, and the inspection campaign." That sentence is a claim. The first work is four series, seasonal baselines, a calendar check, and a campaign window.

### 8.1 Name the four series

**Demand.** Unit: truck arrivals at the gate in a calendar month. Clock: event month of arrival. System of record: the gate log. Decision: how many lanes to roster.

**Wait.** Unit: median gate wait in minutes, from arrival to first service. Clock: event time of arrival. System of record: the gate log. Decision: whether the roster holds the published wait aim.

**No-show volume.** Unit: booked inspection slots whose haulier did not arrive, counted by month. Clock: event month of the slot. System of record: the slot book. Decision: how many slots to release back to the book.

**Campaign load.** Unit: extra inspection visits in a named campaign window. Clock: the campaign notice dates. System of record: the inspection desk log plus the campaign notice. Decision: how many extra inspectors to hold.

Friday is a closed gate day on the published calendar. That calendar fact is known in advance.

### 8.2 Demand: seasonal baseline first

The invented monthly truck arrivals are:

| Month | 2024 | 2025 | 2026 |
| --- | --- | --- | --- |
| January | 310 | 318 | 322 |
| February | 295 | 301 | 308 |
| March | 340 | 348 | 351 |
| April | 280 | 286 | 290 |
| May | 265 | 272 | 275 |
| June | 250 | 256 | 259 |
| July | 270 | 278 | 281 |
| August | 300 | 307 | 311 |
| September | 355 | 362 | 368 |
| October | 390 | 398 | 404 |
| November | 410 | 418 | 423 |
| December | 360 | 367 | 372 |

Train on 2024 and 2025. Score 2026. The mean of the training window is 322.3 trucks. Last-value naive uses December 2025, 367, for every 2026 month. Seasonal naive uses the 2025 value of the same month.

On 2026, mean MAE is 43.1 trucks. Last-value naive MAE is 53.2 trucks. Seasonal naive absolute errors are 4, 7, 3, 4, 3, 3, 3, 4, 6, 6, 5, 5. Their sum is 53. Seasonal naive MAE is 4.4 trucks. Seasonal naive is the closer simple line. A heavier demand forecast must beat 4.4 MAE on this same later window.

In-sample seasonal naive MAE on 2025 versus 2024 is 7.17 trucks. Seasonal naive on 2026 has MASE 0.62. Mean has MASE 6.01. Last-value naive has MASE 7.42. MAE remains the decision number on this one series. MAPE stays off the decision.

### 8.3 Wait and no-show volume

Invented median gate wait, in minutes:

| Month | 2024 | 2025 | 2026 |
| --- | --- | --- | --- |
| January | 18 | 19 | 19 |
| February | 17 | 18 | 18 |
| March | 22 | 23 | 24 |
| April | 16 | 17 | 17 |
| May | 15 | 16 | 16 |
| June | 14 | 15 | 15 |
| July | 16 | 17 | 18 |
| August | 19 | 20 | 20 |
| September | 24 | 25 | 26 |
| October | 28 | 29 | 30 |
| November | 31 | 32 | 33 |
| December | 25 | 26 | 27 |

Train on 2024 and 2025. Score 2026. Seasonal naive MAE is 0.5 minutes. Mean MAE is 4.9 minutes. Last-value naive MAE is 6.1 minutes. Seasonal naive is the closer simple line. A wait MAE of 0.5 minutes and a demand MAE of 4.4 trucks live in different units. If the board wants one sentence across the two series, MASE binds.

Invented monthly no-show counts:

| Month | 2024 | 2025 | 2026 |
| --- | --- | --- | --- |
| January | 42 | 44 | 45 |
| February | 40 | 41 | 43 |
| March | 48 | 50 | 51 |
| April | 38 | 39 | 40 |
| May | 36 | 37 | 38 |
| June | 34 | 35 | 36 |
| July | 37 | 38 | 39 |
| August | 41 | 43 | 44 |
| September | 50 | 52 | 53 |
| October | 55 | 57 | 58 |
| November | 58 | 60 | 61 |
| December | 47 | 49 | 50 |

On 2026, seasonal naive MAE is 1.08 missed slots. Mean MAE is 6.5. Last-value naive MAE is 7.2. Seasonal naive is the closer simple line for no-show volume.

A vendor then offers a model that scores whether a named booking will miss. That offer needs a miss label, features that exist before the slot, and a split that holds out the haulier. The monthly count the roster uses stays a volume forecast. North Quay writes both jobs on the note and keeps the booking score off the monthly-count cell.

### 8.4 Calendar check on February

February 2026 held 18 working gate days. February 2025 held 20. A working-day rival takes February 2025, 301 trucks, divides by 20, and multiplies by 18, which gives 270.9. Observed February 2026 was 308. The raw seasonal error is 7 trucks. The working-day rival misses by 37.1 trucks. On this later February the calendar adjustment over-corrected. North Quay keeps raw seasonal naive for demand, and keeps the working-day line in the notes as a scored rival that lost.

A moving holiday is a reason to build the calendar rival. The later window decides whether that rival ships.

### 8.5 Campaign load on a later window

A notice dated in late 2026 says a pre-season inspection campaign will run in February and March 2027. The notice states that campaign-month inspection demand is a different later month from last year's month. Seasonal naive would copy February 2026, 308 trucks, and March 2026, 351 trucks.

The later window arrives. February 2027 gate demand is 412. March 2027 gate demand is 448. Seasonal naive MAE on those two months is 100.5 trucks. Last year's copy missed the campaign.

A campaign-adjusted rival adds a lift of 90 trucks, estimated from an earlier campaign of the same kind: February 398 and March 441. MAE on the two months is 10.5 trucks. The campaign-adjusted line beats seasonal naive on the window the notice changed. North Quay still reports ordinary-month 2026 MAE beside the campaign window.

The inspection-desk series is scored on the same campaign window. Residuals on 2025 ordinary months stay in the fit notes.

### 8.6 A quantile cover for November

The roster lead staffs November to a 0.90 cover of truck demand. Observed November 2026 is 423. Seasonal naive point forecast is 418.

Three invented 0.90 quantile forecasts are graded with Hyndman's pinball form, factor of 2 included.

- Candidate A forecasts 430. Observation 423 is below 430. Pinball = 2 × 0.10 × (430 − 423) = 1.40.
- Candidate B forecasts 450. Observation 423 is below 450. Pinball = 2 × 0.10 × (450 − 423) = 5.40.
- Candidate C forecasts 410. Observation 423 is above 410. Pinball = 2 × 0.90 × (423 − 410) = 23.40.

Candidate C sits closer to 423 than Candidate A does, and still fails the cover-level decision. Pinball binds because the decision is a high quantile. Point MAE remains the grade for the monthly plan.

### 8.7 Write the forecast note

The note records four series, the 2026 seasonal MAE values for demand, wait, and no-show volume, the February calendar rival that lost, the 2027 campaign window that seasonal naive missed, the campaign-adjusted rival that won that window, and the November pinball grade. Leader sentences stay claims. The family for each monthly count is forecast, with seasonal naive as the rival.

North Quay keeps a language model off the demand method, a shuffled month split off the score, MAPE off the default, residuals on 2025 as fit notes, a booking-level no-show score off the volume cell, and the losing February working-day adjustment in the notes. It writes the reopener: a new gate, a new closed-day rule, or a campaign notice of a new kind.

## 9. Judgment under client constraints

A board wants one number. Give the later-window MAE, the rival it beat, and the unit. If wait and demand both matter, add MASE or keep two sentences.

A sponsor wants the planner before the season. Print the seasonal baseline from the volume table. A heavier model waits until it beats that print.

A vendor wants MAPE because the percent looks small. Reply with MAE in the units the desk staffs.

A planner wants to copy last year through a campaign. Ask for the notice. If the notice changes the later window, score that window.

A data team wants to train on the later year. That year is the decision window.

A health-cluster client may ask for a visit-demand forecast and for urgency ranking in the same meeting. Keep the forecast operational. A clinician assigns urgency. Emergency wording is handed to a human.

Keep identifying rows in the zone the client allows. Copying last year's month needs the volume table.

A person who already owns the roster decision stays the owner. The forecast informs that person.

Judgment is the note: series, window, rival, later-window error, refused family, reopener.

## 10. Where this appears in an FDE engagement

Forecasting appears whenever a later count drives staff, slots, stock, or a campaign desk. Rehearsal-client files keep their own counts.

**Discovery.** Mark busy-month, wait, missed-slot, and campaign sentences as claims. Ask which system holds the series, which clock starts the wait, and which calendar the desk publishes. A planner who copies last year's month has named a baseline you can print.

**Measurement and approach.** Print seasonal, mean, and last-value lines. Score a later window. Write forecast when the job is a future count. Write classical machine learning for a booking-level score. Write no-model when last year's month already meets the board's tolerance. Write blocked when a person owns the decision.

**Build and evaluation.** Train on the past. Keep calendar and campaign facts as origin-time predictors. Score forecast errors on the later window. After a campaign notice, score the window the notice changed. Leave residuals on the fit window.

**Handover.** Leave the volume table, the calendar, the campaign notices, the baseline, the later-window score, and the reopener.

The rehearsal client for this program is the fictional Al-Waha Health Cluster. Topics leave that client's answers in the day's files. When a course morning uses a monthly plan, a seasonal rival, a later window, or a campaign notice, open this topic for the method. Read the day's files for that client's counts.

Questions to carry into any client: which later count the roster uses; which system and clock hold the series; what the three simple lines print on the later window; which calendar facts are known at the origin; whether a campaign notice changed the later window; whether the decision is a point plan or a quantile cover; which slide figure is still a claim.

## 11. Failure modes

These failures are generic. They ship a missed busy month behind a tidy chart.

A model name arrives before the series. Mean is the only rival, and the seasonal copy stays unprinted. Months are shuffled, so later periods leak into training. Residuals on the fit window are reported as forecast accuracy. Last year is copied through a campaign notice. Calendar effects are ignored, or a working-day adjustment ships with no later-window score. MAPE becomes the board number on a series that can touch zero. Wait minutes are averaged with demand trucks. A cover-level decision is graded with a point error. A booking-level miss score is placed on the volume cell. A language model is treated as the planner. A said busy-season percent enters the measured cell. One lucky later year is treated as settled. The conversion rule from count to roster is missing. Identifying rows enter a prompt.

A weak engineer presents a model. A stronger engineer presents a series, a seasonal rival, a later-window error, a calendar check, a campaign window, and a reopener.

## 12. Field checklist

- Name the decision, the four series if the desk uses them, the unit, the clock, and the system of record.
- Mark leader figures as claims. Measure with a baseline on a later window.
- Plot the series. Print mean, last-value naive, and seasonal naive.
- Train on earlier periods. Score a later window at least as long as the horizon.
- Report MAE. Add RMSE, MASE, or pinball when those decisions bind. Keep MAPE off the default.
- Keep residuals on the fit window. Score forecast errors on the later window.
- Score calendar and campaign rivals on the later window. Score the following window if pull-forward is plausible.
- Keep booking-level no-show scoring on a classification path.
- Keep a language model off the first tool for a monthly count.
- Convert the forecast to a roster with a written rule. Roll the origin. Write the reopener.
- Keep identifying rows inside the allowed zone. In a health setting, leave urgency with a clinician.

## 13. Artifact or evidence

The learner should be able to produce a **forecast note**. A later planner must be able to reprint the rival and see why it was kept.

The note contains: the decision the forecast serves; each series with name, unit, clock, grain, and system of record; leader figures marked as claims; the training window, the later window, and the horizon; MAE of seasonal naive, mean, and last-value naive on the later window, with the closer simple line named as the rival; MASE when units are compared; pinball when the decision is a quantile; calendar facts known at the origin, and the later-window score of any calendar rival; campaign notices, the later window they changed, and the score of seasonal naive against any campaign-adjusted rival; the refused heavier family; the conversion rule from forecast to roster, if the desk needs one; limitations such as short history, one later year, or definition changes; and the reopener.

The note leaves unclaimed: a residual presented as a forecast score; a shuffled-split score; a said figure in a measured cell; a campaign window scored on ordinary months; a booking-level score presented as a volume forecast; identifying rows.

Traceability: a reviewer can see which file held the series, which window was scored, which rival won, and which notice would reopen the choice.

## 14. Course lookup

Open this topic when a course morning needs an operational forecast, a seasonal baseline, a later-window score, a calendar effect, or a campaign effect.

| Day | Why this topic is on the map |
| --- | --- |
| Week 1 Day 02 | The morning matches named problems to approach families. A future count starts with a seasonal baseline. Seasonal naive, mean, and last-value naive are scored on later data with MAE. MASE and pinball bind on named decisions. MAPE is a poor default. Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves those printed lines in the lab files. |
| Week 3 Day 04 | Evaluation covers counts as well as language. Residuals on the fit window are a different object from forecast errors on the later window. A campaign notice can change the later window. Score that window. Leave the counts in the demand file. Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that score to the lab. |

The [course map](course-map.md) lists the topics each day typically needs. A topic pointer leaves day unlocks and lab answers to the course.

## 15. Review, transfer, and further reading

### Review questions

1. Why does the seasonal baseline come first on an operations forecast?
2. How do demand, wait, no-show volume, and campaign load differ?
3. Define mean, last-value naive, seasonal naive, and drift.
4. Why is a shuffled month split leakage?
5. How does a residual differ from a forecast error?
6. When do MAE, RMSE, MASE, and pinball bind, and why is MAPE a poor default?
7. Why must a calendar rival still be scored?
8. Which window must be scored after a campaign notice?
9. Why is a booking-level no-show score a different job from a volume forecast?
10. Why is a language model the wrong first tool for a monthly count?
11. What must a forecast note contain?
12. On North Quay, what happened on 2026 demand, February's working-day rival, and the 2027 campaign window?

### Transfer prompt

Choose a real desk you know: a port gate, a municipal counter, an insurer's claims intake, a logistics control tower, a benefits office, a private clinic group's appointment desk. Keep rehearsal-client names off the page.

Write one page. Name one demand series, one wait series, one no-show volume series, and one campaign-load series, with unit and clock. Name the seasonal baseline you would print first and the later window you would score. Name one calendar fact known in advance, and one campaign that could change a later month. Say whether the decision needs a point plan or a quantile cover. Mark one leader figure as a claim. Name one job for which a language model would be the wrong first tool. If the desk is clinical, write the sentence that keeps urgency with a clinician.

Bring the page to a teaching morning. Leave invented measurements off any live client file you do not hold.

### Further reading

Public sources are summarized. Open the page when you need the primary statement.

- Hyndman and Athanasopoulos, *Forecasting: Principles and Practice*, the forecaster's toolbox. https://otexts.com/fpp3/toolbox.html
- Hyndman and Athanasopoulos, useful predictors: holidays, seasonal indicators, trading days, interventions. https://otexts.com/fpp3/useful-predictors.html
- Hyndman and Koehler, 2006, the paper that introduced MASE.
- Google, Rules of Machine Learning, Rules 1, 2, 25, and 33. https://developers.google.com/machine-learning/guides/rules-of-ml
- Chip Huyen, *AI Engineering*, and the 16 January 2025 pitfalls note. https://huyenchip.com/2025/01/16/ai-engineering-pitfalls.html
- Kapoor and Narayanan, leakage types, including time order. https://arxiv.org/abs/2207.07048
- NIST AI Risk Management Framework, Measure. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf

Job pages and vendor planner prices date quickly. Treat any such figure as a snapshot. Nothing here is legal advice.

## 16. Instructor slide spine

Keep slides lean. One idea each. Leave this topic as the after-class reference.

1. **Title.** Forecasting for operations. Seasonal baseline first, later window scored, calendar and campaign named.
2. **Four series.** Demand, wait, no-show volume, campaign load.
3. **Seasonal naive.** Copy last year's same month. Mean and last-value sit beside it.
4. **Later window.** Train on the past. Score later. A shuffled month is leakage.
5. **Two errors.** Residuals on the fit window. Forecast errors on the later window.
6. **MAE first.** MASE across units. Pinball for a cover quantile. MAPE off the default.
7. **Calendar.** Working days, closed days, moving holidays. Known in advance. Still scored.
8. **Campaign.** A notice can change the later month. Score the window the notice changed.
9. **North Quay.** Seasonal demand MAE beats mean and last-value. February working-day rival loses. Campaign window breaks last year's copy.
10. **Two no-show jobs.** Monthly miss volume is a forecast. This booking's miss is a score.
11. **Refuse.** Language model as planner. Residuals as accuracy. Last year copied through a notice.
12. **Note.** Series, window, rival, later-window error, calendar, campaign, reopener.
13. **Course lookup.** Week 1 Day 02 chooses the family. Week 3 Day 04 scores the later window.
14. **Transfer.** Same method, a different desk. Rehearsal-client counts stay in rehearsal-client files.
