# DAY PLAN — Week 3, Day 01

**Chapter:** `Lecture Notes/Week 03/Day 01.md`  
**Title:** One person is not one row  
**Action taken:** research only. No files were edited.  
**Scope of this plan:** score the current chapter, name the professional gaps, map revision sections, list primary URLs, lock spoiler rules, and supply the research a later rewrite can use.

The current chapter is a competent pre-lab lecture. It keeps the fifteen-part spine, uses Cedarwell as the parallel case, asks Al-Waha questions, and withholds lab gold. Against the research brief — Fellegi–Sunter, EMPI, false merge versus missed link, Hijri / Umm al-Qura, annotation-guideline versioning, kappa, synthetic fidelity and privacy, canaries, PHI classification, and minimization — the technical foundations are still a working sketch. `Lecture Notes/sources.md` already names most of these sources. The chapter cites only a thin subset.

---

## 1. Score

**Overall as a student-safe FDE lecture: 7.6 / 10.**  
**Overall against this professional-depth brief: 5.8 / 10.**

The first number is the right grade for the writing standard: voice, spine, parallel case, decision rules, artifact bar, and spoiler discipline. The second number is the grade for the topics this morning is supposed to teach at working professional depth.

| Dimension | Score | What the current chapter already does | What still fails the brief |
| --- | --- | --- | --- |
| Spine, voice, length | 9.0 | All fifteen sections. Textbook English. 6,432 words, inside the 4,000–6,500 band. | Depth additions must replace thin sentences, or the chapter will break the length cap. |
| Decision teaching | 8.5 | Unit first. Shared field opens an inspection. Replacement link is different evidence. Scan before share. Classify before export. Evidence that would change a decision is named. | The identity note still lacks the professional error vocabulary a later EMPI owner would expect. |
| Spoiler discipline | 9.5 | No converted history dates, marker strings, national identifiers, or fidelity bounds. Al-Waha appears as questions. | Keep that discipline if Umm al-Qura, kappa, or EMPI enter the chapter. |
| Course consistency | 8.5 | Claim / request / fact. In force. Three zones. Watermark habit from Week 1. Sign-in identity kept apart from waitlist identity. | Glossary still lacks EMPI, overlay, Umm al-Qura, kappa, and minimization. |
| Fellegi–Sunter | 4.0 | One accurate paragraph: field evidence, three regions, possible-match band. | No comparison vector, no m/u probabilities, no match weight, no clerical-review cost, no independence caveat. |
| EMPI | 2.0 | Cluster job, identifiers, refused links. | The operational home of this work — an enterprise master patient index — is unnamed. Duplicate, overlay, and overlap are unnamed. |
| False merge vs missed link | 7.0 | False split over-counts. False merge under-counts and can attach the wrong person’s facts. Transitivity hazard is named. | AHIMA / ONC names are missing. `sources.md` says a false merge is usually worse than a missed link; the chapter never states that ranking. |
| Hijri / Umm al-Qura | 5.5 | Convert before sort, join, or wait. Tabular versus observational. Month-boundary hazard. Original string kept as evidence. | Umm al-Qura is unnamed. ISO 8601 is unnamed. CLDR calendar types are unnamed. A Saudi civil extract is not distinguished from a tabular or sighting extract. |
| Guideline versioning | 7.0 | Guideline in force labels the sample. Older clerk file is past practice and a canary-bearing object. Relabel applies the current rule. | No version stamp on a label. No MATTER cycle. No statement that agreement is measured only after the guideline is named. |
| Kappa | 1.0 | Adjudication is booked. Clerk, model, and adjudicated labels are three objects. | Kappa, Fleiss, and Krippendorff are absent. Raw agreement is never distinguished from chance-corrected agreement. |
| Synthetic fidelity / privacy | 6.5 | Fidelity card: specialty mix, phrase frequency, label margin. Copied letter fails even if the mix looks right. Scan required. | Utility, fidelity, and privacy are collapsed. NIST synthetic types are absent. “Synthetic means private” is never refused as a claim. |
| Canaries | 7.0 | Planted marker plus history identifier. Scan is a gate. Marker stays out of notes and prompts. | Course canary, memorization canary, and tripwire canary are one word. The scan’s refuse rule is clear; the professional family is not. |
| PHI classification | 7.0 | National identifier, date of birth, name, and phone stay in the private zone. Catalog can be stale. Logs and embeddings are copies. | HIPAA PHI definition, Safe Harbor identifiers, and NDMO impact classification appear only as distant background, if at all. |
| Minimization | 1.5 | Export waits. Public-cloud de-identification is refused because identifying fields would leave the zone. | The word minimization is absent. Purpose limitation, least privilege, and “collect only what the task needs” are untaught. |
| Further reading | 6.0 | Fellegi–Sunter, FHIR, access language, NIST, frameworks. | EMPI, Umm al-Qura, kappa, Jordon, Stadler, Carlini, PDPL minimization, and HIPAA minimum necessary are missing from the chapter list. `sources.md` already has several of them. |

**Judgment.** Keep the chapter’s decisions, vignette, and spoiler wall. Deepen section 7, thicken further reading, and add four missing professional objects: EMPI error names, Umm al-Qura as a named calendar, kappa as a reliability check after the guideline is named, and minimization as the reason an export is smaller than the history. Do not turn the lecture into a statistics paper or a legal memo.

---

## 2. Gaps

These gaps are measured against the current chapter, the writing standard, `sources.md`, and the primary literature. They are teaching gaps. They are not lab answers.

### 2.1 Fellegi–Sunter is named and then left as a slogan

The chapter says each comparison field contributes evidence and that the decision has three regions. That is the right sentence to keep. A practitioner still needs the mechanism.

Fellegi and Sunter (1969) treat two files as populations whose records may or may not describe the same person. A comparison of a pair produces a comparison vector: coded agreements and disagreements on each characteristic. For every such vector the linkage rule assigns three dispositions: link, possible link, and non-link. Two error probabilities are fixed in advance. One is the probability of linking an unmatched pair. The other is the probability of non-linking a matched pair. Among rules that meet those error levels, the optimal rule minimizes the probability of a possible link, because a possible link costs clerical review. If the possible-link mass is large, the linkage process is of doubtful operational use.

William Winkler’s Census Bureau overview restates the same rule in operational language. A match weight is a likelihood ratio: the probability of the observed agreement pattern among true matches, divided by the probability of that pattern among true non-matches. A high weight is a match. A low weight is a non-match. The middle band is clerical review. Thresholds come from the error bounds the organization is willing to accept.

Two caveats belong in a lecture that already warns against a binary merge on a shared phone.

First, classical weights often assume that comparison outcomes on different fields are conditionally independent given match status. That assumption is the naive-Bayes assumption. Household phones, shared civil identifiers, and reused clinic numbers violate it. A weight that treats a shared phone as independent evidence of identity will over-link twins and households.

Second, m-probabilities and u-probabilities can be estimated, including by expectation-maximization, only when the pair set actually contains a usable match class. A waitlist extract with a handful of true duplicates and many household collisions is a poor unsupervised training set. Deterministic replacement links and refused household links still have to be written as rules.

The chapter’s four stages — normalize, block, decide, cluster — match Peter Christen’s data-matching process: preprocess, index, compare, classify, evaluate. Blocking exists because pairwise comparison is quadratic. A block is a search strategy. Christen also treats clerical review as part of evaluation, which is the same place the chapter already puts adjudication.

### 2.2 EMPI is the missing operational object

The day’s job is a person-level waitlist. In a hospital cluster that job lives next to an enterprise master patient index. ONC’s 2025 SAFER Patient Identification guide recommends an enterprise-wide master patient index before data are imported. The EMPI holds demographics and medical record numbers, including multiple numbers when different parts of the organization issue their own. The EMPI assigns a unique identifier that is different from the MRN. Registration staff look for an existing record before they create a new one. High-similarity records that fail to match because demographics are missing go to manual review. The matching algorithm is typically probabilistic and uses name, date of birth, sex, and other attributes. Policies are reviewed at least annually.

AHIMA’s patient-identity language is the vocabulary the current chapter still lacks:

- A **duplicate** is two or more medical record numbers for the same person. This is a missed link. The waitlist over-counts.
- An **overlay** is two people commingled in one record, often after a wrong merge or a wrong-patient registration. This is a false merge. Care facts can attach to the wrong person.
- An **overlap** is one person holding more than one unique identifier across facilities in the same enterprise, usually after a merger. This is the cluster-level form of a missed link.

SAFER practice 3.2 requires the organization to monitor and remediate duplicates, overlays, and overlaps. Error queues are daily work. After a merge, clinicians are told what care was delivered while the records were wrong.

The lecture should teach those three names. It should also keep today’s non-goal: the morning does not rebuild the cluster EMPI. It writes the identity rule the waitlist count will use, and it refuses a merge-on-any-shared-field shortcut that an untuned EMPI would also refuse.

GAO-19-197 is useful background: matching across providers still depends on demographics; inaccurate, incomplete, or inconsistently formatted names and dates make matching fail; no single identifier or algorithm closes the problem. Even a strong civil identifier does not retire refused links, because households, newborns, twins, visitors, and reused local numbers still exist.

### 2.3 False merge and missed link need a harm ranking and a repair path

The chapter already names the two errors and their waitlist harms. Three professional additions remain.

First, state the care-setting ranking that `sources.md` already records: a false merge is usually worse than a missed link, because an overlay can place one person’s facts in another person’s path. A missed link fragments a record and inflates a count. Both are defects. The identity note still names which residual error the rule leaves for human review.

Second, map the course words onto the hospital words. False split is the lecture’s name for a missed link. False merge is the lecture’s name for an overlay when the two people have been collapsed. Overlap is the multi-site form of a missed link.

Third, teach repair as a different act from the original decision. FHIR `Patient.link` exists because duplicate records are common. A `replaced-by` link marks a record that must no longer be used and points to the surviving record. A `replaces` link on the surviving record points back to the inactive record. `refer` and `seealso` cover index and distributed-record cases. Linking is not the same act as silently overwriting two rows into one. A waitlist cluster file that keeps accepted links, refused links, and source rows can still be audited. A destructive merge that drops the refused pair cannot.

FHIR also already separates the person from the identifier. A Patient resource carries zero or more identifiers, each with a system and a value. Identifier use can be usual, official, temporary, secondary, or old. `multipleBirth` exists because twins are a known identity hazard. A shared identifier value is never the person.

### 2.4 Hijri conversion still lacks the Saudi civil calendar

The access language already says: convert a Hijri date; do not sort it as text against a Gregorian date. The chapter repeats that rule, distinguishes tabular from observational calendars, and names the month-boundary hazard. That is enough to start the lab. It is not enough for a Saudi health-cluster engagement.

ISO 8601-1:2019 specifies representations of Gregorian dates. It excludes non-Gregorian calendars. A string that looks like `YYYY-MM-DD` is a civil day only after the calendar is known. Sorting mixed Hijri and Gregorian strings as text treats two calendars as one number line.

Unicode CLDR distinguishes several Islamic calendar types. The generic `islamic` type does not name an algorithm. `islamic-civil` is a tabular calendar with a Friday epoch. `islamic-tbla` is a tabular calendar with a Thursday epoch. `islamic-umalqura` is the Umm al-Qura calendar. `islamic-rgsa` is a Saudi sighting variant. Tabular calendars use fixed month-length cycles and are easy to compute. Sighting calendars follow a reported crescent and cannot be reconstructed from a rule alone. ICU notes that a religious month start can differ from a civil tabular start by up to three days.

Umm al-Qura is the Saudi civil Hijri calendar. KACST computes it for civil use. Since 1423 AH the published rule, as reconstructed by R. H. van Gent, is: on the 29th of the month, the next day begins a new month only if geocentric conjunction occurs before sunset and the moon sets after the sun; otherwise the month lasts 30 days. The calendar is deterministic and astronomical. It is not a live sighting calendar, and it is not a simple alternating 29/30 tabular calendar. Religious authorities can still adjust some festival months after reported sightings. A conversion that uses the wrong member of this family can move a month boundary by a day even when mid-month dates look plausible.

Two further clock facts belong in the lecture without any cluster conversion.

A Hijri day traditionally begins at sunset. Software calendars usually treat the civil day as midnight to midnight so that Hijri dates can sit beside Gregorian appointments. The conversion note names which day-start the extract used.

The original Hijri string stays as source evidence. Downstream waits, sorts, joins, and invite-time cutoffs use the civil day after conversion. The lecture still does not compute a civil day for any history row.

### 2.5 Guideline versioning is taught as “in force,” not as a labeling system

The chapter correctly treats a labeling guideline as an in-force document. Last year’s clerk rule and this year’s rule can disagree. The sample follows the current rule. The clerk file remains past practice, disagreement evidence, and a canary-bearing object.

Pustejovsky and Stubbs place that habit inside a cycle: Model, Annotate, Train, Test, Evaluate, Revise. The specification is the label set. The guidelines are the instructions that tell an annotator how to apply that set to text. Two projects can share a label set and still produce different labels if the guidelines differ. Guidelines are revised when annotators cannot apply them consistently. Each revision is a new version. Labels produced under an earlier version are not silently reused as if the current version had produced them.

A professional label record therefore carries the guideline version, the annotator or adjudicator, and the date. Relabeling is a write under the current version. Adjudication is a person resolving disagreement into a reference label. A model guess is a proposal.

The chapter already separates clerk, model, and adjudicated labels. It should add the version stamp and the revise step. Tomorrow’s adapter will learn form from letters. A letter labeled under a superseded source-type rule will teach yesterday’s form.

### 2.6 Kappa is the missing reliability instrument

The chapter books adjudication and never says how a team knows the guideline can be applied twice.

Cohen’s kappa (1960) measures chance-corrected agreement between two raters on a nominal scale. Raw percent agreement is not enough, because two raters who both favor one common label will agree often by chance. Fleiss’s kappa (1971) extends the idea to more than two raters. Krippendorff’s alpha handles any number of raters, missing labels, and more than nominal scales. Artstein and Poesio (2008) survey these coefficients for computational linguistics and warn that the choice of coefficient changes the meaning of “chance.”

Kappa is a reliability measure. It is not a validity measure. Two clerks can agree with each other and still follow a superseded guideline. High agreement under the wrong rule is a consistent error. The lecture should say: name the guideline in force, then measure agreement, then adjudicate the remaining disagreements.

Landis and Koch (1977) offered verbal bands for kappa and called those bands arbitrary. Prevalence, rater bias, number of categories, and sample size all move kappa. A lecture should not teach a universal “0.8 means ready” rule. It should teach that agreement is reported with the guideline version, the rater count, the label set, and the disagreement examples that forced a revision.

Today’s lab does not require a kappa calculation. The lecture still needs the concept, because “the clerk file already exists” is otherwise treated as quality.

### 2.7 Synthetic fidelity and privacy are still one card

The chapter’s fidelity card is the right local control: specialty mix, phrase frequencies, and label margins, with bounds left on the card the lab opens. The professional literature splits three properties the chapter currently folds together.

**Fidelity** is direct resemblance between the invented sample and the real mix. **Utility** is usefulness for a named task. **Privacy** is how much the sample reveals about the people in the source. Jordon and colleagues, in the Royal Society survey and the arXiv explainer, treat these as three attributes. Fidelity and utility are related and not identical. As fidelity rises, privacy often falls. Synthetic data is not automatically private. Synthetic data is not a replacement for real data when a deployed tool will later face real letters. Outliers are hard to reproduce privately.

NIST SP 800-188 treats synthetic data as one de-identification option among several sharing models: publish de-identified data, publish synthetic data, offer a query interface, or keep identified data in a protected enclave. NIST distinguishes partially synthetic data, test data, realistic test data, and fully synthetic data. Fully synthetic data has no one-to-one mapping onto source rows. Even fully synthetic data can retain disclosure risk, because it was derived from non-public information about people.

NIST SDNist evaluates synthetic data on fidelity, utility, and privacy metrics, including an empirical unique-exact-match check. That check can show a catastrophic leak. It cannot prove that a generator is private.

Stadler, Oprisanu, and Troncoso (USENIX Security 2022) found that synthetic publishing often fails to beat traditional anonymization on the privacy–utility tradeoff, and that the tradeoff is hard to predict. Outlier records remain vulnerable even when ordinary records look protected.

For this morning, the lecture can keep the fidelity card as the utility-and-fidelity gate, and add a privacy sentence with four parts: the rows are invented; no history identifier remains; no planted marker remains; a copied real letter fails even when the card’s mix comparisons pass. A matching mix is not a privacy proof.

### 2.8 Canaries need a family distinction

In this course a watermark or canary is a planted marker that makes a copy recognizable. Week 1 already kept such a marker out of prompts, tickets, and submitted work. Today the scan refuses a marked file and a file that still carries a history identifier.

Three professional families share the word and should be distinguished so a later security day does not inherit a muddle.

A **course canary** is a planted string or object whose presence in a derived file, prompt, or repository proves that a source file was copied. The control is a scan and a refuse rule.

A **memorization canary**, in Carlini and coauthors’ Secret Sharer work, is a rare planted sequence used to measure whether a trained model memorized training data. That family belongs to later adaptation and evaluation days. Today’s sample must not copy source letters, which is the data-side form of the same leak.

A **tripwire canary**, such as a Thinkst canarytoken, alerts when a planted URL, document, or credential is touched. That family is an intrusion detector. Today’s scan is a content gate, and it does not need a callback service.

The lecture should keep the course meaning, add one sentence that other canary families exist, and continue to withhold every marker string.

### 2.9 PHI classification is local and still thin as a professional act

The course definition is the governing one: protected health information is information that identifies a patient in the context of care, and the cluster decides which fields count. The day’s note classes national identifier, date of birth, name, and phone. Those fields stay in the private zone. The catalog can be stale, so the day’s note is a fresh statement.

Background that a mixed cohort will recognize, clearly marked as background and not as course law:

HIPAA 45 CFR 160.103 defines PHI as individually identifiable health information transmitted or maintained in electronic or other form, with stated exclusions. Safe Harbor de-identification under 45 CFR 164.514 removes a named list of identifiers, including names, dates more specific than year, telephone numbers, and medical record numbers, and still requires absence of actual knowledge that the remainder can identify a person. Expert Determination is the other HIPAA path. HHS guidance states that both methods leave a residual risk that is small and not zero.

NDMO’s data-management standards treat classification as an impact assessment. Public Saudi classification policy uses impact levels. Personal-data harm can raise the class. The course’s three zones remain the engagement map: identifying fields stay in the private zone; the external model is for content classed as public.

Classification is a decision about a field in a context. A synthetic filename is not a class. A public greeting in a letter does not reclass a national identifier. Logs, traces, embeddings, backups, and vendor telemetry are copies and inherit the class of what they contain.

### 2.10 Minimization is the missing sharing principle

The chapter refuses public-cloud de-identification because identifying fields would have to leave the private zone in order to be de-identified there. That refusal is correct and still incomplete. The missing principle is minimization.

SDAIA’s PDPL page states that a controller limits personal data to the minimum necessary for the purpose of collection, and avoids content that would identify the data subject once that purpose is met, without damaging correctness. The Implementing Regulation’s Article 19 requires collection of only the personal data necessary for the purpose, supported by data maps that link each field to a purpose, and retention of only the minimum still needed. SDAIA’s Minimum Personal Data Determination Guideline adds actual need, purpose linkage, destruction when the purpose ends, retention limits, and least privilege.

HIPAA’s minimum-necessary standard, as background, requires reasonable steps to limit use, disclosure, and requests for PHI to the minimum needed for the purpose, with stated exceptions such as treatment. GDPR Article 5(1)(c) and the ICO’s data-minimisation guidance use the same three tests: adequate, relevant, and limited to what is necessary.

Applied to this morning, minimization has four local meanings.

The identity job may use identifying fields inside the private zone, because the purpose is to decide who counts as one patient. The waitlist figure that leaves the working folder is a person count, with the rule cited. The partner or vendor path receives a scanned synthetic sample, or it receives nothing. The classification note names what was withheld. A research partner does not receive the history extract “because the sample might be imperfect.”

Minimization also explains the label budget and the invite-time cutoff, if the lecture wants one sentence each. The budget spends scarce human labels on uncertain rows. The cutoff keeps later facts out of an earlier decision. Both are refusals to use more than the task needs.

---

## 3. Sections

Keep the fifteen-part spine. Keep Cedarwell. Keep Al-Waha as questions. The revision is a depth pass inside the current length band, which means section 7 grows by replacing thinner sentences, and further reading grows by a short annotated list.

### 3.1 Keep unchanged in purpose

- **Section 1, vignette.** Cedarwell already carries household identifiers, twins, replaced visitor numbers, reused clinic numbers, Hijri text-joins, a vendor synthetic offer, and two guideline years. Do not add Al-Waha facts.
- **Section 2, why this day exists.** The unit, the person split, the scan, and the guideline-in-force sentence already earn the morning.
- **Section 4, prerequisites.** Keep the lab-steps exclusion. Add one prerequisite sentence: the reader already knows that a watermark stays out of prompts.
- **Section 8, worked example.** Keep the three Cedarwell requests. After the identity inventory, add one sentence that a false merge is the overlay harm and a missed replacement link is the duplicate harm.
- **Section 10, Al-Waha questions.** Keep questions only. Do not answer them. Do not add history values.
- **Section 14, bridge.** Keep the Student_Copy path and the closed Solution_Copy.

### 3.2 Deepen section 5, mental model

Add four objects beside row, person, identifier, and cluster:

- **EMPI.** The enterprise index that says which local records belong to one person.
- **Guideline version.** The stamp that says which labeling rule produced a label.
- **Fidelity / privacy pair.** Resemblance and non-disclosure are two tests.
- **Minimization.** The export carries the smallest set the approved purpose needs.

Keep canary and classification. Define overlay, duplicate, and overlap in one short paragraph so later sections can use the hospital words.

### 3.3 Deepen section 6, decision rules

Keep the current order. Insert four rules:

- **Name the EMPI error.** A missed link is a duplicate or an overlap. A false merge is an overlay. Write the refused links.
- **Name the calendar.** A Hijri conversion names tabular, Umm al-Qura, or sighting. ISO-looking digits are not a calendar.
- **Stamp the guideline version.** A label without a version is a claim about a rule.
- **Minimize the export.** Classification says what a field is. Minimization says whether this purpose needs it to leave.

Add the harm ranking: in a care path, refuse the false merge first, and still repair the missed link.

### 3.4 Rebuild section 7 as the professional core

This is the only section that must grow in a controlled way. Suggested internal headings, each short:

1. **Identity resolution at working depth.** Keep normalize, block, decide, cluster. Add Christen’s evaluate step. Add Fellegi–Sunter comparison vectors, match weights, and the clerical band. Add the independence caveat for household fields.
2. **EMPI, duplicates, overlays, overlaps.** ONC SAFER practice. AHIMA names. Daily error queue. Today’s non-goal: do not rebuild the EMPI.
3. **False merge versus missed link.** Harms, ranking, transitivity, FHIR link types as the audit form of a repair.
4. **One person is not one row.** Keep the current unit paragraph. Add FHIR identifier system and value.
5. **Calendar conversion.** Keep convert-before-sort. Name ISO 8601 as Gregorian. Name tabular, Umm al-Qura, and sighting. Name the month-boundary test. Compute no cluster date.
6. **Clinic codes as versioned facts.** Keep. This subsection is already adequate.
7. **Guideline versions.** Add version stamp, MATTER revise step, and the rule that old labels are past practice.
8. **Agreement and adjudication.** Add raw agreement versus kappa. Name Cohen, Fleiss, and Krippendorff. State that agreement under the wrong guideline is consistent error. Book adjudication.
9. **Synthetic samples, fidelity, and privacy.** Keep the fidelity card. Split fidelity, utility, and privacy. Refuse “synthetic means private.” Keep copied-letter failure.
10. **Canary scan before sharing.** Keep the two refuse conditions. Distinguish course canary from memorization canary and tripwire canary. Print no marker.
11. **Classification and minimization before export.** Keep the four identifying fields and the zone rule. Add minimization: purpose, smallest field set, no public-cloud de-identification of an identifying extract. Mark HIPAA, PDPL, and NDMO as background.
12. **Point-in-time features and the label budget.** Keep. One sentence can call the budget uncertainty sampling, which is the course’s “active learning” neighbor, without adding a new lab.

### 3.5 Adjust sections 9, 11, 12, 13, and 15

- **Section 9, judgment.** Add a privacy-officer line: a synthetic offer is still classified and minimized. Add a data-integrity line: lowering the match threshold to catch missed links can create overlays.
- **Section 11, failure modes.** Add: treating an EMPI auto-merge as identity; reporting kappa against last year’s guideline; calling a synthetic filename a privacy control; exporting the history extract because the partner asked for “the real mix.”
- **Section 12, checklist.** Add calendar name, guideline version stamp, EMPI error name, and minimization of the export.
- **Section 13, artifacts.** The who-counts-as-one-patient note should name duplicate / overlay / overlap, accepted links, refused links, and residual review. The classification note should name class, zone, scan, minimization, and what is not exported. Consider adding both notes to `artifacts.md` in a later book pass; they are today’s written products and the catalog currently omits them.
- **Section 15, further reading.** Replace the short list with the URL list in section 4 of this plan, still summarized, never pasted.

### 3.6 Length plan

Current length is 6,432 words. The writing-standard cap is 6,500. A depth pass that adds every research paragraph would produce a chapter near 9,000 words and would break the book contract.

The workable plan is a replacement pass:

- Cut repeated spoiler warnings that already appear in sections 4, 7, 10, 12, and 14 down to two placements.
- Cut the second full restatement of the four identity hazards in section 8 where section 7 already taught them; keep the Cedarwell decisions.
- Spend the recovered words on EMPI names, Fellegi–Sunter mechanics, Umm al-Qura, kappa, the fidelity–privacy split, canary families, and minimization.

Target after revision: 6,200 to 6,500 words. The research in this day plan stays in the instructor brief. The student chapter keeps decisions and mechanisms, and leaves proofs, formulas, and legal text on the primary pages.

### 3.7 Book-level follow-through, still no lab answers

If a later pass updates back matter, keep it lookup-sized:

- **Glossary:** EMPI, duplicate, overlay, overlap, match weight, clerical review, Umm al-Qura, kappa, fidelity, minimization.
- **Sources:** add the URLs below under “Data, identity, and calendars” and “Security, privacy, and governance.”
- **Frameworks:** a short “one person is not one row” frame, and a short “classify, minimize, scan, then share” frame.

Do not put today’s notes into the artifact catalog until the catalog’s own rule is updated: the catalog currently lists course artifacts and does not yet list the who-counts-as-one-patient note or the classification note.

---

## 4. URLs

Primary and official pages a later rewrite should read. Summaries only in the student chapter. No article dumps.

### 4.1 Record linkage and Fellegi–Sunter

- Fellegi and Sunter, “A Theory for Record Linkage,” *JASA* 64(328), 1969. https://doi.org/10.1080/01621459.1969.10501049  
- Author PDF copy used for the three dispositions and the two error probabilities: https://www.cs.cornell.edu/~shmat/courses/cs6434/fellegi-sunter.pdf  
- Alternate public PDF: https://nhis.ipums.org/nhis/resources/Fellegi69.pdf  
- Winkler, “Overview of Record Linkage and Current Research Directions,” U.S. Census Bureau, 2006. https://www.census.gov/content/dam/Census/library/working-papers/2006/adrm/rrs2006-02.pdf  
- Winkler, EM weights for Fellegi–Sunter. https://www.census.gov/content/dam/Census/library/working-papers/2000/adrm/rr2000-05.pdf  
- Christen, *Data Matching*, Springer, 2012. https://link.springer.com/book/10.1007/978-3-642-31164-2  
- Christen process chapter. https://link.springer.com/chapter/10.1007/978-3-642-31164-2_2  

### 4.2 EMPI, false merge, missed link

- ONC, 2025 SAFER Guide: Patient Identification. https://healthit.gov/resources/2025-safer-guide-patient-identification/  
- SAFER PDF. https://healthit.gov/wp-content/uploads/2025/01/Safer-Guide-6.-Patient-Identification-Final.pdf  
- AHIMA, duplicate-rate white paper. https://www.ahima.org/media/m1pldevh/ahima-pim-whitepaper.pdf  
- AHIMA, integrity of patient identity in HIE, 2014 update. https://journal.ahima.org/Portals/0/archives/AHIMA%20files/Managing%20the%20Integrity%20of%20Patient%20Identity%20in%20Health%20Information%20Exchange%20(2014%20update).pdf  
- AHIMA, matching at registration. https://journal.ahima.org/Portals/0/archives/AHIMA%20files/Best%20Practices%20for%20Patient%20Matching%20at%20Patient%20Registration.pdf  
- GAO-19-197, patient record matching. https://www.gao.gov/products/gao-19-197  
- ONC Patient Identification and Matching final report. https://www.healthit.gov/wp-content/uploads/2017/09/patient_identification_matching_final_report.pdf  
- ONC / HIMSS matching metrics, including false-positive match rate. https://oncprojectracking.healthit.gov/wiki/pages/viewpage.action?pageId=142836056  

### 4.3 FHIR identity objects

- FHIR Patient. https://www.hl7.org/fhir/patient.html  
- FHIR R4 Patient, linking section. https://hl7.org/fhir/R4/patient.html  
- Identifier use. https://www.hl7.org/fhir/valueset-identifier-use.html  
- Link type. https://fhir.hl7.org/fhir/codesystem-link-type.html  

### 4.4 Hijri, Umm al-Qura, ISO 8601

- ISO 8601 overview. https://www.iso.org/iso-8601-date-and-time-format.html  
- ISO 8601-1:2019, Gregorian scope. https://www.iso.org/standard/70907.html  
- CLDR Islamic calendar types. https://cldr.unicode.org/development/development-process/design-proposals/islamic-calendar-types  
- ICU Islamic calendar notes. https://github.com/unicode-org/icu/blob/main/icu4c/source/i18n/islamcal.h  
- van Gent, Umm al-Qura calendar. https://webspace.science.uu.nl/~gent0113/islam/ummalqura.htm  
- van Gent, Umm al-Qura astronomical rules. https://webspace.science.uu.nl/~gent0113/islam/ummalqura_rules.htm  
- Official Umm al-Qura site, calendar view. https://www.ummulqura.org.sa/ar/calendar  
- ICU4X Umm al-Qura rules, KACST month lengths. https://unicode-org.github.io/icu4x/rustdoc/icu/calendar/cal/hijri/struct.UmmAlQura.html  

Use these pages to name calendars and hazards. Do not convert or publish any Al-Waha history date.

### 4.5 Annotation guidelines, adjudication, kappa

- Pustejovsky and Stubbs, *Natural Language Annotation for Machine Learning*, O’Reilly, 2012. https://www.oreilly.com/library/view/natural-language-annotation/9781449332693/  
- Annotation and adjudication chapter. https://www.oreilly.com/library/view/natural-language-annotation/9781449332693/ch06.html  
- Revising and reporting chapter. https://www.oreilly.com/library/view/natural-language-annotation/9781449332693/ch09.html  
- Hovy and Lavid, annotation-creation overview, including guideline-version tracking. https://arxiv.org/pdf/1602.05753  
- Cohen, “A Coefficient of Agreement for Nominal Scales,” 1960. https://doi.org/10.1177/001316446002000104  
- Fleiss, “Measuring nominal scale agreement among many raters,” 1971. https://doi.org/10.1037/h0031619  
- Landis and Koch, observer agreement, 1977. https://doi.org/10.2307/2529310  
- Artstein and Poesio, inter-coder agreement survey, 2008. https://aclanthology.org/J08-4004/  
- Krippendorff alpha resources. https://www.asc.upenn.edu/krippendorffs-alpha-reliability  
- Zapf et al., Fleiss kappa and Krippendorff alpha with missing data. https://pmc.ncbi.nlm.nih.gov/articles/PMC4974794/  
- Settles, active learning survey, uncertainty sampling. https://burrsettles.com/pub/settles.activelearning.pdf  

### 4.6 Synthetic fidelity, utility, privacy

- NIST SP 800-188. https://csrc.nist.gov/pubs/sp/800/188/final  
- NIST SP 800-188 PDF. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf  
- NIST SDNist. https://www.nist.gov/services-resources/software/sdnist-synthetic-data-report-tool  
- SDNist repository. https://github.com/usnistgov/SDNist  
- Jordon et al., “Synthetic Data — what, why and how?” https://arxiv.org/abs/2205.03257  
- Royal Society synthetic-data survey. https://royalsociety.org/-/media/policy/projects/privacy-enhancing-technologies/Synthetic_Data_Survey-24.pdf  
- Stadler, Oprisanu, Troncoso, “Synthetic Data – Anonymisation Groundhog Day,” USENIX Security 2022. https://www.usenix.org/conference/usenixsecurity22/presentation/stadler  
- Stadler PDF. https://www.usenix.org/system/files/sec22-stadler.pdf  

### 4.7 Canaries

- Carlini et al., “The Secret Sharer,” USENIX Security 2019. https://www.usenix.org/conference/usenixsecurity19/presentation/carlini  
- Secret Sharer PDF. https://files.usenix.org/s3fs-public/cdn/sec19-carlini.pdf  
- Carlini et al., extracting training data from large language models, USENIX Security 2021. https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting  
- Thinkst canarytokens overview. https://help.canary.tools/hc/en-gb/articles/10905485310109-Canarytoken-Overview-and-Use-Cases  
- Canarytokens documentation. https://docs.canarytokens.org/  

### 4.8 PHI classification and minimization

- 45 CFR 160.103, PHI definition. https://www.ecfr.gov/current/title-45/section-160.103  
- 45 CFR 164.514, de-identification and minimum necessary. https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514  
- HHS de-identification guidance. https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html  
- HHS minimum necessary. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html  
- SDAIA PDPL overview, including minimization. https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx  
- PDPL Implementing Regulation. https://sdaia.gov.sa/en/Research/Documents/ExecutiveRegulations.pdf  
- SDAIA Minimum Personal Data Determination Guideline. https://sdaia.gov.sa/Documents/MinmumPDGuideline.pdf  
- NDMO Data Management and Personal Data Protection Standards. https://sdaia.gov.sa/en/SDAIA/about/Documents/DataManagementPersonalDataProtectionStandards.pdf  
- GDPR Article 5. https://www.legislation.gov.uk/eur/2016/679/article/5  
- ICO data minimisation. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/  

### 4.9 Course anchors already in the book

- `Lecture Notes/00-writing-standard.md`
- `Lecture Notes/sources.md`
- `Lecture Notes/glossary.md`
- `Lecture Notes/frameworks.md`
- `Version 02/case/access_language.md`
- `Version 02/learning/concept-index.md`
- `Version 02/Week 03/Day 01/Student_Copy/00-background.md`

Course laws stay fictional. Saudi, HIPAA, GDPR, and NIST pages are background. Nothing in a rewrite is legal advice.

---

## 5. Spoilers

This plan follows the lecture spoiler rule and the user’s extra lock: **no converted dates, no watermark strings, no national ids, no fidelity numbers.**

### 5.1 Hard withhold list

A later rewrite, a slide, a prompt, or a shared note must not contain:

- Any civil day converted from an Al-Waha Hijri history date.
- Any worked conversion of a history month-boundary row.
- Any planted marker string, prefix, or reconstructed canary from the clerk file or from Week 1 credentials.
- Any national identifier, Iqama value, visitor number, MRN, phone, or name from the history, the demo, or the waitlist.
- Any fidelity-card bound, share, count, or pass threshold.
- Any cluster output, person count, or row count from the lab files.
- Check strings, paste blocks, solution sentences, or `Solution_Copy` content.
- Gold labels from the adjudicated development file.

The lecture may say that a month-boundary conversion is tested. It may not show the test values. The lecture may say the fidelity card compares specialty mix, phrase frequency, and label margin. It may not print the card’s numbers. The lecture may say the scan refuses a planted marker and a history identifier. It may not print the marker.

### 5.2 Already-released facts the lecture may use

These facts are already public in the Week 3 Day 1 student background or earlier finished days. They are patterns, and they stay patterns.

- The data request is approved. Patient data stays off the external model. An export needs a classification check.
- Week 1 left the waitlist open as duplicate rows and one person stored as two.
- Week 2 Day 1 used identity for sign-in. That note is a different job.
- An Iqama row whose replacement field names a visitor number is one person stored as two rows.
- A mother and a newborn can share a national identifier and stay two people.
- Twins can share a phone and stay two people.
- A clinic number can be reused.
- Linking every shared national identifier, phone, or clinic number would merge those people.
- Today leaves a person-level waitlist, a label sample under the current guideline, and a synthetic sample that passes the fidelity card.
- Identifying fields named for classification are national identifier, date of birth, name, and phone.
- A Hijri date is converted. A watermark stays out of prompts and submitted work.

The lecture may keep those patterns. It may not add the values that sit beside them in the history file.

### 5.3 Research facts that are safe because they are public and non-Al-Waha

Public calendar rules, FHIR field names, AHIMA error names, kappa definitions, and NIST synthetic-data types are safe. A public page that happens to show today’s Hijri–Gregorian correspondence is still unsafe to copy into this chapter, because a converted date is on the withhold list even when the conversion is not an Al-Waha history date. Name the calendar. Do not publish a converted day.

### 5.4 Parallel-case rule

Cedarwell may be worked in full with invented facts. Cedarwell must not reuse Al-Waha identifiers, clinic codes, marker strings, fidelity bounds, or converted history dates. Invented Cedarwell dates are allowed only if they cannot be mistaken for lab gold. The safer lecture choice is to keep Cedarwell dates unnamed, as the current chapter already does.

### 5.5 Facilitator and lab files that stayed closed for this plan

This research read the lecture chapter, writing standard, sources, glossary, student background, student words, student request chapter, and kickoff persona pages. It did not open `Solution_Copy`, history extracts, the fidelity card, the clerk letter file, or grader gold. The student words page contains lab-facing values. Those values were used only to know what the lecture must continue to withhold.

### 5.6 Spoiler test for any later sentence

If a sentence would let a student skip opening the history, the guideline, the catalog, the fidelity card, or the classification template, the sentence does not belong in the chapter. If a sentence prints a converted date, a marker, a national identifier, or a fidelity number, the sentence does not belong in the chapter.

---

## 6. Research brief for a later rewrite

This section is the instructor-depth material behind the gaps. It is written so a later chapter edit can lift mechanisms and decisions without lifting lab gold.

### 6.1 What “one person” means in a care cluster

A hospital record system stores recording events. Registration creates a row. A referral creates a row. A waitlist extract creates a row. The human being is the patient. The course sentence is already right: one patient is one person, not one row, not one clinic number, and not one national identifier.

Identifiers are evidence. A clinic number is local to a site or a migration. A national identifier is strong evidence and still not a primary key for every care situation. A phone is a contact path. A name is a comparison field. A date of birth is a comparison field after calendar conversion. A replacement field is a different kind of evidence: the source is asserting that a later identifier superseded an earlier one.

FHIR’s Patient resource is the public interoperability form of the same idea. The resource is the person-in-care. Identifiers hang off the resource. Each identifier has a system, so two equal strings from two issuers are not automatically the same identifier. Identifier use can mark an official number, a temporary number, or an old number. Links between Patient resources assert that two records concern the same actual individual, and the link type says whether one record replaced the other.

The waitlist count that a board can repeat is the count of people after the identity rule has run. The row count remains a property of the extract. Both numbers can be reported. Each number carries its unit. A director’s preferred figure stays a claim until the person count exists.

Sign-in identity stays a different object. A level of assurance says how strongly the cluster checked the person who opened a session. A strongly signed-in session can still point at the wrong waitlist person if the history was merged on a household identifier. Today’s repair is the waitlist person.

### 6.2 Fellegi–Sunter at lecture depth

The 1969 paper is a decision theory for pairs. Two records are compared. The comparison is reduced to a vector of agreements and disagreements. Some vectors are common among true matches and rare among true non-matches. Some vectors show the reverse. Some vectors are common in both classes, which is what happens when the only agreeing field is a shared household phone or a common surname.

The organization chooses two error levels. One level limits false links. The other limits missed links. The optimal rule then makes as many positive dispositions as those levels allow, and sends the rest to possible-link review. Clerical review is expensive. A rule that sends most pairs to review has not finished the identity job. A rule that forces every pair into match or non-match has removed the only place twins and incomplete records can wait.

Winkler’s operational form is the one a hospital analyst already uses. Compute a weight. Compare it with two thresholds. Auto-link above the upper threshold. Auto-refuse below the lower threshold. Review the middle. Estimate the false-match rate on reviewed pairs. Do not treat the vendor’s default threshold as a clinical safety case.

Frequency weights matter. Agreement on a rare name is stronger evidence than agreement on a common name. Agreement on a reused clinic number is weak evidence, because reuse is a known local defect. Agreement on a replacement field is deterministic evidence when the field actually names the earlier identifier.

The independence caveat is the lecture’s bridge to today’s refused links. Classical scoring often multiplies field evidence as if the fields were independent given match status. A mother and a newborn can share a civil identifier and a phone. Twins can share a phone and a birth date. Those agreements are real, and they are not independent evidence of one person. A written refuse rule has to sit above the weight. Otherwise the clerical band fills with households, and a tired reviewer merges them to clear the queue.

Blocking remains mandatory at extract scale. Comparing every row with every other row is quadratic. A block proposes candidates. Every block has a miss cost. A clinic-number block misses a person whose number changed and proposes two people who reused a number. A phone block proposes twins. A civil-identifier block proposes a mother and a newborn. Multi-pass blocking reduces missed candidates. It does not decide identity.

Clustering is where pair decisions become people. If A links to B and B links to C, a transitive clusterer puts A and C together. That is correct only when both links are true same-person links. One false merge in the chain collapses a household. The cluster file therefore stores refused links as well as accepted links. A later auditor can see that the twins were proposed and refused.

Christen’s evaluation step is the professional close. Measure false matches and false non-matches on a reviewed sample. Record the review cost. Record the residual possible-match band. A waitlist figure that cannot name those three facts is still a claim.

### 6.3 EMPI practice and the three hospital errors

An EMPI is the enterprise system of record for “which local records are this person.” ONC’s SAFER guide treats it as a safety practice. Registration searches the EMPI before creating a new record. External results are matched through policy, not pasted onto the first similar chart. Potential matches with missing demographics go to a human. The EMPI identifier is not the MRN. After a merger, the EMPI is the place overlaps are repaired.

AHIMA’s three error names should enter the lecture because they are the names a health-information manager will use in the room.

A duplicate is a missed link inside one facility: one person, two clinic numbers, two charts. The waitlist over-counts. Reminders can go twice. A later DNA model can see the same person twice.

An overlay is a false merge: two people, one chart or one cluster. The waitlist under-counts. A booking, a letter, a result, or a status answer can attach to the wrong person. SAFER treats overlays as commingled records and as a patient-harm path. Newborns and multiples are a known overlay and wrong-patient setting, which is why a shared household identifier cannot close a merge.

An overlap is a missed link across facilities: one person, two enterprise identifiers. A cluster waitlist that counts overlaps as two people will over-count after a site merger or a records migration.

The repair verbs follow the error. Deduplicate a missed link. Disentangle an overlay. Link an overlap. After repair, review care that occurred while the error was live, and notify the responsible clinicians. That clinical-safety step is an operational fact. It is not a care protocol, and the lecture should not invent one.

Error queues are daily work. A one-time cleanup that leaves registration unchanged will refill the queue. SAFER asks for annual review of EMPI policy. The FDE morning does not install that operating rhythm. It writes a waitlist identity rule that a later EMPI owner can read, and it refuses a cleanup that merges on the first shared field.

Tuning warning, for section 9: a project that lowers thresholds to catch missed links often creates overlays. Vendor notes in the matching literature report this pattern. The identity note therefore states the error the rule is built to refuse. For a care waitlist, the default refuse is the false merge. Missed links remain defects and go to review when the evidence is incomplete.

GAO’s 2019 finding still holds as background: matching fails when names, dates, and identifiers are incomplete or inconsistently formatted, and no single national identifier removes the need for matching discipline. In this course the civil identifier is present on many rows and still fails as a sole key, because the released patterns include a shared household identifier, a replaced visitor number, and a reused clinic number.

### 6.4 False merge versus missed link, stated as a decision

The two errors are not symmetric.

A missed link leaves one person as two clusters. Counts inflate. Work duplicates. The person’s history is split, so a later feature or a coordinator can miss a fact that lives on the other row. Repair is a link, with both source rows retained.

A false merge puts two people in one cluster. Counts deflate. The more serious harm is attachment: the wrong person can receive a letter, a reminder, a booking, or a status answer. In a care setting that is an overlay. Repair is a disentangle, which is harder after downstream systems have written onto the merged cluster.

Transitivity makes a false merge contagious. One bad link can pull a third row into the cluster. That is why the lecture already says to write refused links. A cluster job that stores only the surviving identifier has destroyed the evidence a disentangle needs.

The identity note states:

- the unit;
- the accepted link types, including a replacement of a visitor number by a residency number;
- the refused link types, including a shared household identifier, a shared twin phone, and a reused clinic number;
- the residual review band;
- the error the rule is built to refuse;
- the residual error that still needs a human.

A later reader can take a candidate pair and say link, refuse, or review.

### 6.5 Hijri, Umm al-Qura, and the civil clock

A date is a calendar fact. Digits without a calendar are a string.

ISO 8601 gives a Gregorian interchange form. A Hijri date can be written with the same punctuation and still name a different day. Text sorting of mixed strings produces an order that no clinic lived. A wait computed from that order is unusable. A join from a Hijri wait start to a Gregorian appointment is unusable until both sides are civil days on one calendar.

The source calendar has to be named because “Hijri” is a family.

A tabular Hijri calendar uses fixed month lengths and a leap-year cycle. CLDR’s `islamic-civil` and `islamic-tbla` types are tabular, and they can differ from each other by the epoch day. Microsoft’s older Hijri calendar and ICU’s civil calendar have historically differed by a day for that reason. A conversion library default is not evidence of the calendar the extract used.

A sighting calendar follows a reported crescent. CLDR’s `islamic-rgsa` type exists because Saudi sighting practice is a distinct variant. Sighting dates can differ from calculated dates, and they can differ by locality and weather.

Umm al-Qura is the Saudi civil calculated calendar. KACST publishes it. The modern rule tests conjunction and moonset at Mecca on the 29th and assigns a 29-day or 30-day month. The result is deterministic. It can still differ from a tabular conversion by a day at a month boundary. It can still differ from a later sighting adjustment in a festival month. van Gent’s pages are the public reconstruction; the official civil reference is the Umm al-Qura publication. A lecture names those authorities and does not reproduce a conversion table.

The working conversion procedure for this morning is therefore:

1. Read the era or calendar field the source stored.
2. Name the calendar: Gregorian, tabular Hijri, Umm al-Qura, or sighting.
3. Convert Hijri dates with that named calendar.
4. Test a month-boundary pair before any converted day is published.
5. Keep the original string as source evidence.
6. Use the civil day for wait start, wait end, invite time, sort, and join.

A conversion that adds or drops a day at the start or end of a Hijri month is a defect, even when mid-month dates look plausible. The current chapter already says that. The missing piece is the named Saudi civil calendar.

Day-start is a second clock. A Hijri day traditionally begins at sunset. Operational extracts and software calendars usually store a civil date that changes at midnight. The conversion note says which convention the extract used. Invite-time leakage is then judged on the civil clock the engagement already uses.

Clinic codes are a parallel versioning problem. A code is a catalog fact with a site and a date range. After conversion, the row’s civil date selects the catalog rule. Specialty mix on the fidelity card depends on that mapping. The current subsection on clinic codes can stay.

### 6.6 Annotation guideline versioning

A label is a claim that a rule was applied to a text. If the rule is unnamed, the label cannot be audited.

Pustejovsky and Stubbs separate the specification from the guidelines. The specification lists the labels. The guidelines tell the annotator how to choose among them, with positive examples, negative examples, and the hard cases. Annotators who receive different guidelines will produce different corpora from the same texts.

The MATTER cycle is the professional loop. Model the task. Annotate a slice. Train only after the labels are stable enough to learn from. Test. Evaluate agreement and error. Revise the guidelines. Then annotate again. Revision is expected. An unversioned revision is the defect.

For this engagement the current guideline is in force. An earlier clerk guideline may have treated a phone photograph as a scan and may have allowed a blank sub-specialty. The current guideline reads the letter text. The sample follows the current guideline. The clerk file remains three things: a record of past practice, a source of disagreement, and a canary-bearing object that stays out of submitted work.

A label record that a later adapter can trust carries:

- the letter or row key, kept inside the private zone;
- the label;
- the guideline version;
- whether the label is clerk, model, or adjudicated;
- the date of the write.

Relabeling is a new write under the current version. It is not an edit that pretends the old label was always current. Where the current guideline and a clerk disagree, the current guideline is applied, unless a person with authority adjudicates a named exception.

Hovy and Lavid’s annotation overview states the operational tracking rule: keep guideline versions, inspect systematic errors, and update older annotations when the specification changes. That is the same habit as the course word “in force,” applied to labels.

### 6.7 Kappa and the quality of a labeled sample

Raw agreement answers a weak question: how often did two labelers write the same label? If one label is rare, two labelers who both miss it can still show high raw agreement.

Cohen’s kappa subtracts the agreement expected from the two raters’ own label distributions. The result is 1 when agreement is perfect, 0 when agreement is what chance would give, and negative when the raters systematically disagree. Fleiss’s kappa is the many-rater form. Krippendorff’s alpha is the more general reliability coefficient: several raters, missing labels, nominal or ordered labels. For two raters, complete nominal data, and no missing labels, alpha and the kappa family are close; they are still different coefficients, and a report names the one it used.

Artstein and Poesio’s survey is the computational-linguistics reference. It also warns that a coefficient is hard to interpret once weights or missing data enter. The lecture needs the warning more than the formula.

Three teaching points matter more than a threshold.

First, measure agreement only after the guideline in force is named. Agreement with a superseded clerk rule is not evidence that today’s sample is ready.

Second, kappa is reliability. Validity is a separate question: does the label mean what the current guideline says it means? A consistent clerk error has high reliability and low validity.

Third, disagreement is a finding. The disagreement examples drive guideline revision or adjudication. Adjudication is a person writing the reference label. A model can propose. A clerk file can disagree. The adjudicated label is the write.

Landis and Koch’s verbal bands are widely quoted and explicitly arbitrary. Prevalence and bias move kappa. A small sample can produce a kappa that looks “moderate” and is still indistinguishable from chance. The lecture should refuse a magic cutoff. If a later day needs a number, that number lives on that day’s card.

Today’s lab books adjudication and does not grade a kappa. The lecture still teaches why a clerk file is not a gold set.

The label budget sits beside this habit. Uncertainty sampling, in Settles’s survey, spends the next label on the row the current labeler is least sure about. The course file calls the quantity uncertainty. Scarce adjudication goes to rows where the current guideline, the clerk, and the sample still disagree. The budget stops when the next label would not fit.

### 6.8 Synthetic fidelity, utility, and privacy

A synthetic sample is a set of invented rows that a developer, tester, or partner can use without receiving real letters. The current chapter already states the local purpose and the local failure: a copied real letter fails even if the mix looks right.

The professional split is:

- **Fidelity:** do the invented rows resemble the real mix on the comparisons the card names?
- **Utility:** can the named task be done on the sample?
- **Privacy:** does the sample reveal source people, source identifiers, source markers, or source sentences?

Jordon and colleagues insist that synthetic data is not automatically private. A generator trained on real letters can memorize and regurgitate. A fully invented sample with no source fit can be private and useless. Privacy guarantees, when they exist, attach to the generating mechanism. A single released sample cannot be certified private by looking at it and declaring it synthetic.

NIST SP 800-188 places synthetic data inside a sharing decision. Before release, the organization chooses a sharing model. Synthetic publication is one model. A protected enclave is another. Query interfaces are another. De-identification by removing identifiers is another, and masking tools that only hide fields are not automatically de-identification. NIST also warns that residual identification risk remains after de-identification.

NIST’s synthetic types help the lecture stay precise. Test data resembles structure and ranges and does not try to support the same inferences. Realistic test data resembles a characteristic of the source and is not produced by editing source rows. Partially synthetic data replaces selected cells. Fully synthetic data has no one-to-one mapping to source rows. This morning’s sample is an invented operational sample judged by a local fidelity card. The lecture should not claim a formal privacy guarantee the lab does not provide.

SDNist is the NIST evaluation example: fidelity and utility metrics, plus empirical privacy checks such as unique exact match. Unique exact match can catch a copied person. It cannot prove privacy.

Stadler and colleagues showed that synthetic publication often fails to deliver a better privacy–utility tradeoff than older anonymization, and that outliers remain exposed. The lecture use of that result is a refusal: a vendor sentence that says “synthetic, therefore safe to share” stays a claim until the scan, the classification note, and the fidelity card have all been applied.

The local privacy test for this morning remains concrete and non-numeric in the lecture:

- rows are invented;
- no history identifier remains;
- no planted marker remains;
- no real letter sentence remains;
- the scan has run;
- the classification note says what was withheld.

The local fidelity test remains the card the lab opens. The lecture names the comparisons and withholds the bounds.

A sample that matches specialty mix and still copies a letter has failed privacy. A sample that copies no letter and drops the rare sub-specialty has failed fidelity. Both tests have to hold. Tomorrow’s adapter still does not train on real letters in a public cloud. Today’s sample is a sharing and development object.

### 6.9 Canaries and the scan

A canary works because it is rare and planted. If the canary appears where it should not appear, a copy happened.

In this course the canary is a watermark: a marker planted so a copy can be recognized. Week 1 kept it out of prompts, tickets, repositories, and submitted work. Week 3 Day 1 adds a sharing scan. Before a synthetic sample or another derived file leaves the working folder, the scan looks for the planted marker and for history identifiers. Either finding refuses the file. A clean invented line can pass.

The scan is a gate with a written refuse rule. A filename that says synthetic is not a scan. A generator log that says “no real rows” is not a scan. The classification note describes the gate that actually ran.

Carlini’s Secret Sharer canaries measure memorization in trained models. That work showed that rare inserted sequences can be extracted later, and that memorization is a privacy failure even when the model is useful. The 2021 extraction paper extended the concern to large language models. Those papers belong in further reading as the reason a later adapter must not train on marked clerk letters or on real identifying text. Today’s control is earlier and simpler: the marked file does not enter the sample, the prompt, or the shared folder.

Thinkst canarytokens are tripwires. They alert when touched. They are useful background for Week 4 detection work. They are a different control from today’s content scan. The lecture can mention the family in one sentence so the word canary does not collapse into a single product.

The lecture continues to withhold every marker string. A stand-in in a classroom test is not the clerk mark. Students who need the mark find it by running the scan the lab describes, and they still do not paste it.

### 6.10 PHI classification

Classification is the label that says whether a field may leave the private zone. The course definition governs: PHI is information that identifies a patient in the context of care, and the cluster decides which fields count.

The day’s identifying fields are national identifier, date of birth, name, and phone. In the context of a waitlist extract those fields identify a patient. They stay in the private zone. A synthetic sample that is fit to share is a different object from the history extract. The classification note says what was classed, what was scanned, and what is not being exported.

The catalog is a source and can be stale. The day’s note is a fresh statement for the fields this export would carry. A reviewer can apply the note without calling the author.

Copies inherit class. A log line that prints a phone is a PHI copy. A trace that stores a letter is a PHI copy. An embedding built from an identifying letter is a derived copy. A backup of the history extract is a copy. Vendor telemetry that includes a prompt is a copy. Classification before export includes the copies the export path would create. Week 4 will return to deletion across stores. Today’s job is to stop the first unauthorized copy.

HIPAA is background for readers who know that regime. PHI is individually identifiable health information. Safe Harbor lists identifiers whose removal is part of one de-identification path, including names, dates, phones, and medical record numbers. The course does not adopt Safe Harbor as its classification rule. The course uses the cluster’s field list and the zone map. HHS itself states that de-identified data can retain a small residual risk.

NDMO classification is background for readers who know Saudi public data-management standards. Classification follows an impact assessment. Metadata belongs in the catalog. Personal-data harm can raise the handling class. The lecture may mention that public background and must keep the course zone rule as the engagement rule.

A synthetic filename is not a class. Public content in a letter does not reclass a national identifier. A research purpose does not reclass a phone. Speed does not reclass an export.

### 6.11 Minimization

Minimization asks a different question from classification. Classification asks what a field is. Minimization asks whether this purpose needs that field to be collected, kept, used, or sent.

SDAIA’s public PDPL summary states the minimization duty in operational language: limit personal data to the minimum necessary for the purpose, and avoid identifying content once the purpose is met, while keeping the data correct. The Implementing Regulation requires purpose-linked collection, data maps, and minimum retention. The SDAIA minimization guideline adds actual need, destruction, least privilege, periodic review, and privacy by design for the people who build collection tools.

HIPAA minimum necessary, as background, limits uses, disclosures, and requests to the minimum needed for the purpose, with stated exceptions. GDPR and ICO language, as background, requires personal data to be adequate, relevant, and limited to what is necessary.

Applied to this morning:

The identity purpose needs identifying fields inside the private zone. Without them the cluster job cannot inspect a shared phone, a replacement field, or a reused clinic number. Minimization does not mean stripping the working extract before the identity rule has run.

The board purpose needs a person count, the row count beside it, the unit, and the identity rule. It does not need the history identifiers.

The partner or vendor purpose, if later approved, needs a scanned synthetic sample whose note says what was withheld. It does not need the history extract. Public-cloud de-identification fails minimization and residency together: the identifying fields would leave the zone in order to be transformed elsewhere.

The labeling purpose needs letter text and the current guideline inside the allowed zone. It does not need the clerk watermark to travel with the sample.

The later model purpose needs a person-level waitlist and honest labels. It does not need tomorrow’s rows as today’s features. The invite-time cutoff is temporal minimization.

The lecture should add the word minimization, the purpose test, and the export consequence. It should mark Saudi, HIPAA, and GDPR pages as background. It should not write a legal opinion.

### 6.12 How the morning’s products depend on each other

The sprint order is a dependency order.

The cluster job runs first, because the patient count needs people. Date conversion and clinic-code mapping sit inside that job, because waits, sorts, and specialty mix need civil days and current codes.

The relabel runs next, because the sample needs today’s guideline. Adjudication is booked beside the relabel, because disagreement is a write.

The synthetic sample runs after the relabel, because label margins exist only after today’s labels. The sample is invented. It is judged on the fidelity card. It carries no history identifier and no planted marker.

The scan runs after the sample exists, because sharing waits for a file that has been built and inspected.

Classification and minimization run before any export. The history extract stays in the private zone. A vendor offer to de-identify in a public cloud is refused.

The two notes close the morning. The who-counts-as-one-patient note defines the unit, the accepted links, the refused links, and the residual review band. The classification note defines class, zone, scan, minimization, and what is not exported. A later reader can act without the author.

Tomorrow the ruling is signed. Identity and labels have to be honest before an adapter may learn form from letters. Today’s person-level waitlist is the unit those later scores will need.

### 6.13 Failure modes a deeper chapter should still keep generic

Weak work on this morning is usually a unit error, a version error, or a sharing error. The professional names make the same failures easier to see.

Counting rows and calling the total a population is a unit error. Merging on a shared phone is an overlay risk. Ignoring a replacement field is a duplicate left unrepaired. Sorting mixed calendars as text is a clock error. Keeping last year’s labels is a version error. Calling a model label an adjudicated label hides disagreement. Sharing an unscanned sample trusts a filename. Exporting before classification and minimization sends identifying fields out of the zone. Treating a removal flag as a delete destroys the audit trail. Using tomorrow’s row as today’s feature is leakage on the clock. Asking a language model to cluster history rows crosses the zone and loses the refused links.

A strong engineer writes the unit, the refused links, the calendar name, the guideline version, the scan, the class, and the minimized export.

### 6.14 What a later rewrite must still refuse to do

The rewrite teaches decisions. It does not open the lab. It does not convert a history date. It does not print a marker. It does not print a national identifier. It does not print a fidelity bound. It does not answer the Al-Waha questions in section 10. It does not rebuild the EMPI, train an extractor, or give legal advice. It does not paste Fellegi–Sunter, AHIMA, NIST, or SDAIA text. It summarizes, cites, and sends the reader to the primary page.

If those refusals hold, the chapter can gain EMPI names, Fellegi–Sunter mechanics, Umm al-Qura, kappa, the fidelity–privacy split, canary families, and minimization, and still remain a student-safe lecture that a practitioner can use on Monday morning.

---

## 7. Recommended rewrite order

1. Lock the spoiler wall in section 5 of this plan.
2. Recover length by cutting repeated warnings and repeated hazard lists.
3. Insert EMPI names, Fellegi–Sunter mechanics, and the false-merge ranking into section 7.
4. Name Umm al-Qura, tabular, and sighting calendars, and ISO 8601, with no converted dates.
5. Add guideline version stamps, kappa as reliability, and adjudication as the write.
6. Split fidelity, utility, and privacy; keep the card’s bounds in the lab.
7. Distinguish canary families; keep the two-part scan.
8. Add minimization beside classification.
9. Update further reading from section 4.
10. Recount words and stop at or under 6,500.

No file in this repository was changed. The next edit, if requested, should follow this plan and the writing standard.
