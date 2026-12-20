# DAY PLAN — Week 4 Day 02

**Chapter under review:** `Lecture Notes/Week 04/Day 02.md`  
**Title:** Reconstruct the incident, then drop the stale hours  
**Action taken:** research only. No files edited.  
**Spoiler fence held throughout this plan:** no Al-Waha timestamps, hashes, rates, costs, error detail, or old-hours sentence. Lab commands, check strings, gold pages, and later-day facts stay out.

This plan is written for a later revision of the lecture chapter. It is not a rewrite of the chapter, and it is not a lab walkthrough. The lecture is read before `Student_Copy`. Facts used here come from the case, the syllabus, that morning’s student background, earlier finished days, the lecture-book front and back matter, and public primary sources.

---

## 1. Score

### 1.1 Working score

**71 / 100** as a pre-lab professional chapter.  
**58 / 100** against the requested professional depth on OpenTelemetry GenAI traces, spans, SLI/SLO, CPU as a non-incident, cache invalidation, document drift, shadow traffic, and Google SRE postmortems and runbooks.

The chapter already does the course job. It uses the fifteen-part spine. It keeps Harborlight as the parallel case. It teaches reconstruction before cause, a board that leads with user-facing indicators, event-driven cache drop, shadow hold, and a timeline plus runbook that can stand without the author. It refuses retraining and a larger external model as incident repairs. It asks Al-Waha questions and leaves the lab pages unwritten.

It does not yet teach those ideas at the depth a practitioner would need on a client morning, or at the depth the named public sources actually contain. The technical-foundations section is a competent sketch. The sources named in further reading are the right family. The chapter rarely uses what those sources actually say.

### 1.2 Scorecard

| Dimension | Score | Why this score |
| --- | --- | --- |
| Spine and anatomy | 15 / 15 | All fifteen required sections are present, in order, with the required jobs. |
| Voice and teaching | 12 / 15 | Professional textbook English. Terms are defined. Some sections still read as a vocabulary pass rather than a decision. |
| Decision teaching | 13 / 15 | Rules say what to do and what to refuse. Several rules still lack the evidence that would change the decision. |
| Parallel case | 13 / 15 | Harborlight is invented, worked, and distinct from Al-Waha. The worked example is complete but thin on span shape, implicit error, and failed mitigation. |
| Continuity | 12 / 15 | Week 1 Day 4, Week 2 Day 4, Week 3 Days 2–3, and Week 4 Day 1 are named. The chapter misstates what today’s background already released. |
| Artifact bar | 13 / 15 | Timeline and runbook match the catalog. Dashboard companion is present. Postmortem versus timeline versus runbook is not separated. |
| Spoiler discipline | 12 / 15 | No timestamps, hashes, rates, costs, error detail, or old-hours sentence appear. The chapter claims the background already named the three drifts and `document.changed` for the Ramadan circular. `00-background.md` does not. Those names appear later, in Student Copy chapter 04. |
| Requested professional depth | 11 / 20 | OpenTelemetry is named as a vocabulary. GenAI semantic conventions, span status, sampling, four golden signals, implicit errors, SLI as a ratio, error budgets, cache provenance, shadow versus canary, and blameless postmortem practice are missing or only hinted. |
| Length versus writing standard | 8 / 10 | About 6,486 words. The writing standard asks for 4,000 to 6,500. The chapter sits at the ceiling. Deepening must replace thin sentences. It must not append a second chapter. |
| **Total** | **71 / 100** | Course-complete. Professionally unfinished on the requested topics. |

### 1.3 What the current chapter already gets right

The opening vignette is the right shape. A leader hears a model failure. The engineer asks for telemetry, the change feed, and the cache. CPU is flat. Latency moved. Tool spans named a status tool and ended in error. Hours stayed fast because a stored sentence was still being served. A later circular was already in force. A candidate on shadow traffic looked cleaner, and the shadow file held no comparison. The morning is reconstruction, then containment.

The mental model is usable. Trace, span, latency, errors, tool failures, cost, CPU, drift, cache, shadow traffic, timeline, and runbook are defined. The diagram is the right picture for a lecture.

The decision rules are the right family. Reconstruct from telemetry. Open the incident record before the host record. Keep the alert out of the latency figure. Name the tool. Sum cost at the grain the client operates. Treat a stale cache as a store problem. Invalidate on the justifying document. Name every drift the signals show. Keep in-flight work on its start version. Hold shadow off the patient reply. Write the timeline from the spans. Refuse the heavier model as incident response.

The Al-Waha section asks. It does not answer. It tells the student to read timestamps, hashes, rates, costs, error detail, and the old hours sentence from the files. That fence is correct.

The failure modes are generic. They do not name Al-Waha’s hidden trap. The artifact standard matches the catalog. The transfer prompt is about the reader’s own organization.

### 1.4 What the score is not saying

A 71 is not a request to throw the chapter away. The spine, the parallel case, the refusals, and the spoiler habit should stay. The revision is a deepening of sections 5, 6, 7, 8, 11, 13, and 15, plus a correction in sections 4 and 10 about what the background actually released.

The writing standard still binds. A revision that grows past 6,500 words by adding source summaries will fail the book’s own length rule. The professional depth has to arrive as sharper decisions, not as a literature review.

---

## 2. Gaps

These gaps are ordered by how much they weaken the morning’s decision. Each gap names the missing professional idea, the current chapter’s treatment, and the decision the student still cannot make.

### 2.1 OpenTelemetry GenAI traces are named, then left unused

The chapter says OpenTelemetry treats a trace as a tree of spans, and that each span has identity, parent, name, start, duration, status, and attributes. That is true, and it is not enough.

A later reader of an assistant incident needs the public GenAI vocabulary, even if the classroom replay uses a simpler row shape. OpenTelemetry’s GenAI semantic conventions, now housed in the dedicated `semantic-conventions-genai` repository after the core conventions moved, describe an agent turn as a tree: an invoke or turn span, child inference spans, child execute-tool spans, and retrieval spans. Inference spans carry the requested model, the responding model, and token usage. Execute-tool spans carry the tool name. Retrieval spans carry the operation name and, when opted in, document identities. Content capture is off by default because prompts, tool arguments, and retrieved text can hold sensitive data.

The chapter never says that. It never distinguishes a model identity from a registered content hash. Week 2 Day 4 already taught that a model identifier and a hash are two facts, and that the probe reports the hash. Day 02 needs the same distinction on the span: the span should show which registered identity served the turn. The chapter says “registered model identity” and never says why a display name is not that identity.

The chapter also never says that GenAI conventions are still in Development. A client platform may emit vendor names. The operating habit is the same either way: name the tool, name the registered identity, keep the token count, and keep content off the shared record.

### 2.2 Span status, error type, and implicit error are collapsed

The chapter says errors are spans whose status is error. OpenTelemetry status has three codes: Unset, Ok, and Error. Unset is the default for a completed operation with no recorded error. Error is the failed operation. Ok is an explicit final success mark. Recording-errors guidance says a failed operation should set status to Error and set `error.type`. Status description may carry extra information only when that information is not expected to hold sensitive detail.

That distinction matters on this morning. A hours turn can finish with Unset or Ok, return a fluent sentence, and still be an incident. Google’s monitoring chapter calls that an implicit error: a success response coupled with the wrong content. Catching HTTP 500s at a load balancer finds explicit failures. Only an end-to-end check against the document in force finds a wrong hours answer.

The chapter treats the stale hours path as a cache problem, which is correct, and never names it as an implicit error. A board that counts only span status Error will miss the callers who arrived after the desk closed. Tool failures are a subset of explicit errors. Hours drift is often an implicit error with a fast, successful-looking cache hit.

### 2.3 Sampling is mentioned, then left as a slogan

The chapter says that if the platform samples one turn in a hundred, the incident replay must still be complete for the window under investigation. That sentence is right. The student still cannot say why.

OpenTelemetry sampling documentation separates head sampling from tail sampling. Head sampling decides early, usually from the trace identity, and cannot guarantee that every error trace is kept. Tail sampling waits until the trace is largely complete and can keep traces that contain an error, a slow tail, or a named attribute. A sampled dashboard is a sketch of ordinary traffic. An incident window needs the traces that actually failed, the traces that served the stale hours, and the traces that show which hash served.

The chapter should also say that a missing child span is not proof the child never ran. The OpenTelemetry data model records parentage from child to parent. Sampling, delay, or a partial query can produce a fragment. Reconstruction uses the spans that exist and marks the gaps.

### 2.4 SLI, SLO, and SLA are defined, then not used as a measurement practice

The chapter separates indicator, objective, and promise. That is the Google SRE distinction, and it is the right one. The rest of the SRE practice is missing.

The workbook recommends treating an SLI as a ratio of good events to total events. Latency is a distribution. A mean can look acceptable while the slow tail is the incident. Google’s monitoring chapter says to distinguish latency of successful requests from latency of failed requests, because a fast failure can make a mean look healthy. The chapter says latency is a distribution and then stops.

An SLO includes a window. The workbook distinguishes rolling windows from calendar windows. An error budget is the allowed remainder under the objective. Alerting on SLOs is about significant burn of that budget, judged by precision, recall, detection time, and reset time. The chapter never mentions error budget, window type, or why a page should fire on user-facing symptoms.

The chapter correctly says the replay note states the objective window, and that the timeline uses the first tool error and the alert. It must keep doing that without printing the window. The gap is the missing professional habit around that window: what the indicator is, what “outside the indicator” means, and why the alert is detection rather than a user-turn duration.

### 2.5 CPU is correctly refused, and the four golden signals are not reconciled

“CPU is not an AI incident” is the right course sentence. A reader who has opened Google’s monitoring chapter will ask why saturation is one of the four golden signals if CPU is not the incident.

The professional answer is that latency, traffic, errors, and saturation together cover a user-facing system, and that saturation is context. CPU, memory, disk, and accelerator occupancy say how full the hosts are. They do not say that a tool failed, that a cache served a superseded circular, or that one hospital’s meter moved. CPU can also rise because a batch started or a model loaded while user-facing indicators stay inside the objective.

The chapter says host saturation sits beside the board as context. It never names traffic as a signal, never names implicit errors, and never says that a fast wrong answer is worse for this incident than a slow host. Day 03 will put a batch on the same pool. Day 02 has to leave a board that can later show whether chat held its latency. A CPU-only board cannot do that job. A board that ignores saturation entirely also cannot explain a later surge. The revision should keep CPU off the lead of the incident board and keep saturation on the board as host context.

### 2.6 Cost is present, and unbounded consumption is only a reading-list item

The chapter says a retry storm can look like a healthy host while the meter climbs, and that cost is summed at the grain the client operates. OWASP LLM10:2025 Unbounded Consumption names denial of wallet, retry and flood consumption, and the need to monitor resource use. The chapter’s further reading names unbounded consumption. The foundations never connect a failing tool, a retry, a token count on the span, and a per-site meter.

The shared page holds a pointer to the meter. Copied costs stay off narrative pages. That fence is correct. The missing teaching is the mechanism: each turn spends tokens; a failed tool often spends them twice; a shadow copy spends them again; a cluster total can hide one site.

### 2.7 Document drift is taught as an operating mismatch, and the monitoring literature is only waved at

The chapter correctly separates model-monitoring drift from operating drift. Weights can stay unchanged while the served answer no longer matches the document or clinic fact in force. Hours, criteria, and clinic are named as operating kinds. In-flight work keeps its start version.

The missing professional layer is the mapping. NIST AI RMF Measure 2.4 and Manage 4.1 treat drift as production behavior that no longer meets the assumptions of the original design, and they require post-deployment monitoring, user feedback, appeal and override, incident response, and recovery. Gama’s concept-drift survey separates a change in the input distribution from a change in the relationship between inputs and the correct output. For a retrieval assistant, a superseded circular is closer to a correctness or freshness failure than to a weight failure. The repair is the store, the index, the citation, and every cache in front of them.

The chapter should keep the course meaning of drift, then show why a leader’s “the model drifted” sentence is a claim. It should also say that classical drift monitors can stay quiet while a circular changes, because the weights and the input mix may look ordinary.

### 2.8 Cache invalidation stops at event versus TTL

The chapter teaches the right first rule. Time-to-live is a weak substitute. A circular can change inside the window. When `document.changed` names the justifying circular, the hours cache drops. An unrelated document leaves that cache in place. Invalidation has to reach every store that can answer. The cached value carries the document identity it was built from.

The missing professional layer is provenance, races, and every cache.

RFC 9111 defines freshness, validation, and invalidation for HTTP caches. A stored response can be fresh by clock and still be the wrong representation after the origin changed. Validators such as an entity tag exist so a cache can ask whether the stored representation is still current. Redis cache-aside documentation states the ordinary application pattern: read the cache, fall back to the primary on a miss, write the result back, and delete the key on write so the next read repopulates. The Redis page also names cache stampede: when a popular key disappears under load, many callers hit the primary together.

For a document-backed hours answer, the professional pattern is provenance. The cached value stores the document identity, and preferably the version or content identity, that justified it. A reverse map from document identity to cache keys lets a change event drop only the answers that document justified. A time-to-live remains a safety net for a missed event. It is not the repair.

Two races belong in the chapter because they recreate the incident after a correct invalidation. First, a slow request can miss, read the old circular, and write the stale answer back after the cache was emptied. A version check on write refuses that refill. Second, invalidation that runs before the index has followed the change feed can refill from the old index. Week 3 Day 3 already required the index to follow the feed. Day 02 has to say that the cache drop and the index update are one operating pair.

The chapter already says a gateway cache can keep serving after the application cache drops. It should add browser or CDN copies only as a general store-map habit, without turning the morning into an HTTP lecture. Week 4 Day 1 already taught that deletion is incomplete if one store still holds the person. Cache invalidation is that habit applied to a public fact.

### 2.9 Shadow traffic is defined, and canary, dark launch, and side effects are missing

The chapter says shadow traffic copies live requests, stores candidate replies, and leaves the user on the production reply. Three clinic rules follow: the patient reply stays registered; a path that writes into the live response has stopped being shadow; promotion waits until a comparison has been run and matched.

The missing professional layer is the neighbouring patterns, and the ways a “shadow” path stops being shadow.

Google CRE’s dark-launch note describes a copy of real traffic whose result is discarded before it returns to the user. Istio and Envoy document mirroring as fire-and-forget: the primary response returns to the caller; the mirrored response is discarded. Google’s canary chapter describes a different pattern: a partial, time-limited deployment that real users receive, compared with a control. A canary spends user experience. Shadow traffic is supposed to spend none.

A clinic shadow path can still harm. A copied letter can leave the private zone. A candidate that books, sends, or writes has applied a mutation twice. Google’s dark-launch note says diffing is nearly impossible for mutations, because the same mutation cannot sensibly be applied twice in parallel. The candidate can also add latency if the live path waits for it. The live path must not wait. Comparison needs a pre-registered metric, slice, and match rule. A glance at cleaner sentences is an impression. A missing comparison field is a hold.

The chapter should also say that shadow traffic is not a promotion path during an incident. Comparison can continue on the copy. The patient reply stays registered. Week 2 Day 4 already made the probe report the registered hash. Promotion changes that identity. It waits for evidence.

### 2.10 Override is present, and NIST appeal-and-override is unused

The chapter treats a staff restatement as a stamp, and the override share as a measured operating signal. NIST Manage 4.1 asks for mechanisms that capture user input, appeal and override, incident response, and recovery. The chapter can connect those without importing a second vocabulary. An override is evidence that the served fact and the desk diverged. The share stays in the measured record. It does not go onto a narrative page as a copied rate.

### 2.11 Timeline, postmortem, and runbook are named, then not separated

The chapter says Google’s postmortem practice asks when it started, how it was detected, what the impact was, what changed, what was tried, what recovered, and what will prevent a repeat. The timeline is the screenplay. The runbook is the next response.

Google’s postmortem chapter asks for more than a timeline. A postmortem is a written record of the incident, its impact, the actions taken, the root causes, and the follow-up actions. It is blameless. It is reviewed. It carries no end-user identifying information. Triggers are defined before the incident. The example postmortem in the SRE book includes summary, impact, root causes, trigger, detection, resolution, action items with owners, lessons, and a timestamped timeline whose lines point at evidence. The timeline footnote calls the timeline a screenplay.

The course artifact for this morning is the timeline and the runbook, with a dashboard companion. The chapter should say that a postmortem is the later learning record, and that today’s timeline is the screenplay the postmortem will later need. It should not ask the student to write a full Google postmortem. It should teach the habits the timeline already needs: named timezone, detection, impact over time, actions by role, failed mitigations, recovery and exit criterion, evidence pointers, no personal data, no opinions as facts.

The runbook gap is similar. Google’s introduction chapter says a playbook produces a large improvement in time to repair compared with improvising. The on-call chapter says alerts should be symptom-based and actionable, and that a playbook sits beside the alert. Workbook on-call practice says a playbook explains severity and impact, then debugging and mitigation. Playbooks go stale. The course runbook bar already asks for symptom, detect, scope, impact, first checks, diagnosis, mitigations with stop conditions, escalation, recovery check, owner, and last verified date. The chapter states that bar. It never says why “looks better” fails, or why a runbook that retells the architecture cannot be followed at speed.

Incident management is also thin. Google’s managing-incidents chapter asks for a clear command, a living incident record, preserved evidence, and a preference to declare early. Troubleshooting asks the responder to stop the bleeding before root-causing, and to treat the leader’s sentence as a problem report whose expected and actual behaviour still have to be established. The chapter’s “reconstruct before you accept a cause” rule is the right start. Containment of a stale cache and a failed tool belongs in the same morning.

### 2.12 Privacy of traces is under-taught

Week 4 Day 1 required logs to drop identifiers. Day 02 traces can hold the same person. OpenTelemetry GenAI guidance says prompt content, tool arguments, retrieval query text, and tool results can contain sensitive information, and that default capture is metadata: model, tokens, duration, tool name. The chapter says error detail belongs on the restricted record. It should say the same of prompt text, letter text, phone numbers, and retrieved patient content. A shared timeline records that a span failed, which tool it named, and where the restricted detail lives.

### 2.13 Continuity error about today’s background

Section 4 and section 10 say the background already names the three drifts as hours, criteria, and clinic, and already says that `document.changed` for the Ramadan circular drops cached hours.

`00-background.md` says the replay is open; the student leaves with a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes; a board that only has CPU, or a cache that still serves the old hours, is not done.

The three drift names and the `document.changed` rule appear in Student Copy chapter 04, which the student opens after the lecture. Week 3 Day 3 already taught a change feed and “document-changed events.” The case already says Ramadan will change clinic hours. The lecture may teach hours, criteria, and clinic as operating kinds, because that is the day’s skill. It should not claim that this morning’s background already named them.

### 2.14 Further reading has no URLs, and one citation is loose

The writing standard asks for summaries of primary pages. URLs help a later instructor. The current further reading names books and frameworks and gives no pages.

Anthropic’s *Building effective agents* is cited as “look at the traces of tool use.” That post asks agents to take ground truth from tool results at each step. The later Anthropic evals note is the page that tells builders to read transcripts. The course eval loop already says look at traces. The revision should cite the page that actually says the thing.

OpenTelemetry’s old GenAI docs URL now says the conventions moved. Further reading should point at the current traces page and the GenAI conventions repository, and should say the conventions are Development.

### 2.15 Length ceiling

The chapter is already at the writing-standard ceiling. Every gap above has to be paid for by cutting repetition. The vignette, the refusals, and the Harborlight worked example already repeat the same six facts. A revision can keep one full telling in the vignette, one decision telling in section 6, and one evidence telling in section 8, then use section 7 for the professional mechanisms.

---

## 3. Sections

Keep the fifteen-part spine. Keep Harborlight. Keep Al-Waha as questions. Target 6,000 to 6,500 words after revision. Replace thin passages. Do not add a sixteenth section.

### Section 1. Field vignette

Keep Harborlight, three sites, the hours circular, the status tool, the flat CPU line, the fast stale cache, and the shadow candidate with no comparison.

Deepen the vignette with three observations the current telling leaves implicit.

First, the hours replies looked successful. They were fast. They cited nothing the desk still recognised. That is an implicit error: a completed turn with the wrong content.

Second, some status turns still produced a fluent reply after the tool span failed. A fluent sentence after a failed tool is a claim. The tool result is the fact.

Third, the first repair offered on the floor was a sampling change on the model. It left the cached sentence in place. A failed mitigation belongs in the vignette so section 8 can work it.

Do not print a Harborlight clock time that could be mistaken for an Al-Waha timestamp. Do not print a superseded Harborlight hours sentence that could be mistaken for the Al-Waha old-hours sentence. The vignette can say that callers received the previous evening close, and that the desk had already closed, without quoting either circular.

### Section 2. Why this day exists in an FDE engagement

Keep the operate-week argument. Day 1 hardened. Day 2 watches. Day 3 will surge. Palantir’s embed-and-leave habit and Google’s measure-reconstruct-write habit still belong here.

Add one paragraph on why this morning is an FDE morning rather than a platform-monitoring morning. The builder is still in the room, so memory feels sufficient. The client will fund the repair the builder names. If the builder names the model, the client buys a heavier model. If the builder names the cache, the feed, and the tool, the client can operate the system after the builder leaves.

Add one sentence on Day 03 continuity: today’s board is the board that will later show whether chat held its latency while a batch ran. Do not preview Day 03’s capacity facts.

### Section 3. Learning objectives

Keep the eight objectives. Sharpen four of them.

Objective 2 should ask the student to name the span fields a later reader needs: tool name, registered identity, token count, document identity, cache hit or miss, and status. It should not ask the student to memorise every GenAI attribute.

Objective 3 should distinguish explicit error, tool failure, and implicit wrong content, and should keep the alert out of the latency figure.

Objective 5 should include every store that can serve the cached answer, and the unrelated-document case.

Objective 6 should distinguish shadow traffic from a canary, and should require a comparison that was both run and matched.

Add no ninth objective that would pull Day 03 or Day 04 work into this morning.

### Section 4. Prerequisites, and what this chapter does not cover

Keep the course frames, private-cloud deployment, retrieval for hours, in-force citation, and Day 1’s finished hardening.

Correct the background sentence. Say what `00-background.md` actually says: the replay is open; the student leaves with a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes; a CPU-only board or a cache that still serves the old hours is not done.

Say that the case already states Ramadan will change clinic hours, and that Week 3 Day 3 already treated a change feed as the way the index follows the store. Leave the day’s drift names and the day’s event name for the lecture to teach as operating ideas, without claiming the background already printed them.

Keep the spoiler paragraph. The chapter does not print Al-Waha timestamps, hashes, rates, costs, error detail, or the old hours sentence. Those values live in the day’s files.

### Section 5. Mental model

Keep the current definitions. Add four professional distinctions inside the same model.

**Trace and span.** A trace is one request’s tree. A span is one timed step. Parentage lets a reader say that the model asked for a tool, the tool failed, and a reply still left. Span kind is a hint about the step: an incoming turn, an outgoing tool or model call, an internal retrieval or cache lookup. The classroom replay may use a simpler row. The habit is the tree.

**Three ways a turn can fail the user.** Explicit error: a span ends in error. Tool failure: that error span names a tool. Implicit error: the turn completes and the content is wrong. Hours drift on this morning is often the third kind.

**Board.** Lead with latency, errors, tool failures, and cost. Draw traffic if the client already counts turns. Draw CPU and other saturation as host context. Keep the alert as detection.

**Stores in front of the document.** Retrieval is only as current as the index, the citation filter, and every cache that can answer without re-reading. Shadow traffic is a copy path. The patient path stays registered.

Keep the ASCII diagram. Add one line: a completed hours turn can still be wrong.

### Section 6. Decision rules and heuristics

Keep the current rules. Add the missing evidence clauses.

**Reconstruct from telemetry before you accept a cause.** The leader’s sentence is a problem report. Expected behaviour, actual behaviour, and the records that show both still have to be established.

**Stop the bleeding, then finish the reconstruction.** Contain a stale hours cache by stopping that cache and retrieving the circular in force. Contain a failing status tool by handing the question to a person. Preserve the spans. Root cause can follow containment. Do not start a training job while the cache is still serving.

**Read explicit errors and implicit wrong content as two boards of the same incident.** A status tool that errors is one impact stream. A hours answer that disagrees with the circular in force is another. A board that counts only Error spans will close the hours stream too early.

**Keep successful-turn latency apart from failed-turn latency, and keep the alert out of both.** A fast failure can hide inside a mean. A detection span is not a user turn.

**Treat a completed cache hit as untrusted until the document identity on the cached value is still in force.** Speed is not currency.

**Invalidate by provenance, then prove the unrelated case.** Drop the answers the changed document justified. Leave other caches in place. Check every store that can answer. Refuse a refill that carries the old document identity.

**Separate shadow from canary.** Shadow copies and discards. Canary serves some users. A clinic incident morning does not promote either path by taste.

**Write the timeline as the screenplay, and the runbook as the next response.** A later postmortem can add root cause and prevention. Today’s pages have to be checkable against the spans.

**Refuse the heavier model as incident response.** It leaves a failed tool, a stale cache, and an unnamed drift unrepaired. It also cannot receive private patient data.

### Section 7. Technical foundations

This is the section that must carry the requested professional depth. Keep the current subsections. Deepen each one. Add no new subsection that the lab does not need. Stay inside the length budget by cutting repeated definitions already given in section 5.

#### 7.1 Traces and spans

Teach the OpenTelemetry tree in course language. A trace identity is shared. A span identity is unique. A parent identity names the causing step. Name, start, duration, status, and attributes make the step reconstructable. Context propagation is how a tool service and a model service can still belong to one turn. The W3C Trace Context recommendation is the public header vocabulary many platforms use. The lecture needs the idea, not the header grammar.

Teach the assistant tree: receive the turn; load the session; look in the cache or retrieve; call the model; execute the tool; apply the guardrail; emit the reply. GenAI conventions give public names for inference, execute-tool, and retrieval steps. Attribute names on a client platform may differ. The fields that matter this morning are tool name, registered identity, token count, document identity, cache hit or miss, and status.

Teach status carefully. Unset or Ok on a hours span does not prove the hours were right. Error on a tool span is a tool failure even if the parent model span later emits a sentence. `error.type` is a class of failure. Status description and exception text can hold sensitive detail and stay on the restricted record.

Teach sampling as an incident constraint. Head sampling can drop the very traces the morning needs. Tail sampling can keep error traces. The replay for the window under investigation has to be complete enough to reconstruct. A sampled dashboard remains a sketch.

Teach privacy of traces. Default GenAI capture is metadata. Prompt text, tool arguments, letter text, and retrieved patient content stay off the shared timeline. Week 4 Day 1 already required logs to drop identifiers. Traces are a store on the same map.

Cite Dapper only as the historical tracing design Google later described: a request tree, low overhead, and sampling. Do not turn the lecture into a tracing-systems survey.

#### 7.2 Latency, errors, tool failures, and the objective

Teach SLI as a carefully defined measured quantity, preferably a ratio of good events to total events. For this morning the board also records counts, because the replay is a finite window. The professional habit is still to say what counted as good.

Teach latency as a distribution of user-facing turns. Separate successful turns from failed turns. Keep the alert span out of the figure. A mean is a weak incident instrument. The slow tail is often the user’s incident. On this morning the hours path can be fast and still wrong, so latency alone cannot close the incident.

Teach errors as failed operations, including policy failures where a promised bound was missed. Teach tool failures as the error spans that name a tool. Teach implicit errors as wrong content on a completed turn.

Teach SLO as the internal target, including the window. Teach SLA as a promise with a consequence. The board records indicators. The replay note states the objective. The student reads the window from the note. The lecture does not print it.

Teach error budget lightly. The budget is the allowed remainder under the objective. A morning that stays outside the indicator spends that remainder. Alerting on the budget is a later operating design. Today’s job is to keep the indicator, the objective, and the detection record distinct.

Teach symptom versus cause. The board says what the user received. CPU, a cache hit, and a tool name help say why. Pages should follow user-facing symptoms. A CPU page can still be a host problem. It is not this incident’s lead.

#### 7.3 Why a CPU-only board misses the incident

Keep the current argument. Add the four golden signals by name, then place CPU inside saturation. Say that Google includes saturation because a full host can become a user incident. Say that this morning’s failure mode is the opposite: idle hosts, a failed tool, a fast stale cache, and a meter that moved at one site.

Add traffic as the missing golden signal. A drop or a spike in hours questions after a circular change is context. It is not a substitute for checking the content of the answer.

Add black-box versus white-box in one short paragraph. A black-box check asks a fresh hours question and compares the answer with the circular in force. White-box spans say which tool failed and which document identity the cache held. The morning needs both.

#### 7.4 Cost as an incident signal

Keep per-site summation. Add the token path: the model span carries the count; a retry spends again; a shadow copy spends again; OWASP unbounded consumption is the public name for uncontrolled inference cost. The shared page points at the meter. Copied costs stay off narrative pages.

A switch to a larger external model changes rate, residency, and failure mode. It leaves the failed tool and the stale cache unrepaired.

#### 7.5 Drift of documents, hours, criteria, and clinics

Keep the course meaning: the served answer no longer matches the world. Keep document drift as the general case. Keep hours, criteria, and clinic as operating kinds. Keep in-flight work on its start version.

Add the literature mapping in one paragraph. NIST calls drift a production change that breaks the original design assumptions. Classical monitors watch input mix and label relationship. A circular change can leave those monitors quiet. The operating check is current versus served identity, then a read of both documents.

Add clinic drift’s feed connection without previewing later days. Week 2 Day 2 already connected cancelled sessions as events. A clinic list that ignores a cancellation or a newly opened session is clinic drift. The lecture can say that without naming later-day incidents.

Leave Al-Waha current and served identities in the files.

#### 7.6 Cache invalidation on document change

Keep TTL as a weak substitute. Keep event-driven invalidation on the justifying document. Keep the unrelated-document case. Keep every store. Keep document identity on the cached value.

Add provenance. The cache key is not enough. The value has to say which document justified it. A change event then drops the answers that document justified.

Add the two races. A late write-back can restore a stale answer. An invalidation that runs before the index has followed the feed can refill from yesterday’s index. The recovery test is a fresh hours question that cites the circular now in force.

Add stampede as a caution, not as a lab task. Emptying every cache on every event sends a burst at retrieval. Targeted invalidation is the operating repair.

Add TTL as a safety net for a missed event. A safety net does not replace the event.

RFC 9111 and Redis cache-aside can be one sentence each: clocks and validators bound freshness; application caches delete on write and refill on the next read. The course rule remains the change event plus document identity.

#### 7.7 Shadow traffic

Keep the three clinic rules. Add the neighbouring patterns.

Dark launch and mirroring copy traffic and discard the candidate response. Canary serves a slice of real users and compares with a control. Shadow is the pattern that can test a candidate without spending patient experience. A path that waits for the candidate, switches when the candidate is more confident, or uses the candidate for one intent has stopped being shadow.

Add mutation danger. A candidate that writes, books, or sends must not apply the live side effect. Comparison of letters can run on copies. Side effects stay on the registered path.

Add residency. A copied letter stays in the private zone.

Add comparison design. Metric, slice, and match rule are written before the candidate is judged. Promotion waits until the comparison has been run and matched. A missing comparison field is a hold. The registered identity stays on the serving path.

#### 7.8 Override as an operating signal

Keep the stamp and the share. Add NIST appeal and override as the public management habit. Compute the share from the file. Keep it in the measured record. Do not copy the rate onto a narrative page.

#### 7.9 Timeline, runbook, and postmortem as operating memory

Separate the three records.

The timeline is the screenplay. It is timestamped, timezoned, and pointed at spans and feed events.

The runbook is the next response. It names the symptom, the first checks, the mitigations with stop conditions, and a recovery check more specific than “looks better.” Google’s playbook finding belongs here: a written procedure beats improvising. The last verified date belongs here because playbooks go stale.

The postmortem is the later learning record. It is blameless. It records impact, causes, actions, and prevention. It carries no personal data. Today’s morning produces the timeline and the runbook. Those pages are what a later postmortem will need.

Add incident command lightly. One person holds the incident record. One person changes the system. Communication stays factual. Freelancing a model change during containment is how a second incident starts.

### Section 8. Worked example on the parallel case

Keep Harborlight. Work the same morning at evidence depth.

Open the replay before accepting retraining. Read parent and child spans. Show a status trace in which the model span requested the tool, the tool span ended in error, and a reply still left. Show hours traces with cache hits, short durations, and a document identity that is no longer in force. Show CPU in its ordinary band.

Read the change feed. The seasonal hours circular moved. The previous circular was superseded. The cache still held answers built from the previous circular. Staff restatements were stamped as overrides.

Read the meter at every site. Sum every site. Do not invent a Harborlight cost figure that a reader could carry into Al-Waha as if it were a course number. The worked example can say that one site’s meter rose because retries concentrated there, and that the engineer summed every site.

Build the board: latency of status turns, separated from failed-turn duration if the example needs it; errors on tool spans; tool failures named as the status tool; implicit hours errors as a second impact stream; cost at each site; CPU as saturation; alert as detection.

Write the timeline in Harborlight’s timezone with an incident identity. Detection at the alert. Two impact streams. Actions by role. A failed mitigation that changed model sampling and left the cached sentence in place. Recovery when a fresh hours question cited the new circular and status tool spans succeeded. No patient name, phone, or letter text. No quoted superseded hours sentence.

Name three drifts as three rows. Hours: served evening close still followed the superseded circular. Criteria: a specialty circular had moved, new referrals still heard the previous version, in-flight referrals kept their start version. Clinic: a screening clinic had been added, and the list still omitted it.

Wire the cache to the feed. The hours circular drops cached hours. A leaflet change leaves them in place. A fresh question refills with the new document identity. Test both events.

Hold the shadow candidate. The patient reply stays registered. The shadow file has candidate outputs and no comparison record. Promotion waits. Copies of identified letters stay on the private path.

Write the runbook from the symptom. Recovery is a fresh hours question that cites the circular in force, and a status turn whose tool span succeeds.

Refuse retraining, the larger external model, a CPU-only board, shadow promotion, and the superseded hours sentence on the shared timeline.

### Section 9. Judgment under client constraints

Keep speed, blame, preferred repair, privacy, clinical safety, authority, shadow during incident, and handover.

Add two constraints.

**Containment versus diagnosis.** Leaders want the phones to stop. Stopping the stale cache and handing failed status questions to a person is containment. A training job is a diagnosis project. The morning can contain without finishing every later prevention item.

**Freelancing.** A second engineer who changes sampling, promotes a candidate, or switches models without the incident record creates a second change the timeline cannot explain. Only the person changing the system makes the change. The record says what was tried, including what failed.

Keep clinical language operational. Wrong hours are an access harm. The assistant still leaves triage with a clinician. Emergency wording goes to a human.

### Section 10. How this appears in Al-Waha, as questions

Keep the question form. Correct the background claim. Use only released facts: Day 1 finished hardening; Week 3 Day 3 left in-force citation and in-flight version; hours stayed on retrieval; Ramadan will change clinic hours; the replay is open; the student leaves with the board, the timeline, and cached hours that drop when the Ramadan circular changes.

Ask, and do not answer: what the replay shows span by span; which tool appears; where the first tool error and the alert sit; what window the note states; which indicators moved and what CPU did; which hospitals the meter names; what a complete cost sum includes; which drift rows the file holds and what current and served mean; which circular is in force and which it supersedes; which event drops the cache and which changes leave it; what the override file stamps; what the shadow extract contains and lacks; what the patient reply must remain; what the CISO needs to hear; what the patient representative needs to hear.

Keep the closing fence: read timestamps, hashes, rates, costs, error detail, and the old hours sentence from the files when the lab asks. Write the timeline and runbook in the lab.

Do not import Student Copy chapter 04 names, identities, or close times into this section.

### Section 11. Failure modes of weak FDE work

Keep the current list. Add five generic failures that the professional sources make visible.

**Counting only explicit errors.** The hours turns completed. The board looked clean. Callers still arrived after the desk closed.

**Trusting a sampled sketch.** The dashboard sampled ordinary traffic. The failed tool traces were absent. The incident was declared smaller than the replay.

**Invalidating, then refilling from the old store.** The cache dropped. The index had not followed the feed. The next miss wrote the old sentence back.

**Waiting for the shadow candidate.** The live path waited. Patient latency moved. The experiment had entered the request path.

**Writing a postmortem that blames the caller or the on-call engineer.** The record became a defence. The cache rule stayed unwritten.

Leave Al-Waha’s hidden trap unnamed.

### Section 12. Field checklist

Keep the sixteen habits. Add four lines, or fold them into existing lines so the list stays usable.

- Separate explicit tool failure from implicit wrong content.
- Check every store that can serve the cached answer.
- Refuse a cache refill whose document identity is no longer in force.
- Keep shadow comparison off the live reply, including by waiting.

### Section 13. Artifact standard

Keep timeline, runbook, and dashboard companion. Align them even more tightly with the catalog.

Timeline must contain incident identity and timezone, detection, impact over time, actions by role, failed mitigations, recovery and exit criterion, and evidence pointers. It must not start the clock at “when we noticed” if telemetry names a different point. It must not carry personal data. Timestamps must match traces. The lecture still does not print Al-Waha timestamps.

Runbook must contain symptom, detect, scope, impact, first checks, diagnosis on observable signals, mitigations with expected result and stop conditions, escalation, recovery check, owner, and last verified date. Observable signals this morning include board indicators, the change feed, the cache document identity, and the shadow comparison state. “Looks better” is not a recovery check.

Dashboard page records latency, errors, and tool failures, and says what CPU did. Hashes, rates, costs, and error detail stay in the files that hold them.

Add one sentence: a later postmortem may add root cause and prevention. Today’s graded pages are the timeline and the runbook.

### Section 14. Bridge into the Student Copy

Keep the current bridge. Point to `00-background.md` first. Name the day’s work at the level the background already uses. Do not add lab commands, paste blocks, or check strings.

Keep the three carry-in questions: what the spans show that a CPU graph cannot; which document change may empty the hours cache; what the patient still receives while a candidate runs on a copy.

### Section 15. Chapter review, transfer prompt, and further reading

Keep the ten review questions. Add two if length allows, or replace weaker ones.

- Why can a completed hours turn still be an incident?
- How does shadow traffic differ from a canary, and why does that difference matter in a clinic?

Keep the transfer prompt. Add cache stores and the event that drops them.

Rewrite further reading with URLs and one-sentence summaries. State that public sources are background, not Al-Waha evidence. State that GenAI conventions are Development and have moved repository. Prefer primary pages.

Close with the Day 03 bridge already present: the next morning serves a surge; today’s board will show whether chat held its latency while a batch ran.

### 3.1 Length plan

Current length is about 6,486 words. The revision should land between 6,200 and 6,500.

Pay for new depth by cutting:

- repeated “CPU is not an AI incident” after the third telling;
- repeated lists of Harborlight actions in sections 1, 6, and 8;
- the false background sentence and the surrounding restatement;
- further-reading lines that name a book and say nothing a student can use.

Do not pay for depth by dropping the worked example, the refusals, or the spoiler fence.

### 3.2 Instructor use

Lecture from the spine. Keep slides lean. Do not walk the lab. Do not announce the trap. Do not print the values the fence withholds. After the checks pass, students return to the review questions and the transfer prompt.

---

## 4. URLs

Public sources for a revision. Summaries only in the chapter. These pages are background. They are not Al-Waha evidence. Course laws stay fictional.

### 4.1 OpenTelemetry traces, spans, errors, and sampling

- Traces concept: https://opentelemetry.io/docs/concepts/signals/traces/  
  Trace as the path of a request. Span fields: name, parent, start and end, context, attributes, events, links, status, kind.

- Traces data model: https://opentelemetry.io/docs/specs/otel/trace/data-model/  
  Trace as a collection of spans. Parentage recorded from child to parent. Fragments can lack a root.

- Tracing API, including status: https://opentelemetry.io/docs/specs/otel/trace/api/  
  Status codes Unset, Ok, and Error. Description only with Error.

- Recording errors: https://opentelemetry.io/docs/specs/semconv/general/recording-errors/  
  Failed operations set Error and `error.type`. Successful operations leave status unset. Handled retries are not recorded as errors of the completed operation.

- Sampling: https://opentelemetry.io/docs/concepts/sampling/  
  Head sampling decides early and can miss error traces. Tail sampling can keep traces that contain errors or high latency.

- W3C Trace Context: https://www.w3.org/TR/trace-context/  
  Public propagation vocabulary for carrying trace identity across process boundaries.

- Dapper technical report: https://static.googleusercontent.com/media/research.google.com/en/us/pubs/archive/36356.pdf  
  Google’s tracing design: request trees, low overhead, sampling. Historical background for why traces exist.

### 4.2 OpenTelemetry GenAI conventions

The old docs URL `https://opentelemetry.io/docs/specs/semconv/gen-ai/` now says the conventions moved. Use the current homes.

- GenAI conventions repository: https://github.com/open-telemetry/semantic-conventions-genai  
  Dedicated home for GenAI spans, metrics, and events, including MCP-related conventions.

- GenAI spans overview: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md  
  Inference, embeddings, retrieval, fetch, memory, and execute-tool. Development stability.

- Execute-tool spans: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md  
  Tool execution span. Required tool name. Error type when the tool call failed. Some tool attributes may contain sensitive information.

- Retrieval spans: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/retrieval.md  
  Retrieval operation. Query text and retrieved documents are opt-in and may be sensitive.

- GenAI attribute registry: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/registry/attributes/gen-ai.md  
  `gen_ai.request.model`, `gen_ai.response.model`, `gen_ai.usage.input_tokens`, `gen_ai.usage.output_tokens`, `gen_ai.tool.name`, `gen_ai.operation.name`.

- Moved-attribute notice on the old registry page: https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/  
  Confirms the move. Input and output message attributes are likely to contain sensitive information.

- GenAI observability blog, 14 May 2026: https://opentelemetry.io/blog/2026/genai-observability/  
  Default capture is metadata: model, tokens, duration. Content capture is opt-in. A typical tree is an agent span with child chat spans and execute-tool spans. Token and duration metrics support cost and latency conversations.

### 4.3 Google SRE: SLI, SLO, monitoring, alerting

- Service level objectives: https://sre.google/sre-book/service-level-objectives/  
  SLI, SLO, SLA. Latency, error rate, throughput. An SLA has a consequence.

- Implementing SLOs: https://sre.google/workbook/implementing-slos/  
  SLI as good events over total events. Error budget as the remainder under the objective. Rolling versus calendar windows. Freshness and correctness as possible SLI families.

- Monitoring distributed systems: https://sre.google/sre-book/monitoring-distributed-systems/  
  Four golden signals: latency, traffic, errors, saturation. Implicit errors. Successful versus failed latency. Tail latency. Symptom versus cause. Black-box versus white-box.

- Practical alerting: https://sre.google/sre-book/practical-alerting/  
  Alerts as human action. Page versus ticket. Keep paging rules simple.

- Alerting on SLOs: https://sre.google/workbook/alerting-on-slos/  
  Precision, recall, detection time, reset time. Alert on significant budget burn. Error budgets apply to all SLIs, not only those with “error” in the name.

- Workbook monitoring: https://sre.google/workbook/monitoring/  
  SLI metrics are the first metrics to check when an SLO alert fires.

- SRE fundamentals note: https://cloud.google.com/blog/products/gcp/sre-fundamentals-slis-slas-and-slos  
  Short public restatement of indicator, objective, and promise. Use the book pages as the primary source.

### 4.4 Google SRE: incidents, troubleshooting, postmortems, runbooks

- Effective troubleshooting: https://sre.google/sre-book/effective-troubleshooting/  
  Hypothetico-deductive method. Problem report states expected and actual behaviour. Triage stops the bleeding first. Preserve evidence. Tracing as a way to follow a request.

- Emergency response: https://sre.google/sre-book/emergency-response/  
  Preparation, incident process, rollback that was never tested, learning after the emergency.

- Managing incidents: https://sre.google/sre-book/managing-incidents/  
  Command, operations, communication, planning. Living incident record. Declare early. Stop the bleeding, restore service, preserve evidence. Freelancing makes incidents worse.

- Postmortem culture: https://sre.google/sre-book/postmortem-culture/  
  Written record of impact, actions, causes, and prevention. Blameless. Reviewed. No end-user identifying information. Triggers defined in advance.

- Example postmortem: https://sre.google/sre-book/example-postmortem/  
  Summary, impact, causes, detection, resolution, action items, lessons, and a timestamped screenplay pointed at evidence.

- Workbook postmortem culture: https://sre.google/workbook/postmortem-culture/  
  Action items with owner, priority, and a verifiable end state. Share and review.

- Workbook incident response: https://sre.google/workbook/incident-response/  
  Incident command roles. Coordinate, communicate, control. Keep a working record.

- Being on-call: https://sre.google/sre-book/being-on-call/  
  Pages are actionable and symptom-based. Aim for one alert per incident. Playbooks sit beside the work.

- Workbook on-call: https://sre.google/workbook/on-call/  
  Playbooks explain severity, impact, debugging, and mitigation. They go stale. Practice through replay of past incidents.

- SRE introduction, playbooks: https://sre.google/sre-book/introduction/  
  A written playbook improves time to repair compared with improvising.

- Incident management guide: https://sre.google/resources/practices-and-processes/incident-management-guide/  
  Alert on symptoms. Keep playbooks current. Postmortems are blameless. Improve detection, mitigation, and communication, not only the immediate fix.

### 4.5 Cache invalidation and freshness

- RFC 9111 HTTP Caching: https://www.rfc-editor.org/info/rfc9111/  
  Freshness lifetime, validation with validators, invalidation of stored responses. A clock-fresh stored response can still need invalidation after the origin changed.

- RFC 9111 HTML: https://httpwg.org/specs/rfc9111.html  
  Same specification, alternate host.

- Redis cache-aside: https://redis.io/docs/latest/develop/use-cases/cache-aside/  
  Read cache, fall back on miss, write back, delete on write. TTL bounds staleness. Stampede when a popular key disappears under load.

- Redis cache consistency note: https://redis.io/blog/cache-consistency-strategies.md  
  Invalidation messages and the limits of fire-and-forget notification. Useful as a caution that a missed event leaves a stale copy.

Secondary RAG notes exist on provenance and write-back races. Prefer the RFC and Redis pages in the chapter. If a secondary note is used at all, treat it as illustration, not as a primary source.

### 4.6 Shadow traffic, dark launch, and canary

- Google CRE dark launch: https://cloud.google.com/blog/products/gcp/cre-life-lessons-what-is-a-dark-launch-and-what-does-it-do-for-me  
  Copy real traffic, discard the new result, compare responses, keep the candidate off the user path, do not wait on the candidate, treat mutations as hard to diff.

- Istio mirroring: https://istio.io/latest/docs/tasks/traffic-management/mirroring/  
  Mirroring, also called shadowing. Copy is out of band. Responses from the mirror are discarded.

- Istio VirtualService mirror fields: https://istio.io/latest/docs/reference/config/networking/virtual-service/  
  Mirror is best effort. The sidecar does not wait for the mirrored destination before returning the primary response.

- Envoy route mirroring sandbox: https://www.envoyproxy.io/docs/envoy/latest/start/sandboxes/route-mirror  
  Only the primary response returns to the client. Mirror latency and failure do not change that response.

- Envoy request mirror policy: https://www.envoyproxy.io/docs/envoy/latest/api-v3/config/route/v3/route_components.proto.html  
  Fire-and-forget shadowing. Statistics still collected for the shadow cluster.

- Workbook canarying: https://sre.google/workbook/canarying-releases/  
  Canary is a partial, time-limited deployment that real traffic receives, compared with a control. Different from shadow.

- CRE canary note: https://cloud.google.com/blog/products/gcp/how-release-canaries-can-save-your-bacon-cre-life-lessons  
  Canary handles real user traffic. If it breaks, users are affected.

### 4.7 Drift, post-deployment monitoring, and override

- NIST AI RMF 1.0: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf  
  Govern, Map, Measure, Manage. Operating evidence after deployment.

- NIST AI RMF landing page: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10

- Measure playbook: https://airc.nist.gov/airmf-resources/playbook/measure/  
  MEASURE 2.4: monitor production behaviour for drift against pre-deployment assumptions. Alert when distributions or anomalies move. Compare outputs with later ground truth.

- Manage playbook: https://airc.nist.gov/airmf-resources/playbook/manage/  
  MANAGE 4.1: post-deployment monitoring, user feedback, appeal and override, incident response, recovery, change management.

- Generative AI Profile, NIST AI 600-1: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf  
  Post-deployment monitoring, incident response, postmortem analysis, provenance of content.

- Gama, Zliobaite, Bifet, Pechenizkiy, Bouchachia, survey of concept drift adaptation: https://dl.acm.org/doi/10.1145/2523813  
  Classical drift: input distribution and the relationship between inputs and the correct output. Use only to separate that literature from document and clinic drift.

### 4.8 Agents, evaluation traces, and OWASP operating risks

- Anthropic, Building effective agents: https://www.anthropic.com/research/building-effective-agents  
  Ground truth from tool results at each step. Workflow versus agent. Simplest path first.

- Anthropic, Demystifying evals for AI agents: https://www.anthropic.com/research/demystifying-evals-for-ai-agents  
  Transcript or trace as the record of a trial. Read the traces. Grade outcome and trajectory separately.

- OWASP LLM02:2025 Sensitive Information Disclosure: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM02_SensitiveInformationDisclosure.html  
  Personal and confidential data in outputs and surrounding stores.

- OWASP LLM10:2025 Unbounded Consumption: https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/  
  Uncontrolled inference, denial of wallet, monitoring of resource use.

- OWASP Top 10 for LLM Applications 2025 PDF: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/assets/PDF/OWASP-Top-10-for-LLMs-v2025.pdf  
  The edition this book cites.

### 4.9 Course and profession pages already in the book

- Palantir, Dev versus Delta: https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87  
  One customer, many capabilities, measured by impact on the customer’s goal.

- Course frameworks, artifact catalog, glossary, sources, and writing standard, as local lecture-book pages. They bind vocabulary, artifact bar, and spoiler rule.

### 4.10 What the chapter should cite, and what it should only keep in the instructor plan

The student chapter can name a short further-reading list: SRE SLO, monitoring, postmortem, and on-call pages; OpenTelemetry traces and GenAI conventions; NIST Measure and Manage; Anthropic agents and eval traces; OWASP disclosure and unbounded consumption; RFC 9111 or Redis cache-aside in one line; Istio or Google dark launch in one line.

The longer URL list above is for the instructor and for the revision. The student page should not become a bibliography.

---

## 5. Spoilers

The lecture is pre-lab. It teaches the idea. It does not do the day. The fence below is the revision fence.

### 5.1 Hard withhold list

Do not print, paraphrase as a value, or hint by a near-copy:

- Al-Waha timestamps, including first tool error, alert time, circular publish time, and any clock on a span.
- Al-Waha hashes or registered identities, including the hash the demo prints and the hash the probe reports.
- Al-Waha rates, including override share, error share, tool-failure share, and any latency percentile.
- Al-Waha costs, including per-hospital meter values and any summed total.
- Al-Waha error detail from a failed span.
- The Al-Waha old-hours sentence, including any close time, open time, or quoted circular wording from the superseded hours page.
- The Al-Waha new-hours sentence or close time from the circular in force.
- Token counts from the demo or the spans.
- Check strings, miss messages, watermark text, lab commands, paste blocks, file-replacement recipes, and solution-page sentences.
- Later-day facts from Week 4 Days 03, 04, and 05.

The current chapter already obeys the hard withhold list. A revision must keep that obedience after the professional deepening. Adding OpenTelemetry examples must not import a real hash, a real token count, or a real error string from the replay.

### 5.2 Facts the lecture may use

From the case: Al-Waha is fictional; three hospitals; private cloud; public-cloud model only for public content; Ramadan will change clinic hours; engagement opens 10 January 2027.

From earlier days: Week 1 Day 4 kept a trace and named status as a tool; Week 2 Day 4 left a probe that reports the registered hash; Week 3 Day 2 kept hours on retrieval; Week 3 Day 3 left in-force citation, in-flight start version, and a change feed; Week 4 Day 1 left guardrails, deletion across stores, and redacted logs.

From `00-background.md`: the replay is open; leave with a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes; a CPU-only board or a cache that still serves the old hours is not done.

From the lecture’s own teaching job: traces and spans; latency, errors, tool failures, cost; CPU as host context; drift as served-versus-world; cache invalidation on the justifying document; shadow hold until comparison; timeline and runbook.

### 5.3 Facts the lecture must not import from later Student Copy pages

Student Copy chapter 04 is opened after the lecture. It names tools, files, hospitals, circular identities, drift identities, the objective window, the shadow extract, and the old and new hours wording. Those pages are the lab. The lecture does not preview them.

In particular, do not put into the lecture:

- the five-minute objective window;
- hospital keys from the meter;
- circular identities or which circular supersedes which;
- drift row identities or current-versus-served ids;
- the shadow extract identity or the missing comparison field name as a check recipe;
- evening close times;
- the sprint file order as a paste instruction.

The lecture may ask which hospitals the meter names, what window the note states, which circular is in force, and what the shadow extract lacks. Asking is allowed. Answering is not.

### 5.4 Background-claim correction

The current chapter says the background already names the three drifts and already states the `document.changed` rule for the Ramadan circular. That sentence is inaccurate. A revision should stop saying it.

The lecture may still teach hours drift, criteria drift, and clinic drift as operating kinds, because the student must be able to name kinds when the file is opened. The lecture may still teach event-driven invalidation, because Week 3 Day 3 already taught a change feed. The lecture may still say that cached hours drop when the Ramadan circular changes, because `00-background.md` already says that.

### 5.5 Parallel-case fence

Harborlight facts are invented and may be worked in full. They must not reuse Al-Waha hospital names, circular identities, close times, hashes, costs, or error text. The worked example should keep Harborlight’s seasonal circular unnamed by any Al-Waha document id. It should not quote a close-time sentence that a student could paste into the Al-Waha patient-representative notes.

### 5.6 Restricted-detail fence inside the teaching

The chapter may say that a span can carry error detail, a hash, and a token count. It may say those values stay in the files and on the restricted record. It may not print them. Shared timeline and runbook teaching should say the same: point at the restricted store; do not copy the detail.

Override teaching may say the share is computed from stamped rows. It may not print the share.

Cost teaching may say the meter is summed across every hospital. It may not print a cost.

### 5.7 Hidden-trap fence

Section 11 stays generic. Do not name the day’s trap. Do not say which Al-Waha file holds the surprising row. Do not say which candidate someone will try to promote. The Harborlight vignette already shows a shadow candidate with no comparison. That is the parallel case, and it is allowed. The Al-Waha extract stays a question.

### 5.8 Solution and facilitator fence

Do not open `Solution_Copy`, `problem_simulation/design`, `problem_simulation/build`, `course_design`, or `instructional` as sources for the lecture. This research did not use those folders. A revision must not use them either.

### 5.9 What a reviewer should grep before accepting a revision

A reviewer can search the revised chapter for clock times, hash-like strings, currency amounts, percentages, quoted hours sentences, hospital keys, circular ids, and the objective window. Any hit that is an Al-Waha value fails the fence. Harborlight may contain invented qualitative facts. It should still avoid values a student could mistake for lab answers.

The reviewer should also search for “background already names” and confirm the sentence matches `00-background.md`.

---

## 6. Research digest the revision must absorb

This section is the professional substance behind the gaps. It is written so a reviser can deepen the chapter without opening every source again. It stays inside the spoiler fence.

### 6.1 What an assistant trace has to make reconstructable

A production assistant turn is a distributed request even when it runs in one process. The user turn, session load, cache lookup, retrieval, model call, tool call, guardrail, and reply are separate steps. If those steps are not recorded as a tree, the later reader has a fluent complaint and a CPU graph.

OpenTelemetry’s public model is enough for the lecture. One trace identity binds the turn. Each span is one step, with parent, name, timing, status, and attributes. Child spans explain the parent. A model span can request a tool. A tool span can fail. A later reply span can still exist. The tree is what lets the engineer refuse the sentence “the model drifted” and say instead that the status tool failed, or that the hours path hit a cache whose document identity was no longer in force.

GenAI conventions add the names a 2026 platform is likely to emit. An inference span records the operation, the provider, the requested model, the responding model, and token usage. An execute-tool span records the tool name and, on failure, an error type. A retrieval span records that retrieval ran and can optionally record document identities. Development stability means a client may still emit older or vendor names. The FDE habit is to map whatever names the platform uses onto the fields the incident needs.

Registered identity is the course addition. Week 2 Day 4 already refused a green probe that did not say which artifact was serving. Day 02 refuses a trace that does not say which registered identity served the turn. A marketing model name is not that identity. The hash stays in the files. The lecture teaches the need, not the value.

Token counts belong on the model span because cost and later capacity both need them. They stay off narrative pages. Content capture belongs off by default. A clinic trace that stores the letter, the phone number, or the retrieved patient span has created a second copy of protected information. Week 4 Day 1 already put traces on the residency map.

Sampling is an operating constraint. A platform that keeps one turn in a hundred can still draw a pretty dashboard and still lose the failed tool traces. Head sampling cannot promise that every error trace survives. Tail sampling can. For an incident window, the replay has to be complete enough to reconstruct. The lecture should say that without inventing Al-Waha’s sampling rate.

### 6.2 What SLI, SLO, and the board actually measure

Google’s SRE book separates three words clients collapse. An SLI is a measured quantity. An SLO is the internal target, including the window. An SLA is a promise with a consequence. The useful test is the consequence question: if missing the target has no explicit consequence, the team is looking at an SLO.

The workbook’s preferred SLI shape is a ratio of good events to total events. That shape makes an error budget obvious: the budget is the allowed remainder. A latency SLI can still be a ratio, for example the share of turns that finished inside a bound. The lecture does not need to design Al-Waha’s SLO. It needs the student to know that a board of raw counts is the morning’s instrument, and that a later operating conversation will turn those counts into indicators with a window.

Latency is not one number. Google asks operators to separate successful-request latency from failed-request latency, because a fast failure can make a mean look healthy, and because a slow failure is worse than a fast one. The same chapter asks operators to watch the tail. A mean can hide the turns the patient actually felt.

Errors are not only protocol failures. Google names explicit failures, implicit failures, and policy failures. An HTTP 200 with the wrong content is an implicit error. A turn that missed a promised bound is a policy error. For this morning, the hours path is the implicit-error lesson. The status path is the explicit tool-failure lesson. A board that records only Error spans will see the second and miss the first.

The alert is a detection record. Mixing it into user-turn latency hides the service the patient received. The timeline uses the first tool error and the alert as two facts. The student reads both from the replay. The lecture does not print either time.

CPU sits in saturation. Saturation is a golden signal because a full host can become a user incident. It is a poor sole incident board because an assistant can fail with idle hosts. A tool endpoint can refuse connections. A cache can return a stale circular quickly. A retrieval index can cite a superseded document quickly. A gateway can retry and raise cost. Those failures proceed while CPU stays flat. CPU can also rise for a batch, a model load, or ordinary traffic while user indicators stay inside the objective. Day 03 will need that second sentence. Day 02 should plant it.

Traffic is the remaining golden signal. It tells the operator how much demand arrived. It does not tell the operator whether the hours answer was true.

Black-box monitoring asks the user question. White-box monitoring opens the spans. The recovery check is black-box: a fresh hours question cites the circular in force, and a status turn’s tool span succeeds. The reconstruction is white-box: which tool, which identity, which document, which cache.

### 6.3 Why “the model drifted” is the wrong first repair

Leaders use drift to mean “the answers changed.” Model-monitoring literature uses drift to mean that production inputs or the input-to-label relationship moved. NIST uses drift to mean that production behaviour no longer meets the original design assumptions. All three uses can be real. None of them is the first repair when a circular changed and a cache kept serving the previous sentence.

For this assistant, hours, criteria, and clinic lists live in documents and clinic facts. The weights can be unchanged. The registered identity can be unchanged. The served answer can still be wrong. Retraining leaves a stored sentence unchanged. A larger external model leaves it unchanged as well, and it cannot receive private patient data.

Hours drift is the public, high-volume case. Criteria drift is a version mismatch, with the in-flight rule still binding. Clinic drift is a list mismatch after a session, site, or campaign change. Collapsing the three into “data drift” hides the repair for each row. Restarting in-flight referrals because a current identity moved is a second incident.

NIST Manage 4.1 is the public operating frame: monitor after deployment, capture user feedback, support appeal and override, run incident response, recover, and manage change. Override stamps are that feedback in measurable form. The share stays in the measured record.

### 6.4 How a cache stays honest in front of a changing document

A cache is a performance store. It is not a system of record. The system of record for hours is the circular in force. Retrieval and citation read that circular. The cache may skip that work only while the justifying document is still in force.

Time-to-live bounds staleness by clock. It cannot see a circular that changed one minute after the fill. A short TTL still has a window. RFC 9111 is the public HTTP statement of the same idea: freshness is a clock property; validation asks whether the stored representation is still current; invalidation removes or marks a stored response when the origin may have changed.

Application cache-aside is the ordinary pattern: read the cache, on a miss read the primary, write the result back, and on a change delete the key so the next read repopulates. Delete-on-change is safer than trying to rewrite the cached sentence in place, because the next read then has to consult the store.

For document-backed answers, deletion needs provenance. If the cache is keyed only by question text, a circular change leaves the operator unable to know which answers that circular justified. The professional repair stores the document identity on the value and drops the answers that identity justified. An unrelated leaflet change then leaves the hours cache in place. Emptying every cache on every event is safe and expensive. Targeted invalidation is the operating design.

Every store counts. An application cache, a gateway cache, and any other copy that can answer without re-reading can each keep serving the old sentence. Week 4 Day 1 already taught the store map for a person. Day 02 teaches the store map for a public fact.

Two races recreate the incident after a correct drop. A request that missed before the change can finish after the drop and write the old answer back. A drop that runs before the index has followed the feed can refill from the old index. The serving path therefore refuses a cached value whose document identity is no longer in force, and a refill carries the identity it was built from. Recovery is a fresh question, not a hope that the cache looks empty.

TTL remains useful as a safety net for a missed event. It is not the incident repair. Stampede remains a caution: a full flush under morning traffic sends every hours question to retrieval at once.

### 6.5 How shadow traffic stays off the patient

Shadow traffic, mirroring, and dark launch are one family. A copy of the live request goes to a candidate. The candidate’s response is stored for comparison and discarded for the user. Istio and Envoy both document the fire-and-forget property: the primary response returns; the mirror is not waited on. Google’s dark-launch note adds the measurement duty: log both sides, compare them, and keep the candidate from adding latency to the live path.

Canary is a different family. Some real users receive the new version. That is how a release spends a little user experience to buy evidence. A clinic incident morning that “promotes the shadow candidate because the letters looked cleaner” has left the shadow family and entered an uncompared release.

Three clinic rules follow. The patient reply stays the registered reply. The candidate must not write, book, or send on the live path. Comparison is designed before judgment: metric, slice, and match rule. A missing comparison record is a hold. Taste is not a match.

Residency still applies to the copy. A letter with patient identifiers stays in the private zone. A shadow path that sends that copy to the external model is a residency incident wearing an evaluation name.

Shadow traffic can continue during the incident. The patient path does not change. Promotion still waits. The probe still reports the registered identity.

### 6.6 How the morning is written down

Google’s incident practice is a sequence. Prepare the process. Detect on symptoms. Declare early. Stop the bleeding. Preserve evidence. Keep one command. Keep a living record. Communicate facts. Restore service. Then write the learning record.

Troubleshooting starts from a problem report that should state expected behaviour and actual behaviour. The leader’s sentence is that report. It is not yet a fact. The first instinct to root-cause immediately is the wrong instinct. Containment comes first. Evidence is preserved while containment happens.

The timeline is the screenplay. Google’s example postmortem shows why: a later reader can walk the incident without the chat thread. Each line has a time, a timezone, and a pointer. Detection, impact, actions, failed mitigations, and recovery are visible. Opinions stay out. Personal data stays out. The clock starts from the telemetry, not from the meeting.

The runbook is the next response. Google’s playbook finding is practical: a written procedure beats improvising, and a stale procedure fails at the moment it is needed. The course bar already asks for symptom, first checks, mitigations with stop conditions, escalation, recovery check, owner, and last verified date. A page that explains the zones and never says what to check first is an essay.

The postmortem is later. It is blameless. It names causes and prevention. It is reviewed. It is shared. It still carries no patient identity. Today’s student writes the timeline and the runbook. Those pages are what make a later postmortem possible.

Failed mitigations belong on the timeline because they teach the next on-call engineer what not to repeat. A sampling change that left the cached sentence in place is a failed mitigation. A heavier model that left the tool unnamed is a failed mitigation. Recording them is how the morning stays honest.

### 6.7 What the CISO and the patient representative are really asking

The lecture does not write the interview notes. It can still prepare the judgment.

The CISO is asking whether the incident can be reconstructed without the builder, whether the alert and the user impact are distinct, whether CPU was mistaken for health, and whether restricted detail stayed restricted. The professional answer is the replay, the board, the timeline, and the runbook.

The patient representative is asking whether evening close matched the circular in force, and whether callers were sent to a closed desk by a fluent answer. The professional answer is the circular, the cache, and the recovery check. The lecture does not quote either circular.

Both interviews keep quotations apart from interpretation. A leader’s sentence remains a claim until the files support it.

### 6.8 What Day 03 will inherit

Day 03 will put a batch on the same private pool and will ask whether chat held its latency. That question is answerable only if Day 02 left latency on the board, kept CPU as context, and treated a fast wrong answer as an incident even when the hosts looked quiet. The revision should leave that inheritance explicit in one sentence, without previewing Day 03’s prices, peaks, or quota numbers.

---

## 7. Revision order

A later editor can work in this order.

1. Correct the background claim in sections 4 and 10.
2. Deepen section 7, paying for length by cutting repetition in sections 1, 6, and 8.
3. Add implicit error, golden-signal reconciliation, cache provenance, and shadow-versus-canary to the mental model and the decision rules.
4. Work those same distinctions through Harborlight.
5. Add the generic failure modes.
6. Align the artifact standard with timeline, runbook, and later postmortem.
7. Rewrite further reading with a short URL list.
8. Grep the spoiler fence.
9. Recount words and stay inside 6,500.

Do not edit the lecture as part of this research task. This plan is the deliverable.

---

## 8. Bottom line for the parent revision

The chapter is a sound pre-lab lecture with a correct spoiler habit and an incomplete professional core. Score it **71 / 100**. The revision should keep Harborlight, the refusals, the questions, and the artifact bar. It should teach OpenTelemetry span shape, GenAI metadata, implicit error, SLI ratios and windows, CPU as saturation rather than as the incident, provenance-based cache drop, shadow versus canary, and the difference between timeline, runbook, and postmortem. It should stay inside the writing-standard length. It should print none of the withheld Al-Waha values.

The morning’s decision remains the same after the deepening. Reconstruct from the spans. Lead the board with latency, errors, tool failures, and cost. Treat a stale cached circular as a store problem. Drop the cache the changed document justified. Hold shadow traffic off the patient reply. Write a timeline and a runbook the next engineer can follow. Refuse retraining and the heavier model as repairs for a failed tool and a stale sentence.
