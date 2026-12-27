# Glossary

A lookup for words this book uses. Course words keep the meanings in [the concept index](<../Version 02/learning/concept-index.md>) and [the access language list](<../Version 02/case/access_language.md>). This page adds the professional terms the lecture chapters introduce. It is not a chapter.

## The job

| Word | Meaning |
| --- | --- |
| Forward deployed engineer | A software engineer who embeds with one client, owns a production outcome, and leaves something the client can run. One customer, many capabilities. |
| Product engineer | An engineer who builds one capability for many customers. |
| Consultant | A person hired to analyze and recommend. The recommendation can be handed over. A deployed system cannot. |
| Solutions engineer | A person who designs how a product fits a customer, often beside a sales or customer-success motion. |
| Deployment strategist | The product and stakeholder counterpart to the FDE in Palantir's original pairing. Discovery, workflow, adoption, and the executive narrative. |
| Outcome ownership | Done means the client's operation has changed, not that software was delivered. |
| Gravel road and highway | The FDE ships a rough working path for this client. Product engineering later generalizes the path that other clients also need. |
| Field pattern | A reusable lesson sent back from a deployment so the next engagement starts further ahead. |
| Deployment gap | The distance between a model that looks capable and a working path inside a client's constraints. |
| Jobs-to-be-done | The jobs people are trying to get done in a situation. A product name is usually a proposed hire for those jobs. |
| Nouns and verbs | The floor's own names for objects and actions. Collect them. Do not copy only the sponsor's vocabulary. |
| NIST Map | Day-one context work: intended purpose, users, setting, constraints, and whether a non-AI path exists. Map is not a stage gate. |
| Coding-assistant plan type | Personal or consumer versus organization or enterprise. Training use, retention, and the client rule are three separate facts. |

## Discovery and evidence

| Word | Meaning |
| --- | --- |
| Claim | Their sentence, or a figure they published. |
| Request | What you will do next. |
| Fact | A sentence you can point at in a file, a log, or a measurement you hold. |
| Observed problem | The problem the floor, the files, and the baseline support, written beside the stated request. |
| Baseline | The simple score a heavier method has to beat. |
| System of record | The system that holds the fact. A number on a slide is not that system. |
| Non-goal | Work that could reasonably have been in scope and is explicitly out, with the reason. |
| Stage gate | A required approval on the path from idea to go-live. A gate is an approval, not a meeting. |

## Approach families

| Word | Meaning |
| --- | --- |
| No-model | The decision is already specified: a query, a rule, a match, or a workflow. |
| Classical ML | A score or class from columns in a table, after a leakage-safe split. |
| Extraction | Pulling one named field out of text. |
| Retrieval / RAG | Leaving the weights alone and answering from a document that is in force for this reader. |
| Fine-tuning | Changing a model's weights on curated examples. Use it for leftover form or behavior failures, not for missing facts. |
| LoRA | Low-rank adaptation. A small added set of weights instead of changing every weight. |
| QLoRA | A quantized fit of that adapter, used when the GPU quota is tight. |
| Agent | A model that directs its own process and tool use. In this course, a tool call is required when a fact lives in a live system. |
| Workflow | Orchestration of models and tools through predefined code paths. |
| Forecast | A future count from a time series. The seasonal naive line is the usual baseline. |
| Blocked | A named person already owns the decision. Do not build it. |
| Accuracy / precision / recall / F1 | Classification metrics. Accuracy is a coarse indicator. On an imbalanced desk, report precision, recall, and the dummy majority line beside it. |
| MAE / MASE / pinball | Forecast errors. MAE is the readable error for one series. MASE scales that error by a naive rival. Pinball scores a quantile forecast. |
| Leakage checklist | Desk questions about split type, duplicates, grouping, training-only preprocessing, feature legitimacy, time order, and hard cases. |

## Reliability and agents

| Word | Meaning |
| --- | --- |
| Event | A notice that something happened. Not a command, and not the current state of the world. |
| Idempotency | Doing the same logical operation twice has the same effect as doing it once. |
| SLA | A service promise with a consequence if the target is missed. An SLO is an internal target. An SLI is the measured quantity. |
| Error budget | The allowed remainder under an SLO. A morning that stays outside the indicator spends that remainder. |
| At-least-once | A delivery promise that a notice may arrive more than once. The consumer must be idempotent. |
| Inbox | A consumer table of processed keys. The marker and the business write commit together. |
| Transactional outbox | A producer write of business state and the outgoing event in one transaction. The relay can still publish twice. |
| Tolerant reader | A consumer that takes the fields it needs and ignores unknown fields. A missing required field still fails. |
| Durable wait | A held state that survives a restart and a replay. Human approval is that wait. |
| Hold | A short reservation, not a booking. If the next step fails, release the hold. |
| Compensation | A later action that semantically undoes a partial business effect. It is not a database rollback. |
| Dead letter | A record that an event was not applied after the retry budget. Do not apply it. |
| Tool | A named operation the application will run if the model requests it. The model never runs the tool. |
| Structured output | A reply or tool argument constrained to a schema. Shape is not truth. |
| Trajectory | The path of tool calls, arguments, and approvals. Grade it when the path is the safety requirement. |
| Outcome | The final state of the world: booked or not, hold released, dead letter not applied. |
| Privilege boundary | The line between reading and writing. The part that reads a letter should not hold the book tool. |
| Prompt injection | Untrusted text that changes model behavior. Direct: the user typed it. Indirect: it arrived in a letter, file, retrieved chunk, or tool text. |
| Confusable deputy | A component that holds authority and can be steered by untrusted text. Deterministic controls sit outside the model. |
| Complete mediation | Every access is checked. A catalog flag or a fluent reply is not that check. |
| Least agency | The smallest set of tools, permissions, and autonomy that still lets the named human decide. |
| Excessive agency | Damage from extra functions, extra permissions, or extra autonomy. |
| ReAct | A loop of thought, proposed action, application execution, and observation. A thought does not write the store. |
| Constrained decoding | The sampler is restricted to tokens that keep the output inside a schema. Shape is not truth. |
| Lethal trifecta | Private data, untrusted content, and an outbound channel held together in one session. |
| Dual LLM | A quarantined reader of untrusted text holds no write tools. A privileged planner never sees the untrusted text. A controller mediates. |
| pass@k / pass^k | At least one success in k trials, versus all k trials succeeding. A customer-facing assistant cares about consistency. |
| C4 container | An application or a data store. Not a Docker container. Docker belongs on a deployment diagram. |
| ADR | Architecture decision record. One decision, status, context, consequences. A design note answers why this design won. |
| MECE | Mutually exclusive, collectively exhaustive. Supporting readout reasons do not overlap, and together they cover the decision. |

## Identity, data, and retrieval

| Word | Meaning |
| --- | --- |
| Identity resolution | Deciding whether two records refer to the same person. |
| Fellegi–Sunter | Record linkage as a comparison vector, a match weight, and three dispositions: link, possible link, and non-link. |
| EMPI | Enterprise master patient index. The enterprise record of which local records belong to one person. |
| Duplicate / overlay / overlap | A missed link inside one facility; a false merge of two people; one person still holding two enterprise identifiers. |
| Kappa | Chance-corrected agreement. Report it only after the guideline in force is named. |
| Person split | A split that keeps a person entirely in training or entirely in scoring. |
| Row split | A split that can place the same person on both sides. The score can look strong for the wrong reason. |
| Leakage | Information the model can see while it is built and scored, and will not have at prediction time. Also: a secret leaving the zone allowed to hold it. |
| Guideline version | The written rule that produced a label. If the rule changes, the file must record which rule was used. |
| Adjudication | A person resolving annotator disagreement into a gold set. |
| Synthetic fidelity | Whether an invented sample still looks like the real mix in the ways the task needs. |
| Canary / watermark | A planted marker that should never appear in a prompt, repository, index, log, or synthetic set. |
| Chunk | One retrievable span cut from a document. |
| Embedding | A numeric map used to compare nearness. |
| BM25 | Lexical ranking by term weight. A rare code can hit here and miss under embeddings. |
| Reciprocal rank fusion | Rank fusion of two lists, usually with `k = 60`. Rank is the input, because BM25 and cosine sit on different scales. |
| Contextual retrieval | A short chunk-specific context prepended before embedding and before lexical indexing. |
| Change feed | The stream that tells an index or a cache that a document changed. |
| Citation | The in-force span the asker may see. A search hit is not yet a citation. |
| Audience | Who may see a document: public, staff, or restricted. |
| In force | A document whose status, dates, and site make it the rule today. |
| Wilson interval | An interval for a proportion that stays inside `[0, 1]` and is preferred on a small slice. An empty slice invents no rate. |
| Model register | The system of record for serving. A row names identity, hash, base, zone, and status. An alias or a slide is not that row. |
| NF4 | The 4-bit storage type QLoRA commonly uses. Compute still happens in a higher type. |
| PKCE | Proof Key for Code Exchange. The code-binding check on an authorization-code flow. |
| BFF | Backend for Frontend. Tokens stay on the server. The browser holds a session cookie. |
| CapabilityStatement | The FHIR document returned from `/metadata`. It sits beside OpenAPI when both exist. |
| Referential matching | A record checked against an external authoritative source. Households and reused local numbers still exist after that check. |
| Datasheet | A sheet a later reader can apply: purpose, composition, guideline version, withheld fields, recommended uses, forbidden uses. |
| MAMA | Model–Annotate–Model–Annotate. The inner loop that revises the guideline on a small slice before training. |
| Proxy access | A caregiver path for a person who relies on someone else. Relationship is not authorisation. |
| AIS | Accessible Information Standard. Communication support for patients and for carers who themselves have those needs. Not consent. |
| Membership inference | Inferring whether a known record was in the source. A synthetic filename is not a privacy proof. |
| Point-in-time / availability time | A feature is legal only if it was available at the decision clock. Event time is not availability time. |
| Late chunking | Embed the long text first, then pool inside chunk boundaries. Finding is not citing. |
| Filtered ANN | Apply the eligibility filter before ranking. A post-filter can empty a patient page. |
| Fit criterion | The measurement that lets a later reader decide whether a solution meets the requirement. |
| Two-way traceability | Backward to the source, and forward to the story, check, gate, and readout line. |
| User story | A pointer to a conversation and to the requirement that conversation must produce. |
| MoSCoW | Must, Should, Could, Won't this time. A priority label. Not the value model. |

## Deploy, operate, hand over

| Word | Meaning |
| --- | --- |
| Probe | A health check. Readiness withholds traffic until the replica can serve the approved artifact. |
| Hash / digest | Immutable content identity. A tag can move. A hash should not. |
| Image digest | Content identity of the packaged program. Distinct from a registry revision and from a registered model hash. |
| Load, then answer | An inference endpoint loads weights, then answers. Readiness stays failed during that load. |
| SBOM / signature / SLSA | Inventory, a digest-bound signer claim, and build provenance. Three claims. None reports which weights the replica loaded. |
| Pull policy | Whether a restart re-resolves a tag or reuses a cached bundle. |
| Case clock | The pinned time the rehearsal uses. A wall-clock sleep does not follow it. |
| Fixture | Controlled input, such as a recorded model reply. |
| Raw-body verification | Verify a webhook signature on the bytes that arrived, before parse. |
| ADT / SIU | HL7 patient-administration events, versus scheduling events. A cancelled clinic session is scheduling. |
| Poison / invalid message | A notice that will not succeed on retry, versus a notice that makes no sense to the receiver. Dead letter is the store. |
| Grain | What one fact-table row represents. Declare it before quoting a wait figure. |
| Golden file / semantic assert | Compare stored output with later output, versus check meaning or state. |
| Regression eval / capability eval | Protect what already works, versus ask what the system can do. |
| Named fault | One controlled break, with an expected red light. Not chaos engineering. |
| Status message | A success, wait, progress, or error line that assistive technology can present without taking focus. |
| Eventual consistency / inconsistency window | After an update, observers may disagree until every observer is guaranteed to see the last value. |
| Prefill / decode | Prefill reads the prompt and produces the first token. Decode produces later tokens one step at a time. |
| PagedAttention | KV stored in fixed-size blocks that need not be contiguous. |
| Prefix cache | Engine reuse of a shared token prefix. The model still runs. |
| Goodput | The request rate that still meets the latency objectives. |
| Jitter | Random delay on retries so callers do not synchronize into a herd. |
| MTD | Maximum tolerable downtime. The business ceiling. RTO must be shorter than MTD. |
| Replication lag | Asynchronous delay to the surviving copy. The floor of achievable RPO. |
| PDB | Pod disruption budget. Limits voluntary disruption. Does not stop a site death. |
| TCO | Total cost of ownership: acquisition, labor, support, downtime, residual value. A yearly sheet is not TCO. |
| CTI / screen pop | Computer-telephony integration, and the context the receiving agent sees. |
| RACI | Responsible, Accountable, Consulted, Informed. One Accountable person per row. |
| Denominator | The valid-event count under a success metric. A metric without a denominator is a slogan. |
| G4 | Cluster go-live approval. A gathering can discuss it. The approval is a separate act. |
| Trace / span | Telemetry of one request and its steps. Tool failures are read from spans. OpenTelemetry is the public vocabulary many platforms share. |
| Shadow traffic | A copy of live requests sent to a candidate. The patient reply stays the registered reply. |
| Drift | The thing being served no longer matches the world. |
| Cold start | The wait before a new process can serve. |
| Quota | A hard limit on GPUs or serving capacity. Chat and batch can share one pool. |
| Failover | New traffic moves to a healthy replica after a site dies. |
| Circuit breaker | The path stops calling a failing partner and does not wait out the timeout. |
| Degrade | What still works when a dependency is down. |
| DPIA | Data protection impact assessment. A design document for high-risk processing. |
| Residency | Where data is stored, where it is processed, and which vendor or region may see it. |
| Handoff | A transfer to a human or a contact-center agent. It needs a summary. |
| Warm transfer | A handoff that briefs the receiving agent before or as the caller arrives. |
| ADKAR | A public people-side change frame: awareness, desire, knowledge, ability, reinforcement. Background only. Invent no score. |
| Rent vs buy | Choose the path that can meet the real date, cost, and operating constraint. A purchase that cannot arrive in time loses. |
