# T54 — Privacy, sensitive data, and deletion

This topic is about **classification, minimization, and deletion across every store**. The decision it trains is: which fields may leave, when deletion is actually done, and what evidence would change that close. This is not legal advice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Personal data** is information that identifies a person, or that can identify a person when combined with other fields the holder has. **Sensitive personal data** is a class the client's rule treats as needing tighter handling: health information, financial identifiers, biometric templates, or other classes the DPO names. **PHI**, protected health information, is a healthcare term for health information that identifies a person in context. This topic uses PHI as an operational class when the client is a clinic. It does not give care protocols, diagnosis, or triage advice.

**Classification** names the class of each field. **Minimization** asks whether this purpose needs the field. **Deletion** clears the row, memory, index, logs, caches, backups, and any other store the client's rule requires. Clearing the row alone is not done.

A **DPIA**, data protection impact assessment, is a design document that matches the architecture: purposes, fields, stores, copies, risks, and controls. In this library a DPIA-style assessment is a gate, not a meeting. Naming a risk tier does not fill the privacy gate. An organizational AI-management certificate is a neighbouring assessment. It does not fill the privacy gate.

A **breach clock** is the reporting timeline the client's rule names. The clock starts at the notice timestamp the officer placed on the table. A later argument about when the team "really knew" does not replace that document. This topic is not legal advice. Official texts prevail. Counsel and the client's DPO interpret them.

The decision this topic trains has four parts.

1. **What to do.** Classify before sharing. Minimize. Scan before sharing a sample. Map every store that holds the person. Delete every store the rule requires. Keep a deletion record that can be reapplied after restore. Handle access requests. Start the breach clock at the notice timestamp. Write a DPIA-style assessment that matches the architecture. Escalate legal questions.
2. **What to refuse.** Row-only deletion. A synthetic filename treated as privacy proof. A clock started at a model call. A prompt-only residency map. Embeddings forgotten. A sample shared without a scan. A DPIA that describes a different architecture from the one that runs. Legal advice from a slide.
3. **What evidence would change the decision.** An access export that names every store. A deletion test that asks the retrieval service a question the person had asked, and receives no span of that person. A permitted log that no longer returns the person. A backup restore that reapplies the deletion record. A written DPO ruling on a transfer or a retention exception. A notice with a timestamp.
4. **What weak work looks like.** The admin console no longer shows the row. The retrieval index still returns the person's letter. Conversation memory still holds a preference. The officer is told the request is complete.

[T43](T43-hybrid-environments.md) mapped every copy of a sensitive field. [T21](T21-identity-resolution.md) joined records that may belong to one person. This topic asks which fields may leave, and when the person is actually gone from every store the rule names.

## 2. Why an FDE needs it

Personal data sits in more than the application table. An assistant that cites documents, keeps conversation memory, writes logs, caches answers, embeds letters, and backs up stores has created copies. A deletion that clears one row can leave the person in the retrieval index. A debug log can become a second copy. A backup from the night before can bring the person back after a restore.

A DPIA-style assessment is a gate, not a meeting. A privacy reviewer reads the assessment against the architecture that runs. An on-call engineer reads the breach timeline. A records officer reads the request log. The FDE who treats deletion as a database operation will tell the officer the request is complete while the index still speaks.

Government and regulated clients often keep sensitive data in a private cloud. Logs, traces, embeddings, backups, and vendor telemetry are part of the residency map. The prompt is not the only copy. [T43](T43-hybrid-environments.md) already stated that rule. This topic uses it for deletion and for the clock.

Course laws in the rehearsal are fictional. Real PDPL or other law is background. Public Saudi materials on personal-data protection appear in [C02](C02-sdaia-pdpl.md). The FDE follows the client's DPO. The FDE does not invent a transfer ruling from memory.

Week 3 asks for synthetic samples and classification. Week 4 asks for deletion across stores, a DPIA that matches the architecture, and a clock read from the notice. The day's chapters carry that day's procedure. This topic carries the transferable privacy decision.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define personal data, sensitive personal data, PHI as an operational class, classification, minimization, deletion, DPIA, access export, retention, and breach clock, and state which fields may leave, when deletion is done, and what evidence would change that close.
2. Classify fields before sharing, and minimize to the purpose.
3. Map every store: application row, memory, index, cache, log, embedding, backup, vendor export, coding-assistant session.
4. Delete every store the client's rule requires, and test deletion by asking the path a question the person had asked.
5. Keep a deletion record that can be reapplied after restore.
6. Handle an access request as an export of stores, not as a screenshot of one table.
7. Write a DPIA-style assessment that matches the architecture. This is not legal advice.
8. Start the breach clock from the notice timestamp.
9. Refuse a synthetic filename as privacy proof, and scan a sample before sharing.
10. Escalate legal, transfer, and retention questions to the DPO.

## 4. Prerequisites

Read these topics first.

- [T43 — Hybrid, private, and restricted environments](T43-hybrid-environments.md). Zone and residency. Every copy counts: prompt, log, index, cache, backup, vendor.
- [T21 — Identity resolution](T21-identity-resolution.md). Records that may belong to one person. Deletion that clears one identifier and leaves a joined twin is unfinished.

Helpful neighbors: [T24](T24-synthetic-data.md) for synthetic samples; [T32](T32-rag.md) and [T67](T67-vector-stores.md) for indexes and embeddings as copies; [T33](T33-permission-aware-retrieval.md) for who may see a span; [T49](T49-observability.md) for logs; [T53](T53-ai-security.md) for disclosure; [T55](T55-threat-modeling.md) for the review pack; [T57](T57-regulation-sign-off.md) for approvers; [C02](C02-sdaia-pdpl.md) for public background, not legal advice.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold ten objects. They answer different questions.

The **person** is the data subject the request names. Follow the person through every store. After deletion, a permitted log must not return the person.

The **field** is one attribute: a name, a letter, a preference, an identifier. Classification names the class. Minimization asks whether the purpose needs it.

The **purpose** is why the field is processed: answer a status question, train nothing, keep an audit the rule requires. A field with no purpose for this path stays out.

The **store** is any place a copy lives: application table, conversation memory, retrieval index, embedding store, cache, log, trace, backup, vendor telemetry, coding-assistant session, laptop extract.

The **access export** is the list of stores and fields an access request would name. If the export cannot name the index, the map is unfinished.

The **deletion record** is the durable note that a person was deleted, with enough handle to reapply the deletion after a backup restore, without putting the deleted content back into ordinary stores.

The **retention rule** is how long a class may stay, and which exception, if any, the DPO has written. An audit log the rule requires to keep is a named exception, not a forgotten store.

The **DPIA-style assessment** matches the architecture: purposes, fields, stores, copies, zone, risks, controls, residual risk, approver.

The **notice** is the document that starts the clock. The timestamp on the notice is the start. A model call is not the start.

The **DPO** is the client's privacy owner. Legal questions go there. The FDE writes the map and the questions. The FDE does not write a legal opinion.

The chain runs from classification, through a store map, to minimization, deletion across stores, a test, a deletion record, and a clock that starts at the notice. A missing store leaves the person findable.

## 6. Decision rules

**Classify before sharing.** Name the class of each field. A sample, a prompt, a log, and a vendor call each receive only the classes the purpose and the zone allow.

**Minimize.** If the purpose does not need the field, the field stays out. A status question does not need the full letter in a public model.

**Scan before sharing a sample.** A synthetic filename is not privacy proof. Scan the sample. A real identifier in a file named synthetic is still personal data.

**Map every store.** Row, memory, index, embedding, cache, log, trace, backup, vendor, coding assistant. The prompt is not the only copy.

**Delete every store the rule requires.** Clearing the row alone is not done. After deletion, a permitted log must not return the person. The retrieval index must not return the letter.

**Keep a deletion record that can be reapplied after restore.** A restore that brings the person back, with no reapplication, undoes the deletion.

**Handle access requests as exports.** Name the stores. Produce the fields the rule allows. Do not invent a store the map omitted.

**Start the breach clock at the notice timestamp.** Read the notice. Do not start the clock at a model call, a ticket open, or a later reconstruction.

**Write a DPIA-style assessment that matches the architecture.** A meeting is not a gate. A risk-tier label is not the privacy gate. A neighbouring certificate is not the privacy gate.

**Escalate legal questions.** Transfer, lawful basis, retention exceptions, and real-statute interpretation go to the DPO and counsel. This library is not legal advice.

**Keep course laws fictional.** Real PDPL pages are background. Follow the client's DPO.

**Healthcare stays operational.** PHI is classified and minimized. A clinician assigns urgency. The assistant does not triage. Deletion of a clinic record follows the client's records rule and the DPO. This topic gives no care advice.

## 7. Foundations at working depth

Public guidance is summarized. Official texts prevail. Nothing here is legal advice.

### 7.1 Classification and minimization

Classification is a named class per field, agreed with the client. Typical teaching classes include public, internal, personal, sensitive personal, and secret. The client's list is in force.

Minimization is a purpose test. For each field on the path, ask: does this purpose need this field, in this zone, for this long? A public leaflet answer does not need a claimant identifier. An embedding of a claimant letter is a copy of that letter. [T32](T32-rag.md) already treated a vector as a copy of the source text.

NIST privacy engineering materials treat minimization, disassociability, and related aims as engineering goals. See https://www.nist.gov/privacy-framework. The FDE uses those aims as questions. The client's rule remains the rule.

### 7.2 Store map

A useful store map lists:

| Store | What it may hold | Deletion question |
| --- | --- | --- |
| Application row | Profile, status, identifiers | Is the row gone or irreversibly de-identified as the rule requires? |
| Conversation memory | Preferences, prior turns | Does memory still return the person? |
| Retrieval index | Chunks of letters and notes | Does a question the person asked still return their span? |
| Embeddings | Vectors of those chunks | Are the vectors deleted with the chunks? |
| Cache | Prior answers | Does a cache hit still speak the letter? |
| Logs and traces | Identifiers, prompt text if wrongly captured | Does a permitted log still return the person? |
| Backups | Nightly copies of the above | Does restore reapply the deletion record? |
| Vendor telemetry | Prompts, tokens, traces | Did a copy leave the zone? |
| Coding-assistant session | Pasted letters | Was a letter pasted, and can that store be cleared? |
| Laptop extracts | Analyst samples | Are extracts inventoried? |

[T43](T43-hybrid-environments.md) maps copies for residency. This table maps copies for deletion. The two maps should agree.

### 7.3 Access export

An access request asks what the organization holds about the person. The export follows the store map. A screenshot of the admin console is not an export. The records officer reads the request log: who asked, when, what was produced, which stores were named.

Identity resolution matters. If two identifiers belong to one person, the export and the deletion follow the person, not one identifier. [T21](T21-identity-resolution.md).

### 7.4 Deletion across stores

Deletion is a procedure, not a SQL habit.

1. Confirm the request and the identity.
2. Read the store map.
3. Clear or de-identify each store the rule requires.
4. Drop index chunks and embeddings that hold the person.
5. Drop memory and cache entries.
6. Clear or redact logs as the rule requires, without destroying an audit the rule requires to keep. Named exceptions stay named.
7. Write the deletion record.
8. Test: ask the retrieval service a question the person had asked. A returned span of that person means deletion is not done.
9. Test a permitted log. The person must not return.
10. Tell the officer what happens to backups, in the words the rule requires.

A synthetic filename on a training folder is not evidence that production stores are clear.

### 7.5 Backups and restore

Backups are copies. A deletion that ignores backups is unfinished unless the DPO has written a retention exception and a restore procedure that reapplies deletion.

The deletion record holds the handle needed to reapply, and does not put the deleted letter back into the index. After a restore drill, the same deletion test runs again. If the person returns, the restore procedure is unfinished.

### 7.6 Retention and consent

Retention is a period per class, written by the client. Consent, where the client's rule uses it, is a recorded permission for a named purpose. This topic does not interpret a statute's consent articles. The FDE asks the DPO which purposes rely on which basis, and records the answer as a fact when it is written.

A field kept "because it might be useful" fails minimization. A field kept past the retention period fails the retention rule.

### 7.7 DPIA-style assessment as a gate

ICO DPIA guidance, used here as background, treats a DPIA as a process to identify and minimize privacy risks before processing. See https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/. The FDE does not treat a UK page as the client's law. The FDE uses the shape: describe the processing, assess necessity, identify risks, name controls, record residual risk, seek the approver.

The assessment matches the architecture that runs. If the index holds conversation chunks, the assessment names the index. If a public model sees only public leaflets, the assessment says so and the zone map agrees. If a neighbouring folder holds a risk-tier label or an organizational AI-management note, those papers do not fill the privacy gate.

A meeting that ends with "privacy is fine" is not a gate. A signed assessment, or a written refusal, is a gate.

### 7.8 Breach clock

A notice names a store and a time. The officer says the team has to read the notice. The clock starts at the notice timestamp. A later argument about when the team "really knew" does not replace that document.

The FDE records: notice time, stores named, what was preserved, who was paged, what the client's rule requires next. The FDE does not invent a statutory hour count from memory. The client's rule and the DPO name the period. [C02](C02-sdaia-pdpl.md) is public background for Saudi materials. Official texts prevail.

A clock started at a model call is a failed clock. A clock started when the reconstruction finished is a failed clock.

### 7.9 Synthetic samples and sharing

[T24](T24-synthetic-data.md) carries synthetic data. A sample shared with a vendor, a trainer, or a coding assistant is scanned. Identifiers, free-text letters, and rare combinations can re-identify. A filename that says synthetic is a claim. The scan is the evidence.

### 7.10 Neighboring topics

[T43](T43-hybrid-environments.md) carries copies and zone. [T21](T21-identity-resolution.md) carries the person across identifiers. [T32](T32-rag.md) and [T67](T67-vector-stores.md) carry indexes. [T49](T49-observability.md) carries logs. [T53](T53-ai-security.md) carries disclosure controls. [T55](T55-threat-modeling.md) carries the review. [T57](T57-regulation-sign-off.md) carries approvers. [C02](C02-sdaia-pdpl.md) carries public background. This topic supplies classification, the store map, deletion, the DPIA gate, and the clock.

## 8. Worked example on a parallel case

**Qadim Benefits Authority** is an invented benefits desk. Claimants write letters, ask a status assistant questions, and receive citations from leaflets and, where permitted, from their own packet notes. Conversation memory holds a language preference. A retrieval index holds leaflet chunks and, in an earlier draft, conversation chunks. Logs exist for operations. Nightly backups copy the stores. The facts below are invented for Qadim.

### 8.1 Claims, requests, and facts

The privacy officer forwarded a deletion request and a short operations reply. The reply said the request was complete. That reply is a claim.

The application database no longer held the person's row. Once seen, that is a fact about one store.

The officer then asked the retrieval service a question the person had asked the week before. The service returned a cited span that still carried the person's own wording, drawn from a stored conversation chunk. A permitted operations log still returned the same person. Conversation memory still held a preference. Those observations become facts. Deletion is not done.

### 8.2 Store map

The FDE drew the map: application row, memory, index, embeddings, cache, logs, traces, backups, vendor telemetry, coding-assistant sessions, laptop extracts. The earlier design had treated the row as the store the admin console could show. The index, the logs, and memory had been treated as plumbing.

The access export the officer would need named every store. The map and the export agreed.

### 8.3 Deletion procedure

The row was already clear. The FDE then dropped conversation chunks and their embeddings, dropped memory, dropped cache entries that cited the person, and redacted the permitted log as the authority's rule required. An audit line the rule required to keep stayed, with the person handle replaced as the rule described. The deletion record was written.

The test ran again. The retrieval service no longer returned the person's span. Memory no longer held the preference. The permitted log no longer returned the person.

The officer asked whether a backup from the night before would bring the person back after a restore, and whether the reply had said what would happen to that backup. The FDE wrote the restore procedure: restore, reapply the deletion record, rerun the deletion test. A restore drill confirmed the person did not return.

### 8.4 DPIA and neighbouring papers

A neighbouring folder held a risk-tier label, a draft organizational AI-management note, and a sentence that the assistant might be a regulated device. The privacy officer asked which of those papers filled the privacy gate. None of them did. The FDE wrote a DPIA-style assessment that matched the architecture: purposes, fields, stores, copies, zone, risks, controls, residual risk. The assessment named the index and the logs. The DPO was the approver. This assessment is not legal advice.

### 8.5 Notice and clock

The privacy officer placed a notice on the table. The notice named a log and a time. The FDE read the notice. The clock started at the notice timestamp. A colleague who wanted to start the clock at the first model call of that morning was refused. The breach note recorded notice time, store, preservation of allowed telemetry, and the DPO as the owner of the next legal step.

### 8.6 Sample scan

A vendor asked for a "synthetic" sample of letters. The filename said synthetic. The scan found a real claimant identifier in one letter. Sharing was refused. A true synthetic sample, scanned and approved by the data owner, could be discussed. The filename was not proof.

## 9. Judgment under client constraints

"The row is gone." "The file is synthetic." "We will start the clock when we finish the investigation." Each sentence is a claim or a wish. The store map, the deletion test, the notice, and the DPO bind.

**Console comfort.** The admin console shows one store. Ask for the map.

**Backup exception.** If the DPO writes a retention exception for backups, record it, and still write the restore reapplication. Do not invent the exception.

**Legal interpretation.** A colleague quotes a statute from memory. Escalate. Official texts prevail. This topic is not legal advice.

**Course laws.** The rehearsal uses fictional laws. Do not treat them as real PDPL. Do not treat a secondary blog as the law.

**Public model.** Claimant letters stay off a public model unless a written zone ruling allows. Embeddings of those letters stay in the allowed zone.

**Healthcare clients.** PHI is classified. A clinician assigns urgency. Emergency wording is handed to a human. The assistant does not triage. Deletion follows the records rule and the DPO. No care advice. This worked case is a benefits desk so the privacy path can be worked in full.

**Coding assistants.** A pasted letter is a copy. Clear it or never paste it. [T12](T12-coding-assistants.md).

Refuse row-only deletion. Refuse a synthetic filename as proof. Refuse a clock started at a model call. Refuse a DPIA that describes a different architecture. Refuse legal advice from a slide.

## 10. Where this appears in an FDE engagement

Privacy and deletion appear at arrival classification, at sample sharing, at design, at go-live, and when a request or a notice arrives.

**Discovery.** Ask which classes exist, which stores exist, who the DPO is, and which retention rules are written. "We delete from the database" is a claim.

**Scoping.** Name minimization, the store map, the DPIA gate, and the non-goal of legal advice.

**Build.** Keep identifiers off logs. Keep indexes permission-aware. Keep embeddings in zone.

**Sample sharing.** Scan. Do not trust a filename.

**Privacy day.** Delete every store. Fill the DPIA. Start the clock from the notice.

**Incident.** A disclosure is a privacy incident. [T52](T52-incidents-runbooks.md) pages the privacy owner.

**Handover.** The records officer can run an access export and a deletion test without the builder.

**Reuse.** Store map, deletion test, and notice clock are field patterns.

On the running rehearsal, the same questions appear on arrival and on privacy day. The day's files hold the client's facts. This topic answers none of those questions.

## 11. Failure modes

**Row-only deletion.** The console is empty. The index still returns the letter.

**Memory forgotten.** The preference remains. The person is still recognised.

**Embeddings forgotten.** Chunks dropped. Vectors remain. A vector is a copy.

**Cache forgotten.** A hit still speaks the deleted answer.

**Log forgotten.** A permitted operations log still returns the person.

**Backup restore without reapplication.** The person returns overnight.

**Deletion record missing.** Restore cannot reapply. The officer cannot see that deletion happened.

**Synthetic filename as proof.** A real identifier sat in a file named synthetic.

**Prompt-only residency.** The prompt stayed private. The vendor export copied it.

**DPIA as a meeting.** No assessment matched the architecture.

**Risk tier as the privacy gate.** A label filled a neighbouring folder. The privacy gate stayed open.

**Neighbouring certificate as the privacy gate.** An organizational note did not describe the stores.

**Clock started at a model call.** The notice timestamp was ignored.

**Clock started after investigation.** The notice sat unread.

**Access export from one table.** The officer received a partial picture.

**Identity twin left behind.** One identifier cleared. The joined record remained.

**Legal advice from a slide.** A transfer ruling was invented.

**Coding-assistant paste.** The letter entered another store.

A weak engineer clears the row and tells the officer the request is complete. A careful engineer maps every store, tests deletion, reapplies after restore, and starts the clock from the notice.

## 12. Field checklist

1. Name the DPO or equivalent privacy owner.
2. Classify each field in scope.
3. Minimize: drop fields the purpose does not need.
4. Map every store: row, memory, index, embeddings, cache, logs, traces, backups, vendor, coding assistant, extracts.
5. Confirm the residency map and the store map agree.
6. Scan a sample before sharing. Do not trust a synthetic filename.
7. Handle an access request as an export of named stores.
8. On deletion, clear every store the rule requires.
9. Test deletion by asking a question the person had asked.
10. Test a permitted log. The person must not return.
11. Write the deletion record.
12. Confirm restore reapplies the deletion record, and rerun the test.
13. Name retention periods and any written exception.
14. Write a DPIA-style assessment that matches the architecture.
15. Confirm a risk-tier label and a neighbouring certificate do not fill the privacy gate.
16. On a notice, start the clock at the notice timestamp.
17. Escalate transfer, basis, and statute questions to the DPO.
18. Keep course laws fictional. This is not legal advice.
19. Keep identifiers off logs and out of coding-assistant prompts.
20. Record known limits: a vendor export still to be mapped, a backup exception still to be written.

## 13. Artifact or evidence

Produce three artifacts a later reader can act from. None of them is a legal opinion.

**DPIA-style assessment.**

- Purposes, fields, classes, stores, copies, zone.
- Necessity and minimization.
- Risks and controls.
- Residual risk and approver.
- Statement that neighbouring papers do not fill this gate.

**Deletion record.**

- Request identity and time.
- Stores cleared.
- Named exceptions.
- Test results: retrieval, memory, log.
- Restore reapplication.
- Officer reply, including backup handling.

**Breach note.**

- Notice timestamp.
- Stores named on the notice.
- Preservation of allowed telemetry.
- Owners paged.
- Next step owned by the DPO.
- Statement that this note is not legal advice.

Supporting evidence includes a store map, a scan report of a sample, and a deletion-test transcript with identifiers handled as the rule requires. An empty admin console is supporting color. The artifacts stand on the map, the test, and the notice.

## 14. Course lookup

Open this topic when a morning uses classification, minimization, deletion, DPIA, access requests, or a breach clock.

| Day | Why this topic is on the map |
| --- | --- |
| Week 3 Day 01 | The morning asks for classification and synthetic samples. The day's chapters carry that day's procedure. This topic carries the transferable scan and minimization rules. |
| Week 4 Day 01 | The morning asks for deletion across stores, a DPIA that matches the architecture, and a clock read from the notice. This topic carries the transferable privacy decision. Guardrails sit in [T53](T53-ai-security.md). Sign-off sits in [T57](T57-regulation-sign-off.md). |

The [course map](course-map.md) lists the other topics those mornings typically need. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need public Saudi background should open [C02](C02-sdaia-pdpl.md). That context topic is not legal advice.

## 15. Review, transfer, and further reading

### Review questions

1. Which stores must deletion clear?
2. When does the breach clock start?
3. Why is an empty admin console insufficient evidence of deletion?
4. A retrieval index still returns the person's letter. Is deletion done?
5. Why is a vector a copy?
6. A backup restore brings the person back. Which record was missing?
7. Why is a synthetic filename not privacy proof?
8. A risk-tier label sits in a neighbouring folder. Does it fill the privacy gate?
9. A colleague starts the clock at the first model call. Which document did they ignore?
10. Which evidence would change a deletion close: a console screenshot, a retrieval test, or a sponsor's assurance?

### Transfer prompt

Invent a municipal permit desk that stores applicant letters, keeps a retrieval index, conversation memory, logs, and nightly backups. Write a store map, a deletion record, and a short DPIA-style assessment from section 13 for one invented applicant. State that the assessment is not legal advice. Use a fresh case. Complete the artifacts from this topic, and leave the course lab closed.

Also: list the stores that hold one person in a system at work.

### Further reading

- ICO DPIA guidance, as background. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/
- NIST Privacy Framework. https://www.nist.gov/privacy-framework
- NIST privacy engineering. https://www.nist.gov/itl/applied-cybersecurity/privacy-engineering
- Course anchors: [T43](T43-hybrid-environments.md), [T21](T21-identity-resolution.md), [T32](T32-rag.md), [T49](T49-observability.md), [T53](T53-ai-security.md), [T57](T57-regulation-sign-off.md), [C02](C02-sdaia-pdpl.md)

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Which fields may leave. When deletion is done. Not legal advice.
2. **Classify and minimize.** Purpose test. Scan before sharing.
3. **Every store.** Row, memory, index, embeddings, cache, logs, backups, vendor.
4. **Row alone is not done.** Retrieval test. Permitted log test.
5. **Restore.** Deletion record reapplied.
6. **DPIA as a gate.** Matches the architecture. Neighbouring papers do not fill it.
7. **Clock from the notice.** Read the timestamp. Not the model call.
8. **DPO.** Escalate legal questions. Course laws stay fictional.
9. **Qadim Benefits Authority.** Row cleared. Index still returned the letter.
10. **Failure modes.** Filename as proof, backup forgotten, clock started late.
11. **Healthcare.** PHI classified. Clinician assigns urgency. No care advice.
12. **Artifact.** DPIA-style assessment, deletion record, breach note.
13. **Refuse.** Row-only deletion. Legal advice from a slide.
14. **Neighbors.** T43 copies. T53 disclosure. T57 sign-off. C02 background.
