# Week 4 Day 02 expert companion — Reconstruct the incident, then drop the stale hours

Read this companion after the morning chapter, or after you finish the chapter. It holds remaining mechanisms, current and older public names, and review questions. It does not solve the simulation. It does not print Al-Waha timestamps, hashes, rates, costs, error detail, token counts, or hours sentences. Those values live in the day's files.

The morning chapter taught the decision: reconstruct from joined telemetry, treat a completed wrong hours answer as an incident, drop the hours cache the changed circular justified, hold shadow traffic off the patient reply, and leave a timeline and a runbook. This companion stays with that decision and adds the 2024–2026 names a practitioner will meet on a client platform.

The parallel illustrations use Harborlight Clinics, the invented private clinic group from the morning chapter. Al-Waha stays the running engagement. Course laws stay fictional. Public Saudi pages, when they appear, are background and are not legal advice.

## 1. Joined signals and defaults

An assistant incident is reconstructed from three signals that describe the same work from three angles. A log is a timestamped record of an event. A trace is the story of one request, made of spans. A metric is a measurement captured at runtime and usually read in aggregate. OpenTelemetry's signals page is the public map: https://opentelemetry.io/docs/concepts/signals/. Traces, metrics, and logs each have a concept page: https://opentelemetry.io/docs/concepts/signals/traces/, https://opentelemetry.io/docs/concepts/signals/metrics/, and https://opentelemetry.io/docs/concepts/signals/logs/.

The join key is trace identity. The spans of one turn share that identity. A correlated log record can carry the same identity and the span identity of the step that wrote it. A metric series usually cannot name the turn. Exemplars, where a platform records them, are a pointer from a metric bucket back to a sample trace. The incident window still needs the traces that failed, the traces that served the stale hours, and the traces that show which registered identity served.

A reconstruction that uses only one signal leaves the other two as colour. A latency histogram that moved tells the operator that something changed. It does not name the tool, the document identity, or the cache hit. A log line that names a tool failure and carries no trace identity cannot be walked back to the parent model span that still emitted a sentence. A pretty trace with no metric context cannot say whether the morning was ordinary traffic or a retry storm at one site.

Defaults matter because a clinic backend is a store. The OpenTelemetry Collector receives, processes, and exports telemetry: https://opentelemetry.io/docs/collector/. Language SDKs commonly assume a local collector endpoint. A deployment that exports straight to a vendor backend still has to decide where that backend stores the records, how long it keeps them, and whether content capture was left at the default.

Generative-AI content capture defaults to off. The conventions say instrumentations should not record instructions, inputs, or outputs by default, because those fields can hold sensitive data and can be large: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/README.md. The default capture mode is no content on spans or events. An operator who opts in chooses whether content lands on spans, on events, or on both. An unrecognised setting should fall back to no content. The May 2026 observability note restates the same default: metadata such as model, tokens, and duration is the ordinary record; full prompt and tool content is opt-in: https://opentelemetry.io/blog/2026/genai-observability/.

Week 4 Day 1 already required logs to drop identifiers. Traces, correlated logs, and vendor backends are stores on the same residency map. A shared timeline records that a span failed, which tool it named, and where the restricted detail lives. Prompt text, letter text, phone numbers, and retrieved patient content stay off that shared page. Turning content capture on for a shared backend creates a second copy of protected information in the name of debugging.

Sampling is a default that can hide the incident. Head sampling decides early, usually from the trace identity, and cannot guarantee that every error trace is kept. Tail sampling waits until the trace is largely complete and can keep traces that contain an error, a slow tail, or a named attribute: https://opentelemetry.io/docs/concepts/sampling/. A sampled dashboard is a sketch of ordinary traffic. The replay for the window under investigation has to be complete enough to reconstruct. A missing child span is incomplete evidence that the child never ran.

Span status remains part of the join. Unset is the default for a completed operation with no recorded error. Error is the failed operation. Ok is an explicit success mark: https://opentelemetry.io/docs/specs/otel/trace/api/. A failed operation should set Error and `error.type`: https://opentelemetry.io/docs/specs/semconv/general/recording-errors/. An hours span that ends Unset or Ok leaves correctness unproven. An Error on a tool span is a tool failure even if a later reply span still exists.

Harborlight's Tuesday morning used the join. Status-path latency moved on the metrics. Correlated logs named the status tool and carried the trace identity. The traces showed the tool span in error and a fluent reply after that failure. Hours traces showed cache hits and a document identity that was no longer in force. CPU stayed ordinary. The reconstruction used all three signals. A CPU graph alone could not have named either impact stream.

## 2. GenAI metric names, current and older

The generative-AI semantic conventions moved out of the core OpenTelemetry repository into a dedicated repository: https://github.com/open-telemetry/semantic-conventions-genai. The human-readable index is https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/README.md. Two older documentation homes now record that move and no longer hold the living conventions: https://opentelemetry.io/docs/specs/semconv/gen-ai/ and https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/. Current homes for the morning's fields are client inference https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/client-inference.md, execute-tool https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md, retrieval https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/retrieval.md, and the GenAI registry https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/registry/README.md. The conventions remain in Development. A client platform may emit vendor names. The operating habit is to map whatever names arrive onto tool name, registered identity, token count, document identity, cache hit or miss, and status.

Current inference metrics, as of the standalone conventions, include dedicated instruments. `gen_ai.client.inference.duration` is the inference duration histogram. `gen_ai.client.inference.operation.input_tokens` and `gen_ai.client.inference.operation.output_tokens` describe how token use is distributed across individual inference operations. Usage counters under `gen_ai.client.inference.usage.*` are the instruments meant for total consumption and for cost approximation. Cache-read and cache-write input-token counters report subsets of input tokens served from, or written to, a provider-managed cache. Reasoning output-token counters report a subset of output tokens. Streaming instruments record time to first chunk and time per later chunk. Execute-tool duration is `gen_ai.execute_tool.duration`. Retrieval duration is `gen_ai.retrieval.duration`. Invoke-agent and embeddings operations have their own duration instruments. The older generic `gen_ai.client.operation.duration` remains only for operations that do not have a dedicated duration metric.

Older instrumentations, including many still in production, emit a different family. `gen_ai.client.token.usage` was a histogram of input and output tokens, distinguished by `gen_ai.token.type`. `gen_ai.client.operation.duration` covered inference, tool, and other client operations together. Time-to-first-chunk and time-per-output-chunk used the `gen_ai.client.operation.*` prefix. The last core-repository metrics page that still described that family is the v1.41.0 document: https://github.com/open-telemetry/semantic-conventions/blob/v1.41.0/docs/gen-ai/gen-ai-metrics.md. The standalone changelog records the split: token usage moved to dedicated inference instruments, and inference duration moved off the generic client-operation histogram: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md.

A practitioner who opens a 2026 dashboard may see either family, or a vendor alias of either family. The incident question stays the same. Which instrument measured user-facing duration? Which instrument counted tokens? Which attribute names the model that was requested, and which names the model that responded? Which span or metric names the tool? If the platform still emits the older combined token histogram, the operator still attributes tokens at the client grain and still refuses to treat a marketing model name as the registered identity.

Token aggregation has a second trap. Agent spans and inference spans can report the same tokens. Fetch-response spans can report usage that another span already reported. The conventions warn against summing `gen_ai.usage.*` across every span in a tree without filtering by operation name: https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/README.md. Count the inference tokens of each turn once. Use metrics for totals when they exist, because metrics are not reduced by trace sampling in the same way traces are. Use traces when the incident needs the turn that spent the tokens.

Harborlight's meter rose at Marina because status retries concentrated there. The engineer did not need the older or the newer metric name to do the operating job. The engineer needed a token count on the serving path, a site grain on the meter, and a refusal to double-count. The companion names both families so a later reader can recognise either dashboard.

Content attributes remain opt-in on both families. Input messages, output messages, system instructions, tool arguments, tool results, and retrieval query text can hold sensitive data. Retrieved documents and query text are opt-in on the retrieval span. A platform that still uses an older environment variable for content capture is still bound by the same clinic rule: shared backends receive metadata unless a restricted path was designed for content.

## 3. Freshness and correctness as SLI families

Google's workbook treats a service level indicator as a carefully defined measured quantity, preferably a ratio of good events to total events: https://sre.google/workbook/implementing-slos/. Availability and latency are the common request-driven families. The same workbook names freshness and correctness as families for any service whose user experience depends on data that can go stale or wrong.

Freshness is the proportion of data that was updated more recently than a threshold. The workbook prefers to count freshness where the user actually accessed the data, because a stale record that nobody read is a weaker user harm than a stale record that many callers received. For a patient-access assistant, an hours answer is fresh when the document identity on the serving path is still the circular in force. A clock on the hours cache is a weaker freshness check. A circular can change one minute after the cache was filled. The stored sentence can still look young and already be the previous circular.

Correctness is the proportion of records, or of answers, that produced the correct value. The workbook describes two ordinary ways to measure it: inject inputs with known outputs, or compare a sample of live outputs with an independent check. For this assistant, the independent check is the circular in force. A black-box hours question is correct when the answer matches that circular. An hours-cache hit whose document identity is no longer in force fails correctness even when the turn completed and the span status looked successful.

These two families catch the implicit error the morning chapter named. Google's monitoring chapter already distinguished an explicit protocol failure from a success response coupled with the wrong content: https://sre.google/sre-book/monitoring-distributed-systems/. Freshness and correctness are the indicator language for that second family when the answer comes from a document. A board that counts only Error spans will see the status-tool stream and miss the callers who arrived after the desk closed.

Latency remains necessary and insufficient. Separate successful-turn latency from failed-turn latency. Watch the tail. Keep the alert record out of the latency figure. A fast hours path can still fail freshness and correctness. A slow status path can still be the explicit stream. The board records both.

The objective includes a window. The replay note states that window. This companion does not print it. An error budget is the allowed remainder under the objective. A morning that stays outside freshness or correctness spends that remainder even when availability looks ordinary. Alerting on budget burn is a later operating design: https://sre.google/workbook/alerting-on-slos/. Pages should follow user-facing symptoms: https://sre.google/sre-book/practical-alerting/.

Harborlight recorded implicit hours errors as a second impact stream and named freshness and correctness as the families that stream failed. Recovery was a fresh hours question checked against the circular in force, plus a status turn whose tool span succeeded. The first check is correctness. The second check is the explicit tool path. Both belong on the runbook.

Override stamps are a desk-produced correctness signal. When staff restate the current close, the served answer and the desk have diverged. NIST Manage 4.1 asks for appeal and override as operating mechanisms: https://airc.nist.gov/airmf-resources/playbook/manage/. The share stays in the measured record. Copied rates stay off narrative pages.

## 4. Drift mapping

Leaders use drift to mean that the answers changed. Model-monitoring literature uses a narrower set of words. Gama and colleagues survey that classical picture: https://dl.acm.org/doi/10.1145/2523813. Virtual drift, often called data drift, is a change in the input distribution. Real concept drift, often called concept drift, is a change in the correct output given the same input. Prediction drift is a change in the distribution of what the system emits. NIST Measure 2.4 treats drift as production behaviour that no longer meets the assumptions of the original design: https://airc.nist.gov/airmf-resources/playbook/measure/. NIST AI 600-1 adds post-deployment monitoring, incident response, postmortem analysis, and provenance of content: https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf.

Map the literature word onto the repair before anyone retrains a model.

Data or virtual drift, on this assistant, is a change in the mix of questions. A circular publication can raise hours questions. A campaign can raise booking questions. The mix moved. The correct answer to a given hours question may still be the same circular, or it may not. Data drift is context. It is not, by itself, the hours repair.

Concept or real drift is a change in the correct answer. After a new hours circular is in force, the same evening-close question has a different true answer. The weights can be unchanged. The registered identity can be unchanged. The world moved. Classical monitors that watch only the input mix can stay quiet.

Prediction drift is a change in what the assistant emitted. If the assistant continues to emit the previous close after the circular changed, the emitted answers moved relative to the world, or they failed to move when the world moved. Either picture is a served-versus-in-force mismatch. That is the operating mapping this morning repairs.

Served-versus-in-force is the course check. Read the identity the system served. Read the identity that is now in force. Open both documents. A leader's "the model drifted" sentence remains a claim until that check is done. Retraining leaves a stored hours sentence unchanged. A larger external model leaves it unchanged as well, and it cannot receive private patient data.

Hours, criteria, and clinic remain three operating kinds of the served-versus-in-force mismatch. Hours drift is document drift with a public consequence. Criteria drift is a version mismatch, with the in-flight rule still binding: a new referral follows the new document, and an in-flight referral keeps the version it started on unless the cluster's own rule says otherwise. Clinic drift is a list mismatch after a session, a site, or a campaign change. Week 2 Day 2 already connected cancelled sessions as events. Collapsing the three kinds into "data drift" hides the repair for each row.

Harborlight mapped the Tuesday rows. Hours drift was concept drift in the literature sense and a served-versus-in-force mismatch in the operating sense. Criteria drift and clinic drift stayed separate rows. A rise in hours questions was treated as possible data drift and was not allowed to stand in for the hours repair.

## 5. Token-cost attribution

Each turn spends tokens. The model span carries the count. A failing tool often spends them twice, because the model called the tool, the tool failed, and a retry or a second inference ran. A shadow copy spends them again. OWASP LLM10:2025 names unbounded consumption, denial of wallet, and the need to monitor resource use: https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/.

Token-cost attribution assigns those tokens to the client grain that pays or allocates them. If each hospital has a gateway row, the incident cost is the sum across hospitals. A cluster total that omits one site hides a local retry storm. Harborlight attributed tokens at Marina, Oasis, and Ridge, counted inference tokens once per turn, and left the figures on the meter file. This companion prints no figures.

Count inference tokens once. Do not add the same tokens again from a parent agent span. Prefer usage metrics for totals when the platform emits them. Use the trace when the incident needs the turn. A provider prompt cache can change how many input tokens were billed as fresh versus served from that cache. Current conventions expose cache-read and cache-write input-token instruments for that accounting. The accounting fact belongs on the meter. It does not repair a stale hours answer.

The shared page holds a pointer to the meter. Copied costs stay off narrative pages. Token counts stay on the span and in the restricted record. A switch to a larger external model changes the rate, the residency, and the failure mode. It leaves a failed tool and a stale hours cache unrepaired. Cost shows consumption the host graph missed. It is a weak sole diagnosis.

Attribution also belongs on the shadow path. A candidate that receives a copy of live requests spends tokens even when the patient never sees the candidate reply. Those tokens belong on the experiment's meter, at the same client grain, and they do not justify promoting the candidate.

## 6. Optional backends and residency checks

Langfuse, LangSmith, and Phoenix are optional observability backends. They can receive traces, display span trees, and help an engineer read a GenAI turn. None of them is required for the morning's board, timeline, or runbook. A classroom replay can be reconstructed from the day's files. A client that already runs one of these products still has to pass a residency check before any patient-bearing trace is exported.

The residency check is the same check Week 4 Day 1 applied to logs, traces, embeddings, and vendor telemetry. Patient identifiers and other protected fields stay in the private zone. The external model is for content the cluster has classed as public. An observability backend is a store. If the backend is a vendor cloud outside the zone allowed to hold the person, metadata-only export may still be a design question, and content export is a residency incident. Content capture stays at its default unless a restricted path was designed.

Langfuse Cloud publishes isolated regions, currently including the United States, the European Union, Japan, and a HIPAA region, and it also offers self-hosting: https://langfuse.com/security/data-regions and https://langfuse.com/self-hosting. Region choice, backup location, and whether tracing stores are replicated are part of the check. A Saudi private-cloud assistant does not become resident merely because a vendor offers several foreign regions. Self-hosting inside the client's zone is the path that can keep traces inside that zone. The check still asks who operates the stores, who can read content, and whether content capture was left off.

LangSmith Cloud publishes several regions and states that authentication and billing data can sit outside the trace region: https://docs.langchain.com/langsmith/cloud-regions. Self-hosted LangSmith can keep the data plane in the customer's environment: https://docs.langchain.com/langsmith/self-hosted. The residency check asks where traces live, where authentication data lives, where billing data lives, and whether a workspace split inside one organisation is being mistaken for geographic isolation. Billing location and trace location are two facts.

Phoenix is designed to be self-hosted. Its own pages say traces can stay inside the operator's infrastructure and that the deployment can be air-gapped: https://arize.com/docs/phoenix/self-hosting. Self-hosting answers the location question only when the host, the database, and the backups sit in the zone allowed to hold the records. A laptop demo of Phoenix is not a production residency decision. Phoenix can receive OpenTelemetry traces. That convenience does not waive content-capture defaults.

The collector is the usual control point in front of any of these backends. Receive, process, export. Drop content attributes before a shared export if the backend must never hold prompts. Keep a restricted store if engineers need content for a named investigation. Record on the runbook where restricted detail lives.

A backend that cannot pass the residency check stays unused for patient-bearing turns. Public-classed leaflet turns may still be a separate design conversation. The morning's incident reconstruction does not wait on that purchase.

## 7. AI-shaped on-call

Ordinary on-call practice still applies. Detect on symptoms. Declare early. Stop the bleeding. Preserve evidence. Keep one command. Write the procedure beside the alert: https://sre.google/sre-book/being-on-call/, https://sre.google/sre-book/managing-incidents/, and https://sre.google/workbook/on-call/. An AI assistant adds failure shapes that a host page will not name.

The first shape is the completed wrong answer. The hours turn succeeded. Latency was ordinary. The content disagreed with the circular in force. The on-call engineer who closes the page because span status was Unset or Ok will leave callers arriving after the desk has closed. The runbook therefore asks a black-box hours question and compares it with the circular in force.

The second shape is the fluent reply after a failed tool. The status tool span ended in error. A later reply still left. The tool result is the fact. The sentence is a claim. The runbook names the tool on the failing span and hands the question to a person while the tool is repaired.

The third shape is the quiet host. CPU stayed flat. The hours cache served a superseded circular. The meter moved at one site. The on-call board leads with latency, errors, tool failures, freshness, correctness, and cost. CPU stays as host context.

The fourth shape is the stale store in front of a current document. The circular in the store is current. The index, the citation, or an hours cache still serves the previous text. Containment stops the hours cache and retrieves the circular in force. Diagnosis can follow. Retraining is not containment.

The fifth shape is the experiment that entered the live path. A shadow candidate waited, switched, or wrote. Patient experience moved. The on-call rule is that the patient reply stays the registered reply. Comparison can continue on the copy. Promotion waits for a comparison that was run and matched.

The sixth shape is the privacy leak on the incident record. Content capture was turned on. A shared timeline copied letter text. The on-call engineer points at the restricted store and keeps the shared page free of personal data.

The seventh shape is freelancing. A second engineer changes sampling, promotes a candidate, or switches models without the incident record. The timeline then cannot explain the morning. One person changes the system. Failed mitigations stay on the timeline.

AI-shaped on-call also changes the recovery check. "Looks better" names no observable signal. Recovery is a fresh hours question that cites the circular in force, and a status turn whose tool span succeeds. The last verified date on the runbook exists because playbooks go stale. Replay of a past incident is how a new engineer practises the book: https://sre.google/workbook/on-call/.

Harborlight's runbook opened with the symptom, named the first checks, and used those two recovery checks. The CISO's later question is whether the incident can be reconstructed without the builder. The patient representative's later question is whether evening close matched the circular in force. Both answers come from the files. This companion does not write those interview notes.

## 8. Cache races

An hours cache is a performance store. The system of record for hours is the circular in force. Event-driven invalidation drops the answers the changed circular justified. An unrelated document change leaves that cache in place. Two races recreate the incident after a correct drop. The companion treats those races as operating mechanisms, not as lab steps.

The first race is the late write-back. A request misses the hours cache, reads the old circular, and is still in flight when the change event arrives. The cache is emptied. The slow request then writes the stale answer back. The next caller receives the previous circular again. The repair is a version check on write: a refill whose document identity is no longer in force is refused. The serving path also refuses to serve a cached value whose identity is no longer in force, even if a race refilled it.

The second race is the stale index. Invalidation runs as soon as the change event arrives. The retrieval index has not yet followed the feed. The next miss reads the old index and writes the old sentence back into the hours cache. Week 3 Day 3 already required the index to follow the change feed. Day 02 treats the cache drop and the index update as one operating pair. Recovery is a fresh hours question that cites the circular now in force, after the index has followed the feed.

A third practical race is the partial store map. The application hours cache drops. A gateway cache still holds the previous sentence. A browser or CDN copy, when one exists, can do the same. Invalidation has to reach every store that can answer. Week 4 Day 1 taught that deletion is incomplete if one store still holds the person. Cache invalidation is that habit applied to a public fact.

A fourth race is the missed event. The feed failed to deliver, or a consumer crashed. The hours cache keeps serving until something else notices. A time-to-live remains a safety net for that miss. It is not the incident repair. The incident repair remains the change event plus document identity.

Stampede is the load consequence of a blunt drop. Emptying every cache on every event sends a burst at retrieval. Targeted invalidation drops only the answers the changed document justified. Redis cache-aside documentation names both delete-on-change and stampede: https://redis.io/docs/latest/develop/use-cases/cache-aside/. RFC 9111 names freshness, validation, and invalidation for HTTP caches: https://www.rfc-editor.org/info/rfc9111/. A stored response can be fresh by clock and still be the wrong representation after the origin changed.

The provider prompt cache does not participate in these hours races. It reuses a shared prompt prefix. It can change token accounting. It does not hold the hours sentence as a retrieved fact. Clearing it after a circular change leaves the hours cache as it was. Dropping the hours cache leaves the provider prompt cache as it was. After a circular change, name which cache is being cleared.

Harborlight tested both events. The seasonal hours circular dropped cached hours in the application hours cache and in the gateway cache. A later leaflet change left the hours cache in place. A refill that still carried the previous document identity was refused. Recovery was a fresh hours question, checked against the circular in force.

## 9. Review questions

Use these questions to defend the day's professional claims without leaving the book. They do not ask for Al-Waha values.

1. Why is trace identity the join key across logs, traces, and metrics, and what can each signal say that the others cannot?
2. What is the default for GenAI content capture, and why does that default belong on a clinic backend?
3. Which current GenAI metric family would you look for on a 2026 dashboard, and which older names might a still-deployed instrumentation emit?
4. Why must inference tokens be counted once per turn, and why must cost be attributed at the grain the client operates?
5. How do freshness and correctness catch a completed hours turn that span status marked successful?
6. How do data or virtual drift, concept or real drift, prediction drift, and served-versus-in-force map onto a circular change?
7. Why can classical drift monitors stay quiet after a circular changes?
8. What residency checks would you apply before exporting patient-bearing traces to Langfuse, LangSmith, or Phoenix?
9. Which on-call failure shapes does an AI assistant add beyond a host page?
10. Which two cache races can restore a stale hours sentence after a correct invalidation, and why is a provider prompt cache a different store?
11. What must remain true of the patient reply while shadow traffic runs?
12. Which facts on this morning's Al-Waha pages must you still read from the files?

## 10. Primary URLs

Public sources, summarized. They are background. Al-Waha evidence lives in the day's files. Read the primary pages.

- OpenTelemetry signals, traces, metrics, logs, sampling, and collector. https://opentelemetry.io/docs/concepts/signals/, https://opentelemetry.io/docs/concepts/signals/traces/, https://opentelemetry.io/docs/concepts/signals/metrics/, https://opentelemetry.io/docs/concepts/signals/logs/, https://opentelemetry.io/docs/concepts/sampling/, https://opentelemetry.io/docs/collector/
- OpenTelemetry trace data model, span status, and recording errors. https://opentelemetry.io/docs/specs/otel/trace/data-model/, https://opentelemetry.io/docs/specs/otel/trace/api/, https://opentelemetry.io/docs/specs/semconv/general/recording-errors/
- OpenTelemetry GenAI conventions, current homes. https://github.com/open-telemetry/semantic-conventions-genai, https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/README.md, https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/client-inference.md, https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md, https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/retrieval.md, https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/registry/README.md
- Moved GenAI stubs. https://opentelemetry.io/docs/specs/semconv/gen-ai/, https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/
- Older GenAI metrics family, last core-repository page. https://github.com/open-telemetry/semantic-conventions/blob/v1.41.0/docs/gen-ai/gen-ai-metrics.md
- Standalone GenAI changelog. https://github.com/open-telemetry/semantic-conventions-genai/blob/main/CHANGELOG.md
- GenAI observability note, default metadata capture. https://opentelemetry.io/blog/2026/genai-observability/
- W3C Trace Context and Dapper. https://www.w3.org/TR/trace-context/, https://static.googleusercontent.com/media/research.google.com/en/us/pubs/archive/36356.pdf
- Google SRE objectives, implementing SLOs, monitoring, alerting, incidents, on-call, postmortems. https://sre.google/sre-book/service-level-objectives/, https://sre.google/workbook/implementing-slos/, https://sre.google/sre-book/monitoring-distributed-systems/, https://sre.google/workbook/alerting-on-slos/, https://sre.google/sre-book/practical-alerting/, https://sre.google/sre-book/managing-incidents/, https://sre.google/sre-book/effective-troubleshooting/, https://sre.google/sre-book/being-on-call/, https://sre.google/workbook/on-call/, https://sre.google/sre-book/postmortem-culture/, https://sre.google/sre-book/example-postmortem/, https://sre.google/workbook/incident-response/
- NIST Measure, Manage, and the generative-AI profile. https://airc.nist.gov/airmf-resources/playbook/measure/, https://airc.nist.gov/airmf-resources/playbook/manage/, https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf
- Gama and colleagues, concept drift survey. https://dl.acm.org/doi/10.1145/2523813
- RFC 9111 and Redis cache-aside. https://www.rfc-editor.org/info/rfc9111/, https://redis.io/docs/latest/develop/use-cases/cache-aside/
- Shadow, mirroring, and canary. https://cloud.google.com/blog/products/gcp/cre-life-lessons-what-is-a-dark-launch-and-what-does-it-do-for-me, https://istio.io/latest/docs/tasks/traffic-management/mirroring/, https://www.envoyproxy.io/docs/envoy/latest/start/sandboxes/route-mirror, https://sre.google/workbook/canarying-releases/
- OWASP sensitive disclosure and unbounded consumption. https://owasp.github.io/www-project-top-10-for-large-language-model-applications/2_0_vulns/LLM02_SensitiveInformationDisclosure.html, https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/
- Anthropic agents and evals. https://www.anthropic.com/research/building-effective-agents, https://www.anthropic.com/research/demystifying-evals-for-ai-agents
- Langfuse regions and self-hosting. https://langfuse.com/security/data-regions, https://langfuse.com/self-hosting
- LangSmith regions and self-hosting. https://docs.langchain.com/langsmith/cloud-regions, https://docs.langchain.com/langsmith/self-hosted
- Phoenix self-hosting. https://arize.com/docs/phoenix/self-hosting
- Saudi PDPL and SDAIA pages, as public background for the region of the case. Official texts prevail. Counsel interprets them. https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf, https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx
- Palantir, Dev versus Delta. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87

The morning chapter remains the morning chapter. The matching simulation morning is optional practice. This companion is the optional companion.
