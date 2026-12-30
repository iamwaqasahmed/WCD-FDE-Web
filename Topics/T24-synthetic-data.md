# T24 — Synthetic data

This topic is about **synthetic data**: invented rows that a developer, tester, or approved partner can use when the real file cannot leave the zone that holds it. The decision it trains is: when a synthetic sample may be built, what three tests it must pass, what a filename cannot prove, and what evidence would change a sharing decision.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **synthetic sample** is a set of invented rows. A developer uses the sample to exercise a parser. A tester uses it to walk a queue. An approved partner may receive it when a purpose has been named and a sharing gate has been passed. The real extract stays in the zone that is allowed to hold identifying fields.

The word synthetic is a description of origin. It remains a filename until a later reader can point at the generating rule, the scan, the classification, and the datasheet. A sample that copies a real sentence, reuses a history identifier, or still carries a planted marker is a disclosure wearing a synthetic name.

Jordon and colleagues treat evaluation as three attributes. **Fidelity** is resemblance between the invented sample and the real mix. **Utility** is usefulness for a named task. **Privacy** is how little the sample reveals about the people in the source. A sample can resemble the mix and still miss a rare class the labeling task needs. A sample can be useful for a software test and still copy a real narrative. As fidelity rises, privacy often falls.

The decision this topic trains has four parts.

1. **When to build a synthetic sample.** Build one when an approved purpose needs rows that look operational, and when the real extract must stay inside its zone. Refuse a sample that exists only to decorate a vendor offer.
2. **How to judge the sample.** Judge fidelity, utility, and privacy as three tests. A pass on one test leaves the other two open.
3. **What to refuse.** Refuse the claim that a synthetic filename is a privacy proof. Refuse sharing before a scan. Refuse an export of identifying fields so that a public cloud can "make them synthetic." Refuse a partner request for the real mix as a reason to send the history extract.
4. **What evidence would change the decision.** A fidelity card with different comparisons, a classification ruling that adds a field, a scan finding, a datasheet that cannot name withheld fields, or a generating mechanism with a stated privacy property would each change the corresponding decision. Until that evidence arrives, the written gate stands.

A weak engineer treats the word synthetic as the control. A strong engineer treats it as a request for evidence.

## 2. Why an FDE needs it

A forward deployed engineer sits with one client and leaves a path the client can run. That path often needs data the client cannot hand to a laptop, a vendor, a research partner, or a public model. The pressure arrives as a sentence: "Give them a synthetic sample, then we can share." The sentence is a request. The sharing decision is still open.

Three failures sit under that pressure. A generator that copies real text, reuses a claim number, or leaves a planted marker has released the source. Copies inherit class: a log, a trace, an embedding, a backup, and vendor telemetry are copies. A sample that dropped the rare class or invented greetings the desk never uses will make a later test look ready. A vendor offer to de-identify the extract in a public cloud sends identifying fields out of the private zone before any synthesis happens.

Later work inherits the sample. Label margins on a fidelity card need the guideline in force. An evaluation scored only on synthetic rows can hide a live failure. A deployed tool still has to be judged on real narratives, inside the zone that may hold them. The FDE keeps the three tests, the scan, the classification, the minimization, and the datasheet in the same conversation as the deadline.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define a synthetic sample as a set of invented rows, and keep that object distinct from a de-identified extract, a test fixture, a board count, and a history file.
2. Judge a sample on fidelity, utility, and privacy as three tests, and name a failure that each test can catch when the other two look acceptable.
3. Explain why a synthetic filename is a filename, and why privacy is a property of the generating process, the scan, the classification, and the residual limit that remains after those controls.
4. Describe a fidelity card as the local comparison the sample has to pass, and keep the card's bounds in the files that hold them.
5. Distinguish partially synthetic data, test data, realistic test data, and fully synthetic data, using the NIST sharing vocabulary as background.
6. Name membership inference as a residual privacy question, and refuse both a claim that the residual limit has vanished and any request to construct an inference procedure.
7. Run a scan before sharing, treat a canary as a planted marker that makes a copy recognizable, and refuse a file that still carries a marker or a history identifier.
8. Classify identifying fields, minimize the export to the approved purpose, and write a datasheet that names purpose, composition, guideline version, withheld fields, recommended uses, and forbidden uses.
9. Keep labels under the guideline in force, because a fidelity comparison that uses label margins needs those labels to exist after the current rule.
10. Produce a sharing note a later reader can apply: what was invented, what was scanned, what was withheld, what may leave, and what stays.

## 4. Prerequisites

Open these topics before you rely on this one. The ideas below are the high-level floor. The linked topics carry the working depth.

**[T23 — Annotation, labels, and guidelines in force](T23-annotation-labels.md).** A label is a claim that a written rule was applied to a text. The **guideline in force** is the document whose status, dates, and site make it the rule today. An older clerk file is past practice. A clerk label, a model guess, and an adjudicated label are three objects. Each new label carries a version stamp. High agreement under a superseded rule is a consistent error. A synthetic sample that carries labels must carry labels under the current guideline. A fidelity card that compares label margins needs those current labels, so relabeling happens before the sample is judged.

**[T54 — Privacy, sensitive data, and deletion](T54-privacy-deletion.md), ideas at high level.** **Classification** says what a field is, and whether it may leave the private zone. **Minimization** says the export carries the smallest set the approved purpose needs. Copies inherit class. Identifying fields stay in the zone that is allowed to hold them. A synthetic sample that is fit to share is a different object from the history extract. Public-cloud de-identification that begins by exporting identifying fields has already crossed the zone. Deletion across stores is later work. Today's job is to stop the first unauthorized copy.

You should already be able to separate a **claim**, a **request**, and a **fact**. A vendor sentence that says "synthetic, therefore safe to share" is a claim. You should already know that a **zone** is a place a system can run, and that user text, letters, retrieved documents, and tool text are untrusted inputs. Week 1 already kept planted markers out of prompts, tickets, repositories, and submitted work.

## 5. Mental model

Hold twelve objects apart. If they collapse, the later week inherits the collapse.

A **history extract** holds real rows, identifiers, and narratives, and stays in the zone that may hold identifying fields. A **synthetic sample** is a set of invented rows: a sharing and development object, and a different file from the extract. A **row** is one line in a file. A **person** is one human being. A **claim**, on an insurance desk, is one loss event. A row count describes a file. A board figure describes the operation.

An **identifier** often points at a person or a history record: a policy number, a claim number, a name, a phone, a date of birth. A reused history identifier is a pointer into the extract. A **narrative** is free text. A copied sentence is a copied person, even when the surrounding columns were invented.

**Fidelity** is direct resemblance between the invented sample and the real mix. A **fidelity card** is the local comparison the sample has to pass: mix, frequencies, and label margins. The bounds live on the card. **Utility** is usefulness for a named task. Train-on-synthetic, test-on-real is the usual habit when a model is involved. **Privacy** is how little the sample reveals about the people in the source. A matching mix with a copied sentence has failed privacy. A clean invented file that drops the rare class has failed fidelity.

A **canary** is a planted marker that makes a copy recognizable. A **scan** is the content gate that runs before sharing and refuses a marked file or a history identifier. **Classification** says whether a field may leave the private zone. **Minimization** says whether this purpose needs that field to leave. A **datasheet** names purpose, composition, guideline version, withheld fields, recommended uses, and forbidden uses.

**Membership inference** asks whether an observer who already holds a candidate record can tell that the record was in the source. Shokri and colleagues named that question for trained models in 2017. The question remains after a file is named synthetic. This topic names the limit. It does not construct an inference procedure. **Differential privacy**, as background, is a property of a generating mechanism. A single released sample cannot be certified private by looking at it and declaring it synthetic.

## 6. Decision rules

Use these rules in order. Defend them in a design review.

**Name the purpose before you generate.** A developer fixture, a parser test, a labeling exercise, and a partner share are four purposes. The purpose decides the card, the withheld fields, and the forbidden uses.

**Keep the history extract in its zone.** A partner request for the real mix is a fidelity finding about the sample. It is a reason to keep the extract in place.

**Invent the rows.** A generator that copies a real narrative, reuses a history identifier, or samples a real row and changes one cell has produced a derived extract. Partially synthetic data still contains original rows with selected cells replaced and needs its own disclosure review.

**Judge fidelity on the card.** Compare the invented mix with the operational mix on the comparisons the card names. Keep a rare class present at a share the card can judge.

**Judge utility on the named task.** Exercise what the recipient will do with the rows. A software fixture may look conspicuously invented. A labeling exercise needs the current guideline and the rare class.

**Judge privacy separately.** The rows are invented; no history identifier, planted marker, or real narrative sentence remains; the scan has run; the classification note says what was withheld. A matching mix with a copied sentence has failed privacy.

**Treat a synthetic filename as a filename.** Privacy is a property of the generating process and of the gates that ran. NIST SP 800-188 treats fully synthetic data as still carrying disclosure risk. A synthetic filename is not a privacy proof.

**Scan before you share.** The scan refuses a marked file and a file that still carries a history identifier. Sharing waits for the scan.

**Classify before you export. Minimize the export.** Send only the fields the approved purpose needs. A partner purpose, if later approved, needs a scanned synthetic sample whose note and datasheet say what was withheld.

**Refuse a zone crossing dressed as synthesis.** If identifying fields would have to leave the private zone to be transformed in a public cloud, refuse that path. Legal advice sits outside this topic.

**Write the datasheet, and name the residual limit.** A datasheet that cannot name the withheld fields is unfinished. Membership inference remains a question after the filename says synthetic. Stadler, Oprisanu, and Troncoso found that synthetic publishing often fails to beat traditional anonymization on the privacy–utility tradeoff. Leave attack construction out of the note.

**Keep later judgment on real rows, inside the zone.** A sample can develop a parser. A deployed tool is scored on real narratives, inside the zone that may hold them.

**A removal flag is a proposal.** Dropping a field from a spreadsheet is a proposal until classification, minimization, and the scan have been applied to the file that would actually leave.

A card with different comparisons, a classification ruling that adds a field, a scan finding, or a generating mechanism with a stated privacy property would each change the corresponding decision. Until that evidence arrives, the written gate stands.

## 7. Foundations at working depth

### What synthetic data is for

Synthetic data exists because the original data is inappropriate or inadequate for the task at hand. Jordon and colleagues name three common reasons: the original is non-private, biased, or too small. A sample that is too similar to a non-private source inherits the privacy problem. A sample that copies a biased source inherits the bias. A sample that drops the rare class fails the later test.

NIST SP 800-188, *De-Identifying Government Datasets*, treats synthetic data as one sharing model among several: publish de-identified data, publish synthetic data derived from identified data, offer a query interface, or keep identified data in a protected enclave. The sharing model is a decision. The word synthetic is one option inside that decision.

The same publication distinguishes four adjectives. **Partially synthetic** data replace selected rows, columns, or cells in an existing dataset with modeled or noised values. **Test data** resemble the original in structure and range, with no attempt to make inferences match the original, and they may include extreme values placed there to exercise software. **Realistic test data** look like the original and, when built without the confidential source, carry none of the source's private content; they can still be mistaken for real records. **Fully synthetic** data have no one-to-one mapping between original records and synthetic records.

Fully synthetic data still carry disclosure risk. NIST states that they do not have a zero-disclosure risk, because they still contain information derived from non-public information about individuals. Formal privacy models, including differential privacy, can bound that leakage when the mechanism is correctly implemented. NIST notes that no turnkey implementation currently lets an unskilled practitioner treat that bound as a proof. Users may also fail to realize that a file is synthetic. Conspicuous invented values and a datasheet that travels with the file help a later reader. Neither replaces the scan.

| Object | What it is | What it is for | What it still needs |
| --- | --- | --- | --- |
| History extract | Real rows | Operations, identity work, labeling inside the zone | Classification, zone control, no casual export |
| Test fixture | Invented rows, often conspicuously invented | Software paths, extreme values, error handling | A scan if the fixture was derived from a real extract |
| Realistic synthetic sample | Invented rows that resemble the operational mix | Development, partner methods work, parser exercise | Fidelity card, utility check, privacy check, scan, datasheet |
| De-identified extract | Real rows with identifying fields removed or transformed | A sharing model of its own | Disclosure review; residual re-identification risk |
| Board count | An aggregate | A figure a director can repeat | Unit, identity rule, source file |

### Fidelity, utility, and privacy at working depth

Fidelity asks whether the invented sample still looks like the real mix in the ways the task needs. Jordon and colleagues separate fidelity from utility because the two are linked and still distinct. Fidelity is a direct comparison of datasets. Utility is performance on a task. A sample can keep utility for one named task while relaxing fidelity on a comparison the task does not need.

A working fidelity card usually names three families of comparison. **Mix** is the share of rows in each operational class. **Frequencies** are the phrase, code, or greeting frequencies the live path actually sees. **Label margins** are the share of each label under the guideline in force. If the card includes label margins, those labels have to exist after the current guideline has been applied. Matching a vendor's generic corpus, last year's mix, or a row count that drops the rare class is a comparison with the wrong object.

Fidelity has a ceiling that privacy imposes. Ullman and colleagues, as summarized by Jordon and colleagues, showed that a computationally efficient generator cannot, in general, both satisfy differential privacy and preserve all pairwise correlations. Name the comparisons the task needs, write them on the card, and refuse a claim of full statistical identity with a source that cannot be shared. If the source is biased, a high-fidelity copy carries the bias into the partner's analysis. The datasheet names that limit. Live evaluation on real rows, inside the zone, is where bias and live error are judged.

Utility is usefulness for a named task. A software fixture needs valid structure, edge values, and error paths. A parser development set needs operational phrasing, the current label set, and the rare class. A partner methods sample needs enough resemblance for a seminar to write queries, and a datasheet that forbids treating the sample as a board count. NIST's synthetic-data-with-validation model is the later form: queries written on synthetic rows are run on real rows inside an enclave, and the partner receives results while the extract stays in the enclave. A model score on synthetic rows is a score about the generator and the model together. Train on synthetic, test on real is the usual utility check when a model is in play. Utility can fail while fidelity looks acceptable, and utility can pass while privacy fails.

Privacy is how little the sample reveals about the people in the source. The local test is concrete: the rows are invented; no history identifier remains; no planted marker remains; no real narrative sentence remains; the scan has run; the classification note says what was withheld; the datasheet names forbidden uses. Those checks can show a catastrophic leak. They cannot certify the sample private. NIST SDNist includes a unique-exact-match check: unique source records that appear unaltered in the released file. A clean result is evidence that this particular catastrophic leak was not found. It is a poor privacy certificate.

Three residual questions remain. **Membership inference** asks whether an observer who already holds a candidate record can tell that the record was in the source. **Attribute inference** asks whether the released object lets an observer learn a sensitive field more accurately than if that person had been absent. **Reconstruction** asks whether a source record can be rebuilt. This topic names those families. It does not construct an inference procedure. Stadler, Oprisanu, and Troncoso found that synthetic publishing often failed to beat traditional anonymization on the privacy–utility tradeoff, and that outlier records remained vulnerable even when ordinary records looked protected. Keeping a rare class present is the right utility work and also a privacy tension. Manage it with invention, withheld identifiers, a scan, and a residual-limit statement.

Internal release typically needs a less stringent privacy evaluation than a public release. An FDE still classifies, still scans, and still minimizes, because an internal folder, a ticket, and a prompt are release paths of their own.

### A synthetic filename is not a privacy proof

A file called `synthetic_claims.csv` may contain invented rows. It may also contain a copied narrative, a reused claim number, a planted marker, or a de-identified extract that still re-identifies an outlier. The name, the folder, and the vendor slide leave those cases undistinguished.

Privacy, when it is claimed rigorously, is a property of the generating mechanism. Differential privacy is the usual formal example: the mechanism's output distribution should not change too much when one person's record is added or removed. That property has to be proved for the mechanism and kept through implementation. Jordon and colleagues state that it is not possible to rigorously evaluate the privacy of a given synthetic dataset by directly comparing it with real data. Empirical checks can find flaws. They cannot promote a filename into a proof.

The course glossary states the operational sentence: membership inference is inferring whether a known record was in the source. A synthetic filename is not a privacy proof. The classification note therefore describes the gate that ran. It names the scan, the withheld fields, and the residual limit.

### Scan before sharing, and canaries

Sharing is a separate decision from generation. The scan reads the file that would leave. It refuses a planted marker, a history identifier, and a real narrative sentence when the purpose required invention. Either finding refuses the file. The scan runs after the sample exists. A sprint that shares first and scans later has already released the file. Copies of the sample inherit the scan requirement: a zip, a repository fixture, a pasted prompt, and a ticket attachment are sharing events. The classification note describes the gate that actually ran.

A canary works because it is rare and planted. If the canary appears where it should not appear, a copy happened. In this course a watermark or canary is a planted marker that makes a copy recognizable. Week 1 already kept such a marker out of prompts, tickets, repositories, and submitted work. Marker strings stay in the files that hold them.

Three professional families share the word canary. A **course canary** is a planted string or object whose presence in a derived file proves that a source file was copied. The sharing scan is this family. A **memorization canary**, in Carlini and coauthors' Secret Sharer work, is a rare sequence inserted so that later extraction from a trained model can be studied; that family belongs to later adaptation days. A **tripwire canary**, such as a Thinkst canarytoken, is an intrusion detector. The sharing morning uses the first family.

A canary is a copy detector. A file can omit the marker and still copy a real narrative, or still reuse a history identifier. The scan therefore looks for the marker, the identifier, and the copied sentence.

### Labels, classification, the datasheet, and the generator

T23's floor applies here at high level. The guideline in force labels the sample. If the fidelity card compares label margins, those margins come from current labels. The usual order is: finish the unit work the count needs; relabel under the current guideline; build the synthetic sample; scan the sample. The scan runs last among the sample jobs, because it reads the file that would leave.

T54's floor applies here at high level. Classification is a fresh statement for the fields this export would carry. Minimization asks whether this purpose needs a field to leave. A board purpose needs a count, the unit, and the rule. A partner purpose, if later approved, needs a scanned synthetic sample whose note says what was withheld. Public minimization pages — HIPAA minimum necessary, GDPR Article 5(1)(c), the ICO guidance, SDAIA's PDPL materials, and NDMO classification standards — sit here as background. They are not legal advice. The engagement zone map remains the local rule.

The datasheet sits beside the classification note. Gebru and colleagues' published datasheet uses seven groups. The working subset for a sharing morning is purpose, composition, guideline version, withheld fields, recommended uses, and forbidden uses. Ask why the sample was created, what one invented row represents, which guideline labeled it, which fields were withheld, which uses are recommended or forbidden, whether the scan ran, and what residual privacy limit remains after the filename says synthetic.

A generator that reads the history extract is reading identifying source material, inside the zone that may hold the extract. Working files, logs, and intermediate tables are copies. A public model used as a generator is a further export: pasting real narratives into an external model has sent the source across the zone. A generator that never sees the extract can serve a software fixture and can still fail a fidelity card that requires this desk's operational phrasing. The purpose decides which generator is allowed.

## 8. Worked example on a parallel case

The facts below are invented for this parallel case. They are not Al-Waha facts. Nothing here is a real claimant's record.

Eastquay Mutual is a fictional regulated insurer. It writes motor cover and home cover. Two intake desks receive first-notice narratives. A claims operations director wants a Monday extract that developers can use to exercise the intake parser. A vendor, Lumenforge Analytics, offers to take the extract, "de-identify it in the public cloud," and return a synthetic sample. A university methods seminar has asked for rows so that students can practise writing queries. A privacy reviewer has asked what would actually leave the building.

The Monday extract holds claim number, policy number, claimant name, phone, date of birth, product line, desk, channel, narrative text, and a claim-type label. The current labeling guideline reads the narrative text and names the claim type from the words in that text. Last year's clerk file allowed a blank claim type when the narrative was short. A data person reports that two clerks "already agree" on last year's file.

The team writes the purpose of any sample before it generates a row. Developers need invented narratives that resemble this desk's mix. The seminar, if later approved, needs invented rows and a datasheet that forbids treating the sample as a book of business. The board needs a count of claims received, with the unit named. None of those purposes needs the history extract to leave the private zone.

The team classifies policy number, claim number, claimant name, phone, and date of birth. Those fields stay in the private zone. Narrative text that can identify a claimant stays with them. The vendor's public-cloud offer is refused, because the identifying fields would have to leave the zone in order to be transformed there.

The fidelity card compares product-line mix, desk mix, a small set of operational opening phrases, and claim-type label margins under the current guideline. The bounds stay on the card. This topic leaves those bounds unnamed. Because the card includes label margins, the team relabels under the current guideline first. Last year's blank is past practice. The report that two clerks already agree on last year's file is a reliability claim about a superseded rule. The rare class on this desk is a glass-only hail loss. The card requires that class to remain present at a share the card can judge.

The team then judges three candidate files on fidelity, utility, and privacy.

**Candidate A** is the vendor's returned file. The filename says synthetic. A scan finds a planted marker from the source extract. The file is refused. The marker string stays in the files that hold the extract. The filename is recorded as a filename.

**Candidate B** matches the product-line mix on the card. A privacy check finds a real narrative sentence copied from a property claim, and a reused claim number on another row. Fidelity on mix looks acceptable. Utility for a developer looks high, because the copied sentence is operational. Privacy has failed. The file is refused. The team records the finding without pasting the copied sentence into the note.

**Candidate C** is invented. It uses the desk's ordinary opening phrase about as often as the real narratives use it, and it copies no real narrative. It keeps the glass-only hail class present. It carries no history identifier and no planted marker. The scan runs and finds none of those refusals. The card is applied. The datasheet is written.

Candidate C still carries a residual privacy limit. Membership inference remains a question. Outlier risk for the uncommon hail class is named on the datasheet. The seminar, if later approved, receives Candidate C after the scan, with the classification note and the datasheet. A request for the real mix is recorded as a fidelity finding. The extract stays in the private zone.

Developers exercise the parser on Candidate C. The parser meets both desks, both product lines, the ordinary opening phrase, and the rare hail class. A model scored only on Candidate C is a development score. Live judgment waits for real narratives, inside the private zone. The board receives a claim count, the row count beside it if the two figures differ, and the unit.

The classification note names the identifying fields, the zone, the scan, the refusals, the minimization, and the export that was refused. The datasheet names the developer purpose, invented claim narratives, the current guideline version, the withheld identifying fields, the recommended parser-exercise use, and the forbidden uses: reconstructing a claimant, training on real narratives, treating the sample as a board count, and pasting sample rows into a public model.

## 9. Judgment under client constraints

Clients often ask for a shareable sample, a vendor shortcut, and a deadline in the same meeting. The constraints that bind the answer are the named purpose, the private zone, the three tests, the scan, classification, and minimization.

If a director wants the file by the afternoon, the engineer still scans, still classifies, still minimizes, and still writes the datasheet. A deadline changes the clock. It leaves the gate in place.

If a vendor offers a public-cloud de-identification, the engineer asks where the identifying fields would be processed. De-identification that begins by exporting those fields has already crossed the zone. A generator that runs inside the private zone, followed by a scan, remains discussable.

If a privacy officer wants a synthetic sample as a substitute for classification, the engineer classifies anyway. The filename is recorded as a filename.

If a research partner asks for the history extract because the sample might miss the real mix, the engineer keeps the extract in the private zone. An imperfect sample is a fidelity finding.

If a developer wants conspicuously invented fixtures, the engineer can allow that for a software path, and can still require the fidelity card when the purpose is to exercise the live mix.

If a data person wants to skip the relabel because last year's clerks already agree, the engineer asks which guideline produced those labels.

If a partner wants real claim numbers "so joins can be tested," the engineer refuses the history identifier. Join tests use invented keys.

If a leader wants the rare class dropped "because it is identifying," the engineer names outlier risk on the datasheet. The path that remains is invented rare-class rows, withheld identifiers, a scan, and a residual-limit statement.

If a vendor claims that synthetic data is anonymous by definition, the engineer writes the claim beside the NIST statement that fully synthetic data still carries disclosure risk, and then asks for the scan, the card, the classification note, and the datasheet.

A card with different comparisons, a classification ruling that adds a field, a scan finding, or a generating mechanism with a stated privacy property would each change the corresponding decision. Until that evidence arrives, the written gate stands.

## 10. Where this appears in an FDE engagement

This idea appears whenever a client wants rows to leave a zone, or wants developers to work without the live extract. The nouns change. The decision stays.

On an insurance intake desk, the live object is a claim narrative and a set of identifying fields. On a municipal permit desk, it is an application and a household identifier. On a factory spare-parts catalog, it may be a supplier quote, and commercial confidentiality still requires a scan before a partner sees the catalog. On a benefits portal, it is an application letter. On a port waiting-time dashboard, a synthetic event stream may serve a software test and still be unfit as a board figure. On a two-site private cloud, the zone map decides where a generator may run.

The rehearsal client is the fictional Al-Waha Health Cluster. This section asks questions. It leaves the answers in the day's files.

Week 3 Day 1 is the morning that typically needs this topic, beside identity, labels, and documents. The day's background already states that the data request is approved, that identifying fields stay in the private zone, that an export needs a classification check, and that the morning leaves a synthetic sample that passes the fidelity card. Patient data stays off the external model. A clinician assigns urgency. The assistant does not triage.

Ask yourself, and leave the lab answer in the lab:

- What purpose would a synthetic sample serve, and which purpose would still need the real extract to stay in its zone?
- What do fidelity, utility, and privacy each test, and why can a sample pass one test and fail another?
- Why is a synthetic filename a poor privacy control?
- What must a scan refuse before a sample is shared?
- What is a canary for, and why does a missing marker still leave other privacy checks in place?
- Which identifying fields need a class before any export, and what does minimization withhold from a partner path?
- Why do label margins, if the card uses them, need the guideline in force?
- What residual privacy question remains after a sample is called synthetic?
- What must a datasheet name before a later reader can apply it?
- Why does a deployed tool still need judgment on real rows, inside the allowed zone?

The lab will put the history, the guideline, the fidelity card, and the classification template in front of you. Discover the values there. Leave marker strings, identifying values, and fidelity bounds in those files. Later mornings reuse the idea: adaptation, retrieval, evaluation, and deletion each inherit the sharing gate.

## 11. Failure modes

Weak work on this topic is usually a filename error, a mix error, or a zone error.

**Calling a synthetic filename a privacy control.** A copied sentence, a history identifier, or a planted marker can still sit in the file.

**Sharing before the scan.** The partner, the repository, or the prompt receives the file. A later scan becomes an incident reconstruction.

**Passing one test and skipping another.** A matching mix can still copy a real narrative. Invented rows can still drop the rare class. A clean sample can still miss the field or label the named task needs.

**Building the sample on last year's labels.** The later extractor learns yesterday's rule.

**Exporting identifying fields so a public cloud can synthesize them.** The zone crossing happens before the generator runs.

**Sending the history extract because the partner asked for the real mix.** An imperfect sample is treated as a reason to disclose.

**Reusing history identifiers, treating a unique-exact-match pass as a privacy certificate, or treating a missing canary as a finished review.** Pointers, residual inference risk, and copied narratives can remain.

**Pasting marker strings, identifying values, or real narratives into a note, a prompt, or a slide.** The sharing gate is bypassed by the documentation.

**Scoring a live tool only on synthetic rows, writing a datasheet that cannot name withheld fields, or letting a generator log real narratives in a shared trace.** Live judgment, handover, and copies all fail.

A strong engineer names the purpose, keeps the extract in its zone, invents the rows, judges the three tests, scans before sharing, classifies, minimizes, writes the datasheet, and names the residual limit.

## 12. Field checklist

Use this list on a client morning that asks for a shareable sample. Tick the decision, then do the work.

- The purpose is named: fixture, parser exercise, labeling exercise, partner methods work, or another approved use.
- The history extract stays in the zone that may hold identifying fields.
- Identifying fields are classified before any export. Copies the export path would create are included.
- The export is minimized to the approved purpose.
- Labels, if the sample or the card uses them, follow the guideline in force and carry a version stamp.
- The sample rows are invented. History identifiers are absent. Real narrative sentences are absent.
- Fidelity is judged on the local card. The rare class the card requires is present. Bounds stay on the card.
- Utility is judged on the named task. A live tool is still judged on real rows, inside the allowed zone.
- Privacy is judged separately from resemblance. Membership inference is named as a residual limit.
- The scan runs before sharing. It refuses a planted marker and a history identifier. The classification note describes the gate that ran.
- A synthetic filename is recorded as a filename.
- The datasheet names purpose, composition, guideline version, withheld fields, recommended uses, and forbidden uses.
- Marker strings, identifying values, and real narratives stay out of prompts, tickets, repositories, and shared notes.
- A partner request for the real mix is refused as a reason to export the extract.

## 13. Artifact or evidence

The learner should be able to produce a sharing packet a privacy reviewer and an engineer can apply without the author.

### Classification and scan note

**Must contain.** Each identifying field, with its class and zone. The purpose of the export and the fields that purpose does not need. The scan that ran, what it refuses, and what it found, without pasting a marker string or a real narrative. What is not being exported. The residual privacy limit, including membership inference, named without an inference procedure.

**Must not claim.** A synthetic filename as a classification or as a privacy proof. Public-cloud de-identification when identifying fields would have to leave the private zone. A scan that the note cannot describe. A partner request for the real mix as a reason to export the history extract. A claim that the residual limit has vanished.

### Sample datasheet

**Must contain.** Purpose. Composition. Guideline version, if labels are present. Withheld fields. Recommended uses. Forbidden uses. The scan as a completed gate. The residual privacy limit.

**Must not claim.** That the sample is a board count, that it may reconstruct a person, that synthetic origin is a privacy proof, or that a folder name repairs a missing datasheet.

### Fidelity and utility record

**Must contain.** The named purpose. The card comparisons, with bounds left on the card. The fidelity, utility, and privacy findings. The decision: share, repair, or refuse.

**Must not claim.** A mix match as a privacy pass. A clean invention as a fidelity pass. A synthetic-only score as live readiness.

The professional bar is the catalog bar: evidence separated from claims; a decision with the refused options; named non-goals; a handover that does not need the author; and a source for every number, quote, and gate.

## 14. Course lookup

Open this topic when a morning uses the words synthetic, fidelity, utility, privacy of a sample, canary, scan, or datasheet.

| Day | Why this topic is on the map |
| --- | --- |
| Week 3 Day 01 | The morning that typically needs this topic. Data engineering, labels, and a synthetic sample sit together. Identity and documents sit beside them. Open this topic when the morning uses the idea. The day's files stay the lab. This topic stays a lookup. The day's answers stay in the day's files. |

Nearby mornings reuse the idea.

| Day | Why a reader may reopen this topic |
| --- | --- |
| Week 3 Day 02 | Adaptation work needs to know whether a training file copied real text, and whether identifying fields stayed in the private zone. |
| Week 3 Day 03 | Retrieval work needs to know whether an index stored identifying narratives. |
| Week 3 Day 04 | Evaluation work needs to know whether a score was computed on invented rows or on live rows. |
| Week 4 Day 01 | Privacy, deletion, and security work need every copy the export path created, and the residual limit a filename cannot close. |

The [course map](course-map.md) lists the topics each day typically needs. [T23](T23-annotation-labels.md) is the label floor. [T54](T54-privacy-deletion.md) is the privacy floor. [T21](T21-identity-resolution.md) and [T25](T25-documents-bilingual.md) sit on the same Week 3 Day 01 map and carry the identity and document jobs.

## 15. Review, transfer, and further reading

### Review

1. What is a synthetic sample, and how is it a different object from a history extract, a de-identified file, a test fixture, and a board count?
2. What do fidelity, utility, and privacy each test, and give one failure that each test can catch when the other two look acceptable?
3. Why is a synthetic filename a filename, and what evidence would a privacy reviewer still ask to see?
4. What does a fidelity card compare, and why do the bounds stay on the card?
5. What must a scan refuse before a sample is shared, and why does the scan run after the sample exists?
6. What is a course canary for, and why is a missing marker still a partial check?
7. Why does membership inference remain a residual question after a file is named synthetic?
8. Why can a unique-exact-match check show a catastrophic leak without certifying the sample private?
9. Why do label margins, if the card uses them, need the guideline in force?
10. What does classification decide, what does minimization decide, and why does a public-cloud synthesis offer fail when identifying fields would have to leave the zone?
11. What must a datasheet name, and which uses should it forbid?
12. Why does a deployed tool still need judgment on real rows, inside the allowed zone?

### Transfer prompt

Think of a claims queue, a permit register, a benefits portal, a spare-parts catalog, or a waiting-time dashboard in your own organization. Write the purpose a synthetic sample would serve. Name the identifying fields that would stay in the private zone. Name the three tests you would apply, and one way each test could fail. Write the scan refusals. Write the datasheet's forbidden uses. Name the residual privacy limit. Leave Al-Waha files closed. Paste no personal data. Paste no marker string.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail. Course laws stay fictional. NIST, HIPAA, GDPR, and Saudi pages are background. Nothing here is legal advice.

**Fidelity, utility, and privacy**

- Jordon, Szpruch, Houssiau, Bottarelli, Cherubin, Maple, Cohen, and Weller, *Synthetic Data — what, why and how?*, Royal Society survey, 2022. https://arxiv.org/abs/2205.03257

**Sharing models, synthetic adjectives, and residual disclosure risk**

- NIST SP 800-188, *De-Identifying Government Datasets: Techniques and Governance*, 2023. https://csrc.nist.gov/pubs/sp/800/188/final
- NIST SDNist synthetic data report tool. https://www.nist.gov/services-resources/software/sdnist-synthetic-data-report-tool

**Privacy limits of synthetic publishing**

- Stadler, Oprisanu, and Troncoso, *Synthetic Data – Anonymisation Groundhog Day*, USENIX Security 2022. https://www.usenix.org/conference/usenixsecurity22/presentation/stadler
- Shokri, Stronati, Song, and Shmatikov, membership inference against machine learning models, 2017. https://arxiv.org/abs/1610.05820

**Datasheets**

- Gebru, Morgenstern, Vecchione, Vaughan, Wallach, Daumé III, and Crawford, *Datasheets for Datasets*. https://cacm.acm.org/research/datasheets-for-datasets/

**Canaries, kept in their families**

- Carlini, Liu, Erlingsson, Kos, and Song, Secret Sharer, USENIX Security 2019. https://www.usenix.org/conference/usenixsecurity19/presentation/carlini
- Carlini et al., training-data extraction, USENIX Security 2021. https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting
- Thinkst canarytokens. https://help.canary.tools/hc/en-gb/articles/10905485310109-Canarytoken-Overview-and-Use-Cases

**Minimization and classification, as background**

- HHS de-identification. https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html
- HHS minimum necessary. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html
- ICO data minimisation. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/
- SDAIA PDPL overview. https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx

## 16. Instructor slide spine

Keep 8 to 14 lean slides. One idea each. Leave the topic as the after-class reference.

1. **The decision.** Build a sample when an approved purpose needs operational-looking rows and the real extract must stay in its zone.
2. **Three tests.** Fidelity, utility, and privacy. Each test stands on its own.
3. **Filename.** A synthetic filename is not a privacy proof.
4. **Scan before sharing.** Refuse a planted marker and a history identifier.
5. **Canaries.** Course canary: copy detector. Other families stay distinct. Marker strings stay unpublished.
6. **Residual limit.** Membership inference remains. Unique-exact-match can show a leak. It cannot certify privacy.
7. **Zone.** Identifying fields stay in the private zone. Classify, then minimize.
8. **Order of work.** Current labels, then sample, then scan, then datasheet.
9. **Eastquay.** A marked file is refused. A copied sentence fails privacy. Invented rows that pass the card and the scan may be considered.
10. **Live judgment.** A sample develops a parser. A deployed tool is judged on real rows, inside the allowed zone.
11. **Notes.** Classification and scan note. Datasheet. Fidelity and utility record.
12. **Lookup.** Week 3 Day 01. T23 for labels. T54 for privacy at high level.
