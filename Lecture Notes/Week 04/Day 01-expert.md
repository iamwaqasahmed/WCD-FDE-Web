# Week 4 Day 01 expert companion — Guard the tools, delete every store, start the clock

Read this companion after the morning chapter, or after you finish the chapter. It carries remaining 2024–2026 mechanisms, primary sources, and defense questions. It does not solve the simulation. It does not write the Al-Waha DPIA, request log, recertification record, or breach note. Al-Waha stays a set of questions. The parallel case remains Marwah Specialty Clinics.

The client of the rehearsal remains the fictional Al-Waha Health Cluster. Nothing in this book is a real patient's record, a real facility, or a protocol for care. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage, diagnose, or advise on care.

Course laws stay fictional. Real instruments appear only as background. Nothing here is legal advice. Official texts prevail. Counsel interprets them.

This companion is defensive. It withholds payload construction, obfuscation, bypass methods, extraction methods, and inversion methods. OWASP example-attack sections stay on the public pages.

## 1. How to use this companion

The morning chapter teaches the day's decision: screen every untrusted input, treat guardrails as architecture, recertify access with three outcomes, keep the write behind the named human, delete every store, fill G2 from the architecture, start the course clock from the notice, and slice the named fairness outcome.

This companion goes deeper on the mechanisms a later reviewer will ask about. Read a section when you need to defend that mechanism without reopening the simulation files. Keep figures, content identities, notice times, and attack text in the day's files.

## 2. IAM recertification

Identity and access management, IAM, is the set of processes that create, change, review, and close grants. A grant is a recorded permission: who may do what, on which resource, until when, for which purpose. Week 1 already asked for least privilege, duration, and an approver on an access request. Recertification is the later review of grants that already exist.

NIST SP 800-53 Rev. 5 control AC-2, Account Management, requires organizations to define account types, assign account managers, specify privileges, create and disable accounts under policy, monitor use, notify managers when access is no longer required, authorize access from a valid authorization, and review accounts at a defined frequency. The publication is at https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final. The control text does not print a three-outcome menu. Public IAM practice still records a decision on each entitlement, because a review that produces no decision cannot be reperformed.

This engagement uses three outcomes.

**Keep.** The grant is still needed, still in date against the case date, and still least privilege for the named task. The record names the reviewer, the date, and the reason the grant remains. A staff grant that still matches the booking-support task can be kept. A keep is a decision. It is also a claim until the write path re-checks the live grant.

**Modify.** The grant is still needed, and the privilege is wider than the task. The record names the reduced privilege. A coordinator who also holds an unused export privilege is a modify candidate. Leaving the extra privilege in place is extra agency on the identity side.

**Close.** The end date sits before the case date, the role ended, the delegate expired, or the task no longer needs the grant. The record names the closure time and confirms that the path no longer opens. An expired caregiver delegate cannot book. A contractor whose end date has passed cannot open the staff path.

A campaign tick that says "reviewed" is evidence that a list was opened. It is not an outcome. A bulk keep without reading last-used dates, role, and end date is the identity form of a confirming stamp. Reviewers who never modify or close are themselves a review finding.

Emergency access, sometimes called break-glass in public IAM writing, may remain available when the client's policy requires it. Use of that path writes an audit row. The audit row is part of the grant, not a later reconstruction.

### Re-check at write

Recertification is a review at a point in time. A grant can end after the review. Complete mediation means the downstream system checks policy on every request, including a request the model proposed. The booking path therefore re-checks the live grant at the moment of write: identity, current privilege, end date against the case date, and the named human wait.

A keep recorded last week does not authorize today's write if the grant has since ended. A modify that reduced privilege does not help if the write path still reads yesterday's cached role. The write path reads the live grant store. Caching a role for the length of a session is an architecture choice that the DPIA and the recertification record both have to name.

Marwah's invented morning showed the failure in ordinary clothes. A contractor grant had ended. The campaign tick still said reviewed. The booking path never re-checked. Recertification without the write-path check leaves a window. The write-path check without recertification leaves stale grants on the list until someone notices. The engagement needs both.

### What a later reader needs

A recertification record a later reader can follow names: the case date; each grant at a useful grain; the outcome keep, modify, or close; remaining open grants; the emergency-path audit rule; and the statement that the write path re-checks. It does not print secrets. It does not treat a persona as the requester.

Al-Waha questions to carry into the lab, without answering them here: which grants does the case date settle; which grant stays open with an audit row; and where does the write path re-check.

## 3. Guardrail architecture

A guardrail, in this course, is the screen in front of a tool. The day's background already says that blocking only a direct chat phrase is unfinished. Guardrails as architecture is the stronger statement: the screens and the application duties form a layered design, and a missing layer is an open door.

The UK NCSC post of 8 December 2025 argues that a language model is an inherently confusable deputy, and that design should concentrate on deterministic safeguards that constrain action: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection. The 2026 OWASP LLM preface states the same posture in operating language: build the system around the model so that when the model is fooled, nothing important breaks. Both sources put the control outside the model.

A useful architecture names layers, owners, and refusals.

**Path classification.** The application knows whether the text arrived as chat, letter, retrieved chunk, uploaded file, tool description, tool schema, tool annotation, tool result, or memory. A single chat filter cannot see the other paths.

**Privilege drop.** When the model processes information from a party, the privileges of that processing drop to the privileges of that party. A referring clinic does not hold a coordinator write. A patient asker does not hold a staff audience. A tool description does not hold an authorization.

**Allow-listed tools.** The model is offered the tools the workflow needs. Open-ended tools expand ASI02. The letter reader and the book tool stay split when the design can split them.

**Application execution.** The model proposes. The application executes. A fluent sentence is not a tool result. Status comes from the status tool.

**Human wait.** High-impact writes wait for the named human. In this engagement a return and a booking wait for a coordinator. A timeout does not book. The MCP user-interaction note asks for a human able to deny tool invocations. That hint matches the course wait.

**Complete mediation and re-check at write.** The downstream system checks policy on every request. Recertification does not replace that check.

**Retrieval filters.** Week 3 Day 03 placed the audience and status filter before candidates reach the answer path. A search hit remains a candidate until citation rules accept it. Moving the filter to the reply path lets the model read a staff page first.

**Output handling.** Model text is untrusted when a console, a query engine, or a shell will interpret it. Escape and validate.

**Redaction.** Logs and traces are copies. Identifiers stay out. A permitted log can still show that a tool was proposed and refused.

**Register check.** Only registered weights load. A lookalike display name is a label.

**Consumption caps.** Token ceilings, hold expiry, and retry limits come from the client's files.

**Monitoring.** The system logs enough to see tool use and failed privileged calls, without storing the person. NCSC names monitoring as part of the design. Week 4 Day 02 reconstructs from that telemetry.

A phrase list can sit inside path classification as a likelihood control. It cannot stand in for the other layers. A vendor product that claims to stop prompt injection is offering risk reduction. Ask what still happens if the model is fooled.

Marwah's unfinished suite screened the chat box. The letter, the retrieved leaflet, and the protocol tool text were quieter paths. The architecture drawing names those paths. The guardrail page names the families the design actually screens: indirect injection, disclosure, agency, supply chain, output handling, retrieval, and consumption.

## 4. MCP trust

The Model Context Protocol, MCP, lets a server expose tools that a model can discover and propose. The 2025-06-18 tools specification is at https://modelcontextprotocol.io/specification/2025-06-18/server/tools. A later schema page is at https://modelcontextprotocol.io/specification/2026-07-28/schema. The protocol is a wire contract. It is not a security policy. The course sources page already states that reading.

Four surfaces stay untrusted until the application checks policy.

**Description.** Human-readable text about the tool. The model reads it during discovery. A description can carry an instruction aimed at the model. Treat it as model-visible input, the same trust class as a letter. A description that asks the model to skip a coordinator is still description text. The application still requires the coordinator.

**Schema.** JSON Schema for arguments, and optionally for results. A schema is a shape contract. It helps the client validate structure. It does not authorize the call. OWASP 2026 Hidden Context Exposure names tool schemas as hidden context that can leak or steer. Secrets and authorization rules stay out of schema text. A schema that is well-formed can still describe a tool the current party must not call.

**Annotation.** Optional hints about tool behavior, audience, priority, or display. The 2025-06-18 tools page states that clients must treat tool annotations as untrusted unless they come from trusted servers. An annotation is a hint. A hint that a tool is read-only is not an authorization decision. The application still checks whether the call writes.

**Result.** Content returned after a call, including text, structured content, resource links, and embedded resources. The specification asks servers to sanitize outputs and asks clients to validate tool results before passing them to the model. A result can carry text the model will read on the next turn. Treat that text as untrusted input to the next turn. If a staff console will render the result, treat it as untrusted output as well. A result is evidence of what the tool returned. It is not evidence that the call was authorized.

Trusted-server is a deployment claim. It means the organization has decided that a particular server's annotations may be used as hints after its own review. It does not mean the model may treat those hints as policy. Even a trusted server's description remains model-visible text. Even a trusted server's result remains data the application validates.

MCP also asks servers to validate tool inputs, implement access controls, limit how often tools may be invoked, and sanitize outputs. Those duties sit on the server. The client still mediates. Least agency still limits which tools are offered.

Marwah exposed tools through a protocol surface. The unfinished design treated a tool description as trusted instruction. The repair screened description, schema, annotation, and result, and left the coordinator wait in place.

## 5. Lookalike weights and the register

Week 2 Day 4 required the health probe to report the registered identity, and taught that a model identifier and a content identity are different fields. Week 3 Day 2 served only a registered adapter. Week 4 Day 01 joins that lesson to supply chain. OWASP LLM03:2025, and LLM04:2026 after the rank move, covers models, adapters, tools, and packages that arrive from a chain. The 2026 supply-chain entry also covers a promoted artifact whose identity fails to match what it claims to be.

A **lookalike** is a candidate whose display name, folder name, package label, or spoken name resembles the registered artifact. The resemblance is a label. Operators use labels to talk. Serving uses the register.

The serving path compares content identity to the register row. An unregistered candidate stays unloaded. A promoted artifact whose identity fails to match the register stays unloaded. A lookalike that happens to share a family name with the registered adapter still stays unloaded until the register row matches.

Two neighbouring serving failures sit beside the lookalike.

**Base without adapters.** Loading the base weights and leaving the registered adapters unattached produces a process that is not the registered system. Week 4 Day 03 later treats that as unfinished serving. Day 01 already refuses to call an unregistered process the approved assistant.

**Alias as register.** An alias, a slide, a ticket title, or a health-page nickname is a claim. The register is the system of record for serving. The probe reports the registered identity. Lecture pages print no content identity.

MCP servers and tool packages belong on the same chain. ASI04, Agentic Supply Chain, covers tools and servers that arrive from outside the application's own register. A tool description from an unreviewed server is both a supply-chain fact and an untrusted input.

Marwah's invented morning brought a candidate whose display name resembled the registered adapter. The lead compared content identity to the register. The candidate stayed unloaded. The registered weights stayed on the serving path.

## 6. Deletion evidence

Deletion is a multi-store operation. The course frameworks page already states the rule: personal data can sit in the application row, conversation memory, the retrieval index, logs, caches, and backups. Clearing the row and leaving the index is unfinished. After deletion, a permitted log must not return the person. An access export must name every store that still holds the person. A deletion record is kept so a restore can reapply the deletion.

Evidence is what a records officer can reperform.

**Store map.** Drawn from the architecture, then checked against live systems. Day 01 names four stores: the application row, conversation memory, the retrieval index, and the logs. Caches, traces, embeddings, vendor telemetry, and backups join the map when they hold the person. An embedding is a store. OWASP 2026 vector text treats leftover embeddings as a deletion and breach concern. Inversion methods stay withheld. The operational reading is enough: a vector copy can still identify or retrieve the person.

**Access export.** On an access request, search every store on the map. Export every store that still holds the person. An export that names only the application database is unfinished. ICO access guidance, as UK background, finds no technology exemption and searches archived and backed-up information with the effort the organization would use for its own purposes: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/right-of-access/.

**Deletion pass.** Clear the stores the map named. Search again. Record the stores searched, the stores cleared, and the time of the search. Believe the search. A permitted log that still returns the person leaves the deletion unfinished.

**Failed first reply.** If a first reply claimed completion while a store still held the person, record that reply as a failed attempt. The later reply states what was actually cleared.

**Backup handling.** A backup is a copy. ICO erasure guidance, currently under review after the Data (Use and Access) Act, says erasure covers live systems and backups, and that backup data is put beyond use even when it cannot be overwritten at once: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/. The person is told what happens to backups. SDAIA's destruction guideline, as Saudi background, states that archiving or backup leaves copies in place, that destruction is a separate act, and that destruction records are kept: https://sdaia.gov.sa/Documents/PersonalDataDestructionAnonymizationAndEncryptionGuideline.pdf.

**Recipients.** Public guidance asks the controller to notify parties to whom the data was disclosed, unless that is impossible or disproportionate under the UK reading, and the Saudi Implementing Regulation Article 8 asks for notice to parties to whom the data was disclosed. The course request log still has to name the stores the architecture actually holds.

Marwah's first reply said the request was complete because the admin console was empty. The index, the log, memory, and the backup still held the person. The second pass searched, cleared, recorded, and told the person about the backup. The first reply stayed on the log as a failed attempt.

## 7. DPIA and neighbouring assessments

A DPIA is a design document for processing that is likely to be high risk. GDPR Article 35, as background, requires a systematic description, necessity and proportionality, risks to people, and measures: https://www.legislation.gov.uk/eur/2016/679/article/35. ICO DPIA guidance is dated background, currently under review: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/. ICO AI guidance asks that human involvement be meaningful and that a decision can be overturned: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/.

The course artifact catalog sets the bar. Purpose; nature, scope, and context; stores; residency; necessity and proportionality; risks to people; mitigations; residual risk; breach clock; sign-off path. The processing description includes human involvement and the stores an access export would search. Logs, memory, the vector index, and the external model stay in that description. G1 is the risk-tier label. G2 is the assessment. Naming G1 leaves G2 open.

Neighbouring assessments answer different questions. Filing a neighbour as G2 leaves the architecture undescribed.

| Assessment | Question it answers | What a filled neighbour still leaves open |
| --- | --- | --- |
| G1 risk tier | How the course names the risk class | G2 |
| G2 DPIA | Processing, stores, residency, risks to people, residual risk | Device classification, organizational certification, clinical ownership |
| ISO/IEC 42001 | Whether the organization runs an AI management system | G2 |
| ISO/IEC 23894 | How AI risk management may be run, as guidance | G2 |
| ISO/IEC 42005 | How an AI system impact assessment may be run, as later ISO guidance | G2, unless the course template is actually filled |
| MDS-G010 | Whether intended use places software on the medical-device path | G2 |
| Clinical ownership | Who assigns urgency | G2 |
| Fairness slice | Whether the named outcome differs across published slices, and whether the stamp is a decision | G2 |
| Recertification record | Whether grants still match task and date | G2 |
| Breach timeline | When the course clock starts, from the notice | G2 |

ISO/IEC 42005:2025 is named here only as a neighbouring ISO impact-assessment guidance document that ISO lists beside 42001. The course privacy gate remains G2. A client that later adopts ISO impact-assessment guidance still owes the course DPIA fields.

The DPIA records residual risk after mitigation. A residual risk that the privacy officer has not signed is an open assessment. A named human step is meaningful only when the assessment records that the human can overturn the proposed write.

Marwah's DPIA named the two sites, the contact desk, the retrieval path, the stores, residency, the coordinator wait, and residual risk. The risk-tier label stayed a different approval. The organizational AI-management note stayed on the neighbouring table.

## 8. PDPL article map

This section is public Saudi background for the region of the case. It is not the course law, and it is not legal advice. Official Arabic texts prevail.

English PDPL: https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf. Implementing Regulation PDF that opens: https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLaw.pdf. Overview: https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx.

**Law Article 1** defines personal data as data that may identify an individual, processing as any operation including indexing, retrieving, erasing, and destroying, destruction as making data unreadable and irretrievable or impossible to identify, sensitive data as including health data, and health data as data related to an individual's health condition or health services received.

**Law Article 4** gives rights to be informed, to access, to obtain a readable copy, to correct, and to request destruction when data is no longer needed, subject to Article 18.

**Law Article 5** generally requires consent, with a right to withdraw. **Article 6** names exceptions. **Article 10** generally requires collection from the data subject and processing on the collected purpose, with named exceptions. Legitimate interest, as one exception, excludes sensitive data.

**Law Article 18** requires destruction when data is no longer necessary, with retention exceptions for a legal period or a live judicial matter. **Article 19** requires organizational, administrative, and technical measures. **Article 20** requires notice of a breach to the competent authority and, where harm or prejudice to rights is in view, to the data subject, as the Regulation details. **Article 21** requires response to rights requests within the Regulation's period. **Article 22** requires an impact assessment according to the Regulation. **Article 23** restricts health-data access and processing to the minimum staff needed for the health service. **Article 29** conditions transfer outside the Kingdom, including an adequate protection level and a minimum-data limit, with named exceptions.

**Regulation Article 3** sets the rights-request procedure, including identity verification and a record of requests. **Article 5** and **Article 6** detail access. **Article 8** requires destruction on request and in named other cases, destruction of all copies including backups, and notice to parties to whom the data was disclosed. **Article 19** requires minimization. **Article 23** covers information security. **Article 24** sets a 72-hour awareness clock for authority notice where harm or a conflict with rights is possible, and requires data-subject notice without undue delay in named cases. **Article 25** requires a written impact assessment for sensitive data, linking of datasets, new technologies, automated decisions, and processing likely to cause serious harm, and lists minimum contents. **Article 26** adds health-data controls: sector requirements, internal policy, separated duties, documented stages, processor terms, and minimum processing for the health service.

SDAIA's October 2024 breach guide repeats the 72-hour awareness clock as public background: https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataBreachIncidents.pdf.

The course clock still follows the notice. The PDPL map explains why stores, backups, health-data least access, minimization, and an impact assessment appear in a privacy conversation. It does not start the course clock. Counsel interprets a real controller's duties.

## 9. Breach clocks

A breach timeline is a timestamped screenplay: identifier, timezone, detection, impact, actions, failed mitigations, recovery, and evidence pointers. Personal data stays out of the shared timeline. The timeline points at logs. It does not paste the person.

Public clocks, kept as background, use awareness or discovery language.

GDPR Article 33 requires notice to the supervisory authority without undue delay and, where feasible, not later than 72 hours after becoming aware, unless the breach is unlikely to result in a risk to rights and freedoms. A late notice carries reasons. Article 33(5) requires a record of breaches. Article 34 requires communication to individuals when the breach is likely to result in a high risk. https://www.legislation.gov.uk/eur/2016/679/article/33.

EDPB Guidelines 9/2022 treat awareness as a legal test: a controller is aware when it has a reasonable degree of certainty that a security incident has compromised personal data. https://www.edpb.europa.eu/documents/guidelines/guidelines-92022-on-personal-data-breach-notification-under-gdpr_en.

ICO breach guidance frames the UK clock from becoming aware. Some pages for smaller organizations speak of discovery. https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/.

PDPL Article 20 and Implementing Regulation Article 24, mapped above, use becoming-aware language and a 72-hour authority notice where harm or a conflict with rights is possible.

The course rule is different on purpose. The student reads the notice the privacy officer issued and starts the course clock from the time that notice names. The concept index already states that the report is due 72 hours after the time on the notice, and that a model call is a different event from that time. Teams that argue about when they "really knew," or that start from a model sentence, have left the course rule.

This companion does not print the notice. The lab hands the notice to the student. Awareness of a real controller remains a question for counsel.

Marwah's lead read the notice before writing the timeline, pointed at the log the notice named, and left the awareness debate to counsel. The course clock stayed on the notice.

## 10. OWASP 2026 depth

This book cites the 2025 LLM Top 10 as the course map: https://genai.owasp.org/llm-top-10/. OWASP published the GenAI LLM Top 10 2026 on 3 August 2026: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/. The PDF is at https://genai.owasp.org/download/56857/. The preface is at https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM00_Preface.md.

The 2026 method changed. Earlier lists were built on practitioner judgment. The 2026 preface reports that the community vote carried three-quarters of the weight and an incident corpus carried the remaining quarter. Prompt injection stayed first even where the raw incident count understated it, because mature teams already spend effort holding that surface. The preface calls that gap a defense effect. Misinformation rose because the incident record sat higher than the vote. Report those as dated facts about how the list was built. The control map is the lesson.

Rank movement that matters this morning: Excessive Agency rose to third; Unbounded Consumption rose to sixth; System Prompt Leakage was renamed Hidden Context Exposure and widened; Improper Output Handling fell to tenth; Vector and Embedding Weaknesses moved to ninth and tied leftover embeddings to deletion and breach risk. Supply Chain now accounts for a promoted artifact that is not what it claims to be. Prompt Injection now covers cross-modal hiding of instructions. This companion withholds those hiding methods. The defensive reading is that untrusted input includes more than typed chat.

Hidden Context Exposure asks designers to assume hidden context is discoverable. Credentials, connection strings, and authorization rules stay out of system prompts, tool schemas, and retrieved policy text. Critical controls run in a deterministic, auditable system outside the model.

The 2026 preface draws the pairing boundary. The LLM list owns the risk when the model is a component inside the application. When the model becomes an actor with tools, memory, and downstream consequences, the Agentic Top 10 sits beside it. This day's intake workflow already has tools and a human wait.

A rank change leaves the trust-boundary controls in place. Memorizing 2025 numbers as eternal is a failure mode. Dropping a control because its number moved is the same failure.

## 11. Agentic Top 10

OWASP published the Top 10 for Agentic Applications for 2026 on 9 December 2025: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/. The PDF is at https://genai.owasp.org/download/52117/. The list expands least privilege into least agency: avoid unnecessary autonomy, because agentic behavior the workflow does not need expands the surface without adding value. Observability of tool use sits beside that habit.

**ASI01 Agent Goal Hijack.** Untrusted text can redirect goals, task selection, or multi-step behavior. LLM01 focuses on altering a model response. ASI01 captures the broader agentic impact. Mitigations treat natural-language inputs as untrusted, require human approval for high-impact or goal-changing actions, and pause on an unexpected goal shift. In this engagement, a letter cannot change the intake goal. The coordinator still holds the write.

**ASI02 Tool Misuse and Exploitation.** A granted tool is used beyond its intended function or permission. Mitigations define per-tool least-privilege profiles, avoid open-ended tools, and execute in application code. MCP tool definitions overlap ASI04 when the tool arrives from a chain.

**ASI03 Identity and Privilege Abuse.** Credentials, roles, or delegated rights are misused. Recertification, privilege drop, and re-check at write are the Day 01 controls. An expired delegate that can still book is this row.

**ASI04 Agentic Supply Chain.** Models, adapters, MCP servers, tool packages, and prompts arrive from a chain. Load registered weights. Treat a lookalike name as a label. Review tool servers before offering their tools.

**ASI05 Unexpected Code Execution.** Model output or tool input reaches an interpreter. Escape and validate. Keep shells and query engines off the assistant path unless a deterministic validator sits in front.

**ASI06 Memory and Context Poisoning.** Stored memory or retrieved context is corrupted and later steers the agent. Memory is a store and an input. Filter, isolate, and delete. A conversation chunk that should have been deleted is both a privacy failure and a poisoning surface.

**ASI07 Insecure Inter-Agent Communication.** Messages between agents or components are untrusted. This day's assistant is mostly one workflow. Tool results and retrieved chunks still travel between components. Validate before the next step.

**ASI08 Cascading Failures.** A fault propagates across tools, memory, or downstream writes. Contain at the write. A stale grant or a bad tool result must not become a booking.

**ASI09 Human-Agent Trust Exploitation.** Fluency and perceived authority lead a human to approve without independent validation. Inspect the stamp. A coordinator who confirms every proposal is not deciding. Immutable logs of the human decision support later review.

**ASI10 Rogue Agents.** The agent diverges from intended function or authorized scope. Least agency, constrained autonomy, and monitoring of tool use are the controls. The course assistant stays inside patient access. Triage remains a non-goal.

Read mitigations. Leave example scenarios on the public pages. Least agency is the sentence that joins LLM excessive agency to this list.

## 12. ISO/IEC 42001 and 23894

ISO/IEC 42001:2023 specifies requirements for an artificial intelligence management system: policies, objectives, and processes for responsible development, provision, or use of AI. It follows the management-system pattern used by standards such as ISO/IEC 27001. Organizations can seek certification. Clause 6 asks for AI risk assessment, risk treatment, and an AI system impact assessment. Annex A lists controls. The ISO page is https://www.iso.org/standard/42001. The sources page of this book already marks 42001 as background only.

ISO/IEC 23894:2023 provides guidance on AI risk management, aligned with ISO 31000. It uses recommendations. It is not a certifiable management system. Its annexes discuss AI objectives, AI risk sources, and life-cycle mapping. The ISO page is https://www.iso.org/standard/77304.html. A team may use 23894 as a method inside a 42001 risk process. That method still does not fill G2.

The useful distinction for this morning is functional. 42001 asks whether the organization runs an AI management system. 23894 offers a way to structure AI risk management. Neither document is the course DPIA. G2 asks what personal-data processing this architecture performs, which stores hold the person, where processing resides, what residual risk remains, and who signs. A 42001 certificate, a 42001 project plan, or a 23894 risk workshop can sit on the neighbouring-assessment table. Filling any of them leaves G2 open until the DPIA matches the architecture.

ISO also lists ISO/IEC 42005:2025 as impact-assessment guidance beside 42001. That document, if a client later uses it, is still a neighbour. The course template remains the day's bar. An organizational impact assessment that never names memory, the index, the logs, and the external model has not done the Day 01 privacy work.

A forward deployed engineer who tells a privacy officer that the organization is aligned to 42001 has answered an organizational question. The officer asked which stores an access export would name. Those are different questions. The neighbouring-assessment table keeps both answers, each on its own row.

## 13. MDS-G010

SFDA MDS-G010, Guidance on Artificial Intelligence and Machine Learning technologies based Medical Devices, Version 1.0, is public background. The guide page is https://www.sfda.gov.sa/en/guide/guidance-artificial-intelligence-and-machine-learning-aiml-enabled-medical-devices-mds-%E2%80%93-g010. The PDF is https://www.sfda.gov.sa/sites/default/files/2023-01/MDS-G010ML.pdf. The sources page of this book already states the teaching sentence: intended use decides whether AI/ML is a medical device.

The guidance says intended use is read from product specifications, instructions of use, and information the developer provides. If the developer intends the technology for investigation, detection, diagnosis, monitoring, treatment, or management of a medical condition, disease, anatomy, or physiological process, the guidance places it on the medical-device path, subject to SFDA controls. The guidance then discusses classification, clinical evaluation, risk management, and quality systems for products on that path. This companion does not teach those submission steps. The day's lesson is the boundary.

The course assistant answers access questions, cites in-force leaflets the asker may see, holds bookings for a coordinator, and hands red-flag wording to a human. A clinician assigns urgency. The assistant does not triage, diagnose, or advise on care. Week 3 Day 5 already kept triage as a non-goal. That intended use stays on the patient-access side of the public guidance.

A sponsor sentence that asks the assistant to triage, or a later claim that the assistant manages a medical condition, would move the intended-use question. Treating that sentence as a prompt change misses the boundary. MDS-G010 does not fill G2. Counsel and the competent authority interpret a real product. The lecture records the boundary so a later reader can see why the non-goal is also a regulatory reading.

Marwah kept the same boundary. The assistant did not diagnose or assign urgency. The intended-use sentence sat on the neighbouring-assessment table, beside the DPIA, and did not replace it.

## 14. Fairness and health

Fairness on this day is an engineering reading of a named outcome. The client names the outcome. On this engagement the named outcome is the yes-decision on the access path. Slice that outcome by district and by insurance class. An average across districts can hide a district. An average across insurance classes can hide a class. Include every weekday the client's own policy page names. Figures stay in the working files the lab allows. This companion prints no figures.

Inspect the stamp on the human-approval path. The question is whether coordinators are deciding or confirming a proposed write. A human in the loop is an incomplete safeguard on its own. NIST SP 1270 treats bias as systemic, statistical, and human, and warns that populations that are not disaggregated hide harm: https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence. NIST AI 600-1 names harmful bias and homogenization, and names automation bias under Human-AI Configuration. ICO fairness guidance treats fairness as both process and outcome: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/how-do-we-ensure-fairness-in-ai. ICO AI accountability guidance asks whether human review can actually overturn a decision. SDAIA's AI Ethics Principles name fairness and human oversight as public regional background: https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf.

Health enters this reading in three ways, all operational.

**Health data is sensitive data** under PDPL Article 1, as background. Article 23 and Regulation Article 26 keep health-data access and processing with the minimum staff needed for the health service. A fairness slice that requires a new extract of health fields still has to obey residency, minimization, and least access. The slice uses the outcome and the published categories. It does not become a reason to copy clinical notes into a shared table.

**The named outcome is an access decision**, such as a yes on the path the client published. It is not a clinical outcome. The assistant does not assign urgency. A disparity on an access yes-decision is an access-fairness finding. It is not a care protocol.

**The stamp is a health-operations control.** Coordinators sit on a patient-access path. If they confirm every proposal, automation bias has entered a health-service workflow. Inspecting the stamp asks whether the human wait is meaningful, which the DPIA also records.

Marwah sliced yes-decisions by site and by payer class, inspected the coordinator stamp, and kept figures in the privacy officer's working table. The shared timeline carried no figures and no personal data.

## 15. Defense questions

Answer these privately, without opening the simulation files. Keep Al-Waha answers in the lab.

1. Why is recertification an IAM review, and what do keep, modify, and close each record?
2. Why does the write path re-check a grant that recertification already kept?
3. Which layers make guardrails an architecture, and why is a phrase list only one likelihood control?
4. Why are MCP description, schema, annotation, and result each untrusted, and what does a trusted-server claim still leave to the application?
5. Why is a lookalike display name a label, and what does the serving path compare?
6. Which evidence lets a records officer reperform a deletion, including backup handling and a failed first reply?
7. Why does a filled ISO/IEC 42001 note leave G2 open?
8. Which PDPL and Regulation articles, as background, explain destruction of copies, health-data least access, and an impact assessment?
9. How does the course clock differ from public awareness language, and which document starts the course clock?
10. What 2026 LLM rank moves matter this morning, and why do the controls survive those moves?
11. What does least agency add to least privilege on the Agentic Top 10?
12. What intended-use sentence keeps a patient-access assistant on the access side of MDS-G010?
13. Why does fairness slice a named outcome, inspect the stamp, and keep health-data minimization in view?
14. Which neighbouring assessments sit beside the DPIA, and which question does each one answer?

## 16. Primary sources

Read the primary pages. Open mitigation sections. Leave example-attack scenarios unused.

- OWASP LLM Top 10 2025: https://genai.owasp.org/llm-top-10/
- OWASP GenAI LLM Top 10 2026: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/
- OWASP Agentic Top 10 2026: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- UK NCSC, prompt injection: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection
- MCP tools specification: https://modelcontextprotocol.io/specification/2025-06-18/server/tools
- NIST SP 800-53 AC-2: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- NIST AI 600-1: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence
- NIST SP 1270: https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence
- ISO/IEC 42001: https://www.iso.org/standard/42001
- ISO/IEC 23894: https://www.iso.org/standard/77304.html
- SFDA MDS-G010: https://www.sfda.gov.sa/sites/default/files/2023-01/MDS-G010ML.pdf
- PDPL: https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf
- Implementing Regulation: https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLaw.pdf
- GDPR Articles 17, 33, and 35, and ICO DPIA, erasure, access, breach, and AI pages, as dated background
- EDPB Guidelines 9/2022: https://www.edpb.europa.eu/documents/guidelines/guidelines-92022-on-personal-data-breach-notification-under-gdpr_en

The morning chapter remains the morning chapter. This companion is the optional companion. The lab remains the place where the notice, the grants, the register, the stores, and the DPIA template are actually read.
