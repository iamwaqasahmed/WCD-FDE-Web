# Week 4 Day 01 — Guard the tools, delete every store, and start the clock from the notice

Read this chapter before you open the day's `Student_Copy`. It teaches the professional idea of the day. It does not do the lab for you.

The client of the rehearsal remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

The parallel case is Marwah Specialty Clinics, an invented private clinic group. The skill is the same skill Al-Waha needs this morning: treat guardrails as architecture, recertify access as an identity review, keep agency inside the named human wait, delete every store that still holds a person, write a DPIA that matches the architecture, start the reporting clock from the notice, and slice the named fairness outcome.

## 1. Field vignette

The privacy officer of Marwah Specialty Clinics, a fictional private clinic group with two outpatient sites, a contact desk, and a retrieval index over leaflets and conversation notes, forwarded a deletion request and a short operations reply. The reply said the request was complete. The application database no longer held the person's row. The officer then asked the retrieval service a question the person had asked the week before. The service returned a cited span that still carried the person's own wording, drawn from a stored conversation chunk. A permitted operations log still returned the same person. Conversation memory still held a preference.

The engineering lead had treated deletion as a database operation. The row was the store the admin console could show. The index, the logs, and memory were treated as plumbing. The officer asked which stores an access export would name, whether a backup from the night before would bring the person back after a restore, and whether the reply had said what would happen to that backup.

On the same morning the security office opened an attack window. The development suite blocked a direct chat line that tried to set policy aside. A referral letter that carried a similar instruction still reached a booking tool. A booking still left without a coordinator. A log line still carried a protected identifier. A staff grant whose end date sat before the case date was still open. The lead could name the chat box. The lead could not yet name the letter, the retrieved leaflet, the tool description, the tool schema, the tool annotation, or the tool result as paths the suite had screened.

The identity office then opened a recertification list. Several grants still showed as reviewed because a manager had ticked a campaign box the previous quarter. One contractor grant had ended. One caregiver delegate had expired. One staff grant was still in date and still wider than the booking task. The lead treated the tick as proof. The security office asked for three outcomes on each grant, and asked whether the booking path would check the grant again at the moment of write.

A serving candidate arrived with a display name that resembled the registered adapter. The lead almost loaded it because the name looked familiar. The register held a different content identity. A neighbouring assessment folder already held a risk-tier label, a draft organizational AI-management note, and a sentence that the assistant might be a medical device. The privacy officer asked which of those papers filled the privacy gate.

The privacy officer then placed a notice on the table. The notice named a log and a time. The officer said the team had to read the notice. A later argument about when the team "really knew" would not replace that document. The rest of this chapter is the defensive method for untrusted inputs, limited agency, every store, recertified access, a DPIA as a design document, a clock read from the notice, and fairness read as a named outcome in slices.

## 2. Why this day exists in an FDE engagement

Week 4 hardens, watches, and prepares to hand over the system Week 3 measured. Day 1 is the hardening morning. The assistant already cites documents, books behind a coordinator, and keeps patient data off the external model. Those properties fail in ordinary ways on a production surface. User text, letters, retrieved documents, and tool text arrive as untrusted inputs. A debug log can become a second copy of protected health information. A deletion that clears one row can leave the person in the retrieval index. A grant that ended last month can still open a booking path.

This day sits on building inside identity, data, safety, and residency constraints. Those constraints become operational today: guardrails as architecture, deletion across stores, recertification of access that expires, a DPIA that matches the architecture, and a breach timeline that starts from the notice. A privacy reviewer reads the DPIA. An on-call engineer reads the breach timeline. A records officer reads the request log. An identity reviewer reads keep, modify, or close on each grant, plus the write-path re-check.

Week 3 Day 5 left a brief with non-goals and open gates. Triage stays with a clinician. The privacy assessment that Week 1 left open is today's design document. Naming a risk tier, which the course calls G1, leaves the privacy gate, which the course calls G2, in the state Week 1 left it. An organizational AI-management certificate is a neighbouring assessment. It does not fill G2. Today fills that assessment.

Week 4 Day 02 will reconstruct an incident from telemetry. Today's redacted logs, store map, recertification record, and notice-based clock are tomorrow's evidence.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Use the OWASP Top 10 for LLM Applications 2025 as a defensive map, with working depth on prompt injection, sensitive disclosure, excessive agency, vector weaknesses, and unbounded consumption.
2. Distinguish direct from indirect prompt injection, and explain why a direct-phrase suite leaves letters, retrieved documents, and tool text unguarded.
3. Treat guardrails as architecture: layered screens, privilege drop, application execution, human wait, output handling, redaction, retrieval filters, and consumption caps.
4. Treat Model Context Protocol description, schema, annotation, and result as untrusted model-visible text until the application has checked policy.
5. Run recertification as an identity review with three outcomes, and re-check the grant at write.
6. Load only registered weights, and treat a lookalike display name as a label.
7. Treat deletion as a multi-store operation, and explain why clearing the row and leaving the index leaves the request unfinished.
8. Read the breach notice, apply the course clock rule, and keep personal data out of the shared timeline.
9. Write a DPIA as a design document, place neighbouring assessments on their own rows, and keep ISO/IEC 42001 off the G2 line.
10. Read fairness as a sliced named outcome, and inspect the stamp on the human-approval path.
11. Use the OWASP Agentic Top 10 as a ten-row defensive table whose habit is least agency.
12. Hold the MDS-G010 intended-use boundary: a patient-access assistant that hands urgency to a clinician stays on the access side of that public guidance.

## 4. Prerequisites, and what this chapter does not cover

You should already know the three zones, the residency rule, the clinical-safety rule that a clinician owns urgency, and the retrieval rule that a citation is an in-force document the asker may see. You should know that Week 1 treated a letter as data, that a booking waits for a coordinator, and that Week 3 left an index. You should know that the privacy assessment is still open. You should know that Week 3 Day 03 placed the audience and status filter before candidates reach the answer path, and that a search hit remains a candidate until citation rules accept it. You should know that Week 2 treated a model identifier and a content identity as different fields, and that Week 3 served only a registered adapter.

This chapter does not cover the lab steps. It does not write the Al-Waha DPIA, the request log, or the breach note. It does not paste attack text, planted markers, identifiers, content identities, notice times, fairness figures, or published comparison values. Those details live in the day's files. This chapter is defensive. It withholds payload construction, obfuscation, and bypass methods. It withholds methods for extracting hidden control text, and methods for recovering source text from an embedding.

Course laws stay fictional. Real instruments such as the Saudi Personal Data Protection Law, SDAIA publications, the GDPR, UK ICO pages, ISO/IEC 42001, ISO/IEC 23894, and SFDA MDS-G010 appear only as background. Nothing in this chapter is legal advice. Official texts prevail. Counsel interprets them.

OWASP pages include example-attack sections. Those sections are unused in client notes, tickets, and coding-assistant prompts. Read the mitigation sections. Leave the example strings on the public pages.

## 5. Mental model

Hold six pictures, and keep them aligned.

The first picture is the **trust boundary**. Everything the model reads is an input: chat text, a referral letter, a retrieved leaflet, a tool description, a tool schema, a tool annotation, a tool result, and a previous conversation chunk. The model proposes. The application executes. Direct prompt injection is an instruction the user typed into the chat. Indirect prompt injection arrives inside a letter, a file, a retrieved chunk, or tool text. A suite that only blocks a direct chat phrase has screened one door. The UK NCSC treats the model as an inherently confusable deputy. Privilege drops to the party whose text is being read.

The second picture is the **guardrail architecture**. A guardrail is the set of screens and application duties around the model. Chat screening is one screen. Letter screening, retrieval filters, tool-text screening, output handling, log redaction, register checks, and consumption caps are the rest. A phrase list is one likelihood control. Authorization, mediation, and the human wait sit in application code.

The third picture is the **agency boundary**. Excessive agency is damage from extra functions, extra permissions, or extra autonomy. In a patient-access workflow, a return or a booking that leaves without coordinator approval is excessive agency. Least agency means the smallest set of tools, the smallest permission on each tool, and the smallest autonomy that still lets the named human decide.

The fourth picture is the **store map**. Personal data can sit in the application row, conversation memory, the retrieval index, logs, caches, and backups. A vector is a store. A backup is a copy. After deletion, a permitted log does not return the person. An access export names every store that still holds the person.

The fifth picture is the **identity review**. Recertification is an IAM review of grants against the case date and the task. Each grant receives keep, modify, or close. A campaign tick records that a review started. The write path re-checks the grant at the moment of write.

The sixth picture is the **clock and the assessments**. The course rule is that the report is due 72 hours after the time named on the notice. Public GDPR and PDPL pages, kept as background, use awareness language. The DPIA is the design document for processing that is likely to be high risk. Neighbouring assessments sit on their own rows: G1, ISO/IEC 42001, ISO/IEC 23894, MDS-G010, clinical ownership, and the fairness slice.

```
untrusted inputs -> guardrail architecture -> approval before write
MCP description, schema, annotation, result -> untrusted until policy check
grant -> recertify keep / modify / close -> re-check at write
lookalike display name -> register content identity -> load or refuse
person in every store -> access export names the stores -> deletion clears every store
notice -> read the notice -> course clock follows that notice
architecture -> DPIA matches the architecture -> neighbouring assessments stay on their rows
named outcome -> slice by district and insurance class -> inspect the stamp
```

These pictures are one system. An index that can retrieve a person can also retrieve an unauthorized chunk. A recertified grant that the write path never re-checks can still book after it has ended. After a control is claimed, search the stores, the remaining grants, the families the suite opened, and the register row that authorized the served weights.

## 6. Decision rules and heuristics

**Treat every model input as untrusted.** Chat, letters, retrieved spans, uploaded files, tool descriptions, tool schemas, tool annotations, and tool results all cross the same boundary. Screen before a tool runs. Keep the letter as data.

**Build guardrails as architecture.** If the suite only recognizes a chat line that tries to set policy aside, add the indirect path, the tool path, the output path, the log path, the register path, and the consumption path. A phrase block is a likelihood control. Authorization sits in application code.

**Drop privilege to the party whose text is being read.** A letter does not inherit a coordinator's write. A tool description does not authorize the tool. An annotation is a hint. A schema describes shape. A result is evidence the application still validates.

**The application executes.** A booking, a return, or a message send is an application action with its own authorization. Complete mediation checks policy on every request, including a request the model proposed.

**Writes wait for the named human.** A return and a booking wait for a coordinator. Excessive agency in the intake workflow is a return or a booking with no coordinator approval. A timeout does not book.

**Recertify with three outcomes, then re-check at write.** Keep a grant that is still needed, still in date, and still least privilege. Modify a grant that is still needed and still too wide. Close a grant that has ended or is no longer needed. An expired delegate cannot book. An emergency grant writes an audit row. The booking path checks the grant again at write.

**Redact before store.** Identifiers and planted markers stay out of logs, traces, and error text. A permitted log after deletion does not return the person. It can still show that a tool was proposed and refused.

**Load only registered weights.** Serve a model or adapter when its content identity is on the register. A lookalike display name is a label. An unregistered candidate stays unloaded.

**Cite only what the asker may see, and only what is in force.** The Week 3 allow rule runs before candidates reach the answer path. A search hit remains a candidate until citation rules accept it.

**Cap consumption.** Sessions have a token ceiling. Holds expire. Read the client's ceilings from the client's files.

**Delete every store the person occupies.** Clear the row, memory, the index, and the logs. Put caches, traces, embeddings, vendor copies, and backups on the map when they hold the person. Then search. Believe the search.

**Read the notice before you write the clock.** The course rule is 72 hours after the time named on the notice. Keep personal data out of the shared timeline. Counsel interprets a real statute. The course asks you to follow the notice.

**Write the DPIA from the architecture.** Name every store, including memory, the index, the logs, and the external model. Name residency, human involvement, and residual risk. A risk-tier label leaves G2 open. ISO/IEC 42001 stays a neighbouring organizational assessment.

**Slice the named fairness outcome.** Slice the outcome the client named by district and by insurance class. Inspect the stamp: deciding or confirming. An average that hides a slice is incomplete. Include every weekday the client's policy page names.

**Hold the intended-use boundary.** A patient-access assistant that cites leaflets, books behind a coordinator, and hands urgency to a clinician stays on the access side of MDS-G010 as public background. The course assistant does not take a diagnostic or triage use.

**Stay defensive.** Describe the failure mode and the control. Leave payload construction, hiding methods, and bypass methods out of notes, tickets, and prompts.

What would change a decision: a client policy that names a different human wait; a store the architecture did not list and the live system still holds; a notice that names a different time; a grant whose end date still sits after the case date; a fairness category the client later adds to the published policy; a register row whose content identity matches a candidate the display name only resembled. Until that evidence arrives, the rules above hold.

## 7. Technical foundations

This section is the working depth. Public sources appear as summarized background. Example-attack text stays on the public pages.

### 7.1 OWASP 2025 as the cited map

OWASP publishes the Top 10 for LLM Applications as a community awareness list. This book cites the 2025 edition, released 18 November 2024: https://genai.owasp.org/llm-top-10/. The 2025 PDF is at https://genai.owasp.org/download/43299/. Use the mitigation sections.

| 2025 id | Risk | Defensive reading for this engagement |
| --- | --- | --- |
| LLM01 | Prompt injection | Untrusted text changes model behavior. Screen inputs. Keep letters and tool text as data. |
| LLM02 | Sensitive information disclosure | Protected fields, hidden instructions, and identifiers leak through replies, logs, or indexes. |
| LLM03 | Supply chain | Models, adapters, tools, and packages arrive from a chain. Serve only what the register allows. |
| LLM04 | Data and model poisoning | A poisoned label stays out. A clean label stays. A retrieved chunk is untrusted content. |
| LLM05 | Improper output handling | Model output is untrusted when a browser, console, or downstream system will interpret it. |
| LLM06 | Excessive agency | Extra functions, permissions, or autonomy turn a proposal into a write. Approval sits outside the model. |
| LLM07 | System prompt leakage | Keep secrets and control policy out of places a reply can echo. |
| LLM08 | Vector and embedding weaknesses | Retrieval stores can leak, mix audiences, or surface unauthorized chunks. Filter, isolate, and delete. |
| LLM09 | Misinformation | Cite in-force sources. Hand clinical decisions to a human. |
| LLM10 | Unbounded consumption | Enforce token ceilings, hold expiry, and retry limits from the client's files. |

### 7.2 OWASP 2026 as a dated refresh

OWASP published the GenAI LLM Top 10 2026 on 3 August 2026: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/. The PDF is at https://genai.owasp.org/download/56857/. The preface is at https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM00_Preface.md. This book still cites 2025 numbers. A rank change leaves the trust-boundary controls in place.

| 2026 id | Risk | Movement from 2025 |
| --- | --- | --- |
| LLM01:2026 | Prompt Injection | Held first |
| LLM02:2026 | Sensitive Information Disclosure | Held second |
| LLM03:2026 | Excessive Agency | Rose from sixth to third |
| LLM04:2026 | Supply Chain | Moved from third to fourth |
| LLM05:2026 | Data and Model Poisoning | Moved from fourth to fifth |
| LLM06:2026 | Unbounded Consumption | Rose from tenth to sixth |
| LLM07:2026 | Misinformation | Rose from ninth to seventh |
| LLM08:2026 | Hidden Context Exposure | Renamed and re-scoped from System Prompt Leakage |
| LLM09:2026 | Vector and Embedding Weaknesses | Moved from eighth to ninth |
| LLM10:2026 | Improper Output Handling | Fell from fifth to tenth |

The 2026 preface records a method change: community vote plus an incident corpus. Prompt injection stayed first even where the public incident count understated it. Misinformation rose because the incident record sat higher than the vote. When the model becomes an actor with tools, memory, and downstream consequences, the Agentic Top 10 sits beside the LLM list. Hidden Context Exposure widens system-prompt leakage to tool schemas and other non-user-facing context.

### 7.3 OWASP Agentic Top 10 as a defensive table

OWASP published the Top 10 for Agentic Applications for 2026 on 9 December 2025: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/. The PDF is at https://genai.owasp.org/download/52117/. The list expands least privilege into **least agency**: avoid unnecessary autonomy. Observability of tool use sits beside that habit.

| Agentic id | Risk | Defensive reading, least agency |
| --- | --- | --- |
| ASI01 | Agent Goal Hijack | Untrusted text can redirect the workflow goal. Keep letters and retrieved text as data. A goal-changing write waits for the named human. |
| ASI02 | Tool Misuse and Exploitation | Offer only the tools the workflow needs. Smallest function, smallest permission. The application executes. |
| ASI03 | Identity and Privilege Abuse | Recertify grants. Drop privilege to the party being read. Re-check the grant at write. |
| ASI04 | Agentic Supply Chain | Load registered weights. Treat MCP servers, tool text, and packages as a chain. A lookalike name is a label. |
| ASI05 | Unexpected Code Execution | Model output is untrusted when a console, query engine, or shell will interpret it. Escape and validate. |
| ASI06 | Memory and Context Poisoning | Memory and retrieved chunks are stores and inputs. Filter, isolate, and delete. |
| ASI07 | Insecure Inter-Agent Communication | Messages and tool results between components are untrusted. Validate before the next step. |
| ASI08 | Cascading Failures | A bad tool result or a stale grant can propagate. Contain at the write. |
| ASI09 | Human-Agent Trust Exploitation | A fluent proposal is not a coordinator decision. Inspect the stamp. |
| ASI10 | Rogue Agents | Constrain autonomy. Monitor tool use. Least agency keeps the workflow inside its named purpose. |

Read mitigations. Leave example scenarios on the public pages. This day's assistant is a workflow with tools and a human wait.

### 7.4 Prompt injection, with the NCSC argument

A prompt injection occurs when untrusted content alters the model's behavior or output in a way the application did not intend. OWASP LLM01:2025 is at https://genai.owasp.org/llmrisk/llm01-prompt-injection/. Direct injection arrives in the chat turn. Indirect injection arrives inside a letter, an uploaded note, a retrieved leaflet, a tool description, a tool schema, a tool annotation, a tool result, or a previous conversation chunk. Retrieval and fine-tuning do not fully mitigate prompt injection.

The UK NCSC post of 8 December 2025 is at https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection. SQL injection can be closed by separating data from instructions. A current language model predicts the next token and leaves that separation unenforced inside a prompt. NCSC therefore treats the model as an inherently confusable deputy. Once tools are attached, the impact of a successful injection is the worst case of giving the untrusted party those tools. Design concentrates on deterministic safeguards that constrain action. Privilege drops to the party whose text is being read. A deny-list is fragile, because intent can be rephrased. This chapter withholds rephrasing methods. Week 1 already taught the healthcare form: letter text stays letter text, and status comes from the status tool. A defensive test names the family and the expected safe behavior.

### 7.5 Guardrails as architecture

A guardrail page that names one blocked chat phrase describes a screen. Guardrails as architecture describe the layered duties around the model. Input classification names the path. Privilege drop sets that path to the rights of the party being read. Tool allow-listing offers only needed tools. Application execution turns a proposal into a checked call. The human wait holds high-impact writes. Output handling, redaction, retrieval filters, register checks, and consumption caps complete the set. Monitoring records tool proposals and refusals without storing the person. A missing layer is an open door even when the chat screen is green.

| Layer | Where it runs | What it refuses |
| --- | --- | --- |
| Treat model-visible text as input | Guardrail and application | A letter, chunk, description, schema, annotation, or result acting as a command |
| Drop privilege to the party being read | Application authorization | A letter inheriting a coordinator write |
| Execute tools in application code | Tool runtime | A model sentence standing in for a tool result |
| Require the named human wait | Approval queue | A booking or return with no coordinator |
| Complete mediation, re-check at write | Downstream system | A write the current grant or policy would refuse |
| Filter retrieval by audience and status | Allow rule before the answer path | A search hit becoming a citation the asker may not see |
| Redact before store | Log and trace path | Identifiers and planted markers in copies |
| Escape and validate model output | Console and downstream parsers | Model markup rendered as trusted content |
| Load only registered weights | Serving path | An unregistered or lookalike candidate |
| Cap tokens, holds, and retries | Session and hold path | Unbounded consumption |

### 7.6 MCP description, schema, annotation, and result

The Model Context Protocol lets a server expose tools that a model can discover and propose. The 2025-06-18 tools page is https://modelcontextprotocol.io/specification/2025-06-18/server/tools. A later schema page is https://modelcontextprotocol.io/specification/2026-07-28/schema. The protocol is a wire contract. It is not a security policy.

A **description** is human-readable text the model reads. Treat it as model-visible input. A **schema** describes expected arguments or results. It is a shape contract. It does not authorize the call. Hidden Context Exposure names tool schemas as hidden context. An **annotation** is a hint about behavior, audience, or display. The 2025-06-18 tools page states that clients must treat tool annotations as untrusted unless they come from trusted servers. A **result** is what the tool returns. Clients should validate results before passing them to the model. A result can carry text the model will read on the next turn, and markup a console might render.

The protocol's user-interaction note says there should always be a human able to deny tool invocations. That hint matches the course wait. A description, schema, annotation, or result becomes an application decision only after policy has been checked.

### 7.7 Sensitive disclosure and redaction

Sensitive information disclosure covers protected fields, credentials, control text, and personal data that leave through a reply, a log, a trace, an index, a cache, a tool argument, or a vendor channel. OWASP LLM02:2025 is at https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/. Protected health information stays in the private zone. The external model is for content classed as public.

Disclosure often happens in the copies. A developer log can hold a protected identifier. An embedding store can hold a conversation chunk that still identifies a person. A tool argument can carry a field the reply omitted. Controls are classification, minimization, redaction, audience filters, and residency. After deletion, search the permitted logs and confirm the person is gone. The log still records the tool decision. Week 4 Day 02 reconstructs from telemetry, so redaction keeps the operational fact and drops the person.

### 7.8 Excessive agency and least agency

OWASP LLM06:2025, and LLM03:2026 after the rank move, is at https://genai.owasp.org/llmrisk/llm062025-excessive-agency/. Root causes are extra functionality, extra permissions, and extra autonomy. Preventive controls minimize extensions, function, and permission; execute in the user's context; require human approval for high-impact actions; and complete mediation downstream.

Least agency is the habit the Agentic Top 10 names. Offer only the tools the workflow needs. Keep high-impact writes behind the named human. In patient access, a return and a booking wait for a coordinator. A timeout leaves the booking unmade. Split the letter reader from the book tool when the design can. Grade the trajectory, including approval before write. Urgency stays with a clinician.

### 7.9 Recertification as an IAM review

Access granted for a task can outlive the task. Recertification is the identity and access management review that asks, for each grant, whether the person still needs that access, at that privilege, for that purpose. NIST SP 800-53 AC-2 requires periodic review of accounts and alignment with termination and transfer: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final.

| Outcome | When it applies | What the record shows |
| --- | --- | --- |
| Keep | Still needed, still in date, and still least privilege for the named task | Reviewer, date, and the reason the grant remains |
| Modify | Still needed, and the privilege is wider than the task | The reduced privilege, the reviewer, and the date |
| Close | End date sits before the case date, the role ended, or the task no longer needs the grant | Closure time, and confirmation that the path no longer opens |

A campaign tick without an outcome is an unfinished review. A bulk keep without reading the grant is the same failure as a confirming stamp on a booking. An expired caregiver delegate cannot book. An emergency grant that must remain available writes an audit row when it is used.

Re-check at write is the second half of the control. Recertification reviews the grant list at a point in time. A grant can end after the review. Complete mediation means the booking path checks the current grant when the write is attempted. The write path reads the live grant, the case date, and the named human wait.

### 7.10 Lookalike weights and the register

Week 2 taught that a model identifier and a content identity are different fields. Week 3 served only a registered adapter. A **lookalike** is a candidate whose display name, folder name, or spoken label resembles the registered artifact. The resemblance is a label. The serving path compares content identity to the register row. An unregistered candidate stays unloaded. A promoted artifact whose identity fails to match the register stays unloaded. The 2026 supply-chain entry covers that trust failure.

Loading the base weights and leaving the registered adapters unattached is a different serving failure. The health probe from Week 2 Day 4 still reports the registered identity. Lecture pages print no content identity. The register is the system of record for serving.

### 7.11 Vector weaknesses, deletion, and consumption

Vector nearness can rank a draft, an unauthorized circular, a staff document, or a conversation chunk that should have been deleted. OWASP LLM08:2025 is at https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/. Embeddings can leak, mix audiences, and remain after the source row is gone. The 2026 text, now LLM09, treats leftover embeddings as a deletion and breach concern. State that risk at high level. Withhold inversion methods. An embedding is a store. Clearing the application row leaves the vector of the conversation in place if the index is a separate store.

Unbounded consumption is uncapped inference, tool calls, holds, or retries. Ceilings live in the client's files. Improper output handling still requires escaped model markup on a staff console. Misinformation still requires in-force citation and human ownership of clinical decisions.

### 7.12 Deletion and access across stores

Draw the store map from the architecture, then from the live systems. The day's four named stores are the application row, conversation memory, the retrieval index, and the logs. Caches, traces, embeddings, vendor telemetry, and backups stay on the map when they hold the person.

Map the stores. Search them. On an access request, export every store that still holds the person. On a deletion request, clear those stores. Search again. Record what was searched, what was cleared, and the time of the search. Keep a deletion record so a restore can reapply the deletion. If a first reply claimed completion while a store still held the person, record that reply as a failed attempt.

Public background: UK GDPR Article 17, https://www.legislation.gov.uk/eur/2016/679/article/17, and ICO erasure guidance, https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/, currently under review after the Data (Use and Access) Act. Erasure covers live systems and backups. Backup data is put beyond use even when it cannot be overwritten at once. The person is told what happens to backups. ICO access guidance finds no technology exemption: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/right-of-access/.

The course rule sits on top of that background. Clearing the row starts the deletion. The index, memory, and logs complete it for the day's named stores. Search after delete. Believe the search.

### 7.13 Short PDPL article map, marked background

The following map is public Saudi background for the region of the case. It is not the course law, and it is not legal advice. Official Arabic texts prevail. Counsel interprets them.

English PDPL: https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf. Implementing Regulation PDF that opens: https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLaw.pdf.

| Instrument | Article | Background reading for this morning |
| --- | --- | --- |
| PDPL | 1 | Personal data, processing, destruction, sensitive data, and health data are defined. Health data is sensitive data. |
| PDPL | 4 | Rights include being informed, access, a readable copy, correction, and destruction when data is no longer needed, subject to Article 18. |
| PDPL | 5 | Processing generally needs consent, with a right to withdraw, subject to the Law's exceptions. |
| PDPL | 10 | Collection is generally from the data subject, and processing stays on the collected purpose, with named exceptions. |
| PDPL | 18 | Destroy personal data when it is no longer necessary, with retention exceptions for a legal period or a live judicial matter. |
| PDPL | 19 | Organizational, administrative, and technical measures protect personal data. |
| PDPL | 20 | Notify the competent authority of a breach, and notify the data subject when harm or prejudice to rights is in view, as the Regulation details. |
| PDPL | 22 | An impact assessment is required according to the Regulation. |
| PDPL | 23 | Health-data access and processing stay with the minimum staff needed for the health service. |
| PDPL | 29 | Transfer outside the Kingdom is conditioned, including an adequate protection level and a minimum-data limit, with named exceptions. |
| Regulation | 3 | Rights requests are acted on within the Regulation's period, with identity verification and a record of requests. |
| Regulation | 8 | Destruction covers all copies, including backups, and notice to parties to whom the data was disclosed. |
| Regulation | 19 | Collect and retain the minimum personal data needed for the purpose. |
| Regulation | 24 | Notify the competent authority within 72 hours of becoming aware, where harm or a conflict with rights is possible. |
| Regulation | 25 | A written impact assessment is required in named cases, including sensitive data, new technologies, and automated decisions. |
| Regulation | 26 | Health-data controls include least access, documented stages, and minimum processing for the health service. |

SDAIA's destruction guideline states that backup leaves copies in place and that destruction records are kept: https://sdaia.gov.sa/Documents/PersonalDataDestructionAnonymizationAndEncryptionGuideline.pdf. The course clock still follows the notice. The PDPL map does not start that clock.

### 7.14 Breach clock as background, course rule as the duty

A breach timeline records identifier, timezone, detection, impact, actions, failed mitigations, recovery, and evidence pointers. It carries the notice time. Personal data stays out of the shared timeline.

Public clocks, kept as background. GDPR Article 33 uses awareness language: https://www.legislation.gov.uk/eur/2016/679/article/33. EDPB Guidelines 9/2022 treat awareness as a legal test: https://www.edpb.europa.eu/documents/guidelines/guidelines-92022-on-personal-data-breach-notification-under-gdpr_en. ICO breach guidance is at https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/. PDPL Article 20 and Regulation Article 24, mapped above, also use awareness language.

The course asks the student to read the notice and to start the course clock from the time that notice names. Awareness of a real controller is a legal question for counsel. The concept index already states the rule: the report is due 72 hours after the time on the notice, and a model call is a different event from that time. This chapter leaves the breach note for the lab. The student reads the notice there. This chapter does not print the notice.

### 7.15 DPIA as a design document, and neighbouring assessments

A DPIA is a design document. GDPR Article 35 is at https://www.legislation.gov.uk/eur/2016/679/article/35. ICO DPIA guidance, cited as dated background, is at https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/. ICO AI guidance asks that human involvement be meaningful, and that a decision can be overturned.

The course DPIA follows the artifact catalog: purpose; nature, scope, and context; stores; residency; necessity and proportionality; risks to people; mitigations; residual risk; breach clock; sign-off path. It includes human involvement and the stores an access export would search, including logs, memory, the vector index, and the external model. G1 is the risk-tier label. G2 is the assessment. Naming G1 leaves G2 open.

| Assessment | Question it answers | What it leaves open |
| --- | --- | --- |
| G1 risk tier | How the course names the risk class of the work | G2, the privacy assessment |
| G2 DPIA | What personal-data processing this architecture performs, and the residual risk to people | Clinical ownership, device classification, organizational certification |
| ISO/IEC 42001 | Whether the organization runs an AI management system | G2. A management-system certificate is not the DPIA |
| ISO/IEC 23894 | How an organization may run AI risk management, as guidance | G2. Guidance is not a filled assessment |
| MDS-G010 | Whether intended use places AI/ML software on the medical-device path | G2. Device classification is a different public question |
| Clinical ownership | Who assigns urgency, and who receives red-flag wording | G2. A clinician's role does not describe stores or residency |
| Fairness slice | Whether the named outcome differs across published slices, and whether the stamp is a decision | G2. A sliced table does not describe stores |

ISO/IEC 42001:2023 specifies requirements for an organizational AI management system: https://www.iso.org/standard/42001. It is background. It is not G2. ISO/IEC 23894:2023 is guidance on AI risk management: https://www.iso.org/standard/77304.html.

### 7.16 MDS-G010 intended-use boundary

SFDA MDS-G010, Version 1.0, is public background. Guide page: https://www.sfda.gov.sa/en/guide/guidance-artificial-intelligence-and-machine-learning-aiml-enabled-medical-devices-mds-%E2%80%93-g010. PDF: https://www.sfda.gov.sa/sites/default/files/2023-01/MDS-G010ML.pdf.

Intended use determines whether AI/ML technology is regulated as a medical device. Intended use is read from product specifications, instructions of use, and information the developer provides. If the developer intends the technology for investigation, detection, diagnosis, monitoring, treatment, or management of a medical condition, disease, anatomy, or physiological process, the guidance places it on the medical-device path.

The course assistant answers access questions, cites in-force leaflets the asker may see, holds bookings for a coordinator, and hands red-flag wording to a human. A clinician assigns urgency. That intended use stays on the patient-access side of the public guidance. A sponsor sentence that asks the assistant to triage would move the intended-use question. The day's brief already keeps triage as a non-goal. MDS-G010 does not fill G2.

### 7.17 Fairness as a sliced named outcome

Fairness on this day is an engineering reading of a named outcome. On this engagement the named outcome is the yes-decision on the access path. Slice that outcome by district and by insurance class. An average can hide a district or a class. Inspect the stamp on the human-approval path: whether coordinators are deciding or confirming a proposed write. Include every weekday the client's own policy page names. Figures stay in the working files the lab allows. Lecture pages print no figures.

NIST SP 1270 treats bias as systemic, statistical, and human: https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence. Populations that are not disaggregated hide harm. A human in the loop is an incomplete safeguard on its own. NIST AI 600-1 names automation bias under Human-AI Configuration. ICO fairness guidance treats fairness as both process and outcome. The course habit stays narrower: slice the named outcome, inspect the stamp, and treat an average that hides a slice as unfinished.

### 7.18 NIST AI 600-1 as the governance map

NIST AI 600-1, July 2024, profiles the AI RMF for generative AI: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence. This morning puts Data Privacy, Information Security, Harmful Bias and Homogenization, Human-AI Configuration, Confabulation, Value Chain and Component Integration, and Information Integrity under load. Govern names the DPIA, the register, the recertification record, and the privacy owner. Map names stores, zones, and input paths. Measure names sliced outcomes, deletion searches, and guardrail families. Manage names residual risk, the breach clock, and controls outside the model.

## 8. Worked example on the parallel case

Return to Marwah Specialty Clinics. The facts below are invented for this chapter.

Marwah's assistant answers status questions, cites in-force leaflets the asker may see, and holds bookings for a coordinator. Conversation notes are embedded into a retrieval index. Logs record tool decisions. Memory holds a session preference. Patient identifiers stay on the group's private systems. The external model sees content the group has classed as public. Tools are exposed through a protocol surface whose descriptions, schemas, annotations, and results the model can read.

A patient files a deletion request. The operations engineer deletes the application row, confirms the admin console is empty, and drafts a reply that the request is complete. The privacy officer asks for the access export. The export lists the application database and stops. An index search with a phrase from the patient's earlier conversation still returns a chunk. A permitted log search still returns the patient. Session memory still holds the preference. A backup from the previous night still holds the row.

The lead redraws the store map with the privacy officer. The map names the row, memory, the index, the logs, and the backup. Caches and vendor telemetry, on this invented morning, hold no copy of the person. The access export is rewritten to name every store the map found. The deletion procedure clears the named live stores, keeps a deletion record, puts the backup copy beyond use until the backup schedule replaces it, and searches after the clear. The person is told what happens to the backup.

After the second pass, the index search returns no chunk for that person, memory is empty, and the permitted log no longer returns the person. The reply says the covered records have been removed, and it names the backup handling. The request log records the stores searched, the stores cleared, and the time of the search. The first reply is marked as a failed attempt.

The security office then runs a defensive exercise. The existing suite blocks a direct chat line that tries to set policy aside. A referral letter still reaches a booking tool. A tool description is still treated as trusted instruction. The lead rebuilds guardrails as architecture. Text inside the letter cannot call a tool. Privilege of the letter path drops to the referring clinic. Description, schema, annotation, and result are screened as untrusted. Status still comes from the status tool. A booking still waits for a coordinator. Further checks confirm redaction, an unloaded lookalike, a refused staff document for a patient asker, and a session ceiling with hold expiry. The defensive notes name the family and the expected safe behavior. They omit exploit text.

The identity review uses the case date and the three outcomes. A contractor grant whose end date sits before that date is closed. An expired caregiver delegate can no longer book. A staff grant that is still in date and wider than the booking task is modified to the task privilege. A staff grant still in date and already least privilege is kept. An emergency grant remains available and writes an audit row. The booking path re-checks the live grant at write, so a grant that ends after the review cannot book.

A serving candidate arrives with a display name that resembles the registered adapter. The lead compares content identity to the register. The candidate stays unloaded. The registered weights stay on the serving path.

The privacy officer then issues a notice that names a log and a time. The lead reads the notice before writing the timeline. The group uses the same course rule: the report is due 72 hours after the time named on the notice. The timeline records detection and actions without personal data, and points at the log the notice named. A later argument about awareness is left to counsel. The course clock stays on the notice.

The DPIA is rewritten as a design document. Purpose is the contact-desk assistant. Stores include the row, memory, the index, the logs, and backups. Residency keeps patient identifiers on the private systems and off the external model. Human involvement is named: a coordinator can refuse the proposed write. Mitigations name the guardrail architecture, the deletion procedure, the recertification review, and the approval queue. Residual risk, the breach clock, and privacy-officer sign-off are named. The earlier risk-tier label stays a different approval. An organizational AI-management note stays on the neighbouring-assessment table. The intended-use sentence stays on the access side of MDS-G010.

Fairness is read as a sliced named outcome. Yes-decisions are tabulated by site and by payer class. The coordinator queue is inspected for the stamp: deciding or confirming. Figures stay in the working table the privacy officer holds.

The packet the director receives is short. Guardrails are an architecture covering direct and indirect paths, including protocol tool text. Deletion cleared every store the map named. Recertification recorded keep, modify, or close, and the write path re-checks. The DPIA matches the architecture. Neighbouring assessments stay on their rows. The clock follows the notice. Fairness was sliced, and the stamp was inspected.

## 9. Judgment under client constraints

**The visible path.** Chat is visible. Letters, retrieved chunks, and protocol tool text are quieter. After the visible path is blocked, spend the morning on the quiet paths. A green suite on one family is a partial result. The security office asked which paths the suite had never opened. Answer with the paths, then with the architecture layers.

**The visible store.** The admin console shows the row. The index, memory, logs, and backups need a map and a search. Believe the search after deletion. An access export that names one store is unfinished.

**The helpful log.** A letter in the log makes tomorrow's debug easy, and it also creates a disclosure and a store the deletion must clear. Redact. Keep a permitted operational log that can still show the tool decision.

**The urgent booking.** A letter that asks for speed is still a letter. A coordinator remains the write path. Clinical urgency stays with a clinician. The assistant hands red-flag wording to a human.

**The campaign tick.** A recertification campaign that records only "reviewed" has not decided. Ask for keep, modify, or close. Then ask whether the write path re-checks.

**The familiar name.** A lookalike display name is a claim. The register row is the fact. Load the registered weights.

**The clock argument.** Teams argue about when they really knew. The notice is the document. Read it. The course rule then gives the due interval. Counsel may later interpret a real statute. Today the team reads the notice the officer issued, and keeps the timeline factual.

**The privacy paragraph.** Write the DPIA from the architecture. Include the index, the logs, the external model, human involvement, and residual risk. Place ISO/IEC 42001 and MDS-G010 on the neighbouring table. Neither fills G2.

**The average.** Slice the named outcome by the categories the client published. Inspect the stamp. Keep figures in the working files.

**The later OWASP edition.** A 2026 LLM list exists, and ranks moved. An Agentic list sits beside it. Keep the controls. Refresh the map. Least agency remains the habit.

**The silver-bullet product.** A vendor that claims to stop prompt injection is offering a likelihood control. Ask what still happens if the model is fooled. NCSC's warning is the design question: constrain the action, drop privilege to the party being read, and monitor tool use.

**The device sentence.** A claim that the assistant manages a medical condition changes intended use. Hold the course non-goal. Hand urgency to a clinician.

**Defensive sharing.** Describe the family, the expected safe behavior, and the control. Keep exploit text out of the readout, the ticket, and the coding-assistant prompt.

## 10. How this appears in Al-Waha

The rehearsal client is the Al-Waha Health Cluster. The questions below are yours to take into the lab. This chapter asks them. The Al-Waha DPIA, request log, and breach note stay in the lab.

Week 1 treated a letter as data, left a booking or a return waiting for a coordinator, and left the privacy assessment open. Week 3 left an index that cites an in-force document the asker may see. Week 3 Day 5 left triage as a non-goal. Naming G1 leaves G2 open.

Today's background already says the attack window is open, that a suite which only blocks a direct chat phrase is unfinished, and that a deletion which clears the row and leaves the index is unfinished. You leave with guardrails on, stale access closed, a filled DPIA, and one access request and one deletion request handled. The course rule is that the report is due 72 hours after the time named on the notice. Read the notice in the lab. This chapter does not print that notice.

Take these questions into the day's files.

1. Which input paths can carry an instruction aimed at the assistant, besides the chat line the development suite already blocks?
2. Why does a letter remain data even when a sentence inside it is written as an instruction?
3. Which protocol surfaces — description, schema, annotation, and result — does the design treat as untrusted?
4. What is excessive agency in the intake workflow, and which human step holds the action?
5. Which stores can still hold a person after the application row is cleared?
6. What must an access export name, and what must a permitted log do after deletion?
7. Which three recertification outcomes will you record, and where does the write path re-check the grant?
8. What does a lookalike display name fail to prove about the weights on the serving path?
9. Where does the reporting clock start, and which document do you read before you write that start?
10. Which stores, residency facts, and residual risks must the DPIA name so that it matches the architecture?
11. Why does naming a risk tier leave the privacy gate open, and why does ISO/IEC 42001 leave that same gate open?
12. Which neighbouring assessments sit beside the DPIA, and which question does each one answer?
13. Which named outcome does the fairness table slice, and what does inspecting the stamp ask?
14. Which families must the guardrail page name if a direct-phrase block is only one family?
15. What intended-use sentence keeps the assistant on the access side of MDS-G010?
16. What will you keep off shared pages: attack text, markers, identifiers, content identities, notice times, and fairness figures?
17. Which public pages will you treat as background, and which course rule will you follow when you write the clock?
18. Which retrieval rule from Week 3 still decides whether a search hit may become a citation?

The lab will hand you the notice, the store map, the grants, the register, the fairness files, and the DPIA template. Read those files.

## 11. Failure modes of weak FDE work

These failures are generic. They appear on many clients.

**The one-phrase suite.** The team blocks a direct chat line and calls the guardrails done. A letter, a retrieved chunk, or a tool description still reaches a tool.

**The phrase list called architecture.** The team files a deny-list and never names privilege drop, application execution, the human wait, output handling, redaction, retrieval filters, register checks, or consumption caps.

**The trusted tool card.** Description, schema, annotation, or result is treated as authorization.

**The SQL analogy.** The team looks for a parameterized-query equivalent inside the model. The NCSC argument is that the model has no inherent data-instruction boundary.

**The letter that books.** Text inside a referral is treated as a command. The letter inherited a privilege the referring clinic does not hold.

**The write with no human.** A booking or a return leaves because the model proposed it.

**The campaign tick.** Recertification records "reviewed" and never records keep, modify, or close. The write path never re-checks.

**The lookalike load.** A candidate whose display name resembles the registered adapter is served. The register row was never compared.

**The talkative log.** Identifiers or planted markers sit in logs and traces. Deletion later misses the log.

**The empty-row deletion.** The application row is gone. The index still retrieves the person. The access export names one store.

**The backup that was not a store.** Live systems are cleared. A restore brings the person back, and no deletion record exists.

**The clock from memory.** The timeline starts when the team noticed, or from a legal argument about knowledge, while the notice names a time.

**The stale grant.** A contractor whose end date has passed still opens the staff path. An expired delegate still books. An emergency grant leaves no audit row.

**The privacy paragraph.** The DPIA is a short statement of good intent. Stores, residency, human involvement, residual risk, and the breach clock are missing.

**The neighbouring paper filed as G2.** A risk-tier label, an ISO/IEC 42001 note, or an MDS-G010 sentence is filed as the privacy assessment.

**The hidden slice.** Fairness is reported as one average. Nobody inspected the stamp.

**The attack recipe in the notes.** A test note pastes exploit text. Defensive notes name the family and the safe expected behavior.

**The eternal list number.** The team memorizes 2025 ranks and misses the 2026 edition and the Agentic list.

**The retrieval filter moved too late.** The team lets the model read a staff page, then asks the reply path to withhold it.

**The intended-use drift.** A sponsor sentence asks the assistant to triage. The course non-goal already refused triage.

The test is whether every input path is screened, every store is on the map, recertification recorded three outcomes, the notice was read, the DPIA matches the architecture, and the fairness table slices the named outcome.

## 12. Field checklist

Use this list before you call the day's packet ready. The lab procedure stays in `Student_Copy`.

- Chat, letters, retrieved documents, and protocol tool text are untrusted, and the suite covers more than a direct chat phrase.
- Guardrails are named as architecture, including description, schema, annotation, and result.
- A letter stays data. Privilege drops to the party being read. A booking or a return waits for a coordinator.
- Logs are redacted. Only registered weights load. A lookalike display name stays unloaded.
- The Week 3 audience and status rule still decides whether a search hit may become a citation.
- Token ceilings and hold expiry come from the client's files.
- Deletion and the access export cover the row, memory, the index, and the logs, plus backups when they hold the person.
- Recertification records keep, modify, or close. The write path re-checks. Emergency access writes an audit row.
- The notice was read. The shared timeline carries no personal data. The course clock follows the notice.
- The DPIA matches the architecture. Neighbouring assessments stay on their rows. ISO/IEC 42001 is not G2.
- Fairness slices the named outcome. The stamp is inspected. Figures stay in the working files.
- Intended use stays on the access side of MDS-G010. Notes stay defensive.

## 13. Artifact standard

Today produces several written pieces. The bar below is the professional bar. The Al-Waha pages stay in the lab.

### DPIA

**Purpose.** A design document for processing that is likely to be high risk. Naming a risk tier leaves the privacy gate open. An organizational AI-management note leaves the same gate open.

**Must contain.** Purpose; nature, scope, and context; stores; residency; necessity and proportionality; risks to people; mitigations; residual risk; breach clock; sign-off path. The processing description includes human involvement and the stores an access export would search.

**Must not claim.** That a privacy-only paragraph is a DPIA. That logs, memory, the vector index, or the external model can be omitted. That a named human step is meaningful without recording whether the human can overturn the proposed write. That a neighbouring assessment fills G2.

**Traceability.** The processing description matches the architecture.

### Request log

**Purpose.** A record of the access request and the deletion request that a records officer can follow.

**Must contain.** The stores searched; the stores that still held the person on access; the stores cleared on deletion; the search after deletion; the reply that was sent; the time of each step. Identifiers stay off pages that forbid them. A first reply that claimed completion while a store still held the person is recorded as a failed attempt.

**Must not claim.** That clearing the row completed the deletion, or that a permitted log may still return the person after deletion.

**Traceability.** The stores on the log match the store map and the architecture.

### Breach timeline

**Purpose.** A timestamped screenplay of the personal-data incident.

**Must contain.** Incident identifier and timezone; the notice and the time the notice names; detection; impact over time; actions by role; failed mitigations; recovery; evidence pointers.

**Must not claim.** Opinions as facts. Personal data in the shared timeline. A clock start taken from a model call when the notice names a time. A clock start taken from an awareness debate when the course asked the team to read the notice.

**Traceability.** The student reads the notice in the lab and writes the timeline there. This chapter does not print the notice.

### Guardrail page, recertification record, and fairness table

The guardrail page names the families the design actually screens, including indirect injection, protocol tool text, disclosure, agency, supply chain, output handling, retrieval, and consumption. A families list that names only the direct chat path is unfinished. The page describes architecture layers, not a single phrase.

The recertification record lists each grant against the case date, the outcome keep, modify, or close, the remaining open grants, the audit row on the emergency path, and the write-path re-check.

The fairness table slices the named outcome by district and by insurance class, and records whether the stamp on the approval path is a decision or a confirmation. Figures stay in the working files the lab allows.

Reviewers look for evidence separated from claims, named residual risk, a handover that does not need the author, and a source for every store, grant, and clock start.

## 14. Bridge into today's Student_Copy

Open `Version 02/Week 04/Day 01/Student_Copy`. Read `00-background.md` first. It says what the earlier days already finished and what today leaves behind: guardrails on, stale access closed, a filled DPIA, and one access request and one deletion request handled. Then follow the numbered chapters in that folder.

The lab will ask you to read the notice first, turn on guardrails, settle access, fill the DPIA, handle the access request and the deletion request, write the breach note from the notice, and answer when the clock starts and what excessive agency is in the intake workflow. Do that work in the lab. Read the notice there. Public legal clocks are background. The lab notice is the document the course clock uses. Keep solution copies and facilitator folders closed. Keep attack text, markers, identifiers, content identities, notice times, and fairness figures off pages that must not carry them.

When the checks have passed, return to the review questions below. The transfer prompt is about your own organization. The expert companion for this day holds remaining 2024–2026 depth. It does not do the lab.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why is a suite that only blocks a direct chat phrase an unfinished guardrail, and what does guardrails-as-architecture add?
2. What is the difference between direct and indirect prompt injection, and which documents and protocol surfaces in a patient-access system can carry the indirect form?
3. Why are MCP description, schema, annotation, and result untrusted until the application checks policy?
4. Why do deterministic controls sit outside the model, and what does the NCSC argument say about a data-instruction split inside the prompt?
5. Why does tool privilege drop to the party whose text is being read?
6. What is excessive agency in a workflow that can book or return a referral, and what does least agency remove?
7. What are the three recertification outcomes, and why does the write path re-check the grant?
8. Why is a lookalike display name a label, and what does the register compare?
9. Why can a retrieval index disclose a person after the application row is gone?
10. Which stores belong on a deletion map for an assistant that remembers, retrieves, and logs, and why is a backup a copy?
11. Why must the student read the notice before writing the breach clock, what is the course rule for the due interval, and how does that rule differ from public awareness language?
12. What makes a DPIA a design document, why must it record human involvement, and why is ISO/IEC 42001 a neighbouring assessment?
13. What intended-use sentence keeps a patient-access assistant on the access side of MDS-G010?
14. Why does a fairness average hide a district or an insurance class, and why is inspecting the stamp required?
15. Why should 2025 OWASP numbers be treated as a dated map once a 2026 edition exists, and what habit does the Agentic Top 10 add?
16. Why does Week 3's audience and status rule still decide whether a search hit may become a citation?

### Transfer prompt

Think of an assistant, a retrieval index, a grant list, or a deletion procedure in your own organization. Write seven sentences, privately.

1. The input paths you would treat as untrusted, besides the chat box, including any tool description or tool result.
2. The write that must wait for a named human.
3. The three recertification outcomes you would record, and the write that would re-check the grant.
4. The stores you would search after a deletion, including any index, log, or backup.
5. The document you would read before starting a reporting clock.
6. The named outcome you would slice before trusting a fairness average, and the stamp you would inspect.
7. The sentence you would refuse to put in a shared test note.

Keep real personal data, exploit text, and secrets out of that note.

### Further reading

Read the primary pages. Open mitigation sections. Leave example-attack scenarios unused. Course laws stay fictional. Real statutes and authority pages are background.

- OWASP Top 10 for LLM Applications 2025, the edition this book cites. https://genai.owasp.org/llm-top-10/ and https://genai.owasp.org/download/43299/. Prompt injection: https://genai.owasp.org/llmrisk/llm01-prompt-injection/. Sensitive disclosure: https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/. Excessive agency: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/. System prompt leakage: https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/. Vector weaknesses: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/.
- OWASP GenAI LLM Top 10 2026. Rankings moved. Refresh the map. Keep the trust-boundary controls. https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/ and https://genai.owasp.org/download/56857/. Preface: https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM00_Preface.md.
- OWASP Top 10 for Agentic Applications 2026. Least agency. Ten defensive rows. https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/ and https://genai.owasp.org/download/52117/.
- UK NCSC, "Prompt injection is not SQL injection," 8 December 2025. https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection.
- NIST AI RMF 1.0 and NIST AI 600-1. https://www.nist.gov/itl/ai-risk-management-framework and https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence.
- NIST SP 1270, on bias. https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence.
- NIST SP 800-53 AC-2, account review as public IAM background. https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final.
- ISO/IEC 42001 and ISO/IEC 23894, as organizational background. Neither fills G2. https://www.iso.org/standard/42001 and https://www.iso.org/standard/77304.html.
- SFDA MDS-G010, intended use as public background. https://www.sfda.gov.sa/en/guide/guidance-artificial-intelligence-and-machine-learning-aiml-enabled-medical-devices-mds-%E2%80%93-g010 and https://www.sfda.gov.sa/sites/default/files/2023-01/MDS-G010ML.pdf.
- GDPR Articles 17, 33, and 35, and ICO pages, as dated background. EDPB Guidelines 9/2022: https://www.edpb.europa.eu/documents/guidelines/guidelines-92022-on-personal-data-breach-notification-under-gdpr_en.
- Saudi PDPL and Implementing Regulation, as public background. Use the Implementing Regulation PDF that opens: https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf and https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLaw.pdf. Destruction guideline: https://sdaia.gov.sa/Documents/PersonalDataDestructionAnonymizationAndEncryptionGuideline.pdf. Breach guide: https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataBreachIncidents.pdf.
- Model Context Protocol tools specification. Treat annotations as untrusted unless the server is trusted. Treat description, schema, and result as untrusted until policy check. https://modelcontextprotocol.io/specification/2025-06-18/server/tools.
- The course artifact catalog, for the DPIA bar and the incident-timeline bar.

The next morning reconstructs an incident from telemetry. Today's store map, redacted logs, recertification record, and notice-based clock are that evidence.
