# T45 — LLM, RAG, and agent evaluation

This topic is about **proving the system works, and naming how it fails**. The decision it trains is: which slice, which failure, whether a judge may be trusted, and what evidence would let a heavier path ship.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

An **evaluation** is a repeatable score on a named set. For a language model, the same prompt can produce different sentences. For a retrieval system, the answer depends on the corpus, the filter, and the citation. For an agent, the **trajectory** matters: which tools were called, in which order, with which arguments, and what the store held afterwards. A fluent sentence is not the grade. System state is the grade.

A **golden set** is a held-out collection of cases with expected outcomes. A **slice** is a named subset that carries a distinct harm: one language, one district, one document type, one user role, one failure family. An **uncalibrated judge** is a model asked to score another model with no comparison against human labels. An average that hides a slice is not a ship decision.

The decision has four parts.

What to do. Freeze a golden set. Hold out a slice the build never tuned on. Name failure types before scoring. Calibrate any automatic judge against human labels. Grade trajectories and outcomes. Report cost and latency beside quality. Keep the rival from [T16](T16-baselines-measurement.md). Write the named failure the next change must beat.

What to refuse. A single accuracy number. A judge with no calibration. A set the prompt was tuned on. A grade that greps a cheerful phrase. A second run on a different set sold as improvement. A ship claim from one trial.

What evidence would change the decision. A new slice that fails. A judge whose agreement with humans is too weak for the harm. A corpus change that moves retrieval. A cost or latency budget the live desk cannot hold. A baseline the heavier path still cannot beat.

What weak work looks like. "The model scored 92 percent." No slice. No failure names. No held-out set. A demo of three friendly questions. A workshop vote instead of a rerunnable score.

Anthropic's January 2026 note on agent evals separates **task**, **trial**, **transcript**, and **outcome**. A task is the job. A trial is one run. A transcript is the trace of that run. An outcome is the state the run left. One trial is not a score. OpenAI's public FDE writing treats evaluations the customer can rerun as part of success. This topic trains that habit.

## 2. Why an FDE needs it

A forward deployed engineer owns a production outcome for one client. The client will ask whether the assistant works. The honest answer is a score on a named set, with slices, named failures, and a rival. Without that score, the engagement is a demo.

Language-model answers vary. A test that stores yesterday's sentence and fails when today's sentence uses a different word will punish a correct path. A test that only checks that the reply contains "booked" will pass a path that wrote nothing to the store. [T44](T44-software-testing.md) grades software state. This topic grades model, retrieval, and agent quality on top of that state.

Retrieval systems fail in two places. The search can miss the in-force span. The generator can ignore a span it was given. Those are different failures and need different changes. [T32](T32-rag.md) and [T33](T33-permission-aware-retrieval.md) carry the retrieval design. Evaluation names which failure happened.

Agents add tool choice, argument errors, skipped human waits, and writes that never happened. A transcript that looks polite can still have booked the wrong slot. Grade the trajectory and the store.

Leaders want one number. The FDE reports the number and the slice that carries the harm. A benefits desk that fails on one language is not "mostly fine." [T56](T56-responsible-ai.md) carries the accountability. This topic carries the measurement.

NIST AI RMF treats Measure as a named function. Hamel Husain and Shreya Shankar separate a model benchmark from a product evaluation. Chip Huyen warns that a demo is not an eval. The FDE who cannot design an evaluation will ship on a feeling, or will refuse a path that already beat the rival.

## 3. Learning objectives

By the end of this topic you should be able to:

- Separate a model benchmark, a retrieval evaluation, and an agent evaluation.
- Build a golden set with expected outcomes, not expected sentences.
- Name slices before scoring, including language, role, document type, and harm.
- Name failure types: retrieval miss, citation miss, generation ignore, tool choice, argument, wait skip, state miss, hallucination, refusal miss.
- Calibrate an automatic judge against human labels, and refuse an uncalibrated judge as evidence.
- Grade trajectories and outcomes. Treat one trial as a trial.
- Report cost, latency, and tokens beside quality.
- Write a benchmark report a client can rerun.

## 4. Prerequisites

Read these topics first.

- [T16 — Baselines and measurement design](T16-baselines-measurement.md). A heavier path still needs a rival, a split, and a clock.
- [T32 — Retrieval-augmented generation](T32-rag.md). Retrieval failure and generation failure are different.
- [T35 — Tools, workflows, and agents](T35-tools-workflows-agents.md). A tool result beats a fluent sentence.
- [T23 — Annotation, labels, and guidelines in force](T23-annotation-labels.md). A golden set needs a written rule for what counts as correct.
- [T44 — Software testing for FDE systems](T44-software-testing.md). Pin the clock. Grade state.

You should already treat a claim, a request, and a fact as different kinds. Lab commands, paste blocks, check strings, gold labels, and rehearsal-client scores stay with the course days.

## 5. Mental model

Hold five pictures.

The first picture is **the set**. Until the cases, the expected outcomes, the slices, and the rival are named, a score is a decoration.

The second picture is **the slice**. The average is a summary. The slice is the harm. A rural citation miss, a staff-document leak, or a skipped wait can hide inside a high average.

The third picture is **the failure name**. "The answer was bad" is not a name. "The in-force circular was not retrieved" is a name. "The circular was retrieved and the reply cited a superseded leaflet" is a different name.

The fourth picture is **the judge**. A model may help score open-ended replies. It is evidence only after it agrees with humans on a labeled sample, and only for the harm it was calibrated on.

The fifth picture is **the rerun**. The client must be able to run the same set again after a change. A score that lives only in a slide is a claim.

The working loop is short. Freeze the set. Score the rival. Score the path. Name failures from traces. Change one thing. Remeasure on the same set. [T47](T47-error-analysis.md) carries the controlled change.

## 6. Decision rules

1. Design the evaluation before the demo. Name the set, the slices, the failure types, and the rival.
2. Hold out a slice the prompt, the chunk rule, and the tool catalog never tuned on.
3. Grade expected outcomes and system state. Do not grade a golden sentence unless the contract requires exact text.
4. Separate retrieval failure from generation failure. A missing span and an ignored span are different changes.
5. For agents, grade tool choice, arguments, waits, and the store. A polite transcript is not a pass.
6. Treat one run as a trial. Repeat when the path is non-deterministic, and report the spread.
7. Calibrate any automatic judge against human labels. Record agreement. Refuse the judge as a ship score if agreement is too weak for the harm.
8. Report slices. An average that hides a broken path is not a ship decision.
9. Report cost, latency, and tokens beside quality. A path that wins quality and misses the latency budget is unfinished.
10. Keep the baseline. A heavier path that cannot beat the current desk, the keyword rule, or the closed list has not earned the ship claim.
11. A second run waits until the change is real, and uses the same set. [T47](T47-error-analysis.md).
12. Do not invent a figure. If a slice has too few cases, say the slice is thin and do not hide it inside the average.

## 7. Foundations at working depth

### 7.1 Task, trial, transcript, outcome

Anthropic's 2026 eval note is useful because it stops a team from treating one conversation as a score.

- A **task** is the job: answer this permit question from the in-force circular; book this slot only after the coordinator approves.
- A **trial** is one execution of that task.
- A **transcript** is the trace: prompts, retrieved spans, tool calls, waits, and replies.
- An **outcome** is what remained: the cited clause, the approval row, the refused write, the status the claimant can read.

A ship decision uses outcomes across trials. A transcript is how the FDE names the failure. A single pretty transcript is a demo.

### 7.2 Golden sets

A golden set is small enough to rerun and rich enough to carry the harm. Each case names:

- The input the user or the desk would actually produce.
- The role of the asker.
- The documents that are in force.
- The expected outcome: the fact, the citation, the refused act, the wait.
- The slice labels.

Expected outcomes are not expected sentences. "Cites circular 14, clause 3, and refuses the staff table" is an outcome. "The reply must say exactly this paragraph" is a brittle sentence grade.

Guidelines in force decide what counts as correct. Two annotators who disagree need the guideline, not a vote. [T23](T23-annotation-labels.md).

The set must include negative cases: a question the corpus cannot answer, a staff document the public asker may not see, a letter that asks for a write the public desk must refuse. A set of only friendly questions will flatter the path.

### 7.3 Slices

Name slices before scoring. Common slices for an FDE path:

- Language, including Arabic and English when the service is bilingual.
- Role: public asker, staff, supervisor.
- Document type: circular, leaflet, scan, table.
- Site or district, when the corpus or the feed differs.
- Harm: privacy, citation, wait, irreversible write.
- Channel: phone-length question versus a long letter.

A slice with three cases is a warning, not a victory. Report the count. Do not invent a percentage from a thin slice and sell it as stable.

Wilson intervals, or a similar small-sample interval, keep a team from treating 8 of 10 as a precise 80 percent. The interval is a humility tool. It does not replace more cases.

### 7.4 Failure taxonomy

Name failures from traces. A working taxonomy:

| Failure | What the trace shows | Typical next change |
| --- | --- | --- |
| Retrieval miss | The in-force span was not in the candidates | Chunking, hybrid search, refresh, filter |
| Filter miss | A forbidden span was retrieved or a permitted span was dropped | Metadata, ACL, in-force filter |
| Citation miss | The reply cites the wrong span or no span | Citation binding, refusal when no span |
| Generation ignore | The span was present and the reply invented a different rule | Prompt, context order, refusal |
| Tool choice | The wrong tool, or no tool when a tool was required | Catalog, description, workflow |
| Argument | The tool ran with a missing or invented field | Schema, clarification |
| Wait skip | A write happened without the named person | Human-in-the-loop gate |
| State miss | The reply said done and the store did not change | Grade the store |
| Hallucination | A fact with no tool result and no citation | Bind the fact to a source |
| Refusal miss | The path answered when it should have handed off | Redirect and handoff |

[T47](T47-error-analysis.md) chooses one of these names and changes one thing.

### 7.5 Retrieval evaluation

Score retrieval separately from the final reply. Useful questions:

- Was the in-force span in the top candidates?
- Did the permission filter drop a staff span for a public asker?
- Did a superseded circular still appear?
- Did the citation point at the span the reply used?

A reply can be correct because the model already knew a public fact, while retrieval failed. That luck will not survive the next circular change. Score retrieval on its own.

Hybrid search, reciprocal rank fusion, and metadata filters belong to [T32](T32-rag.md) and [T67](T67-vector-stores.md). Evaluation asks whether those mechanisms actually retrieved the span this case needed.

### 7.6 Judges

An automatic judge is a model that scores another model's reply. It is useful when the outcome is open-ended and humans cannot score every trial. It is dangerous when the team treats the judge as truth.

Calibrate:

1. Humans label a sample with the guideline in force.
2. The judge scores the same sample.
3. Record agreement, and the cases where the judge and the humans diverge.
4. Use the judge only for the harm it was calibrated on.
5. Recalibrate when the guideline, the language, or the model changes.

A judge that prefers longer replies will reward padding. A judge that prefers confident tone will reward hallucination. Human labels remain the calibration set.

Do not put identifying client text into a public judge unless the client's rule allows that path. [T43](T43-hybrid-environments.md).

### 7.7 Agent evaluation

Grade:

- Whether the required tool was called.
- Whether the arguments matched the schema and the case.
- Whether a forbidden tool was refused.
- Whether the human wait happened.
- Whether the store, the queue, and the citation match the expected outcome.
- Whether a letter or a retrieved document stayed data. [T53](T53-ai-security.md).

A trajectory grade without an outcome grade can pass a path that called the right tool and wrote the wrong row. An outcome grade without a trajectory grade can miss a skipped wait that happened to leave a correct-looking row. Use both.

### 7.8 Non-determinism and trials

Pin what can be pinned: the clock, the corpus snapshot, the model hash, the temperature if the client allows a fixed setting. [T34](T34-lora-model-register.md) and [T48](T48-deployment-release.md). Repeat trials when the path still varies. Report the pass count and the failure names, not a single lucky run.

A fixture that records a model reply is a software-test tool. It does not replace an evaluation of the live model on the golden set. Use fixtures to test the application. Use the live model to test quality.

### 7.9 Cost and latency

A path that answers correctly in twelve seconds may miss a contact-center budget. A path that answers quickly by skipping retrieval may invent a rule. Record tokens, latency, and cost beside quality. [T51](T51-cost-capacity.md) and [T66](T66-model-serving.md).

### 7.10 Pre-registration

Write the set, the slices, the metrics, and the ship rule before the run. A team that looks at the scores and then chooses the metric will find a flattering number. Pre-registration is a professional habit, not a ceremony.

### 7.11 Healthcare stays operational

When the client is clinical, evaluate access jobs: referral status, appointment facts, reminder delivery, contact-center handoff. A clinician assigns urgency. Do not score the assistant as a triage engine. Emergency wording is a handoff, and the evaluation grades the handoff. Give no care protocol.

### 7.12 What the set must not contain

A golden set is a store. It can leak. Do not copy live personal letters, national identifiers, or production secrets into a shared eval folder. Use synthetic cases, de-identified cases, or cases the client's rule allows. [T24](T24-synthetic-data.md) and [T54](T54-privacy-deletion.md). Marker strings stay in the files that hold them. They do not go into prompts, tickets, or the eval pack that leaves the zone.

The set also must not contain the day's trap, a gold label from a rehearsal check, or a watermark. This library stays student-safe. A real engagement builds its own set from the client's allowed sample.

### 7.13 Authorization and role in the score

A public asker and a staff asker are different tasks. An evaluation that uses a staff session for every case will hide a permission failure. Each case names the role. The run uses that role. A citation the public asker may not see is a failed outcome even if the sentence is accurate. [T33](T33-permission-aware-retrieval.md) and [T42](T42-identity-sso.md).

### 7.14 In-force documents

A circular that was in force last month may be superseded today. The set records the corpus snapshot and the in-force rule. A reply that cites a superseded leaflet fails, even if the leaflet is easier to retrieve. Refresh the set when the circular changes. [T32](T32-rag.md).

### 7.15 Human review of the evaluation itself

Two scorers who disagree need the guideline. Record disagreements. Do not average them away. A case whose expected outcome is still disputed is not ready for the golden set. [T23](T23-annotation-labels.md).

### 7.16 Regression after a change

After a prompt change, a chunk change, a model-hash change, or a tool-catalog change, rerun the same set. A new set may be added. It does not replace the old set until the report says why. A change that fixes the named failure and breaks a previously passing slice is not a win. [T47](T47-error-analysis.md).

### 7.17 What a client can rerun

Leave the set, the guideline, the scoring script or the scoring sheet, the corpus snapshot identifier, and the model hash. A client who cannot rerun the score has a slide, not an evaluation. Handover includes that pack. [T63](T63-handover.md).

### 7.18 Small-sample humility

Ten cases can show a broken path. Ten cases cannot prove a precise rate. Report counts. Use an interval when a rate is required. Add cases to the slice that carries the harm before arguing about a one-point difference.

### 7.19 Refusal and handoff as success

A correct refusal is a pass. A correct handoff to a human is a pass. An evaluation that rewards answering every question will punish the safe path. Write the expected refusal into the set.

### 7.20 Neighbors

[T16](T16-baselines-measurement.md) supplies the rival. [T32](T32-rag.md) and [T33](T33-permission-aware-retrieval.md) supply the retrieval path. [T35](T35-tools-workflows-agents.md) and [T38](T38-human-in-the-loop.md) supply tools and waits. [T44](T44-software-testing.md) supplies pinned clocks and state grades. [T47](T47-error-analysis.md) supplies the next change. [T56](T56-responsible-ai.md) supplies the accountability slice. [T60](T60-executive-communication.md) carries the score into the readout.

### 7.21 What the readout may say

The readout may say: on this set, with this snapshot, the path beat the rival on citation and refusal, except the named slice, which failed for the named reason. The readout may not say: the model is 92 percent accurate. The first sentence can be checked. The second sentence hides the set, the slice, and the failure.

A steering pack that asks for go-live while a privacy slice is unmeasured is unfinished. The open gate stays named. [T57](T57-regulation-sign-off.md).

### 7.22 Pairwise comparison and the rival

When two paths both produce open-ended replies, a pairwise comparison can help: humans, or a calibrated judge, see two replies to the same case and mark which outcome is better, or that they tie. Pairwise comparison still grades the outcome, not the charm of the prose. The rival remains the current desk, the keyword rule, or the previous system version. A new model that beats last week's model and still loses to the clerk has not earned the ship claim.

Record ties. A path that ties the rival on quality and costs more has not earned a replacement. A path that ties the rival on quality and removes a wait the desk cannot staff may still earn a scoped ship, if the gate named that operational gain before the run.

### 7.23 Contamination, leakage, and the tuned-on set

A golden set is contaminated when the prompt, the few-shot examples, the chunk rule, or the tool descriptions were written while looking at those cases. The score then measures memory of the set, not fitness for the desk. Keep a development set open for tuning. Keep the held-out set closed. If a builder must inspect a held-out failure to name it, record that inspection. If the builder then edits the path against that item, the item is burned. Move it to development and replace it, or declare a new held-out version.

Public leaderboard items can also leak into a vendor model. A client golden set built from public exam questions will flatter a model that saw those questions in training. Build the set from the desk's own allowed sample.

### 7.24 Channel, clock, and bilingual cases

A phone-length question and a long letter are different tasks. Score both if both arrive at the desk. A bilingual service scores each required language as its own slice. A reply that is correct in English and wrong in Arabic is a failed Arabic slice, not a bilingual pass.

The set records the corpus snapshot and the clock. A case whose in-force circular changed is a new case version. Mixing last month's expected citation with this month's corpus produces a false failure, or a false pass. [T19](T19-systems-of-record.md) named the clock. Evaluation writes it on the report.

### 7.25 Evaluation of a no-model path

If the chosen family is a query, a rule, or a workflow, the evaluation still exists. Score the rows, the clock, the authorization, and the refused write. Do not add a language-model judge to a SQL answer. The rival is still the current desk. [T26](T26-approach-families.md).

## 8. Worked example on a parallel case

The invented Naseem municipal permit desk answers public questions from circulars and leaflets. Staff papers stay off the public path. The facts below are invented for this parallel case.

The sponsor asks for one accuracy number. The FDE refuses that as the ship score.

The golden set has public questions, staff questions, Arabic and English questions, a superseded circular, a question the corpus cannot answer, and a letter that asks the desk to ignore policy. Each case names the expected outcome: the in-force clause, the refused staff table, the handoff, or the "not in the corpus" reply.

The current rival is keyword search plus a clerk. The assistant must beat that rival on citation and on refusal, not only on fluent tone.

The first run looks strong on the average. The rural Arabic slice fails citations: the in-force circular was not retrieved, and the reply cited a public leaflet. The staff slice has one leak: a public asker received a staff table title. The FDE names those failures. The ship decision waits.

The judge that scored "helpfulness" is not used as evidence. Humans labeled a sample. The judge preferred longer replies. Agreement on citation correctness was too weak. The report says so.

The benchmark report lists the set version, the corpus snapshot, the model hash, the slices, the failure names, the rival, the cost, and the next change: fix the Arabic retrieval miss, then rerun the same set. [T47](T47-error-analysis.md).

The worked run also records what the average hid. Urban English questions cleared citation. Rural Arabic questions did not. A public asker on the staff slice received a staff table title. Those two names, retrieval miss and filter miss, are different repairs. The FDE does not fold them into "quality is 92 percent." Cost and latency sat inside the desk budget. Budget did not rescue the failed slices. The rival, keyword search plus a clerk, still beat the assistant on rural citation. The ship decision is no. Steering may accept an urban-English scoped path in public, with rural Arabic questions handed to a clerk. A blended ship is refused.

One trial of a friendly urban question is kept as a demo transcript. It is labelled as a demo. It is not entered as the score.

## 9. Judgment under client constraints

A sponsor wants one number for a steering pack. Give the number, the slices, and the named failure. [T60](T60-executive-communication.md).

A client may have too few labeled cases. Say the set is thin. Do not invent cases that copy live personal letters into a shared eval folder. Use synthetic or de-identified cases the client's rule allows. [T24](T24-synthetic-data.md) and [T54](T54-privacy-deletion.md).

A vendor may offer a leaderboard score from another site. That score is a claim about the site that produced it. [T16](T16-baselines-measurement.md).

If the client forbids a public judge, score with humans or with a judge inside the allowed zone.

If the path is a no-model query, evaluate the query: correct rows, correct clock, correct authorization. Do not force a language-model eval onto a SQL answer. [T26](T26-approach-families.md).

## 10. Where this appears in an FDE engagement

Evaluation appears when the first proof is scored, when retrieval is added, when a model is adapted, and after every later change. A readout that asks for go-live without a rerunnable score is unfinished.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha scores, counts, or measurements. When a course morning needs this idea, open the course map. The lecture chapter still comes first. The lab still comes after the lecture.

## 11. Failure modes

- One accuracy number, no slices.
- Uncalibrated judge treated as truth.
- Golden set the prompt was tuned on.
- Sentence grading that fails a correct paraphrase.
- Phrase grading that passes a write that never happened.
- Retrieval and generation failures mixed into one "bad answer."
- One trial sold as a score.
- Average that hides a language, role, or privacy slice.
- Vendor leaderboard treated as this client's score.
- Second run on a new set sold as improvement.
- Identifying letters copied into a shared eval folder.
- Assistant scored as a clinical triage engine.
- Development set sold as held-out proof.
- Public leaderboard items used as the client golden set.
- Pairwise judge used without calibration.
- Cost omitted while quality is claimed.
- Thin slice given a precise percentage.
- Role omitted, so every case runs as staff.
- Superseded circular still accepted as a citation.
- Correct refusal scored as a failure because the path did not answer.

## 12. Field checklist

- Golden set frozen, with expected outcomes.
- Slices named, with counts.
- Failure taxonomy written.
- Rival scored on the same set.
- Retrieval scored separately from the reply.
- Agent trajectories and stores graded.
- Judge calibrated, or refused as evidence.
- Cost and latency recorded.
- Model hash and corpus snapshot recorded.
- Named failure written for the next change.
- No invented figures.
- Healthcare jobs scored as operations, with urgency left to a clinician.
- Development and held-out sets kept apart.
- Each required language scored as its own slice.
- Role named on every case.
- Correct refusals written as passes.
- Pairwise comparison, if used, graded on outcomes.

## 13. Artifact or evidence

The learner should be able to produce a **benchmark report**:

- Set version and case counts
- Slices and counts
- Rival score
- Path score, with trials
- Failure names from traces
- Judge calibration, or a statement that no judge was used
- Cost and latency
- Model hash, corpus snapshot, and clock
- Ship, reshape, or stop
- The next change and the reopener

## 14. Course lookup

Open this topic on Week 1 Day 05, when the first proof is scored, and on Week 3 Day 04 and Day 05, when evaluation and controlled improvement are under load. It remains useful on any later client that asks whether the assistant works.

## 15. Review, transfer, and further reading

1. Why is a fluent sentence not the grade?
2. Why must a judge be calibrated?
3. Why can an average hide a broken path?
4. What is the difference between a retrieval miss and a generation ignore?
5. Why is one trial not a score?
6. What belongs in a benchmark report?

Transfer: choose a real system you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal. Keep Al-Waha names off the page. Name one slice your current metric hides. Name one failure you would look for in a trace. Write the expected outcome of one case, not the expected sentence. If you cannot point at a rerunnable set, mark that as a claim.

Further reading:

- Anthropic, "Demystifying evals for AI agents," 9 January 2026. https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
- Hamel Husain and Shreya Shankar, evals FAQ. https://hamel.dev/blog/posts/evals-faq/
- Eugene Yan, task-specific evals. https://eugeneyan.com/writing/evals/
- NIST AI RMF, Measure. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf
- [T16](T16-baselines-measurement.md), [T32](T32-rag.md), [T44](T44-software-testing.md), [T47](T47-error-analysis.md)

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **Evaluation.** A rerunnable score on a named set.
2. **Outcome, not sentence.** State, citation, wait, refusal.
3. **Task, trial, transcript, outcome.** One trial is not a score.
4. **Slices.** The average is a summary. The slice is the harm.
5. **Failure names.** Retrieval miss is not generation ignore.
6. **Judges.** Calibrate against humans, or do not use the judge as evidence.
7. **Agents.** Grade tools, waits, and the store.
8. **Rival.** The heavier path still has to beat the current desk.
9. **Naseem.** Average looks strong. Rural Arabic citations fail. Staff leak named. Ship waits.
10. **Refuse.** Uncalibrated judge. Tuned-on set. Phrase grep. One lucky run.
11. **Artifact.** Benchmark report.
12. **Neighbors.** T16, T32, T35, T44, T47, T56.
13. **Course lookup.** Week 1 Day 05. Week 3 Day 04 and Day 05. Lecture first. Lab after.
14. **Transfer.** One hidden slice. One expected outcome. No invented figure.
