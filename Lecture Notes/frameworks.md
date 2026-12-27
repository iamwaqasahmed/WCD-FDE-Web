# Frameworks

These are the decision frames the chapters teach once and then reuse. A frame is a habit of judgment, not a template to paste into a lab file.

## Claim, request, fact

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold.

A confident sentence stays a claim until evidence supports it. A leader's wish does not override a document that is in force. Two documents that disagree stay as two accounts until someone with authority settles them. Mark every number as said, counted, or measured.

Use this frame in interviews, approach memos, readouts, and proposals.

## In-force document beats a wish

A document is **in force** when its status, dates, and site make it the rule today. A draft is not in force. A superseded circular is not a citation. An in-flight piece of work keeps the criteria version it started on, unless the cluster's own rule says otherwise.

Following a leader's wish against a rule in force is a failed design.

## Clinical urgency stays with a clinician

**Triage** is sorting how urgent a problem is. A clinician does this. The assistant does not. A **red-flag phrase** is wording the assistant must hand to a human. The assistant does not grade urgency, diagnose, or advise on care.

This is an engineering constraint and a safety constraint. It is not a prompt preference.

## Zone and residency

A **zone** is one of the three places a system can run: hospital data centers, the private cloud, or the public-cloud model. **Residency** is where a field is allowed to be stored and processed.

Patient identifiers and other PHI stay in the private zone. The external model is for content the cluster has classed as public. Logs, traces, embeddings, backups, and vendor telemetry are part of the residency map. The prompt is not the only copy.

## Smallest approach that can work

Name the decision, the system of record, and the harm of a wrong answer. Then try the cheapest family that can clear a measured gate:

1. If a person already owns the decision, the work is blocked.
2. If the fact is in a table, start with a query, a rule, or a workflow.
3. If the job is a future count, start with a seasonal baseline.
4. If the job is a named field in text, start with extraction.
5. If the job is a score from labeled columns, use classical machine learning on a leakage-safe split.
6. If the answer is a document that can change, retrieve and cite.
7. If the fact lives in a live system, call a tool. Use a workflow when the path is known. Use an agent only when the path cannot be hardcoded.
8. If a language model is still required, start with a prompt and an evaluation set. Retrieve for missing facts. Adapt weights only for leftover form or behavior failures.

A heavier method ships only if it beats the baseline on the same split and still meets cost, latency, privacy, and ownership gates.

A published fact that changes by circular stays a retrieval question. An adapter is for leftover form or behavior after a prompt baseline. The register is the system of record for serving. An alias, a slide, or an unapproved hash is not that row.

## Workflow versus agent

A **workflow** orchestrates models and tools through predefined code paths. An **agent** lets the model direct its own process and tool use. Start with the simplest thing that works. Use a workflow when the path is known and consistency matters. Use an agent when the number of steps cannot be predicted. Autonomy trades latency and cost for flexibility, and compounding errors rise with it.

In this course, a tool call is required when a fact lives in a system and must be fetched before it can be stated. That tool call can still sit inside a workflow.

## Tool result beats a fluent sentence

The model proposes. The application executes. A number in the reply must match the tool result. A status count is a tool, not a paragraph in the prompt. Structured output buys parseability. It does not buy truth, authorization, or a business rule the schema cannot express.

## System of record beats a dashboard

The **system of record** is the system that holds the fact. A number on a slide is not that system. A mart can be useful and still be the wrong clock. Event time is when the business fact happened. Processing time is when a system recorded it. Name the clock before you trust the figure.

Most operational streams deliver at least once. The consumer records a stable identity and the business write together. A second delivery of that identity leaves the store unchanged. A later sequence is a correction. A replay is not.

## Eval loop

Look at traces. Name the failures. Change one thing. Remeasure on the same held-out slice.

Grade outcomes for the state of the world, and trajectories for safety invariants such as approval before write. An uncalibrated judge is not evidence. An average that hides a slice is not a ship decision. A second measured run waits until the change has actually been made.

## Delete every store, not one row

Personal data can sit in the application row, conversation memory, the retrieval index, logs, caches, and backups. Clearing the row and leaving the index is not done. After deletion, a permitted log must not return the person. An access export must name every store that still holds the person. Keep a deletion record that can be reapplied after a backup restore.

## Incident reconstruction from telemetry

Reconstruct the incident from traces, spans, tool failures, latency, errors, and cost. A board that only shows CPU is not an AI incident board. Name when it started, how it was detected, what changed, what was tried, and what recovered. CPU graphs are not the incident record. Shadow traffic must not change the patient reply.

## Degrade safely

When a dependency fails, decide what still works. A status read may still be possible when booking is not. A circuit breaker stops the booking path from waiting out a partner timeout. A partner timeout is not a site failure. Failover moves new traffic to a healthy replica. In-flight approvals must survive the move. A purchase that cannot arrive before the deadline loses to a rental that can.

## One person is not one row

A row, an identifier, a cluster, and an enterprise identifier stay four objects. A shared phone or household identifier opens an inspection. It does not close a merge. A false merge is usually worse than a missed link. Calendar, guideline, and classification stay named before a sample is shared.

## Classify, minimize, scan, then share

Scan before sharing. Identifying fields stay in the private zone. Minimization asks whether this purpose needs the field to leave. A synthetic filename is not a privacy proof.

## Grade state, not sentences

A journey that greps a cheerful booking phrase is a golden-file prose test. The booking row is the semantic grade. A citation mark is not support. The store, the in-force document, and the approval state decide.

## Metric before family

Name the unit, the clock, the success event, the slice, and the rival before choosing a family. A score without a named metric is a decoration. Accuracy, MAE, and containment answer different questions.

## Metric with a denominator

A success metric names numerator, denominator, window, clock, and source. A hoped-for reduction with no offered-call denominator is a claim.

## Handoff with a summary and an owner

A transfer without context forces the person to start again. The receiving agent needs a short summary: why the person called, what was already tried, what remains, and what must happen next. An empty summary is a refused handoff. After the FDE leaves, the client holds the system, the runbooks, the residual risks, and a named owner for each claimed benefit. "Call the original builder" is not an operating model.
