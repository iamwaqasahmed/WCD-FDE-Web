# Week 4 Day 02 — Reconstruct the incident, then drop the stale hours

Read this chapter before you open `Version 02/Week 04/Day 02/Student_Copy`. It teaches the professional idea of the day.

## 1. Field vignette

Harborlight Clinics is a fictional private clinic group with three sites: Marina, Oasis, and Ridge. The group runs a patient-access assistant for hours questions, referral status, and appointment reminders. Clinic hours live in a circular in the group's document store. The assistant retrieves the circular that is in force, cites it, and answers from that citation. A cache sits in front of that retrieval so a repeated hours question can return quickly while the justifying circular remains current.

On a Tuesday morning the operations lead called the embedded engineer with a sentence that sounded like a model failure.

> The assistant is telling people the evening clinic is still open. Callers are arriving after the desk has closed. The model has drifted. Retrain it, or switch to the larger external model this afternoon.

The engineer asked for the morning's serving telemetry, the document-change feed, and the cache that sat in front of hours answers. The host board showed CPU on the serving machines. That line was flat. The latency line had moved on the status path. A cluster of spans that named the referral-status tool had ended in error. Some of those status turns still produced a fluent reply after the tool span failed. The reply sounded like a status. The tool result was the fact, and the fact was missing.

The hours path had stayed fast, because it was answering from a stored sentence. Those hours turns completed. Their span status was unset or marked successful. Callers received a fluent answer that cited nothing the desk still recognised. That is an implicit error: a completed turn whose content is wrong. The stored sentence still described the previous circular. A later circular had already been published. Patients who asked when the evening clinic closed received the previous evening close. The desk had already closed under the circular now in force.

A second engineer proposed a faster repair: promote a candidate extraction adapter that had been running on shadow traffic, because its replies looked cleaner on a sample of letters. The shadow file held candidate outputs and no comparison record. The live patient reply was still supposed to come from the registered adapter. A third colleague changed the model's sampling settings, hoping a more conservative decode would stop the stale hours. The cached sentence stayed in place. Callers continued to hear the previous close.

The morning's work was reconstruction, then containment. The engineer opened the replay before accepting a cause. The board recorded latency, errors, tool failures, and cost across the three sites. Implicit hours errors sat on the board as a second impact stream. The hours cache was wired to drop when the hours circular changed. Shadow traffic stayed off the patient reply until a comparison existed. A timeline named detection, both impact streams, the failed sampling change, and recovery. A runbook named the symptom, the first checks, and the recovery test. Retraining was refused. The fact that had gone stale was a document, and the store that had kept serving it was a cache.

## 2. Why this day exists in an FDE engagement

Week 4 is the operate week. Day 1 hardened the assistant: guardrails, deletion across stores, the privacy assessment, and the breach clock. A system that can be attacked, or that cannot forget a person, is unready to be watched. Host health alone leaves the assistant unready to be operated.

After go-live, the builder is still in the room, so memory feels sufficient. The client hears that the model drifted and funds the repair the builder names. If the builder names the model, the client buys a heavier model. If the builder names the cache, the feed, and the tool, the client can operate the system after the builder leaves. Next month's on-call engineer inherits whatever the morning wrote down.

Palantir's description of the role still holds: embed, build against the client's systems, and leave something the client can run: https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87. Google's site-reliability practice adds the operating half: measure the user's experience, reconstruct incidents from evidence, and write the procedure before the next occurrence.

An AI assistant fails in ways a host board cannot see. A tool can error while the process stays idle. A cache can serve yesterday's circular at low latency. A completed turn can still be wrong. A candidate on a copy of traffic must leave the patient reply unchanged. Cost can rise at one hospital while the cluster total looks ordinary. The assistant is operable when those facts are visible, the stale answer is dropped, and a later reader can follow a timeline and a runbook without the author.

The day sits on earlier finished work. Week 1 Day 4 kept a trace and named status as a tool. Week 2 Day 4 required the health probe to report the registered hash, and taught that a model identifier and a content hash are two facts. Week 3 Day 2 kept hours questions on retrieval, because hours change. Week 3 Day 3 required a citation from a document that is in force, left an in-flight referral on the version it started on, and treated a change feed as the way the index follows the store. Week 4 Day 1 left guardrails, deletion across stores, and logs that drop identifiers. Retrieval is only as current as the stores in front of it. A registered hash is only as trustworthy as the spans that record which hash served the turn.

This morning is an FDE morning because the builder is still in the client's room and the client's next purchase follows the builder's diagnosis. Day 3 will put a batch on the same pool and will ask whether chat held its latency. That later question is answerable only if today's board already records user-facing latency, keeps CPU as host context, and treats a fast wrong answer as an incident even when the hosts look quiet.

The artifacts are a timeline and a runbook. A dashboard companion usually sits beside them. All three stand without the author in the room.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Reconstruct an incident from traces, spans, tool failures, latency, errors, and cost, and say why a board that shows only CPU is an incomplete incident board.
2. Separate a trace from a span, and name the fields a later reader needs: tool name, registered identity, token count, document identity, cache hit or miss, and status.
3. Distinguish explicit error, tool failure, and implicit wrong content, and keep an alert record from being mixed into the latency figure it is meant to announce.
4. Treat drift as a mismatch between what the system serves and the world that is now in force, and name hours drift, criteria drift, and clinic drift as operating kinds.
5. Invalidate a cached answer when the document that justified it changes, drop every store that can still serve that answer, and leave an unrelated document change from clearing that cache.
6. Hold shadow traffic off the patient reply, distinguish that copy path from a canary that real users receive, and refuse promotion until a comparison has been both run and matched.
7. Write a timeline that a later reader can check against the telemetry, and a runbook that a newly onboarded engineer can follow without the author.
8. Ask the Al-Waha questions this morning still leaves open, using only facts the engagement has already released.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to use the course frames: claim, request, and fact; an in-force document beats a wish; a tool result beats a fluent sentence; zone and residency; and the eval loop that starts by looking at traces. You should know that Al-Waha's assistant is deployed on the cluster's private cloud, that hours questions stay on retrieval, that a citation must be an in-force document the asker may see, and that an in-flight referral keeps the version it started on. Week 4 Day 1 left guardrails on, stale access closed, a filled privacy assessment, and deletion that clears every store.

Today's background says the replay is open. You leave with a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes. A board that only has CPU, or a cache that still serves the old hours, is unfinished. The case already states that a few weeks after the four-week engagement, Ramadan begins, and the cluster will change its clinic hours. Week 3 Day 3 already treated a change feed as the way the index follows the store. This lecture teaches hours, criteria, and clinic as operating kinds of drift, and teaches event-driven invalidation as the cache rule.

This chapter does not cover the lab steps. It does not give commands, paste blocks, check strings, file replacements, or the sentences the day's pages must contain. It does not print Al-Waha timestamps, hashes, rates, costs, error detail, or the old hours sentence. Those values live in the day's files. The lab is where you read them, measure them, and write them.

## 5. Mental model

An AI incident is a change in the user's experience of the assistant, reconstructed from the records the system already wrote.

A **trace** is the story of one request: the user turn, the session load, the cache lookup, the retrieval, the model call, the tool calls, the guardrail, and the reply. A **span** is one timed step inside that story. The spans of one turn share a trace identity. Each span carries its own identity, a parent identity that names the causing step, a name, a start, a duration, a status, and attributes. Parentage lets a reader say that the model asked for a tool, the tool failed, and a reply still left. Span kind is a hint about the step: an incoming turn, an outgoing tool or model call, an internal retrieval or cache lookup. The classroom replay may use a shorter row shape. The habit is the tree. A fluent reply with no span behind it is a claim about what happened.

Three ways a turn can fail the user sit on the same tree. An **explicit error** is a span that ends in error. A **tool failure** is that error span when it also names a tool. An **implicit error** is a turn that completes and returns the wrong content. Hours drift on this morning is often the third kind: a fast cache hit, a successful-looking span, and a sentence the circular in force no longer supports.

**Latency** is how long the user-facing spans took. It is a distribution. Successful-turn latency and failed-turn latency are separate figures, because a fast failure can hide inside a mean. **Errors** include failed operations and, for this assistant, implicit wrong content. **Tool failures** are the named subset. Cost sits beside those signals, because a retry storm can look like a healthy host while the meter climbs. The four golden signals of a user-facing system are latency, traffic, errors, and saturation. CPU, memory, disk, and accelerator occupancy belong to saturation. They sit on the board as host context. The incident lead is what the user received.

**Drift**, in this operating sense, means the answer the system serves no longer matches the world. The weights may be unchanged. The document, the hours, the criteria, or the clinic list may have moved. Hours, criteria, and clinic are operating kinds of that mismatch. A cache is useful when the justifying document is still in force. The cached value carries the document identity it was built from. Invalidation drops the stored answer when that document changes. A change to a different document leaves that cache in place. Every store that can answer without re-reading belongs on the same map.

**Shadow traffic** copies live requests to a candidate path for comparison and discards the candidate reply for the user. A **canary** serves a slice of real users the new version. The patient reply stays the registered reply. Promotion waits until the comparison has been run and matched.

The **timeline** is a timestamped screenplay pointed at the telemetry. The **runbook** is a recipe someone who did not build the system can follow. A **postmortem** is the later learning record: impact, causes, actions, and prevention, written without blame and without personal data. Today's morning produces the timeline and the runbook. Those pages are what a later postmortem will need.

```
patient turn
    -> trace
        -> model span (registered identity, token count)
        -> tool span (name, status, duration)
        -> retrieval or cache span (document identity, hit or miss)
    -> a completed hours turn can still be wrong
    -> board: latency, errors, tool failures, cost
        -> traffic if the client already counts turns
        -> CPU and other saturation as host context
        -> alert as detection
    -> if the justifying document changed: drop the cached answer in every store
    -> if a candidate is under test: shadow copy, patient reply unchanged
    -> timeline from the spans; runbook for the next on-call
```

## 6. Decision rules and heuristics

Use these rules when the client says the model drifted, the hosts look healthy, or a candidate looks better.

**Reconstruct from telemetry before you accept a cause.** A leader's sentence is a problem report. Expected behaviour, actual behaviour, and the records that show both still have to be established. Open the replay, the spans, the meter, the change feed, and the cache. A fact is a span status, a tool name, a document identity, a cache hit, or a measured latency. What would change the decision: a replay that shows the registered identity changed, the tool succeeding, and the cache holding the circular now in force, while answers still disagree with that circular. Until that evidence arrives, the opening sentence remains a claim.

**Stop the bleeding, then finish the reconstruction.** Contain a stale hours cache by stopping that cache and retrieving the circular in force. Contain a failing status tool by handing the question to a person. Preserve the spans while containment happens. Root cause can follow. A training job started while the cache is still serving spends the morning on a diagnosis project.

**Open the incident record, then the host record.** If latency, errors, tool failures, or implicit wrong content moved, you have an AI incident even when CPU stayed flat. If only CPU moved, you have a host problem, and you still check the user-facing signals. What would change the decision: user-facing indicators inside the objective, and saturation climbing toward a bound the hosts cannot hold. That second picture is a capacity conversation for a later morning when a batch shares the pool.

**Read explicit errors and implicit wrong content as two boards of the same incident.** A status tool that errors is one impact stream. A hours answer that disagrees with the circular in force is another. A board that counts only Error spans will close the hours stream too early. What would change the decision: a black-box hours question whose answer matches the circular in force, on a cache whose document identity is still current.

**Keep successful-turn latency apart from failed-turn latency, and keep the alert out of both.** A fast failure can hide inside a mean. A detection span is the record that someone was told. The timeline uses the first tool error and the alert as two facts. Read both from the replay.

**Name the tool on the failing span.** A board that counts generic errors and never names the tool cannot tell a retrieval miss from a status-read failure. The execute-tool span, or the classroom equivalent, carries the tool name. The parent model span may still emit a sentence after that child failed. The tool result remains the fact.

**Sum cost at the grain the client operates.** If the meter is per hospital, the incident cost is the sum of every hospital. A retry spends tokens again. A shadow copy spends them again. A cluster total that omits one site hides a local storm.

**Treat a completed cache hit as untrusted until the document identity on the cached value is still in force.** Speed is evidence of a hit. Currency is evidence of a matching identity. If the circular changed and the cache still serves the previous hours, invalidate and retrieve from the document in force. Retraining leaves a stored sentence unchanged. A larger external model leaves it unchanged as well.

**Invalidate by provenance, then prove the unrelated case.** Drop the answers the changed document justified. Leave other caches in place. Check every store that can answer, including a gateway cache in front of the application. Refuse a refill that carries the old document identity. A time-to-live remains a safety net for a missed event. The incident repair is the change event plus the document identity.

**Name every drift the signals show.** Hours, criteria, and clinic are different mismatches. Serving yesterday's criteria to a new referral, or yesterday's clinic list after a campaign opened, is the same operating failure as serving yesterday's hours. Keep an in-flight referral on the criteria version it started on when the cluster's own rule says so. Restarting in-flight work because a current identity moved is a second incident.

**Separate shadow from canary.** Shadow copies and discards. A canary serves some users. A clinic incident morning promotes neither path by taste. The patient receives the registered reply. Promotion waits until a comparison has been run and has matched. A missing comparison field is a hold. A path that waits for the candidate, switches when the candidate is more confident, or uses the candidate for one intent has left the shadow family.

**Write the timeline as the screenplay, and the runbook as the next response.** Detection, impact, actions by role, failed mitigations, and recovery point at evidence. The runbook names the symptom, the first checks, the mitigations with stop conditions, and a recovery check more specific than "looks better." A later postmortem can add root cause and prevention. Today's pages have to be checkable against the spans.

**Refuse the heavier model as an incident response.** A larger external model leaves a failed tool, a stale cache, and an unnamed drift unrepaired. It also cannot receive private patient data. What would change the decision: a measured leftover form or behaviour failure after the tool, the cache, the feed, and the citation have been repaired, judged on the same evaluation the course already uses. That conversation belongs after the incident, on public-classed content, inside residency.

## 7. Technical foundations

### Traces and spans

Distributed tracing exists because one request now crosses several processes, or several steps inside one process that a later reader cannot see. OpenTelemetry is the public tracing vocabulary many platforms share. A trace is the path of a request. A span is one unit of work on that path. The concept page is https://opentelemetry.io/docs/concepts/signals/traces/. The data model records parentage from child to parent, so a fragment can lack a root and still belong to a turn: https://opentelemetry.io/docs/specs/otel/trace/data-model/.

Each span has a trace identity shared by the turn, a span identity unique to the step, a parent identity, a name, a start, a duration, a status, attributes, and optionally events and links. Context propagation is how a tool service and a model service can still belong to one turn. W3C Trace Context is the public header vocabulary many platforms use: https://www.w3.org/TR/trace-context/. Google's Dapper report is the historical design behind the habit: a request tree, low overhead, and sampling: https://static.googleusercontent.com/media/research.google.com/en/us/pubs/archive/36356.pdf.

For an assistant, span names follow the work: receive the turn, load the session, look in the cache or retrieve, call the model, execute the tool, apply the guardrail, emit the reply. OpenTelemetry's generative-AI semantic conventions now live in a dedicated repository after the core conventions moved: https://github.com/open-telemetry/semantic-conventions-genai. The old documentation URL https://opentelemetry.io/docs/specs/semconv/gen-ai/ records that move. The spans overview is https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-spans.md. Those conventions remain in Development. A client platform may emit vendor names. The operating habit stays the same: name the tool, name the registered identity, keep the token count, and keep content off the shared record.

The public tree describes an agent turn as a parent invoke or turn span, child inference spans, child execute-tool spans, and retrieval spans. An inference span records the operation, the provider, the requested model, the responding model, and token usage: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/registry/attributes/gen-ai.md. An execute-tool span records the tool name and, on failure, an error type: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md. A retrieval span records that retrieval ran. Query text and retrieved documents are opt-in and may be sensitive: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/retrieval.md.

The fields that matter this morning are tool name, registered identity, token count, document identity, cache hit or miss, and status. A marketing model name is a display string. Week 2 Day 4 already taught that a model identifier and a content hash are two facts, and that the probe reports the hash. The span should show which registered identity served the turn. The hash stays in the files.

Span status has three codes: Unset, Ok, and Error. The tracing API is https://opentelemetry.io/docs/specs/otel/trace/api/. Unset is the default for a completed operation with no recorded error. Error is the failed operation. Ok is an explicit final success mark. Recording-errors guidance says a failed operation should set status to Error and set `error.type`: https://opentelemetry.io/docs/specs/semconv/general/recording-errors/. Status description may carry extra information when that information is expected to stay free of sensitive detail. An hours span that ends Unset or Ok leaves the correctness of the hours unproven. An Error on a tool span is a tool failure even if the parent model span later emits a sentence. `error.type` is a class of failure. Exception text stays on the restricted record.

Sampling is an incident constraint. Head sampling decides early, usually from the trace identity, and cannot guarantee that every error trace is kept. Tail sampling waits until the trace is largely complete and can keep traces that contain an error, a slow tail, or a named attribute: https://opentelemetry.io/docs/concepts/sampling/. A sampled dashboard is a sketch of ordinary traffic. An incident window needs the traces that failed, the traces that served the stale hours, and the traces that show which registered identity served. If the platform samples one turn in a hundred, the incident replay must still be complete enough for the window under investigation. A missing child span is incomplete evidence that the child never ran. Sampling, delay, or a partial query can produce a fragment. Reconstruction uses the spans that exist and marks the gaps.

Privacy of traces follows Week 4 Day 1. OpenTelemetry's GenAI observability note says default capture is metadata: model, tokens, duration, and tool name. Content capture is off by default because prompts, tool arguments, and retrieved text can hold sensitive data: https://opentelemetry.io/blog/2026/genai-observability/. Prompt text, letter text, phone numbers, and retrieved patient content stay off the shared timeline. A shared timeline records that a span failed, which tool it named, and where the restricted detail lives.

Anthropic's agent note asks builders to take ground truth from tool results at each step: https://www.anthropic.com/research/building-effective-agents. The later evaluation note tells builders to read transcripts and to grade outcome and trajectory separately: https://www.anthropic.com/research/demystifying-evals-for-ai-agents. Incident reconstruction is that habit on a production morning.

### Latency, errors, tool failures, and the objective

Google's site-reliability writing separates three words that clients often collapse. A **service level indicator** is a carefully defined measured quantity: latency of successful turns, share of turns that error, share of tool calls that fail. A **service level objective** is the internal target, including the window. A **service level agreement** is a promise to a user or a partner, often with a consequence. If missing the target has no explicit consequence, the team is looking at an objective: https://sre.google/sre-book/service-level-objectives/.

The workbook recommends treating an indicator as a ratio of good events to total events: https://sre.google/workbook/implementing-slos/. A latency indicator can still be a ratio, for example the share of turns that finished inside a bound. For this morning the board also records counts, because the replay is a finite window. The professional habit is still to say what counted as good. Today's job is to keep the indicator, the objective, and the detection record distinct.

Latency is a distribution of user-facing turns. Google's monitoring chapter asks operators to distinguish latency of successful requests from latency of failed requests, because a fast failure can make a mean look healthy, and because a slow failure is worse than a fast one: https://sre.google/sre-book/monitoring-distributed-systems/. The same chapter asks operators to watch the tail. A mean can hide the turns the patient actually felt. On this morning the hours path can be fast and still wrong, so latency alone cannot close the incident. Record the latency of user-facing spans. Keep the alert span out of that figure.

Errors are failed operations. Google names three families. An explicit error is a failed request the protocol can see. An implicit error is a success response coupled with the wrong content. A policy error is a turn that missed a promised bound. Catching protocol failures at a load balancer finds explicit failures. An end-to-end check against the document in force finds a wrong hours answer. Tool failures are the error spans that name a tool. Hours drift is often an implicit error with a fast, successful-looking cache hit.

The objective includes a window. The workbook distinguishes rolling windows from calendar windows. An error budget is the allowed remainder under the objective. A morning that stays outside the indicator spends that remainder. Alerting on the budget is a later operating design, judged by precision, recall, detection time, and reset time: https://sre.google/workbook/alerting-on-slos/. Pages should follow user-facing symptoms: https://sre.google/sre-book/practical-alerting/. The board records the indicators. The replay note states the objective window, including how long after the first tool error the service may remain outside the indicator before the incident is declared. The student reads that window from the note. The timeline uses the first tool error and the alert as two facts on the spans.

Symptom and cause stay separate. The board says what the user received. CPU, a cache hit, and a tool name help say why. Black-box monitoring asks the user question: a fresh hours question, compared with the circular in force. White-box monitoring opens the spans: which tool failed, which registered identity served, which document identity the cache held. The recovery check is black-box. The reconstruction is white-box.

### Why a CPU-only board misses the incident

Google's four golden signals are latency, traffic, errors, and saturation. Saturation says how full the service is. CPU, memory, disk, and accelerator occupancy are the ordinary host forms of that signal. Google includes saturation because a full host can become a user incident. Latency increases are often a leading indicator of saturation.

This morning the hosts can sit idle while a tool endpoint refuses connections, a cache returns a stale circular in a few milliseconds, a retrieval index cites a superseded document quickly, and a gateway retries and raises cost. Those failures proceed while CPU stays flat. A board that leads with CPU cannot say that a tool failed, that a cache served a superseded circular, or that one hospital's meter moved.

CPU can also rise because a batch started, a model loaded, or ordinary traffic arrived, while user-facing indicators stay inside the objective. Day 03 will need that second sentence. Today's board is the board that will later show whether chat held its latency while a batch ran. Keep CPU off the lead of the incident board. Keep saturation on the board as host context.

Traffic tells the operator how much demand arrived. A drop or a spike in hours questions after a circular change is context. Checking the content of the answer remains the hours test. A fast wrong answer is the hours incident even when traffic looks ordinary and the hosts look quiet.

### Cost as an incident signal

Each turn spends tokens. The model span carries the count. A failing tool often spends them twice, because the model called the tool, the tool failed, and a retry or a second inference ran. A shadow copy spends them again. OWASP LLM10:2025 Unbounded Consumption names denial of wallet, retry and flood consumption, and the need to monitor resource use: https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/.

Read the meter at the grain the client bills or allocates. If each hospital has a gateway row, the incident cost is the sum across hospitals. A total that drops one site hides a local retry storm. Token counts stay on the span and in the restricted record. The shared page holds a pointer to the meter. Copied costs stay off narrative pages.

A switch to a larger external model changes the rate, the residency, and the failure mode. It leaves a failed tool and a stale cache unrepaired. Cost shows consumption the host graph missed. It is a weak sole diagnosis.

### Drift of documents, hours, criteria, and clinics

Leaders use drift to mean that the answers changed. Model-monitoring literature uses drift to mean that production inputs, or the relationship between inputs and the correct output, moved. Gama and colleagues survey that classical picture: https://dl.acm.org/doi/10.1145/2523813. NIST AI RMF Measure 2.4 treats drift as production behaviour that no longer meets the assumptions of the original design: https://airc.nist.gov/airmf-resources/playbook/measure/. Manage 4.1 asks for monitoring, user feedback, appeal and override, incident response, recovery, and change management: https://airc.nist.gov/airmf-resources/playbook/manage/. The generative-AI profile adds postmortem analysis and provenance of content: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf.

For a patient-access assistant whose hours, criteria, and clinic lists live in documents, the common operating drift is narrower: the served answer no longer matches the document or the clinic fact that is in force. Weights can stay unchanged. The registered identity can stay unchanged. Classical drift monitors can stay quiet, because the input mix and the weights look ordinary. The operating check is current versus served identity, then a read of both documents. A leader's "the model drifted" sentence is a claim until that check is done.

**Document drift** is the general case. The store published a change. The index, the citation, or a cache still reflects the previous text. Week 3 Day 3 required the index to follow the change feed. Day 02 extends that habit to every store that can serve an answer without re-reading the document. For a retrieval assistant, a superseded circular is a correctness or freshness failure. The repair is the store, the index, the citation, and every cache in front of them.

**Hours drift** is document drift with a public, high-volume consequence. Clinic hours change by circular. Ramadan hours differ from the rest of the year. The case already states that the cluster will change its clinic hours. A cached hours answer that survives the circular sends people to a closed desk, or turns people away from an open one. A cache in front of hours retrieval is allowed while it dies when the circular changes.

**Criteria drift** is a mismatch between the criteria version the assistant applies and the version the rule in force requires for that case. A new referral after a criteria document has moved follows the new document, within the specialties and sites that document names. An in-flight referral keeps the version it started on, unless the cluster's own rule says otherwise. A signal that shows current and served identities is an invitation to read both documents.

**Clinic drift** is a mismatch between the clinics the assistant treats as current and the clinics actually running. A campaign can open a screening clinic. A session can be cancelled. Week 2 Day 2 already connected cancelled sessions as events. A site can be added. If the served clinic list still describes last month, booking answers and hours answers will both be wrong.

Collapsing the three operating kinds into "data drift" hides the repair for each row. Hours repair is the circular, the citation, and the cache. Criteria repair is the version bind, with the in-flight rule still binding. Clinic repair is the clinic list and the feed that updates it. Read the signal file in the lab, name each kind the file actually contains, and say what current and served mean on that row.

### Cache invalidation on document change

A cache stores the result of work so the next identical question can skip the work. For hours, the work is retrieval and citation. The value is the answer that was true when the cache was filled. A cache is a performance store. The system of record for hours is the circular in force. The cache may skip retrieval while the justifying document is still in force.

Invalidation is knowing when that stored value may no longer be served. Time-to-live is a weak substitute. A circular can change one minute after the cache was filled. A long time-to-live keeps serving the old sentence until the clock expires. A short time-to-live still has a window of staleness. RFC 9111 states the HTTP form of the same idea: freshness is a clock property; validation asks whether the stored representation is still current; invalidation removes or marks a stored response when the origin may have changed. A stored response can be fresh by clock and still be the wrong representation after the origin changed: https://www.rfc-editor.org/info/rfc9111/.

Application cache-aside is the ordinary pattern: read the cache, fall back to the primary on a miss, write the result back, and delete the key on write so the next read repopulates: https://redis.io/docs/latest/develop/use-cases/cache-aside/. Delete-on-change lets the next read consult the store. The Redis page also names cache stampede: when a popular key disappears under load, many callers hit the primary together. Emptying every cache on every event sends a burst at retrieval. Targeted invalidation is the operating repair.

When the document store already emits a change event, use event-driven invalidation. Week 3 Day 3 already taught document-changed events as the way the index follows the store. When a document-changed event names the circular that justified the hours cache, the cache drops that answer. The next hours question retrieves the circular now in force. When the event names a different document, the hours cache stays. An unrelated leaflet change should leave the hours cache in place.

Provenance makes that targeted drop possible. The cache key is often the question text. The key alone cannot say which circular justified the stored answer. The professional pattern stores the document identity on the value, and preferably the version or content identity that justified it. A reverse map from document identity to cache keys lets a change event drop only the answers that document justified. If the reply must cite the circular in force, the serving path refuses a cached value whose identity is no longer in force. Speed is evidence of a hit. Currency is a separate check.

Invalidation has to reach every store that can answer. If the application cache drops the hours and a gateway cache still holds them, the patient can still receive the old sentence. A browser or CDN copy, when one exists, belongs on the same store map. Week 4 Day 1 taught that deletion is incomplete if one store still holds the person. Cache invalidation is that habit applied to a public fact.

Two races recreate the incident after a correct invalidation. First, a slow request can miss, read the old circular, and write the stale answer back after the cache was emptied. A version check on write refuses that refill. Second, invalidation that runs before the index has followed the change feed can refill from the old index. The cache drop and the index update are one operating pair. Recovery is a fresh hours question that cites the circular now in force.

A time-to-live remains useful as a safety net for a missed event. The safety net bounds that window. The incident repair remains the change event plus document identity. The lab wires the rule the day's files name, and proves that a different document leaves the hours cache in place.

### Shadow traffic

Shadow traffic, sometimes called mirroring or dark launch, copies live requests to a candidate service. The candidate's replies are stored for comparison. The user continues to receive the production reply. Google's dark-launch note describes a copy of real traffic whose result is discarded before it returns to the user: https://cloud.google.com/blog/products/gcp/cre-life-lessons-what-is-a-dark-launch-and-what-does-it-do-for-me. Istio documents mirroring as a copy whose response is discarded: https://istio.io/latest/docs/tasks/traffic-management/mirroring/. Envoy documents the same fire-and-forget property: the primary response returns to the caller: https://www.envoyproxy.io/docs/envoy/latest/start/sandboxes/route-mirror.

A canary is a different family. Google's workbook describes a canary as a partial, time-limited deployment that real traffic receives, compared with a control: https://sre.google/workbook/canarying-releases/. A canary spends user experience to buy evidence. Shadow traffic spends none of that experience. A clinic incident morning that promotes a shadow candidate because the letters looked cleaner has left the shadow family and entered an uncompared release.

Three clinic rules keep the pattern safe. The patient reply stays the registered reply. A path that writes into the live response, including a switch when the candidate is more confident, a wait for the candidate, or a use of the candidate for one intent, has stopped being shadow traffic. The live path must not wait. Google's dark-launch note prefers an asynchronous candidate call, because waiting adds latency to the live path.

A clinic shadow path can still harm. A copied letter can leave the private zone. A candidate that books, sends, or writes has applied a mutation twice. Google's dark-launch note says diffing is nearly impossible for mutations, because the same mutation cannot sensibly be applied twice in parallel. Comparison of letters can run on copies. Side effects stay on the registered path. A copied request that contains patient data stays in the zone allowed to hold that data. A shadow path that sends the copy to the external model creates a residency incident in the name of evaluation. OWASP LLM02:2025 names sensitive disclosure in outputs and surrounding stores: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM02_SensitiveInformationDisclosure.html.

The comparison is designed before the candidate is judged: metric, slice, and match rule. A glance at a few cleaner sentences is an impression. Promotion waits until the comparison has been run and has matched. A shadow extract with no comparison field is an unfinished experiment. The registered hash stays on the serving path. Week 2 Day 4 already made the health probe report that identity. Promotion changes that identity. It waits for evidence.

Shadow traffic can continue during the incident. Comparison can run on the copy. The patient path stays registered. Promotion is a later release decision.

### Override as an operating signal

When staff or patients reject the assistant's answer and a human restates the fact, the system should stamp that override. The override rate is the share of relevant rows that carry the stamp. A rising override share on hours answers, after a circular change, is evidence that the served answer and the desk have diverged.

NIST Manage 4.1 asks for mechanisms that capture user input, appeal and override, incident response, and recovery. An override is that feedback in measurable form. The product question is whether the assistant is still trusted for that fact, and whether the cache or the citation is the reason trust moved. Compute the share from the file. Keep it in the measured record. Copied rates stay off narrative pages.

### Timeline, runbook, and postmortem as operating memory

Google's incident practice is a sequence. Prepare the process. Detect on symptoms. Declare early. Stop the bleeding. Preserve evidence. Keep one command. Keep a living record. Communicate facts. Restore service. Then write the learning record: https://sre.google/sre-book/managing-incidents/. Troubleshooting starts from a problem report that should state expected behaviour and actual behaviour: https://sre.google/sre-book/effective-troubleshooting/. The leader's sentence is that report. Containment comes first. Evidence is preserved while containment happens.

Incident command stays light on this morning. One person holds the incident record. One person changes the system. Communication stays factual. A second engineer who changes sampling, promotes a candidate, or switches models without the incident record creates a second change the timeline cannot explain: https://sre.google/workbook/incident-response/.

Three written records then follow, and they do different jobs.

The **timeline** is the screenplay. Google's example postmortem includes a timestamped timeline whose lines point at evidence, and a footnote that calls the timeline a screenplay: https://sre.google/sre-book/example-postmortem/. Each line has a time, a named timezone, and a pointer. Detection, impact over time, actions by role, failed mitigations, and recovery are visible. Opinions stay out. Personal data stays out. The clock starts from the telemetry. Failed mitigations belong on the timeline because they teach the next on-call engineer what was tried. A sampling change that left the cached sentence in place is a failed mitigation. Recording it keeps the morning honest.

The **runbook** is the next response. Google's introduction chapter says a written playbook improves time to repair compared with improvising: https://sre.google/sre-book/introduction/. Alerts should be symptom-based and actionable, with a playbook beside the alert: https://sre.google/sre-book/being-on-call/. Playbooks explain severity and impact, then debugging and mitigation, and they go stale: https://sre.google/workbook/on-call/. The course bar asks for symptom, detect, scope, impact, first checks, diagnosis, mitigations with stop conditions, escalation, recovery check, owner, and last verified date. A page that explains the zones and never says what to check first is an essay. "Looks better" fails as a recovery check because it names no observable signal. This morning the recovery check is a fresh hours question that cites the circular in force, and a status turn whose tool span succeeds.

The **postmortem** is the later learning record. Google defines it as a written record of the incident, its impact, the actions taken, the root causes, and the follow-up actions: https://sre.google/sre-book/postmortem-culture/. It is blameless. It is reviewed. It carries no end-user identifying information. Triggers are defined before the incident. Action items need an owner, a priority, and a verifiable end state: https://sre.google/workbook/postmortem-culture/. Today's student writes the timeline and the runbook. Those pages are what make a later postmortem possible.

## 8. Worked example on the parallel case

Harborlight's Tuesday incident is worked here in full. The facts are invented for the parallel case. The sites, the circular, and the morning are Harborlight's.

The engineer held the retraining request until the replay was on the table. Traces for the morning window had a parent span for the patient turn and child spans for cache lookup, retrieval, model, and tool. Several status traces showed a model span that requested the status tool, then a tool span whose status was error. A later reply span still existed on some of those traces. The fluent sentence after the failed tool was treated as a claim. The missing tool result was the fact. Hours traces showed cache hits, short durations, and a document identity that was no longer in force. Those hours spans ended unset or successful. The content disagreed with the circular now in force. That stream was recorded as implicit error. CPU on the three serving hosts stayed in its ordinary band.

The change feed showed that Harborlight had published a new seasonal hours circular that morning. The previous circular was superseded. The hours cache still held answers built from the previous circular. Callers who asked for the evening close received the stored sentence. Staff restatements of the current close were stamped as overrides. The gateway meter had rows for Marina, Oasis, and Ridge. Marina's row had risen because status retries were concentrated there. The engineer summed every site and left the figures on the meter file.

The board recorded latency of the status turns, with failed-turn duration kept apart from successful-turn duration. Errors sat on the tool spans. Tool failures were named as the status tool. Implicit hours errors sat as a second impact stream. Cost sat at each site. Traffic was drawn because Harborlight already counted turns. CPU was drawn as host saturation. The alert span stayed on the board as detection and stayed out of the latency figure.

The timeline used Harborlight's timezone and an incident identity. It recorded detection at the alert, two impact streams, and actions by role. It recorded a failed mitigation that changed model sampling and left the cached sentence in place. It recorded recovery when a fresh hours question cited the new circular and status tool spans succeeded. Each line pointed at a span or a feed event. The shared timeline carried no patient name, phone number, or letter text. The superseded hours wording stayed off the shared page.

The engineer named three drifts. Hours drift: the served evening close still followed the superseded circular. Criteria drift: a specialty criteria circular had moved, and some new referrals were still explained with the previous version, while in-flight referrals kept the version they started on. Clinic drift: a Saturday screening clinic had been added at Oasis, and the clinic list still omitted it. The three kinds stayed three rows. Current and served identities were read from the signal file. Both documents were opened.

The hours cache was wired to the change feed. When a document-changed event named the seasonal hours circular, cached hours dropped in the application cache and in the gateway cache. The next hours question retrieved the circular in force and refilled the cache with the new document identity. A later leaflet change left the hours cache in place. A refill that still carried the previous document identity was refused. Both events were tested. Recovery was a fresh hours question, checked against the circular in force.

A candidate extraction adapter had been receiving a copy of letter-extraction requests. The patient-facing reply still came from the registered adapter. The live path did not wait for the candidate. The shadow file held candidate outputs and no comparison record. Promotion was refused until the comparison ran against the pre-registered metric and matched. Shadow copies of letters with patient identifiers stayed on Harborlight's private path. The candidate was given no booking, send, or write on the live path.

The runbook opened with the symptom: hours answers disagree with the circular in force, or status turns show tool errors while the hosts look quiet. It named detect, scope, impact, first checks, diagnosis, mitigations with expected results and stop conditions, escalation, and a recovery check: a fresh hours question that cites the circular in force, and a status turn whose tool span succeeds. Owner and last verified date were on the page. Secrets and patient text stayed off the page.

The engineer refused retraining as the repair for a stale cache, refused the larger external model as the repair for a failed status tool, refused a CPU-only board, refused promotion of the shadow candidate, refused a canary of that candidate during the incident, and refused to write the superseded hours sentence into the shared timeline. The morning left the timeline, the runbook, and the board.

## 9. Judgment under client constraints

Client pressure on an incident morning arrives as speed, blame, and a preferred repair.

**Speed.** Leaders want the phones to stop. Contain a stale hours cache by stopping the cache and retrieving the circular in force. Contain a failing status tool by handing the question to a person. The morning can contain without finishing every later prevention item.

**Containment versus diagnosis.** A training job is a diagnosis project. Stopping the stale cache is containment. The phones stop when the served hours match the circular in force and failed status questions reach a person. Retraining can wait until the replay, the cache, and the tool have been read.

**Blame.** "The model drifted" locates the fault in a component nobody in the room owns. Drift of hours, criteria, and clinics locates the fault in a document, a feed, a cache, or a clinic list. Those are operable. A retraining project started on incident morning delays the repair. A blameless record still names the cache rule that failed.

**The preferred repair.** A larger external model is often offered because it is contracted and fluent. Residency still applies. Patient data stays in the private zone. Hours still belong on retrieval from the circular in force. The defect is a stored sentence that outlived its document, or a tool that failed.

**Privacy on the incident record.** The shared timeline and the runbook stay free of personal data. Restricted error detail stays in the restricted store. Prompt text, letter text, and retrieved patient content stay off the shared page. Week 4 Day 1 already required logs to drop identifiers. Traces are a store on that map.

**Clinical safety.** Wrong hours are an access harm. The assistant still leaves triage with a clinician. Emergency wording goes to a human. The incident response invents no care protocol.

**Authority.** The document owner confirms which circular is in force. A superseded circular is a historical page. A leader's wish yields to the circular in force.

**Shadow experiments during an incident.** Comparison can continue on the copy. The patient reply stays registered. A canary would spend patient experience. The morning holds both promotion and canary until a comparison has been run and matched.

**Freelancing.** A second engineer who changes sampling, promotes a candidate, or switches models without the incident record creates a second change the timeline cannot explain. Only the person changing the system makes the change. The record says what was tried, including what failed.

**Handover.** The morning is unfinished if only the author can restore the hours path. The timeline and the runbook keep the repair after the author has left. The CISO will ask whether the incident can be reconstructed without the builder. The patient representative will ask whether evening close matched the circular in force. Both answers come from the files. The lecture leaves those interview notes for the lab.

## 10. How this appears in Al-Waha, as questions

Al-Waha is the running engagement. This section uses only facts already released by this morning, and it asks.

Week 4 Day 1 left guardrails on, stale access closed, a filled privacy assessment, and deletion that clears the row, memory, the index, and the logs. Week 3 Day 3 left an index that cites an in-force document the asker may see, and left an in-flight referral on the version it started on. Hours questions stayed on retrieval. A few weeks after the four-week engagement, Ramadan begins, and the cluster will change its clinic hours. This morning the replay is open. The background says you leave with a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes. A board that only has CPU, or a cache that still serves the old hours, is unfinished.

Take these questions into the lab. What does the replay show, span by span? Which tool appears on the model span and on the tool spans? Which registered identity served the turn? Where is the first tool error, and where is the alert? What window does the note state as the objective? Which board indicators moved, and what did CPU do? Which hospitals appear on the meter, and what does a complete cost sum include? Which drift rows does the file hold, and what do current and served mean on each row? Which circular is in force for hours, and which circular does it supersede? Which event drops the cached hours, and which document changes leave that cache in place? What does the override file stamp? What does the shadow extract contain, and what does it lack? What must remain true of the patient reply while that extract exists? What will the CISO need to hear about the replay, the alert, CPU, and the dashboard? What will the patient representative need to hear about evening close and the circular?

Read timestamps, hashes, rates, costs, error detail, and the old hours sentence from the files when the lab asks you to use them. Write Al-Waha's timeline and runbook in the lab. This chapter leaves those pages unwritten.

## 11. Failure modes of weak FDE work

These failures are generic. Al-Waha's hidden trap stays unnamed.

**Accepting the opening cause.** The engineer hears that the model drifted and starts a training job. The replay stays unopened. The cache stays full. The tool stays unnamed.

**Watching only the hosts.** The board is a CPU graph. Latency, errors, tool failures, and cost are absent. The incident is declared over because the hosts look quiet.

**Counting only explicit errors.** The hours turns completed. Their span status looked successful. The board looked clean. Callers still arrived after the desk closed.

**Trusting a sampled sketch.** The dashboard sampled ordinary traffic. The failed tool traces were absent. The incident was declared smaller than the replay.

**Mixing detection into the service figure.** The alert span is averaged into latency. The objective conversation becomes unreadable.

**Counting errors without naming tools.** Nobody can say whether status, booking, retrieval, or the model itself failed.

**Dropping a site from the meter.** Cost is quoted from one hospital, or from a cluster total that omitted a row. The retry storm hides.

**Treating a cache as a source of truth.** The stored hours answer is defended because it is fast. The circular in force is treated as optional color. The cached value carries no document identity, so nobody can say which circular justified it.

**Invalidating by clock alone.** A time-to-live is offered as the repair. The circular can change inside the window.

**Invalidating everything on every event.** Every document change empties every cache. The index takes a burst, and the hours path becomes slow.

**Invalidating, then refilling from the old store.** The cache dropped. The index had not followed the feed. The next miss wrote the old sentence back. A late write-back from a request that started before the drop restored the stale answer.

**Collapsing three drifts into one.** Hours, criteria, and clinic are written as data drift. In-flight referrals are restarted. The clinic repair is forgotten.

**Promoting from shadow by taste.** A candidate looks cleaner on a handful of letters. No comparison was run. The patient reply changes.

**Letting shadow traffic change the live reply.** The candidate is used only when it agrees, or only for hours. The experiment has become production.

**Waiting for the shadow candidate.** The live path waited. Patient latency moved. The experiment had entered the request path.

**Writing a timeline from memory.** Times come from the meeting. Opinions appear as facts. A patient identifier appears because it was in the complaint.

**Writing a runbook as an architecture essay.** The page explains the zones and never says what to check first, what result to expect, or when to stop.

**Writing a postmortem that blames the caller or the on-call engineer.** The record became a defence. The cache rule stayed unwritten.

**Pasting restricted detail onto a shared page.** Error detail, hashes, rates, costs, prompt text, or letter text are copied into notes that will be forwarded.

**Leaving the author as the runbook.** The close of the incident is a request to call the person who built the cache.

## 12. Field checklist

Use this list on a client morning.

1. Open the replay before you accept a cause. Treat the leader's sentence as a problem report.
2. Read traces as trees of spans. Name the tool, the registered identity, the token count, the document identity, the cache hit or miss, and the status on the spans that carry them.
3. Separate explicit tool failure from implicit wrong content. A completed hours turn can still be an incident.
4. Build the board from latency, errors, tool failures, and cost. Draw traffic if the client already counts turns. Draw CPU as host context.
5. Keep successful-turn latency apart from failed-turn latency. Keep the alert record out of the latency figure.
6. Sum cost across every site the meter names.
7. Read the change feed and the document in force before you trust a cached answer. Treat a cache hit as untrusted until the document identity is still in force.
8. Drop the cache that was justified by the changed document, in every store that can serve it. Leave an unrelated cache in place. Refuse a refill whose document identity is no longer in force.
9. Name every drift the signals show: hours, criteria, clinic, and any other kind the file actually contains.
10. Keep in-flight cases on the rule their start requires.
11. Hold shadow traffic off the patient reply, including by waiting. Distinguish that copy path from a canary. Promote only after a comparison has been run and matched.
12. Compute override share from the stamped rows. Keep the share in the measured record, with its source.
13. Write the timeline from the spans, in a named timezone, with evidence pointers and without personal data. Record failed mitigations.
14. Write the runbook so a new engineer can detect, scope, mitigate, escalate, and check recovery.
15. Keep patient data off the external model, including on a shadow copy. Keep prompt and letter text off the shared timeline.
16. Hand emergency wording to a human. Leave urgency with a clinician.
17. Leave the client with the board, the timeline, the runbook, and a named owner.

## 13. Artifact standard

This day produces an incident timeline and a runbook. A dashboard page usually sits beside them. A later postmortem may add root cause and prevention. Today's graded pages are the timeline and the runbook. This section teaches the bar. Al-Waha's pages wait for the lab.

### Incident timeline

The timeline is a timestamped screenplay of the incident. A later reader walks it without the chat thread.

**Must contain.** Incident identity and timezone. Detection. User impact over time, including explicit tool failure and implicit wrong content when both occurred. Actions by role. Failed mitigations. Recovery and the exit criterion. Evidence pointers to spans, feed events, and the meter. For a personal-data incident, the awareness or notice time that starts the clock. Week 4 Day 1 used that privacy form. Today's form is the operating incident.

**Must not claim.** Opinions as facts. A clock that starts at "when we noticed" if the telemetry names a different point. Personal data on the shared timeline. Prompt text, letter text, or restricted error detail. Timestamps that cannot be matched to the traces. A superseded hours sentence copied onto the shared page.

**Traceability.** Timestamps match traces. A later reader can retell the incident without a chat thread. The lecture still does not print Al-Waha timestamps.

### Runbook

The runbook is a recipe someone who did not build the system can follow.

**Must contain.** The symptom that means you are in the right book. Detect. Scope. Impact. First checks. Diagnosis on observable signals. Mitigations with expected result and stop conditions. Escalation. Recovery check. Owner. Last verified date. Observable signals this morning include the board indicators, the change feed, the cache document identity, and the shadow comparison state. Recovery is a fresh hours question that cites the circular in force, and a status turn whose tool span succeeds.

**Must not claim.** An architecture essay as a runbook. Secrets on the page. "Looks better" as a recovery check. A recovery that names no observable signal.

**Traceability.** A newly onboarded engineer can follow it without the author in the room. The last verified date is present because playbooks go stale.

### Dashboard page, as the companion

The dashboard page records latency, errors, and tool failures, and it says what CPU did. Implicit wrong content belongs on the page when the hours path completed and still disagreed with the circular in force. Hashes, rates, costs, and error detail stay in the files that hold them.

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
2. Why can a completed hours turn still be an incident?
3. Why can an AI incident proceed while CPU stays flat, and why does saturation still belong on the board as host context?
4. How do latency, errors, tool failures, and implicit wrong content differ, and why does the alert stay out of the latency figure?
5. What does drift mean when the weights have stayed the same, and why can a classical drift monitor stay quiet after a circular changes?
6. Why do hours, criteria, and clinic have to be named as separate drifts?
7. When should a hours cache drop, when should it stay, and why must the cached value carry the document identity that justified it?
8. How does shadow traffic differ from a canary, and why does that difference matter in a clinic?
9. What must remain true of the patient reply while shadow traffic runs?
10. What makes a timeline auditable, what makes a runbook followable, and what job does a later postmortem add?
11. Why is retraining a weak first response to a stale cached circular?
12. Which facts on this morning's Al-Waha pages must you read from the files?

### Transfer prompt

Think of a service in your own organization that answers from a document, a price list, a timetable, or a policy that can change. Where is the answer cached, and which stores can still serve it after the application cache drops? What event, if any, drops those caches today? Does the cached value carry the document identity that justified it? If an incident happened tomorrow, which traces would you open, which indicators would you put on the board, how would you separate a failed tool from a completed wrong answer, and who could follow the runbook if you were not in the room? Write a private note. Use your organization's names. Mark any figure you do not hold as unknown.

### Further reading

Public sources, summarized. They are background for the ideas. Al-Waha evidence lives in the day's files. Read the primary pages. Course laws stay fictional.

- Google, *Site Reliability Engineering*, service level objectives. Separate indicator, objective, and promise. https://sre.google/sre-book/service-level-objectives/
- Google, *Site Reliability Engineering*, monitoring distributed systems. Four golden signals, implicit errors, successful versus failed latency, symptom versus cause. https://sre.google/sre-book/monitoring-distributed-systems/
- Google, *The Site Reliability Workbook*, implementing SLOs. An indicator as good events over total events. Error budget as the remainder. https://sre.google/workbook/implementing-slos/
- Google, *Site Reliability Engineering*, postmortem culture, and the example postmortem. Blameless record. Timeline as screenplay. https://sre.google/sre-book/postmortem-culture/ and https://sre.google/sre-book/example-postmortem/
- Google, *Site Reliability Engineering*, being on-call, and the introduction chapter on playbooks. Symptom-based alerts. A written procedure beside the alert. https://sre.google/sre-book/being-on-call/ and https://sre.google/sre-book/introduction/
- Google, *Site Reliability Engineering*, managing incidents and effective troubleshooting. Declare early. Stop the bleeding. Preserve evidence. https://sre.google/sre-book/managing-incidents/ and https://sre.google/sre-book/effective-troubleshooting/
- OpenTelemetry traces and sampling. Trace as a tree of spans. Head sampling can miss error traces. Tail sampling can keep them. https://opentelemetry.io/docs/concepts/signals/traces/ and https://opentelemetry.io/docs/concepts/sampling/
- OpenTelemetry recording errors and span status. Failed operations set Error and `error.type`. Unset is a completed operation with no recorded error. https://opentelemetry.io/docs/specs/semconv/general/recording-errors/ and https://opentelemetry.io/docs/specs/otel/trace/api/
- OpenTelemetry generative-AI conventions. Development stability. The conventions moved to a dedicated repository. Default capture is metadata. https://github.com/open-telemetry/semantic-conventions-genai and https://opentelemetry.io/blog/2026/genai-observability/
- NIST AI Risk Management Framework, Measure and Manage playbooks. Post-deployment monitoring, appeal and override, incident response, recovery. https://airc.nist.gov/airmf-resources/playbook/measure/ and https://airc.nist.gov/airmf-resources/playbook/manage/
- Anthropic, *Building effective agents*, and *Demystifying evals for AI agents*. Ground truth from tool results. Read the traces. https://www.anthropic.com/research/building-effective-agents and https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- OWASP Top 10 for LLM Applications 2025, sensitive information disclosure and unbounded consumption. https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM02_SensitiveInformationDisclosure.html and https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/
- RFC 9111 HTTP caching, and Redis cache-aside. Freshness, validation, invalidation. Delete on write. Stampede when a popular key disappears. https://www.rfc-editor.org/info/rfc9111/ and https://redis.io/docs/latest/develop/use-cases/cache-aside/
- Google CRE dark launch, and the SRE workbook chapter on canarying releases. Shadow copies and discards. A canary serves some users. https://cloud.google.com/blog/products/gcp/cre-life-lessons-what-is-a-dark-launch-and-what-does-it-do-for-me and https://sre.google/workbook/canarying-releases/
- Istio traffic mirroring. The copy is out of band. The mirrored response is discarded. https://istio.io/latest/docs/tasks/traffic-management/mirroring/
- Palantir, Dev versus Delta. Embed, build against the client's systems, leave something the client can run. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87
- The course frameworks page, especially incident reconstruction from telemetry, and the artifact catalog entries for the timeline and the runbook.

The next morning turns to serving a surge. Today's board will show whether chat held its latency while a batch ran.
