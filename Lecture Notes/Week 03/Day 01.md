# Week 3, Day 01 — One person is not one row

Read this chapter before you open the day's `Student_Copy`. It teaches the idea of the morning. It does not do the lab.

The engagement has already arrived, measured, proved a thin slice, signed people in, connected feeds, tested, and deployed. Week 3 begins when the data request is approved. The first honest job is to decide who counts as one patient.

## 1. Field vignette on a parallel case

The operations director of the Cedarwell Clinic Group wants a waitlist number the board can repeat. Cedarwell is an invented private clinic group with two hospitals, a day-surgery centre, and outpatient rooms. Nothing in this vignette is a real patient's record.

The Monday extract is a spreadsheet of waitlist rows: clinic number, civil identifier when captured, phone, name, date of birth, site, specialty, and date. The director's note says the group has "about four thousand people waiting." The analyst counted the rows and wrote that figure on the first slide.

A coordinator who works the list every morning does not trust it. She can point at a parent and a child who share a phone and a household civil identifier, and who were collapsed into one waitlist line because the registration desk treated the household as the unit. She can point at two children born on the same day who share a phone and remain two people. She can point at a visitor whose later residency number replaced an earlier visitor number, and who now appears twice. She can point at a clinic number that was reused after a records migration. She can point at the same given name written once in Arabic and once in a Latin transliteration, and at a date of birth that a registration screen filled with a default when the clerk left the field blank. She can also point at dates that some source systems stored on the Hijri calendar and that a later join treated as text.

The health-information manager uses a second vocabulary for the same morning. Two clinic numbers for one visitor are a **duplicate**. The collapsed parent-and-child line is an **overlay**. After the records migration, one person still holding two enterprise identifiers across the two hospitals is an **overlap**. The coordinator's list is already a daily error queue. The board slide is a row total.

The director asks the embedded team for a cleaned count by Friday. A vendor offers to take the extract, "de-identify it in the cloud," and return a synthetic sample for a research partner. The clerk file of referral letters still sits in a shared folder. Last year's labeling guideline treated a phone photograph of a letter as a scan, and it allowed the sub-specialty to stay blank. This year's guideline, already issued, reads the letter text and names the source type from the words in that text. A data scientist reports that two clerks "already agree" on last year's file and asks why a relabel is needed.

The first question is who counts as one patient. The second is which guideline is in force for the labels. The third is what may leave the private zone after a scan, a classification, and a minimization. A row count is a claim about a file. A patient count is a claim about people. Those two claims may disagree until the identity rule is written down.

## 2. Why this day exists in an FDE engagement

Week 1 left an open item on the waitlist: duplicate rows, and one person stored as two. Week 2 used the word identity for sign-in. Today's identity job asks whether two history rows describe the same human being.

An FDE engagement reaches this day when a later model, evaluation, or board figure would otherwise rest on a dishonest unit. A wait counted in rows will disagree with the wait people live. A row-split DNA model can place the same person on both sides of a cut. A synthetic sample that copies a real letter is a disclosure. Last year's labels will train tomorrow's extractor on yesterday's rule.

Waitlist identity is a matching rule, a conversion, and a written definition. In a hospital cluster that job lives next to an **enterprise master patient index**, or EMPI: the enterprise record of which local records belong to one person. This morning leaves that index in place. It writes the identity rule the waitlist count will use, in language a later EMPI owner can read.

Sharing is a separate decision from cleaning. Classification says what a field is. **Minimization** says whether this purpose needs that field to leave. A scan comes before sharing. A calendar name comes before a wait. A guideline version stamp comes before a label is treated as quality. A clinic code is read as of the row's civil day. A feature is legal only when it was available at the decision clock.

The competency under the heaviest load today is data integrity under a care constraint. The engineer who writes the unit, the refused links, the calendar, the guideline version, the scan, the class, and the minimized export has finished the morning.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Define one patient as one person, and keep a row, an identifier, a cluster, and an EMPI identifier as separate objects.
2. Apply identity resolution with a written rule, including household identifiers, replaced visitor numbers, twins, reused clinic numbers, Arabic and transliterated names, and blank or default values.
3. Distinguish a deterministic match, a probabilistic match, and a referential match, and describe Fellegi–Sunter linkage as a comparison vector, a match weight, and three dispositions: link, possible link, and non-link.
4. Name the hospital errors: a missed link as a duplicate or an overlap, and a false merge as an overlay; and state why a care path refuses the overlay first.
5. Convert a Hijri date with a named calendar — tabular, Umm al-Qura, or sighting — and name the Umm al-Qura era whose rule the extract used, before any wait, sort, or join.
6. Read a clinic code as a Type 2 as-of fact, and keep a feature only when its availability time is at or before the decision clock.
7. Stamp a label with the guideline version in force, keep clerk, model, and adjudicated labels as three objects, and spend a label budget on rows whose current-guideline label is still unsure.
8. Distinguish raw agreement from chance-corrected agreement, treat kappa as a reliability check after the guideline is named, and read the kappa paradox when one label dominates.
9. Judge a synthetic sample on fidelity, utility, and privacy as three tests, treat membership inference as a residual privacy limit, and refuse the claim that a synthetic filename is a privacy control.
10. Classify identifying fields, minimize the export, write a datasheet for the sample, and leave a who-counts-as-one-patient note and a classification note that a later reader can act on.

## 4. Prerequisites, and a statement that the chapter does not cover the lab steps

You should already be able to separate a claim, a request, and a fact. You should already know what in force means, the three zones, and that protected health information stays in the private zone. You should already know that Week 1 left the waitlist open as a split-identity problem, that Week 2 Day 1 used identity for the sign-in note, that a Hijri date is converted, and that a watermark stays out of prompts and submitted work.

This chapter does not cover the lab steps. It does not name the day's files to replace, the commands to run, the check messages, or the values that live in the history extract. Those belong to the `Student_Copy`. The chapter teaches the decision. The lab is where you apply it to the cluster's files.

## 5. Mental model

Hold ten objects apart.

A **row** is one line in a file and is evidence of a recording event. A **person** is one human being; a patient, in this engagement, is one person. An **identifier** is a field that often points at a person: a clinic number, a civil identifier, a phone, a name, a date of birth. Identifiers can collide, be reused, be shared inside a household, or change when a visitor number is replaced by a residency number. A **cluster**, in identity work, is the set of rows the rule has decided belong to one person.

An **EMPI** is the enterprise index that says which local records belong to one person. The EMPI identifier is a distinct object from a clinic number. Today's waitlist cluster is a person-level view written for this count. The morning leaves the enterprise index in place.

A **match family** is the kind of evidence a rule is willing to treat as a link. A **deterministic** match uses exact stated conditions. A **probabilistic** match scores agreement across several fields. A **referential** match checks a record against an external authoritative source.

Hospital identity work uses three error names. A **duplicate** is two or more medical record numbers for the same person: a missed link inside one facility. An **overlay** is two people commingled in one record: a false merge. An **overlap** is one person holding more than one unique identifier across facilities, usually after a merger.

A **Type 2 as-of fact** is a catalog value that was true for a named window. A clinic code is that kind of fact. An **availability time** is when a fact became knowable to the decision. An **as-of join** attaches the fact that was available then.

A **guideline version** stamps which labeling rule produced a label. A **synthetic sample** is a set of invented rows. **Fidelity** is resemblance to the operational mix. **Utility** is usefulness for a named task. **Privacy** is how little the sample reveals about the people in the source. A **canary**, in this course, is a planted marker that makes a copy recognizable. A **classification** says whether a field may leave the private zone. **Minimization** says the export carries the smallest set the approved purpose needs. A **datasheet** is the sheet a later reader can apply: purpose, composition, guideline version, withheld fields, recommended uses, and forbidden uses.

If those objects collapse, the later week inherits the collapse. A model trained on merged mothers and newborns will learn a household. An evaluation scored on rows will hide a person. A clerk file treated as gold will teach a superseded source-type rule.

## 6. Decision rules and heuristics

Use these rules in order. Defend them in a design review.

**Name the unit before you count.** A waitlist decision counts people. A letters decision may count letters. A count without a unit is a claim.

**A shared identifier opens an inspection.** Households share phones. Parents and newborns can share a civil identifier. Twins can share a phone. A clinic number can be reused.

**Name the match family.** A replacement field is deterministic evidence. A scored agreement across several fields is probabilistic evidence. A lookup against an authoritative registry is referential evidence. Each family still sits under the written refuse rules.

**Treat Arabic script, transliteration, and blanks as matching hazards.** Compare the Arabic name when both rows carry it. Treat a Latin spelling difference as a matching question. A blank, a default date of birth, a placeholder phone, or a default clinic code is weak evidence.

**Keep people apart when the rule says they are apart.** A mother and a newborn stay two people when a household identifier matches. Twins stay two people when a phone matches. Two people who inherited the same clinic number after reuse stay two people.

**Name the EMPI error.** A missed link is a duplicate inside one facility, or an overlap across facilities. A false merge is an overlay. In a care path, refuse the false merge first, and still repair the missed link. Keep the possible-match band for incomplete evidence.

**Convert the calendar, name it, and name the era.** A Hijri date is converted to a civil day before sort, join, or wait. Name tabular, Umm al-Qura, or sighting. For Umm al-Qura, name the era. Test a month boundary. Leave converted history days in the files that hold them.

**A catalog code follows the site and the date.** Join the Type 2 version whose window contains the row's civil day. A feature is legal only if it was available at the decision clock.

**The guideline in force labels the sample, and the label carries a version stamp.** Relabeling is a new write under the current version. MAMA stabilizes the guideline. MATTER trains only after that guideline can be applied twice. Measure agreement after the guideline is named, and report prevalence beside kappa. Spend remaining labels where the current-guideline label is unsure.

**Invented rows resemble the mix and stay invented.** Judge the sample on the fidelity card. Check privacy separately, including the residual membership-inference limit. Write the datasheet. Scan before you share. Classify before you export. Minimize the export. A partner path receives a scanned synthetic sample, or it receives nothing.

**A removal flag is a proposal.** Finish the matching rule before a heavier method.

## 7. Technical foundations at working professional depth

### Identity resolution at working depth

Identity resolution, also called record linkage or entity resolution, decides whether two records refer to the same real-world entity. In a hospital cluster the entity is a person. Peter Christen's data-matching process names five stages: preprocess, index, compare, classify, and evaluate. This morning's operational form is normalize, block, decide, cluster, and evaluate.

**Normalize.** Names are compared after a stated folding of case, spacing, and punctuation. Phones are compared after a stated folding of country codes and separators. Dates are compared after calendar conversion. Identifiers are compared as identifiers, including any check-digit field the source stored. A failed check digit marks the identifier as weak evidence. The person remains a person.

Arabic names need their own folding. A full name chain often carries a given name, a father's name, a grandfather's name, and a family name. Short vowels are usually unwritten, so one Arabic name can appear as several Latin spellings. The definite article, a compound given name, and a lineage word such as bin or ibn can be attached, split, or dropped. Compare the Arabic script when both rows carry it. Treat a Latin transliteration difference as a matching question.

Blank and default values are a second hazard. A registration screen that fills a missing date of birth with a default, a phone stored as a repeated filler digit, a name stored as Unknown, or a clinic code stored as the catalog default will agree across unrelated rows. CDC's 2025 immunization de-duplication guidance tells registries to strip placeholder names and filler phones before matching. A default is missingness wearing a value.

**Block.** Blocking proposes candidate pairs so the job avoids comparing every row with every other row. Pairwise comparison is quadratic. A clinic-number block misses a person whose number changed and proposes two people who reused a number. A phone-only block proposes twins. A household-identifier block proposes a mother and a newborn. A default-date block proposes strangers who share the registration default. Blocking proposes. The written rule decides.

**Decide.** Three match families sit on this stage.

A **deterministic** match uses exact stated conditions. A replacement field that names the earlier visitor number is that kind of condition. Deterministic rules are auditable. They fail when the source stored a typo, a transliteration, or a blank.

A **probabilistic** match scores agreement across several fields. Fellegi and Sunter's 1969 theory is the classical frame. A comparison of a pair produces a **comparison vector**: coded agreements and disagreements on each characteristic. Some vectors are common among true matches and rare among true non-matches. Some are common in both classes, as when the only agreeing field is a shared household phone or a common surname.

For every such vector the linkage rule assigns three dispositions: **link**, **possible link**, and **non-link**. Two error probabilities are fixed in advance. Among rules that meet those error levels, the optimal rule minimizes the probability of a possible link, because a possible link costs clerical review. A rule that forces every pair into match or non-match has removed the only place twins and incomplete records can wait.

William Winkler's Census Bureau overview restates the rule operationally. A **match weight** is a likelihood ratio: \(R = P(\gamma \mid M) / P(\gamma \mid U)\), where \(\gamma\) is the comparison vector, \(M\) is the class of true matches, and \(U\) is the class of true non-matches. A high weight is a match. A low weight is a non-match. The middle band is clerical review. Thresholds come from the error bounds the organization is willing to accept.

Frequency weights matter. Agreement on a rare name is stronger evidence than agreement on a common name. An **m-probability** is the chance of seeing this agreement pattern when the pair is a true match. A **u-probability** is the chance of seeing the same pattern when the pair is a true non-match. A waitlist extract with a handful of true duplicates and many household collisions is a poor unsupervised training set. Deterministic replacement links and refused household links still have to be written as rules.

A **referential** match checks a record against an external authoritative source. Households and reused local numbers still exist after that check. A referential hit can raise confidence that an identifier belongs to a real issued record. It does not collapse a mother and a newborn who share a household identifier, and it does not repair a reused clinic number. The 2025 SAFER Patient Identification guide asks organizations to understand matching models, including referential matching, beside probabilistic and deterministic algorithms.

Two caveats belong beside the weight. Classical weights often assume that comparison outcomes on different fields are conditionally independent given match status. Household phones, shared civil identifiers, and reused clinic numbers violate that assumption. A mother and a newborn can share a civil identifier and a phone. Twins can share a phone and a birth date. Those agreements are dependent evidence of a household. A written refuse rule has to sit above the weight.

The second caveat is operational. Clerical review is expensive. A rule that sends most pairs to review has left the identity job unfinished. The identity note names the residual review band.

**Cluster.** Once pairs are accepted, the job forms clusters. Transitivity is a hazard: if A links to B and B links to C, a naive clusterer puts A and C together. That is correct only when every accepted link is a true same-person link. One false merge in the chain can collapse a household, a set of twins, or two people who reused a clinic number. Write the refused links as carefully as the accepted links.

**Evaluate.** Christen treats clerical review as part of evaluation. Measure false matches and false non-matches on a reviewed sample. Record the review cost. Record the residual possible-match band.

### EMPI, duplicates, overlays, and overlaps

ONC's 2025 SAFER Patient Identification guide recommends an enterprise-wide master patient index before data are imported. The EMPI holds demographics and medical record numbers, including multiple numbers when different parts of the organization issue their own. The EMPI assigns a unique identifier that is distinct from the medical record number. High-similarity records that fail to match because demographics are missing go to manual review.

AHIMA's names are the vocabulary a health-information manager will use. A **duplicate** is two or more medical record numbers for the same person: a missed link. An **overlay** is two people commingled in one record: a false merge. Newborns and multiples are a known overlay setting. An **overlap** is one person holding more than one unique identifier across facilities, usually after a merger. SAFER practice 3.2 requires the organization to monitor and remediate those three errors. Repair verbs follow the error: deduplicate a missed link, disentangle an overlay, link an overlap. The lecture leaves care protocols with the clinician.

GAO-19-197 is useful background. Matching across providers still depends on demographics. Even a strong civil identifier leaves refused links in place, because households, newborns, twins, visitors, and reused local numbers still exist.

Today's non-goal is explicit. The morning leaves the cluster EMPI in place. An EMPI auto-merge is a proposal from a system. Identity is the written rule plus the evidence on the pair.

### False merge versus missed link

The two errors are asymmetric in a care setting. `sources.md` already records the ranking: a false merge is usually worse than a missed link, because an overlay can place one person's facts in another person's path. A missed link fragments a record and inflates a count.

A **false split** is the lecture's name for a missed link. A **false merge** is the lecture's name for an overlay when the two people have been collapsed. An **overlap** is the multi-site form of a missed link. Repair of a missed link is a link, with both source rows retained. Repair of a false merge is a disentangle. Transitivity makes a false merge contagious. The cluster file therefore stores refused links.

FHIR `Patient.link` exists because duplicate records are common. A `replaced-by` link marks a record that must no longer be used and points to the surviving record. A `replaces` link on the surviving record points back to the inactive record. `refer` and `seealso` cover index and distributed-record cases. A Patient resource carries zero or more identifiers, each with a system and a value. Two equal strings from two issuers are two identifiers until the systems are known to be the same. `multipleBirth` exists because twins are a known identity hazard.

The identity note states the unit, the accepted links, the refused links, the residual review band, the error the rule is built to refuse, and the residual error that still needs a human. A project that lowers the match threshold to catch missed links often creates overlays. For a care waitlist, the default refuse is the false merge.

### One person is not one row

The sentence is a unit statement. Several rows can belong to one person. A waitlist line that collapsed a parent and a child is one row and two people. An Iqama row and the visitor row it replaces are two rows and one person. A reused clinic number can sit on two rows that are two people. The count that operations can defend is the count of clusters after the rule has run. Both the person count and the row count can be reported. Name the unit, and mark each number as said, counted, or measured.

Sign-in identity remains a different object. A level of assurance says how strongly the cluster checked the person who opened a session. Today's repair is the waitlist person.

Saudi civil-identifier background, kept apart from the case and from any legal opinion: the access language already states that a visitor may hold a different number until an Iqama is issued. SAMA's public appendix treats the leading digit of the Ministry of Interior computer number as a type mark and the last digit as a verification digit. A type change can be a replacement of one person stored as two rows. This chapter pastes no identifier and teaches no check-digit formula.

### Calendar conversion and Umm al-Qura eras

A date is a calendar fact. Digits without a calendar are a string.

ISO 8601-1:2019 specifies representations of Gregorian dates and of times on a 24-hour clock. It excludes non-Gregorian calendars. A string that looks like `YYYY-MM-DD` is a civil day only after the calendar is known. The access language already states the operational rule: convert a Hijri date, then sort and join on the civil day.

The source calendar has to be named because "Hijri" is a family. Unicode CLDR distinguishes several Islamic calendar types. The generic `islamic` type leaves the algorithm unnamed. `islamic-civil` and `islamic-tbla` are tabular calendars with different epochs. `islamic-umalqura` is the Umm al-Qura calendar. `islamic-rgsa` is a Saudi sighting variant.

A **tabular** Hijri calendar uses fixed month-length cycles and a leap-year pattern. Two tabular calendars can still differ by the epoch day. A conversion library default is a claim about the calendar the extract used. A **sighting** calendar follows a reported crescent. A tabular rule cannot reconstruct a sighting date.

**Umm al-Qura** is the Saudi civil Hijri calendar. KACST computes it for civil use. The published astronomical rule has changed by era. R. H. van Gent's reconstruction is the public source this book uses for those eras. Before 1392 AH the historical rule is uncertain. From 1392 AH through 1419 AH the published reconstruction uses a conjunction-timing rule tied to Saudi midnight. From 1420 AH through 1422 AH the month begins when moonset follows sunset at Mecca. From 1423 AH the published rule is: on the 29th of the month, the next day begins a new month only if geocentric conjunction occurs before sunset and the moon sets after the sun; otherwise the month lasts 30 days. A library that applies only the post-1423 rule to an earlier extract can move a month boundary. This lecture names the era. It does not convert a cluster history day, and it does not publish a converted civil day for any Cedarwell or Al-Waha row.

A Hijri day traditionally begins at sunset. Software calendars usually treat the civil day as midnight to midnight so that Hijri dates can sit beside Gregorian appointments. The conversion note names which day-start the extract used. The original Hijri string stays as source evidence. Downstream waits, sorts, joins, and invite-time cutoffs use the civil day after conversion.

The working conversion procedure is: read the era or calendar field the source stored; name the calendar as Gregorian, tabular Hijri, Umm al-Qura, or sighting; for Umm al-Qura, name the era; convert Hijri dates with that named calendar and era; test a month-boundary pair before any converted day is used downstream; keep the original string as source evidence; and use the civil day for wait start, wait end, invite time, sort, and join. The lab files hold the cluster's history dates.

### Clinic codes as Type 2 as-of facts

A clinic code is a catalog fact with a site and a date range. When a hospital changes the code for a specialty, rows written before the change keep the earlier code, and rows written after the change carry the later code.

Kimball's Type 2 slowly changing dimension is the warehouse name for that pattern. A Type 2 change adds a new catalog row. The durable key stays. Each version carries an effective-from stamp, an effective-to stamp, and usually a current-row flag. An **as-of join** attaches the catalog version whose window contains the row's converted civil day. A join to the current-row flag stamps today's specialty onto yesterday's visit. Specialty mix on the fidelity card depends on that mapping. The as-of window is half-open in ordinary warehouse practice: the change day belongs to the new version, and a fact matches one version.

### Point-in-time availability and the as-of join

An invite-time cutoff is the moment a decision was made. A row dated after that moment was not known yet. Using it as a feature is leakage. The Week 1 person split taught the same idea on people. This morning teaches it on the clock.

Three clocks have to stay apart. **Event time** is when the business fact happened. **Processing time** is when a system recorded it. **Availability time** is when the decision path could have known the fact. A letter that arrived on Tuesday and was indexed on Thursday was unavailable to a Wednesday invite. The glossary definition used in this book is the working one: a feature is legal only if it was available at the decision clock. Event time is not availability time.

An as-of join for features keeps only rows whose availability time is at or before the invite-time cutoff, and it attaches catalog facts as of that same clock.

### Guideline versions, MAMA, and MATTER

A label is a claim that a rule was applied to a text. If the rule is unnamed, the label cannot be audited.

Pustejovsky and Stubbs separate the specification from the guidelines. The specification lists the labels. The guidelines tell the annotator how to choose among them, with positive examples, negative examples, and the hard cases. Two projects can share a label set and still produce different labels if the guidelines differ. Each revision is a new version.

The MATTER cycle is the professional loop. Model the task. Annotate a slice. Train only after the labels are stable enough to learn from. Test. Evaluate agreement and error. Revise the guidelines. Then annotate again. Revision is expected. An unversioned revision is the defect.

MAMA sits beside MATTER. Pustejovsky and Stubbs name MAMA as Model–Annotate–Model–Annotate: the babbling phase in which a proposed model is applied to a small slice, inspected, and revised until the specification and the guidelines can be applied twice. Finlayson and Erjavec describe the same subcycle as iterating between modeling and pilot annotation before the full corpus is labeled. MAMA spends human time on the guideline. MATTER spends later time on training and evaluation.

A labeling guideline is an in-force document. An earlier version may have allowed a clerk to treat a phone photograph as a scan, and may have allowed a blank sub-specialty. The current version may require the labeler to read the letter text and to name a source type from the words that appear there. The sample follows the guideline in force on the day of the sample.

An older clerk file remains a record of past practice, a source of disagreement, and a canary-bearing object that stays out of submitted work. Relabeling applies the current guideline. Where the current guideline and a clerk disagree, the current guideline is applied, unless a person with authority adjudicates a named exception.

A label record that a later adapter can trust carries the letter or row key, kept inside the private zone; the label; the guideline version; whether the label is clerk, model, or adjudicated; and the date of the write. Hovy and Lavid state the same tracking habit: keep the annotation procedure inspectable, measure reliability, and treat a changed scheme as a new methodological object. Their 2010 paper is the citation. The arXiv record `1602.05753` is Finlayson and Erjavec on annotation processes and tools. Tomorrow's adapter will learn form from letters. A letter labeled under a superseded source-type rule will teach yesterday's form.

### Agreement, the kappa paradox, and adjudication

A team still needs to know whether the guideline can be applied twice.

**Raw agreement** asks how often two labelers wrote the same label. If one label is rare, two labelers who both miss it can still show high raw agreement. Two raters who both favor one common label will agree often by chance.

**Cohen's kappa** (1960) measures chance-corrected agreement between two raters on a nominal scale. The result is 1 when agreement is perfect, 0 when agreement is what chance would give from the two raters' own label distributions, and negative when the raters systematically disagree. **Fleiss's kappa** (1971) extends the idea to more than two raters. **Krippendorff's alpha** handles any number of raters, missing labels, and more than nominal scales. A report names the coefficient it used.

The **kappa paradox**, named by Feinstein and Cicchetti in 1990, is the case in which raw agreement is high and kappa is low because one label dominates the margins. Chance-expected agreement rises when both raters mostly write the common label. The chance correction then pulls a high raw figure down. A second paradox in the same paper is that kappa can be higher under an asymmetric margin imbalance than under a symmetric one. Cicchetti and Feinstein's companion paper asks the reporter to place positive agreement and negative agreement beside kappa, so a rare source type is not hidden inside one omnibus number. Report raw agreement, kappa, and the label prevalence together.

Kappa is a reliability measure. Validity asks whether the label means what the current guideline says it means. Two clerks can agree with each other and still follow a superseded guideline. High agreement under the wrong rule is a consistent error. Name the guideline in force, then measure agreement, then adjudicate the remaining disagreements.

Landis and Koch (1977) offered verbal bands for kappa and called those bands arbitrary. Prevalence, rater bias, number of categories, and sample size all move kappa. The lecture refuses a universal "0.8 means ready" rule. Agreement is reported with the guideline version, the rater count, the label set, the prevalence, and the disagreement examples that forced a revision.

Today's lab books adjudication and leaves kappa ungraded.

**Adjudication** is a person labeling a row. The work is a write. The sprint books time for it. A model guess, a clerk guess, and an adjudicated label are three different objects. Disagreement is a finding.

### Label budget under the current guideline

A label budget is a scarce human resource. Uncertainty is how unsure the current label is. Settles's active-learning survey calls the habit of buying the highest uncertainty first **uncertainty sampling**.

The current label is the label under the guideline in force. A clerk label from last year is past practice. A model guess is a proposal. Relabel under the current guideline first. Then spend the remaining budget on rows whose current-guideline label is still unsure, or on rows where the current guideline, the clerk, and the sample still disagree. Stop when the next label would not fit. A budget spent on last year's disagreements can buy a consistent error.

### Synthetic samples, fidelity, privacy, and membership inference

A synthetic sample is a set of invented rows that a developer, tester, or partner can use without receiving real letters. The control fails when the generator copied real text, reused a history identifier, or drifted so far from the mix that a later test never sees the rare sub-specialty.

Jordon and colleagues, in the Royal Society survey, treat evaluation of synthetic data as three attributes. **Fidelity** is direct resemblance between the invented sample and the real mix. **Utility** is usefulness for a named task. **Privacy** is how much the sample reveals about the people in the source. A sample can resemble the mix and still be useless for a labeling task that needs the rare sub-specialty present. A sample can be useful for a software test and still copy a real letter. As fidelity rises, privacy often falls.

A **fidelity card** is the local comparison the sample has to pass. In this engagement the card compares specialty mix, phrase frequencies, and label margins. The lecture does not print the card's bounds. Those bounds live on the card the lab opens.

NIST SP 800-188 treats synthetic data as one sharing model among several. Fully synthetic data has no one-to-one mapping onto source rows, and it can still retain disclosure risk because it was derived from non-public information about people.

**Membership inference** is the residual privacy question: given a candidate record the observer already holds, can the observer tell whether that record was in the source used to build the released sample. Shokri and colleagues named that question for trained models in 2017. Stadler, Oprisanu, and Troncoso (USENIX Security 2022) found that synthetic publishing often fails to beat traditional anonymization on the privacy–utility tradeoff, and that outlier records remain vulnerable even when ordinary records look protected. This lecture names the limit. It does not construct an inference procedure. A vendor sentence that says "synthetic, therefore safe to share" stays a claim until the scan, the classification note, the minimization, the fidelity card, and the datasheet have all been applied.

NIST SDNist includes an empirical unique-exact-match check. That check can show a catastrophic leak. A single released sample cannot be certified private by looking at it and declaring it synthetic.

The local privacy test for this morning remains concrete: the rows are invented; no history identifier remains; no planted marker remains; no real letter sentence remains; the scan has run; and the classification note says what was withheld. A sample that matches specialty mix and still copies a letter has failed privacy. A sample that copies no letter and drops the rare sub-specialty has failed fidelity.

### Datasheet for the sample

Gebru and colleagues described a datasheet as a set of questions a dataset creator answers so a later consumer can decide whether the dataset fits a task. The glossary definition used in this book is the working one: purpose, composition, guideline version, withheld fields, recommended uses, and forbidden uses. For this morning the datasheet sits beside the classification note. A partner who wants to train on real letters is a forbidden use. A datasheet that cannot name the withheld fields is unfinished.

### Canary scan before sharing

A canary works because it is rare and planted. If the canary appears where it should not appear, a copy happened.

In this course a watermark or canary is a planted marker that makes a copy recognizable. Week 1 already kept such a marker out of prompts, tickets, repositories, and submitted work. Today the scan refuses a marked file and a file that still carries a history identifier. Either finding refuses the file. A filename that says synthetic is a filename. The classification note describes the gate that actually ran.

Three professional families share the word canary. A **course canary** is a planted string or object whose presence in a derived file, prompt, or repository proves that a source file was copied. Today's scan is this family. A **memorization canary**, in Carlini and coauthors' Secret Sharer work, belongs to later adaptation days. A **tripwire canary**, such as a Thinkst canarytoken, is an intrusion detector. Today's scan is a content gate.

The lecture continues to withhold every marker string. Keep any planted marker out of notes, prompts, and shared samples.

### Classification and minimization before export

Classification is the label that says whether a field may leave the private cloud. The course definition governs: protected health information is information that identifies a patient in the context of care, and the cluster decides which fields count. Catalog entries can be out of date, so the day's classification note is a fresh statement for the fields the export would carry.

In this engagement the identifying fields named for the note are the national identifier, the date of birth, the name, and the phone. Those fields stay in the private zone. A synthetic sample that is fit to share is a different object from the history extract. The classification note says what was classed, what was scanned, what was minimized, and what is not being exported.

Copies inherit class. A log line that prints a phone, a trace that stores a letter, an embedding built from an identifying letter, a backup of the history extract, and vendor telemetry that includes a prompt are copies. Classification before export includes the copies the export path would create.

Background, marked as background and as other than course law: HIPAA and HHS de-identification paths leave a residual risk that is small and above zero. The course uses the cluster's field list and the zone map. NDMO's data-management standards treat classification as an impact assessment. The three zones remain the engagement map.

**Minimization** asks whether this purpose needs a field to be collected, kept, used, or sent. Classification asks what a field is. SDAIA's public PDPL page, HIPAA minimum necessary, GDPR Article 5(1)(c), and the ICO's data-minimisation guidance are background tests. They sit outside a legal opinion and outside the course's law.

Applied to this morning: the identity purpose needs identifying fields inside the private zone. The board purpose needs a person count, the row count beside it, the unit, and the identity rule. The partner or vendor purpose, if later approved, needs a scanned synthetic sample whose note says what was withheld. Public-cloud de-identification fails minimization and residency together, because the identifying fields would leave the zone in order to be transformed elsewhere. The invite-time cutoff is temporal minimization. The label budget sends scarce human labels to uncertain rows under the current guideline.

## 8. Worked example on the parallel case

Return to Cedarwell. The director wants a cleaned waitlist count by Friday. The vendor wants a cloud de-identification and a synthetic sample for a research partner. The coordinator wants a list she can trust on Monday morning. Those are three requests.

The team writes the unit first. The board figure is a count of people waiting for a specialist appointment. The extract row count is a property of the file. The analyst's "four thousand" is a claim until the cluster job has counted people.

The team then inventories identifier hazards from the coordinator's examples, without treating her sentences as measurements.

A parent and a child share a phone and a household civil identifier. The registration desk collapsed them into one waitlist line. That line is one row and two people. The collapse is an overlay. The rule Cedarwell writes keeps them apart. A false merge here would attach a reminder or a status answer to the wrong person.

Two children born on the same day share a phone. They are twins. A phone block proposes them. The comparison vector shows agreement on phone and on date of birth, and disagreement on name and on clinic number. Under an independence assumption the weight would treat those two agreements as separate evidence of one person. Cedarwell's written refuse rule sits above the weight. They remain two people. A reminder path may still use the shared phone as a contact, with consent and delegation recorded separately.

A visitor later received a residency number. The residency row names the visitor number it replaces. Those two rows are one person. The replacement link is accepted as deterministic evidence. Leaving the two rows unlinked would be a duplicate. The cluster file keeps both source rows and the accepted replacement link.

A clinic number was reused after a records migration. Two people carry the same clinic number in different years, with different dates of birth and different names. A clinic-number block proposes them. The decision rule refuses the merge.

After the two-hospital migration, one person still appears under two enterprise identifiers. That pair is an overlap. The cluster job links the overlap when the identity rule says the rows are the same person. The EMPI remains the enterprise home of that repair.

One row stores the given name in Arabic. Another stores a Latin transliteration of a similar name, with a different clinic number and a different date of birth. The written rule treats the Latin spelling as a matching question and refuses the merge when the remaining fields disagree. A third pair shares a default date of birth that registration wrote when the clerk left the field blank. That agreement is weak evidence. The default opens an inspection.

A referential lookup, if Cedarwell later buys one, can confirm that an issued identifier exists. The household refuse rules stay in place after that lookup.

Some dates arrived as Hijri strings. The team names the calendar the source used: Umm al-Qura for a Saudi civil extract, the named tabular calendar if that is what the extract used, or the sighting record if the extract followed a sighting. For Umm al-Qura the team names the era whose rule the extract used. The team converts those dates to civil days, and only then sorts the waitlist and computes waits. A month-boundary pair is tested before any converted day is used downstream. The original Hijri string stays on the source row. Cedarwell dates stay unnamed in this lecture. The conversion note records the calendar name, the era, and the day-start convention. No converted Cedarwell day is published here.

Clinic codes are mapped with the catalog as Type 2 as-of facts. A site that changed a specialty code on a named date is read with that date. The waitlist row joins to the catalog version whose window contains the converted civil day. Invite-time features use availability time. A status row that became available after the invite stays out of that invite's features.

The labeling guideline in force this year reads the letter text. A phone photograph is a photograph when the text says phone or photo. A scan is labeled from scan wording in the letter text. A sub-specialty is filled when the text names it. Last year's clerk file remains in its folder. Each new label is stamped with this year's guideline version, the writer, and the date. Where a clerk label and the current guideline disagree, the current guideline is applied, and a named disagreement is booked for adjudication. The data scientist's report that two clerks already agree on last year's file is a reliability claim about a superseded rule. If most letters share one common source type, the team reports prevalence beside kappa.

The remaining label budget is spent on rows whose current-guideline label is still unsure. The sprint order follows the dependencies. The cluster job runs first. The relabel runs next. The synthetic sample runs after the relabel, because fidelity includes label margins that exist after today's labels. The scan runs last among those four. Adjudication is booked beside the relabel.

The synthetic sample is invented. It uses the operational greeting about as often as the real letters use it, and it copies no real letter. It keeps a rare sub-specialty present at a share the fidelity card can judge. It carries no history identifier. The team then runs the scan. A file that still holds a planted marker is refused. A file that still holds a history identifier is refused. A matching mix with a copied sentence still fails privacy. A clean invented file that drops the rare sub-specialty still fails the card. The team writes the datasheet. Membership inference remains a residual limit.

Classification comes before any export. National identifier, date of birth, name, and phone are classed as protected health information. The history extract stays in the private zone. The vendor's offer to de-identify in the public cloud is refused, because the identifying fields would have to leave the zone in order to be de-identified there. The board receives a person count, the row count beside it, and the identity rule. A research partner, if one is later approved, receives a scanned synthetic sample whose classification note and datasheet say what was withheld.

The who-counts-as-one-patient note states the unit, the accepted links, the refused links, and the duplicate, overlay, and overlap names. The classification note states the class of each identifying field, the scan, the minimization, and the export that was refused. The team reports the counted person figure, the row figure beside it, and the residual review band.

## 9. Judgment under client constraints

Clients often ask for a cleaned count, a shareable sample, and a vendor shortcut in the same meeting. The constraints that bind the answer are the identity rule, the guideline in force, the private zone, the scan, and minimization.

If a director wants the row count because it matches last quarter's slide, the engineer reports both figures and names the unit.

If a coordinator wants every shared phone merged so the reminder list is shorter, the engineer separates contact from identity. A shared phone can remain a contact path.

If a health-information manager wants the EMPI auto-merge accepted as identity, the engineer treats the auto-merge as a proposal. The waitlist rule still writes refused household links.

If a data-integrity lead wants the match threshold lowered so every missed visitor-to-residency pair is caught, the engineer asks what overlays that lower threshold would create. Incomplete replacement evidence waits in the residual review band.

If a vendor offers a referential lookup as a complete identity repair, the engineer accepts the lookup as one match family and keeps the household refuse rules.

If a privacy officer wants a synthetic sample by the afternoon, the engineer still scans, still classifies, still minimizes, and still writes the datasheet. A synthetic offer is still classified and minimized.

If a vendor offers a public-cloud de-identification, the engineer asks where the identifying fields would be processed. De-identification that begins by exporting protected health information has already crossed the zone. This is an engineering constraint of the engagement. Legal advice sits outside this chapter.

If a data scientist wants to skip adjudication because a model can label the letters, the engineer asks which guideline the model was shown. A model can propose. A person adjudicates when the rule says a person labels the row. A kappa computed against last year's clerk file is a reliability figure for a superseded rule. A high raw agreement with a low kappa is a prevalence finding, reported with both numbers.

If a leader wants the waitlist cleaned by dropping anyone with a failed check digit, the engineer refuses that drop. The person remains a person.

If a research partner asks for the history extract because the synthetic sample might miss the real mix, the engineer keeps the extract in the private zone. An imperfect sample is a fidelity finding.

The evidence that would change a decision is specific. A catalog alias, a replacement field that fails to name the earlier visitor number, a source statement that the extract used a tabular calendar or an earlier Umm al-Qura era, a fidelity card with different comparisons, or a classification ruling that adds a field would change the corresponding decision. Until that evidence arrives, the written rule stands.

## 10. How this appears in Al-Waha, as questions, using only already-released facts

The Al-Waha Health Cluster is the rehearsal client. This section asks questions. It does not answer them. Use only facts already released by this morning.

Week 1 left `p-waitlist` open. The later diagram called that open item a split identity: duplicate rows, and one person stored as two. Week 2 Day 1 used the word identity for the sign-in note. Today's identity check is the waitlist person.

The Week 3 Day 1 background already states several identity patterns in the history. An Iqama row whose replacement field names a visitor number is one person stored as two rows. A mother and a newborn can share a national identifier and stay two people. Twins can share a phone. A clinic number can be reused. Linking every shared national identifier, phone, or clinic number would merge those people. The cluster job links only the rows that are the same person.

The same background states the day's products: one person-level waitlist, a label sample under the current guideline, and a synthetic sample that passes the fidelity card. Patient data stays off the external model. Identifying fields stay in the private zone. The data request is approved. An export needs a classification check. The background also names invite-time features and a label budget as parts of today's job.

Ask yourself, and do not write the lab answer here:

- What unit does a waitlist count need, and why can a row count disagree with that unit?
- Which released identity patterns would a "merge on any shared field" rule mishandle?
- Which hospital error name fits a missed replacement link, and which name fits a collapsed mother and newborn?
- How is today's waitlist identity job different from the Week 2 sign-in note?
- Which match family fits a replacement field, and which family still needs the written refuse rules after a referential lookup?
- Why must a Hijri date be converted before a wait, a sort, or a join, and why must the calendar and the Umm al-Qura era be named?
- Why must a clinic code be read as of the row's civil day, and why must an invite-time feature have been available at the decision clock?
- Which labeling guideline is in force for today's sample, and what does an older clerk file still represent?
- Why is agreement among clerks insufficient until the guideline in force is named, and why should prevalence be reported beside kappa?
- Where should a remaining label budget be spent after the current guideline has been applied?
- What does a fidelity card compare, and why is a matching mix still not enough if a real letter was copied?
- What residual privacy question remains after a sample is called synthetic?
- What must a scan refuse before a sample is shared, and which identifying fields need a class before any export?
- What does minimization withhold from a board figure and from a partner sample, and what must a datasheet name?
- Why does a removal flag stay a proposal until the list-hygiene rule has been applied?

The lab will put the history, the guideline, the catalog, the fidelity card, and the classification template in front of you. Discover the values there. Leave converted dates, cluster outputs, marker strings, national identifiers, and fidelity bounds in those files.

## 11. Failure modes of weak FDE work, generic, not the day's hidden trap

Weak work on a day like this is usually a unit error, a sharing error, or a version error. The patterns below are generic.

**Counting the file and calling it the population.** The engineer reports the row count because the spreadsheet is easy to total. Operations cannot find the people.

**Merging on the first shared field that looks unique.** The engineer treats a phone, a household identifier, or a clinic number as a primary key. Households, twins, and reused numbers collapse into an overlay.

**Treating a default date, a filler phone, or a Latin spelling difference as identity.** Placeholder agreement creates false links.

**Splitting on a replacement the source already recorded.** One person remains two rows: a duplicate.

**Treating an EMPI auto-merge or a referential hit as identity.** Households that the index proposed become overlays. A lookup that confirms an issued identifier still leaves reused local numbers in place.

**Lowering the match threshold to clear missed links.** Households and twins enter the auto-link band. Overlays appear.

**Sorting mixed calendars as text, converting with an unnamed library default, or applying one Umm al-Qura era to every Hijri year.** Month boundaries move.

**Joining every history row to today's clinic code, or using a feature that was unavailable at the decision clock.** Specialty mix and invite-time features then describe a later world.

**Keeping last year's labels, spending the label budget on last year's disagreements, or reporting kappa against last year's guideline.** Agreement under a superseded rule is a consistent error.

**Calling a model label an adjudicated label.** Disagreement disappears from the record.

**Sharing a sample that was never scanned, calling a synthetic filename a privacy control, or skipping the datasheet.** A planted marker, a history identifier, or a copied letter can still sit in the file.

**Exporting before classification, or exporting the history extract because the partner asked for the real mix.** Identifying fields leave the private zone.

**Treating a removal flag as a delete, using tomorrow's row as today's feature, or asking a language model to resolve identity.** A later audit cannot reconstruct the person. The live path cannot see future facts. History rows in a prompt cross the zone.

A strong engineer writes the unit, the refused links, the calendar name and era, the as-of catalog join, the guideline version, the scan, the class, the datasheet, and the minimized export.

## 12. Field checklist

Use this list on a client morning that looks like today. Tick the decision, then do the work.

- The decision and the unit are named. People, rows, letters, and visits stay distinct.
- Identifier hazards are listed: shared household identifiers, shared phones, replaced visitor numbers, reused clinic numbers, Arabic and transliterated names, blank or default values, and weak check digits.
- The match family is named: deterministic, probabilistic, or referential. Accepted links and refused links are both written down.
- The EMPI error is named: duplicate, overlay, or overlap. The care-path refuse is the overlay, and the missed link is still repaired.
- Hijri dates are converted with a named calendar and, for Umm al-Qura, a named era. A month-boundary pair is tested. Converted history days stay in the files that hold them.
- Clinic codes are mapped as Type 2 as-of facts. Invite-time features respect availability time.
- The labeling guideline in force is named, and the sample follows it. Each label carries a version stamp. Agreement is measured only after that guideline is named. Prevalence is reported beside kappa.
- The remaining label budget is spent on rows whose current-guideline label is still unsure.
- The synthetic sample is invented and judged on the fidelity card. Privacy is checked separately. Membership inference is named as a residual limit. The datasheet is written.
- The scan runs before sharing. Identifying fields are classified before export. The export is minimized to the approved purpose.
- The who-counts-as-one-patient note and the classification note can be read without the author.
- No marker string, national identifier, converted history date, or real letter is pasted into a prompt, a ticket, or a shared note.

## 13. Artifact standard for the written piece that day produces

Today produces two written pieces, and a sample datasheet beside the classification note. The professional bar is the catalog bar: evidence separated from claims; a decision with the refused options; named non-goals; a handover that does not need the author; and a source for every number, quote, and gate.

### Who-counts-as-one-patient note

**Purpose.** A definition a coordinator, a data engineer, an EMPI owner, and a later evaluator can apply without reopening the argument.

**Must contain.** The unit: one patient is one person. The evidence fields and the role of each field. The match family used for each accepted link. Accepted links, including a replacement of a visitor number by a residency number. Refused links, including a shared household identifier, a shared twin phone, a reused clinic number, and a default-value agreement. The hospital error names: duplicate, overlay, and overlap. The residual review band. The error the rule is built to refuse. Source files or catalog rules, named without pasting identifiers.

**Must not claim.** A row count as a patient count. A shared field as identity. An EMPI auto-merge as identity. A referential hit as a finished refuse rule. Sign-in assurance as a waitlist repair. A failed check digit as a removed person. A language model as the cluster job.

**Traceability.** A later reader can take a candidate pair and say whether the note would link it, refuse it, or send it to review. The waitlist figure cites this note.

### Classification note and sample datasheet

**Purpose.** A sharing and export decision a privacy reviewer and an engineer can apply.

**Must contain.** Each identifying field the day's work touched, with its class. The zone that may hold protected health information. The scan that ran, and what it refuses. The minimization: which purpose the export serves, and which fields that purpose does not need. What is not being exported. The datasheet fields: purpose, composition, guideline version, withheld fields, recommended uses, and forbidden uses.

**Must not claim.** A synthetic filename as a classification or as a privacy proof. Public-cloud de-identification when identifying fields would have to leave the private zone. A scan that the note cannot describe. A partner request for the real mix as a reason to export the history extract. A membership-inference procedure, or a claim that the residual limit has vanished.

**Traceability.** The classification matches the catalog's intent and the zone map. The scan statement matches the gate that actually ran. A reviewer can say which file may leave and which file stays.

Reviewers look for the five catalog habits. Refused options are named. Non-goals include rebuilding the cluster EMPI, rebuilding the sign-in service, and training an extractor on real letters. Every figure is said, counted, or measured.

## 14. Bridge into that day's `Student_Copy`

Open `Version 02/Week 03/Day 01/Student_Copy` after this chapter. Start with `00-background.md`. That page says what the earlier days finished and what today leaves: one person-level waitlist, a label sample under the current guideline, and a synthetic sample that passes the fidelity card.

Follow the numbered chapters in order. Chapters 00 through 04 are reading and one demo. The first file you replace is named in the student copy. Run a check only when the finish chapter says to run it.

Define one patient in your own sentences, using the history patterns the background already released. Class the identifying fields before any export. Say why a row count and a patient count can disagree, and what a fidelity card compares. Leave marker strings, national identifiers, converted dates, and fidelity bounds in the files that hold them. Leave `Solution_Copy` closed until the finish chapter says the day is done.

The expert companion for this day holds the remaining match-family, calendar-era, as-of, annotation, agreement, synthetic-privacy, datasheet, and 2024–2026 MPI reading. Open it after this chapter, or after the lab. It does not do the lab.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why is a patient a person, and what evidence do rows and identifiers provide?
2. Give one false merge and one false split, name the hospital error word for each, and name the operational harm of each.
3. What distinguishes a deterministic match, a probabilistic match, and a referential match?
4. What is a comparison vector, and why does a possible-match band exist?
5. Why does a replacement field justify a link that a shared phone does not, and why do Arabic transliteration and default values need their own matching rules?
6. Why does the independence assumption fail for household fields?
7. What goes wrong if Hijri dates are sorted as text against Gregorian dates, and why must the calendar and the Umm al-Qura era be named?
8. Why is a clinic code a Type 2 as-of fact, and why must a feature's availability time sit at or before the decision clock?
9. Why does today's sample follow the guideline in force, what does MAMA add beside MATTER, and what does a version stamp record?
10. Why is kappa a reliability check, why is it measured only after the guideline is named, and what is the kappa paradox?
11. What do fidelity, utility, and privacy each test on a synthetic sample, and why does membership inference remain a residual limit after a file is named synthetic?
12. What must happen before a derived file is shared, and before any export of identifying fields? What does minimization withhold, and what must a datasheet name?
13. Which notes does today leave, and what must a later reader be able to do with each?

### Transfer prompt

Think of a waitlist, a membership roll, a claims queue, or a permit register in your own organization. Write the unit of the count, two identifier hazards a naive merge would mishandle, the hospital or registry error name for each hazard, the match family you would use, the calendar or code-version hazard that would distort a clock, the guideline version you would stamp on a label, and the sharing gate you would insist on before a sample left the building. Name what minimization would withhold from that sample, and what the datasheet would forbid. Do not use Al-Waha files. Do not paste personal data.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail. Course laws stay fictional. Saudi, HIPAA, GDPR, and NIST pages are background. Nothing here is legal advice. The expert companion carries the remaining notes and the citation repair sheet.

**Record linkage and Fellegi–Sunter**

- Fellegi and Sunter, 1969. https://doi.org/10.1080/01621459.1969.10501049
- Author PDF: https://www.cs.cornell.edu/~shmat/courses/cs6434/fellegi-sunter.pdf
- Winkler, Census Bureau overview, 2006. https://www.census.gov/content/dam/Census/library/working-papers/2006/adrm/rrs2006-02.pdf
- Christen, *Data Matching*, 2012. https://link.springer.com/book/10.1007/978-3-642-31164-2

**EMPI, false merge, missed link, and 2024–2026 matching**

- ONC, 2025 SAFER Guide: Patient Identification. https://healthit.gov/resources/2025-safer-guide-patient-identification/
- AHIMA duplicate-rate white paper. https://www.ahima.org/media/m1pldevh/ahima-pim-whitepaper.pdf
- GAO-19-197. https://www.gao.gov/products/gao-19-197
- CDC IIS patient-level de-duplication best practices, February 2025. https://www.cdc.gov/iis/media/pdfs/2025/02/De-Duplication_Best_Practices_Report.pdf
- HL7 Interoperable Digital Identity and Patient Matching, STU 2. https://www.hl7.org/fhir/us/identity-matching/STU2/

**FHIR identity objects**

- FHIR Patient. https://www.hl7.org/fhir/patient.html
- Identifier use. https://www.hl7.org/fhir/valueset-identifier-use.html
- Link type. https://www.hl7.org/fhir/codesystem-link-type.html

**Hijri, Umm al-Qura eras, and ISO 8601**

- ISO 8601-1:2019. https://www.iso.org/standard/70907.html
- CLDR Islamic calendar types. https://cldr.unicode.org/development/development-process/design-proposals/islamic-calendar-types
- van Gent, Umm al-Qura rules and eras. https://webspace.science.uu.nl/~gent0113/islam/ummalqura_rules.htm
- ICU4X Umm al-Qura. https://unicode-org.github.io/icu4x/rustdoc/icu/calendar/cal/hijri/struct.UmmAlQura.html

Name the calendar and the era. Leave converted days off a cluster note.

**Annotation guidelines, MAMA, MATTER, adjudication, and kappa**

- Pustejovsky and Stubbs, 2012. https://www.oreilly.com/library/view/natural-language-annotation/9781449332693/
- Hovy and Lavid, 2010. https://www.cs.cmu.edu/~hovy/papers/10KNS-annotation-Hovy-Lavid.pdf
- Finlayson and Erjavec, annotation processes and tools. https://arxiv.org/abs/1602.05753
- Cohen, 1960. https://doi.org/10.1177/001316446002000104
- Feinstein and Cicchetti, kappa paradox, 1990. https://pubmed.ncbi.nlm.nih.gov/2348207/
- Artstein and Poesio, 2008. https://aclanthology.org/J08-4004/
- Settles, uncertainty sampling. https://burrsettles.com/pub/settles.activelearning.pdf

**As-of facts**

- Kimball, Type 2 slowly changing dimension. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/

**Synthetic fidelity, utility, privacy, membership inference, and datasheets**

- NIST SP 800-188. https://csrc.nist.gov/pubs/sp/800/188/final
- NIST SDNist. https://www.nist.gov/services-resources/software/sdnist-synthetic-data-report-tool
- Jordon et al. Fidelity, utility, and privacy. https://arxiv.org/abs/2205.03257
- Stadler, Oprisanu, Troncoso, 2022. https://www.usenix.org/conference/usenixsecurity22/presentation/stadler
- Shokri et al., membership inference, 2017. https://arxiv.org/abs/1610.05820
- Gebru et al., datasheets for datasets. https://cacm.acm.org/research/datasheets-for-datasets/

**Canaries**

- Carlini et al., Secret Sharer, 2019. https://www.usenix.org/conference/usenixsecurity19/presentation/carlini
- Carlini et al., extraction, 2021. https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting
- Thinkst canarytokens. https://help.canary.tools/hc/en-gb/articles/10905485310109-Canarytoken-Overview-and-Use-Cases

**PHI classification, minimization, and Saudi identifier background**

- HHS de-identification. https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html
- HHS minimum necessary. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html
- SDAIA PDPL overview. https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx
- SDAIA minimization guideline. https://sdaia.gov.sa/Documents/MinmumPDGuideline.pdf
- NDMO standards. https://sdaia.gov.sa/en/SDAIA/about/Documents/DataManagementPersonalDataProtectionStandards.pdf
- SAMA Rulebook Appendix C, identifier types as background. https://rulebook.sama.gov.sa/en/appendix-c-0
- ICO data minimisation. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/

**Course anchors**

- Access language: convert a Hijri date. An Iqama can replace a visitor number.
- Frameworks, glossary, and artifact catalog.

Tomorrow the ruling is signed. Identity and labels have to be honest before an adapter is allowed to learn form from letters. Hours-like facts will stay on retrieval. The cloud fine-tune will stay closed. Today's person-level waitlist is the unit those later scores will need.
