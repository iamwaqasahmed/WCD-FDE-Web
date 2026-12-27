# C02 — SDAIA, NDMO, PDPL, and data-management expectations

This context topic is **public background** on Saudi data and AI institutions and published personal-data materials. It is not legal advice. Official texts prevail. Official Arabic texts prevail. Confirm current official PDFs. Do not rely on a cached summary.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

SDAIA, NDMO, and the Personal Data Protection Law appear in public Saudi materials. The FDE uses them as background, then follows the client's DPO and in-force policies. The decision is when to stop and escalate.

The decision has four parts.

1. **What to name as background.** SDAIA, the Saudi Data and AI Authority. NDMO, the National Data Management Office, a sub-entity of SDAIA in public materials. PDPL, the Personal Data Protection Law, and its published implementing regulation. NDMO data-management standards as published public documents.
2. **What to ask the client.** Who is the DPO or equivalent. How fields are classified. Where processing is allowed. Which transfers need a written position.
3. **What to refuse.** Refuse legal advice from a slide. Refuse a transfer ruling invented from memory. Refuse a secondary blog as the law. Refuse treating the rehearsal's fictional laws as real law.
4. **What evidence would change a stop.** A written client ruling. A DPO answer. A current official text. A classification of the fields. A named processing place.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A vendor sentence that "PDPL allows this" is a claim. The client's written position is what the engagement can follow. This page cannot supply that position.

## 2. Why an FDE needs it

Government AI work touches personal data. The FDE must know the names of the public institutions and must not pretend to be counsel. A practitioner who answers a cross-border question from memory can put the client in a residency incident. A practitioner who ignores the DPO can build a path the client's policy never allowed.

[C01](C01-saudi-public-sector.md) is the public-sector operating context. [T54](T54-privacy-deletion.md) is the privacy and deletion craft. This page is the institutional background those topics sit beside. [C03](C03-government-generative-ai.md) takes generative-AI public guidelines further.

The rehearsal uses fictional laws. Real PDPL questions stay with the client's counsel.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Name SDAIA, NDMO, and PDPL as public background.
2. Separate sovereignty, residency, and localization as public teaching terms, without treating a teaching distinction as a ruling.
3. Escalate classification and transfer questions.
4. Keep the rehearsal's fictional laws fictional.
5. Ask the DPO rather than invent a ruling.
6. Map fields before asking whether a model may see them.
7. Confirm current official PDFs.
8. Produce a question list for the DPO, not a legal opinion.
9. Keep secondary blogs out of the rule column.
10. Stop a public-model path until a written ruling exists, when the fields are not clearly public.

## 4. Prerequisites

[C01](C01-saudi-public-sector.md), [T54](T54-privacy-deletion.md).

Neighbors: [C03](C03-government-generative-ai.md), [T43](T43-hybrid-environments.md), [T57](T57-regulation-sign-off.md), [T53](T53-ai-security.md).

## 5. Mental model

Hold five objects.

**Public institutions.** SDAIA and NDMO as named in official materials. Background.

**Published texts.** PDPL, implementing regulation, NDMO standards. Read the current official PDFs. Arabic texts prevail.

**Client owners.** DPO or equivalent, counsel, data-management office, classification owner.

**Fields and places.** Which fields, which zone, which copies.

**Escalation.** The FDE writes the question. The owner answers.

```text
public names and texts  ->  background
        |
client DPO and policies  ->  questions
        |
fields classified
        |
processing place asked
        |
written ruling or stop
```

Public background informs questions. The client's DPO answers them.

## 6. Decision rules

1. **Classify data with the client.** Weak move: guess a class from a field name.
2. **Ask where processing is allowed.** Weak move: accept a vendor default region.
3. **Do not invent a transfer ruling.** Weak move: answer cross-border from memory.
4. **Escalate.** Weak move: close the question in a slide.
5. **Do not treat a secondary blog as the law.** Weak move: cite a vendor summary as PDPL.
6. **Read current official PDFs.** Weak move: rely on a cached summary.
7. **Keep fictional course law fictional.** Weak move: apply rehearsal rules to a real client, or real PDPL to the rehearsal as if it were the course law.
8. **Map fields before a model sees them.** Weak move: send a file because it "looks operational."
9. **Keep copies in the map.** Logs, embeddings, backups, vendor telemetry. Weak move: prompt-only residency.
10. **Write a question list, not an opinion.** Weak move: a memo titled as a legal conclusion.

Evidence that would change a stop includes a written DPO or counsel position, a classification, a named zone, and a current official text. A vendor assurance leaves the question open.

## 7. Foundations at working depth

### 7.1 SDAIA as a public name

Public materials describe the Saudi Data and AI Authority as the national authority associated with data and artificial intelligence. SDAIA publishes regulations, policies, and guidelines on its official site. Confirm current pages. This topic does not summarize SDAIA's full mandate as a legal brief.

### 7.2 NDMO as a public name

Public SDAIA materials describe the National Data Management Office as a sub-entity of SDAIA concerned with national data management, policies, standards, and compliance monitoring. NDMO has published Data Management and Personal Data Protection Standards. A public version commonly cited is Version 1.5. Confirm the current official document. Public materials describe domains, controls, and yearly compliance reporting for government entities. This page does not score a client against those standards. Ask the client's data-management office which standards and policies they treat as in force for this work.

Where public commentary says PDPL takes precedence if a standards domain and the law differ, treat that as a reason to escalate, not as a ruling this page issues.

### 7.3 PDPL as published background

The Personal Data Protection Law was issued by Royal Decree and later amended, as public materials state. SDAIA publishes an implementing regulation. Public English PDFs of the implementing regulation discuss definitions, data-subject rights, consent, breach notification, impact assessment, records of processing, and the role of a data protection officer, among other articles. Confirm the current official texts. Official Arabic texts prevail.

This page does not interpret those articles for a client. It tells the FDE that such texts exist, that they change, and that counsel and the DPO answer application questions.

Public implementing-regulation text discusses notification of a personal-data breach to the competent authority within a stated period, and notification of the data subject in stated cases. Treat those sentences as a reason to know the client's incident path, not as a procedure this page authorizes you to run. Escalate.

### 7.4 Sovereignty, residency, localization

Public teaching often separates:

- **Residency:** where data is stored and processed.
- **Localization:** a requirement that certain data remain in a jurisdiction.
- **Sovereignty:** a broader claim about control and legal authority.

These are teaching distinctions. A client's ruling may use the words differently. Ask for the client's written position. Do not invent a transfer ruling from the teaching distinction.

[T43](T43-hybrid-environments.md) maps zones and copies. This page supplies the public names that often appear in those rulings.

### 7.5 DPO and escalation

Public implementing-regulation materials discuss a data protection officer and rules the competent authority may issue for appointment. Ask the client who holds that seat, or the equivalent privacy owner. Write questions. Do not impersonate the DPO.

A useful question list: which fields are personal data; which are sensitive; which classification applies; where processing is allowed; which vendors may see which fields; which copies exist; which deletion path applies; which transfer, if any, has a written position.

### 7.6 Classification

Government data classification appears in public Saudi materials, including generative-AI guidelines that refer to public, restricted, and higher classes. [C03](C03-government-generative-ai.md) carries that generative-AI background. Classification is a client act. The FDE asks. The FDE does not assign a legal class from a guess.

### 7.7 Copies

A prompt is one copy. Logs, traces, embeddings, backups, caches, and vendor telemetry are other copies. [T43](T43-hybrid-environments.md) and [T67](T67-vector-stores.md) carry the map. A residency question that names only the prompt is unfinished.

### 7.8 Rehearsal versus real law

The course rehearsal uses fictional laws. Do not treat those fictional laws as PDPL. Do not treat PDPL as the rehearsal's statute. On a real client, real texts and the client's counsel govern. This library is not legal advice.

### 7.9 Secondary sources

Vendor blogs, consultancy summaries, and cached PDFs date and can err. Prefer official SDAIA PDFs and the client's written policies. If a secondary source disagrees with an official text, the official text is the one to take to counsel.

### 7.10 Healthcare stays operational

Health data can be sensitive. Patient access remains operational. A clinician assigns urgency. Privacy questions still go to the DPO. Give no care protocol.

### 7.11 Records, impact assessment, and gates

Public implementing-regulation materials discuss records of processing and a written impact assessment in stated cases. Treat those as reasons to ask whether the client's gate list includes a privacy assessment. A **DPIA** in this library is a data protection impact assessment: a gate, not a meeting. This page does not decide whether a given project legally requires one. Ask the DPO. [T57](T57-regulation-sign-off.md).

### 7.12 Processors and vendors

A vendor that processes personal data on the client's behalf raises processor questions: contract, place, retention, subprocessors, deletion. Write the questions. Do not invent a lawful basis. The DPO and counsel answer.

### 7.13 Cross-border and default regions

A vendor default region may sit outside the allowed processing place. Stop and ask. A public model is a processing place. Embeddings are a processing place. [T43](T43-hybrid-environments.md). Do not answer a cross-border question from a teaching distinction among residency, localization, and sovereignty.

### 7.14 Breach path as a question

Public materials discuss breach notification duties. The FDE asks the client for the incident path and the owner. The FDE does not run a legal notification from this page. [T52](T52-incidents-runbooks.md) carries operating runbooks. Counsel and the DPO own legal notification.

### 7.15 Annual standards reporting as background

Public NDMO standards materials describe yearly compliance assessment and reporting by government entities. That is background. The FDE does not score the client. Ask which internal data-management policies the engagement must follow.

### 7.16 Questions the FDE writes, and does not answer

The FDE writes questions: which fields are personal data in this context; which classification the client uses; where processing is allowed; whether a public model may see a field; whether a transfer is proposed; who the DPO is. The answers come from the client's DPO, counsel, and current official texts.

Sovereignty, residency, and localization appear in public teaching materials as related but not identical ideas. The FDE does not collapse them into one slogan. The FDE asks where this field may be stored and processed. [T43](T43-hybrid-environments.md).

A secondary blog is not the law. A cached PDF is not the current official text. Confirm the current official pages. Official Arabic texts prevail where they are the official text. This topic is not legal advice.

The rehearsal uses fictional laws. A student who quotes a fictional course law as if it were PDPL has mixed two worlds. Real PDPL questions stay with the client's counsel.

Cross-border questions need a written position. The FDE does not invent a transfer ruling from memory. Until the ruling exists, identifying fields stay off a path the ruling has not allowed.

Deletion, access export, and retention are operational questions the privacy owner answers. [T54](T54-privacy-deletion.md). The FDE maps stores and waits for the ruling.

### 7.17 Mapping fields before any model path

List the fields the proof would touch. Mark which fields identify a person in context. Ask the DPO which classification applies. Ask where each field may be stored and processed. Ask whether a public model may see the field. Write the open questions. Do not fill a legal answer from memory.

A sample used for a proof is still personal data if it identifies a person. Scan before sharing. Keep the sample in the allowed zone. [T24](T24-synthetic-data.md) and [T54](T54-privacy-deletion.md).

National data-management standards, as public background, are a reason to ask about classification, sharing, and retention. They are not a substitute for the client's written policy. Confirm current official texts.

The question list for the DPO is the artifact. It is not a legal opinion. This topic is not legal advice.

### 7.18 Escalate and wait

If the DPO has not answered, the identifying field stays off the unapproved path. Waiting is a professional act. Inventing a transfer ruling is not. Confirm current official texts. Official Arabic texts prevail where they are the official text. This topic is not legal advice.

### 7.19 Keep the question list current

When a new field, a new model path, or a new vendor appears, add a question. Do not assume last week's ruling covers this week's field. Confirm current official texts. Escalate. This topic is not legal advice.

### 7.20 Artifact

The artifact is a question list for the DPO: fields, classification, processing place, model path, transfer, deletion, and open rulings. It is not a legal opinion. Confirm current official texts. This topic is not legal advice.

### 7.21 Not legal advice

This context topic names public institutions and published materials as background. It does not interpret the law for a client. Counsel and the DPO answer. Confirm current official texts.

### 7.22 Working stop for a government FDE

Name the DPO. Map the fields. Ask the classification. Ask the processing place, including logs and embeddings. Ask whether a public model may see the field. Write the open questions. Keep identifying fields off an unapproved path until a written ruling exists. Do not invent a transfer ruling. Do not treat a blog as the law. Do not treat fictional course law as PDPL. Confirm current official PDFs. Official Arabic texts prevail. This topic is not legal advice. A new field, vendor, or model path adds a new question. Last week's ruling is not assumed to cover this week's field.

## 8. Worked example on a parallel case

A fictional authority asks whether a public model may see applicant files. The invented facts belong to this authority. They are not a real entity, and they are not the rehearsal client.

The FDE does not answer from memory. The FDE asks the DPO, maps the fields, and keeps the files off the public model until a written ruling exists. The map includes the prompt, the logs, the embeddings, and the vendor's retention terms as questions. Public leaflets classed as public are a different, narrower path, still confirmed with the client.

The question list goes to the DPO. The FDE does not title the list as a legal opinion. A vendor blog that says "PDPL allows public models" is kept out of the rule column.

## 9. Judgment under client constraints

The rehearsal uses fictional laws. Real PDPL questions stay with the client's counsel.

A sponsor may want a yes in the room. Write the open question. Keep the files off the public model until the written ruling exists.

A vendor may offer a region. Ask whether that region is an allowed processing place for these fields.

A classification may be missing. Stop and ask. Do not guess.

## 10. Where this appears in an FDE engagement

Arrival, data days, privacy day, and Weeks 5–6.

The running rehearsal client is fictional. This topic leaves Al-Waha questions for the course. Real PDPL is background for real clients, not course law.

On a later client, name the DPO, map the fields, ask the processing place, and escalate.

## 11. Failure modes

**Legal advice from a slide.** Counsel skipped.

**Residency ignored.** Default region accepted.

**Fictional course law treated as real law.** Rehearsal and Kingdom collapse.

**Blog as statute.** Secondary source in the rule column.

**DPO skipped.** The FDE answers.

**Fields unmapped.** A file sent because it looked harmless.

**Copies forgotten.** Embeddings and logs omitted.

**Cached PDF.** Official text has moved.

**Transfer ruling invented.** Memory as law.

**Question list titled as opinion.** The artifact overclaims.

## 12. Field checklist

- DPO named.
- Fields classified with the client.
- Processing place asked.
- Copies mapped as questions.
- Escalations written.
- Official texts confirmed, with dates.
- Blogs kept out of the rule column.
- Rehearsal law kept fictional.
- Public model held until a written ruling, when fields are not clearly public.
- Question list written. Not an opinion.

## 13. Artifact or evidence

A question list for the DPO. Not a legal opinion.

**Must contain.** Fields. Proposed processing places. Copies. Vendor questions. Open rulings. Owner. Date.

**Must not claim.** That this topic is legal advice. That a blog is PDPL. That a vendor default is a ruling.

**Traceability.** A later reader can see what was asked, whom it was asked of, and what remains open.

## 14. Course lookup

Week 1 Day 01 background. Week 4 Day 01. Weeks 5–6.

This topic does not unlock a day and does not contain lab answers. It is not legal advice.

## 15. Review, transfer, and further reading

### Review

1. Why is this topic not legal advice?
2. Who answers a transfer question?
3. What are SDAIA, NDMO, and PDPL as names?
4. Why confirm current official PDFs?
5. Why map copies, not only the prompt?
6. How does the rehearsal stay fictional?
7. What belongs on a DPO question list?
8. Why is a blog not the law?
9. What do you do when classification is missing?
10. What must the artifact not claim?

### Transfer prompt

Name the DPO or equivalent owner in your entity. Write three questions you would ask before a model sees a file. Do not answer those questions from this page.

### Further reading

Confirm current official pages. Not legal advice.

- SDAIA regulations and policies. https://sdaia.gov.sa/en/sdaia/about/pages/regulationsandpolicies.aspx
- PDPL implementing regulation, official PDF as published by SDAIA.
- NDMO standards, official PDF as published by SDAIA.
- [T54](T54-privacy-deletion.md); [C03](C03-government-generative-ai.md); [T43](T43-hybrid-environments.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **Public background only.** Not legal advice.
2. **SDAIA, NDMO, PDPL as names.**
3. **Ask the DPO.**
4. **Residency questions.** Copies count.
5. **Official texts prevail.** Confirm current PDFs.
6. **Fictional rehearsal law stays fictional.**
7. **Applicant-file example.** No answer from memory.
8. **Question list.** Not an opinion.
9. **Neighbors.** C01, C03, T54, T43.
10. **Escalate.**
