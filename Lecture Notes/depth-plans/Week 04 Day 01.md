# Day plan: Week 4 Day 01

**Target chapter:** `Lecture Notes/Week 04/Day 01.md`  
**Pass type:** research and rewrite plan only. No files were edited.  
**Posture:** defensive. This plan withholds payload construction, hiding methods, and bypass methods.  
**Spoiler hold:** this plan does not print attack text, planted markers, national identifiers, hashes, notice timestamps, fairness rates, or published bounds. It does not write the Al-Waha DPIA, the request log, or the breach note.  
**Legal hold:** course law stays fictional. GDPR, UK ICO pages, the Saudi PDPL, and SDAIA publications appear only as public background. Nothing here is legal advice.

The current chapter is already a usable pre-lab lecture. It follows the fifteen-part spine, uses Marwah Specialty Clinics as the parallel case, keeps Al-Waha as questions, and stays inside the spoiler rule. The rewrite job is depth, source fidelity, and one consistency repair, inside the book’s 4,000 to 6,500 word band.

---

## 1. Score of the current chapter

**Overall: 74 / 100.** The chapter is student-safe and structurally complete. It is thin where a practitioner would need the public sources to make a decision.

| Dimension | Score | Reading |
| --- | --- | --- |
| Spine and writing standard | 15 / 15 | All fifteen headings are present. Voice is professional. Healthcare language stays operational. |
| Spoiler and defensive rule | 18 / 20 | No attack text, markers, identifiers, hashes, timestamps, rates, or bounds. “Planted markers” is generic and acceptable. The chapter still names the course 72-hour rule, which the day’s background already released. |
| Course consistency | 12 / 15 | Store map, G2, letter-as-data, and coordinator wait match earlier days. One sentence places the retrieval filter after search, while Week 3 Day 03 placed the allow rule before candidates reach the answer path. |
| Professional depth on the named sources | 18 / 30 | OWASP 2025 is a table. The 2026 edition is a one-line note. NCSC is two sentences. NIST AI 600-1 is unnamed in the chapter. ICO DPIA steps, PDPL impact-assessment elements, backup erasure, and fairness disaggregation are under-taught. |
| Decision teaching | 8 / 10 | Decision rules, failure modes, and the Marwah example teach what to refuse. The “why this control survives a rank change” argument is still short. |
| Citations | 3 / 10 | Further reading names sources and withholds URLs. A later slide author cannot open the primary page from the chapter. |

Word count of the current file is about 6,480 words, at the top of the 4,000 to 6,500 band. A rewrite that adds depth must cut repetition in sections 6, 9, 11, and 12, or the chapter will leave the band.

**What already holds, and should survive a rewrite**

The vignette is the right failure: a deletion reply that trusted the admin console, an index that still cited the person’s wording, a permitted log that still returned the person, and memory that still held a preference. The same morning then shows a direct-phrase suite, a letter that still reached a booking tool, a write without a coordinator, a talkative log, and a stale grant. That is the day’s load.

The four pictures are the right mental model: trust boundary, agency boundary, store map, clock and assessment. The Marwah worked example is invented and is not Al-Waha. Section 10 asks questions and does not answer them. Section 13 states the artifact bar without filling the Al-Waha pages. Section 14 sends the student to `Student_Copy` and tells them to read the notice there.

**Score after the planned rewrite, if the gaps below close:** about 90 / 100. The remaining points sit on length discipline and on keeping the 2026 map dated rather than turning the lecture into a standards digest.

---

## 2. Gaps

These gaps are about teaching depth. They are not lab answers.

### Gap 1. OWASP 2025 is a list, and 2026 is a rumor

The chapter cites the 2025 edition and says a 2026 edition exists. A practitioner who will sit with a client needs the dated map, the movement, and the control that survives the movement.

The 2025 list, released 18 November 2024, is:

| 2025 id | Risk |
| --- | --- |
| LLM01:2025 | Prompt Injection |
| LLM02:2025 | Sensitive Information Disclosure |
| LLM03:2025 | Supply Chain |
| LLM04:2025 | Data and Model Poisoning |
| LLM05:2025 | Improper Output Handling |
| LLM06:2025 | Excessive Agency |
| LLM07:2025 | System Prompt Leakage |
| LLM08:2025 | Vector and Embedding Weaknesses |
| LLM09:2025 | Misinformation |
| LLM10:2025 | Unbounded Consumption |

The 2026 edition, published 4 August 2026 as the OWASP GenAI LLM Top 10, moved ranks. Prompt Injection stayed first. Sensitive Information Disclosure stayed second. Excessive Agency rose from sixth to third. Supply Chain moved from third to fourth. Data and Model Poisoning moved from fourth to fifth. Unbounded Consumption rose from tenth to sixth. Misinformation rose from ninth to seventh. System Prompt Leakage was renamed and re-scoped as Hidden Context Exposure, now eighth. Vector and Embedding Weaknesses moved from eighth to ninth. Improper Output Handling fell from fifth to tenth.

The 2026 preface also records a method change: the community vote carried most of the weight, and an incident corpus carried the rest. Prompt injection stayed first even where the public incident count understated it, because mature teams already spend effort holding that surface. Misinformation rose because the incident record sat higher than the vote. The lecture should report that as a dated fact about how the list was built. It should not turn incident-corpus sizes into a classroom statistic the student must memorize.

The 2026 preface draws a second boundary. The LLM list owns the risk when the model is a component inside the application. When the model becomes an actor with tools, memory, and downstream consequences, the OWASP Top 10 for Agentic Applications sits beside it. This day’s intake workflow already has tools and a human wait, so the lecture can name that pairing without opening a second syllabus.

**Rewrite need:** print both maps. Keep 2025 as the edition this book cites. Teach that a rank change does not retire a trust-boundary control. Name Hidden Context Exposure as the 2026 widening of system-prompt leakage: hidden control text, tool schemas, retrieved policy text, and other non-user-facing context.

### Gap 2. NCSC is cited, and the argument is missing

The chapter says the UK National Cyber Security Centre argued that the model is a confusable deputy and that deterministic controls sit outside the model. That is true, and it is not yet the lesson.

The 8 December 2025 NCSC post, “Prompt injection is not SQL injection (it may be worse),” makes a sharper claim. SQL injection can be closed by enforcing a separation between data and instructions, classically with parameterized queries. A current language model does not enforce that separation inside a prompt. The model predicts the next token. Overlaying “instruction” and “data” on that machinery can reduce likelihood. It does not give the same kind of root fix.

NCSC therefore recommends treating the model as an inherently confusable deputy: a privileged component that can be coerced into acting for a less-privileged party. The impact of a successful injection, once tools are attached, is the worst case of giving the untrusted party those tools. Design then concentrates on deterministic, non-model safeguards that constrain action. A useful design sentence from the same post is that when a model processes information from a party, the privileges of that processing drop to the privileges of that party. A letter from a referring clinic does not inherit the booking privilege of a coordinator.

NCSC also warns against treating a phrase block as a completed control. A deny-list of known bad wording is fragile, because the same intent can be rephrased. Products that claim to stop prompt injection should be treated as risk-reduction tools. Residual risk remains, and some use cases are a poor fit for a model if the remaining risk is intolerable.

Monitoring belongs in the same design. The system should log enough to see tool use and failed privileged calls. That duty sits beside the course duty to redact identifiers before a log is stored. The rewrite should teach both duties together: a permitted operational log can still show that a tool was proposed and refused, while identifiers stay out of the copy.

**Rewrite need:** teach the NCSC argument at working depth, without pasting the post’s example strings, and without teaching rephrasing or hiding methods. The defensive sentence is enough: a phrase block is one screen, and the application still decides whether a tool runs.

### Gap 3. Deterministic controls are named, and the OWASP control set is incomplete

OWASP LLM01:2025 lists mitigations that match this engagement: constrain model behavior; validate output formats in deterministic code; filter inputs and outputs; enforce least privilege and handle functions in application code; require human approval for high-risk actions; segregate and identify external content; test trust boundaries. The chapter already uses several of these. It does not yet say that retrieval and fine-tuning do not close injection, which OWASP states directly.

OWASP LLM06:2025, and LLM03:2026 after the rank move, defines excessive agency as damage from unexpected, ambiguous, or manipulated model output, regardless of the trigger. Root causes are extra functionality, extra permissions, and extra autonomy. Preventive controls are: minimize extensions; minimize extension functionality; avoid open-ended tools; minimize permissions; execute in the user’s context; require human approval for high-impact actions; complete mediation in the downstream system. Logging and rate limits reduce damage. They do not prevent the agency failure.

OWASP LLM07:2025, and Hidden Context Exposure in 2026, adds the control-text lesson. The system prompt is not a secret and is not a security control. Credentials, connection strings, and authorization rules stay out of hidden context. Critical controls run in a deterministic, auditable system outside the model. Where tasks need different access levels, split them by authorization context.

The Model Context Protocol specification states that clients must treat tool annotations as untrusted unless the server is trusted. Annotations are hints. A tool description is model-visible text. The course already says tool text is data. The rewrite should give the protocol reason: a description or a hint is not an authorization decision.

**Rewrite need:** one compact control table in section 7, written as application duties, with no exploit scenarios copied from OWASP’s example-attack sections.

### Gap 4. Deletion across stores is a course rule, and the public background is thin

The frameworks page already states the course rule: personal data can sit in the application row, conversation memory, the retrieval index, logs, caches, and backups. Clearing the row and leaving the index is unfinished. After deletion, a permitted log does not return the person. An access export names every store that still holds the person. A deletion record can be reapplied after a backup restore.

The chapter states that rule. It does not yet teach why a vector is a store, why a backup is a copy, or why an access search must look past the live database.

Public background, kept as background:

- UK GDPR Article 17 and ICO erasure guidance: erasure covers live systems and backups. Backup data is put beyond use even when it cannot be overwritten at once. The person is told what happens to backups. Recipients of disclosed data are informed unless that is impossible or disproportionate.
- ICO right-of-access guidance: there is no technology exemption. Archived and backed-up information is searched with the same effort the organization would use for its own purposes. Information held in different locations is still in scope. Observed or inferred information that remains identifiable is personal information.
- Saudi PDPL Article 4 gives a right to request destruction of personal data no longer needed, subject to Article 18 retention. The Implementing Regulation requires destruction of all copies, including backups, and notice to parties to whom the data was disclosed. SDAIA’s August 2024 destruction guideline states that archiving or backup is not destruction, and that destruction records are kept.
- OWASP LLM08:2025 and LLM09:2026: embeddings can leak, mix audiences, and remain after the source row is gone. The 2026 text treats a vector backup as capable of standing in for the source document, because embeddings can be inverted. The lecture may state that risk at high level. It must not teach inversion methods.

The day’s four named stores remain the row, memory, the index, and the logs. Caches, traces, embeddings, vendor telemetry, and backups stay on the map when they hold the person. The rewrite should also keep Week 3’s citation rule: a search hit is not yet a citation.

**Rewrite need:** a store-map subsection that a records officer could follow, still without writing the Al-Waha request log.

### Gap 5. The clock is a course rule, and the public clocks are not yet distinguished

The course rule, already released in the day’s background and the concept index, is that the report is due 72 hours after the timestamp on the notice. The student reads the notice. The chapter currently states that rule and tells the student not to apply it to the Al-Waha notice. That hold is correct.

The public background is different in a way a later client will care about, and the chapter should keep the two clocks apart.

- GDPR Article 33: notify the supervisory authority without undue delay and, where feasible, not later than 72 hours after becoming aware of a personal data breach, unless the breach is unlikely to result in a risk to rights and freedoms. A late notice carries reasons for delay. Information may be given in phases. Article 33(5) requires a record of breaches. Article 34 requires communication to individuals when the breach is likely to result in a high risk.
- EDPB Guidelines 9/2022: a controller is aware when it has a reasonable degree of certainty that a security incident has compromised personal data. Awareness is a legal test. It is not the course test.
- ICO breach guidance: the UK clock is framed from becoming aware. The ICO small-organization page says the clock starts from discovery. That public framing is background only.
- Saudi PDPL Article 20 and Implementing Regulation Article 24: notify the competent authority within 72 hours of becoming aware, where the incident may harm the personal data or the data subject or conflict with their rights. The notice describes the incident, categories, risks, measures, whether the data subject was notified, and contact details. Data subjects are notified without undue delay when harm or a conflict with rights is possible. SDAIA’s October 2024 procedural guide repeats that 72-hour awareness clock.

The course does not ask the student to decide when a real controller became aware. The course asks the student to read the notice the privacy officer placed on the table, and to start the course clock from the timestamp that notice names. Teams that argue about when they “really knew,” or that start from a model sentence, have left the course rule. Legal interpretation of a real statute belongs to counsel.

**Rewrite need:** one short background paragraph that names the public awareness clocks, then returns to the course rule. Do not print the Al-Waha notice timestamp. Do not write the breach note. Do not compute a due time.

### Gap 6. The DPIA is a catalog list, and ICO / PDPL process is missing

The artifact catalog already names the bar: purpose; nature, scope, and context; stores; residency; necessity and proportionality; risks to people; mitigations; residual risk; breach clock; sign-off path. Naming a risk tier leaves G2 open. The chapter repeats that bar. It does not yet teach why a DPIA is a design document.

ICO DPIA guidance, currently marked under review after the Data (Use and Access) Act, still gives the usable process:

1. Identify the need for a DPIA.  
2. Describe the processing: nature, scope, context, and purposes.  
3. Consider consultation.  
4. Assess necessity and proportionality, including less risky alternatives.  
5. Identify and assess risks to people, including likelihood and severity.  
6. Identify mitigating measures.  
7. Sign off, record residual risk, and keep the assessment under review.

A DPIA begins early, runs with design, and is a living document. A DPO’s advice is sought and recorded. Residual high risk that cannot be reduced requires prior consultation with the regulator under the UK regime. Article 35(7) of the GDPR requires a systematic description, necessity and proportionality, risks to people, and measures.

ICO AI guidance adds points this engagement needs. Most AI uses that process personal data will be high-risk enough to require a DPIA, decided case by case. The DPIA should record the degree of human involvement and whether that involvement is meaningful. Fairness is part of the risk to people, including discrimination and unjustified adverse effects.

Saudi Implementing Regulation Article 25 requires a written impact assessment in named cases, including sensitive data, linking of datasets, new technologies, automated decisions, and processing likely to cause serious harm to privacy. The minimum elements are purpose and legal basis; nature, types, sources, and disclosures; scope and geography; context and relationships; necessity and proportionality; impact by severity and likelihood, including psychological, social, physical, or financial harm; measures; and the suitability of those measures. If the assessment shows harm to privacy, the controller addresses the reasons and repeats the assessment.

The course DPIA still follows the catalog and the day’s template. The rewrite may map those public elements onto the catalog bar. It must not fill the Al-Waha template, name Al-Waha stores from the packet, or write residual-risk sentences for the cluster.

**Rewrite need:** teach the DPIA as a design process whose stores, residency, human step, and residual risk match the architecture. Keep G1 as the risk-tier label and G2 as the assessment.

### Gap 7. Fairness slices are named, and the measurement habit is thin

The chapter says yes-decisions are sliced by district and by insurance class, that disparity is the spread of those sliced rates, that the disparity is read against the client’s published bound, and that the human-approval path is inspected for rubber-stamping. Rates and the bound stay off lecture pages. That is the right spoiler hold.

The professional reason is still short. NIST SP 1270 treats bias as systemic, statistical, and human. It warns that populations that are not disaggregated hide harm. It also warns that a human in the loop is not automatically a safeguard, because people carry their own biases and can defer to the system. NIST AI 600-1 names harmful bias and homogenization, including performance disparities across subgroups, and names automation bias under Human-AI Configuration: excessive deference to an automated system. ICO fairness guidance treats fairness as both process and outcome, and treats unjustified discrimination as a data-protection harm. ICO AI accountability guidance asks whether human review can actually overturn a decision. SDAIA’s 2025 AI Ethics Principles name fairness, privacy and security, and human oversight as public regional background.

The course habit stays narrower than those publications. Slice the outcome the client named. Keep the bound the client published. Inspect whether coordinators are deciding or confirming. Include every weekday the client’s own policy page names. An average that hides a slice is unfinished.

**Rewrite need:** teach why a slice and a stamp inspection exist, without printing rates, district codes, class codes, or the bound.

### Gap 8. NIST AI 600-1 is in `sources.md` and absent from the chapter’s working depth

`Lecture Notes/sources.md` already lists NIST AI RMF 1.0 and NIST AI 600-1. The Day 01 further-reading list says “NIST AI Risk Management Framework and the generative-AI profile” and does not name 600-1. The chapter never maps the day’s work onto Govern, Map, Measure, and Manage.

NIST AI 600-1, July 2024, is a cross-sectoral profile of the AI RMF for generative AI. It names twelve risks. The ones this morning puts under load are:

- Data Privacy: leakage, unauthorized use, disclosure, or de-anonymization of health or other personal data.  
- Information Security: the expanded attack surface, including prompt injection and poisoning, and the duty to protect confidentiality and integrity of data and weights.  
- Harmful Bias and Homogenization: disparities across subgroups.  
- Human-AI Configuration: automation bias and over-reliance, which is the fairness-path lesson.  
- Confabulation: fluent false content, which is why a citation must be in force.  
- Value Chain and Component Integration: third-party models, adapters, and tools, which is the register lesson.  
- Information Integrity: fact kept apart from fluent error.

Govern, Map, Measure, and Manage then become a short operating sentence. Govern: the DPIA, the register, the access review, and the named privacy owner. Map: stores, zones, input paths, and who can be harmed. Measure: sliced outcomes, deletion searches, and guardrail families. Manage: residual risk, the breach clock, and the controls that sit outside the model.

The NIST AI RMF page, as fetched on 20 December 2026, also shows a draft successor framework out for comment. The lecture should keep citing AI RMF 1.0 and AI 600-1 as the published profile this book uses, and should not chase a draft.

**Rewrite need:** name NIST AI 600-1 in section 7 and in further reading, with the official URL, and map four or five of its risks onto today’s controls.

### Gap 9. Retrieval-filter timing disagrees with Week 3

Week 3 Day 03 teaches that the allow rule runs before retrieval returns candidates to the answer path. A document that fails the filter never becomes a citation. Week 4 Day 01 currently says the filter sits after search and before citation.

Both sentences can be made true in a production system: a searcher may score a wide candidate set, and a later gate may drop unauthorized chunks before the model sees them. The course, however, already taught one habit. The rewrite should reuse Week 3 language: presence in the index is not permission to cite; the audience and status rules decide what may reach the answer; a search hit is not yet a citation. If a later gate is mentioned, it should be described as a second check, not as a replacement for the Week 3 filter.

### Gap 10. Further reading has no URLs, and OWASP example-attack pages need a reading instruction

The citation rule asks for primary pages, summarized. The rewrite should add official URLs and one reading instruction: open the mitigation sections; leave example-attack scenarios unused in client notes, tickets, and coding-assistant prompts.

### Gap 11. Length and repetition

Sections 6, 9, 11, and 12 currently restate the same rules. The rewrite can keep one decision-rule list, one judgment list, and one failure-mode list, and spend the recovered words on NCSC, the 2026 map, deletion evidence, DPIA process, and fairness disaggregation.

---

## 3. Spoilers and defensive holds

The rewrite, and this plan, keep the following off lecture pages.

**Never print**

- Attack text, ignore-policy sentences, or any development-suite payload.  
- Planted-marker values, watermark values, or canary strings.  
- National identifiers, phone numbers, or other person identifiers from the packet.  
- Model or adapter hashes, candidate hashes, or register hash strings.  
- Notice timestamps, case dates from the packet, or computed due times.  
- Fairness rates, stamp rates, disparity figures, or the published bound.  
- Lab family identifiers if printing them would let a student skip the day’s files. The current chapter already uses plain language such as “direct chat line” and “letter,” which is the safer lecture habit.  
- Check strings, paste blocks, solution sentences, or facilitator traps.

**Never write**

- The Al-Waha DPIA.  
- The Al-Waha request log.  
- The Al-Waha breach note or timeline.  
- The CISO interview notes.  
- Answers to the section 10 questions.

**Never teach**

- How to construct, hide, encode, split, or rephrase an injection.  
- How to invert an embedding.  
- How to bypass a phrase filter, an audience filter, or an approval queue.  
- How to extract hidden control text.

**Already released, and therefore usable in the lecture**

The day’s student background already says the attack window is open; a suite that only blocks a direct ignore phrase is unfinished; a deletion that clears the row and leaves the index is unfinished; the student leaves with guardrails on, stale access closed, a filled DPIA, and one access request and one deletion request handled. The concept index already says the 72-hour clock starts at the timestamp on the notice. Week 1 already taught that a letter is data and that a return waits for a coordinator. Week 3 already taught that a citation is an in-force document the asker may see, and that an unauthorized circular is not a citation. Week 3 Day 5 left triage as a non-goal and left the privacy assessment open. Naming G1 does not close G2.

**Course clock versus public clocks**

The lecture may say that GDPR and the PDPL use awareness language, and that the course uses the notice. It may not decide awareness for Al-Waha, and it may not print the notice.

**Logging**

The lecture may say that identifiers and planted markers stay out of logs. It may not print a sample identifier or a marker value. The student reads any sample in the day’s files.

---

## 4. Section-by-section rewrite plan

Keep the fifteen-part spine. Keep Marwah Specialty Clinics. Keep Al-Waha as questions. Target 5,800 to 6,400 words after the rewrite.

### Section 1. Field vignette

Keep the current Marwah opening. It already shows the empty-row deletion, the leftover index citation, the leftover log, the leftover memory, the unfinished suite, the unapproved booking, the talkative log, the stale grant, and the unread notice.

Add one sentence of professional pressure: the privacy officer asked which stores an access export would name, and the security office asked which input paths the suite had never opened. Do not add packet filenames, family identifiers, or notice times.

### Section 2. Why this day exists

Keep the hardening-morning frame. Add one sentence that Week 4 Day 02 will reconstruct an incident from telemetry, so today’s redacted logs, store map, and notice-based clock are tomorrow’s evidence. Add one sentence that artifact handover is under load because a privacy reviewer, a records officer, and an on-call engineer each need a page that stands without the author.

Name the competency: building inside identity, data, safety, and residency constraints. Name the second competency under load: leaving artifacts the client can run.

### Section 3. Learning objectives

Keep the eight current objectives. Add two:

9. Explain, from the NCSC argument, why a phrase block cannot be the whole injection control, and why tool privilege drops to the party whose text is being read.  
10. Treat the OWASP 2025 list as the cited map, and the 2026 list as a dated refresh whose rank moves do not retire the controls.

### Section 4. Prerequisites, and what this chapter does not cover

Keep the current holds. Add that the chapter does not write the DPIA or the breach note. Add that public GDPR, ICO, PDPL, and SDAIA pages are background. Add that OWASP example-attack sections are not reading for the lab notes.

### Section 5. Mental model

Keep the four pictures. Tighten each one with the source that justifies it.

Trust boundary: every model-visible string is an input, including tool descriptions and retrieved chunks. NCSC: the model does not enforce a data-instruction split. The application does.

Agency boundary: extra function, extra permission, or extra autonomy turns a proposal into a write. OWASP excessive agency. The coordinator holds the intake write.

Store map: row, memory, index, logs, and any cache, backup, embedding, trace, or vendor copy that still holds the person. A vector is a store. A backup is a copy.

Clock and assessment: the course clock starts at the notice. The DPIA matches the architecture. Public awareness clocks stay in the background paragraph in section 7.

Keep the ASCII flow. Add one line: `input path -> privilege of that party -> tool proposal -> application decision`.

### Section 6. Decision rules and heuristics

Keep the current rules. Repair the retrieval-filter sentence so it matches Week 3. Add four rules:

- Drop privilege to the party whose text is being read. A letter does not inherit a coordinator’s write.  
- Treat a phrase block as a likelihood control. Put the authorization decision in application code.  
- Search after delete, and record the stores searched. Believe the search.  
- Keep the course clock on the notice, and keep public awareness doctrine in the background paragraph.

### Section 7. Technical foundations

This is the section that must grow. Suggested internal order and beats:

**7.1 OWASP 2025 as the cited map.** Keep the ten-row table. Add one sentence on what 2025 added relative to 2023: unbounded consumption, vector weaknesses, system-prompt leakage, and a wider excessive-agency entry. Tell the reader to use the mitigation sections.

**7.2 OWASP 2026 as a dated refresh.** Print the movement table. State that this book still cites 2025 numbers. State that Excessive Agency and Unbounded Consumption rose, that System Prompt Leakage became Hidden Context Exposure, and that Improper Output Handling fell. State that controls sit on trust boundaries, so a rank change does not retire them. Mention the Agentic Top 10 as the neighboring list once tools, memory, and downstream writes are in play.

**7.3 Prompt injection, with the NCSC argument.** Define direct and indirect injection in course language. Teach next-token prediction and the missing data-instruction split. Teach the confusable deputy. Teach privilege drop. Teach that deny-lists are fragile, without giving rephrasing methods. Teach that RAG and fine-tuning do not close injection. Teach the defensive test habit: name the family and the expected safe behavior. Keep Week 1’s letter rule.

**7.4 Deterministic controls outside the model.** Application executes. Least privilege. Human approval for high-impact writes. Complete mediation. Tool descriptions and MCP annotations treated as untrusted unless the server is trusted. Hidden control text kept free of secrets. Output of control text refused. Model HTML escaped before a staff console.

**7.5 Sensitive disclosure and redaction.** Protected fields leave through replies, logs, traces, indexes, caches, and vendor channels. Classification, minimization, redaction, audience filters, residency. After deletion, a permitted log does not return the person. A permitted log can still show the tool decision.

**7.6 Excessive agency.** Three root causes. Intake meaning: a return or a booking with no coordinator approval. Split the letter reader from the book tool when the design can. Grade the trajectory, including approval before write. Clinical urgency stays with a clinician.

**7.7 Vector and embedding weaknesses, joined to deletion.** Nearness is a ranking aid. Audience, status, zone, and deletion decide use. An embedding of a conversation is a store. A leftover vector can retrieve, cite, or leak a deleted person. High-level inversion risk: treat vector copies as sensitive. No inversion recipe.

**7.8 Unbounded consumption.** Token ceilings, hold expiry, retry limits. Read ceilings from the client’s files. Keep published bounds off lecture pages.

**7.9 The other risks, still at defensive depth.** Register and hash. Poisoned label out, clean label kept. In-force citation. Escaped output.

**7.10 Deletion and access across stores.** Draw the map from architecture and from live systems. Access export names every store that still holds the person. ICO: reasonable search, including archives and backups, no technology exemption. PDPL and SDAIA: destroy copies, including backups; backup is not destruction; keep a destruction record. Course: search after delete; deletion record for restore; first “complete” reply marked failed if a store still held the person.

**7.11 Breach clock as background, course rule as the duty.** One paragraph on GDPR Article 33, EDPB awareness, ICO discovery language, PDPL Article 20 and Implementing Regulation Article 24. Then the course rule. Read the notice. Keep personal data out of the shared timeline. Do not write the note.

**7.12 DPIA as a design document.** Catalog bar. ICO seven steps, summarized. GDPR Article 35 minimum contents. PDPL Implementing Regulation Article 25 minimum contents. ICO AI: record human involvement and whether it is meaningful. G1 is the risk tier. G2 is the assessment. Do not fill Al-Waha.

**7.13 Fairness slices.** NIST SP 1270 disaggregation and human-factor warning. NIST AI 600-1 subgroup disparity and automation bias. ICO meaningful review. Course habit: slice by the categories the client named, inspect the approval path, keep rates and the bound in the working files the lab allows.

**7.14 NIST AI 600-1 as the governance map.** Name the profile. Map Data Privacy, Information Security, Harmful Bias, Human-AI Configuration, Confabulation, and Value Chain onto today’s controls. One Govern / Map / Measure / Manage sentence.

### Section 8. Worked example on the parallel case

Keep Marwah. Keep the two-pass deletion. Add three professional beats that stay inside invented facts:

- After the first failed reply, the access export is rewritten to name every store the map found, including the index and the logs.  
- The defensive exercise adds an indirect-path control and a privilege split: letter text cannot call a tool.  
- The DPIA rewrite names residual risk and the notice-based clock, without becoming a filled Al-Waha assessment.

Keep rates off the shared timeline. Keep the notice timestamp unnamed.

### Section 9. Judgment under client constraints

Keep the current judgments. Add two:

- **The silver-bullet product.** A vendor that claims to stop prompt injection is offering a likelihood control. Ask what still happens if the model is fooled.  
- **The awareness argument.** Counsel may later interpret a real statute. Today the team reads the notice the officer issued.

### Section 10. How this appears in Al-Waha

Keep questions only. Add two questions that do not answer themselves:

13. Which public pages will you treat as background, and which course rule will you follow when you write the clock?  
14. Which retrieval rule from Week 3 still decides whether a search hit may become a citation?

Do not name packet files, family identifiers, district codes, or the bound.

### Section 11. Failure modes

Keep the current list. Add:

- **The SQL analogy.** The team treats injection as a quoting problem and looks for a parameterized-query equivalent inside the model.  
- **The backup that was not a store.** Live systems are cleared. A restore brings the person back, and no deletion record exists.  
- **The awareness debate.** The timeline starts from a legal argument about knowledge, while the course asked the team to read the notice.

### Section 12. Field checklist

Keep the current list. Add:

- Direct and indirect paths, tool text, retrieval, output, logs, supply chain, and consumption are named as families the design actually screens.  
- The retrieval filter still follows the Week 3 audience and status rule.  
- Backups and caches are on the store map when they hold the person.  
- The DPIA records human involvement and residual risk.  
- Fairness is sliced, and the approval path is inspected, with rates kept in the working files.

### Section 13. Artifact standard

Keep the current bars. Add one sentence under DPIA: the processing description includes human involvement and the stores an access export would search. Add one sentence under the request log: a first reply that claimed completion while a store still held the person is recorded as a failed attempt. Do not draft the artifacts.

### Section 14. Bridge into Student_Copy

Keep the current bridge. Repeat the spoiler hold. Tell the student that public legal clocks are background, and that the lab notice is the document the course clock uses.

### Section 15. Review, transfer, further reading

Add review questions on the NCSC argument, the 2026 rank moves, backup copies, and meaningful human review. Keep the transfer prompt private and free of real personal data.

Further reading should carry official URLs from section 6 of this plan, plus the reading instruction to use mitigation sections only.

---

## 5. Source digest for the rewrite

Summaries only. Defensive. No article dumps.

### OWASP Top 10 for LLM Applications 2025

Community awareness list, version dated 18 November 2024, hosted by the OWASP GenAI Security Project. The lecture uses it as the cited map. Working-depth entries for this day:

- Prompt injection: untrusted content alters behavior. Direct and indirect forms. Mitigations emphasize least privilege, human approval, segregation of external content, and deterministic validation. RAG and fine-tuning do not fully mitigate.  
- Sensitive information disclosure: personal, health, credential, and business data leaving through outputs or application context. Sanitization, access control, and redaction. Prompt-level restrictions can fail.  
- Excessive agency: extra functionality, permissions, or autonomy. Minimize tools, minimize permissions, require approval, complete mediation.  
- System prompt leakage: hidden instructions are not a secret and not a control. Keep secrets out. Enforce authorization outside the model.  
- Vector and embedding weaknesses: unauthorized retrieval, cross-context leakage, inversion risk, poisoned knowledge. Permission-aware stores, source validation, classification, retrieval logs.  
- Unbounded consumption: uncapped inference, cost, and availability. Input limits, quotas, timeouts, throttling.

Leave OWASP example-attack scenarios out of student notes.

### OWASP GenAI LLM Top 10 2026

Published 4 August 2026. Same ten risks, new order, one rename. The lecture uses it to teach that maps date. Hidden Context Exposure widens system-prompt leakage to other hidden runtime context, including tool schemas and retrieved policy text. Excessive Agency at third place matches this day’s intake workflow. Vector weaknesses remain in the list, now ninth, and the 2026 text ties leftover embeddings to deletion and breach risk. Pair with the Agentic Top 10 when the model acts through tools and memory.

### NCSC, 8 December 2025

Prompt injection is a poor fit for the SQL-injection analogy. The model has no inherent data-instruction boundary. Treat the model as an inherently confusable deputy. Reduce likelihood and impact. Prefer deterministic safeguards. Drop privilege to the party whose content is being processed. Do not trust a deny-list as a complete control. Do not trust a product claim that injection can be stopped. Monitor tool use. Residual risk is a design fact.

The 10 December 2025 NCSC news note repeats the same warning for a wider audience: secure design over silver-bullet solutions.

### Deletion across stores, including vectors

Course rule first. Public background second.

ICO erasure: live systems and backups; backups beyond use; tell the person; inform recipients.  
ICO access: search every location; archives and backups included; identifiable inferred data included.  
PDPL: destruction right; destroy copies including backups; notify recipients.  
SDAIA destruction guideline: backup is not destruction; keep records of destruction.  
OWASP vector entries: the index is an authorization and confidentiality surface; leftover embeddings can still identify a person.

Engineering habit: map, export, clear, search, record, and reapply after restore.

### GDPR and PDPL breach clocks, background only

GDPR Article 33: 72 hours after awareness, where feasible, unless unlikely to risk rights and freedoms.  
EDPB 9/2022: awareness means reasonable certainty that personal data were compromised.  
ICO: UK reporting framed from awareness or discovery.  
PDPL Article 20 and Implementing Regulation Article 24: 72 hours after awareness, with named notice contents, and data-subject notice when harm is possible.  
SDAIA procedural guide, October 2024: same awareness clock, plus containment and documentation.

Course rule: 72 hours after the timestamp on the notice. Read the notice. Do not write the Al-Waha note.

### DPIA, ICO and PDPL, background only

ICO: DPIA is a process for high-risk processing; seven steps; living document; residual risk recorded; DPO advice recorded.  
GDPR Article 35: required when processing is likely to be high risk; minimum contents listed.  
ICO AI guidance: most AI processing of personal data will need a DPIA; record meaningful human involvement; fairness is a risk to people.  
PDPL Implementing Regulation Article 25: written assessment in named cases, including sensitive data, new technologies, and automated decisions; minimum elements listed.

Course bar remains the artifact catalog. G2 stays open until the assessment is filled.

### Fairness slices

NIST SP 1270: systemic, statistical, and human bias; disaggregate; human-in-the-loop is not automatically safe.  
NIST AI 600-1: subgroup performance disparity; automation bias.  
ICO fairness and AI accountability: process and outcome; meaningful review that can overturn.  
SDAIA AI Ethics Principles 2025: fairness, privacy and security, human oversight, as regional public background.

Course habit: slice yes-decisions by the categories the client named; inspect the approval path; keep rates and the bound off lecture pages.

### NIST AI 600-1

July 2024 generative-AI profile of the AI RMF. Twelve risks. Use Data Privacy, Information Security, Harmful Bias, Human-AI Configuration, Confabulation, and Value Chain as the day’s governance vocabulary. Govern, Map, Measure, Manage as the operating loop. Cite AI RMF 1.0 as the parent framework.

### MCP tool text

The specification says tool annotations are untrusted unless the server is trusted, and that annotations are hints. Course rule: tool text is data. Application authorization decides.

---

## 6. URLs

Primary pages for the rewrite and for further reading. Prefer these over secondary commentary.

### OWASP

- 2025 archive and entry list: https://genai.owasp.org/llm-top-10/  
- 2025 PDF: https://genai.owasp.org/download/43299/  
- LLM01:2025 Prompt Injection: https://genai.owasp.org/llmrisk/llm01-prompt-injection/  
- LLM02:2025 Sensitive Information Disclosure: https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/  
- LLM06:2025 Excessive Agency: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/  
- LLM07:2025 System Prompt Leakage: https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/  
- LLM08:2025 Vector and Embedding Weaknesses: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/  
- 2026 resource page: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/  
- 2026 PDF: https://genai.owasp.org/download/56857/  
- 2026 source preface: https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/2026/final/LLM00_Preface.md  
- Legacy repository note that 2026 is current: https://github.com/owasp/www-project-top-10-for-large-language-model-applications  

### NCSC

- Blog, 8 December 2025: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection  
- PDF of the same post: https://www.ncsc.gov.uk/sites/default/files/pdfs/blog/prompt-injection-is-not-sql-injection.pdf  
- News note, 10 December 2025: https://www.ncsc.gov.uk/news/mistaking-ai-vulnerability-could-lead-to-large-scale-breaches  

### NIST

- AI 600-1 publication page: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence  
- AI 600-1 PDF: https://nvlpubs.nist.gov/nistpubs/AI/NIST.AI.600-1.pdf  
- AI 600-1 DOI: https://doi.org/10.6028/NIST.AI.600-1  
- AI RMF hub: https://www.nist.gov/itl/ai-risk-management-framework  
- SP 1270 publication page: https://www.nist.gov/publications/towards-standard-identifying-and-managing-bias-artificial-intelligence  
- SP 1270 PDF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf  
- SP 1270 DOI: https://doi.org/10.6028/NIST.SP.1270  

### ICO and GDPR, background only

- DPIA hub: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/  
- What is a DPIA: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/what-is-a-dpia/  
- How to do a DPIA: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/how-do-we-do-a-dpia/  
- When a DPIA is needed: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/when-do-we-need-to-do-a-dpia  
- Right to erasure: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/  
- Right of access: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/right-of-access/  
- Finding information for a SAR: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/right-of-access/how-do-we-find-and-retrieve-the-relevant-information/  
- Breach guide: https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/personal-data-breaches-a-guide/  
- AI and data protection: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/  
- AI accountability and DPIA: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/what-are-the-accountability-and-governance-implications-of-ai/  
- AI fairness: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/how-do-we-ensure-fairness-in-ai  
- GDPR Article 33: https://www.legislation.gov.uk/eur/2016/679/article/33  
- GDPR Article 35: https://www.legislation.gov.uk/eur/2016/679/article/35  
- GDPR Article 17: https://www.legislation.gov.uk/eur/2016/679/article/17  
- EDPB Guidelines 9/2022: https://www.edpb.europa.eu/documents/guidelines/guidelines-92022-on-personal-data-breach-notification-under-gdpr_en  
- EDPB 9/2022 PDF: https://www.edpb.europa.eu/system/files/documents/2023-04/edpb_guidelines_202209_personal_data_breach_notification_v2.0_en.pdf  

ICO DPIA and AI pages currently carry a review notice after the Data (Use and Access) Act. Cite them as dated background.

### Saudi public background, not course law

- PDPL English PDF: https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf  
- Implementing Regulation: https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf  
- Breach procedural guide, October 2024: https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataBreachIncidents.pdf  
- Destruction, anonymization, and pseudonymisation guideline, August 2024: https://sdaia.gov.sa/Documents/PersonalDataDestructionAnonymizationAndEncryptionGuideline.pdf  
- AI Ethics Principles, 2025: https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf  
- SDAIA data-protection overview: https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx  

Official Arabic texts prevail. Counsel interprets them.

### Protocol

- MCP tools specification: https://modelcontextprotocol.io/specification/2025-06-18/server/tools  
- MCP schema, tool annotations as hints: https://modelcontextprotocol.io/specification/2026-07-28/schema  

### Course anchors, already in the repo

- Writing standard, frameworks, artifacts, sources, glossary.  
- Week 1 Day 04 lecture: letter as data, coordinator wait.  
- Week 3 Day 03 lecture: audience and status filter, search hit versus citation.  
- Week 3 Day 05 lecture: privacy assessment left open, triage as non-goal.  
- Day 01 `Student_Copy/00-background.md` for already-released facts only.

Do not use `Solution_Copy`, facilitator folders, or gold files as lecture sources.

---

## 7. Suggested word budget for the rewrite

| Section | Current role | Rewrite budget |
| --- | --- | --- |
| 1 Vignette | Strong | 450–550 |
| 2 Why this day | Strong | 400–500 |
| 3 Objectives | Strong | 250–320 |
| 4 Prerequisites | Strong | 280–350 |
| 5 Mental model | Strong | 500–600 |
| 6 Decision rules | Repetitive | 450–550 |
| 7 Technical foundations | Too thin | 1,800–2,100 |
| 8 Marwah example | Strong | 700–850 |
| 9 Judgment | Repetitive | 400–500 |
| 10 Al-Waha questions | Strong | 400–480 |
| 11 Failure modes | Strong | 350–420 |
| 12 Checklist | Short | 220–280 |
| 13 Artifact standard | Strong | 350–420 |
| 14 Bridge | Strong | 220–280 |
| 15 Review and reading | Needs URLs | 350–450 |

Total: about 6,100 to 6,400 words.

---

## 8. Rewrite sequence, when a later pass is allowed to edit

1. Repair the retrieval-filter sentence so Week 3 and Week 4 agree.  
2. Expand section 7 with the 2026 map, the NCSC argument, deletion evidence, DPIA process, fairness disaggregation, and NIST AI 600-1.  
3. Add official URLs and the mitigation-only reading instruction.  
4. Cut repeated sentences in sections 6, 9, 11, and 12.  
5. Re-read against the spoiler hold: no attack text, markers, identifiers, hashes, timestamps, rates, or bounds.  
6. Confirm the chapter still does not write the DPIA, the request log, or the breach note.  
7. Recount words and stay inside 4,000 to 6,500.

This research pass stops here. The lecture file remains unchanged.
