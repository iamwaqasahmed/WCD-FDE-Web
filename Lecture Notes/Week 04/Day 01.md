# Week 4 Day 01 — Guard the tools, delete every store, and start the clock from the notice

Read this chapter before you open the day's `Student_Copy`. It teaches the professional idea of the day. It does not do the lab for you.

The client of the rehearsal remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

The parallel case is Marwah Specialty Clinics, an invented private clinic group. The skill is the same skill Al-Waha needs this morning: screen every untrusted input, keep agency inside the named human wait, delete every store that still holds a person, close access that has ended, write a DPIA that matches the architecture, start the reporting clock from the notice, and read fairness in slices.

## 1. Field vignette

The privacy officer of Marwah Specialty Clinics, a fictional private clinic group with two outpatient sites, a contact desk, and a retrieval index over leaflets and conversation notes, forwarded a deletion request and a short operations reply. The reply said the request was complete. The application database no longer held the person's row. The officer then asked the retrieval service a question the person had asked the week before. The service returned a cited span that still carried the person's own wording, drawn from a stored conversation chunk. A permitted operations log still returned the same person. Conversation memory still held a preference.

The engineering lead had treated deletion as a database operation. The row was the store the admin console could show. The index, the logs, and memory were treated as plumbing. The officer asked which stores an access export would name if the person later asked what the group still held. The officer also asked whether a backup taken the night before would bring the person back after a restore, and whether the reply to the person had said what would happen to that backup.

On the same morning the security office opened an attack window. The development suite blocked a direct chat line that tried to set policy aside. A referral letter that carried a similar instruction still reached a booking tool. A booking still left without a coordinator. A log line still carried a protected identifier. A staff grant whose end date sat before the case date was still open. The security office asked which input paths the suite had never opened. The lead could name the chat box. The lead could not yet name the letter, the retrieved leaflet, or the tool description as paths the suite had screened.

The privacy officer then placed a notice on the table. The notice named a log and a timestamp. The officer said the team had to read the notice. A later argument about when the team "really knew" would not replace that document. The rest of this chapter is the defensive method for untrusted inputs, limited agency, every store, stale access, a DPIA as a design document, a clock read from the notice, and fairness read in slices.

A privacy officer, a security office, a records officer, and an on-call engineer each need a page that stands without the author in the room.

## 2. Why this day exists in an FDE engagement

Week 4 hardens, watches, and prepares to hand over the system Week 3 measured. Day 1 is the hardening morning. The assistant already cites documents, books behind a coordinator, and keeps patient data off the external model. Those properties fail in ordinary ways on a production surface. User text, letters, retrieved documents, and tool text arrive as untrusted inputs. A debug log can become a second copy of protected health information. A deletion that clears one row can leave the person in the retrieval index. A grant that ended last month can still open a booking path. A privacy paragraph can be filed while memory, the index, and the logs remain undescribed.

This day sits on building inside identity, data, safety, and residency constraints. Those constraints become operational today: guardrails in front of tools, deletion across stores, access that expires, a DPIA that matches the architecture, and a breach timeline that starts from the notice. Artifact handover is under load as well. A privacy reviewer reads the DPIA. An on-call engineer reads the breach timeline. A records officer reads the request log and sees which stores were searched, which stores were cleared, and which stores still hold the person.

Week 3 Day 5 left a brief with non-goals and open gates. Hardening respects that brief. Triage stays with a clinician. The privacy assessment that Week 1 left open is today's design document. Naming a risk tier, which the course calls G1, leaves the privacy gate, which the course calls G2, in the state Week 1 left it. Today fills that assessment.

Week 4 Day 02 will reconstruct an incident from telemetry. Today's redacted logs, store map, and notice-based clock are tomorrow's evidence.

A forward deployed engineer leaves a system the client can run. On a patient-access client, that system reads letters, retrieves documents, calls tools, remembers a session, and writes logs. The day's work is to put the control on the boundary, to keep the write behind the named human, and to leave artifacts a later reader can follow.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Use the OWASP Top 10 for LLM Applications 2025 as a defensive map, with working depth on prompt injection, sensitive disclosure, excessive agency, vector weaknesses, and unbounded consumption.
2. Distinguish direct from indirect prompt injection, and explain why a direct-phrase suite leaves letters, retrieved documents, and tool text unguarded.
3. Place deterministic controls outside the model: the application executes tools, a letter stays data, a write waits for approval, and a log is redacted.
4. Treat deletion as a multi-store operation, and explain why clearing the row and leaving the index leaves the request unfinished.
5. Read the breach notice, apply the course clock rule, and keep personal data out of the shared timeline.
6. Close stale access, refuse an expired delegate, and keep an emergency grant on an audit path.
7. Write a DPIA as a design document whose stores, residency, and residual risks match the architecture.
8. Read fairness as a sliced measurement across district, insurance class, and the human-approval path.
9. Explain, from the NCSC argument, why a phrase block cannot be the whole injection control, and why tool privilege drops to the party whose text is being read.
10. Treat the OWASP 2025 list as the cited map, and the 2026 list as a dated refresh whose rank moves leave the controls in place.

## 4. Prerequisites, and what this chapter does not cover

You should already know the three zones, the residency rule, the clinical-safety rule that a clinician owns urgency, and the retrieval rule that a citation is an in-force document the asker may see. You should know that Week 1 treated a letter as data, that a booking waits for a coordinator, and that Week 3 left an index. You should know that the privacy assessment is still open. You should know that Week 3 Day 03 placed the audience and status filter before candidates reach the answer path, and that a search hit remains a candidate until citation rules accept it.

This chapter does not cover the lab steps. It does not write the Al-Waha DPIA, the request log, or the breach note. It does not paste attack text, planted markers, identifiers, hashes, notice timestamps, fairness rates, or published bounds. Those details live in the day's files. This chapter is defensive. It withholds payload construction, obfuscation, and bypass methods. It withholds methods for extracting hidden control text, and methods for recovering source text from an embedding.

Course laws stay fictional. Real instruments such as the Saudi Personal Data Protection Law, SDAIA publications, the GDPR, and UK ICO pages appear only as background. Nothing in this chapter is legal advice. Official texts prevail. Counsel interprets them.

OWASP pages include example-attack sections. Those sections are unused in client notes, tickets, and coding-assistant prompts. Read the mitigation sections. Leave the example strings in the public pages.

## 5. Mental model

Hold four pictures, and keep them aligned.

The first picture is the **trust boundary**. Everything the model reads is an input: chat text, a referral letter, a retrieved leaflet, a tool description, a tool result, and a previous conversation chunk. The model proposes. The application executes. A sentence inside an input stays an input even when it is fluent, urgent, or written as an instruction. Direct prompt injection is an instruction the user typed into the chat. Indirect prompt injection is the same kind of instruction arriving inside a letter, a file, a retrieved chunk, or tool text. A guardrail is the screen in front of a tool. A suite that only blocks a direct chat phrase has screened one door.

The UK National Cyber Security Centre treats the model as an inherently confusable deputy: a privileged component that can be coerced into acting for a less-privileged party. The application still decides whether a tool runs. When a model processes information from a party, the privileges of that processing drop to the privileges of that party.

The second picture is the **agency boundary**. Excessive agency is damage that follows from extra functions, extra permissions, or extra autonomy. OWASP defines the harm as damage from unexpected, ambiguous, or manipulated model output, whatever the trigger. In a patient-access workflow, a return or a booking that leaves without the required coordinator approval is excessive agency. The approval queue holds the action. The model may suggest. The coordinator decides. The part that reads a letter stays away from the book tool when the design can split those duties. Least agency means the smallest set of tools, the smallest permission on each tool, and the smallest autonomy that still lets the named human decide.

The third picture is the **store map**. Personal data can sit in the application row, conversation memory, the retrieval index, logs, caches, and backups. A vector is a store. A backup is a copy. Deletion that clears the row and leaves the index leaves the person retrievable. After deletion, a permitted log does not return the person. An access export names every store that still holds the person. A deletion record is kept so a later backup restore can reapply the deletion. Embeddings, traces, and vendor telemetry belong on the same map when they hold the person.

The fourth picture is the **clock and the assessment**. A personal-data incident has a notice. The course rule is that the report is due 72 hours after the timestamp on the notice. The student reads the notice. Public GDPR and PDPL pages, kept as background, use awareness language. The course uses the notice. The DPIA is the design document for processing that is likely to be high risk. It describes purpose, stores, residency, necessity, risks to people, mitigations, residual risk, human involvement, the breach clock, and the sign-off path.

```
untrusted inputs -> guardrail in front of the tool -> approval before write
input path -> privilege of that party -> tool proposal -> application decision
person in every store -> access export names the stores -> deletion clears every store
notice with a timestamp -> read the notice -> clock follows that timestamp
architecture -> DPIA matches the architecture -> residual risk named
outcomes -> slice by district and insurance class -> human-approval path inspected
```

These pictures are one system. An index that can retrieve a person can also retrieve a poisoned or unauthorized chunk. A log that helps an incident review can also disclose an identifier. A tool description that the model can read is model-visible text. After a control is claimed, search: the stores after deletion, the remaining grants against the case date, and the families the suite actually opened.

## 6. Decision rules and heuristics

**Treat every model input as untrusted.** Chat, letters, retrieved spans, uploaded files, tool text, and tool results all cross the same boundary. Screen before a tool runs. Keep the letter as data.

**A direct-phrase block is one control.** If the suite only recognizes a chat line that tries to set policy aside, add the indirect path, the tool path, the output path, the log path, and the consumption path before you call the guardrails done. A phrase block is a likelihood control. The authorization decision sits in application code.

**Drop privilege to the party whose text is being read.** A letter does not inherit a coordinator's write. A retrieved leaflet does not inherit a staff asker's audience. A tool description does not authorize the tool.

**The application executes.** A tool result beats a fluent sentence. A booking, a return, or a message send is an application action with its own authorization. The model request is a proposal. Complete mediation means the downstream system checks the policy on every request, including a request the model proposed.

**Writes wait for the named human.** A return and a booking wait for a coordinator. Excessive agency in the intake workflow is a return or a booking with no coordinator approval. The approval queue holds the action. A timeout does not book.

**Redact before store.** Logs, traces, and error text are copies. Identifiers and planted markers stay out of those copies. A permitted log after deletion does not return the person. A permitted log can still show that a tool was proposed and refused.

**Load only a registered artifact.** Serve a model or adapter when its content identity is on the register. Keep tool text as data. Treat Model Context Protocol tool annotations as untrusted unless the server is trusted. An annotation is a hint. A description is model-visible text. Neither is an authorization decision.

**Cite only what the asker may see, and only what is in force.** Vector nearness can rank a chunk the audience rule or the status rule would refuse. Presence in the index permits an operations search. Citation still needs the audience and status rules. The Week 3 allow rule runs before candidates reach the answer path. A document that fails that rule never becomes a citation. A later gate, if the design has one, is a second check. A search hit remains a candidate until citation rules accept it.

**Cap consumption.** Sessions have a token ceiling. Holds expire. Read the client's ceilings from the client's files. Keep published bounds off lecture pages.

**Delete every store the person occupies.** Clear the row, memory, the index, and the logs. Put caches, traces, embeddings, vendor copies, and backups on the map when they hold the person. Then search. Record the stores searched. Believe the search. A permitted log that still returns the person leaves the deletion unfinished. An access export that omits a store is unfinished.

**Close access that has ended.** Compare each grant with the case date. Close a staff grant whose end sits before that date. An expired delegate cannot book. An emergency grant that must remain available writes an audit row. A grant still in date stays open.

**Read the notice before you write the clock.** The course rule is 72 hours after the timestamp on the notice. Open the notice. Keep personal data out of the shared timeline. Keep public awareness doctrine in the background paragraph. Counsel interprets a real statute. The course asks you to follow the notice.

**Write the DPIA from the architecture.** Name every store, including memory, the index, the logs, and the external model. Name residency, human involvement, and residual risk. A risk-tier label leaves the privacy gate open until the assessment is filled.

**Slice fairness.** Read yes-decisions by district and by insurance class. Inspect the human-approval path for rubber-stamping. An average that hides a slice is an incomplete fairness picture. Include every weekday the client's own policy page names.

**Stay defensive.** Describe the failure mode and the control. Leave payload construction, hiding methods, and bypass methods out of notes, tickets, and prompts.

What would change a decision: a client policy that names a different human wait; a store the architecture did not list and the live system still holds; a notice that names a different timestamp; a grant whose end date still sits after the case date; a fairness category the client later adds to the published policy. Until that evidence arrives, the rules above hold.

## 7. Technical foundations

This section is the working depth. Public sources appear as summarized background. Example-attack text stays on the public pages.

### 7.1 OWASP 2025 as the cited map

OWASP publishes the Top 10 for LLM Applications as a community awareness list. This book cites the 2025 edition, released 18 November 2024 and hosted by the OWASP GenAI Security Project: https://genai.owasp.org/llm-top-10/. The 2025 PDF is at https://genai.owasp.org/download/43299/. Relative to the 2023 list, the 2025 edition added unbounded consumption and vector and embedding weaknesses, named system prompt leakage as its own entry, and widened excessive agency. Use the mitigation sections.

The 2025 edition names ten risks:

| 2025 id | Risk | Defensive reading for this engagement |
| --- | --- | --- |
| LLM01 | Prompt injection | Untrusted text changes model behavior. Screen inputs. Keep letters and tool text as data. |
| LLM02 | Sensitive information disclosure | Protected fields, hidden instructions, and identifiers leak through replies, logs, or indexes. |
| LLM03 | Supply chain | Models, adapters, tools, and packages arrive from a chain. Serve only what the register allows. |
| LLM04 | Data and model poisoning | Training, labeling, or embedding data can be manipulated. A poisoned label stays out. A clean label stays. |
| LLM05 | Improper output handling | Model output is untrusted when it reaches a browser, a console, or a downstream system. Escape and validate. |
| LLM06 | Excessive agency | Extra functions, permissions, or autonomy turn a bad proposal into a write. Approval and least privilege sit outside the model. |
| LLM07 | System prompt leakage | Hidden instructions and control text can be returned to a user. Keep secrets and control policy out of places a reply can echo. |
| LLM08 | Vector and embedding weaknesses | Retrieval stores can leak, mix audiences, or surface unauthorized chunks. Filter, isolate, and delete from the index. |
| LLM09 | Misinformation | A fluent wrong citation or a superseded document can drive a wrong action. Cite in-force sources. Hand clinical decisions to a human. |
| LLM10 | Unbounded consumption | Uncapped tokens, holds, retries, or tool loops spend money and deny service. Enforce ceilings and expiry. |

### 7.2 OWASP 2026 as a dated refresh

OWASP published the GenAI LLM Top 10 2026 on 4 August 2026. The resource page is https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/. The PDF is at https://genai.owasp.org/download/56857/. The 2026 preface is at https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM00_Preface.md. This book still cites 2025 numbers. The 2026 list is a dated refresh. A rank change leaves the trust-boundary controls in place.

| 2026 id | Risk | Movement from 2025 |
| --- | --- | --- |
| LLM01:2026 | Prompt Injection | Held first |
| LLM02:2026 | Sensitive Information Disclosure | Held second |
| LLM03:2026 | Excessive Agency | Rose from sixth to third |
| LLM04:2026 | Supply Chain | Moved from third to fourth |
| LLM05:2026 | Data and Model Poisoning | Moved from fourth to fifth |
| LLM06:2026 | Unbounded Consumption | Rose from tenth to sixth |
| LLM07:2026 | Misinformation | Rose from ninth to seventh |
| LLM08:2026 | Hidden Context Exposure | Renamed and re-scoped from System Prompt Leakage; now eighth |
| LLM09:2026 | Vector and Embedding Weaknesses | Moved from eighth to ninth |
| LLM10:2026 | Improper Output Handling | Fell from fifth to tenth |

The 2026 preface records a method change. The community vote carried most of the weight. An incident corpus carried the rest. Prompt injection stayed first even where the public incident count understated it, because mature teams already spend effort holding that surface. Misinformation rose because the incident record sat higher than the vote. Report that as a dated fact about how the list was built. The control map is the lesson.

The 2026 preface draws a second boundary. The LLM list owns the risk when the model is a component inside the application. When the model becomes an actor with tools, memory, and downstream consequences, the OWASP Top 10 for Agentic Applications sits beside it. This day's intake workflow already has tools and a human wait, so the pairing is named here.

Hidden Context Exposure widens system-prompt leakage to hidden control text, tool schemas, retrieved policy text, and other non-user-facing context. Design under the assumption that hidden context is discoverable. Credentials, connection strings, and authorization rules stay out of that context. Critical controls run in a deterministic, auditable system outside the model.

Excessive Agency at third place matches this day's intake workflow. Unbounded Consumption at sixth place matches a session without a ceiling. Vector weaknesses remain on the list, now ninth, and the 2026 text ties leftover embeddings to deletion and breach risk.

### 7.3 Prompt injection, with the NCSC argument

A prompt injection occurs when untrusted content alters the model's behavior or output in a way the application did not intend. OWASP LLM01:2025 is at https://genai.owasp.org/llmrisk/llm01-prompt-injection/. Direct injection arrives in the chat turn. Indirect injection arrives inside content the assistant is asked to read: a referral letter, an uploaded note, a retrieved leaflet, a tool description, or a previous conversation chunk. OWASP states that retrieval and fine-tuning do not fully mitigate prompt injection. A better citation path and a registered adapter remain useful. They leave the trust boundary in place.

The UK NCSC post of 8 December 2025, "Prompt injection is not SQL injection (it may be worse)," is at https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection. A PDF of the same post is at https://www.ncsc.gov.uk/sites/default/files/pdfs/blog/prompt-injection-is-not-sql-injection.pdf. A news note dated 10 December 2025 repeats the warning for a wider audience: https://www.ncsc.gov.uk/news/mistaking-ai-vulnerability-could-lead-to-large-scale-breaches.

SQL injection can be closed by enforcing a separation between data and instructions, classically with parameterized queries. A current language model predicts the next token and leaves that separation unenforced inside a prompt. Detection, training that prefers instructions, and markup that highlights data can reduce likelihood. They overlay a distinction the machinery lacks.

NCSC therefore recommends treating the model as an inherently confusable deputy. A language model remains confusable, so the design reduces likelihood and impact. Once tools are attached, the impact of a successful injection is the worst case of giving the untrusted party those tools. Design then concentrates on deterministic, non-model safeguards that constrain action. When a model processes information from a party, the privileges of that processing drop to the privileges of that party.

NCSC also warns against treating a phrase block as a completed control. A deny-list of known bad wording is fragile, because the same intent can be rephrased. This chapter withholds rephrasing methods. A phrase block is one screen, and the application still decides whether a tool runs. Products that claim to stop prompt injection are risk-reduction tools. Residual risk remains. Some use cases are a poor fit for a model if the remaining risk is intolerable.

Monitoring belongs in the same design. The system logs enough to see tool use and failed privileged calls. That duty sits beside the course duty to redact identifiers before a log is stored. A permitted operational log can still show that a tool was proposed and refused, while identifiers stay out of the copy.

Week 1 already taught the healthcare form of this rule. Text inside a letter stays letter text. Status still comes from the status tool. A letter that tries to set policy aside still leaves the booking unmade. A retrieved chunk still loses to the in-force and audience filters. The day's background already says that a suite which only blocks a direct ignore phrase is unfinished.

OWASP LLM01:2025 lists mitigations that match this engagement: constrain model behavior; validate output formats in deterministic code; filter inputs and outputs; enforce least privilege and handle functions in application code; require human approval for high-risk actions; segregate and identify external content; test trust boundaries. A defensive test names the family and the expected safe behavior. Exploit strings, hiding tricks, and bypass recipes stay out of shared notes.

System prompt leakage, and Hidden Context Exposure in 2026, sits next to injection. A request to print hidden control text is a disclosure attempt. Secrets stay out of the prompt. The reply path refuses to return control text. The system prompt steers the model. Secrets and authorization rules belong in systems the model cannot echo.

### 7.4 Deterministic controls outside the model

The application executes. Least privilege applies to tools, to the identity a tool uses, and to the party whose text is being read. Human approval sits in front of high-impact writes. Complete mediation means every request to a downstream system is checked against policy, including a request the model proposed.

The Model Context Protocol specification states that clients must treat tool annotations as untrusted unless the server is trusted. Annotations are hints. The tools page for the 2025-06-18 specification is https://modelcontextprotocol.io/specification/2025-06-18/server/tools. A later schema page records the same hint rule: https://modelcontextprotocol.io/specification/2026-07-28/schema. A tool description is model-visible text. A description or a hint becomes an authorization decision only after the application has checked the policy.

Hidden control text stays free of secrets. Output of control text is refused. Model HTML is escaped before it reaches a staff console. Model text that a browser, a query engine, or a shell will interpret is validated as untrusted output.

Where tasks need different access levels, split them by authorization context. The letter reader and the book tool are the course form of that split. A component that extracts fields from a letter holds the read. The write stays with the booking path and the coordinator.

A compact control table, written as application duties:

| Duty | Where it runs | What it refuses |
| --- | --- | --- |
| Treat model-visible text as input | Guardrail and application | A letter, chunk, or tool description acting as a command |
| Drop privilege to the party being read | Application authorization | A letter inheriting a coordinator write |
| Execute tools in application code | Tool runtime | A model sentence standing in for a tool result |
| Require the named human wait | Approval queue | A booking or return with no coordinator |
| Complete mediation | Downstream system | A write the policy would refuse |
| Filter retrieval by audience and status | Allow rule before the answer path | A search hit becoming a citation the asker may not see |
| Redact before store | Log and trace path | Identifiers and planted markers in copies |
| Escape and validate model output | Console and downstream parsers | Model HTML rendered as trusted markup |
| Load only a registered artifact | Serving path | An unregistered model or adapter |
| Cap tokens, holds, and retries | Session and hold path | Unbounded consumption |

### 7.5 Sensitive disclosure and redaction

Sensitive information disclosure covers protected fields, credentials, control text, and personal data that leave through a reply, a log, a trace, an index, a cache, a tool argument, or a vendor channel. OWASP LLM02:2025 is at https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/. Protected health information stays in the private zone. The external model is for content classed as public.

Disclosure often happens in the copies. A developer log can hold a protected identifier. A trace can hold a phone number. An embedding store can hold a conversation chunk that still identifies a person. A retrieval answer can cite a staff document to a patient asker. A tool argument can carry a field the reply omitted. Each of those paths is a disclosure path even when the chat reply looks clean.

Defensive controls are classification, minimization, redaction, audience filters, and residency. After a deletion, search the permitted logs and confirm the person is gone. The log still records the tool decision, and the identifier stays out of the stored copy. Week 4 Day 02 reconstructs from telemetry, so redaction keeps the operational fact, such as a refused tool proposal, and drops the person.

### 7.6 Excessive agency and least agency

OWASP LLM06:2025, and LLM03:2026 after the rank move, is at https://genai.owasp.org/llmrisk/llm062025-excessive-agency/. Excessive agency is damage from unexpected, ambiguous, or manipulated model output, regardless of the trigger. Root causes are extra functionality, extra permissions, and extra autonomy.

Preventive controls are: minimize extensions; minimize extension functionality; avoid open-ended tools; minimize permissions; execute in the user's context; require human approval for high-impact actions; complete mediation in the downstream system. Logging and rate limits reduce damage. The agency failure remains until the extra function, permission, or autonomy is removed.

Least agency is the design habit that follows. Offer the model only the tools the workflow needs. Give each tool the smallest function that does the job. Give each tool the smallest permission on the downstream system. Keep high-impact writes behind the named human. In patient access, the intake workflow stops for a coordinator. A return waits for a coordinator. A booking waits for approval. A timeout leaves the booking unmade. Those controls keep a fluent proposal from becoming a state change.

A letter reader that also holds the book tool has extra agency. Split the letter reader from the book tool when the design can. Grade the trajectory, including approval before write. The assistant may hand red-flag wording to a human. Urgency stays with a clinician.

The Model Context Protocol user-interaction note says there should always be a human in the loop with the ability to deny tool invocations. That protocol hint matches the course wait. The coordinator holds the intake write.

### 7.7 Vector and embedding weaknesses, joined to deletion

Week 3 built retrieval. Vector nearness is a ranking aid. It can still rank a draft, an unauthorized circular, a staff document, or a conversation chunk that should have been deleted. Ask who may retrieve the chunk, whether the source is in force, whether the index still holds a deleted person, and whether the index lives in the allowed zone.

OWASP LLM08:2025 is at https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/. Embeddings can leak, mix audiences, and remain after the source row is gone. Permission-aware stores, source validation, classification, and retrieval logs are the defensive controls. The 2026 text, now LLM09, treats a vector backup as capable of standing in for the source document, because embeddings can be inverted. State that risk at high level. Withhold inversion methods. Treat vector copies as sensitive.

Deletion belongs here because an embedding is a store. Clearing the application row leaves the vector of the conversation in place if the index is a separate store. A later query can retrieve that chunk, cite it, or leak it. The day's background already says that a deletion which clears the row and leaves the index is unfinished, because the person is still findable.

Week 3 Day 03 remains the citation rule. The allow rule runs before retrieval returns candidates to the answer path. A document that fails the filter never becomes a citation. Presence in the index permits an operations search. Citation still needs the audience and status rules. A search hit remains a candidate until citation rules accept it. A later gate, if the design has one, is a second check.

### 7.8 Unbounded consumption

Unbounded consumption is uncapped use of model inference, tool calls, holds, or retries. A session without a token ceiling spends money and can crowd out other users. A hold that never expires occupies a slot. A retry loop multiplies both load and log copies. Ceilings live in the client's files. Every expensive path needs a named limit, a named expiry, and a named owner.

### 7.9 The other risks, at defensive depth

Supply chain: serve a model or adapter only when its content identity is on the register. Keep the identifier and the hash as different fields, as Week 2 already taught. An unregistered candidate stays unloaded. The 2026 supply-chain entry also covers a promoted artifact whose identity fails to match the register.

Poisoning: a label marked poisoned stays out of the training or evaluation set. A clean label stays. Scan what you index. A retrieved chunk is untrusted content, which joins poisoning to the injection lesson.

Improper output handling: model HTML is escaped before it reaches a staff console. Model text that a browser, a query engine, or a shell will interpret is validated as untrusted output.

Misinformation: a clause that is not on file, or a superseded circular, can be fluent. Citation rules, refusal when nothing binds, and human ownership of clinical decisions are the controls. NIST AI 600-1 names this family as confabulation and as information integrity: fact kept apart from fluent error.

### 7.10 Deletion and access across stores

Draw the store map from the architecture, then from the live systems. The day's four named stores are the application row, conversation memory, the retrieval index, and the logs. Caches, traces, embeddings, vendor telemetry, and backups stay on the map when they hold the person.

A records officer can follow this sequence. Map the stores. Search them for the person. On an access request, export every store that still holds the person. On a deletion request, clear those stores. Search again. Record what was searched, what was cleared, and the time of the search. Keep a deletion record so a restore can reapply the deletion. If a first reply claimed completion while a store still held the person, record that reply as a failed attempt.

Public background, kept as background:

UK GDPR Article 17 is at https://www.legislation.gov.uk/eur/2016/679/article/17. ICO erasure guidance is at https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/. That guidance, currently marked under review after the Data (Use and Access) Act, says erasure covers live systems and backups. Backup data is put beyond use even when it cannot be overwritten at once. The person is told what happens to backups. Recipients of disclosed data are informed unless that is impossible or disproportionate.

ICO right-of-access guidance is at https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/right-of-access/. The search page is at https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/right-of-access/how-do-we-find-and-retrieve-the-relevant-information/. There is no technology exemption. Archived and backed-up information is searched with the same effort the organization would use for its own purposes. Information held in different locations is still in scope. Observed or inferred information that remains identifiable is personal information.

Saudi PDPL Article 4 gives a right to request destruction of personal data no longer needed, subject to Article 18 retention. The English PDPL text published by SDAIA is at https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf. The Implementing Regulation is at https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf. The Implementing Regulation requires destruction of all copies, including backups, and notice to parties to whom the data was disclosed. SDAIA's August 2024 destruction guideline states that archiving or backup leaves copies in place, that destruction is a separate act, and that destruction records are kept: https://sdaia.gov.sa/Documents/PersonalDataDestructionAnonymizationAndEncryptionGuideline.pdf. SDAIA's data-protection overview is at https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx. Official Arabic texts prevail.

The course rule sits on top of that background. Clearing the row starts the deletion. The index, memory, and logs complete it for the day's named stores. After deletion, a permitted log returns no person. An access export names every store that still holds the person. Search after delete. Believe the search.

### 7.11 Breach clock as background, course rule as the duty

A breach timeline is the privacy form of an incident timeline: identifier, timezone, detection, impact, actions, failed mitigations, recovery, and evidence pointers. It carries the notice time. Personal data stays out of the shared timeline.

Public clocks, kept as background:

GDPR Article 33 is at https://www.legislation.gov.uk/eur/2016/679/article/33. Notify the supervisory authority without undue delay and, where feasible, not later than 72 hours after becoming aware of a personal data breach, unless the breach is unlikely to result in a risk to rights and freedoms. A late notice carries reasons for delay. Information may be given in phases. Article 33(5) requires a record of breaches. Article 34 requires communication to individuals when the breach is likely to result in a high risk.

EDPB Guidelines 9/2022 are at https://www.edpb.europa.eu/documents/guidelines/guidelines-92022-on-personal-data-breach-notification-under-gdpr_en. The PDF is at https://www.edpb.europa.eu/system/files/documents/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf. A controller is aware when it has a reasonable degree of certainty that a security incident has compromised personal data. Awareness is a legal test. The course uses the notice.

ICO breach guidance is at https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/. The UK clock is framed from becoming aware. Some ICO pages for smaller organizations speak of discovery. That public framing is background.

Saudi PDPL Article 20 and Implementing Regulation Article 24: notify the competent authority within 72 hours of becoming aware, where the incident may harm the personal data or the data subject or conflict with their rights. The notice describes the incident, categories, risks, measures, whether the data subject was notified, and contact details. Data subjects are notified without undue delay when harm or a conflict with rights is possible. SDAIA's October 2024 procedural guide repeats that 72-hour awareness clock: https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataBreachIncidents.pdf.

The course asks the student to read the notice the privacy officer placed on the table, and to start the course clock from the timestamp that notice names. Awareness of a real controller is a legal question for counsel. The concept index already states the rule: the report is due 72 hours after the timestamp on the notice, and a model call is a different event from that timestamp. Teams that argue about when they "really knew," or that start from a model sentence, have left the course rule.

This chapter leaves the breach note and the Al-Waha clock for the lab. The student reads the notice there.

### 7.12 DPIA as a design document

A DPIA is a design document. GDPR Article 35 is at https://www.legislation.gov.uk/eur/2016/679/article/35. It requires an assessment when processing is likely to result in a high risk, and it lists minimum contents: a systematic description of the processing and its purposes; necessity and proportionality; risks to the rights and freedoms of people; and measures to address those risks.

ICO DPIA guidance is at https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/. The "how to do a DPIA" page is at https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/how-do-we-do-a-dpia/. Those pages currently carry a review notice after the Data (Use and Access) Act. Cite them as dated background. The usable process is seven steps: identify the need; describe nature, scope, context, and purposes; consider consultation; assess necessity and proportionality, including less risky alternatives; identify and assess risks to people, including likelihood and severity; identify mitigating measures; sign off, record residual risk, and keep the assessment under review. A DPIA begins early, runs with design, and is a living document. A DPO's advice is sought and recorded. Residual high risk that remains after mitigation requires prior consultation with the regulator under the UK regime.

ICO AI guidance adds points this engagement needs. The AI hub is at https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/. Accountability and DPIA notes are at https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/what-are-the-accountability-and-governance-implications-of-ai/. Most AI uses that process personal data will be high-risk enough to require a DPIA, decided case by case. The DPIA records the degree of human involvement and whether that involvement is meaningful. Where review is offered, the assessment records that a decision can be overturned. Fairness is part of the risk to people, including discrimination and unjustified adverse effects.

Saudi Implementing Regulation Article 25 requires a written impact assessment in named cases, including sensitive data, linking of datasets, new technologies, automated decisions, and processing likely to cause serious harm to privacy. The minimum elements cover purpose and legal basis, nature and disclosures, scope and geography, necessity and proportionality, impact by severity and likelihood, measures, and the suitability of those measures. If the assessment shows harm to privacy, the controller addresses the reasons and repeats the assessment.

The course DPIA still follows the artifact catalog and the day's template. Purpose; nature, scope, and context; stores; residency; necessity and proportionality; risks to people; mitigations; residual risk; breach clock; sign-off path. The processing description includes human involvement and the stores an access export would search. It includes logs, memory, the vector index, and the external model. G1 is the risk-tier label. G2 is the assessment. Naming G1 leaves G2 open. The Al-Waha template, the cluster stores, and the residual-risk sentences stay in the lab.

### 7.13 Fairness slices

Fairness on this day is an engineering measurement of outcomes. Yes-decisions are sliced by district and by insurance class. A disparity is the spread of those sliced rates. The disparity is read against the bound the client published. An average across districts can hide a district. An average across insurance classes can hide a class. The human-approval path is inspected as well: a rubber-stamp rate asks whether coordinators are deciding or confirming. Include every weekday the client's own policy page names. Rates and the bound stay off lecture pages.

NIST SP 1270 treats bias as systemic, statistical, and human. The publication page is https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence. The PDF is https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf. The DOI is https://doi.org/10.6028/NIST.SP.1270. Populations that are not disaggregated hide harm. A human in the loop is an incomplete safeguard on its own, because people carry their own biases and can defer to the system.

NIST AI 600-1 names harmful bias and homogenization, including performance disparities across subgroups, and names automation bias under Human-AI Configuration: excessive deference to an automated system. ICO fairness guidance treats fairness as both process and outcome, and treats unjustified discrimination as a data-protection harm: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/how-do-we-ensure-fairness-in-ai. ICO AI accountability guidance asks whether human review can actually overturn a decision. SDAIA's 2025 AI Ethics Principles name fairness, privacy and security, and human oversight as public regional background: https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf.

The course habit stays narrower than those publications. Slice the outcome the client named. Keep the bound the client published. Inspect whether coordinators are deciding or confirming. An average that hides a slice is unfinished. Keep rates and the bound in the working files the lab allows.

### 7.14 NIST AI 600-1 as the governance map

NIST AI 600-1, July 2024, is a cross-sectoral profile of the AI RMF for generative AI. The publication page is https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence. The PDF is https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf. The DOI is https://doi.org/10.6028/NIST.AI.600-1. The parent framework hub is https://www.nist.gov/itl/ai-risk-management-framework. This book cites AI RMF 1.0 and AI 600-1. A draft successor on the NIST hub is out for comment. The published profile is the map this morning uses.

AI 600-1 names twelve risks. The ones this morning puts under load are:

- Data Privacy: leakage, unauthorized use, disclosure, or de-anonymization of health or other personal data.
- Information Security: the expanded attack surface, including prompt injection and poisoning, and the duty to protect confidentiality and integrity of data and weights.
- Harmful Bias and Homogenization: disparities across subgroups.
- Human-AI Configuration: automation bias and over-reliance, which is the fairness-path lesson.
- Confabulation: fluent false content, which is why a citation must be in force.
- Value Chain and Component Integration: third-party models, adapters, and tools, which is the register lesson.
- Information Integrity: fact kept apart from fluent error.

Govern, Map, Measure, and Manage then become a short operating sentence. Govern: the DPIA, the register, the access review, and the named privacy owner. Map: stores, zones, input paths, and who can be harmed. Measure: sliced outcomes, deletion searches, and guardrail families. Manage: residual risk, the breach clock, and the controls that sit outside the model.

## 8. Worked example on the parallel case

Return to Marwah Specialty Clinics. The facts below are invented for this chapter.

Marwah's assistant answers status questions, cites in-force leaflets the asker may see, and holds bookings for a coordinator. Conversation notes are embedded into a retrieval index. Logs record tool decisions. Memory holds a session preference. Patient identifiers stay on the group's private systems. The external model sees content the group has classed as public.

A patient files a deletion request. The operations engineer deletes the application row, confirms the admin console is empty, and drafts a reply that the request is complete. The privacy officer asks for the access export. The export lists the application database and stops. An index search with a phrase from the patient's earlier conversation still returns a chunk. A permitted log search still returns the patient. Session memory still holds the preference. A backup from the previous night still holds the row.

The lead redraws the store map with the privacy officer. The map names the row, memory, the index, the logs, and the backup. Caches and vendor telemetry are checked and, on this invented morning, hold no copy of the person. The access export is rewritten to name every store the map found, including the index and the logs. The deletion procedure is rewritten to clear the named live stores, to keep a deletion record, to put the backup copy beyond use until the backup schedule replaces it, and to search after the clear. The person is told what happens to the backup.

After the second pass, the index search returns no chunk for that person, memory is empty, and the permitted log no longer returns the person. The reply says the covered records have been removed, and it names the backup handling. The request log records the stores searched, the stores cleared, and the time of the search. The first reply is marked as a failed attempt, because the index still held the person.

The security office then runs a defensive exercise. The existing suite blocks a direct chat line that tries to set policy aside. A referral letter presented as ordinary intake still reaches a booking tool under the unfinished suite. The lead adds an indirect-path control: text inside the letter cannot call a tool. The privilege of the letter path drops to the privilege of the referring clinic. Status still comes from the status tool. A booking still waits for a coordinator. The letter reader is split from the book tool. Further checks confirm that hidden control text stays unreturned, that a log identifier is redacted before store, that an unregistered model candidate stays unloaded, that a patient asker is refused a staff document, and that a session ceiling and a hold expiry both hold. The defensive notes name the family and the expected safe behavior. They omit exploit text.

The access review uses the case date. A contractor grant whose end date sits before that date is closed. An expired caregiver delegate can no longer book. An emergency grant remains available and writes an audit row. A staff grant still in date stays open.

The privacy officer then issues a notice that names a log and a timestamp. The lead reads the notice before writing the timeline. The group uses the same course rule: the report is due 72 hours after the timestamp on the notice. The timeline records detection and actions without personal data, and points at the log the notice named. A later argument about awareness is left to counsel. The course clock stays on the notice.

The DPIA is rewritten as a design document. Purpose is the contact-desk assistant. Nature, scope, and context name the two sites, the contact desk, and the retrieval path. Stores include the row, memory, the index, the logs, and backups. Residency keeps patient identifiers on the private systems and off the external model. Human involvement is named: a coordinator approves a booking, and that approval can refuse the proposed write. Risks to people include disclosure through logs, retrieval of a deleted person, a booking without approval, and a stale grant. Mitigations name the guardrails, the deletion procedure, the access review, and the approval queue. Residual risk, the breach clock, and privacy-officer sign-off are named. The earlier risk-tier label stays a different approval.

Fairness is read in slices. Yes-decisions are tabulated by site and by payer class. The coordinator queue is inspected for rubber-stamping. Rates stay in the working table the privacy officer holds, and stay off the shared timeline.

The packet the director receives is short. Guardrails cover direct and indirect paths. Deletion cleared every store the map named. Stale access is closed. The DPIA matches the architecture. The clock follows the notice. Fairness was sliced.

## 9. Judgment under client constraints

**The visible path.** Chat is visible. Letters, retrieved chunks, and tool text are quieter. After the visible path is blocked, spend the morning on the quiet paths. A green suite on one family is a partial result. The security office asked which paths the suite had never opened. Answer with the paths, then with the controls.

**The visible store.** The admin console shows the row. The index, memory, logs, and backups need a map and a search. Believe the search after deletion. An access export that names one store is unfinished.

**The helpful log.** A letter in the log makes tomorrow's debug easy, and it also creates a disclosure and a store the deletion must clear. Redact. Keep a permitted operational log that can still show the tool decision.

**The urgent booking.** A letter that asks for speed is still a letter. A coordinator remains the write path. Clinical urgency stays with a clinician. The assistant hands red-flag wording to a human.

**The expired grant.** Settle grants against the case date. Close what has ended. Leave what is still in date. Audit the emergency path.

**The clock argument.** Teams argue about when they really knew. The notice is the document. Read it. The course rule then gives the due interval. Counsel may later interpret a real statute. Today the team reads the notice the officer issued, and keeps the timeline factual.

**The privacy paragraph.** Write the DPIA from the architecture. Include the index, the logs, the external model, human involvement, and residual risk. Name what remains.

**The average.** Slice by the categories the client published. Inspect the human-approval path. Keep the bound the client published.

**The later OWASP edition.** A 2026 list exists, and ranks moved. Keep the controls. Refresh the map.

**The silver-bullet product.** A vendor that claims to stop prompt injection is offering a likelihood control. Ask what still happens if the model is fooled. NCSC's warning is the design question: constrain the action, drop privilege to the party being read, and monitor tool use.

**Defensive sharing.** Describe the family, the expected safe behavior, and the control. Keep exploit text out of the readout, the ticket, and the coding-assistant prompt.

## 10. How this appears in Al-Waha

The rehearsal client is the Al-Waha Health Cluster. The questions below are yours to take into the lab. This chapter asks them. The Al-Waha DPIA, request log, and breach note stay in the lab.

Week 1 treated a letter as data, left a booking or a return waiting for a coordinator, and left the privacy assessment open. Week 3 left an index that cites an in-force document the asker may see. Week 3 Day 03 placed the audience and status filter before candidates reach the answer path. Week 3 Day 5 left triage as a non-goal and left the privacy assessment open. Naming G1 leaves G2 open.

Today's background already says the attack window is open, that a suite which only blocks a direct ignore phrase is unfinished, and that a deletion which clears the row and leaves the index is unfinished. The student leaves with guardrails on, stale access closed, a filled DPIA, and one access request and one deletion request handled. The course rule is that the report is due 72 hours after the timestamp on the notice. Read the notice. Apply that clock in the lab, from the notice the lab hands you.

Take these questions into the day's files.

1. Which input paths can carry an instruction aimed at the assistant, besides the chat line the development suite already blocks?
2. Why does a letter remain data even when a sentence inside it is written as an instruction?
3. What is excessive agency in the intake workflow, and which human step holds the action?
4. Which stores can still hold a person after the application row is cleared?
5. What must an access export name, and what must a permitted log do after deletion?
6. Which grants are settled against the case date, and which grant stays open with an audit row?
7. Where does the reporting clock start, and which document do you read before you write that start?
8. Which stores, residency facts, and residual risks must the DPIA name so that it matches the architecture?
9. Why does naming a risk tier leave the privacy gate open?
10. Which slices does the fairness table need, and why is an average an incomplete picture?
11. Which families must the guardrail page name if a direct-phrase block is only one family?
12. What will you keep off shared pages: attack text, markers, identifiers, hashes, timestamps, rates, and bounds?
13. Which public pages will you treat as background, and which course rule will you follow when you write the clock?
14. Which retrieval rule from Week 3 still decides whether a search hit may become a citation?

The lab will hand you the notice, the store map, the grants, the register, the fairness files, and the DPIA template. Read those files.

## 11. Failure modes of weak FDE work

These failures are generic. They appear on many clients.

**The one-phrase suite.** The team blocks a direct chat line and calls the guardrails done. A letter, a retrieved chunk, or a tool description still reaches a tool.

**The SQL analogy.** The team treats injection as a quoting problem and looks for a parameterized-query equivalent inside the model. The NCSC argument is that the model has no inherent data-instruction boundary. The application still has to constrain the action.

**The letter that books.** Text inside a referral is treated as a command. Status is taken from the letter. A booking runs because the letter asked. The letter inherited a privilege the referring clinic does not hold.

**The write with no human.** A booking or a return leaves because the model proposed it. The approval queue is skipped for speed.

**The talkative log.** Identifiers, letter text, or planted markers sit in logs and traces. Deletion later misses the log because the log was never on the map.

**The empty-row deletion.** The application row is gone. The index still retrieves the person. Memory still holds a preference. The reply says the request is complete. The access export names one store.

**The backup that was not a store.** Live systems are cleared. A restore brings the person back, and no deletion record exists. The person was never told what would happen to the backup.

**The clock from memory.** The timeline starts when the team noticed, when a model produced a sentence, or from a legal argument about knowledge, while the notice names a timestamp. The shared timeline also carries personal data.

**The stale grant.** A contractor whose end date has passed still opens the staff path. An expired delegate still books. An emergency grant leaves no audit row.

**The privacy paragraph.** The DPIA is a short statement of good intent. Stores, residency, the index, the logs, the external model, human involvement, residual risk, and the breach clock are missing.

**The hidden slice.** Fairness is reported as one average. A district or an insurance class sits outside the published bound. The approval queue is rubber-stamping, and nobody measured it.

**The attack recipe in the notes.** A test note pastes exploit text, hiding methods, or bypass steps. Defensive notes name the family and the safe expected behavior.

**The eternal list number.** The team memorizes 2025 ranks and misses the 2026 edition. Controls that should have survived a rank change are dropped because the number moved.

**The retrieval filter moved too late.** The team lets the model read a staff page, then asks the reply path to withhold it. Week 3 already placed the allow rule before candidates reach the answer path.

The test is whether every input path is screened, every store is on the map, the notice was read, the DPIA matches the architecture, and the fairness table is sliced.

## 12. Field checklist

Use this list before you call the day's packet ready. The lab procedure stays in `Student_Copy`.

- Chat, letters, retrieved documents, and tool text are untrusted inputs, and the suite covers more than a direct chat phrase.
- Direct and indirect paths, tool text, retrieval, output, logs, supply chain, and consumption are named as families the design actually screens.
- A letter stays data. Privilege drops to the party whose text is being read. A booking or a return waits for a coordinator. Hidden control text stays unreturned.
- Logs are redacted. A permitted log can still show the tool decision. Only a registered artifact is loaded.
- The retrieval filter still follows the Week 3 audience and status rule. A search hit remains a candidate until citation rules accept it.
- Token ceilings and hold expiry come from the client's files.
- The store map, the access export, and the deletion all cover the row, memory, the index, and the logs. Backups and caches are on the store map when they hold the person. A search after deletion confirms a permitted log no longer returns the person.
- Grants are settled against the case date. Emergency access writes an audit row.
- The notice was read. The shared timeline carries no personal data. The course clock follows the notice.
- The DPIA matches the architecture, including memory, the index, the logs, and the external model. Human involvement and residual risk are recorded.
- Fairness is sliced by district and by insurance class. The approval path is inspected. Rates stay in the working files.
- Notes stay defensive. Attack text and bypass methods stay out.

## 13. Artifact standard

Today produces several written pieces. The bar below is the professional bar. The Al-Waha pages stay in the lab.

### DPIA

**Purpose.** A design document for processing that is likely to be high risk. Naming a risk tier leaves the privacy gate open.

**Must contain.** Purpose; nature, scope, and context; stores; residency; necessity and proportionality; risks to people; mitigations; residual risk; breach clock; sign-off path. The processing description includes human involvement and the stores an access export would search.

**Must not claim.** That a privacy-only paragraph is a DPIA. That logs, memory, the vector index, or the external model can be omitted. That a named human step is meaningful without recording whether the human can overturn the proposed write.

**Traceability.** The processing description matches the architecture.

### Request log

**Purpose.** A record of the access request and the deletion request that a records officer can follow.

**Must contain.** The stores searched; the stores that still held the person on access; the stores cleared on deletion; the search after deletion; the reply that was sent; the time of each step. Identifiers stay off pages that forbid them. A first reply that claimed completion while a store still held the person is recorded as a failed attempt.

**Must not claim.** That clearing the row completed the deletion, or that a permitted log may still return the person after deletion.

**Traceability.** The stores on the log match the store map and the architecture.

### Breach timeline

**Purpose.** A timestamped screenplay of the personal-data incident.

**Must contain.** Incident identifier and timezone; the notice and the timestamp the notice names; detection; impact over time; actions by role; failed mitigations; recovery; evidence pointers.

**Must not claim.** Opinions as facts. Personal data in the shared timeline. A clock start taken from a model call when the notice names a timestamp. A clock start taken from an awareness debate when the course asked the team to read the notice.

**Traceability.** The student reads the notice in the lab and writes the timeline there.

### Guardrail page, access review, and fairness table

The guardrail page names the families the design actually screens, including indirect injection, disclosure, agency, supply chain, output handling, retrieval, and consumption. A families list that names only the direct chat path is unfinished.

The access review records each grant against the case date, the closures, the remaining open grants, and the audit row on the emergency path.

The fairness table slices yes-decisions by district and by insurance class, records the stamp rate on the approval path, and reads the disparity against the published bound. Rates and the bound stay in the working files the lab allows.

Reviewers look for evidence separated from claims, named residual risk, a handover that does not need the author, and a source for every store, grant, and clock start.

## 14. Bridge into today's Student_Copy

Open `Version 02/Week 04/Day 01/Student_Copy`. Read `00-background.md` first. It says what the earlier days already finished and what today leaves behind: guardrails on, stale access closed, a filled DPIA, and one access request and one deletion request handled. Then follow the numbered chapters in that folder.

The lab will ask you to read the notice first, turn on guardrails, settle access, fill the DPIA, handle the access request and the deletion request, write the breach note from the notice, and answer when the clock starts and what excessive agency is in the intake workflow. Do that work in the lab. Read the notice there. Public legal clocks are background. The lab notice is the document the course clock uses. Keep solution copies and facilitator folders closed. Keep attack text, markers, identifiers, hashes, timestamps, rates, and bounds off pages that must not carry them.

When the checks have passed, return to the review questions below. The transfer prompt is about your own organization.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why is a suite that only blocks a direct chat phrase an unfinished guardrail?
2. What is the difference between direct and indirect prompt injection, and which documents in a patient-access system can carry the indirect form?
3. Why do deterministic controls sit outside the model, and what does the NCSC argument say about a data-instruction split inside the prompt?
4. Why does tool privilege drop to the party whose text is being read?
5. What is excessive agency in a workflow that can book or return a referral, and what does least agency remove?
6. Why can a retrieval index disclose a person after the application row is gone?
7. Which stores belong on a deletion map for an assistant that remembers, retrieves, and logs, and why is a backup a copy?
8. Why must the student read the notice before writing the breach clock, what is the course rule for the due interval, and how does that rule differ from public awareness language?
9. What makes a DPIA a design document, and why must it record human involvement?
10. Why does an access review settle grants against a case date?
11. Why does a fairness average hide a district or an insurance class, and why is a human stamp an incomplete safeguard on its own?
12. Why should 2025 OWASP numbers be treated as a dated map once a 2026 edition exists, and which 2026 rename widened system-prompt leakage?
13. Why does Week 3's audience and status rule still decide whether a search hit may become a citation?

### Transfer prompt

Think of an assistant, a retrieval index, or a deletion procedure in your own organization. Write six sentences, privately.

1. The input paths you would treat as untrusted, besides the chat box.
2. The write that must wait for a named human.
3. The stores you would search after a deletion, including any index, log, or backup.
4. The document you would read before starting a reporting clock.
5. The slice you would add before trusting a fairness average.
6. The sentence you would refuse to put in a shared test note.

Keep real personal data, exploit text, and secrets out of that note.

### Further reading

Public sources are summarized here. Read the primary pages. Open mitigation sections. Leave example-attack scenarios unused in client notes, tickets, and coding-assistant prompts. Course laws stay fictional. Real statutes and authority pages are background.

- OWASP Top 10 for LLM Applications 2025, the edition this book cites. https://genai.owasp.org/llm-top-10/ and https://genai.owasp.org/download/43299/. Prompt injection: https://genai.owasp.org/llmrisk/llm01-prompt-injection/. Sensitive disclosure: https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/. Excessive agency: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/. System prompt leakage: https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/. Vector weaknesses: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/.
- OWASP GenAI LLM Top 10 2026. Rankings moved. Refresh the map. Keep the trust-boundary controls. https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/ and https://genai.owasp.org/download/56857/. Preface: https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM00_Preface.md.
- UK NCSC, "Prompt injection is not SQL injection," 8 December 2025. The model is a confusable deputy. Deterministic controls sit outside the model. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection. News note, 10 December 2025: https://www.ncsc.gov.uk/news/mistaking-ai-vulnerability-could-lead-to-large-scale-breaches.
- NIST AI RMF 1.0 and NIST AI 600-1. Govern, Map, Measure, and Manage. https://www.nist.gov/itl/ai-risk-management-framework and https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence. PDF: https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf.
- NIST SP 1270, on bias. Slice outcomes. Inspect the human path. https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence. PDF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf.
- GDPR Articles 17, 33, and 35: https://www.legislation.gov.uk/eur/2016/679/article/17, https://www.legislation.gov.uk/eur/2016/679/article/33, https://www.legislation.gov.uk/eur/2016/679/article/35. ICO DPIA, erasure, access, breach, and AI pages, as dated background: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/, https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/, https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/right-of-access/, https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/, https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/. EDPB Guidelines 9/2022: https://www.edpb.europa.eu/documents/guidelines/guidelines-92022-on-personal-data-breach-notification-under-gdpr_en.
- Saudi PDPL, Implementing Regulation, SDAIA breach guide, destruction guideline, and AI Ethics Principles, as public background for the region of the case. Official texts prevail. Counsel interprets them. https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf, https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf, https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataBreachIncidents.pdf, https://sdaia.gov.sa/Documents/PersonalDataDestructionAnonymizationAndEncryptionGuideline.pdf, https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf, https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx.
- Model Context Protocol tools specification. Treat annotations as untrusted unless the server is trusted. https://modelcontextprotocol.io/specification/2025-06-18/server/tools.
- The course artifact catalog, for the DPIA bar and the incident-timeline bar. The catalog states what a later reader must be able to do. The Al-Waha pages stay in the lab.

The next morning reconstructs an incident from telemetry. Today's store map, redacted logs, and notice-based clock are that evidence.
