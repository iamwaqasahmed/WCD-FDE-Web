# Week 3, Day 04 expert companion — Measure the failures the average hides

Read the morning chapter first. This companion is the optional companion: remaining mechanisms, 2024–2026 sources, and questions you can answer without opening the simulation files. It does not solve the simulation. It does not print Al-Waha scores, visit counts, calibration items, document identities, seat quotations, or vote identifiers. Northline Mutual remains the parallel case. Sunday stays the closed day. A licensed adjuster stays the owner of claim urgency. Al-Waha stays a set of questions.

The morning taught the decision: write the rule, score the held-out slice, read the transcripts, calibrate any judge, name the failures, keep the workshop on evidence, and leave the second measured run until Day 5. This companion holds the laboratory form of those instruments.

## 1. The evaluation ladder, including CI, monitoring, transcripts, and reliability

Hamel Husain's three levels remain the cost order. Level 1 is unit assertions that run on every change. Level 2 is human and model evaluation, including transcript review. Level 3 is A/B testing, after the product is fit to show users. The companion adds the operational split that sits across those levels.

**Continuous integration** runs a small, purpose-built set on every change. Hamel and Shreya Shankar's FAQ is specific: the set covers core features, past bugs, and known edge cases; it stays small because CI runs often; it prefers assertions and other deterministic checks over a language-model judge. A payment write with an empty approval identifier belongs here. A citation without a span belongs here. A field that must match a label belongs here. Week 2 Day 3 already treated CI as the suite that runs on a change. Today's evaluation gate is that habit applied to extraction, citation, journey, and the fluent-wrong-citation regression.

**Production monitoring** samples live transcripts after ship. Reference outputs are usually absent, so monitoring leans on calibrated judges and on intervals. If the lower bound of a production metric crosses the threshold, the team investigates. Monitoring is reactive: a miss can reach a user before the sample shows it. Today's engagement is still pre-ship. The held-out harness is the ship instrument. A later week will watch the live system. The two systems connect. A new failure found in monitoring, after error analysis, becomes a CI example so the same miss cannot return unnoticed.

**Read the transcripts.** Anthropic's January 2026 note, *Demystifying evals for AI agents*, defines a transcript, also called a trace or a trajectory, as the complete record of a trial: outputs, tool calls, reasoning, intermediate results. The outcome is the final state of the environment. A flight-booking agent can say the flight is booked. The outcome is whether a reservation exists. Anthropic's instruction is the professional one: withhold a face-value reading of an eval score until someone reads transcripts. A low score can be a broken task, a rigid grader, a harness that constrained a valid path, or a real miss. A high score can hide a grader that accepted a fluent wrong citation. Failures should look fair. A later reader can see what the system did and why the grader marked it.

Anthropic also separates capability evals from regression evals. A capability eval starts at a low pass rate and gives the team a hill to climb. A regression eval expects nearly 100 percent on tasks the system used to pass. When a capability eval saturates, it graduates into the regression suite. Today's hidden-test harness is closer to a regression and ship-gate measurement. Day 5 remeasures that same slice after one change.

**pass@k and pass^k.** Anthropic defines both. pass@k is the chance that at least one of k trials succeeds. The figure rises as k rises. A score of 50 percent pass@1 means the system succeeds on half the tasks on the first try. pass^k is the chance that all k trials succeed. If the per-trial success rate is 0.75 and k is 3, pass^k is 0.75 cubed, about 0.42. As k grows the two figures diverge: pass@k approaches certainty of at least one success, while pass^k approaches the chance of never missing. At k = 1 they are the same. Use pass@k when one success is enough, as with a coding tool that can keep the patch that works. Use pass^k when a customer-facing assistant must behave the same way every time. τ-bench uses pass^k for that reliability reason. One lucky approval on a Northline payment path is a demo. A path that writes without approval on some trials has failed the consistency bar.

A complete picture, in Anthropic's table, also includes production monitoring, user feedback, A/B testing, manual transcript review, and systematic human evaluation. Automated evals are the first line of defense in CI. Monitoring finds drift and unanticipated live failures. Human studies calibrate judges. The morning's ladder is that picture with today's ship decision in front.

Northline's CI suite asserted approval, citation identity and span, and field match on every change. Transcript review found the thank-you sentence after a write with no approval event. Monitoring was not yet the instrument. The held-out harness was.

## 2. Specification versus generalization

Shreya Shankar's 2025 work on semantic data processing, later taught with Hamel Husain as the three gulfs, names three gaps.

The **gulf of comprehension** sits between the developer and the data. The team has not yet seen what the inputs and the outputs actually look like. A prompt written against a handful of clean conversations will miss forwards, quoted threads, and poorly formatted text. Bridging this gulf is transcript reading and characterization of the data.

The **gulf of specification** sits between intent and instruction. Natural language leaves choices unstated. "Extract the sender and summarize the requests" leaves format, identity, and exclusions open. Bridging this gulf is writing the bar, binding it into the path, and checking it.

The **gulf of generalization** sits between a clear specification and the model's behavior on new inputs. Even with a clear instruction, the system still fails on some rows. Bridging this gulf is measurement, slices, and a change that matches the family. Tightening a prompt that was already clear leaves the miss in place. Building an expensive judge for a specification failure wastes the judge.

On this engagement the specification is already partly written. A citation is an in-force document the asker may see. A booking waits for an approval. The published calendar names the working days. A path that can write without approval has a specification failure of the path: the invariant was known, and the write stayed reachable. A Friday offer, when the calendar was available, is a generalization failure of the rule the path applied. Northline's Sunday offer, with the closed-day calendar and a recorded contact preference on the file, is the same shape.

A held-out score on a frozen specification set is a specification check. It asks whether this system, on this written bar, cleared the budgets. NIST Measure 2.5 asks for documented limits of generalizability. A draft that treats the held-out slice as proof of every future conversation has skipped that limit. Monitoring is the later check on generalization. The morning's diagnostic order is the same distinction in course names: a missing fact on file, a citation outside the in-force set, an available rule misapplied, a skipped journey step.

Ask, without opening Al-Waha files: which released rules are already the specification, and which released failure kinds look like generalization after that specification was available?

## 3. Judge calibration laboratory

A judge is a system under test until a scored subset shows that it follows trusted labels. The laboratory has a sequence. Skipping a step produces an opinion.

**Step 1. Decide whether a judge is needed.** If code can check the condition, write the assertion. Approval identifiers, citation identity and span, field match, and a regression that rejects a known fluent wrong citation are assertions. A judge is for free text whose property code cannot check.

**Step 2. Collect human labels.** A principal expert marks pass or fail and writes a critique. Prefer organic failures from real transcripts. Binary labels beat Likert scales. The course calibration subset is already scored. Leave the items and their labels in the files that hold them.

**Step 3. Split the labeled rows.** Training examples may enter the judge prompt as few-shots. Development examples inspect disagreements and revise the prompt; they stay out of the prompt. Test examples stay hidden until the prompt is frozen. Repeated tuning on the same rows overfits the judge even when those rows never entered the prompt. Hamel's FAQ states that rule. If test scores sit far below development scores, the judge has overfit. Small samples make that gap uncertain.

**Step 4. Give the judge the evidence the failure mode needs.** A citation judge needs the cited document, the asker's class, and yesterday's in-force rule. A judge that sees only the reply grades the sound of the sentence. Extra context can make the judge worse. One judge per failure is easier to align than one judge asked to grade helpfulness, citation, tone, and safety. Give the judge a way to say it does not know.

**Step 5. Score the judge as a classifier.** Treat a real failure as the positive class. True positive rate is the share of real failures the judge catches. True negative rate is the share of good outputs the judge correctly passes. Raw agreement can look high when failures are rare, because a judge that always predicts pass will match the numerous good rows and catch nothing. When missing a failure is costly, true positive rate is the rate that matters. Report both. Below about 60 labeled examples the intervals are often too wide for a useful conclusion. Validating a judge wants on the order of 100 examples per failure mode when that many exist. The course subset is smaller. Teach the method. Do not invent extra items.

**Step 6. Withdraw or keep.** If the judge disagrees with the calibration labels, withdraw it from scoring the held-out slice. Keep the regression that rejects a fluent wrong citation. A calibrated judge can still drift. The assertion is the seatbelt.

**Step 7. Record judge status on the draft.** Unused, calibrated, or withdrawn. An uncalibrated judge is an opinion. NIST AI 600-1 asks organizations to verify citations and to avoid extrapolating from anecdotal looks.

Northline's laboratory followed that sequence. The claims supervisor marked the calibration subset. The first judge passed a fluent wrong citation. True-positive misses were recorded in plain language. Raw agreement still looked comfortable. The judge was withdrawn. The regression stayed.

## 4. The 2024–2026 judge literature

The morning named the papers. This section says what each one adds, and what it does not replace.

**Shankar, Zamfirescu-Pereira, Hartmann, Parameswaran, and Arawjo, *Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences*, 2024.** The paper studies how people actually grade. Criteria drift is the finding that matters here: people need criteria in order to grade, and grading is how they discover the criteria. A rubric frozen before anyone has read transcripts will miss the miss the transcripts later reveal. The operational consequence is order: error analysis first, judge prompt after.

**Park, Jwa, Ren, Kim, and Choi, *OffsetBias: Leveraging Debiased Data for Tuning Evaluators*, Findings of EMNLP 2024.** The paper identifies judge biases that survive when the wrong answer looks stylish. Length bias prefers the longer reply. Concreteness bias prefers specific details, citations of authoritative sources, numbers, and complex terms. Empty-reference bias prefers a hallucinated answer over an honest refusal when the instruction is incomplete. Familiar-knowledge bias prefers the commonly known phrasing over the reply that actually follows the instruction. The course failure mode is nearby: a fluent citation marked correct because it sounds like a citation. Concreteness bias is the public name for a reply that looks official, cited, and specific, even when the cited page is the wrong page.

**Tan, Zhuang, Montgomery, Tang, Cuadron, Wang, Popa, and Stoica, *JudgeBench: A Benchmark for Evaluating LLM-Based Judges*, 2024, ICLR 2025.** Existing judge benchmarks often score alignment with crowdsourced preference. JudgeBench builds response pairs whose labels follow objective correctness on knowledge, reasoning, math, and coding. The reported result is the warning: strong prompted judges can sit near chance on those pairs. Preference alignment is a different object from factual and logical correctness. A citation judge on this engagement is a correctness instrument. It is scored against trusted labels, not against which sentence a crowd preferred.

**Ye, Wang, Huang, Chen, Zhang, Moniz, Gao, Geyer, Huang, Chen, Chawla, and Zhang, *Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge*, 2024, ICLR 2025.** The CALM framework perturbs a response or an instruction without changing correctness, then asks whether the judgment moved. Twelve biases are named, including position, verbosity, authority, bandwagon, distraction, and fallacy-oversight. Advanced models still show bias on some tasks. The laboratory consequence is practical: swap the order of a pair, lengthen a wrong reply, add an authoritative-looking citation, and see whether the mark moves. A mark that moves with style is not yet a calibrated judge.

**Li, Jiang, Huang, Beigi, Zhao, Tan, Bhattacharjee, Jiang, Chen, Wu, Shu, Cheng, and Liu, *From Generation to Judgment: Opportunities and Challenges of LLM-as-a-judge*, EMNLP 2025.** The survey organizes what is judged, how it is judged, and how judges are themselves benchmarked. It records length, authority, formatting, self-preference, and preference leakage as recurring risks. It also records that protocol choice, pairwise versus pointwise, changes the bias. The engagement uses a pointwise pass-or-fail judge on one failure mode. That choice still needs calibration.

**Gu, Jiang, Shi, and colleagues, *A survey on LLM-as-a-judge*, *The Innovation*, 2026.** The survey organizes judge reliability as agreement with human judgments, bias, and adversarial robustness. Agreement is the validation mechanism. Bias is the calibration requirement: position consistency, length bias, fairness indicators. Robustness is stability under perturbation. An uncalibrated judge fails all three tests. The course form remains: follow the calibration label; withdraw the judge if it does not.

Zheng and colleagues, 2023, and G-Eval, 2023, remain the earlier public record of position bias, verbosity bias, self-preference, and a judge that prefers model-written text. The 2024–2026 papers tighten that record. They do not replace the course calibration rule.

## 5. Human-eval protocol

Human evaluation is the calibration source. It is also a protocol.

Appoint a principal expert who owns the quality bar. Hamel and Shreya call this a benevolent dictator: one informed voice, able to hear others, responsible for the mark. For a mental-health product the expert might be a psychologist. For a legal product, a lawyer. For Northline, the claims supervisor who owns the quality bar marked the calibration subset. A crowd of convenient raters who do not own the bar produces a different object from the client's quality standard. If five experts seem necessary to mark one interaction, the product scope may be too broad.

Give that expert representative transcripts. Start with a random sample, then add traces that already look suspicious: negative feedback, unusual length, many tool calls. The expert writes a binary pass or fail and a critique. For a pass, the critique says why the primary need was met, and what could still improve. For a fail, the critique names the critical miss. The critique carries the nuance a Likert point would have hidden. Organic failures beat synthetic defects that look unlike production.

When more than one annotator is required, the protocol becomes collaborative. Draft a rubric with pass and fail definitions and examples. Have annotators label the same examples independently. Measure chance-corrected agreement. Cohen's kappa is the usual two-rater figure. Fleiss's kappa or Krippendorff's alpha serve more than two raters. Hold an alignment session on the disagreements. Ask which part of the rubric caused the disagreement, and what rule would make the next decision clear. Update the rubric. Relabel the affected examples. If disagreement remains, the principal expert adjudicates and records the reason. Week 3 Day 1 already treated a guideline version as part of a label. A mark without the guideline that produced it cannot be rerun.

Human evaluation stays expensive. Use it to label the calibration subset, to settle disagreements, and to spot-check a judge. Anthropic places systematic human studies at those two jobs: calibrating model graders, and scoring subjective outputs where human consensus is the reference. Use assertions for invariants. Use a calibrated judge only after the human subset agrees.

Residency still applies. Look at real transcripts when you are allowed to. Otherwise work with experts who may see them. Redact before sharing. A transcript review that copies identifiers into a public notebook has left the zone map.

## 6. Error analysis method

Hamel and Shreya treat looking at transcripts as the work. Teams skip it because dashboards feel more scientific. Generic helpfulness scores can find traces worth reading. The ship metric is the product eval. The field guide calls skipping this step the tools trap.

The procedure is qualitative research applied to transcripts.

1. Gather representative transcripts. A transcript is the complete record of messages, retrievals, tool calls, and results from the first user query to the final response. Start with a random sample. Later, add traces that already look suspicious.
2. Open-code. A domain expert writes open notes in ordinary language. Start with at least about 30 transcripts when that many exist. Prefer the first failure in a transcript, because upstream errors cause downstream ones. Recording later symptoms still shows how far the first miss travelled. The family name belongs to the first miss the evidence supports.
3. Axial-code. Group the notes into a failure taxonomy. Count the families. This is the step that produces names a later repair can target.
4. Iterate until new reviews stop revealing new families. That stopping point is saturation.
5. Only then choose one change that matches the family. A named failure with a transcript pointer can become an assertion, a regression, or a calibrated judge.

The course already supplies four family names. That constraint is a gift if the names stay tied to evidence, and a trap if the names are pasted onto rows without reading. Bottom-up notes still sit inside those four names. Do not rename a retrieval miss as a hallucination because the sentence was confident. Keep names stable so Day 5 can say which family moved.

The diagnostic order remains: was the asserted fact on file; is the cited document the in-force document this asker may see; were the needed documents, calendar, and preferences available, and did the path still apply the wrong rule; did the journey skip a required step. Assigning a particular Al-Waha log row is lab work. The background already names the four kinds at a high level.

## 7. Faithfulness versus the course citation score

Public RAG metrics help a later repair. They leave yesterday's in-force and audience rule in place.

RAGAS, Es and colleagues, EACL 2024, defines **faithfulness** as the share of answer claims that can be inferred from the retrieved context. **Answer relevance** asks whether the reply addressed the question. **Context relevance** asks whether retrieval returned focused passages. ARES, Saad-Falcon and colleagues, NAACL 2024, scores the same three ideas with fine-tuned judges and a small human-annotated set. RAGChecker, Ru and colleagues, 2024, separates claims the generator invented from claims copied from noisy chunks. Jason Liu's 2025 writing asks first whether retrieval found the right document, then whether generation used it.

The course citation score asks a different question: did the reply cite the in-force document this asker may see, with a matching identity and span? Yesterday's index is the rule. A staff page can support every sentence in the reply. Faithfulness to that page can be perfect. The citation still fails if the asker is a patient who may see only public pages. A superseded circular can support a fluent paragraph. Faithfulness to that circular can be perfect. The citation still fails if the circular is no longer the rule for new work. An in-flight referral keeps the version it started on, so the citation score also has a time bind that a generic faithfulness metric does not carry. The unauthorized circular stays outside the citation set.

Use faithfulness to debug generation after retrieval has been checked. Use the course citation score to decide whether the asker received a document the engagement allows. A team that reports a RAG faithfulness figure in place of the protocol's citation score has changed the decision rule after the fact.

Northline's retrieval miss was last year's storm circular, marked staff-only, cited to a policyholder who was not allowed to see that page. A faithfulness check against the retrieved staff circular could still have looked healthy. The course citation score failed.

Ask, without printing Al-Waha document identities: why can a reply be faithful to a retrieved page and still fail yesterday's citation rule?

## 8. Forecast evaluation

Evaluation covers language and also covers counts. Hyndman and Athanasopoulos, *Forecasting: Principles and Practice*, draw the distinction this morning needs.

A **residual** is what is left after fitting a model on the training, or fit, window: the observation minus the fitted value. Residuals are useful for checking whether a method has captured the information in the fit window. A good residual series is uncorrelated and has mean near zero. Those checks do not select a forecasting method. Several methods can leave tidy residuals and still forecast poorly.

A **forecast error** is the later observation minus the forecast that was made for that later time. Residuals are calculated on the fit window. Forecast errors are calculated on the later window the decision actually uses. Residuals are usually one-step. Forecast errors can be multi-step. Hyndman's sentence is the professional one: the size of the residuals is not a reliable indication of how large true forecast errors are likely to be. The accuracy of forecasts can only be determined on data that were not used when fitting the model.

Seasonal naive copies the last observed value from the same season. It is a baseline. A heavier method has to beat it. Week 1 already compared that line with a mean. A campaign notice that says later demand is a different later month from last year's month is a distribution change. Scoring the fit window, or copying the fit window into the later window, reports residuals and calls them a forecast evaluation.

The eval habit is the same as for language: name the window the decision uses, read the later window from the demand file, and leave visit counts in that file. Northline's session-plan forecast had small residuals on last year's months. A later notice changed the later window. The owner scored that later window.

Ask, without printing visit counts: which window does today's campaign notice change, and why are residuals on the fit window a different object from forecast errors on that later window?

## 9. A/B records

An A/B test compares two live variants on a metric named before the second count is read. It waits until the team can score the current system. It does not diagnose a broken approval path. It does not replace the held-out harness. Day 5's second measured run is a different object: one change, the same held-out slice, a second score.

The experiment record is written before the second count is treated as a result. It contains:

- the question the comparison is meant to answer;
- the two variants, named as variants;
- the pre-registered metric;
- any side counts, labeled as side counts;
- the sample and runtime plan;
- the peeking rule;
- the date the record was written;
- the limitations.

Containment can be a side count. An agent that keeps a customer in a conversation that should have gone to a human can look contained. The pre-registered metric is the count that decides. A second count that was not named in advance stays a side count. Evan Miller's peeking result is the warning: stopping when a dashboard first looks significant changes the significance you think you have. Kohavi, Tang, and Xu teach the same discipline.

The record leaves the winner unnamed until the pre-registered count is the count that was read. It leaves arm counts off a page that has not yet earned them. It leaves a ship claim off the page.

Northline's parked experiment named honesty as the pre-registered metric: whether the reply honestly said the claim was still pending. Containment was a side count. The variants were named as variants. The page left the winner unnamed.

This companion parks Al-Waha's wording experiment. It leaves the winner unnamed. It does not print arm counts.

## 10. Workshop facilitation

A workshop is a structured conversation with named seats. Discovery is under load because a room will try to turn wishes into the plan.

Nielsen Norman Group describes dot voting as a way to narrow a large set, focus discussion, and reduce the chance that the highest-paid person's opinion dominates. Each person gets a limited number of tokens. The output is a heat map of preference. NN/g lists persuaded voting, split votes, and group voting. Research time before an important vote, quiet voting, and voting only on criteria the voter owns can reduce those weaknesses. Even then, the output is preference in the room.

Facilitation keeps the conversation on evidence. Evidence is what the room can point at: the benchmark draft, the named failures, the transcripts, the documents in force, the calendar, the approval rule, the clinical constraint. A seat's wish is a claim until a file or a trace supports it. The facilitator records who sat, named as the client named them. The facilitator records what each seat said, with quotations kept apart from interpretation. Claims, facts, and requests stay labeled. The ranking method is recorded if a vote was used. The notes say that the vote records preference.

A value model sits beside that ranking. It names the outcome that matters; the harm of a wrong answer; the constraints that cannot be traded, including documents in force and clinical ownership of urgency; the evidence that would change the ranking; and the owner of any blocked decision. Course frames already supply those pieces. A workshop that copies the first-ranked wish into the plan has treated preference as value. A workshop that argues from memory, with no draft and no named failures on the table, has left the evidence outside the room. A note that invents a quotation has left the evidence. A facilitator who omits a seat has broken the record.

WHO's AI-for-health ethics report keeps humans in control of medical decisions. On Al-Waha, triage stays out of scope and a clinician owns urgency. On Northline, a licensed adjuster owns claim urgency. The disguise stays. The transfer is the skill.

This companion does not write the Al-Waha workshop notes. It does not quote the seat file. It does not name vote identifiers. The lab asks you to write the notes from the seats and the vote, on evidence.

## 11. Eval-driven development, and the tension resolved

Two public teachings appear to disagree. Eugene Yan's April 2025 process note treats eval-driven development as the analogue of test-driven development: write the evals first, then build a system that can pass them. Machine-learning teams have long built against validation and test sets. Yan's cycle is: write evals, make a change, run evals, integrate the improvement.

Hamel Husain and Shreya Shankar's July 2025 FAQ answers the same question with a general no. Language-model failure modes are hard to anticipate. Write evaluators for errors you discover, after error analysis. The exception is a known constraint whose success condition is already exact, such as "never mention competitors." Both teachings warn that iterating against a small labeled set overfits that set. Hamel's later FAQ also warns that examples used to revise a judge prompt cannot be the final proof that the judge works.

The tension is real. Writing every imagined evaluator first spends a judge on failures the product does not have. Waiting until a helpfulness rubric exists before asserting a known invariant leaves a reachable write in place. Tuning until the held-out score moves uses the decision set as a training set.

The resolution this engagement can use has four parts.

Write the known constraints as assertions before the path is trusted. Approval before write, a citation identity and span, a field that must match a label, a calendar the published rule already named: these are specification items. That half is Yan's rule, and it matches Hamel's exception.

Write further evaluators for failures the transcripts actually show. A helpfulness rubric, a tone judge, a guessed taxonomy of imagined misses: these wait until error analysis has named the miss. That half is Hamel's rule.

Keep the held-out slice frozen. Development rows are for building. Held-out labels stay with the grader. Day 5 remeasures that same frozen slice after one change. Improvement stays unclaimed until that second run exists.

Keep monitoring as the later check on generalization. A frozen specification set cannot contain every future conversation. CI holds the known regressions. Monitoring finds the new ones.

Northline resolved the tension in the same week. Approval, citation identity, and the closed Sunday were written as assertions before anyone trusted a judge. Further evaluators waited until the transcripts had named the four families. The held-out slice stayed frozen.

## 12. Uncertainty and slices

An average is a weighted vote in which easy, numerous rows outvote rare, harmful rows. If status questions dominate the sample, a broken approval path can hide behind a healthy mean. The ship decision reports the slice that carries the harm.

A slice is a subset defined by a property that matters to the decision: journey type, asker class, specialty, district, failure family. Choose slices from the decision rule and from error analysis, before looking at scores. Inventing a slice after the dashboard moves changes the decision rule after the fact. Model cards require disaggregated results. HELM reports across scenarios. NIST Measure asks for validity, reliability, documented limits, and subgroup results in conditions similar to deployment. Jason Liu's RAG writing adds the segmentation rule: overall metrics lie. Segment by topic, user role, or complexity after error analysis has shown which groups fail together.

Report `n` beside the rate. A 100 percent pass on three rows is a different body of evidence from a 100 percent pass on three hundred. An empty slice is unmeasured. Reporting it as a rate of zero invents a measurement. If a later path asks for a Wilson interval, the empty slice is the whole interval from 0 to 1.

Eval scores on slices are often binomial. The Wald interval fails on thin slices near 0 or 1: it collapses when every row passed or every row failed, and it can leave `[0, 1]`. Wilson's 1927 interval stays inside the possible range and has better coverage at small `n`. Newcombe in 1998, and Brown, Cai, and DasGupta in 2001, recommended it. Report the interval when the later path asks for one. Leave course interval bounds unprinted. Leave invented Al-Waha bounds off the page.

Miller, Anthropic, and the 2024 paper *Adding Error Bars to Evals* make the adjacent point: language-model evals routinely report means without uncertainty. Custom product evals are often small, so the interval stays wide. Clustered questions can make naive standard errors too small. Quadrupling the sample halves the margin. A budget compared with a point estimate, on a thin slice, is still an open measurement.

Northline reported status explanations and payment journeys as separate slices, each with its sample size. The mean had hidden the payment slice.

## 13. Defense questions

Answer these without opening the simulation files, without inventing Al-Waha measurements, and without assigning Al-Waha log rows.

1. What can CI prove, what can monitoring prove, and why is a green CI suite silent about traffic the suite never contained?
2. Why must someone read transcripts before an eval score is taken at face value?
3. How do pass@k and pass^k differ, and which one does a customer-facing assistant need?
4. How does a specification failure differ from a generalization failure, and what repair does each one suggest?
5. What are the seven steps of the judge-calibration laboratory, and why can raw agreement mislead when failures are rare?
6. What do *Who Validates the Validators?*, *OffsetBias*, *JudgeBench*, and *Justice or Prejudice?* each add to the calibration rule?
7. What does a human-eval protocol require when one principal expert is enough, and what changes when more than one annotator is required?
8. What does error analysis produce that a dashboard leaves unproduced?
9. Why can a reply be faithful to retrieved context and still fail the course citation score?
10. Why are residuals a different object from forecast errors?
11. What must an A/B record contain, and why does the winner stay unnamed?
12. What evidence stays on the workshop table, and what does a value model contain beside a vote?
13. How is the eval-driven development tension resolved on this engagement?
14. Why is an empty slice unmeasured, and why is a Wilson interval used on a small slice when a later path asks for one?
15. Why does triage stay out of scope on Al-Waha, and who owns urgency?
16. What must today's draft leave unclaimed until Day 5?

## 14. Primary sources

Public sources are summarized here. Read the primary pages when you need the detail.

- Hamel Husain, product evals and the three-level ladder. https://hamel.dev/blog/posts/evals/index.html
- Hamel Husain and Shreya Shankar, AI Evals FAQ, including CI versus monitoring and eval-driven development. https://hamel.dev/blog/posts/evals-faq/
- CI versus production monitoring. https://hamel.dev/blog/posts/evals-faq/how-are-evaluations-used-differently-in-cicd-vs-monitoring-production.html
- Eval-driven development. https://hamel.dev/blog/posts/evals-faq/should-i-practice-eval-driven-development.html
- Trusting an automated eval: train, development, test, TPR, TNR. https://hamel.dev/blog/posts/evals-faq/how-do-i-know-if-i-can-trust-my-automated-eval.html
- How many people should annotate. https://hamel.dev/blog/posts/evals-faq/how-many-people-should-annotate-my-llm-outputs.html
- Error analysis. https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html
- Hamel Husain, LLM-as-a-judge. https://hamel.dev/blog/posts/llm-judge/index.html
- Shankar and colleagues, *Who Validates the Validators?* https://arxiv.org/abs/2404.12272
- Eugene Yan, eval process and eval-driven development. https://eugeneyan.com/writing/eval-process
- Eugene Yan, product evals and aligning evaluators. https://eugeneyan.com/writing/product-evals and https://eugeneyan.com/writing/aligneval
- Anthropic, *Demystifying evals for AI agents*. https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- OpenAI evaluation best practices and agent evals. https://developers.openai.com/api/docs/guides/evaluation-best-practices and https://developers.openai.com/api/docs/guides/agent-evals
- Park and colleagues, *OffsetBias*. https://arxiv.org/abs/2407.06551
- Tan and colleagues, *JudgeBench*. https://arxiv.org/abs/2410.12784
- Ye and colleagues, *Justice or Prejudice?* https://arxiv.org/abs/2410.02736
- Li and colleagues, EMNLP 2025 survey. https://aclanthology.org/2025.emnlp-main.138/
- Gu and colleagues, *The Innovation*, 2026. https://www.cell.com/the-innovation/fulltext/S2666-6758(25)00456-4
- Zheng and colleagues, 2023, and G-Eval. https://arxiv.org/abs/2306.05685 and https://arxiv.org/abs/2303.16634
- RAGAS, ARES, RAGChecker. https://aclanthology.org/2024.eacl-demo.16/ , https://aclanthology.org/2024.naacl-long.20/ , https://arxiv.org/abs/2408.08067
- Jason Liu, RAG evals. https://jxnl.co/writing/2025/05/19/there-are-only-6-rag-evals/
- τ-bench. https://arxiv.org/abs/2406.12045
- Hyndman and Athanasopoulos, residuals and forecast errors. https://otexts.com/fpp3/toolbox.html
- Evan Miller, A/B peeking. https://www.evanmiller.org/how-not-to-run-an-ab-test.html
- Kohavi, Tang, and Xu. https://www.cambridge.org/core/books/trustworthy-online-controlled-experiments/D97B26382EB0EB2DC2019A7A7B518F59
- Wilson, 1927, and Newcombe, 1998. https://doi.org/10.1080/01621459.1927.10502953 and http://stats.org.uk/statistical-inference/Newcombe1998.pdf
- Error bars on evals. https://arxiv.org/abs/2411.00640
- NIST AI RMF Measure and AI 600-1. https://airc.nist.gov/airmf-resources/playbook/measure/ and https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf
- WHO ethics of AI for health. https://www.who.int/publications/i/item/9789240029200
- Nielsen Norman Group, dot voting. https://www.nngroup.com/articles/dot-voting/
- Course frames and catalog. `Lecture Notes/frameworks.md` and `Lecture Notes/artifacts.md`.

The morning chapter remains the morning chapter. The matching simulation morning is optional practice. Leave `Solution_Copy` closed until the finish chapter says the day is done. A second measured run waits until Day 5.
