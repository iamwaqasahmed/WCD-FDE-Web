# Week 3, Day 01 expert companion — One person is not one row

Read the morning chapter first. This companion is the optional companion: remaining mechanisms, primary sources, and review questions. It does not solve the simulation. It does not answer Al-Waha. Cedarwell remains the parallel case. Converted history days, national identifiers, marker strings, gold labels, and fidelity bounds stay in the files that hold them.

The morning taught the decision: one patient is one person; a shared field opens an inspection; a calendar and an era are named before a wait; a clinic code is read as of the row's civil day; a label follows the guideline in force; a sample is scanned, classified, minimized, and described on a datasheet before it leaves. This companion holds the remaining depth those decisions rest on.

## 1. Match-family card

A match family is the kind of evidence a written rule is willing to treat as a link. Three families sit on the decide stage. A care waitlist writes refuse rules above every family.

| Family | What it uses | What it can close | What it cannot close |
| --- | --- | --- | --- |
| Deterministic | Exact stated conditions | A replacement field that names the earlier visitor number; a clinic number that the local catalog says was unique in a named window | A typo, a transliteration, a blank, a household collision, a reused number outside the stated window |
| Probabilistic | A comparison vector and a match weight | A scored agreement across several fields, with a clerical band in the middle | Dependent household evidence; a vendor default threshold treated as a safety case |
| Referential | A check against an external authoritative source | Confidence that an issued identifier exists, or that a demographic gap can be filled from that source | A mother and a newborn who share a household identifier; a reused local clinic number; twins who share a phone |

CDC's February 2025 immunization de-duplication report treats purely deterministic implementations as hitting a ceiling of diminishing returns, and it recommends a combination of deterministic and probabilistic methods. ONC's 2025 SAFER Patient Identification guide asks organizations to understand matching models, including referential matching, beside probabilistic, rules-based, and deterministic algorithms. Those pages are background. The engagement still writes the identity rule.

A deterministic rule is auditable because a later reader can reapply the stated condition. A probabilistic rule is auditable only when the comparison vector, the weight, the thresholds, and the residual review band are written down. A referential rule is auditable only when the source, the lookup time, and the fields that were confirmed are named. A referential hit that is treated as a finished identity rule will still merge households if the refuse rules were never written.

Blocking is not a fourth family. Blocking proposes candidate pairs. The family and the written rule decide. A clinic-number block, a phone block, a household-identifier block, and a default-date block each have a miss cost and a false-proposal cost. Multi-pass blocking reduces missed candidates. It does not authorize a merge.

HL7's Interoperable Digital Identity and Patient Matching guide, STU 2, profiles FHIR `Patient/$match` for cross-organizational use and states that methods for determining a match, including referential matching, sit outside that guide's scope. A `$match` response is a proposal from a system. The waitlist rule still writes accepted links and refused links.

Use the card in a design review. Ask which family produced each accepted link. Ask which refuse rule sat above that family. Ask which residual pairs remain in clerical review. A project that cannot answer those three questions has a matcher, and it does not yet have an identity rule.

## 2. Fellegi–Sunter notes

Fellegi and Sunter's 1969 paper is the classical frame for the probabilistic family. Two files are populations whose records may or may not describe the same person. A comparison of a pair produces a comparison vector of coded agreements and disagreements. The linkage rule assigns link, possible link, or non-link. Two error probabilities are fixed in advance: linking an unmatched pair, and non-linking a matched pair. Among rules that meet those error levels, the optimal rule minimizes the possible-link probability, because clerical review is the costly middle.

Winkler's Census Bureau overview writes the operational weight as a likelihood ratio: \(R = P(\gamma \mid M) / P(\gamma \mid U)\). A high weight is a match. A low weight is a non-match. The middle band is review. Thresholds come from the error bounds the organization accepted. A vendor default is a product setting.

Three operational notes belong beside that formula.

First, frequency weights change the meaning of agreement. Agreement on a rare name is stronger evidence than agreement on a common name. Agreement on a reused clinic number is weak evidence, because reuse is a known local defect. Agreement on a default date of birth is weak evidence, because the default was written by a screen.

Second, the independence assumption fails on household fields. Classical weights often treat comparison outcomes as conditionally independent given match status. A mother and a newborn can share a civil identifier and a phone. Twins can share a phone and a birth date. Those agreements are dependent evidence of a household. A weight that treats a shared phone as independent evidence of identity will over-link twins and households. The written refuse rule sits above the weight.

Third, unsupervised estimation of m-probabilities and u-probabilities needs a usable match class. A waitlist extract with a handful of true duplicates and many household collisions is a poor training set for expectation-maximization. Deterministic replacement links and refused household links still have to be written as rules. The companion does not estimate those probabilities for Cedarwell or for Al-Waha.

Clerical review is part of the method. Fellegi and Sunter treated a large possible-link mass as a sign that the linkage process is of doubtful operational use. A rule that sends every pair to review has left the identity job unfinished. A rule that forces every pair into match or non-match has removed the only place twins and incomplete records can wait. The identity note names the residual review band.

Christen's process — preprocess, index, compare, classify, evaluate — is the engineering wrapper around that theory. Normalize before compare. Block before decide. Cluster only accepted links. Store refused links so a later audit can reconstruct the decision. Transitivity remains a hazard: one false merge in a chain can collapse a household.

## 3. Saudi and Arabic identity

This section is background. It is separated from the case. It is not legal advice. It pastes no identifier and teaches no check-digit formula.

The course access language already states the operational fact the waitlist needs: a visitor may hold a different number until an Iqama is issued, and an Iqama can replace that earlier visitor number. The morning treats a replacement field that names the earlier visitor number as deterministic evidence of one person stored as two rows.

SAMA's public Rulebook Appendix C describes the ten-digit Ministry of Interior computer number as background for supervised firms. The leading digit is a type mark. The published types include a Saudi citizen number, a resident Iqama number, visitor or GCC numbers, a pilgrim number, and an entity number. Digits two through nine are a serial. The tenth digit is a verification digit derived from the other nine. SAMA states that an entity wishing to receive the derivation formula contacts the National Information Center. This book does not reconstruct that formula. A failed verification digit marks the identifier as weak evidence. The person remains a person.

A type change can be a replacement. A shared household pattern can still leave two people. SAMA's appendix also states that each foreign resident has their own number, whether family head or dependent. That public fact is useful background for a household refuse rule. It does not authorize a merge of two people who happen to share a contact phone.

Arabic names need their own folding. A full name chain often carries a given name, a father's name, a grandfather's name, and a family name. Short vowels are usually unwritten, so one Arabic name can appear as several Latin spellings. The definite article can be attached, spaced, or dropped. A compound given name can be one token or two. A lineage word such as bin or ibn can be written Bin, Ben, Ibn, or dropped. Forms often cut the chain at two or three parts and sometimes put the family name first.

Compare the Arabic script when both rows carry it. Treat a Latin transliteration difference as a matching question. Let date of birth, identifier type, and the rest of the chain do the remaining work. Cutting the chain to a given name and a family name throws away the parts that separate two cousins. Lowering a match threshold to catch transliteration variants fills the clerical queue with common given names. The repair is a stated folding, then the other fields.

Blank and default values are a matching hazard of the same family. A registration screen that fills a missing date of birth with a default, a phone stored as a repeated filler digit, a name stored as Unknown, or a clinic code stored as the catalog default will agree across unrelated rows. CDC's 2025 guidance tells registries to strip placeholder names such as Baby, Girl, Unknown, and None, and to eliminate filler phones, before matching. A default is missingness wearing a value. The written rule treats it as weak evidence. A default-date block proposes strangers. The decision rule refuses that agreement as identity.

Cedarwell's coordinator can point at an Arabic name and a Latin transliteration, and at a default date of birth. Those are invented parallel-case hazards. They are not Al-Waha measurements. The lab files hold the cluster's own history patterns.

## 4. Calendar era notes without converted days

A date is a calendar fact. Digits without a calendar are a string. ISO 8601-1:2019 specifies Gregorian dates and excludes non-Gregorian calendars. The access language already states the operational rule: convert a Hijri date, then sort and join on the civil day.

"Hijri" is a family. Unicode CLDR distinguishes several Islamic calendar types. The generic `islamic` type leaves the algorithm unnamed. `islamic-civil` and `islamic-tbla` are tabular calendars with different epochs. `islamic-umalqura` is the Umm al-Qura calendar. `islamic-rgsa` is a Saudi sighting variant. A conversion library default is a claim about the calendar the extract used.

Umm al-Qura is the Saudi civil Hijri calendar. KACST computes it for civil use. R. H. van Gent's reconstruction is the public source this book uses for the eras. The official calendar path previously cited in the morning chapter returned 404 and has been dropped. This companion names eras by Hijri year range and by rule. It publishes no converted civil day for any Cedarwell or Al-Waha history row.

| Era | Rule, as reconstructed by van Gent | Operational note |
| --- | --- | --- |
| Before 1392 AH | Historical rule uncertain | Do not apply a later astronomical rule backward without a source statement |
| 1392 AH through 1419 AH | Conjunction-timing rule tied to Saudi midnight | A post-1423 library can move a month boundary on an extract from this era |
| 1420 AH through 1422 AH | Month begins when moonset follows sunset at Mecca | A short transition era; name it when the extract used it |
| From 1423 AH | On the 29th, the next day begins a new month only if geocentric conjunction occurs before sunset and the moon sets after the sun; otherwise the month lasts 30 days | Current published civil rule; still distinct from a sighting calendar |

A library that applies only the post-1423 rule to an earlier extract can move a month boundary even when mid-month dates look plausible. Religious authorities can still adjust some festival months after reported sightings. A tabular rule cannot reconstruct a sighting date.

Two clock facts belong in the conversion note. A Hijri day traditionally begins at sunset. Software calendars usually treat the civil day as midnight to midnight so that Hijri dates can sit beside Gregorian appointments. The conversion note names which day-start the extract used. The original Hijri string stays as source evidence.

The working procedure remains: read the era or calendar field the source stored; name the calendar; for Umm al-Qura, name the era; convert with that named calendar and era; test a month-boundary pair before any converted day is used downstream; keep the original string; use the civil day for wait start, wait end, invite time, sort, and join. The lab files hold the cluster's history dates. This companion does not convert them.

## 5. As-of facts

Two as-of jobs sit on this morning. They use the same idea and different clocks.

A clinic code is a Type 2 slowly changing dimension in Kimball's sense. A Type 2 change adds a new catalog row. The durable key stays. Each version carries an effective-from stamp, an effective-to stamp, and usually a current-row flag. The waitlist row is a fact. The clinic-code catalog is the dimension. An as-of join attaches the catalog version whose window contains the row's converted civil day. A join to the current-row flag stamps today's specialty onto yesterday's visit. Specialty mix on the fidelity card depends on that mapping.

The as-of window is half-open in ordinary warehouse practice: the change day belongs to the new version, and a fact matches one version. Inclusive bounds on both ends can match a change-day fact to two versions and fan the row out. The catalog note names the site, the change day, and the window rule. After conversion, the row's civil date selects the catalog rule.

The second as-of job is the invite-time cutoff. Three clocks stay apart. Event time is when the business fact happened. Processing time is when a system recorded it. Availability time is when the decision path could have known the fact. The glossary definition used in this book is the working one: a feature is legal only if it was available at the decision clock. Event time is not availability time. A letter that arrived on Tuesday and was indexed on Thursday was unavailable to a Wednesday invite.

An as-of join for features keeps only rows whose availability time is at or before the invite-time cutoff, and it attaches catalog facts as of that same clock. A wait computed from a later status row, or a specialty taken from today's catalog, is a future fact wearing a historical name. The Week 1 person split taught leakage on people. This morning teaches it on the clock.

Cedarwell's worked example uses both joins. A site that changed a specialty code on a named date is read with that date. A status row that became available after the invite stays out of that invite's features. No Cedarwell change day is converted or published here.

## 6. Annotation depth

A label is a claim that a rule was applied to a text. If the rule is unnamed, the label cannot be audited.

Pustejovsky and Stubbs separate the specification from the guidelines. The specification lists the labels. The guidelines tell the annotator how to choose among them, with positive examples, negative examples, and the hard cases. Two projects can share a label set and still produce different labels if the guidelines differ. Each revision is a new version.

MATTER is the professional loop: Model, Annotate, Train, Test, Evaluate, Revise. Training waits until the labels are stable enough to learn from. Revision is expected. An unversioned revision is the defect.

MAMA sits beside MATTER. Pustejovsky and Stubbs name MAMA as Model–Annotate–Model–Annotate: the babbling phase in which a proposed model is applied to a small slice, inspected, and revised until the specification and the guidelines can be applied twice. Finlayson and Erjavec describe the same subcycle as iterating between modeling and pilot annotation before the full corpus is labeled. Their chapter is the paper at arXiv `1602.05753`. MAMA spends human time on the guideline. MATTER spends later time on training and evaluation.

Hovy and Lavid's 2010 paper, *Towards a 'Science' of Corpus Annotation*, asks for an inspectable annotation procedure, measured reliability, and a changed scheme treated as a new methodological object. The morning previously pointed that citation at arXiv `1602.05753`. That record is Finlayson and Erjavec. The repaired Hovy and Lavid source is the CMU PDF listed in the citation repair sheet.

A labeling guideline is an in-force document. An earlier version may have allowed a clerk to treat a phone photograph as a scan, and may have allowed a blank sub-specialty. The current version may require the labeler to read the letter text and to name a source type from the words that appear there. The sample follows the guideline in force on the day of the sample.

An older clerk file remains a record of past practice, a source of disagreement, and a canary-bearing object that stays out of submitted work. Relabeling applies the current guideline. Where the current guideline and a clerk disagree, the current guideline is applied, unless a person with authority adjudicates a named exception.

A label record that a later adapter can trust carries the letter or row key, kept inside the private zone; the label; the guideline version; whether the label is clerk, model, or adjudicated; and the date of the write. Relabeling is a new write under the current version. Tomorrow's adapter will learn form from letters. A letter labeled under a superseded source-type rule will teach yesterday's form.

A label budget is a scarce human resource. Settles's active-learning survey calls the habit of buying the highest uncertainty first uncertainty sampling. The current label is the label under the guideline in force. Relabel under the current guideline first. Then spend the remaining budget on rows whose current-guideline label is still unsure, or on rows where the current guideline, the clerk, and the sample still disagree. Stop when the next label would not fit. A budget spent on last year's disagreements can buy a consistent error.

Adjudication is a person labeling a row. The work is a write. A model guess, a clerk guess, and an adjudicated label are three different objects. Today's lab books adjudication. This companion does not perform it.

## 7. Agreement depth

Raw agreement asks how often two labelers wrote the same label. If one label is rare, two labelers who both miss it can still show high raw agreement. Two raters who both favor one common label will agree often by chance.

Cohen's kappa (1960) measures chance-corrected agreement between two raters on a nominal scale. Fleiss's kappa (1971) extends the idea to more than two raters. Krippendorff's alpha handles any number of raters, missing labels, and more than nominal scales. A report names the coefficient it used. Artstein and Poesio (2008) warn that the choice of coefficient changes the meaning of chance.

The kappa paradox, named by Feinstein and Cicchetti in 1990, is the case in which raw agreement is high and kappa is low because one label dominates the margins. Chance-expected agreement rises when both raters mostly write the common label. The chance correction then pulls a high raw figure down. A second paradox in the same paper is that kappa can be higher under an asymmetric margin imbalance than under a symmetric one. Cicchetti and Feinstein's companion paper asks the reporter to place positive agreement and negative agreement beside kappa, so a rare source type is not hidden inside one omnibus number.

A waitlist letter sample in which most letters are ordinary scans can show this shape. Report raw agreement, kappa, and the label prevalence together. A high raw agreement with a low kappa is a prevalence finding. It is also a reason to inspect the rare source type, because that is often the type the current guideline changed.

Kappa is a reliability measure. Validity asks whether the label means what the current guideline says it means. Two clerks can agree with each other and still follow a superseded guideline. High agreement under the wrong rule is a consistent error. Name the guideline in force, then measure agreement, then adjudicate the remaining disagreements.

Landis and Koch (1977) offered verbal bands for kappa and called those bands arbitrary. Prevalence, rater bias, number of categories, and sample size all move kappa. This book refuses a universal "0.8 means ready" rule. Agreement is reported with the guideline version, the rater count, the label set, the prevalence, and the disagreement examples that forced a revision. Today's lab books adjudication and leaves kappa ungraded. The lecture still teaches why a clerk file remains past practice.

## 8. Synthetic privacy depth

A synthetic sample is a set of invented rows that a developer, tester, or partner can use without receiving real letters. The control fails when the generator copied real text, reused a history identifier, or drifted so far from the mix that a later test never sees the rare sub-specialty.

Jordon and colleagues treat evaluation of synthetic data as three attributes. Fidelity is resemblance to the operational mix. Utility is usefulness for a named task. Privacy is how little the sample reveals about the people in the source. As fidelity rises, privacy often falls. A fidelity card is the local comparison the sample has to pass. This engagement's card compares specialty mix, phrase frequencies, and label margins. The bounds live on the card the lab opens. This companion does not print them.

NIST SP 800-188 treats synthetic data as one sharing model among several: publish de-identified data, publish synthetic data, offer a query interface, or keep identified data in a protected enclave. NIST distinguishes partially synthetic data, test data, realistic test data, and fully synthetic data. Fully synthetic data has no one-to-one mapping onto source rows, and it can still retain disclosure risk because it was derived from non-public information about people.

Membership inference is the residual privacy question: given a candidate record the observer already holds, can the observer tell whether that record was in the source used to build the released sample. Shokri and colleagues named that question for trained models in 2017. Stadler, Oprisanu, and Troncoso found that synthetic publishing often fails to beat traditional anonymization on the privacy–utility tradeoff, and that outlier records remain vulnerable even when ordinary records look protected. NIST SP 800-188 treats fully synthetic data as still carrying disclosure risk.

This companion names the limit. It does not construct an inference procedure. Security teaching here is defensive. The operational controls remain: invented rows; no history identifier; no planted marker; no real letter sentence; a scan that ran; a classification note that says what was withheld; a datasheet that names forbidden uses. A vendor sentence that says "synthetic, therefore safe to share" stays a claim until those controls have been applied.

NIST SDNist includes an empirical unique-exact-match check. That check can show a catastrophic leak. Rigorous privacy, when it exists, is a property of the generating mechanism. A single released sample cannot be certified private by looking at it and declaring it synthetic.

The local privacy test for this morning remains concrete. A sample that matches specialty mix and still copies a letter has failed privacy. A sample that copies no letter and drops the rare sub-specialty has failed fidelity. Both tests have to hold. Today's sample is a sharing and development object. A deployed tool that will later face real letters still has to be judged on real letters, inside the zone that may hold them.

A course canary is a planted marker that makes a copy recognizable. The scan refuses a marked file and a file that still carries a history identifier. A memorization canary belongs to later adaptation days. A tripwire canary is an intrusion detector. Today's scan is a content gate. Marker strings stay out of notes, prompts, and shared samples.

## 9. Datasheet questions

Gebru and colleagues described a datasheet as a set of questions a dataset creator answers so a later consumer can decide whether the dataset fits a task. The published datasheet uses seven groups: motivation, composition, collection, preprocessing and labeling, uses, distribution, and maintenance. The glossary definition used in this book is the working subset for today's sample: purpose, composition, guideline version, withheld fields, recommended uses, and forbidden uses.

Ask these questions of the sample before it leaves.

- Why was the sample created, and which approved purpose does it serve?
- What does one invented row represent: a letter, a waitlist person, or a software fixture?
- Which guideline version labeled the sample, and were clerk, model, and adjudicated labels kept apart?
- Which identifying fields were withheld, and which zone still holds the history extract?
- Which uses are recommended, such as exercising a parser on invented greetings after the scan and the card have passed?
- Which uses are forbidden, such as training on real letters, reconstructing a person, or treating the sample as a board count?
- Did the scan run, and what does it refuse?
- Does the classification note match the gate that actually ran?
- What residual privacy limit remains, including membership inference, after the filename says synthetic?

A datasheet that cannot name the withheld fields is unfinished. A datasheet that claims the residual limit has vanished is a claim. The datasheet sits beside the classification note. It does not replace the scan.

## 10. Minimization background

Classification asks what a field is. Minimization asks whether this purpose needs that field to be collected, kept, used, or sent.

The course definition governs: protected health information is information that identifies a patient in the context of care, and the cluster decides which fields count. In this engagement the identifying fields named for the note are the national identifier, the date of birth, the name, and the phone. Those fields stay in the private zone.

Background, marked as background and as other than course law: HIPAA 45 CFR 160.103 defines PHI as individually identifiable health information, with stated exclusions. Safe Harbor under 45 CFR 164.514 removes a named list of identifiers and still requires absence of actual knowledge that the remainder can identify a person. Expert Determination is the other HIPAA path. HHS states that both methods leave a residual risk that is small and above zero. HIPAA minimum necessary asks whether this use needs this field. GDPR Article 5(1)(c) and the ICO's data-minimisation guidance ask for data that are adequate, relevant, and limited to what the purpose needs. SDAIA's public PDPL page states that a controller limits personal data to the minimum necessary for the purpose of collection. The Implementing Regulation and SDAIA's minimization guideline add purpose-linked collection, retention limits, and least privilege. NDMO's data-management standards treat classification as an impact assessment. Those pages sit outside a legal opinion and outside the course's law. The three zones remain the engagement map.

Applied to this morning: the identity purpose needs identifying fields inside the private zone, because the cluster job inspects a shared phone, a replacement field, or a reused clinic number. The board purpose needs a person count, the row count beside it, the unit, and the identity rule. The partner or vendor purpose, if later approved, needs a scanned synthetic sample whose note and datasheet say what was withheld. Public-cloud de-identification fails minimization and residency together, because the identifying fields would leave the zone in order to be transformed elsewhere. The labeling purpose needs letter text and the current guideline inside the allowed zone. The invite-time cutoff is temporal minimization. The label budget sends scarce human labels to uncertain rows under the current guideline.

Copies inherit class. A log line that prints a phone, a trace that stores a letter, an embedding built from an identifying letter, a backup of the history extract, and vendor telemetry that includes a prompt are copies. Classification before export includes the copies the export path would create. Week 4 will return to deletion across stores. Today's job is to stop the first unauthorized copy.

## 11. 2024–2026 MPI reading

Read these pages as background. They do not replace the written waitlist rule.

ONC's 2025 SAFER Patient Identification guide, updated from 2024 evidence, recommends an enterprise-wide master patient index before data are imported. The EMPI assigns a unique identifier distinct from the medical record number. High-similarity records that fail to match because demographics are missing go to manual review. Practice 3.2 requires monitoring and remediation of duplicates, overlays, and overlaps. The guide also asks organizations to understand matching models, including machine learning, natural language processing, and referential matching, beside probabilistic, rules-based, and deterministic algorithms. The morning leaves the cluster EMPI in place. An EMPI auto-merge remains a proposal.

CDC's February 2025 *Patient-Level De-duplication Best Practices* is written for immunization information systems. It is still useful MPI reading. The report finds that the role of master patient indexes in that setting is still emerging, and that purely deterministic implementations eventually hit a ceiling. It recommends a combination of deterministic and probabilistic methods, local threshold review, retention of prior adjudications so the same pair is not reviewed twice, placeholder-name and filler-phone stripping, and metrics that include false-positive rate beside sensitivity. It treats an incorrect merge as the error to avoid when thresholds are set. Those are operational lessons. They are not Al-Waha thresholds.

HL7's Interoperable Digital Identity and Patient Matching guide, STU 2, published as the current version in its permanent home, profiles `Patient/$match` and separates digital identity from patient matching. It states that higher-quality demographics improve matching, and that a verified unique identifier is a preferred match path over demographics alone. It also states that referential matching methods sit outside the guide's scope. A `$match` result is still a proposal. Household refuse rules remain.

GAO-19-197 remains the older cross-provider background: matching still depends on demographics, and no single identifier or algorithm closes the problem. AHIMA's duplicate, overlay, and overlap names remain the vocabulary a health-information manager will use.

The 2024–2026 reading does not change today's non-goal. The morning writes the identity rule the waitlist count will use, in language a later EMPI owner can read. It does not rebuild the enterprise index.

## 12. Citation repair sheet

The morning chapter's further-reading list was repaired. Use this sheet when a slide, a note, or an older printout still carries the broken citation.

| What a reader may still see | What was wrong | What to cite now |
| --- | --- | --- |
| Hovy and Lavid pointed at `https://arxiv.org/pdf/1602.05753` | That arXiv record is Finlayson and Erjavec, *Overview of Annotation Creation: Processes & Tools*, a chapter for the Handbook of Linguistic Annotation | Hovy and Lavid, 2010: https://www.cs.cmu.edu/~hovy/papers/10KNS-annotation-Hovy-Lavid.pdf |
| Finlayson and Erjavec omitted, or treated as Hovy and Lavid | The MAMA and annotation-process source is a different paper | Finlayson and Erjavec: https://arxiv.org/abs/1602.05753 |
| FHIR link type pointed at `https://fhir.hl7.org/fhir/codesystem-link-type.html` | The morning now cites the HL7 codesystem page named in the repair instruction | https://www.hl7.org/fhir/codesystem-link-type.html |
| Official Umm al-Qura URL `https://www.ummulqura.org.sa/ar/calendar` | That path returned 404 when checked for this rewrite | Dropped. Use van Gent's era notes: https://webspace.science.uu.nl/~gent0113/islam/ummalqura_rules.htm |

Keep the remaining primary pages from the morning chapter. Course laws stay fictional. Saudi, HIPAA, GDPR, and NIST pages are background. Nothing here is legal advice.

When a later reader asks why the Hovy and Lavid URL changed, the answer is bibliographic: the old URL opened a different paper. When a later reader asks why the Umm al-Qura official path disappeared, the answer is operational: a 404 page cannot support a calendar claim. Name the calendar and the era from a live source. Leave converted days off a cluster note.

## 13. Self-paced defense questions

Answer these without opening the simulation files. Use Cedarwell or your own organization. Do not write Al-Waha answers.

1. Name one deterministic link, one probabilistic comparison, and one referential lookup, and name the refuse rule that still sits above each.
2. Why does a comparison vector need a possible-link band, and why does the independence assumption fail for a shared household phone?
3. Why is a Latin transliteration difference a matching question, and why is a default date of birth weak evidence?
4. Name the four Umm al-Qura eras used in this book, and state why a post-1423 rule applied to an earlier extract can move a month boundary. Do not convert a history day.
5. Why is a clinic code a Type 2 as-of fact, and why must a feature's availability time sit at or before the decision clock?
6. What does MAMA do beside MATTER, and why is last year's clerk file past practice?
7. What is the kappa paradox, and which three numbers belong in the agreement report?
8. What residual privacy question remains after a sample is called synthetic, and which controls still have to run?
9. Which datasheet questions must be answered before a sample leaves, and which use is forbidden?
10. What does minimization withhold from a board figure and from a partner sample?
11. What did the 2025 SAFER guide and the February 2025 CDC de-duplication report add to older MPI reading, and why does an EMPI auto-merge remain a proposal?
12. Which three citations were repaired, and what should a later reader cite instead?

## 14. What this companion refuses

This companion refuses to do the lab. It refuses to publish converted history days, national identifiers, marker strings, gold labels, merge answers, or fidelity bounds. It refuses to construct a membership-inference procedure. It refuses to treat Saudi public pages as course law or as legal advice. It refuses to rebuild the cluster EMPI, the sign-in service, or an extractor trained on real letters.

The morning chapter remains the morning chapter. If you are also doing the simulation, the matching morning is optional practice. Leave `Solution_Copy` closed until the finish chapter says the day is done. Tomorrow the ruling is signed. Identity and labels have to be honest before an adapter is allowed to learn form from letters.
