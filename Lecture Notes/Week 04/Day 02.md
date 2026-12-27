# Week 4 Day 02 — Reconstruct the incident, then drop the stale hours

Read this chapter before you open `Version 02/Week 04/Day 02/Student_Copy`. It teaches the professional idea of the day.

The client of the rehearsal remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage. The parallel case is Harborlight Clinics, an invented private clinic group. Al-Waha stays questions.

## 1. Field vignette

Harborlight Clinics is a fictional private clinic group with three sites: Marina, Oasis, and Ridge. The group runs a patient-access assistant for hours questions, referral status, and appointment reminders. Clinic hours live in a circular in the group's document store. The assistant retrieves the circular that is in force, cites it, and answers from that citation. A cache sits in front of that retrieval so a repeated hours question can return quickly while the justifying circular remains current.

On a Tuesday morning the operations lead called the embedded engineer with a sentence that sounded like a model failure.

> The assistant is telling people the evening clinic is still open. Callers are arriving after the desk has closed. The model has drifted. Retrain it, or switch to the larger external model this afternoon.

The engineer asked for the morning's serving telemetry, the document-change feed, and the cache that sat in front of hours answers. The host board showed CPU on the serving machines. That line was flat. The latency line had moved on the status path. A cluster of spans that named the referral-status tool had ended in error. Some of those status turns still produced a fluent reply after the tool span failed. The reply sounded like a status. The tool result was the fact, and the fact was missing.

The hours path had stayed fast, because it was answering from a stored sentence. Those hours turns completed. Their span status was unset or marked successful. Callers received a fluent answer that cited nothing the desk still recognised. That is an implicit error: a completed turn whose content is wrong. The stored sentence still described the previous circular. A later circular had already been published. Patients who asked when the evening clinic closed received the previous evening close. The desk had already closed under the circular now in force.

A second engineer proposed a faster repair: promote a candidate extraction adapter that had been running on shadow traffic, because its replies looked cleaner on a sample of letters. The shadow file held candidate outputs and no comparison record. The live patient reply was still supposed to come from the registered adapter. A third colleague changed the model's sampling settings, hoping a more conservative decode would stop the stale hours. The cached sentence stayed in place. Callers continued to hear the previous close.

The morning's work was reconstruction, then containment. The engineer opened the replay before accepting a cause. Retraining was refused. The fact that had gone stale was a document, and the store that had kept serving it was a cache.

## 2. Why this day exists in an FDE engagement

Week 4 is the operate week. Day 1 hardened the assistant: guardrails, deletion across stores, the privacy assessment, and the breach clock. A system that can be attacked, or that cannot forget a person, is unready to be watched. Host health alone leaves the assistant unready to be operated.

After go-live, the builder is still in the room, so memory feels sufficient. The client hears that the model drifted and funds the repair the builder names. If the builder names the model, the client buys a heavier model. If the builder names the cache, the feed, and the tool, the client can operate the system after the builder leaves. Next month's on-call engineer inherits whatever the morning wrote down.

Palantir's description of the role still holds: embed, build against the client's systems, and leave something the client can run: https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87. Google's site-reliability practice adds the operating half: measure the user's experience, reconstruct incidents from evidence, and write the procedure before the next occurrence.

An AI assistant fails in ways a host board cannot see. A tool can error while the process stays idle. A cache can serve yesterday's circular at low latency. A completed turn can still be wrong. Cost can rise at one hospital while the cluster total looks ordinary. The assistant is operable when those facts are visible, the stale answer is dropped, and a later reader can follow a timeline and a runbook without the author.

The day sits on earlier finished work. Week 1 Day 4 kept a trace and named status as a tool. Week 2 Day 4 required the health probe to report the registered hash. Week 3 Day 2 kept hours questions on retrieval. Week 3 Day 3 required a citation from a document that is in force, left an in-flight referral on the version it started on, and treated a change feed as the way the index follows the store. Week 4 Day 1 left guardrails, deletion across stores, and logs that drop identifiers.

This morning is an FDE morning because the client's next purchase follows the builder's diagnosis. Day 3 will put a batch on the same pool and will ask whether chat held its latency. That later question is answerable only if today's board already records user-facing latency, keeps CPU as host context, and treats a fast wrong answer as an incident even when the hosts look quiet.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Reconstruct an incident from joined logs, traces, and metrics, and say why a board that shows only CPU is an incomplete incident board.
2. Separate a trace from a span, join the three signals on trace identity, and name the fields a later reader needs: tool name, registered identity, token count, document identity, cache hit or miss, and status.
3. Distinguish explicit error, tool failure, and implicit wrong content; treat freshness and correctness as service-level indicator families; and keep an alert record from being mixed into the latency figure it is meant to announce.
4. Map data or virtual drift, concept or real drift, and prediction drift onto the operating mismatch this morning actually repairs: the served answer against the document or clinic fact that is in force.
5. Invalidate a cached hours answer when the document that justified it changes, drop every store that can still serve that answer, leave an unrelated document change from clearing that cache, and keep the hours cache distinct from a provider prompt cache.
6. Hold shadow traffic off the patient reply, distinguish that copy path from a canary that real users receive, and refuse promotion until a comparison has been both run and matched.
7. Write a timeline that a later reader can check against the telemetry, and a runbook that a newly onboarded engineer can follow without the author.
8. Ask the Al-Waha questions this morning still leaves open, using only facts the engagement has already released.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to use the course frames: claim, request, and fact; an in-force document beats a wish; a tool result beats a fluent sentence; zone and residency; and the eval loop that starts by looking at traces. You should know that Al-Waha's assistant is deployed on the cluster's private cloud, that hours questions stay on retrieval, that a citation must be an in-force document the asker may see, and that an in-flight referral keeps the version it started on. Week 4 Day 1 left guardrails on, stale access closed, a filled privacy assessment, and deletion that clears every store.

Today's background says the replay is open. You leave with a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes. A board that only has CPU, or a cache that still serves the old hours, is unfinished. The case already states that a few weeks after the four-week engagement, Ramadan begins, and the cluster will change its clinic hours. Week 3 Day 3 already treated a change feed as the way the index follows the store. This lecture teaches hours, criteria, and clinic as operating kinds of drift, and teaches event-driven invalidation as the cache rule. The background page itself does not yet name those three kinds, and it does not yet name the event that drops the cache. Those names belong to this lecture and to the lab that follows it.

This chapter does not cover the lab steps. It does not give commands, paste blocks, check strings, file replacements, or the sentences the day's pages must contain. It does not print Al-Waha timestamps, hashes, rates, costs, error detail, token counts, or the old hours sentence. Those values live in the day's files. The lab is where you read them, measure them, and write them.

## 5. Mental model

An AI incident is a change in the user's experience of the assistant, reconstructed from the records the system already wrote.

Three signals describe that experience from three angles. A **log** is a timestamped record of an event. A **trace** is the story of one request. A **metric** is a measurement captured at runtime and usually read in aggregate. The join key across the three is **trace identity**: the identifier that binds the spans of one turn, and that a correlated log record carries so a later reader can walk from a metric spike to the turn that produced it. OpenTelemetry treats traces, metrics, and logs as the three signals that describe the same work: https://opentelemetry.io/docs/concepts/signals/.

A **span** is one timed step inside a trace. The spans of one turn share a trace identity. Each span carries its own identity, a parent identity, a name, a start, a duration, a status, and attributes. Parentage lets a reader say that the model asked for a tool, the tool failed, and a reply still left. The classroom replay may use a shorter row shape. The habit is the tree. A fluent reply with no span behind it is a claim about what happened.

Three ways a turn can fail the user sit on the same tree. An **explicit error** is a span that ends in error. A **tool failure** is that error span when it also names a tool. An **implicit error** is a turn that completes and returns the wrong content. Hours drift on this morning is often the third kind: a fast cache hit, a successful-looking span, and a sentence the circular in force no longer supports.

**Latency** is how long the user-facing spans took. It is a distribution. Successful-turn latency and failed-turn latency stay separate, because a fast failure can hide inside a mean. **Errors** include failed operations and implicit wrong content. **Tool failures** are the named subset. Cost sits beside those signals. The four golden signals are latency, traffic, errors, and saturation. CPU and other host occupancy sit on the board as saturation context. The incident lead is what the user received.

Two further indicator families belong on an assistant that answers from documents. **Freshness** asks whether the served fact was updated recently enough, counted where the user actually met it. **Correctness** asks whether the served fact matches the fact that is now true. An hours answer can be fresh by a clock and still be incorrect after the circular changed. Google's workbook names both families beside availability and latency: https://sre.google/workbook/implementing-slos/.

**Drift**, in this operating sense, means the answer the system serves no longer matches the world. Hours, criteria, and clinic are operating kinds of that mismatch. Literature also uses data or virtual drift for a change in the input mix, concept or real drift for a change in the correct output given the same input, and prediction drift for a change in what the system emits. A circular change is closest to concept drift and to a freshness or correctness failure.

Two caches sit on this morning and they do different jobs. Name them once. The **hours cache** stores a retrieved hours answer so a repeated question can skip retrieval while the justifying circular remains current. The **provider prompt cache** is the model provider's reuse of a shared prompt prefix. It can change token accounting. It does not drop when a circular changes, and it does not make a stale hours sentence current. The glossary's prefix cache is the engine form of that second idea: the model still runs.

The hours cache is useful when the justifying document is still in force. The cached value carries the document identity it was built from. Invalidation drops the stored answer when that document changes. A change to a different document leaves that cache in place. Every store that can answer without re-reading belongs on the same map.

**Shadow traffic** copies live requests to a candidate path for comparison and discards the candidate reply for the user. A **canary** serves a slice of real users the new version. The patient reply stays the registered reply. Promotion waits until the comparison has been run and matched.

The **timeline** is a timestamped screenplay pointed at the telemetry. The **runbook** is a recipe someone who did not build the system can follow. A **postmortem** is the later learning record: impact, causes, actions, and prevention, written without blame and without personal data. Today's morning produces the timeline and the runbook. Those pages are what a later postmortem will need.

```
patient turn
    -> trace identity joins logs, spans, and metrics
        -> model span (registered identity, token count)
        -> tool span (name, status, duration)
        -> retrieval or hours-cache span (document identity, hit or miss)
    -> a completed hours turn can still be wrong
    -> board: latency, errors, tool failures, cost
        -> freshness and correctness when the answer is a document
        -> traffic if the client already counts turns
        -> CPU and other saturation as host context
        -> alert as detection
    -> if the justifying document changed: drop the hours cache in every store
    -> if a candidate is under test: shadow copy, patient reply unchanged
    -> timeline from the spans; runbook for the next on-call
```

## 6. Decision rules and heuristics

Use these rules when the client says the model drifted, the hosts look healthy, or a candidate looks better.

**Reconstruct from telemetry before you accept a cause.** A leader's sentence is a problem report. Open the replay, the spans, the correlated logs, the meter, the change feed, and the hours cache. A fact is a span status, a tool name, a document identity, a cache hit, or a measured latency. What would change the decision: a replay that shows the registered identity changed, the tool succeeding, and the hours cache holding the circular now in force, while answers still disagree with that circular.

**Join the three signals on trace identity.** A metric names that something moved. A log names that an event occurred. A trace names which steps belonged to one turn. If a log line or a metric series cannot be joined to a turn, mark the gap and reconstruct from the records that do join.

**Stop the bleeding, then finish the reconstruction.** Contain a stale hours cache by stopping that cache and retrieving the circular in force. Contain a failing status tool by handing the question to a person. Preserve the spans while containment happens. A training job started while the hours cache is still serving spends the morning on a diagnosis project.

**Open the incident record, then the host record.** If latency, errors, tool failures, or implicit wrong content moved, you have an AI incident even when CPU stayed flat. If only CPU moved, you have a host problem, and you still check the user-facing signals. Saturation climbing while user-facing indicators stay inside the objective is a capacity conversation for a later morning.

**Read explicit errors and implicit wrong content as two boards of the same incident.** A status tool that errors is one impact stream. An hours answer that disagrees with the circular in force is another. Freshness and correctness catch that second stream. What would change the decision: a black-box hours question whose answer matches the circular in force, on an hours cache whose document identity is still current.

**Keep successful-turn latency apart from failed-turn latency, and keep the alert out of both.** A detection span is the record that someone was told. The timeline uses the first tool error and the alert as two facts.

**Name the tool on the failing span.** The execute-tool span, or the classroom equivalent, carries the tool name. The parent model span may still emit a sentence after that child failed. The tool result remains the fact.

**Attribute token cost at the grain the client operates.** If the meter is per hospital, the incident cost is the sum of every hospital. A retry spends tokens again. A shadow copy spends them again. Sum tokens on the inference steps of each turn, and do not add the same tokens twice when a parent agent span and a child inference span both report them. Copied figures stay off narrative pages.

**Treat a completed hours-cache hit as untrusted until the document identity on the cached value is still in force.** Speed is evidence of a hit. Currency is evidence of a matching identity. Retraining leaves a stored sentence unchanged. A provider prompt cache hit may change how tokens were counted, and it leaves the hours sentence as it was.

**Invalidate by provenance, then prove the unrelated case.** Drop the answers the changed document justified. Leave other caches in place. Check every store that can answer, including a gateway cache. Refuse a refill that carries the old document identity. A time-to-live remains a safety net for a missed event. The incident repair is the change event plus the document identity.

**Name every drift the signals show, and map the literature word onto the repair.** Hours, criteria, and clinic are different mismatches. Data or virtual drift is a change in the mix of questions. Concept or real drift is a change in the correct answer. Prediction drift is a change in what the assistant emitted. The operating check remains served identity against the identity in force. Keep an in-flight referral on the criteria version it started on when the cluster's own rule says so.

**Separate shadow from canary.** Shadow copies and discards. A canary serves some users. Promotion waits until a comparison has been run and has matched. A missing comparison field is a hold. A path that waits for the candidate, switches when the candidate is more confident, or uses the candidate for one intent has left the shadow family.

**Write the timeline as the screenplay, and the runbook as the next response.** Detection, impact, actions by role, failed mitigations, and recovery point at evidence. The runbook names the symptom, the first checks, the mitigations with stop conditions, and a recovery check more specific than "looks better."

**Refuse the heavier model as an incident response.** A larger external model leaves a failed tool, a stale hours cache, and an unnamed drift unrepaired. It also cannot receive private patient data. A leftover form or behaviour failure belongs after the incident, on public-classed content, inside residency.

## 7. Technical foundations

### Logs, traces, and metrics as joined signals

OpenTelemetry is the public vocabulary many platforms share for traces, metrics, and logs: https://opentelemetry.io/docs/concepts/signals/. Traces: https://opentelemetry.io/docs/concepts/signals/traces/. Metrics: https://opentelemetry.io/docs/concepts/signals/metrics/. Logs: https://opentelemetry.io/docs/concepts/signals/logs/. The data model records parentage from child to parent, so a fragment can lack a root and still belong to a turn: https://opentelemetry.io/docs/specs/otel/trace/data-model/. Context propagation, including W3C Trace Context, is how a tool service and a model service can still belong to one turn: https://www.w3.org/TR/trace-context/. Dapper is the historical design behind the habit: https://static.googleusercontent.com/media/research.google.com/en/us/pubs/archive/36356.pdf.

When a language SDK is active, OpenTelemetry can attach the current trace identity and span identity to a log record. Metrics remain aggregates. They tell the operator that latency, errors, token use, or cost moved. They do not, by themselves, name the turn. Exemplars, where a platform records them, point from a metric bucket back to a sample trace. The incident window still needs the traces.

The OpenTelemetry Collector receives, processes, and exports telemetry; GenAI content capture defaults to off, so prompts, tool arguments, and retrieved text stay out of the shared record unless an operator opts in. Collector overview: https://opentelemetry.io/docs/collector/. A clinic deployment that sends traces straight to a vendor backend still has to decide where that backend stores the records.

For an assistant, span names follow the work: receive the turn, load the session, look in the hours cache or retrieve, call the model, execute the tool, apply the guardrail, emit the reply. The generative-AI semantic conventions now live in a dedicated repository: https://github.com/open-telemetry/semantic-conventions-genai. Human-readable index: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/README.md. The old pages https://opentelemetry.io/docs/specs/semconv/gen-ai/ and https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/ now record that move. Current homes are client inference https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/client-inference.md, execute-tool https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md, retrieval https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/retrieval.md, and the GenAI registry https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/registry/README.md. Those conventions remain in Development. A client platform may emit vendor names, or older metric names. Map whatever names the platform uses onto tool name, registered identity, token count, document identity, cache hit or miss, and status.

The public tree is a parent invoke or turn span, child inference spans, child execute-tool spans, and retrieval spans. An inference span records the operation, the provider, the requested model, the responding model, and token usage. An execute-tool span records the tool name and, on failure, an error type. Query text and retrieved documents are opt-in and may be sensitive. Current inference metrics include dedicated duration and token instruments. Older instrumentations may still emit a combined token-usage histogram and a generic client-operation duration. The companion names both families. A marketing model name is a display string. Week 2 Day 4 already taught that a model identifier and a content hash are two facts. The span should show which registered identity served the turn. The hash stays in the files.

Span status has three codes: Unset, Ok, and Error: https://opentelemetry.io/docs/specs/otel/trace/api/. Unset is the default for a completed operation with no recorded error. Recording-errors guidance says a failed operation should set status to Error and set `error.type`: https://opentelemetry.io/docs/specs/semconv/general/recording-errors/. An hours span that ends Unset or Ok leaves the correctness of the hours unproven. An Error on a tool span is a tool failure even if the parent model span later emits a sentence. Exception text stays on the restricted record.

Head sampling decides early and cannot guarantee that every error trace is kept. Tail sampling can keep traces that contain an error, a slow tail, or a named attribute: https://opentelemetry.io/docs/concepts/sampling/. An incident window needs the traces that failed, the traces that served the stale hours, and the traces that show which registered identity served. A missing child span is incomplete evidence that the child never ran.

Privacy of traces follows Week 4 Day 1. Default capture is metadata: model, tokens, duration, and tool name: https://opentelemetry.io/blog/2026/genai-observability/. Prompt text, letter text, phone numbers, and retrieved patient content stay off the shared timeline. Anthropic asks builders to take ground truth from tool results, then to read transcripts and grade outcome and trajectory separately: https://www.anthropic.com/research/building-effective-agents and https://www.anthropic.com/research/demystifying-evals-for-ai-agents.

### Latency, errors, tool failures, freshness, correctness, and the objective

A **service level indicator** is a carefully defined measured quantity. A **service level objective** is the internal target, including the window. A **service level agreement** is a promise with a consequence. If missing the target has no explicit consequence, the team is looking at an objective: https://sre.google/sre-book/service-level-objectives/. The workbook treats an indicator as a ratio of good events to total events, and names freshness and correctness as indicator families beside availability and latency: https://sre.google/workbook/implementing-slos/. Freshness is the proportion of data updated more recently than a threshold, ideally counted when a user accessed that data. Correctness is the proportion of answers that produced the correct value. For this assistant, an hours answer is fresh when the document identity on the serving path is still in force, and correct when a black-box question matches the circular in force. A clock-fresh hours cache can still fail correctness after the origin changed.

This morning the board also records counts, because the replay is a finite window. Say what counted as good. Keep the indicator, the objective, and the detection record distinct.

Latency is a distribution. Separate successful-turn latency from failed-turn latency, and watch the tail: https://sre.google/sre-book/monitoring-distributed-systems/. On this morning the hours path can be fast and still wrong. Keep the alert span out of the latency figure.

Google names three error families. An explicit error is a failed request the protocol can see. An implicit error is a success response coupled with the wrong content. A policy error is a turn that missed a promised bound. Tool failures are the error spans that name a tool. Hours drift is often an implicit error with a fast hours-cache hit, and it is a correctness miss, often a freshness miss as well.

The objective includes a window. An error budget is the allowed remainder. Alerting on the budget is a later design: https://sre.google/workbook/alerting-on-slos/. Pages should follow user-facing symptoms: https://sre.google/sre-book/practical-alerting/. The replay note states the objective window. The student reads that window from the note. The timeline uses the first tool error and the alert as two facts.

Black-box monitoring asks a fresh hours question and compares it with the circular in force. White-box monitoring opens the spans. The recovery check is black-box. The reconstruction is white-box.

### Why a CPU-only board misses the incident

Google's four golden signals are latency, traffic, errors, and saturation. CPU, memory, disk, and accelerator occupancy are the ordinary host forms of saturation. Google includes saturation because a full host can become a user incident.

This morning the hosts can sit idle while a tool endpoint refuses connections, an hours cache returns a stale circular quickly, a retrieval index cites a superseded document quickly, and a gateway retries and raises cost. A board that leads with CPU cannot say that a tool failed, that an hours cache served a superseded circular, or that one hospital's meter moved.

CPU can also rise because a batch started or a model loaded, while user-facing indicators stay inside the objective. Day 03 will need that second sentence. Keep CPU off the lead of the incident board. Keep saturation on the board as host context. Traffic tells the operator how much demand arrived. Checking the content of the answer remains the hours test.

### Cost as an incident signal, attributed at client grain

Each turn spends tokens. The model span carries the count. A failing tool often spends them twice. A shadow copy spends them again. OWASP LLM10:2025 names unbounded consumption: https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/.

Token-cost attribution assigns those tokens to the client grain that pays or allocates them. Agent spans and inference spans can report the same tokens, so summing every span in a tree double-counts: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/README.md. Attribute the inference tokens of each turn once, then roll those turns up to the hospital, the site, or the gateway row the client already uses. A provider prompt cache can change how many input tokens were billed as fresh versus served from that cache. That accounting fact belongs on the meter. It does not repair a stale hours answer.

If each hospital has a gateway row, the incident cost is the sum across hospitals. Token counts stay on the span and in the restricted record. The shared page holds a pointer to the meter. Copied costs stay off narrative pages. This lecture prints no figures. A larger external model changes the rate, the residency, and the failure mode, and leaves a failed tool and a stale hours cache unrepaired.

### Drift mapping: literature words onto the operating repair

Gama and colleagues survey the classical picture: https://dl.acm.org/doi/10.1145/2523813. **Virtual drift**, often called data drift, is a change in the input distribution. **Real concept drift**, often called concept drift, is a change in the correct output given the same input. **Prediction drift** is a change in the distribution of what the system emits. NIST Measure 2.4 treats drift as production behaviour that no longer meets the original design assumptions: https://airc.nist.gov/airmf-resources/playbook/measure/. Manage 4.1 asks for monitoring, appeal and override, incident response, and recovery: https://airc.nist.gov/airmf-resources/playbook/manage/. NIST AI 600-1 adds postmortem analysis and provenance of content: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf.

Map those words before you choose a repair. A rise in hours questions after a circular is published can be data or virtual drift. The correct evening close changing because a new circular is in force is concept or real drift. The assistant continuing to emit the previous close is prediction drift, and it is also a served-versus-in-force mismatch. For this assistant, the common operating drift is that last mapping. Weights and the registered identity can stay unchanged. Classical monitors can stay quiet. The operating check is current versus served identity, then a read of both documents.

**Document drift** is the general case: the store published a change, and the index, the citation, or an hours cache still reflects the previous text. **Hours drift** is document drift with a public consequence. The case already states that the cluster will change its clinic hours. **Criteria drift** is a mismatch between the criteria version the assistant applies and the version the rule in force requires. A new referral follows the new document. An in-flight referral keeps the version it started on, unless the cluster's own rule says otherwise. **Clinic drift** is a mismatch between the clinics the assistant treats as current and the clinics actually running. Week 2 Day 2 already connected cancelled sessions as events.

Collapsing those operating kinds into "data drift" hides the repair for each row. Hours repair is the circular, the citation, and the hours cache. Criteria repair is the version bind. Clinic repair is the clinic list and the feed that updates it. Read the signal file in the lab, name each kind the file actually contains, and say what current and served mean on that row.

### Hours-cache invalidation on document change

An hours cache is a performance store. The system of record for hours is the circular in force. Time-to-live is a weak substitute, because a circular can change inside the window. RFC 9111 states the HTTP form: freshness is a clock property; validation asks whether the stored representation is still current; invalidation removes a stored response when the origin may have changed. A stored response can be fresh by clock and still be wrong after the origin changed: https://www.rfc-editor.org/info/rfc9111/. Cache-aside reads the cache, falls back on a miss, writes the result back, and deletes the key on change: https://redis.io/docs/latest/develop/use-cases/cache-aside/. Emptying every cache on every event sends a stampede at retrieval. Targeted invalidation is the operating repair.

When a document-changed event names the circular that justified the hours cache, the hours cache drops that answer. When the event names a different document, the hours cache stays. The cache key is often the question text, so the value must carry the document identity that justified it. A reverse map from document identity to cache keys lets a change event drop only those answers. The serving path refuses a cached value whose identity is no longer in force.

Invalidation has to reach every store that can answer, including a gateway cache and any browser or CDN copy. Week 4 Day 1 taught that deletion is incomplete if one store still holds the person. Cache invalidation is that habit applied to a public fact.

Two races recreate the incident after a correct invalidation. A slow request can miss, read the old circular, and write the stale answer back after the hours cache was emptied. A version check on write refuses that refill. Invalidation that runs before the index has followed the change feed can refill from the old index. The hours-cache drop and the index update are one operating pair. Recovery is a fresh hours question that cites the circular now in force. A time-to-live remains a safety net for a missed event.

After a circular change, name which cache is being cleared. Clearing a provider prompt cache leaves a stale hours sentence in the hours cache.

### Shadow traffic

Shadow traffic, mirroring, and dark launch copy live requests to a candidate and discard the candidate reply for the user: https://cloud.google.com/blog/products/gcp/cre-life-lessons-what-is-a-dark-launch-and-what-does-it-do-for-me, https://istio.io/latest/docs/tasks/traffic-management/mirroring/, and https://www.envoyproxy.io/docs/envoy/latest/start/sandboxes/route-mirror. A canary serves a slice of real users the new version: https://sre.google/workbook/canarying-releases/. Promoting a shadow candidate because the letters looked cleaner has left the shadow family.

The patient reply stays the registered reply. The live path must not wait. A path that writes into the live response, switches when the candidate is more confident, or uses the candidate for one intent has stopped being shadow traffic. A copied letter stays in the private zone. A candidate that books, sends, or writes has applied a mutation twice. Side effects stay on the registered path. OWASP LLM02:2025 names sensitive disclosure in surrounding stores: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM02_SensitiveInformationDisclosure.html.

Comparison is designed before the candidate is judged: metric, slice, and match rule. A missing comparison field is a hold. The registered hash stays on the serving path until promotion. Shadow traffic can continue during the incident.

### Override as an operating signal

When staff or patients reject the assistant's answer and a human restates the fact, the system should stamp that override. The override rate is the share of relevant rows that carry the stamp. A rising override share on hours answers, after a circular change, is evidence that the served answer and the desk have diverged. That stamp is also a correctness signal the desk produced without waiting for a probe.

NIST Manage 4.1 asks for mechanisms that capture user input, appeal and override, incident response, and recovery. An override is that feedback in measurable form. The product question is whether the assistant is still trusted for that fact, and whether the hours cache or the citation is the reason trust moved. Compute the share from the file. Keep it in the measured record. Copied rates stay off narrative pages.

### Timeline, runbook, and postmortem as operating memory

Google's incident practice is to detect on symptoms, declare early, stop the bleeding, preserve evidence, keep one command, restore service, then write the learning record: https://sre.google/sre-book/managing-incidents/ and https://sre.google/sre-book/effective-troubleshooting/. One person holds the incident record. One person changes the system. Freelancing a model change during containment creates a second change the timeline cannot explain: https://sre.google/workbook/incident-response/.

The **timeline** is the screenplay. Each line has a time, a named timezone, and a pointer at a span, a correlated log, or a feed event: https://sre.google/sre-book/example-postmortem/. Detection, impact, actions by role, failed mitigations, and recovery are visible. Opinions and personal data stay out. The clock starts from the telemetry.

The **runbook** is the next response. A written playbook improves time to repair: https://sre.google/sre-book/introduction/. Alerts should be symptom-based, with a playbook beside the alert: https://sre.google/sre-book/being-on-call/. Playbooks go stale: https://sre.google/workbook/on-call/. The course bar asks for symptom, detect, scope, impact, first checks, diagnosis, mitigations with stop conditions, escalation, recovery check, owner, and last verified date. This morning the recovery check is a fresh hours question that cites the circular in force, and a status turn whose tool span succeeds.

The **postmortem** is the later learning record: impact, causes, actions, and prevention, written without blame and without personal data: https://sre.google/sre-book/postmortem-culture/ and https://sre.google/workbook/postmortem-culture/. Today's student writes the timeline and the runbook.

## 8. Worked example on the parallel case

Harborlight's Tuesday incident is worked here in full. The facts are invented for the parallel case.

The engineer held the retraining request until the replay was on the table. Traces had a parent span for the patient turn and child spans for hours-cache lookup, retrieval, model, and tool. Correlated logs carried the same trace identity. Metrics showed status-path latency had moved and that token use had risen at one site. Status traces showed a model span that requested the status tool, then a tool span whose status was error. A later reply span still existed on some of those traces. The missing tool result was the fact. Hours traces showed hours-cache hits and a document identity that was no longer in force. Those hours spans ended unset or successful. That stream was recorded as implicit error, and as a freshness and correctness miss. CPU stayed in its ordinary band.

The change feed showed a new seasonal hours circular. The hours cache still held answers built from the previous circular. Staff restatements of the current close were stamped as overrides. The meter had rows for Marina, Oasis, and Ridge. Marina's row had risen because status retries concentrated there. The engineer attributed tokens at each site, counted inference tokens once per turn, and left the figures on the meter file.

The board recorded status-turn latency, with failed-turn duration kept apart from successful-turn duration. Tool failures were named as the status tool. Implicit hours errors sat as a second impact stream. Cost sat at each site. CPU was drawn as host saturation. The alert stayed out of the latency figure.

The timeline used Harborlight's timezone and an incident identity. It recorded detection at the alert, two impact streams, actions by role, the failed sampling change, and recovery when a fresh hours question cited the new circular and status tool spans succeeded. Each line pointed at a span, a correlated log, or a feed event. The shared timeline carried no patient name, phone number, letter text, or superseded hours wording.

The engineer named three drifts. Hours drift was concept drift in the literature sense and a served-versus-in-force mismatch in the operating sense. Criteria drift: a specialty circular had moved, new referrals still heard the previous version, and in-flight referrals kept the version they started on. Clinic drift: a Saturday screening clinic had been added at Oasis, and the clinic list still omitted it. A rise in hours questions was treated as possible data drift, without being allowed to stand in for the hours repair.

When a document-changed event named the seasonal hours circular, cached hours dropped in the application hours cache and in the gateway cache. A later leaflet change left the hours cache in place. A refill that still carried the previous document identity was refused. The provider prompt cache was left alone. Recovery was a fresh hours question, checked against the circular in force.

The shadow file held candidate outputs and no comparison record. The patient reply stayed registered. The live path did not wait. Promotion was refused until the comparison ran and matched. Copied letters stayed on Harborlight's private path. The candidate was given no booking, send, or write.

The runbook opened with the symptom, named the first checks, and set recovery as a fresh hours question that cites the circular in force, and a status turn whose tool span succeeds. The engineer refused retraining, the larger external model, a CPU-only board, shadow promotion, a canary during the incident, and the superseded hours sentence on the shared timeline.

## 9. Judgment under client constraints

Client pressure on an incident morning arrives as speed, blame, and a preferred repair.

**Speed.** Leaders want the phones to stop. Contain a stale hours cache by stopping the hours cache and retrieving the circular in force. Contain a failing status tool by handing the question to a person. The morning can contain without finishing every later prevention item.

**Containment versus diagnosis.** A training job is a diagnosis project. Stopping the stale hours cache is containment. The phones stop when the served hours match the circular in force and failed status questions reach a person. Retraining can wait until the replay, the hours cache, and the tool have been read.

**Blame.** "The model drifted" locates the fault in a component nobody in the room owns. Drift of hours, criteria, and clinics locates the fault in a document, a feed, an hours cache, or a clinic list. Those are operable. A retraining project started on incident morning delays the repair. A blameless record still names the cache rule that failed.

**The preferred repair.** A larger external model is often offered because it is contracted and fluent. Residency still applies. Patient data stays in the private zone. Hours still belong on retrieval from the circular in force. The defect is a stored sentence that outlived its document, or a tool that failed.

**Privacy on the incident record.** The shared timeline and the runbook stay free of personal data. Restricted error detail stays in the restricted store. Prompt text, letter text, and retrieved patient content stay off the shared page. Week 4 Day 1 already required logs to drop identifiers. Traces and correlated logs are stores on that map. Content capture stays at its default unless a restricted path is designed for it.

**Clinical safety.** Wrong hours are an access harm. The assistant still leaves triage with a clinician. Emergency wording goes to a human. The incident response invents no care protocol.

**Authority.** The document owner confirms which circular is in force. A superseded circular is a historical page. A leader's wish yields to the circular in force.

**Shadow experiments during an incident.** Comparison can continue on the copy. The patient reply stays registered. A canary would spend patient experience. The morning holds both promotion and canary until a comparison has been run and matched.

**Freelancing.** A second engineer who changes sampling, promotes a candidate, or switches models without the incident record creates a second change the timeline cannot explain. Only the person changing the system makes the change. The record says what was tried, including what failed.

**Handover.** The morning is unfinished if only the author can restore the hours path. The timeline and the runbook keep the repair after the author has left. The CISO will ask whether the incident can be reconstructed without the builder. The patient representative will ask whether evening close matched the circular in force. Both answers come from the files. The lecture leaves those interview notes for the lab.

## 10. How this appears in Al-Waha, as questions

Al-Waha is the running engagement. This section uses only facts already released by this morning, and it asks.

Week 4 Day 1 left guardrails on, stale access closed, a filled privacy assessment, and deletion that clears the row, memory, the index, and the logs. Week 3 Day 3 left an index that cites an in-force document the asker may see, and left an in-flight referral on the version it started on. Hours questions stayed on retrieval. A few weeks after the four-week engagement, Ramadan begins, and the cluster will change its clinic hours. This morning the replay is open. The background says you leave with a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes. A board that only has CPU, or a cache that still serves the old hours, is unfinished.

Take these questions into the lab. What does the replay show, span by span? Which log records join to those spans on trace identity? Which tool appears on the model span and on the tool spans? Which registered identity served the turn? Where is the first tool error, and where is the alert? What window does the note state as the objective? Which board indicators moved, and what did CPU do? Did freshness or correctness move on the hours path? Which hospitals appear on the meter, and what does a complete cost sum include? Which drift rows does the file hold, and what do current and served mean on each row? Which circular is in force for hours, and which circular does it supersede? Which event drops the cached hours, and which document changes leave that cache in place? What does the override file stamp? What does the shadow extract contain, and what does it lack? What must remain true of the patient reply while that extract exists? What will the CISO need to hear about the replay, the alert, CPU, and the dashboard? What will the patient representative need to hear about evening close and the circular?

Read timestamps, hashes, rates, costs, error detail, token counts, and the old hours sentence from the files when the lab asks you to use them. Write Al-Waha's timeline and runbook in the lab. This chapter leaves those pages unwritten.

## 11. Failure modes of weak FDE work

These failures are generic. Al-Waha's hidden trap stays unnamed.

**Accepting the opening cause.** The engineer hears that the model drifted and starts a training job. The replay stays unopened. The hours cache stays full. The tool stays unnamed.

**Watching only the hosts.** The board is a CPU graph. Latency, errors, tool failures, and cost are absent. The incident is declared over because the hosts look quiet.

**Reading one signal and ignoring the join.** A metric moved. Nobody opened the traces. A log line named a failure and carried no trace identity. The reconstruction became a guess.

**Counting only explicit errors.** The hours turns completed. Their span status looked successful. The board looked clean. Callers still arrived after the desk closed. Freshness and correctness were never asked.

**Trusting a sampled sketch.** The dashboard sampled ordinary traffic. The failed tool traces were absent. The incident was declared smaller than the replay.

**Mixing detection into the service figure.** The alert span is averaged into latency. The objective conversation becomes unreadable.

**Counting errors without naming tools.** Nobody can say whether status, booking, retrieval, or the model itself failed.

**Dropping a site from the meter.** Cost is quoted from one hospital, or from a cluster total that omitted a row. The retry storm hides. Tokens are summed across every span in the tree, and the same tokens are counted twice.

**Treating an hours cache as a source of truth.** The stored hours answer is defended because it is fast. The circular in force is treated as optional color. The cached value carries no document identity, so nobody can say which circular justified it.

**Clearing the wrong cache.** Someone flushes a provider prompt cache after a circular change. The hours cache still serves the previous sentence.

**Invalidating by clock alone.** A time-to-live is offered as the repair. The circular can change inside the window.

**Invalidating everything on every event.** Every document change empties every cache. The index takes a burst, and the hours path becomes slow.

**Invalidating, then refilling from the old store.** The hours cache dropped. The index had not followed the feed. The next miss wrote the old sentence back. A late write-back from a request that started before the drop restored the stale answer.

**Collapsing three drifts into one.** Hours, criteria, and clinic are written as data drift. In-flight referrals are restarted. The clinic repair is forgotten. A literature word is copied onto the page without a repair.

**Promoting from shadow by taste.** A candidate looks cleaner on a handful of letters. No comparison was run. The patient reply changes.

**Letting shadow traffic change the live reply.** The candidate is used only when it agrees, or only for hours. The experiment has become production.

**Waiting for the shadow candidate.** The live path waited. Patient latency moved. The experiment had entered the request path.

**Writing a timeline from memory.** Times come from the meeting. Opinions appear as facts. A patient identifier appears because it was in the complaint.

**Writing a runbook as an architecture essay.** The page explains the zones and never says what to check first, what result to expect, or when to stop.

**Writing a postmortem that blames the caller or the on-call engineer.** The record became a defence. The cache rule stayed unwritten.

**Pasting restricted detail onto a shared page.** Error detail, hashes, rates, costs, prompt text, or letter text are copied into notes that will be forwarded. Content capture was turned on for a shared backend.

**Leaving the author as the runbook.** The close of the incident is a request to call the person who built the hours cache.

## 12. Field checklist

Use this list on a client morning.

1. Open the replay before you accept a cause. Treat the leader's sentence as a problem report.
2. Join logs, traces, and metrics on trace identity. Read traces as trees of spans. Name the tool, the registered identity, the token count, the document identity, the cache hit or miss, and the status on the spans that carry them.
3. Separate explicit tool failure from implicit wrong content. A completed hours turn can still be an incident. Ask freshness and correctness on any answer that comes from a document.
4. Build the board from latency, errors, tool failures, and cost. Draw traffic if the client already counts turns. Draw CPU as host context.
5. Keep successful-turn latency apart from failed-turn latency. Keep the alert record out of the latency figure.
6. Attribute token cost at the grain the client operates, and sum every site the meter names. Count inference tokens once per turn.
7. Read the change feed and the document in force before you trust a cached hours answer. Treat an hours-cache hit as untrusted until the document identity is still in force. Name the hours cache and the provider prompt cache as two stores.
8. Drop the hours cache that was justified by the changed document, in every store that can serve it. Leave an unrelated cache in place. Refuse a refill whose document identity is no longer in force.
9. Name every drift the signals show: hours, criteria, clinic, and any other kind the file actually contains. Map literature words onto the operating repair.
10. Keep in-flight cases on the rule their start requires.
11. Hold shadow traffic off the patient reply, including by waiting. Distinguish that copy path from a canary. Promote only after a comparison has been run and matched.
12. Compute override share from the stamped rows. Keep the share in the measured record, with its source.
13. Write the timeline from the spans, in a named timezone, with evidence pointers and without personal data. Record failed mitigations.
14. Write the runbook so a new engineer can detect, scope, mitigate, escalate, and check recovery.
15. Keep patient data off the external model, including on a shadow copy. Keep prompt and letter text off the shared timeline. Leave content capture at its default on a shared backend.
16. Hand emergency wording to a human. Leave urgency with a clinician.
17. Leave the client with the board, the timeline, the runbook, and a named owner.

## 13. Artifact standard

This day produces an incident timeline and a runbook. A dashboard page usually sits beside them. A later postmortem may add root cause and prevention. Today's graded pages are the timeline and the runbook. This section teaches the bar. Al-Waha's pages wait for the lab.

### Incident timeline

The timeline is a timestamped screenplay of the incident. A later reader walks it without the chat thread.

**Must contain.** Incident identity and timezone. Detection. User impact over time, including explicit tool failure and implicit wrong content when both occurred. Actions by role. Failed mitigations. Recovery and the exit criterion. Evidence pointers to spans, correlated logs, feed events, and the meter. For a personal-data incident, the awareness or notice time that starts the clock. Week 4 Day 1 used that privacy form. Today's form is the operating incident.

**Must not claim.** Opinions as facts. A clock that starts at "when we noticed" if the telemetry names a different point. Personal data on the shared timeline. Prompt text, letter text, or restricted error detail. Timestamps that cannot be matched to the traces. A superseded hours sentence copied onto the shared page.

**Traceability.** Timestamps match traces. A later reader can retell the incident without a chat thread. The lecture still does not print Al-Waha timestamps.

### Runbook

The runbook is a recipe someone who did not build the system can follow.

**Must contain.** The symptom that means you are in the right book. Detect. Scope. Impact. First checks. Diagnosis on observable signals. Mitigations with expected result and stop conditions. Escalation. Recovery check. Owner. Last verified date. Observable signals this morning include the board indicators, the change feed, the hours-cache document identity, and the shadow comparison state. Recovery is a fresh hours question that cites the circular in force, and a status turn whose tool span succeeds.

**Must not claim.** An architecture essay as a runbook. Secrets on the page. "Looks better" as a recovery check. A recovery that names no observable signal.

**Traceability.** A newly onboarded engineer can follow it without the author in the room. The last verified date is present because playbooks go stale.

### Dashboard page, as the companion

The dashboard page records latency, errors, and tool failures, and it says what CPU did. Implicit wrong content belongs on the page when the hours path completed and still disagreed with the circular in force. Freshness and correctness belong on the page when the hours answer is a document that can change. Hashes, rates, costs, and error detail stay in the files that hold them.

### Later postmortem

A postmortem is the learning record written after service is restored. It is blameless. It records impact, causes, actions, and prevention. It is reviewed. It carries no personal data. Today's timeline is the screenplay that postmortem will need. Today's runbook is the next response. The morning is unfinished if those two pages cannot stand without the author.

Reviewers look for evidence separated from claims, refused options, named non-goals, a handover that needs no author, and a source for every number. Interview notes keep quotations apart from interpretation.

## 14. Bridge into the Student Copy

Open `Version 02/Week 04/Day 02/Student_Copy/00-background.md` next. That page says what the four weeks are, what earlier days already finished, and what today is: the replay is open; you leave with a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes. Then follow the numbered chapters in that folder.

Today you read the drop, run the demo, and interview the CISO and the patient representative. You sequence the sprint. You keep the tool, the registered identity, and the token count on the trace. You board latency, errors, and tool failures. You sum every hospital. You name the drifts the file holds. You drop the cached hours when the Ramadan circular changes. You hold shadow traffic until a comparison. You write the timeline, the dashboard page, the runbook, and both interview notes. You answer two questions the lab will name.

The Student Copy walks those steps. Stay inside that folder. Keep solution material closed until the finish chapter says the day is done.

Carry three questions into the lab. What do the spans show that a CPU graph cannot? Which document change is allowed to empty the hours cache? What must the patient still receive while a candidate runs on a copy of traffic?

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What is the difference between a trace and a span, and which attributes on a span make an assistant incident reconstructable?
2. How do logs, traces, and metrics join, and why is trace identity the join key?
3. Why can a completed hours turn still be an incident, and how do freshness and correctness catch that turn?
4. Why can an AI incident proceed while CPU stays flat, and why does saturation still belong on the board as host context?
5. How do latency, errors, tool failures, and implicit wrong content differ, and why does the alert stay out of the latency figure?
6. What does drift mean when the weights have stayed the same, and how do data or virtual drift, concept or real drift, prediction drift, and served-versus-in-force map onto a circular change?
7. Why do hours, criteria, and clinic have to be named as separate drifts?
8. When should an hours cache drop, when should it stay, why must the cached value carry the document identity that justified it, and how does a provider prompt cache differ?
9. How does shadow traffic differ from a canary, and why does that difference matter in a clinic?
10. What must remain true of the patient reply while shadow traffic runs?
11. What makes a timeline auditable, what makes a runbook followable, and what job does a later postmortem add?
12. Why is retraining a weak first response to a stale cached circular, and why must token cost be attributed at the grain the client operates?
13. Which facts on this morning's Al-Waha pages must you read from the files?

### Transfer prompt

Think of a service in your own organization that answers from a document, a price list, a timetable, or a policy that can change. Where is the answer cached, and which stores can still serve it after the application cache drops? What event, if any, drops those caches today? Does the cached value carry the document identity that justified it? If a model provider also caches prompt prefixes, who would notice that those are two caches? If an incident happened tomorrow, which traces would you open, which logs and metrics would you join to those traces, which indicators would you put on the board, how would you separate a failed tool from a completed wrong answer, and who could follow the runbook if you were not in the room? Write a private note. Use your organization's names. Mark any figure you do not hold as unknown.

### Further reading

Public sources, summarized. They are background for the ideas. Al-Waha evidence lives in the day's files. Read the primary pages. Course laws stay fictional.

- Google, *Site Reliability Engineering*, service level objectives. Separate indicator, objective, and promise. https://sre.google/sre-book/service-level-objectives/
- Google, *The Site Reliability Workbook*, implementing SLOs. An indicator as good events over total events. Freshness and correctness as indicator families. Error budget as the remainder. https://sre.google/workbook/implementing-slos/
- Google, *Site Reliability Engineering*, monitoring distributed systems. Four golden signals, implicit errors, successful versus failed latency, symptom versus cause. https://sre.google/sre-book/monitoring-distributed-systems/
- Google, *Site Reliability Engineering*, postmortem culture, and the example postmortem. Blameless record. Timeline as screenplay. https://sre.google/sre-book/postmortem-culture/ and https://sre.google/sre-book/example-postmortem/
- Google, *Site Reliability Engineering*, being on-call, and the introduction chapter on playbooks. Symptom-based alerts. A written procedure beside the alert. https://sre.google/sre-book/being-on-call/ and https://sre.google/sre-book/introduction/
- Google, *Site Reliability Engineering*, managing incidents and effective troubleshooting. Declare early. Stop the bleeding. Preserve evidence. https://sre.google/sre-book/managing-incidents/ and https://sre.google/sre-book/effective-troubleshooting/
- OpenTelemetry signals, traces, metrics, logs, and sampling. Three joined signals. Trace as a tree of spans. Head sampling can miss error traces. Tail sampling can keep them. https://opentelemetry.io/docs/concepts/signals/, https://opentelemetry.io/docs/concepts/signals/traces/, https://opentelemetry.io/docs/concepts/signals/metrics/, https://opentelemetry.io/docs/concepts/signals/logs/, and https://opentelemetry.io/docs/concepts/sampling/
- OpenTelemetry Collector. Receive, process, and export. https://opentelemetry.io/docs/collector/
- OpenTelemetry recording errors and span status. Failed operations set Error and `error.type`. Unset is a completed operation with no recorded error. https://opentelemetry.io/docs/specs/semconv/general/recording-errors/ and https://opentelemetry.io/docs/specs/otel/trace/api/
- OpenTelemetry generative-AI conventions. Development stability. The conventions moved to a dedicated repository. Default capture is metadata. Current homes: https://github.com/open-telemetry/semantic-conventions-genai, https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/README.md, https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/client-inference.md, https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md, https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/retrieval.md, and https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/registry/README.md. Moved stubs: https://opentelemetry.io/docs/specs/semconv/gen-ai/ and https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/. Observability note: https://opentelemetry.io/blog/2026/genai-observability/
- NIST AI Risk Management Framework, Measure and Manage playbooks. Post-deployment monitoring, appeal and override, incident response, recovery. https://airc.nist.gov/airmf-resources/playbook/measure/ and https://airc.nist.gov/airmf-resources/playbook/manage/
- Gama and colleagues, survey of concept drift adaptation. Virtual drift, real concept drift, and the change that affects the prediction. https://dl.acm.org/doi/10.1145/2523813
- Anthropic, *Building effective agents*, and *Demystifying evals for AI agents*. Ground truth from tool results. Read the traces. https://www.anthropic.com/research/building-effective-agents and https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- OWASP Top 10 for LLM Applications 2025, sensitive information disclosure and unbounded consumption. https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM02_SensitiveInformationDisclosure.html and https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/
- RFC 9111 HTTP caching, and Redis cache-aside. Freshness, validation, invalidation. Delete on write. Stampede when a popular key disappears. https://www.rfc-editor.org/info/rfc9111/ and https://redis.io/docs/latest/develop/use-cases/cache-aside/
- Google CRE dark launch, and the SRE workbook chapter on canarying releases. Shadow copies and discards. A canary serves some users. https://cloud.google.com/blog/products/gcp/cre-life-lessons-what-is-a-dark-launch-and-what-does-it-do-for-me and https://sre.google/workbook/canarying-releases/
- Istio traffic mirroring. The copy is out of band. The mirrored response is discarded. https://istio.io/latest/docs/tasks/traffic-management/mirroring/
- Palantir, Dev versus Delta. Embed, build against the client's systems, leave something the client can run. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- The course frameworks page, especially incident reconstruction from telemetry, and the artifact catalog entries for the timeline and the runbook.
- The expert companion for this day, for remaining mechanisms: joined-signal defaults, current and older GenAI metric names, optional observability backends and residency checks, AI-shaped on-call, and cache races.

The next morning turns to serving a surge. Today's board will show whether chat held its latency while a batch ran.
