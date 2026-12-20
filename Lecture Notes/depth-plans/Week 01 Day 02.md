# Day plan: Week 1 Day 02

**Chapter:** `Lecture Notes/Week 01/Day 02.md`  
**Current length:** 6,272 words  
**Rewrite target:** 8,000–11,000 words  
**Depth score:** **6 / 10**  
**Files edited:** none

The chapter already has the right job: a measurement morning, a smallest-approach choice, a fully worked Wadiyan permit desk, and an Al-Waha section that asks questions. It is not yet at working professional depth. Leakage, baselines, seasonal naive, Google Rules of ML, Chip Huyen’s pitfalls, and the architecture comparison are named, then left as slogans. Further reading has no URLs.

---

## 1. Depth score

| Axis | Score | Why |
| --- | --- | --- |
| Spine, voice, spoiler hygiene | 8 | Fifteen sections are in place. Section 10 stays questions. Section 4 refuses lab steps. |
| Claim vs measurement, system of record, clocks | 6 | The three kinds of number and the mart warning are present. Event time vs processing time is one sentence. |
| Baselines | 5 | “Simple score a heavier method has to beat” is correct and thin. No taxonomy of dummy, heuristic, keyword, seasonal, or current-process rivals. |
| Leakage, person vs row | 5 | Person split and post-outcome columns are taught. Kapoor’s eight types, temporal leakage, preprocessing leakage, and healthcare patient-level evidence are missing. |
| Forecast / seasonal naive | 3 | “Same month last year” is not Hyndman’s definition, error measure, or time-based evaluation. |
| Approach families and architecture choice | 6 | Families are defined. Prompting, RAG, fine-tuning, agents, and classical ML are compared in one paragraph. |
| When a language model is the wrong tool | 6 | Five situations are listed. Huyen’s “not everything is a nail,” OpenAI’s “deterministic solution may suffice,” and Google Rule 1 are not taught. |
| Sources | 3 | Further reading names Anthropic, OpenAI, SRE, NIST, and “classical evaluation practice.” No URLs. Huyen, Zinkevich, Kapoor, Kaufman, Hyndman, Roberts, and Fellegi–Sunter are absent from the chapter. |
| **Overall** | **6** | Structurally complete. Professionally sketched. |

A 9 would mean a practitioner could defend a family choice, refuse a leaking score, name a clock, and cite the rival a heavier method must beat, without opening the lab.

---

## 2. What the current chapter already does well

Keep these. Do not trade them for extra vocabulary.

- Parallel-case method: Wadiyan is worked in full. Al-Waha is questions.
- Said / counted / measured. A column name can be a fact while the number beside it stays a claim.
- System of record beats a slide. A mart can disagree with the operational register.
- Person split vs row split, and a post-outcome column left unread.
- Keyword baseline kept even when it misses the real question.
- Seasonal line vs mean line. The closer simple line is the rival.
- Blocked work stays a row.
- Retrieval for changing documents. Fine-tuning is later, for leftover form.
- Tool result beats a fluent sentence.
- Cost is a later gate. Residency comes first.
- Section 10 refuses to assign families, invent figures, or repeat wait numbers.

---

## 3. Thin spots

These are the places a rewrite must thicken. Each item is a teaching gap, not a request to add lab answers.

**Measurement is still a slogan.** Rule 1 names said / counted / measured. The chapter never teaches how to design the metric before the family: what is counted, from which clock, on which unit, against which rival. Google Rule 2 and SRE SLI practice belong here.

**Baselines are four lab-shaped lines, not a professional set.** A practitioner also needs: the current human process; a dummy majority or mean; a one-feature heuristic; a keyword or closed list; seasonal naive vs mean vs last-value naive; a weak honest line kept on purpose. scikit-learn’s dummy estimators and Hyndman’s four benchmark methods are the public floor.

**Leakage is two pictures.** The chapter teaches identity leakage and a post-outcome column. It does not teach Kapoor and Narayanan’s taxonomy: dirty train/test separation, duplicates, illegitimate features, temporal leakage, nonindependence, sampling bias. It does not teach Kaufman legitimacy: a feature is allowed only if it would exist at prediction time. It does not teach Roberts et al. or CLAIM Item 20: in health data, partitions must be disjoint at the person.

**Person vs row is asserted, not shown as a method.** The chapter never says: hold out the unit you will see at prediction time; if that unit is a person, applicant, or vessel, group the rows; a lower honest score beats a higher leaking score. sklearn `GroupKFold` is the public implementation of that idea. Do not paste code.

**Seasonal naive is under-defined.** Hyndman: for monthly data, the forecast for a future month equals the last observed value of that same month. Mean method: every future value equals the historical average. Naive: every future value equals the last observation. Accuracy is judged on later data, not on residuals. MAE is the readable error for one series. A heavier forecast ships only if it beats the closer of those simple lines on the same later window.

**Approach families are a glossary.** The rewrite needs a decision procedure: decision, user, harm, where the fact lives, who owns the decision, which rival a heavier family must beat, what evidence would change the choice. Joining two families stays rare and justified.

**Architecture comparison is one paragraph.** The syllabus asks students to compare prompting, RAG, fine-tuning, agents, and traditional ML. The chapter must teach the job each one serves, the cheaper rival, and the failure of swapping them. Huyen’s line belongs here: RAG for facts that change; fine-tuning for leftover form or behavior.

**“When an LLM is the wrong tool” is a list of five.** Add Huyen’s examples at summary level: optimization, anomaly detection, call-volume prediction, a clinical detection job that is not recommended as a first generative system. Add OpenAI: if a deterministic path can do the work, an agent is the wrong first build. Add Anthropic: many applications need a single call with retrieval, not an agent. Add Google Rule 1: launch without ML when a heuristic will do.

**Clocks are thin.** Akidau’s Dataflow Model is the public statement: event time is when the fact happened; processing time is when a system recorded it. A wait chart that names a start column has named a clock. Whether that clock is the business clock is a second question. Median vs mean, open cases still waiting, and a mart that disagrees with the register all belong here. Do not invent Al-Waha wait figures.

**Identity matching is missing as a professional idea.** Two spellings of one person are a linkage problem. Fellegi–Sunter: match, non-match, possible match. A false merge is usually worse than a missed link. Teach this on Wadiyan. Do not map it onto an Al-Waha id.

**Vendor metrics are thin.** Containment is the share of chats a bot handles without a person. It is not correctness, citation, or safe handoff. A national pilot stays attached to that pilot.

**Further reading cannot be used.** No URLs. Sources are summarized in one line each. The citation rule allows summaries. It still needs a page a student can open.

**Word budget is already at the writing-standard ceiling.** The book standard says 4,000–6,500. This rewrite request is 8,000–11,000. The extra words must buy decisions, not a second glossary.

---

## 4. Missing angles

Add these as professional ideas. Keep them on Wadiyan or as generic FDE practice. Do not attach them to Al-Waha problem ids.

1. **Metric before model.** Name the unit, the clock, the success event, and the harm of a wrong answer before naming a family.
2. **Current process as the first rival.** Google Rule 1: a heuristic often gets half the gain. The live desk, the clerk’s match, and last year’s month are rivals.
3. **Baseline taxonomy.** Dummy, heuristic, keyword, closed list, seasonal naive, mean, last-value naive, current human process. A weak honest line still counts.
4. **Utilitarian performance.** Google Rule 25: the decision the desk takes matters more than a pretty score. A status keyword share is not “where is my file?”
5. **Leakage taxonomy, taught at working depth.** Eight Kapoor types, plus Kaufman’s legitimacy question, plus person-level health splits.
6. **Time-ordered evaluation.** Google Rule 33 and Hyndman: train on earlier data, score on later data. A random row split on a monthly series is the wrong split.
7. **Forecast error, not classification accuracy.** MAE on a later window. Keep seasonal and mean. The closer line is the rival.
8. **Record linkage.** Match / possible match / non-match. Do not let a language model silently merge people.
9. **RAG is not a vector database.** Huyen: start with term retrieval when that works. Hours and required papers are documents in force, not weights.
10. **Fine-tuning is a later, registered path.** Prompt baseline first. Adapter only for leftover form or behavior, after the prompt is beaten.
11. **Workflow vs agent vs no agentic system.** Anthropic and OpenAI: simplest path; deterministic if the path is known; agent only when steps cannot be listed.
12. **Containment, money ranking, and claimed annual impact.** Politics attached to numbers. Ranking talks about problem ids, files, and measurements or claims.
13. **What would change the family.** A new in-force rule, a live API that did not exist, a person-owned decision newly written down, a baseline the heavier method cannot beat.
14. **Protected samples stay out of prompts.** Identifying rows are not pasted so a coding assistant can “choose the family.”
15. **A reason cell is an argument.** Decision, system of record, rival, refused heavier family, evidence that would reopen the choice.

---

## 5. Sections to add

Keep the 15-section spine. Add depth as subsections inside 6, 7, 8, 9, 11, and 15. Do not add a sixteenth top-level section that walks the lab.

### Section 6 — add rules, keep the existing fifteen

- Design the metric before the family.
- Hold out the unit you will see at prediction time.
- Train on the past, score on the later window, when the job is a future event or a future count.
- Keep the current process as a rival.
- A dummy or seasonal line that looks weak is still the line a heavier method must beat.
- Match people with a rule that can say “possible match.” Do not let a fluent model merge identities.
- A vendor percent stays on the site that produced it.

### Section 7 — the main expansion

Add these subsections. Target about 3,500–4,500 words for all of section 7.

1. **Metric design.** Unit, clock, success event, slice, rival. Google Rule 2. SRE: name what is counted before you trust a chart.
2. **Said, counted, measured, with examples on invented Wadiyan figures only.**
3. **System of record, mart, event time, processing time.** Akidau. A chart can name a column and still use the wrong business clock.
4. **Baseline taxonomy.** Dummy majority/mean, one-feature heuristic, keyword, closed list, seasonal naive, mean, last-value naive, current process. A baseline can print a weak or zero line and still be the honest rival.
5. **Leakage at professional depth.** Two course meanings: scoring leak, and a secret leaving the zone. Then Kapoor L1–L3 in plain language. Kaufman: legitimate at prediction time. Person vs row. Roberts / CLAIM: patient-level disjointness. Temporal leakage. Preprocessing on the full set. Duplicates across the split.
6. **Seasonal naive and forecast evaluation.** Hyndman definitions. MAE. Later window. Seasonal vs mean. A heavier forecast must beat the closer simple line.
7. **Approach families as a decision procedure.** One family by default. Join only when the problem needs both. Blocked is a complete family.
8. **Prompting, retrieval, fine-tuning, agents, classical ML.** Job, cheaper rival, typical failure. Huyen: RAG for changing facts; fine-tune for form. Anthropic: workflow vs agent. OpenAI: deterministic path first.
9. **When a language model is the wrong first tool.** Expand the five current situations with Huyen, Rule 1, and OpenAI. A model may still phrase a retrieved page or propose a tool call. The application executes. Shape is not truth.
10. **Record linkage as a no-model job.** Fellegi–Sunter at summary level.
11. **Cost, residency, and ownership as later gates.** A cheap model on the wrong family is still the wrong family.

### Section 8 — deepen the Wadiyan worked example

Keep all nine Wadiyan assignments. They are the parallel case. Add:

- The metric named before each family.
- The clock on the days-to-decision chart, including a possible mart vs register disagreement, with invented Wadiyan facts only.
- Why the person line is used even if it is lower, or even if it is weak.
- Why the keyword line is kept and marked weak.
- Why the closed district list misses everyday names.
- Why seasonal beats mean on the invented volumes.
- The refused options on each row.
- What evidence would change each Wadiyan choice.

Do not add a second table that lines Wadiyan problems up with Al-Waha ids.

### Section 9 — judgment

Add: largest money line is not the first build; naming a clock can be the first engineering act; containment is not correctness; a claimed annual impact does not choose a family or unblock a person-owned decision; a family that is reasonable today can be incomplete when a later file arrives.

### Section 10 — do not add answers

Keep questions. Keep already-released facts only. You may add questions that force metric, clock, rival, and “what evidence would change this,” without naming a family.

### Section 11 — failure modes

Add: metric designed after the model; random split on a time series; preprocessing on the full file; dummy baseline skipped; seasonal naive skipped; RAG treated as a vector-database purchase; fine-tune used to store hours; agent built where a query would do; possible-match identities silently merged.

Keep the current warning: these failures are generic. They are not a map of the rehearsal client’s nine answers.

### Section 15 — further reading with URLs

Replace the current one-line list with summarized sources and the URLs in section 7 of this plan. Do not paste articles.

### Word budget for 8,000–11,000

| Section | Now, approx. | Rewrite target |
| --- | --- | --- |
| 1–5 | 1,400 | 1,600–1,900 |
| 6 Decision rules | 700 | 1,000–1,200 |
| 7 Technical foundations | 1,400 | 3,500–4,500 |
| 8 Wadiyan worked example | 900 | 1,400–1,700 |
| 9–14 | 1,200 | 1,400–1,700 |
| 15 Review and further reading | 400 | 700–900 |
| **Total** | **6,272** | **8,000–11,000** |

If the rewrite lands under 8,000, section 7 is still thin. If it goes over 11,000, cut restated glossary, not the decision procedure.

---

## 6. Spoiler constraints

These are hard. The rewrite fails if any one is broken.

**Do not assign Al-Waha’s nine problems to families.** Not in prose, not in a table, not in a review answer, not in a “worked” aside, not by saying “the same as Wadiyan problem N.”

**Do not say which Al-Waha problems need no model, a tool, retrieval, extraction, classical ML, a forecast, or a block.** Section 10 already asks the student to choose after reading the files. Keep that sentence.

**Do not import family mappings from `Student_Copy/04-words.md`.** That page is lab vocabulary. It already ties family words to Al-Waha files and problems. The lecture chapter is read *before* the lab. Copying that table into the lecture notes would skip the day.

**Do not print Al-Waha baseline lines, scores, wait figures, prices, money amounts, hashes, or person-split details.** The current chapter already refuses this. `04-words.md` contains practice-file scores and split mechanics. Those stay in the lab.

**Do not add Al-Waha column names, mart names, or chart facts that the current lecture chapter does not already treat as released.** Section 10 may keep the nine ids and symptom lines. It may keep: case date, director of patient access, sponsor, BI lead’s “waiting improved” sentence as a claim, vendor containment wish, medical director on clinical urgency. It must not invent or repeat wait figures.

**Do not give lab commands, paste blocks, check strings, script names as a how-to, or solution steps.**

**Do not open or draw from** `Solution_Copy`, `course_design`, `instructional`, `problem_simulation/design`, or `problem_simulation/build`.

**Do not put watermarks, national ids, attack text, or gold labels in the notes.**

**Wadiyan may be worked in full.** That is the parallel-case rule. Keep Wadiyan facts invented and distinct: cadastral map, permit desk, `received_date`, invented samples. Do not write a correspondence key.

**Review question 11 may stay about Wadiyan.** It must not become a question whose answer is the Al-Waha matching.

**Monday transfer prompt stays off Al-Waha names and off Al-Waha family assignments.**

**Later-day facts stay out.** Fine-tuning practice, retrieval build, thin-slice workflow, and Week 3 adaptation belong to later chapters. Day 02 may say those paths exist later. It must not teach Thursday’s files.

**Healthcare language stays operational.** A clinician assigns urgency. The assistant does not diagnose, triage, or advise on care. No care protocols.

**Student-safe inputs for the rewrite:** this chapter; `00-background.md`; `04-words.md` only as a spoiler check, not as a source of answers; the Day 02 case `README.md`; lecture front matter; public sources below. `04-words.md` is useful because it shows what the lab will later say. The lecture rewrite must remain poorer than that page on Al-Waha matching.

---

## 7. Sources with URLs

Summarize. Do not paste. Prefer these primary pages.

### Required by this research brief

| Source | Use in the rewrite | URL |
| --- | --- | --- |
| Chip Huyen, “Common pitfalls when building generative AI applications,” 16 Jan 2025 | Do not use generative AI when you do not need it; start simple; do not skip human evaluation | https://huyenchip.com/2025/01/16/ai-engineering-pitfalls.html |
| Chip Huyen, *AI Engineering* (O’Reilly, 2025) | RAG for facts, fine-tuning for form; evaluation before architecture fashion | https://www.oreilly.com/library/view/ai-engineering/9781098166298/ and https://huyenchip.com/books/ |
| Chip Huyen book repo | Companion notes only; do not dump | https://github.com/chiphuyen/aie-book |
| Martin Zinkevich, Google Rules of Machine Learning | Rules 1, 2, 3, 4, 24, 25, 33 especially | https://developers.google.com/machine-learning/guides/rules-of-ml |
| Kapoor and Narayanan, “Leakage and the reproducibility crisis in machine-learning-based science,” *Patterns* 2023 | Eight-type leakage taxonomy; model info sheets; complex models can lose to simple ones once leakage is fixed | https://www.cell.com/patterns/fulltext/S2666-3899(23)00159-9 and https://arxiv.org/abs/2207.07048 |
| Kaufman, Rosset, Perlich, “Leakage in data mining,” KDD 2011 / TKDD 2012 | Leakage as illegitimate target information; legitimacy at prediction time | https://dl.acm.org/doi/10.1145/2382577.2382579 |
| Hyndman and Athanasopoulos, *Forecasting: Principles and Practice*, 3rd ed., §5.2 | Mean, naive, seasonal naive | https://otexts.com/fpp3/toolbox.html |
| Same book, §5.8 | MAE; test on later data | https://otexts.com/fpp3/accuracy.html |
| Same book, §5.10 | Time series cross-validation / rolling origin | https://otexts.com/fpp3/tscv.html |
| Hyndman, “Benchmarks for forecasting” | Seasonal naive as the seasonal benchmark | https://robjhyndman.com/hyndsight/benchmarks/ |

### Person vs row split

| Source | Use | URL |
| --- | --- | --- |
| scikit-learn, grouped cross-validation | Same person must not sit in train and test | https://scikit-learn.org/stable/modules/cross_validation.html |
| scikit-learn `GroupKFold` | Public implementation of a person split | https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html |
| Roberts et al., *Nature Machine Intelligence* 2021 | Patient-level splits in clinical ML | https://www.nature.com/articles/s42256-021-00307-0 |
| RSNA CLAIM, Item 20 | Partitions disjoint at patient level or higher | https://rsna.github.io/claim/item-20.html |
| Google ML Crash Course, dividing datasets | Duplicates across train and test | https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets |

### Baselines

| Source | Use | URL |
| --- | --- | --- |
| scikit-learn `DummyClassifier` | Majority / prior baseline | https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html |
| scikit-learn `DummyRegressor` | Mean / median baseline | https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyRegressor.html |
| Google ML Crash Course, debugging baselines | Mean and simple heuristic as rivals | https://developers.google.com/machine-learning/testing-debugging/common/check-your-understanding |

### Approach families, agents, evaluation

| Source | Use | URL |
| --- | --- | --- |
| Anthropic, “Building effective agents,” 19 Dec 2024 | Simplest path; workflow vs agent | https://www.anthropic.com/research/building-effective-agents |
| OpenAI, “A practical guide to building agents” | If a deterministic solution suffices, do not start with an agent | https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/ |
| OpenAI evaluation best practices | Task-specific evals; human calibration | https://developers.openai.com/api/docs/guides/evaluation-best-practices |
| OpenAI, evaluate agent workflows | Grade tool use and state of the world | https://developers.openai.com/api/docs/guides/agent-evals |

### Clocks, metrics, measurement function

| Source | Use | URL |
| --- | --- | --- |
| Akidau et al., “The Dataflow Model,” VLDB 2015 | Event time vs processing time | https://www.vldb.org/pvldb/vol8/p1792-Akidau.pdf |
| Google SRE, service level objectives | Name the indicator before trusting a chart | https://sre.google/sre-book/service-level-objectives/ |
| NIST AI RMF 1.0, AI 100-1 | Measure as a named function | https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf |
| NIST AI RMF Core, Measure | Categories for methods, metrics, TEVV | https://airc.nist.gov/airmf-resources/airmf/5-sec-core/ |
| NIST AI RMF Playbook, Measure | Practice notes | https://airc.nist.gov/airmf-resources/playbook/measure/ |

### Identity matching

| Source | Use | URL |
| --- | --- | --- |
| Fellegi and Sunter, “A Theory for Record Linkage,” JASA 1969 | Match, possible match, non-match | https://doi.org/10.1080/01621459.1969.10501049 |

### Already named in the current chapter, keep and add URLs

- Anthropic agents: https://www.anthropic.com/research/building-effective-agents
- OpenAI agents and evals: URLs above
- Google SRE SLOs: https://sre.google/sre-book/service-level-objectives/
- NIST AI RMF: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf

Saudi public pages stay background only, never legal advice. Course laws stay fictional.

---

## 8. Student-safe rewrite contract

The rewritten chapter may use:

- Already-released Al-Waha facts currently in section 10
- Wadiyan invented facts, including invented baseline behavior
- Public professional sources
- Course frames: claim / request / fact; in-force document; clinical urgency with a clinician; smallest approach; tool result; system of record

The rewritten chapter may not use:

- Al-Waha family assignments
- Lab printed lines or practice-file scores
- Packet extracts, prices, or dashboard digits
- Solution or grader material
- A Wadiyan-to-Al-Waha answer key

A student who reads only the lecture chapter should be able to run the method on Wadiyan and on Monday’s own desk, then open `Student_Copy` and do the Al-Waha matching from the files. The lecture must not do that matching.

---

## 9. Rewrite order

1. Freeze spoiler constraints. Draft section 10 first, still as questions.
2. Expand section 7 from the sources above. This is most of the new length.
3. Deepen Wadiyan in section 8 without adding an Al-Waha map.
4. Add rules, failure modes, and URL-backed further reading.
5. Count words. Land between 8,000 and 11,000.
6. Read section 10 and the review questions against `04-words.md` as a spoiler check: if a lecture sentence now answers a family the lab still asks the student to choose, cut it.

The day’s professional bar stays the approach memo: family, size labeled measured or claimed, citation, system of record, reason. The lecture teaches that bar. It does not fill Al-Waha’s memo.
