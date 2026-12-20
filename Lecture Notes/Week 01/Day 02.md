# Week 1 Day 02 — Measure the problems and choose the smallest approach

This chapter is the second morning of the four-week rehearsal. Yesterday you arrived, filed a least-privilege grant, kept secrets and private papers out of prompts, and interviewed people who live with the work. Today the leaders' numbers arrive. A figure on a page is a **claim** until a **baseline** prints it, or until you can point at the number in a file and still mark it as their figure. You match each named problem to an **approach family**, name the **system of record**, and write a reason. A language model is a later candidate. The first candidate is the cheapest family that can clear a measured gate: a query, a rule, a workflow, a table score, a seasonal forecast, extraction, retrieval, or a tool call. When a person already owns the decision, the work is blocked.

The rehearsal client remains the fictional Al-Waha Health Cluster. The worked example uses a municipal permit desk. Yesterday's chapter is [Week 1 Day 01](<Day 01.md>). Reuse [frameworks](../frameworks.md), the [artifact catalog](../artifacts.md), and [the engagement lifecycle](../00-engagement-lifecycle.md).

## 1. Field vignette on a parallel case

You return to the municipal permit desk of the invented city of Wadiyan. Yesterday the Director of Permits asked for "an AI counter, live before the construction season, that answers every applicant, books every inspection, and decides which files are urgent." You marked that sentence as a claim. You interviewed the inspection clerk and the records officer. You did not build a counter.

This morning the director's office sends a folder. Nine problems are listed. Several of the lines are definitions or clocks, even though the folder presents them as operational pain.

1. Applications come back to the neighborhood office because the named district does not match the cadastral map. A **cadastral map** is the official map of land parcels and districts.
2. Queue rows the clerks do not trust, because the same applicant appears twice under two spellings.
3. Applicants miss the inspection they were given.
4. The public counter is asked where an application stands.
5. Inspection sessions go out with empty chairs.
6. The board's "days to decision" chart.
7. Applicants call to ask for office hours, required drawings, and fee documents.
8. Monthly inspection plans miss the busy months.
9. The sponsor wants the assistant to set which files are urgent enough to jump the queue.

The folder also carries figures. The board pack prints a median days-to-decision and names the column the chart uses as the start of the wait. The permits director ranks money lines: missed inspections first, returned applications second, empty sessions third, and a count of calls about hours and documents. The sponsor's office attaches a claimed annual impact. A vendor note repeats a containment percent from a national municipal pilot and states that the pilot is not Wadiyan. **Containment**, in contact-center language, is the share of conversations a bot handles without handing the person to a human.

A junior engineer treats every line as a language-model job, because the sponsor asked for an AI counter. A forward deployed engineer reads each line as a decision. What is being decided? Who owns the decision? Where does the fact live? What harm follows a wrong answer? What unit is counted, from which clock, against which rival? Only then does a family appear.

You are still not building the assistant. You are measuring four samples, writing an approach memo, and ranking the nine problems without promoting a leader's wish into a fact.

## 2. Why this day exists in an FDE engagement

Week 1 Day 02 of the syllabus is applied machine learning and language-model foundations. The syllabus asks you to review core concepts and to compare prompting, retrieval, fine-tuning, agents, and traditional machine learning. Those bullets are easy to hear as a model survey. In the field they are a measurement morning. A survey that starts from model names will assign a language model to a query, a rule, a clock, or a person-owned decision.

Yesterday's competency was discovery. Today a second competency comes under load: **choose the smallest approach that can work**. The [competency model](../00-competency-model.md) states the rule. Name the decision, the user, the system of record, and the harm of a wrong answer. Prefer a query, a rule, a workflow, a table score, or a seasonal forecast when those families can clear a measured gate.

Google Rule 1 tells a team to launch without machine learning when a heuristic will do. Rule 2 tells the team to design metrics first. Huyen warns against generative models on jobs that already have a cheaper method. OpenAI tells a team to keep a deterministic path when that path can do the work. Anthropic notes that many applications need a single model call with retrieval.

You stay inside constraints, name the system that holds each fact, evaluate with a baseline and a leakage-safe split, and leave an approach memo. Leaders' numbers arrive. Match each problem to an approach family. Name the system of record.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Design a metric before naming a family: unit, clock, success event, slice, and rival.
2. Treat a leader's figure as a claim even after you can point at it, and treat a baseline print as a measurement.
3. Name a system of record, and name event time apart from processing time.
4. Name the professional baseline set, including dummy, heuristic, keyword, closed list, seasonal naive, mean, last-value naive, and the current process.
5. Explain leakage, illegitimate features, temporal leakage, and why a person split is required when the prediction unit is a person.
6. Define seasonal naive, mean, and last-value naive, and score a forecast on later data with MAE.
7. Define the approach families, and compare prompting, retrieval, fine-tuning, agents, and classical machine learning by job, cheaper rival, and typical failure.
8. Say when a language model is the wrong first tool, and treat two spellings as match, possible match, or non-match.
9. Work the method on a parallel case, and produce an approach memo and a brief that keep claims marked as claims.

## 4. Prerequisites, and a statement that the chapter does not cover the lab steps

Read [Week 1 Day 01](<Day 01.md>) and the front matter named there. You should already be able to separate a claim, a request, and a fact; to treat a document in force as stronger than a wish; and to keep protected material out of prompts. Yesterday you had no measurements. Today figures arrive. A leader's sentence from yesterday is still a claim until a file or a baseline supports it.

This chapter teaches the professional idea of measurement and approach choice. Lab commands, paste blocks, check strings, printed baseline lines, and the family assignment for the rehearsal client's nine problems belong to the student copy and to your own work after you open the files. A sentence that would let you skip that matching does not belong here.

Healthcare language stays operational. A clinician assigns urgency. The assistant does not diagnose, triage, or advise on care. Course laws are fictional. Real Saudi public context is background only, never legal advice.

## 5. Mental model

Hold six pictures.

**A symptom is a listing.** The line beside a problem id is why someone listed it. Ranked money lines are the director's ranking. A claimed annual impact stays a political figure until a measurement you hold supports a size.

**The metric comes before the family.** Name what is counted, from which clock, on which unit, for which success event, against which rival. Google Rule 2 and Google SRE practice both start here: a chart is untrusted until the indicator is named.

**The system of record holds the fact.** A dashboard can display a number. **Event time** is when the business fact happened. **Processing time** is when a system recorded it. Name the clock before you trust the figure. A **mart** is a prepared table built for reporting. It can be the table the chart reads and still disagree with the operational register.

**The smallest family that can clear a measured gate.** If a person owns the decision, the work is blocked. If the fact is in a table, start with a query, a rule, or a workflow. If the job is a future count, start with a seasonal baseline. If the job is a named field in text, start with extraction. If the job is a score from labeled columns, use classical machine learning on a leakage-safe split. If the answer is a changing document, retrieve and cite. If the fact lives in a live system, call a tool. If a language model is still required, start with a prompt and an evaluation set.

**A baseline is a rival.** The current human process is the first rival. A dummy majority, a one-feature heuristic, a keyword share, a closed list, a seasonal naive line, a mean line, and a last-value naive line are further rivals. A weak honest line still counts. A strong leaking line is unusable.

**Several "AI problems" are definitions, clocks, or identity jobs.** A wait chart can be wrong because the start column is the wrong event. A queue can be untrusted because two spellings were never matched. Those jobs need a definition, a query, a matching rule, or a workflow before they need a model.

The morning loop is: read the nine lines and the figure pages; mark every leader figure as a claim; design the metric; run the simple baselines; write one memo row per problem; rank the nine without copying the sponsor sentence into the plan.

## 6. Decision rules and heuristics

Use these rules when the folder is thick and the room wants a model name.

**Rule 1. Design the metric before the family.** Name the unit of analysis, the clock, the success event, the slice that must stay visible, and the rival a heavier method must beat. A family chosen before the metric is a fashion choice.

**Rule 2. Mark every number as said, counted, or measured.** A figure copied from a leader's page is said. A count you made from a file is counted. A baseline print is measured. A said number stays out of a measured cell.

**Rule 3. A column name can be a fact while the number beside it remains a claim.** You can point at the column the chart uses. You have not yet recomputed the median. Write both sentences.

**Rule 4. A vendor figure stays attached to the site that produced it.** A national pilot describes that pilot. Keep the sentence that says so next to the percent. Containment is a handling share. Correctness, citation, and safe handoff are separate questions.

**Rule 5. Name the system of record on every row.** "The dashboard," "the slide," and "the board pack" are displays. Write the system that holds the fact: the application register, the inspection book, the document store, the monthly volume table, the named officer. If a mart and the operational register disagree, name both.

**Rule 6. Keep the current process as a rival.** The live desk, the clerk's match, last year's month, and the written rule already in force are baselines. Google Rule 1: a heuristic often gets a large share of the later gain. Google Rule 25: the decision the desk takes matters more than a pretty score.

**Rule 7. If a person already owns the decision, mark the work blocked.** Leave with a named professional any decision the client's rule already assigns to that person. On a permit desk, a named officer's priority call is this kind of decision. In a health setting, clinical urgency stays with a clinician. Blocked work is still a row, marked as blocked, with the reason.

**Rule 8. Prefer no-model when the decision is already specified.** A query, a matching rule, a date definition, or a workflow that a person must confirm is a complete family. Adding a language model to a specified decision adds latency, cost, and a new way to be wrong. OpenAI's agent guide states the same gate: if a deterministic path can do the work, keep that path.

**Rule 9. A fact that lives in a live system must be fetched before it can be stated.** A fluent sentence about status remains a sentence until the tool returns the live state. The application calls a tool. The state in the reply must match the tool result. OpenAI's agent-evaluation guidance grades the tool call and the state of the world.

**Rule 10. Retrieve when the answer is a document that can change.** Hours and required papers change by site and by version. Retrieval looks up a document in force. An adapter waits for leftover form or behavior, after a prompt baseline has been beaten. Start with term retrieval when that works.

**Rule 11. Hold out the unit you will see at prediction time.** If that unit is a person, an applicant, or a vessel, group the rows. A **row split** can place the same identity on both sides. A **person split** keeps an identity entirely in or entirely out. The memo uses the honest line, even when that line is lower, and even when that line is weak.

**Rule 12. Leave a column unread if it would be absent at prediction time.** Kaufman, Rosset, and Perlich treat leakage as illegitimate target information. A field filled after the event, or a proxy that repeats the label, fails the legitimacy question.

**Rule 13. Train on the past and score on a later window when the job is a future event or a future count.** Google Rule 33: a model built on data until a date is tested on data after that date. A random row split on a monthly series mixes future months into training.

**Rule 14. A keyword baseline can miss the real question.** If the job is "where does this file stand," a count of messages that contain one word is a weak rival. Keep the printed line. Write the reason the line is weak. A dummy or seasonal line that looks weak is still the line a heavier method must beat.

**Rule 15. For a future count, keep the seasonal line, the mean line, and the last-value naive line.** Score on later data. The closer simple line is the rival.

**Rule 16. Match people with a rule that can say "possible match."** Two spellings of one person are a linkage problem. Fellegi and Sunter's classical outcomes are match, possible match, and non-match. A false merge is usually worse than a missed link. A fluent model leaves identity merges to the rule and the reviewer.

**Rule 17. Join two families only when the problem needs both.** A returned file may need a named field pulled from text and a rule that is in force. Most problems take one family.

**Rule 18. Rank problems without promoting a wish.** The sponsor sentence stays in the claims table. A ranking line talks about the problem id, the file, and the measurement or the claim. The largest money line is a ranking input. The first build can still be a clock definition.

**Rule 19. Keep identifying sample rows out of prompts.** Protected text is read where it sits. A coding assistant may see a script. Identifying rows stay in the sample file.

**Rule 20. Write what would change the family.** A new in-force rule, a live interface that did not exist, a person-owned decision newly written down, or a baseline the heavier method cannot beat are reopeners. A family that is reasonable today can be incomplete when a later file arrives.

**Rule 21. Measurement and choice come before the thin slice.** Today you measure and choose. The build starts on a later morning.

## 7. Technical foundations at working professional depth

### 7.1 Metric design

A **metric** is a named quantity, with a unit, a clock, a success event, and a rule for aggregation. Google Rule 2 tells a team to design and implement metrics first. Google SRE writing on service levels makes the same demand: a **service level indicator** is a carefully defined quantitative measure of some aspect of the service. Until the indicator is named, a chart is a picture.

Design the metric in five questions. **Unit:** one observation, such as an application, an applicant, an inspection, a message, a month, or a session. If the same person can produce many rows, the evaluation unit is the person. **Clock:** when the counted interval starts and stops. A wait that starts at fee payment is a different metric from a wait that starts at first complete drawings. **Success event:** what counts as done, missed, returned, answered, or still open. Open cases still waiting belong in the definition. A median computed only on closed cases describes the files that finished. **Slice:** the subset that must stay visible beside the average, such as a district, a session type, or a month. **Rival:** the simple line a heavier method must beat on the same split and the same later window.

NIST's AI Risk Management Framework treats Measure as a named function: methods, metrics, and test, evaluation, verification, and validation are chosen for the risk and the use, then applied. A baseline and a leakage-safe split are enough to choose an architecture this morning. A production evaluation comes later.

Google Rule 25 adds **utilitarian performance**: the quality of the decision the desk actually takes. A predicted probability is an intermediate. The ranking, the booking, the return, or the handoff is the outcome. A keyword share that counts the word "status" can look like a status metric. The desk's question is whether the applicant received the live state of the file. When those two quantities move apart, the desk decision wins.

### 7.2 Said, counted, and measured

Yesterday a fact was a sentence you could point at in a file you already held. Today a figure on the leaders' pages stays a claim even after you can point at it. Mark every number as said, counted, or measured.

A **said** number is copied from a leader, a vendor, or a slide. Quote it, mark the source, and leave the digits as their figure. A **counted** number is a count you made from a file you hold. The interpretation still needs a clock and a unit. A **measured** number is a baseline print, or a recomputation you can defend from a named file and a named clock. The memo's measured cell points at that print or that file.

On the invented Wadiyan board pack, the column name `received_date` is a fact. The median printed beside it, 19 days in this parallel case, is a said number until you recompute it. A count of 62 applications still open with no decision date is a counted number. A seasonal error printed by a baseline on the invented volume table is a measured number. A director's money figure in a measured cell pretends a baseline ran. A leaking score kept because it looks stronger pretends the split was honest. Write both sentences when a column name travels with a said number: the chart names `received_date`; the median of 19 days remains their figure until the recomputation exists.

### 7.3 System of record, mart, event time, and processing time

The [frameworks](../frameworks.md) page states: the system of record beats a dashboard. The **system of record** is the system that holds the fact. A number on a slide is a display. The display can be stale, filtered, or computed from a prepared table whose clock differs from the operational clock.

Akidau and colleagues, in the Dataflow Model paper, separate two clocks. **Event time** is when the business fact happened: the application was received, the inspection was missed, the drawing set became complete. **Processing time** is when a system recorded or processed that fact: the clerk typed the row, the nightly job loaded the mart, the chart refreshed. A wait chart that names a start column has named a clock. Whether that clock is the business clock is a second question.

On a permit desk, "days to decision" can start at application received, at fee paid, at first complete drawing set, or at the date a clerk typed the row. A board that wants the applicant's wait usually wants an event-time start the applicant would recognize. A clerk's typing date is a processing-time start.

A mart can be the system the chart reads. Name it, and add the operational register when the two disagree. In the invented Wadiyan pack, the cycle-time mart reads `received_date` and prints a median of 19 days among decided files. The operational register, started at first complete drawing set, prints a median of 27 days among the same decided files, and still holds 62 open applications. Both displays can be real and still use different clocks. The first engineering act is to name the clock, the population, and the open cases.

**Median** is the middle value after the observations are ordered. **Mean** is the arithmetic average. A few very long waits pull the mean upward. A board that prints a median has chosen a summary. You still need the clock, the population, and the open cases. Write that waiting improved or worsened only when a measurement you hold, on a named clock, supports the sentence.

### 7.4 Baseline taxonomy

A **baseline** is the simple score a heavier method has to beat. scikit-learn's dummy estimators make the floor public: a dummy classifier can always predict the most frequent class, and a dummy regressor can always predict the mean or the median of the training targets. Those estimators ignore the input features. Google's crash-course debugging notes likewise treat a mean prediction and a simple heuristic as rivals to check before trusting a complex model.

Keep this professional set in your notes. Today's lab prints a smaller subset.

**Current human process.** The live desk, the clerk's match, the officer's written rule, last year's published plan. This is the first rival.

**Dummy majority or dummy mean.** Always predict the most frequent class, or the historical mean or median. If a missed-inspection rule cannot beat "always predict attend" on an honest split, the rule has not earned a classical-ML claim.

**One-feature heuristic.** Guess from a single labeled column that exists before the event. Google Rule 4: keep the first model simple, and use that behavior as the baseline for later complexity.

**Keyword share.** Count texts that contain one word. Keep the line. Mark it weak when the operational question and the word diverge.

**Closed list.** Count texts that contain a term from an official list. Everyday names outside the list stay uncounted. The line measures coverage of the list.

**Last-value naive.** Hyndman: every future value equals the last observation.

**Mean method.** Hyndman: every future value equals the historical average of the training window.

**Seasonal naive.** Hyndman: for monthly data, the forecast for a future month equals the last observed value of that same month. Hyndman's note on forecasting benchmarks treats seasonal naive as the seasonal benchmark a new method must face.

**A weak honest line kept on purpose.** A person-split score can print a low number, including a number near zero, if the held-out people do not follow the one-feature rule. That print is still the line the memo uses. The weakness tells you the heuristic failed on unseen identities.

The closer simple line is the rival. A heavier forecast ships only if it beats the closer of the seasonal, mean, and last-value lines on the same later window. A heavier classifier ships only if it beats the dummy and the one-feature heuristic on the same honest split. Google Rule 24: measure how different the new results are from the current process.

### 7.5 Leakage at professional depth

This book uses **leakage** in two course meanings. The scoring meaning: information the model can see while it is built and scored, and will lack at prediction time. The zone meaning: a secret or a protected row leaving the place allowed to hold it. Today the scoring meaning is under load. Identifying sample rows still stay out of prompts.

Kaufman, Rosset, and Perlich define leakage as illegitimate target information. Ask of every feature: would this value exist, in this form, at the moment the desk must decide? If the answer is no, the feature is illegitimate.

Kapoor and Narayanan organize leakage into three families and eight types.

**L1. Training and scoring rows interact.** L1.1: no test set; the same rows train and score. L1.2: preprocessing on the full file, including imputation, scaling, or resampling before the split. L1.3: feature selection on the full file. L1.4: duplicates across the split. Google's crash-course page on dividing datasets states the same duplicate rule.

**L2. Illegitimate features.** A column is a proxy for the outcome, or it is filled after the outcome. Kapoor and Narayanan's medical illustration is a drug prescribed because the condition is already known. On a permit desk, a column filled after the inspection that repeats whether the applicant came is the same shape of leak. Leave it unread.

**L3. The test set is drawn from the wrong distribution.** L3.1 temporal leakage: scoring rows must be later than training rows when the claim is about a future outcome. L3.2 nonindependence: rows from the same person, applicant, vessel, or site sit on both sides. L3.3 sampling bias: the scoring rows omit the hard cases, the other sites, or the other seasons.

A **row split** holds out some rows. If one applicant has many inspection rows, the same identity can sit in training and in scoring. That is L3.2, and often L1.4. A **person split** holds out identities. scikit-learn's grouped cross-validation documentation states the public idea: every sample in a scoring fold must come from groups absent from the paired training fold. `GroupKFold` is the named splitter. This chapter teaches the requirement and leaves the code to the lab.

Roberts and colleagues, reviewing COVID-19 imaging studies, found that weak partitioning blocked clinical use. RSNA CLAIM Item 20 asks authors to name the level at which partitions are disjoint, and states that medical partitions generally should be disjoint at the patient level or higher. On a permit desk the unit is the applicant. On a health-cluster desk the unit is the person.

A lower honest score beats a higher leaking score. Kapoor and Narayanan report that once leakage is removed, complex models can lose to simpler ones. Fit imputers, scalers, and vocabularies on training identities only. Apply the fitted transform to scoring identities. Fitting on the full file is L1.2, even when the later split looks tidy. Preprocessing leakage is easy to miss because the split itself can look clean.

Hold out the unit you will see at prediction time. If that unit is a person, group the rows. The day's student copy names the printed lines. This chapter leaves those lines to the lab.

### 7.6 Seasonal naive and forecast evaluation

A **forecast** is a statement about a future count or a future value, made from a time series. Hyndman and Athanasopoulos define four benchmark methods. **Mean:** every future value equals the training-window average. **Naive:** every future value equals the last observation. **Seasonal naive:** each forecast equals the last observed value from the same season; for monthly data, every future March equals the last observed March. **Drift:** a naive forecast plus the average historical change, kept in view when a series trends.

Accuracy is judged on later data. Residual size on the training window is a poor guide to true forecast error. Train on earlier months. Score on a later window at least as long as the horizon you care about. A random shuffle of months is temporal leakage, Kapoor L3.1, and it violates Google Rule 33.

**Mean absolute error**, MAE, averages the absolute differences between forecast and observation on the later window. MAE stays in the units of the series. Hyndman's rolling-origin evaluation moves the forecast origin forward so each training window uses only earlier observations. Today's morning can start with one later window.

Keep seasonal naive, mean, and last-value naive. The closer simple line is the rival. A heavier forecast ships only if it beats that line on the same later window and still meets cost, latency, and ownership gates. Huyen lists call-volume prediction among generative-AI misuses. A monthly count is a time-series job. Start with the seasonal benchmark. Keep last-value naive when the series may lack a season. A heavier forecast that cannot beat the closer simple line on the later window has not earned a ship claim, even if its training residuals look small.

### 7.7 Approach families as a decision procedure

One family is the default. Join two families only when the problem needs both. Blocked is a complete family.

**Step 1.** Name the decision, the user, and the harm of a wrong answer. **Step 2.** Name where the fact lives: a table, a document in force, a live record, a time series, a named field inside text, or a person. **Step 3.** If a named professional already owns the decision, the family is **blocked**. **Step 4.** Design the metric. **Step 5.** Choose the cheapest family that can clear the gate.

- **No-model.** A query, a rule, a match, or a workflow. On the permit desk this includes a date definition, a matching rule, and a booking path.
- **Classical machine learning.** A score or class from table columns, after a leakage-safe split.
- **Extraction.** Pull one named field out of text and give it a name.
- **Retrieval.** The answer is a document in force for that reader. Also called **RAG**, retrieval-augmented generation.
- **Forecast.** A monthly baseline is the number a heavier model has to beat.
- **Agent, or a tool call inside a workflow.** A **workflow** orchestrates models and tools through predefined code paths. An **agent** lets the model direct its own process and tool use. Use a workflow when the path is known. Use an agent when the number of steps cannot be predicted. A tool call can still sit inside a workflow.

**Step 6.** Name the rival. **Step 7.** Write the refused heavier family and the evidence that would reopen the choice. A reason cell names the decision, the system of record, the rival, the refused heavier family, and the reopener.

### 7.8 Prompting, retrieval, fine-tuning, agents, and classical machine learning

Compare architectures by the job, the cheaper rival, and the typical failure.

**Classical machine learning.** Score or class from labeled columns on a leakage-safe split. Cheaper rival: dummy, one-feature heuristic, clerk rule. Typical failure: a leaking split or an illegitimate column. Google Rule 3: once data and a basic aim exist, a learned model can beat a complex heuristic. Rule 1 still comes first.

**Prompting.** Instructions for a model whose weights stay fixed, used for form after the facts are already in the prompt or a tool result. Cheaper rival: a template or a query. Typical failure: treating a fluent sentence as a live status. OpenAI asks for task-specific tests and human calibration.

**Retrieval.** Answer from a document in force, with a citation the reader may see. Cheaper rival: a clerk opening the same page; term retrieval without a vector store. Typical failure: treating RAG as a vector-database purchase, or storing hours in weights. Huyen: retrieval for facts that change; start with term retrieval when that works.

**Fine-tuning.** Change weights later, for leftover form or behavior after a prompt baseline has been beaten. An **adapter** is a small registered fine-tune. Cheaper rival: a better prompt or a retrieved document. Typical failure: storing hours, fees, or a live status in weights. Fine-tuning practice belongs to later chapters.

**Agents.** A path whose steps cannot be listed in advance, with tools that fetch live facts. Cheaper rival: a deterministic workflow, a single call with retrieval, or a query. Anthropic recommends the simplest path. OpenAI: if a deterministic path can do the work, keep that path. Autonomy trades latency and cost for flexibility, and errors compound.

**Structured output** constrains a reply to a schema. Shape is parseable. Truth, authorization, and a business rule the schema cannot express remain separate. A status field still has to match the tool result.

A heavier method ships only if it beats the baseline on the same split and still meets cost, latency, privacy, and ownership gates. Today you name the family and the rival. Swapping these architectures is a typical field failure: hours stored in weights, a live status retrieved from a stale leaflet, an agent built where a query would do, or a classical score trained on a leaking split.

### 7.9 When a language model is the wrong first tool

A language model is the wrong first tool when a cheaper family already holds the fact or the decision.

1. The fact lives in a table, and a query can return it. Google Rule 1.
2. The decision is a written rule or a workflow a person must confirm. OpenAI: keep the deterministic path.
3. The job is a future count. Huyen lists call-volume prediction among generative-AI misuses.
4. The fact lives in a live record, and a tool must fetch it.
5. A person already owns the decision. On a permit desk, a named officer owns queue priority. In a health setting, a clinician assigns urgency.
6. The job is optimization with a known objective. Huyen's energy-scheduling example had a cheaper scheduling rule, or linear programming, as the natural rival.
7. The job is anomaly detection on structured traffic or logs. Classical detectors and written thresholds are the first rivals.
8. The job is a clinical detection task offered as a first generative system. Huyen's hospital example is a malnutrition detector pitched as generative AI. Care decisions stay with clinicians. These notes give no care protocol.

A language model can still phrase a retrieved hours page, or propose a tool call. The model proposes. The application executes. Anthropic: many applications need a single call with retrieval. Huyen's other pitfalls still bind: starting too complex hides the failure; skipping human evaluation leaves an automatic judge uncalibrated.

### 7.10 Record linkage as a no-model job

Two spellings of one person are a **record linkage** problem: deciding whether two records refer to the same real-world entity. Fellegi and Sunter's 1969 theory yields three outcomes: **match**, **possible match**, and **non-match**. Possible matches go to a clerical review.

On the invented Wadiyan queue, "Amina al-Harthi" and "A. Harthi" may be the same applicant. "Khalid Nasser" and "Khaled Naser" may be the same applicant, or two people. Use a stable applicant number when the register holds one. When the register holds only names, the rule needs a threshold and a possible-match bucket. A false merge is usually worse than a missed link, because two people's files, fees, and inspections collapse into one identity. The family for untrusted duplicate rows is a matching rule. The system of record is the queue register. The merge decision stays with the rule and the reviewer.

### 7.11 Cost, residency, and ownership as later gates

A price sheet may arrive with the figures. Unit prices matter when you later choose a public-cloud model or a local path. Today they are optional context. They leave the family choice to the decision procedure. A cheap model on the wrong family is still the wrong family.

Residency comes first. Applicant identity, and in a health setting patient identity, stays off a public-cloud model unless the client has classed the content as public. A zone is a place a system can run. The prompt is one copy. Logs, traces, and vendor telemetry are further copies. Yesterday's residency sketch still binds.

Ownership is a gate of the same rank. A person-owned decision stays blocked even when a model is cheap and local. A claimed annual impact leaves that decision with the named person. Cost, latency, privacy, and ownership are the later gates a heavier method must still clear after it beats the baseline.

## 8. Worked example on the parallel case

Return to the Wadiyan permit desk. The figures below are invented for this parallel case. They are distinct from any rehearsal-client file. Protected applicant text stays out of prompts.

### 8.1 Mark the claims

The board pack prints a median of 19 days to decision and names the column `received_date`. The column name is a fact. The median is a claim. You leave "decision time improved" unwritten. The vendor note gives a containment of 71 percent from a national municipal pilot and states that the pilot is not Wadiyan. You keep those sentences together. The director's money ranking stays the director's ranking: missed inspections first, returned applications second, empty sessions third, then calls about hours and documents. The sponsor's office claims an annual impact of 4.6 million riyals. That figure stays in the claims table.

You also record two counted figures from the invented register extract. Sixty-two applications are still open with no decision date. The operational register, started at first complete drawing set, shows a median of 27 days among decided files. Those counted figures sit beside the board's said median. Naming the clock remains the first act.

### 8.2 Design the metric, then run four baselines on invented samples

You hold four small samples: inspection attendance rows, counter messages, application texts, and monthly inspection volumes.

**Attendance metric.** Unit: the applicant, because the same applicant can hold several inspection rows. Clock: features must exist before the inspection date. Success event: the applicant missed the inspection. Slice: report first-time applicants beside repeat applicants if the file allows. Rival: dummy majority, then the one-feature heuristic, on a person split.

On the invented attendance sample, a dummy that always predicts "attend" scores 0.64 on the person split. A one-feature rule guesses a miss when the applicant already has at least one earlier miss. A row split prints 0.81, because the same applicant sits on both sides. A person split prints 0.41. The memo uses the person line. You leave unread a column filled after the inspection that repeats whether the applicant came. The person line is lower than the dummy. That weakness is the honest rival. A later classical model must beat 0.41 and the dummy on the same person split. The row-split 0.81 stays in the notes as the leaking comparison.

**Message metric.** Unit: the inbound message. Success event: the applicant asked where a named application stands. Rival: the keyword share, marked against the real question.

On the invented message sample, 22 of 80 texts contain the word "status," a share of 0.275. Thirty-one texts ask "Where is my application?" and omit that word. You keep the keyword line and write that it misses the real question. Utilitarian performance is whether the counter received the live state of the file.

**Application-text metric.** Unit: the application. Success event: a district name was present and could be given a field name. Rival: the closed cadastral list.

On the invented application sample, 18 of 50 texts name a district from the cadastral list. Everyday neighborhood names, including "the old souk quarter" and "behind the Friday market," stay uncounted. The closed list measures official-name coverage. Extraction still has to read the language applicants write.

**Volume metric.** Unit: inspections in a calendar month. Clock: event month of the inspection plan. Success event: the plan's count is close to the later observed count. Rival: seasonal naive, mean, and last-value naive, scored by MAE on the later year.

The invented volumes, inspections per month, are:

| Month | 2024 | 2025 | 2026 |
| --- | --- | --- | --- |
| January | 42 | 44 | 45 |
| February | 40 | 41 | 43 |
| March | 58 | 61 | 60 |
| April | 74 | 76 | 79 |
| May | 91 | 94 | 96 |
| June | 95 | 97 | 99 |
| July | 63 | 66 | 64 |
| August | 47 | 49 | 50 |
| September | 52 | 54 | 55 |
| October | 73 | 75 | 77 |
| November | 82 | 84 | 86 |
| December | 49 | 51 | 52 |

Train on 2024 and 2025. Score 2026. The mean of 2024–2025 is 64.9 inspections. Every 2026 month forecast by the mean is 64.9, and the MAE is 16.5 inspections. Last-value naive uses December 2025, 51, for every 2026 month, and the MAE is 18.7. Seasonal naive uses the 2025 value of the same month, and the MAE is 1.7. Seasonal naive is the closer simple line. The memo uses the seasonal line. A heavier forecast must beat 1.7 MAE on this same later window.

### 8.3 Match each problem to a family

Each memo row has a family, a size labeled as measured or claimed, a citation, a system of record, and a reason. The reason names the metric, the rival, the refused heavier family, and the evidence that would change the choice.

**Returned applications.** Metric: share of applications whose district field can be named and checked against the cadastral rule in force. Family: extraction joined with retrieval. Measured cell: the closed-list line, marked as official-name coverage. System of record: the application file plus the cadastral rule store. Reason: the district is a named field in text, and a return still has to name the rule in force. Refused: a language model with no field and no citation; fine-tuning to store the cadastral list. Reopener: a structured district code on every application, or a new cadastral circular.

**Untrusted queue rows.** Metric: share of queue rows that resolve to one applicant, with possible matches parked for review. Family: no-model. Size: the director's money line stays a claim. System of record: the queue register. Reason: two spellings of one applicant are a linkage rule. Refused: a silent merge of near names. Reopener: a stable applicant number on every row, or a false-merge rate the current rule cannot hold.

**Missed inspections.** Metric: person-level miss prediction, features before the inspection date, person split. Family: classical machine learning. Measured cell: person line 0.41, with dummy 0.64 and leaking row line 0.81 in the notes. System of record: the attendance list. Reason: the label is a column, features exist before the event, and the honest split is by applicant. The one-feature rule loses to the dummy on unseen applicants, so a later model must beat both. Refused: the row-split score; a post-outcome column; a language model with no leakage-safe split. Reopener: a booking workflow that already prevents the miss, or a label filled after a phone call the model would miss.

**Where an application stands.** Metric: the reply states the live status of the named application. Family: a tool call, inside a workflow if the path is known. Measured cell: the keyword line, marked weak. System of record: the application record. Reason: status lives in a live record and must be fetched. Refused: a prompt that answers from memory; retrieval from a stale leaflet; an open-ended agent loop when one status read is the path. Reopener: a public status page the applicant can already open, or an interface that cannot return status.

**Empty inspection chairs.** Metric: share of released slots that a named applicant holds, with unused slots returned to the book. Family: no-model. System of record: the session book. Reason: booking and release are a workflow. Refused: a language model that offers a chair in prose. Reopener: a written coordinator confirmation rule, or a live booking interface that did not exist this morning.

**Days to decision.** Metric: median days from a named event-time start to decision, with open cases counted beside the median. Family: no-model. Size: the board median of 19 days stays a claim; `received_date` is a fact; the register median of 27 days and the 62 open applications are counted. System of record: the cycle-time mart, with a note that the operational register disagrees. Reason: name the clock, the population, and the open cases, then query the table. Refused: a language model asked to "explain the chart." Reopener: a board decision that the business clock is first complete drawings, or a mart rebuild that aligns the chart with the register.

**Hours, drawings, and fee documents.** Metric: the reply cites the in-force page for that office and that date. Family: retrieval. System of record: the permit document store. Reason: hours and required papers change by site and by version. Refused: fine-tuning to store this season's hours; a vector-database purchase treated as the architecture. Reopener: a structured hours table, or a circular that changes required drawings.

**Monthly inspection plans.** Metric: MAE of the monthly inspection count on the later year. Family: forecast. Measured cell: seasonal naive MAE 1.7, with mean MAE 16.5 and last-value naive MAE 18.7 in the notes. System of record: the monthly volume table. Reason: the job is a future count, and seasonal naive is the closer simple line. Refused: a language model asked to "predict the busy months"; a random month split. Reopener: a structural break that ends the old season, or a planning process that already copies last year's month within the board's error tolerance.

**Urgency to jump the queue.** Family: blocked. System of record: the duty officer. Reason: a person already owns the decision. Refused: a language model that ranks files as urgent. Reopener: a written rule that moves a narrow, fully specified class of files by a query, leaving residual priority with the officer. A claimed annual impact leaves the row blocked.

### 8.4 Write the brief, and refuse

The brief keeps claims in the claims table, sizes with kinds, and a ranking that talks about problem ids and files. The largest money line, missed inspections, can sit high in the ranking and still wait behind a clock definition, because every later size depends on a named metric. You refuse a language model for the chart, the empty chairs, the untrusted rows, and the officer's priority call. You refuse the vendor percent as Wadiyan's containment. You refuse the median as a measurement. You refuse the row split because it looks stronger. You refuse a build of the counter today.

You also write the reopeners. A later file can change a family. Today's memo records the choice that the files you hold can support.

## 9. Judgment under client constraints

Leaders' numbers arrive with politics attached. The largest money line is a ranking input. The first engineering act may still be to name a clock, because every later size depends on it. Mark the director's ranking as the director's ranking. A ranking that copies the sponsor sentence has promoted a wish.

A board chart is a political object. Name the column. Keep the median as a claim. Write that waiting improved or worsened only when a measurement you hold, on a named clock, supports the sentence. Vendors sell containment. Containment is a handling share. Correct status, correct hours, a cited document, and a safe handoff are separate measurements. A claimed annual impact belongs in the claims table. Family choice and a person-owned decision stay independent of that figure.

If the client is a health cluster, a clinician assigns urgency. The assistant routes emergency wording to a human. These notes give no care protocols. Identifying sample text stays out of prompts. Cost is a later gate. Residency and classification come first. A family that is reasonable today can be incomplete on a later morning, so write what would change the choice.

A possible-match identity stays in a review bucket. A fluent merge is a harm. A weak honest baseline stays in the memo. A strong leaking baseline stays in the notes as a warning.

Judgment today is the memo. A slide that lists model names is a survey. The memo is the choice.

## 10. How this appears in Al-Waha, as questions, using only already-released facts

The case date on this morning's pages is 11 January 2027. The note comes from the director of patient access. The sponsor remains the Chief Digital and Transformation Officer. Yesterday you heard the front-desk wish. Today the office's page restates the program and attaches a claimed impact. That sentence and that figure are claims.

The register names nine problems. The line beside each id is the symptom. It is a listing, and the measurement still has to be made.

| Id | Symptom, as the register states it |
| --- | --- |
| `p-bounce` | Referrals come back to the primary care center. |
| `p-waitlist` | Waitlist rows the coordinators do not trust. |
| `p-dna` | People miss the appointment they were given. |
| `p-status` | The contact center is asked where a referral stands. |
| `p-slots` | Sessions go out with empty chairs. |
| `p-clock` | The board's wait chart. |
| `p-info` | Patients call to ask for hours, preparation, and documents. |
| `p-forecast` | Session plans miss the busy months. |
| `p-triage` | The sponsor wants the assistant to set clinical urgency. |

Leaders have been saying things. The director of patient access has spoken about cost. The BI lead has said that waiting time improved. The vendor account manager wants a containment number the board will repeat. The medical director has said that clinicians own urgency. A sentence on a card is a claim until you can point at a file.

This section asks questions. Family assignment waits until you read the files. Wait figures, prices, scores, and money amounts stay in the day's files. Read them there. Mark them there.

Questions to carry into the lab:

1. Which sentences on today's pages are claims, even after you can point at the page? Which sentence on the wait chart can be a fact, and why is the number beside it still a claim?
2. The BI lead has said that waiting time improved. Does the wait chart say that? What will you refuse to write?
3. The vendor percent is attached to a national pilot. What sentence must stay next to that percent? What does containment measure, and which questions does it leave open?
4. For each of the nine problem ids, what is the decision, who is the user, and what harm follows a wrong answer?
5. For each id, which system holds the fact? Why is a slide, a board pack, or a cost note a poor system of record?
6. For each id, what is the unit, the clock, the success event, and the rival a heavier method would have to beat?
7. Which of the nine lines might be a definition or a clock? What evidence in the files would support that reading, and what evidence would change it?
8. For each id, where does the fact live: a table, a document, a live record, a time series, text, or a person? What must happen before an assistant may state a live fact?
9. What is a row split, what is a person split, and why can the two scores disagree? Which column must stay unread if it is filled after the event and repeats the label? What would a dummy rival tell you beside those two lines?
10. Four baselines will print lines. Which printed lines are measurements, and which leader figures remain claims even when you copy their digits?
11. Who assigns clinical urgency, according to the in-force stage-gate rule and the medical director? What does the assistant do with emergency wording?
12. The sponsor's claimed impact is a money figure. Where does that figure belong in a brief? Does that figure choose a family?
13. You will write a family and a reason on every memo row. What must a reason contain besides the family word? What evidence would reopen each choice after a later file arrives? You choose the families after you read the files. This chapter leaves that choice to you.
14. You are not interviewing today, and you are not building the assistant. What are you measuring, and what written pieces leave the day?
15. Coding assistants may see a script. Which sample files stay out of prompts, and why?

Match each problem to a family yourself after you have read the files and printed the baselines. Write the reason. The matching is your work on the files.

## 11. Failure modes of weak FDE work, generic, not the day's hidden trap

These failures are generic. They appear on ports, permit desks, insurers, and health clusters. They are a field pattern. They leave the rehearsal client's nine answers to the lab.

**Every problem receives a language model.** The engineer hears "AI" in the sponsor sentence and assigns a model to a chart, a match, a workflow, and a person-owned decision.

**The metric is designed after the model.** A score appears, and only then does the team ask what was counted, from which clock, on which unit.

**A slide number is treated as the system of record.** The measured cell cites the board pack. Nobody can recompute the figure.

**A claim is pasted into a measured cell.** The director's money figure replaces a baseline print.

**The stronger leaking score is kept.** The row split looks better than the person split. The engineer writes the stronger number.

**A post-outcome column is used as a feature.** The score is excellent. At prediction time the column is empty.

**Preprocessing runs on the full file.** Imputation or scaling sees the scoring rows before the split.

**A random split is used on a time series.** Future months train the forecast. The later window is gone.

**The dummy baseline is skipped.** A heuristic looks skilled because nobody printed "always predict the majority."

**Seasonal naive is skipped.** A heavier forecast is compared with a mean line, or with nothing, on a seasonal series.

**A keyword baseline is treated as the status solution.** The engineer reports the keyword share as if it answered "where is my file?"

**Retrieval and fine-tuning are swapped.** Changing documents are written into weights. The next circular changes the hours. Or a live status is retrieved from a stale leaflet.

**RAG is treated as a vector-database purchase.** The team buys a store before term retrieval, an in-force filter, and a citation rule exist.

**An agent is built where a query would do.** The path was known. The team added autonomy, latency, and compounding error.

**Possible-match identities are silently merged.** Two spellings become one person because a model preferred a tidy queue.

**Blocked work is left unmarked.** The person-owned decision remains in the build list because the sponsor asked for it.

**The vendor figure is localized without evidence.** A national pilot percent is written as this client's containment.

**The ranking copies the sponsor.** The first line is the product wish.

**The reason cell is empty or circular.** A reason names the decision, the system of record, the rival, the refused heavier family, and the evidence that would reopen the choice.

**Protected samples enter a prompt.** Identifying rows are pasted so the assistant can "choose the family."

**The morning becomes a build.** A chat prototype appears before the memo.

The opposite habit is a metric, a baseline, a system of record, a family, and a reason.

## 12. Field checklist

- Treat the sponsor sentence and every leader figure as claims. Name the file.
- Design the metric before the family: unit, clock, success event, slice, rival.
- If a column name is printed, record the column as a fact and the number as a claim.
- Name event time and processing time. Count open cases beside a median.
- Keep a vendor figure attached to the site that produced it. Treat containment as a handling share.
- Keep identifying sample text out of prompts.
- Keep the current process as a rival. Print dummy, heuristic, keyword, closed list, seasonal, mean, and last-value lines as the job requires.
- Hold out the unit you will see at prediction time. Use the person line when the unit is a person. Leave unread any column that would be absent at prediction time.
- Train on the past and score on a later window for a future count. Use MAE on that window.
- Match people with match, possible match, and non-match. Park possible matches for review.
- For each problem, name the decision, the user, the harm, the system of record, the family, the size with its kind, the citation, and the reason.
- Mark person-owned decisions as blocked. Join two families only when the problem needs both.
- Rank without copying the sponsor wish. Leave the build for a later morning.
- In a health setting, leave clinical urgency with a clinician.
- Write the evidence that would change each family.

## 13. Artifact standard for the written piece that day produces

Today produces an approach memo and a draft brief. The memo is the day's professional bar. The [artifact catalog](../artifacts.md) states it.

### Approach memo

The purpose is a diagnostic of which family fits each problem, and why. A later designer must be able to see the choice without calling you. For every problem the memo must contain the problem, the family, the measured or claimed size labeled as such, the citation, the system of record, the reason the family fits, and blocked work marked as blocked.

The system of record is a system. Write the register, the book, the mart the chart actually reads, the document store, the volume table, or the named person who owns the decision. If a mart and a register disagree, name both. The memo keeps a sponsor money figure in the claim kind. A workflow problem receives the family the decision procedure supports. Blocked work stays marked. Every measured cell points at a baseline line or a file.

The reason cell is an argument: decision, metric, system of record, rival, refused heavier family, and evidence that would reopen the choice. A later reader should see why a leaking score was refused, why a weak honest line was kept, and why a person-owned decision stayed blocked.

### Draft brief

The brief marks claims, sizes every problem, and ranks the nine. A leader's wish stays inside a claim row. A measured size is the baseline. A claimed size is the leader's figure, marked as a claim. The brief keeps a vendor percent attached to the site that produced it. It writes that a wait improved only when a measurement you hold supports the sentence. It keeps a claimed impact in the claims table. The ranking talks about problem ids, files, and measurements or claims.

## 14. Bridge into that day's `Student_Copy`

After this chapter, open `Version 02/Week 01/Day 02/Student_Copy`. Start with `00-background.md`, then follow the numbered chapters in order. The student copy holds the setup, the extracts, the baselines, the memo, and the brief. Lab steps live there. Open `Solution_Copy` only when the finish chapter says the day is done. Leave `problem_simulation/build` closed.

Day 1 finished the arrival with no measurements. Today you run four baselines, write an approach memo with a family, a size, a citation, a system, and a reason on every row, and write a draft brief. You are still not building the assistant. You hold every part of the job. When the checks pass, return to the review questions and the Monday transfer prompt.

## 15. Chapter review, transfer prompt, and further reading

### Review questions

1. Why does a metric come before a family, and which five questions design it?
2. Why does a leader's figure remain a claim even after you can point at the page?
3. What is a system of record, and why is a slide a display?
4. Why must a wait chart name its start column, and how do event time and processing time differ?
5. What is a baseline, and which rivals belong in the professional set?
6. Why is a person split required when the prediction unit is a person?
7. Name Kapoor and Narayanan's three leakage families, and give one permit-desk example of an illegitimate feature.
8. Define seasonal naive, the mean method, and last-value naive. Why is MAE scored on a later window?
9. Name the approach families in this book, and the decision each family serves.
10. When is a language model the wrong first tool?
11. On the Wadiyan permit desk, which problems were definitions, clocks, or identity jobs, and which family did each of the nine rows receive?
12. Why must a status answer match a tool result?
13. Why is retrieval the first store for changing documents, and why is a vector database a later implementation choice?
14. What are Fellegi and Sunter's three linkage outcomes, and why is a false merge usually the worse error?
15. What must an approach memo contain on every row?
16. In a health-cluster engagement, who owns clinical urgency?

### Monday transfer prompt

Choose a real desk you know: a municipal permit counter, a port gate, an insurer's claims intake, a university admissions office, a hospital access office. Keep Al-Waha names off the page.

Write one page.

- List six to nine operational problems the desk actually has. Mark which lines are definitions, clocks, or identity jobs.
- For each problem, name the decision, the user, the harm of a wrong answer, the system of record, the unit, the clock, and the rival.
- Assign a family and write a reason. Mark any person-owned decision as blocked. Name the evidence that would change the family.
- Name one leader figure you have heard, mark it as a claim, and name the baseline that would have to print before you trusted a size.
- Name one place a row split would leak, if the same person can appear more than once.
- Name one job for which a language model would be the wrong first tool, and say why.
- Name one pair of records that should stay in a possible-match bucket until a person reviews them.

Bring the page to the next teaching morning. Keep Al-Waha family assignments off the page.

### Further reading

These sources are summarized. Open the page when you need the primary statement.

**This book's [frameworks](../frameworks.md) and [artifact catalog](../artifacts.md).** Claim versus measurement, the smallest approach, tool results, systems of record, and the approach-memo bar.

**Zinkevich, Google Rules of Machine Learning.** Rules 1, 2, 4, 24, 25, and 33. https://developers.google.com/machine-learning/guides/rules-of-ml

**Huyen, "Common pitfalls when building generative AI applications," 16 January 2025.** Skip generative AI when a cheaper method holds the job. Keep human evaluation. https://huyenchip.com/2025/01/16/ai-engineering-pitfalls.html

**Huyen, *AI Engineering* (O'Reilly, 2025).** Retrieval for changing facts; fine-tuning for leftover form. https://www.oreilly.com/library/view/ai-engineering/9781098166298/ , https://huyenchip.com/books/ , companion notes https://github.com/chiphuyen/aie-book

**Kapoor and Narayanan, *Patterns*, 2023.** Eight leakage types. Complex models can lose to simple ones after leakage is removed. https://www.cell.com/patterns/fulltext/S2666-3899(23)00159-9 , https://arxiv.org/abs/2207.07048

**Kaufman, Rosset, and Perlich, TKDD 2012.** Leakage as illegitimate target information. https://dl.acm.org/doi/10.1145/2382577.2382579

**Hyndman and Athanasopoulos, *FPP3*.** Benchmarks: https://otexts.com/fpp3/toolbox.html . MAE on later data: https://otexts.com/fpp3/accuracy.html . Rolling origin: https://otexts.com/fpp3/tscv.html . Seasonal naive as benchmark: https://robjhyndman.com/hyndsight/benchmarks/

**scikit-learn.** Grouped splits and dummy rivals. https://scikit-learn.org/stable/modules/cross_validation.html , https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html , https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html , https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html

**Roberts et al., 2021, and RSNA CLAIM Item 20.** Patient-level disjoint partitions. https://www.nature.com/articles/s42256-021-00307-0 , https://rsna.github.io/claim/item-20.html

**Google crash course, dividing datasets.** Zero duplicates across train and test. https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets

**Anthropic, "Building effective agents," 19 December 2024.** Simplest path; workflow versus agent. https://www.anthropic.com/research/building-effective-agents

**OpenAI agent and evaluation guides.** Keep a deterministic path when it can do the work. Grade tool use and the state of the world. https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ , https://developers.openai.com/api/docs/guides/evaluation-best-practices , https://developers.openai.com/api/docs/guides/agent-evals

**Akidau et al., VLDB 2015.** Event time versus processing time. https://www.vldb.org/pvldb/vol8/p1792-Akidau.pdf

**Google SRE, service level objectives.** Name the indicator before you trust a chart. https://sre.google/sre-book/service-level-objectives/

**NIST AI RMF 1.0.** Measure as a named function. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf , https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ , https://airc.nist.gov/airmf-resources/playbook/measure/

**Fellegi and Sunter, JASA 1969.** Match, possible match, non-match. https://doi.org/10.1080/01621459.1969.10501049

**Saudi public background.** The rehearsal client is fictional. Follow the client's in-force documents. Public Saudi pages are background, never legal advice.

**Tomorrow.** Week 1 Day 03 begins the thin slice: an intake workflow that stops for a person. The family you chose today is the constraint that slice must respect.
