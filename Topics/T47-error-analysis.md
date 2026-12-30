# T47 — Error analysis and controlled improvement

This topic is about **changing one thing and remeasuring**. The decision it trains is: which failure to fix first, when the second run is allowed, and what evidence would let the team claim an improvement.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Error analysis** names failures from traces. **Controlled improvement** changes one thing, then remeasures on the same held-out slice. A prompt tweak without a named failure is a guess. A second measured run before the change is theatre. A win claimed on a different set is not a win.

The decision has four parts.

What to do. Look at traces. Name the failure. Choose one change. Remeasure on the same slice. Record cost. Write the before and after scores. Keep the rival.

What to refuse. Changing three things at once. A new slice for the second run. A workshop vote instead of evidence. A claim of improvement from a different golden set. A change that fixes one slice and breaks another, sold as a win.

What evidence would change the decision. A new failure name that is more frequent or more harmful. A change that does not move the named failure. A cost or latency budget the change misses. A slice that was thin and now has enough cases to score.

What weak work looks like. "We improved the prompt." No named failure. No same-slice rerun. Three edits in one afternoon. A demo of the one case that now looks better.

Hamel Husain's public writing on error analysis treats looking at traces as the core skill. [T45](T45-llm-evaluation.md) builds the score. This topic uses the score to choose the next change.

## 2. Why an FDE needs it

A forward deployed engineer owns a production outcome. After the first benchmark, the client will ask what happens next. The honest answer is a named failure and one change, not a pile of prompt experiments.

Language-model paths fail in different places. A retrieval miss needs a retrieval change. A skipped wait needs a gate. A citation miss needs a binding change. Changing the prompt when the span was never retrieved wastes the week.

Controlled improvement is how a team learns. If three things change, the second score cannot say which change helped. If the second run uses a new set, the second score cannot be compared.

The course uses this habit after evaluation. A later client will use it after every incident. [T52](T52-incidents-runbooks.md).

The harm of skipping this loop is operational. A retrieval miss is "repaired" with a sterner generation prompt. The generator still never saw the in-force span. A wait skip is "repaired" by adding tools. The write still happens without the named person. Three edits land in one afternoon. A later incident cannot be bisected. A second run on an easier set reports a win. The desk still fails the slice that carries the harm.

Clients will offer shortcuts. A workshop will vote for the visible model swap. A sponsor will ask for any change this week. A builder will peek at held-out failures and tune on them. A vendor will offer a new model as the improvement. An incident review will list ten actions and assign none. The FDE writes the named failure, the one change, and the same-slice rerun.

## 3. Learning objectives

By the end of this topic you should be able to:

- Name failures from traces, using a written taxonomy.
- Rank failures by harm and frequency, without inventing figures.
- Choose one change that matches the named failure.
- Remeasure on the same held-out slice.
- Refuse a win claimed on a different set.
- Write an improvement plan with before and after scores, cost, and the reopener.

## 4. Prerequisites

- [T45 — LLM, RAG, and agent evaluation](T45-llm-evaluation.md). The set, the slices, and the failure names come from evaluation.
- [T16 — Baselines and measurement design](T16-baselines-measurement.md). The rival stays.
- [T32 — Retrieval-augmented generation](T32-rag.md). Retrieval miss and generation ignore are different changes.
- [T44 — Software testing for FDE systems](T44-software-testing.md). Pin the clock. Grade state.

Lab commands, paste blocks, check strings, gold labels, and rehearsal-client scores stay with the course days.

## 5. Mental model

Hold four pictures.

**Look.** Open the traces of the failed cases. Do not start from a theory about the prompt.

**Name.** Write the failure in the taxonomy: retrieval miss, filter miss, citation miss, generation ignore, tool choice, argument, wait skip, state miss, hallucination, refusal miss.

**Change one thing.** The change matches the name. A retrieval miss does not start with a new system prompt.

**Remeasure.** Same set. Same slice. Same rival. Same model hash unless the change is the hash. Write the before and after.

The working loop is short. Score. Look. Name. Change one thing. Remeasure. Stop or choose the next name.

Hold two further objects beside those pictures. The **count** is how often a name appears on the named slice. Frequency without harm ranking will send the team to the easiest miss. Harm without a count will send the team to a rare curiosity while the rural slice stays broken. The **same slice** is the held-out set version the first benchmark used. The metric, the gate, the rival, and the grading method stay. A new set is a new measurement. It is not a comparison.

A useful operational picture is a laboratory assay, used here only as a measurement metaphor. The technician changes one reagent and reruns the same assay. Changing three reagents and a new kit produces a number nobody can interpret. The FDE's assay is the held-out slice.

## 6. Decision rules

1. Look at traces before proposing a change.
2. Name the failure in a written taxonomy.
3. Rank by harm first, then by frequency. A privacy leak outranks a clumsy sentence.
4. Change one thing.
5. Remeasure on the same held-out slice.
6. Keep the rival.
7. Record cost and latency beside quality.
8. Do not claim a win from a different set.
9. If the change fixes the named failure and breaks a previously passing slice, it is not a win.
10. A workshop vote is not a value model. Evidence decides.
11. Write the improvement plan before the second run, including the ship rule.
12. Invent no figure. If the slice is thin, say so.

## 7. Foundations at working depth

### 7.1 Traces

A trace holds the input, the role, the retrieved spans, the tool calls, the wait, the reply, and the store. Error analysis reads traces of failed cases, and a sample of passed cases. A passed case that retrieved the wrong span and still answered correctly is luck. Record it.

Do not paste identifying letters into a shared analysis folder. Use the allowed sample. [T54](T54-privacy-deletion.md).

### 7.2 Taxonomy

Use the taxonomy from [T45](T45-llm-evaluation.md). Add a name only when the existing names cannot describe the trace. A taxonomy that grows a new label for every case cannot be counted.

| Name | Typical matching change |
| --- | --- |
| Retrieval miss | Chunking, hybrid search, refresh, query rewrite that stays inside the allowed path |
| Filter miss | Metadata, ACL, in-force filter |
| Citation miss | Bind the reply to the retrieved span; refuse when no span |
| Generation ignore | Context order, refusal, shorter context |
| Tool choice | Catalog, description, or move the step into a workflow |
| Argument | Schema, clarification |
| Wait skip | Human-in-the-loop gate |
| State miss | Grade the store; fix the write |
| Hallucination | Bind the fact to a tool result or a citation |
| Refusal miss | Redirect and handoff |

### 7.3 Ranking

Rank by harm. A staff-document leak outranks a slow reply. A skipped payment wait outranks a clumsy greeting. Then rank by frequency on the held-out slice. Write the rank. A team that always fixes the easiest failure will leave the harm in place.

### 7.4 One change

One change means one named edit: the chunk rule, the filter, the citation binder, the tool catalog, the wait gate, the model hash. A "prompt improvement" that also changes the corpus and the temperature is three changes.

If the team believes two changes are required, run them in sequence, each with its own remeasure. Sequence is allowed. A bundle is not.

### 7.5 Same slice

The second run uses the same golden set and the same slice. A new set may be added for a newly discovered harm. It does not replace the old set. [T45](T45-llm-evaluation.md).

Pin the corpus snapshot unless the change is the corpus. Pin the clock. Record the model hash.

### 7.6 Cost of the change

A change that lifts citation and doubles latency may miss the desk budget. Record tokens, latency, and cost. [T51](T51-cost-capacity.md).

### 7.7 When to stop

Stop when the named failure is gone on the same slice, the previously passing slices still pass, the rival is still beaten, and the budget holds. Or stop when the remaining failures need a gate, a feed, or a decision the current slice cannot buy. Write the reopener.

### 7.8 Incidents

After an incident, error analysis uses the incident traces. The same loop applies: look, name, change one thing, remeasure. [T52](T52-incidents-runbooks.md).

### 7.9 Healthcare stays operational

When the client is clinical, name access failures: wrong referral status, missed reminder, failed handoff. Do not "improve" the assistant into a triage engine. A clinician assigns urgency. Give no care protocol.

### 7.10 What the readout may say

The readout may say: the named failure was a retrieval miss on the rural Arabic slice; the chunk rule changed; the same slice was rerun; citation moved; the staff slice still passes. The readout may not say: we improved the AI.

### 7.11 Looking at passed cases

A passed case can still hide a defect. The reply may be correct because the model already knew a public fact, while retrieval failed. The next circular change will expose that luck. Sample passed cases. Record retrieval, citation, wait, and store, not only the sentence.

### 7.12 Open coding, then counts

Read a batch of failed traces and write a short name beside each. Only after the names stabilize, count them. Counting first forces traces into labels that do not fit. Hamel Husain's public error-analysis writing treats this looking as the core skill. The FDE does not need a special product. The FDE needs the traces and the taxonomy.

### 7.13 Matching the change to the name

A retrieval miss does not start with a new system prompt. A wait skip does not start with a larger model. A citation miss does not start with a new vector store if the span was retrieved and the reply ignored it. Write the match: this name, this one change. If the team cannot name the match, the team is not ready to change.

### 7.14 Sequence, not a bundle

If two names both block the slice, fix the higher-harm name first, remeasure, then fix the next. Sequence produces two comparable scores. A bundle produces one score and no lesson.

### 7.15 Regression

After the change, rerun previously passing slices, including the staff refusal slice and the privacy slice. A citation gain that opens a staff leak is not an improvement. [T33](T33-permission-aware-retrieval.md) and [T53](T53-ai-security.md).

### 7.16 Fixtures versus live remeasure

A software fixture can prove the application still grades state. The quality remeasure uses the live path on the golden set. Do not replace the live remeasure with a fixture that recorded yesterday's reply. [T44](T44-software-testing.md).

### 7.17 When the matching change is not available

If the matching change needs a feed, a gate, or a purchase the client has not granted, write the stop rule. Do not substitute a prompt tweak and call it the fix. [T61](T61-delivery-judgment.md).

### 7.18 Neighbors

[T45](T45-llm-evaluation.md) supplies the set and the names. [T16](T16-baselines-measurement.md) supplies the rival. [T32](T32-rag.md) supplies retrieval. [T38](T38-human-in-the-loop.md) supplies waits. [T52](T52-incidents-runbooks.md) supplies incident traces. [T60](T60-executive-communication.md) carries the plan into the readout.

### 7.19 Pre-register the second run

Write the ship rule before the second run: which slice must move, which slices must not break, which budget must hold. A team that looks at the second score and then chooses the rule will find a flattering sentence.

### 7.20 Keep the notebook

Leave the traces pointers, the names, the one change, and the before and after counts. A client who cannot see why the change was chosen has a demo, not an improvement. [T63](T63-handover.md).

### 7.21 Open coding in practice

Open coding means reading a failed trace and writing a short name before looking at anyone else's label. The first pass uses the taxonomy from [T45](T45-llm-evaluation.md). If a trace does not fit, write a provisional name and keep reading. After a batch, merge provisional names that describe the same mechanism. Only then count.

A team that starts with a spreadsheet of expected labels will force traces into those labels. A retrieval miss that also produced a fluent wrong citation will be counted as a citation miss, and the next change will bind citations while the span remains absent. Read the candidates first. Then read the reply. Then read the store.

### 7.22 Sampling passed cases

Passed cases hide luck. The reply may be correct because the model already knew a public hours fact, while retrieval failed. The next circular change will expose that luck. Sample passed cases on the same slice. Record whether the in-force span was retrieved, whether the citation pointed at it, whether a wait happened, and whether the store matches. A pass that retrieved the wrong span is a latent retrieval miss. Write it in the tally as latent, not as a clean pass.

### 7.23 Matching repair families to names

Write the match before editing: this name, this one change, this rollback.

A retrieval miss matches chunking, hybrid search, a metadata filter, a query rewrite that stays inside the allowed path, or a freshness repair. It does not match a new system prompt as the first change.

A filter miss matches metadata, access control, or the in-force filter. It does not match a larger index that still mixes staff and public spans.

A citation miss matches binding the reply to a retrieved span, and refusing when no span supports the sentence. It does not match a new vector store if the span was already in the candidates.

A generation ignore matches context order, a shorter context, a structured output, or a refusal when the span is present and unused. Confirm the span was present before naming this.

A wait skip matches a human-in-the-loop gate. [T38](T38-human-in-the-loop.md). It does not match a larger model.

A state miss matches the write path, idempotency, or the confirmation check. [T40](T40-events-idempotency.md) and [T44](T44-software-testing.md).

If the matching change needs a feed, a gate, or a purchase the client has not granted, write the stop rule. A prompt tweak is not a substitute for a missing feed.

### 7.24 Burning the held-out set

Looking at held-out traces to name failures is allowed when the plan says so. Tuning the path against those items burns the set. After a burn, move the items to development, replace them, or declare a new held-out version. The next score is a new measurement. It is not compared with the old score as a lift.

Development-set scores may be watched during tuning. They are not the ship comparison. A readout that quotes the development score as the improvement is a claim.

### 7.25 Regression slices

After the change, rerun previously passing slices, including staff refusal, privacy, and any language slice that had already cleared the gate. A citation gain that opens a staff leak is not an improvement. [T33](T33-permission-aware-retrieval.md) and [T53](T53-ai-security.md). Write the regression result in the improvement plan even when every previously passing slice still passes. Silence is not a recheck.

### 7.26 Cost, latency, and zone

Record engineering time, labelling time, tokens, latency, operational moving parts, and residency impact. A chunk-rule change that adds a site filter may be cheap. A model swap may be expensive and may move the path across a zone. [T51](T51-cost-capacity.md) and [T43](T43-hybrid-environments.md). A quality lift that misses the contact-center latency budget is not a keep. A quality lift that sends private traces to a public judge is a refused path.

### 7.27 When the slice is thin

If the failing slice has too few cases, say so. Add allowed cases. Do not invent a percentage. Do not hide the thin slice inside the average. A change can still be justified by a high-harm failure on a thin slice, such as a staff leak. The report then says the slice is thin and the harm is high. It does not invent stability.

### 7.28 The improvement log

Keep a log: date, set version, failure name, change, before counts, after counts, cost, keep or revert, owner. The log is the client's memory. Without it, the next engineer repeats the same prompt tweak. The log does not hold personal data from traces unless the zone allows it. Task identifiers and failure names are usually enough. Trace excerpts stay in the allowed store.

### 7.29 Separating a software defect from a quality miss

A software defect fails a pinned journey: the store did not write, the clock was unpinned, the authorization check was skipped. A quality miss fails a golden-set outcome: the span was not retrieved, the citation bound the wrong version, the agent chose the wrong tool. Both can appear in the same week. Repair the software defect with the suite. Repair the quality miss with error analysis. A prompt change will not restore a missing unique constraint. A unique constraint will not retrieve a rural circular. [T44](T44-software-testing.md).

When a quality miss is also a software defect, name both. A state miss whose trace shows the write never ran is a software defect first. Grade the store, fix the write, rerun the suite, then remeasure the golden set if the desk-facing outcome still depends on model quality.

### 7.30 One change on a no-model path

If the chosen family is a query, a rule, or a workflow, error analysis still applies. Name the miss: wrong clock, wrong grain, unauthorized row, skipped wait. Change one rule or one query. Remeasure on the same cases. Do not add a language-model prompt to a SQL miss. [T26](T26-approach-families.md) and [T16](T16-baselines-measurement.md).

### 7.31 Stopping without claiming a finished desk

Stop when the named failure is gone on the same slice, previously passing slices still pass, the rival is still beaten, and the budget holds. Remaining failures that need a feed, a gate, or a client decision are written as stop rules with reopeners. The desk is not finished because one name moved. The improvement is finished when the plan says what moved, what remains, and what evidence would reopen the work.

### 7.32 Readout language

The readout names the slice, the failure, the one change, the same-slice rerun, the regression check, and the remaining name. It does not say "we improved the AI." A sponsor can check the first sentence against the plan. The second sentence cannot be checked. [T60](T60-executive-communication.md).

## 8. Worked example on a parallel case

The invented Naseem permit desk failed citations on the rural Arabic slice. The facts below are invented for this parallel case.

The traces show the in-force circular was not in the candidates. The reply cited a public leaflet. That is a retrieval miss, not a generation ignore.

A junior engineer proposes a new system prompt, a new temperature, and a larger model. The FDE refuses the bundle.

The one change is the chunk rule, so that circular clauses stay intact. The corpus snapshot stays. The model hash stays. The same slice is rerun.

Citation on that slice moves. The staff slice still refuses the staff table. Latency stays inside the budget. The improvement plan records the before and after counts, the one change, and the next name if one remains.

The team does not claim a win on a new set of friendly questions.

The worked ranking is written before the change. The rural Arabic citation miss is frequent on that slice and high harm: an applicant can follow a public leaflet instead of the in-force circular. The staff-table leak, if it appeared, would outrank the citation miss even if rare. In this invented run the staff slice still refuses. The first change therefore targets retrieval.

The FDE also samples passed rural cases. One passed case answered with the correct hours because the leaflet happened to agree with the circular. Retrieval had still missed the circular. That latent miss stays on the tally. The chunk-rule change is expected to move both the failed cases and the latent miss. The second run checks both.

If the second run had moved citation and opened a staff leak, the change would not be kept. If the second run had left citation unmoved, the chunk rule would be reverted or revised as a new single change. The gate would not move. A new set of friendly urban questions would not be introduced as proof.

The counts in this invented case stay unnamed as percentages. The plan records before and after counts on the same slice. Inventing a precise rate from a thin slice is refused.

## 9. Judgment under client constraints

A sponsor wants a visible improvement this week. Give the named failure and the one change. Do not promise a new model if the traces show a retrieval miss.

A client may have too few failed cases. Say the slice is thin. Add allowed cases. Do not invent a percentage.

If the matching change needs a feed the client has not granted, write the stop rule. [T61](T61-delivery-judgment.md).

If the change would send private traces to a public judge, refuse that path. [T43](T43-hybrid-environments.md).

Labelling budget may be scarce. The second run still grades the failing slice. Skipping the rural grade to save labels hides the harm. Humans remain the grade when a judge was never calibrated.

Time may forbid sequencing two needed changes. Steering may accept a bundle in public. The report then says attribution is lost. The next incident will be harder to bisect. A silent bundle is refused.

When the second run fails, say so. Revert or try the next single change. Do not declare a win from the development set. Do not move the gate to fit the score.

Healthcare stays operational. An access-path failure, such as a missed reminder or a failed handoff, is named and repaired as operations. The assistant is not improved into a triage engine. A clinician assigns urgency. Emergency wording is a handoff.

A client with no evaluation set cannot start this loop. The FDE writes that gap, builds or obtains an allowed sample, and refuses a claimed improvement until a same-slice rerun exists. A demo of the one case that now looks better is not the rerun.

## 10. Where this appears in an FDE engagement

Error analysis appears after the first benchmark, after every later change, and after every incident. A readout that asks for go-live without a named remaining failure, or without a statement that no remaining failure blocks the slice, is unfinished.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha scores, counts, or measurements. When a course morning needs this idea, open the course map. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab.

## 11. Failure modes

- Changing three things.
- New slice for the second run.
- Vote instead of evidence.
- Prompt change for a retrieval miss.
- Win claimed on a different set.
- Fix that breaks a previously passing slice.
- No cost recorded.
- Identifying traces in a shared folder.
- Assistant "improved" into clinical triage.
- Invented figures on a thin slice.
- Held-out set burned and still sold as held-out.
- Development score quoted as the improvement.
- Latent retrieval miss on a passed case ignored.
- Previously passing slices not rechecked.
- Matching change unavailable, prompt tweak sold as the fix.
- Private traces copied into a shared analysis folder.
- Gate moved after the second score.
- Improvement log absent, so the next engineer repeats the tweak.
- Bundle accepted in silence, with attribution claimed anyway.

## 12. Field checklist

- Traces of failed cases opened.
- Failure named.
- Rank written.
- One change named.
- Same slice rerun.
- Rival kept.
- Previously passing slices rechecked.
- Cost and latency recorded.
- Improvement plan written.
- No invented figures.
- Passed cases sampled for latent misses.
- Held-out set unburned, or a new version declared.
- Matching change written before the edit.
- Rollback named.
- Previously passing slices rechecked, including privacy and staff refusal.
- Zone of the traces recorded.
- Improvement log updated.

## 13. Artifact or evidence

The learner should be able to produce an **improvement plan**:

- Named failure and trace pointers
- Rank
- One change
- Same set and slice
- Before and after counts
- Rival
- Cost and latency
- Slices rechecked
- Stop or next name
- Reopener
- Rollback
- Latent misses on sampled passes
- Zone of the traces
- Whether the held-out set was burned

## 14. Course lookup

Open this topic on Week 3 Day 04 and Day 05, when evaluation and controlled improvement are under load. The [course map](course-map.md) lists those mornings beside [T45](T45-llm-evaluation.md) and requirements. Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that day's answers in the day's files. It remains useful after every later incident, when production traces become the next set of failures to name.

## 15. Review, transfer, and further reading

1. Why change only one thing?
2. Why keep the same slice?
3. Why look at traces before proposing a prompt change?
4. Why can a fix that breaks another slice not be a win?
5. What belongs in an improvement plan?
6. Why look at retrieval candidates before naming a citation miss?
7. Why sample passed cases?
8. What burns a held-out set?
9. Why recheck previously passing slices?
10. What does the readout refuse to say?
11. When is a bundle allowed, and what must the report then say?
12. Why is a thin slice reported as thin?

Transfer: choose a real system you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal. Keep Al-Waha names off the page. Take one recent failure. Name it. Name the single next change. Name the slice you would rerun. If you cannot point at a trace, mark that as a claim.

Further reading:

- Hamel Husain, error analysis writing. https://hamel.dev/blog/posts/evals-faq/
- Anthropic, "Demystifying evals for AI agents," 9 January 2026.
- [T45](T45-llm-evaluation.md), [T16](T16-baselines-measurement.md), [T32](T32-rag.md), [T52](T52-incidents-runbooks.md)

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **Look.** Traces before theories.
2. **Name.** Taxonomy, not "bad answer."
3. **Rank.** Harm first, then frequency.
4. **One change.** Matching the name.
5. **Same slice.** Same set, same rival.
6. **Recheck.** Previously passing slices.
7. **Cost.** Quality beside latency and tokens.
8. **Naseem.** Retrieval miss. Chunk rule only. Same slice rerun.
9. **Refuse.** Bundle of edits. New set. Vote. Invented figure.
10. **Artifact.** Improvement plan.
11. **Neighbors.** T16, T32, T45, T52.
12. **Course lookup.** Week 3 Day 04 and Day 05.
13. **Transfer.** One failure. One change. One slice.
14. **Readout.** Named failure, one change, same-slice rerun.
