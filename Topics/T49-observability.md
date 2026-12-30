# T49 — Observability for AI systems

This topic is about **seeing latency, errors, tool failures, cost, and drift on an AI path**. The decision it trains is: what the board must show, why a CPU line is not an AI incident board, and what evidence would let an operator reconstruct a bad-answer ticket without the builder.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Observability** is the ability to reconstruct what happened from the signals a system emits. Three signals carry most of that reconstruction. A **trace** is the record of one request as it moves through retrieval, a model call, and tools. A **span** is one timed step inside that trace. A **metric** is a counted or timed quantity over a window: latency, error rate, tool-failure count, tokens, cost. A **log** is a discrete event line. Together they let an operator answer what the user saw, which dependency failed, which artifact was live, and what the path cost.

An AI board is a user-facing board. It shows the experience of the desk: how long a turn took, whether the turn completed, whether a tool failed, whether a citation was present, whether a cache served a stale document, how many tokens the turn spent, and whether a slice of traffic has drifted. Host CPU, memory, and disk remain useful context. They do not report a fluent wrong answer.

The decision this topic trains has four parts.

1. **What to do.** Trace the request. Join traces, metrics, and logs on a request identifier. Count tool failures. Count tokens and cost. Watch the drift slices the client actually uses: hours, criteria, clinic, district, language, or the client's equivalent. Invalidate a cache when the justifying document changes. Capture metadata by default. Keep shadow traffic off the user reply. Reconstruct an incident from telemetry before naming a cause.
2. **What to refuse.** A CPU-only board. A completed turn treated as a correct turn. A tool error hidden behind a fluent sentence. Prompt text in a public log. A cache with no invalidation tied to document change. A shadow candidate whose output replaces the live reply. A diagnosis of "the model drifted" before the replay is opened.
3. **What evidence would change the decision.** A trace that shows a failed tool span. A cache hit whose justifying document is no longer in force. A cost line that rose on one site while the cluster total looked ordinary. A client ruling that allows a redacted prompt sample. A drift slice that fails while the average holds.
4. **What weak work looks like.** A host board treated as the incident board. A bad-answer ticket closed because CPU was quiet. A cache dropped by hand with no feed. A log store that retained the user's letter.

[T48](T48-deployment-release.md) named the artifact, the hash, and the probe. This topic asks what the live path must emit so that a later operator can see a break the probe never named.

## 2. Why an FDE needs it

A forward deployed engineer leaves a system the client can run. After go-live, the builder is still in the room, so memory feels sufficient. The client hears that the model drifted and funds the repair the builder names. If the builder names the model, the client buys a heavier model. If the builder names the cache, the feed, and the tool, the client can operate the system after the builder leaves.

An AI assistant fails in ways a host board cannot see. A tool can error while the process stays idle. A cache can serve yesterday's circular at low latency. A completed turn can still be wrong. Cost can rise at one site while the cluster total looks ordinary. A fluent failure leaves no CPU spike. Without a trace, a bad-answer ticket is unsolvable.

Google's site-reliability practice treats a **service level indicator** (SLI) as a quantitative measure of a service, and a **service level objective** (SLO) as a target for that indicator. See https://sre.google/sre-book/service-level-objectives/. For an AI desk the indicators that matter are user-facing: latency of the turn, error rate including implicit errors, tool-failure rate, citation presence where a citation is required, and cost per completed task. CPU is a host indicator. It is not the desk's indicator.

Privacy rules often forbid logging prompt text. The FDE still has to reconstruct the incident. Metadata, tool names, hashes, document identifiers, cache keys, and span status can carry that reconstruction when the client allows them. The client's ruling decides how much more may be captured.

Week 4 asks the cohort to reconstruct an incident and then to hold a live desk. Both mornings need a board that already records user-facing latency, keeps CPU as host context, and treats a fast wrong answer as an incident even when the hosts look quiet. The day's chapters carry that day's procedure. This topic carries the transferable observability decision.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define observability, trace, span, metric, log, SLI, SLO, implicit error, drift, and shadow traffic, and state what the board must show, what to refuse, and what evidence would change a diagnosis.
2. Join traces, metrics, and logs on one request identifier.
3. Place spans for retrieval, model, cache, and tools, and read a failed tool span even when the turn completed.
4. Count tool failures, tokens, and cost, and split those counts by load, site, and path.
5. Name the drift slices the client uses, and refuse an average that hides a broken slice.
6. Tie cache invalidation to document change, and treat a stale cache hit as an incident.
7. Apply a default of metadata capture, and escalate when a reconstruction needs more than the client allows.
8. Keep shadow traffic from changing the user reply, and refuse a promotion that has no comparison record.
9. Reconstruct an incident timeline from telemetry: start, detection, change, action, recovery.
10. Write a dashboard note and an incident timeline a later reader can follow without the author.

## 4. Prerequisites

Read these topics first.

- [T48 — Deployment, serving, and release](T48-deployment-release.md). The live path has a named hash, a probe, and a service version. Observability stamps those identities onto traces and metrics. A board that cannot name the live hash cannot reconstruct a lookalike or a rollback.
- [T35 — Tools, workflows, and agents](T35-tools-workflows-agents.md). A tool result is a fact the path depends on. A fluent sentence after a failed tool is an implicit error. This topic counts that failure.

Helpful neighbors: [T32](T32-rag.md) for retrieval and citation; [T33](T33-permission-aware-retrieval.md) for who may see a span; [T40](T40-events-idempotency.md) for the document-change feed; [T45](T45-llm-evaluation.md) for scored quality beside live telemetry; [T51](T51-cost-capacity.md) for cost and quota; [T52](T52-incidents-runbooks.md) for the runbook that follows the timeline; [T54](T54-privacy-deletion.md) for logs as a store that deletion must clear.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold nine objects. They answer different questions.

The **request** is one user or desk turn. One request, one trace. A batch job is a request of a different kind. Chat and batch share a pool and still need separate traces.

The **trace** is the tree of spans for that request. OpenTelemetry describes traces as the path of a request through a system. See https://opentelemetry.io/docs/concepts/signals/traces/. A missing span is a missing fact.

The **span** is one step: receive, retrieve, cache lookup, model call, tool call, cite, reply. Each span has a name, a start, a duration, a status, and attributes. A tool span that ends in error is a fact even if a later model span writes a fluent paragraph.

The **metric** is a windowed number. Latency percentiles, error counts, tool-failure counts, cache-hit counts, token counts, and cost belong here. A metric without a split by path hides the desk behind the batch.

The **log** is a line. It carries the request identifier so an operator can join it to the trace. It carries no secret and, by default, no prompt text.

The **SLI** is the user-facing measure. The **SLO** is the target the operators watch. An **error budget** is the allowed miss against that target over a window. This topic invents no availability figure. The client's target, when it exists, is in force.

The **cache** is a store of a previous answer or a previous retrieval. A cache hit is fast. A cache hit whose justifying document is no longer in force is a stale answer. Invalidation is tied to the document-change feed.

The **drift slice** is a named partition of traffic: hours questions, one site, one language, one document family. Drift is a change in the distribution or the quality of that slice. A model-weight change is one possible cause. A stale cache, a skipped feed, and a changed circular are other causes.

The **shadow** is a candidate path that receives a copy of traffic and does not change the user reply. Shadow outputs belong in a comparison record. A shadow file with candidate outputs and no comparison is not evidence for promotion.

The chain runs from a request identifier, through spans, to a board that shows latency, errors, tool failures, cost, cache freshness, and drift slices, to a timeline an operator can write. A CPU line sits beside that chain as host context.

## 6. Decision rules

**Trace the request.** Every desk turn carries a request identifier. Retrieval, cache, model, and tools appear as spans. An operator who cannot open the trace cannot reconstruct the ticket.

**Join the three signals.** Metrics show that something moved. Traces show which request. Logs show the discrete event. The request identifier joins them. A log line with no identifier is a stranded fact.

**Count tool failures.** A tool that errors, times out, or returns an empty required field is a failure. Count it even when the turn completed. A fluent reply after a failed status tool is an implicit error: a completed turn whose content is wrong.

**Count tokens and cost.** Record input tokens, output tokens, and cost per completed task, split by path and by site. A cluster total that looks ordinary can hide one site that doubled. Today's price is the price. [T51](T51-cost-capacity.md) carries the estimate and the budget.

**Watch drift on named slices.** Hours, criteria, clinic, district, language, or the client's equivalent. An average score can hide a broken path. Name the slice before the incident, not after.

**Invalidate the cache when the document changes.** A circular, a leaflet, or a criteria note that is no longer in force drops the cache entries that cited it. A cache with a time-to-live and no feed can still serve yesterday after this morning's publication.

**Default GenAI capture is metadata unless the client allows more.** Request identifier, path, tool names, span status, hashes, document identifiers, token counts, and latency. Prompt text, retrieved letters, and tool payloads stay out of the default log. A client ruling can allow a redacted sample. The ruling is written.

**Keep identifiers and secrets off the line.** A permitted operations log still must not become a second copy of a private field. [T54](T54-privacy-deletion.md) treats logs as a store.

**Shadow traffic must not change the user reply.** The live path answers the user. The candidate writes to a comparison record. A promotion needs that comparison. A cleaner-looking sample is not a comparison.

**Reconstruct before naming a cause.** Open the replay. Name start, detection, change, action, and recovery from telemetry. "Retrain the model" is a proposed repair. It is not a reconstruction.

**CPU stays on the board as host context.** A quiet CPU does not close a bad-answer ticket. A busy CPU does not by itself name the user-facing failure.

## 7. Foundations at working depth

Public pages are summarized. Product names date quickly. Confirm the client's stack.

### 7.1 Traces, metrics, and logs

OpenTelemetry is a vendor-neutral standard for traces, metrics, and logs. See https://opentelemetry.io/docs/what-is-opentelemetry/. A **tracer** creates spans. A **meter** records metrics. A **logger** emits log records. A **collector** receives, processes, and exports those signals. The FDE does not need to sell a vendor. The FDE needs the three signals, a join key, and a place the operator can query them.

A useful trace for an AI desk names at least these spans: receive, authorize, retrieve or look up, cache, model, each tool, cite, reply. Attributes include service name, service version, deployment environment, model hash, document identifier, tool name, cache hit or miss, token counts, and span status. OpenTelemetry resource attributes for service and environment are the release identity [T48](T48-deployment-release.md) already stamped. See https://opentelemetry.io/docs/specs/semconv/resource/.

Metrics that belong on the desk board include request rate, latency percentiles, explicit error rate, implicit-error rate where it can be measured, tool-failure rate, cache-hit rate, stale-hit count, token rate, and cost. Host metrics sit on a neighbouring panel.

Logs that belong on the path include start, refusal, tool failure, cache invalidation, hash loaded, and escalation. Debug logs that print the letter are a privacy defect.

### 7.2 SLI, SLO, and the AI desk

Google SRE defines an SLI as a carefully defined quantitative measure of some aspect of the level of service, and an SLO as a target value or range for that SLI. See https://sre.google/sre-book/service-level-objectives/. Typical web SLIs are availability and latency. An AI desk adds indicators the web list does not carry.

| Indicator | What it measures | What a weak board substitutes |
| --- | --- | --- |
| Turn latency | Time from desk ask to desk reply | Host CPU |
| Explicit error | Timeout, 5xx, refused path | Process restart count |
| Implicit error | Completed turn whose content is wrong | "The model seemed fine" |
| Tool failure | Tool span error, timeout, or empty required field | Model error rate alone |
| Citation presence | Required citation present and in force | Retrieval attempted |
| Cache freshness | Hit whose justifying document is still in force | Cache hit rate alone |
| Cost per completed task | Tokens and price for a finished desk task | Monthly invoice total |
| Drift slice | Quality or distribution on a named partition | Cluster average |

An SLO is a target the operators watch. This topic invents no target number. The client's target, when it exists, is in force. An error budget is the allowed miss. Spending the budget is an operating fact. It is not a reason to hide a slice.

Implicit error is harder to meter live. Evaluation sets, citation checks, override rate, and sampled review carry it. [T45](T45-llm-evaluation.md) carries scored quality. Live telemetry still records the signals that make a later sample reconstructable: citation identifier, document status, cache key, tool result presence.

### 7.3 Tool failures and fluent replies

A tool is one action the application may call. A tool result beats a fluent sentence. When a status tool fails, the honest path refuses, retries under a budget, or degrades as the design named. A model that fills the gap with a plausible status has produced an implicit error.

The board counts tool-failure rate by tool name. The trace shows the failed span. The log names the tool and the request identifier. The runbook says what the desk still sees. [T50](T50-reliability-failover.md) carries degrade. [T52](T52-incidents-runbooks.md) carries the operator steps.

Override rate is a neighbouring signal. When a human reviewer changes the assistant's proposal, the override is a fact about the path. A rising override rate on one slice is a drift signal. It is not, by itself, a model diagnosis.

### 7.4 Cost and tokens

Token counts are serving facts. Input tokens, output tokens, and cached-prefix tokens, where the platform reports them, belong on the trace and on the cost metric. Cost is tokens times today's price, plus any reserved capacity the finance sheet names. A design priced at yesterday's rate is unfinished. [T51](T51-cost-capacity.md) carries the estimate, the reserve, and the rent-versus-buy date.

Split cost by path. Chat, batch, retrieval embedding, and shadow each spend. A campaign batch that starves chat may also move the cost line. The board that shows only a monthly total cannot say which path spent.

### 7.5 Cache, feed, and freshness

A cache sits in front of retrieval or in front of a completed answer so a repeated question can return quickly while the justifying document remains current. Two duties follow.

**Hit with freshness.** A hit is useful when the justifying document is still in force. The cache entry stores the document identifier and the version or publication time the answer cited.

**Invalidation on change.** When the document store publishes a change, the feed names the document. The cache drops entries that cited that document. A time-to-live is a backstop. It is not the invalidation rule. A circular published at 08:00 with a twenty-four-hour time-to-live can serve yesterday until tomorrow.

[T32](T32-rag.md) already required the index to follow the store. The cache is a second derived store. A skipped feed leaves both the index and the cache speaking for yesterday.

### 7.6 Drift

**Drift** is a change that makes yesterday's operating picture a poor guide to today. Several kinds appear on an AI desk.

**Document drift.** The store published a new circular. The path still cites the previous one.

**Population drift.** The questions arriving this week differ from the questions the evaluation set held: a new campaign, a new language mix, a new site.

**Quality drift.** A named slice fails a gate the average still clears.

**Cost drift.** Tokens per turn rise because prompts grew, retries multiplied, or a cache stopped hitting.

**Tool drift.** A partner's error rate rose. The model did not change.

The board names the slices. The reconstruction asks which kind moved. "The model drifted" is a claim until the replay supports it.

### 7.7 Capture, privacy, and retention

Default GenAI capture is metadata unless the client allows more. The reason is operational and protective. Prompt text often holds personal data. A public log store, a vendor telemetry export, and a coding-assistant paste are copies. [T43](T43-hybrid-environments.md) maps every copy. [T54](T54-privacy-deletion.md) requires deletion to clear logs.

When a reconstruction cannot proceed on metadata, the FDE asks the privacy owner for a bounded sample: redacted, time-boxed, purpose-named, and stored in the allowed zone. The ask is a request. The ruling is a fact when it is written.

Retention of telemetry is a named period. A trace store that keeps letters forever is a second archive. A trace store that drops traces after one hour cannot reconstruct yesterday's ticket. The client's rule names the period.

### 7.8 Shadow traffic

Shadow traffic sends a copy of a request to a candidate path. The user still receives the live reply. The candidate output is stored for comparison. Three rules keep shadow honest.

The live reply stays live. A misconfigured shadow that writes to the user path is a release defect.

The comparison record names the live hash, the candidate hash, the request identifier, and the scored difference. A folder of candidate replies with no live pair is not a comparison.

Shadow spends capacity and cost. [T51](T51-cost-capacity.md) counts that spend. A shadow that starves the live desk is a capacity defect.

### 7.9 Reconstructing an incident

Reconstruction is a timeline from telemetry, not a story from memory.

1. **Start.** When the user-facing indicator left its ordinary band, or when the first bad-answer ticket arrived.
2. **Detection.** When an operator or a board saw it. Detection lag is a fact.
3. **Change.** Which release, feed, cache, partner, or quota moved near the start.
4. **Action.** What was done: drop cache, roll back hash, open breaker, page owner.
5. **Recovery.** When the indicator returned, and which smoke confirmed it.

The timeline cites request identifiers, span names, hashes, and document identifiers. It does not paste prompt text unless the privacy ruling allowed that sample. [T52](T52-incidents-runbooks.md) turns the timeline into a runbook.

### 7.10 Neighboring topics

[T48](T48-deployment-release.md) stamps the live identity. [T35](T35-tools-workflows-agents.md) names tools. [T32](T32-rag.md) names retrieval and citation. [T45](T45-llm-evaluation.md) names scored quality. [T51](T51-cost-capacity.md) names cost and quota. [T52](T52-incidents-runbooks.md) names the runbook. [T54](T54-privacy-deletion.md) names logs as a store. This topic supplies the board those later decisions read.

## 8. Worked example on a parallel case

**Mina Port Authority** is an invented port operator. Truck desks ask a waiting-time assistant when a gate opens, which lane is in use, and how long the current queue is. Gate hours live in a circular in the authority's document store. The assistant retrieves the circular that is in force, cites it, and answers from that citation. A cache sits in front of that retrieval so a repeated hours question can return quickly while the justifying circular remains current. Queue length is a tool read from the yard system of record. The facts below are invented for Mina.

### 8.1 Claims, requests, and facts

The operations lead said, "The assistant is telling drivers the evening gate is still open. Drivers are arriving after the gate has closed. The model has drifted. Retrain it, or switch to the larger external model this afternoon." Those sentences are claims. They name a hoped-for cause and a hoped-for repair.

The host board showed CPU on the serving machines. That line was flat. Once seen, the flat line becomes a fact about hosts. It does not become a fact about hours.

The FDE asked for the morning's serving telemetry, the document-change feed, and the cache that sat in front of hours answers. That ask is a request.

### 8.2 What the board showed

The latency line had moved on the queue-status path. A cluster of spans that named the yard-queue tool had ended in error. Some of those status turns still produced a fluent reply after the tool span failed. The reply sounded like a queue length. The tool result was the fact, and the fact was missing. That is an implicit error.

The hours path had stayed fast, because it was answering from a stored sentence. Those hours turns completed. Their span status was unset or marked successful. Drivers received a fluent answer that cited nothing the desk still recognised. The stored sentence still described the previous circular. A later circular had already been published. Drivers who asked when the evening gate closed received the previous evening close. The gate had already closed under the circular now in force.

CPU stayed quiet. A CPU-only board would have missed both incidents.

### 8.3 Reconstruction

The FDE opened the replay before accepting a cause. Retraining was refused. The fact that had gone stale was a document, and the store that had kept serving it was a cache. The feed showed the new circular. The cache showed hits on the previous document identifier. The hours traces showed cache hits and no retrieval span after the publication time.

A second engineer proposed promoting a candidate extraction adapter that had been running on shadow traffic, because its replies looked cleaner on a sample of gate notices. The shadow file held candidate outputs and no comparison record. The live driver reply was still supposed to come from the registered adapter. Promotion was refused.

A third colleague changed the model's sampling settings, hoping a more conservative decode would stop the stale hours. The cached sentence stayed in place. Drivers continued to hear the previous close. The sampling change was recorded as an unrelated action.

The timeline named start as the first driver ticket after the new circular's publication, detection as the operations lead's call, change as the circular publication with no cache drop, action as drop the hours cache and confirm the citation, and recovery as a smoke that asked the evening-close question and received the circular now in force.

### 8.4 Capture and privacy

The authority's privacy note allowed metadata: request identifier, path, tool name, document identifier, cache key, hash, token counts. Prompt text and driver identifiers stayed off the default log. The reconstruction used document identifiers and cache keys. A later sample of redacted questions waited for a written ruling. The public model remained limited to public leaflets. Queue and driver fields stayed in the private zone.

### 8.5 Board after the incident

The dashboard note added four panels the morning had lacked: tool-failure rate by tool name, cache freshness against the feed, hours-slice citation presence, and cost split by chat and batch. CPU remained as host context. The runbook, written in [T52](T52-incidents-runbooks.md) form, said drop the cache on document change, confirm the citation, and page the named owner.

## 9. Judgment under client constraints

"The model drifted." "CPU is fine." "Log the full prompt so we can debug." Each sentence is a claim or a wish. The telemetry, the feed, the privacy ruling, and the register bind.

**Quiet hosts.** A fluent failure leaves no CPU spike. Keep the host panel. Do not let it close the ticket.

**Missing traces.** If the path emits no request identifier, the first repair is instrumentation, not a heavier model. A reconstruction from memory is a story.

**Privacy forbids prompt text.** Reconstruct from metadata. Ask for a bounded sample when metadata cannot finish the job. Do not paste letters into a public log to make the ticket easier.

**No night rota.** A board nobody watches after hours is a detection gap. Write the gap as an open risk. [T52](T52-incidents-runbooks.md) carries ownership.

**Shadow enthusiasm.** A candidate that "looks better" on a sample is a claim. Require the comparison record. Keep the user reply on the live hash.

**Vendor telemetry.** A model vendor's dashboard can show vendor-side latency. It does not show the client's tool failures, cache, or zone. Map vendor export as a copy on the residency map.

**Healthcare clients.** When the client is a clinic or a public health body, a clinician assigns urgency, and an assistant hands emergency wording to a human. The assistant does not triage. Telemetry may show that a handoff occurred. It does not become a care protocol. This worked case is a port so the board can be worked in full. Course laws stay fictional. Nothing here is legal advice.

Refuse a diagnosis that skips the replay. Refuse a CPU-only close. Refuse prompt text in a public log. Refuse a shadow promotion with no comparison. Refuse a cache with no invalidation tied to document change.

## 10. Where this appears in an FDE engagement

Observability appears as soon as a path must be operated, and again when a ticket cannot be solved from memory.

**Discovery.** Ask which boards already exist, which identifiers the desk uses, which privacy rule governs logs, and which document feed the store already publishes. "We have monitoring" is a claim.

**Scoping.** Name the SLIs, the slices, the capture default, and the non-goal of logging prompt text unless a ruling allows a sample.

**Build.** Stamp request identifiers, spans, hashes, and tool names. Keep secrets and identifiers off the line.

**Deploy.** Confirm the release emits service version and hash. Confirm the board can see the new path.

**Incident.** Reconstruct from telemetry. Drop a stale cache. Count the tool failure. Write the timeline.

**Surge.** Split chat and batch on the board so a later capacity morning can see whether the live desk held. [T51](T51-cost-capacity.md) carries the reserve.

**Handover.** An on-call engineer can open a trace, read the board, and follow the timeline without the builder.

**Reuse.** Span names, capture default, and dashboard note are field patterns. The next engagement starts with the questions, then fills in the client's nouns.

On the running rehearsal, the same questions appear when a bad-answer ticket arrives. The day's files hold the client's facts. This topic answers none of those questions.

## 11. Failure modes

**The CPU-only board.** Hosts look quiet. Drivers hear yesterday's hours. The ticket is closed as "no incident."

**The completed-turn success.** Span status is successful. The tool failed. The reply invented a queue length.

**The missing tool count.** Model errors are counted. Tool timeouts are not. The desk's real failure stays unnamed.

**The stale cache.** A circular changed. The cache kept the previous sentence. Latency looked excellent.

**The time-to-live as the only rule.** Invalidation waits for expiry. The morning after publication still serves yesterday.

**The skipped feed.** The index and the cache both speak for a snapshot. Freshness is luck.

**The prompt in the public log.** Debug capture retained the letter. The log store is now a second copy of a private field.

**The identifier on the line.** A driver or applicant identifier appears in a permitted operations log. Deletion and privacy both fail.

**The unjoined signals.** Metrics moved. Logs exist. No request identifier joins them. Reconstruction becomes a search.

**The average that hides a slice.** Cluster latency holds. One site's hours path is stale. The average closes the review.

**The shadow that answered the user.** A candidate path wrote the live reply. The register no longer describes what drivers saw.

**The shadow with no comparison.** Candidate outputs sit in a folder. Promotion is proposed from appearance.

**The retrain-first repair.** The model is blamed. The cache is untouched. The stale sentence continues.

**The sampling-settings repair.** Decode changed. The cached sentence stayed. The incident continued.

**The vendor dashboard as the board.** Vendor latency is visible. Client tools, cache, and zone are not.

**The retention mismatch.** Traces drop before the ticket is opened, or letters remain after the deletion rule required them gone.

A weak engineer treats a quiet CPU as health. A careful engineer opens the trace, counts the tool failure, checks the cache against the feed, and writes the timeline.

## 12. Field checklist

1. Confirm every desk turn carries a request identifier.
2. Confirm traces include retrieval or lookup, cache, model, and each tool.
3. Confirm metrics and logs join to the same identifier.
4. Confirm the board shows turn latency, explicit errors, and tool-failure rate by tool name.
5. Confirm implicit errors have a live or sampled path: citation presence, override rate, or review.
6. Confirm tokens and cost are counted and split by path and site.
7. Confirm today's price is the price on the cost panel.
8. Name the drift slices the client uses, and confirm the board can split them.
9. Confirm cache entries store the justifying document identifier and version.
10. Confirm a document-change event drops the matching cache entries.
11. Confirm default capture is metadata, and that prompt text stays off the public log.
12. Confirm secrets and client identifiers stay off the line.
13. Confirm shadow traffic cannot change the user reply.
14. Confirm a shadow comparison record exists before any promotion talk.
15. Confirm the live hash and service version appear on traces.
16. Confirm CPU and host metrics sit as context, not as the incident board.
17. Confirm retention of telemetry matches the client's rule.
18. Write a dashboard note: panels, slices, capture default, owner.
19. Reconstruct one recent ticket as a timeline from telemetry.
20. Record known limits: a missing implicit-error meter, a feed the store does not yet publish, a night rota the client does not have.

## 13. Artifact or evidence

Produce two artifacts a later reader can act from.

**Dashboard note.**

- **Purpose.** Name the desk, the users, and the paths: chat, batch, retrieval, tools.
- **SLIs.** Name latency, errors, tool failures, citation presence, cache freshness, cost, and the drift slices.
- **Panels.** Name each panel, the split, and the host-context panels.
- **Capture.** Name the metadata default, the privacy ruling, and any allowed sample.
- **Join.** Name the request identifier and the store the operator queries.
- **Owner.** Name who watches the board, and the gap if no night rota exists.
- **Known limits.**

**Incident timeline.**

- **Impact.** What the user saw.
- **Start, detection, change, action, recovery.** Each with a time and a telemetry pointer.
- **Hashes and documents.** Live hash, document identifier, cache key.
- **Refused repairs.** Retrain, shadow promotion, sampling change, or other actions that did not match the reconstruction.
- **Follow-up.** Runbook line, board change, open risk.

Supporting evidence includes a sample trace with identifiers redacted as the rule requires, a feed event, and a cache listing. A quiet CPU line is supporting color. The artifacts stand on the join, the slices, and the timeline.

## 14. Course lookup

Open this topic when a morning uses traces, boards, tool failures, cost, drift, cache freshness, or incident reconstruction.

| Day | Why this topic is on the map |
| --- | --- |
| Week 4 Day 02 | The morning asks the cohort to reconstruct an incident from telemetry and to keep cached answers honest. The day's chapters carry that day's procedure. This topic carries the transferable board: traces, tool failures, cost, drift, capture default, and a timeline. |

The [course map](course-map.md) lists the other topics that morning typically needs. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need the floor should open [T48](T48-deployment-release.md) and [T35](T35-tools-workflows-agents.md). Later operations reading is [T51](T51-cost-capacity.md) and [T52](T52-incidents-runbooks.md).

## 15. Review, transfer, and further reading

### Review questions

1. Why is a quiet CPU line insufficient to close a bad-answer ticket?
2. A status turn completed with a fluent reply after the tool span failed. Which indicator moved, and which indicator stayed quiet?
3. What must a cache entry store so that a later circular can drop it?
4. Why is a time-to-live an incomplete invalidation rule?
5. Default capture is metadata. Which fields still let you reconstruct a stale-hours incident?
6. A shadow candidate looks cleaner on a sample. Which record is missing before promotion talk?
7. Cost rose on one site while the cluster total looked ordinary. Which split was missing?
8. Name start, detection, change, action, and recovery for a stale-cache incident.
9. A privacy rule forbids prompt text in logs. How do you reconstruct, and when do you escalate?
10. Which evidence would change a diagnosis of "the model drifted"?

### Transfer prompt

Invent a municipal permit desk whose published office hours live in a circular, with a cache in front of hours answers and a status tool that reads the permit store. Write a dashboard note and a short incident timeline from section 13 for a morning when the circular changed and the cache did not drop. Keep applicant identifiers off the default log. Use a fresh case. Complete the artifacts from this topic, and leave the course lab closed.

### Further reading

- OpenTelemetry. https://opentelemetry.io/docs/what-is-opentelemetry/
- OpenTelemetry traces. https://opentelemetry.io/docs/concepts/signals/traces/
- OpenTelemetry resource semantic conventions. https://opentelemetry.io/docs/specs/semconv/resource/
- Google SRE, service level objectives. https://sre.google/sre-book/service-level-objectives/
- Google SRE, monitoring distributed systems. https://sre.google/sre-book/monitoring-distributed-systems/
- Google SRE workbook, implementing SLOs. https://sre.google/workbook/implementing-slos/
- Course anchors: [T48](T48-deployment-release.md), [T35](T35-tools-workflows-agents.md), [T32](T32-rag.md), [T51](T51-cost-capacity.md), [T52](T52-incidents-runbooks.md), [T54](T54-privacy-deletion.md)

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** What the board must show. CPU is not the incident board.
2. **Three signals.** Trace, metric, log. One request identifier joins them.
3. **Spans.** Retrieval, cache, model, tools. A failed tool is a fact.
4. **Implicit error.** A completed turn can still be wrong.
5. **Cost and tokens.** Split by path and site. Today's price.
6. **Drift slices.** Hours, site, language, or the client's equivalent.
7. **Cache and feed.** Invalidate on document change. Time-to-live is a backstop.
8. **Capture default.** Metadata unless the client allows more.
9. **Shadow.** Live reply stays live. Comparison record before promotion.
10. **Mina Port Authority.** Quiet CPU. Stale hours cache. Tool failure hidden by a fluent reply.
11. **Timeline.** Start, detection, change, action, recovery.
12. **Failure modes.** CPU-only board, stale cache, prompt in the log, retrain-first.
13. **Artifact.** Dashboard note and incident timeline.
14. **Neighbors.** T48 identity. T52 runbook. T51 cost. T54 logs as a store.
