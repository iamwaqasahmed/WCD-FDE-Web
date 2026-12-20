# Week 3, Day 01 — One person is not one row

Read this chapter before you open the day's `Student_Copy`. It teaches the idea of the morning. It does not do the lab.

The engagement has already arrived, measured, proved a thin slice, signed people in, connected feeds, tested, and deployed. Week 3 begins when the data request is approved. The first honest job is to decide who counts as one patient.

## 1. Field vignette on a parallel case

The operations director of the Cedarwell Clinic Group wants a waitlist number the board can repeat. Cedarwell is an invented private clinic group with two hospitals, a day-surgery centre, and outpatient rooms. Nothing in this vignette is a real patient's record.

The Monday extract is a spreadsheet of waitlist rows: clinic number, civil identifier when captured, phone, name, date of birth, site, specialty, and date. The director's note says the group has "about four thousand people waiting." The analyst counted the rows and wrote that figure on the first slide.

A coordinator who works the list every morning does not trust it. She can point at a parent and a child who share a phone and a household civil identifier, and who were collapsed into one waitlist line because the registration desk treated the household as the unit. She can point at two children born on the same day who share a phone and remain two people. She can point at a visitor whose later residency number replaced an earlier visitor number, and who now appears twice. She can point at a clinic number that was reused after a records migration. She can also point at dates that some source systems stored on the Hijri calendar and that a later join treated as text.

The health-information manager uses a second vocabulary for the same morning. Two clinic numbers for one visitor are a **duplicate**. The collapsed parent-and-child line is an **overlay**. After the records migration, one person still holding two enterprise identifiers across the two hospitals is an **overlap**. The coordinator's list is already a daily error queue. The board slide is a row total.

The director asks the embedded team for a cleaned count by Friday. A vendor offers to take the extract, "de-identify it in the cloud," and return a synthetic sample for a research partner. The clerk file of referral letters still sits in a shared folder. Last year's labeling guideline treated a phone photograph of a letter as a scan, and it allowed the sub-specialty to stay blank. This year's guideline, already issued, reads the letter text and names the source type from the words in that text. A data scientist reports that two clerks "already agree" on last year's file and asks why a relabel is needed.

The first question is who counts as one patient. The second is which guideline is in force for the labels. The third is what may leave the private zone after a scan, a classification, and a minimization. A row count is a claim about a file. A patient count is a claim about people. Those two claims may disagree until the identity rule is written down.

## 2. Why this day exists in an FDE engagement

Week 1 left an open item on the waitlist: duplicate rows, and one person stored as two. Week 2 used the word identity for sign-in. Today's identity job asks whether two history rows describe the same human being.

An FDE engagement reaches this day when a later model, evaluation, or board figure would otherwise rest on a dishonest unit. A wait counted in rows will disagree with the wait people live. A row-split DNA model can place the same person on both sides of a cut. A synthetic sample that copies a real letter is a disclosure. Last year's labels will train tomorrow's extractor on yesterday's rule.

Waitlist identity is a matching rule, a conversion, and a written definition. In a hospital cluster that job lives next to an **enterprise master patient index**, or EMPI: the enterprise record of which local records belong to one person. This morning leaves that index in place. It writes the identity rule the waitlist count will use, in language a later EMPI owner can read.

Sharing is a separate decision from cleaning. Classification says what a field is. **Minimization** says whether this purpose needs that field to leave. A scan comes before sharing. A calendar name comes before a wait. A guideline version stamp comes before a label is treated as quality.

The competency under the heaviest load today is data integrity under a care constraint. The engineer who counts the spreadsheet and ships the vendor sample has finished a file job. The engineer who writes the unit, the refused links, the calendar, the guideline version, the scan, the class, and the minimized export has finished the morning.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Define one patient as one person, and keep a row, an identifier, a cluster, and an EMPI identifier as separate objects.
2. Apply identity resolution with a written rule, including household identifiers, replaced visitor numbers, twins, and reused clinic numbers.
3. Describe Fellegi–Sunter linkage as a comparison vector, a match weight, and three dispositions: link, possible link, and non-link.
4. Name the hospital errors: a missed link as a duplicate or an overlap, and a false merge as an overlay; and state why a care path refuses the overlay first.
5. Convert a Hijri date with a named calendar — tabular, Umm al-Qura, or sighting — before any wait, sort, or join.
6. Stamp a label with the guideline version in force, and keep clerk, model, and adjudicated labels as three objects.
7. Distinguish raw agreement from chance-corrected agreement, and treat kappa as a reliability check after the guideline is named.
8. Judge a synthetic sample on fidelity, utility, and privacy as three tests, and refuse the claim that a synthetic filename is a privacy control.
9. Distinguish a course canary from a memorization canary and a tripwire canary, and scan before sharing.
10. Classify identifying fields, minimize the export, and write a who-counts-as-one-patient note and a classification note that a later reader can act on.

## 4. Prerequisites, and a statement that the chapter does not cover the lab steps

You should already be able to separate a claim, a request, and a fact. You should already know what in force means, the three zones, and that protected health information stays in the private zone. You should already know that Week 1 left the waitlist open as a split-identity problem, that Week 2 Day 1 used identity for the sign-in note, that a Hijri date is converted, and that a watermark stays out of prompts and submitted work.

This chapter does not cover the lab steps. It does not name the day's files to replace, the commands to run, the check messages, or the values that live in the history extract. Those belong to the `Student_Copy`. The chapter teaches the decision. The lab is where you apply it to the cluster's files.

## 5. Mental model

Hold eight objects apart.

A **row** is one line in a file and is evidence of a recording event. A **person** is one human being; a patient, in this engagement, is one person. An **identifier** is a field that often points at a person: a clinic number, a civil identifier, a phone, a name, a date of birth. Identifiers can collide, be reused, be shared inside a household, or change when a visitor number is replaced by a residency number. A **cluster**, in identity work, is the set of rows the rule has decided belong to one person. A shared field opens an inspection.

An **EMPI** is the enterprise index that says which local records belong to one person. The EMPI identifier is a distinct object from a clinic number. Today's waitlist cluster is a person-level view written for this count. A later EMPI owner can read it. The morning leaves the enterprise index in place.

Hospital identity work uses three error names. A **duplicate** is two or more medical record numbers for the same person: a missed link inside one facility. An **overlay** is two people commingled in one record: a false merge. An **overlap** is one person holding more than one unique identifier across facilities, usually after a merger.

A **guideline version** stamps which labeling rule produced a label. A **synthetic sample** is a set of invented rows. **Fidelity** is resemblance to the operational mix. **Utility** is usefulness for a named task. **Privacy** is how little the sample reveals about the people in the source. A **canary**, in this course, is a planted marker that makes a copy recognizable. A **classification** says whether a field may leave the private zone. **Minimization** says the export carries the smallest set the approved purpose needs.

If those objects collapse, the later week inherits the collapse. A model trained on merged mothers and newborns will learn a household. An evaluation scored on rows will hide a person. An unscanned sample carries whatever the source file still held. A clerk file treated as gold will teach a superseded source-type rule.

## 6. Decision rules and heuristics

Use these rules in order. Defend them in a design review.

**Name the unit before you count.** A waitlist decision counts people. A letters decision may count letters. Write the unit on the note. A count without a unit is a claim.

**A shared identifier opens an inspection.** Households share phones. Parents and newborns can share a civil identifier. Twins can share a phone. A clinic number can be reused. The merge waits for the written rule.

**A replacement link is a different kind of evidence.** When a later residency number names the earlier visitor number it replaces, that pair is one person stored as two rows. Treat the replacement field as a join key for that pair.

**Keep people apart when the rule says they are apart.** A mother and a newborn stay two people when a household identifier matches. Twins stay two people when a phone matches. Two people who inherited the same clinic number after reuse stay two people.

**Name the EMPI error.** A missed link is a duplicate inside one facility, or an overlap across facilities. A false merge is an overlay. Write the refused links. In a care path, refuse the false merge first, and still repair the missed link.

**Keep the possible-match band.** Incomplete evidence stays in clerical review. A binary merge on a shared phone has nowhere to put twins. A rule that sends every pair to review has left the identity job unfinished.

**Convert the calendar, and name it.** A Hijri date is converted to a civil day before sort, join, or wait. Name tabular, Umm al-Qura, or sighting. ISO-looking digits become a Gregorian civil day only after the calendar is known. Test a month boundary.

**A catalog code follows the site and the date.** Rows before a named code change and rows after it are read with the catalog rule for that site.

**The guideline in force labels the sample, and the label carries a version stamp.** An older clerk guideline records last year’s practice. Relabeling is a new write under the current version.

**Measure agreement after the guideline is named.** Raw agreement and kappa answer reliability questions. Agreement under a superseded rule is a consistent error. Adjudication is booked time.

**Invented rows resemble the mix and stay invented.** Judge the sample on the fidelity card. Check privacy separately. A copied real letter fails even if the mix looks right.

**Scan before you share. Classify before you export. Minimize the export.** The scan refuses a planted marker and a history identifier. National identifier, date of birth, name, and phone stay in the private zone. The board figure is a person count with the rule cited. A partner path receives a scanned synthetic sample, or it receives nothing.

**A removal flag is a proposal.** The person remains in the cluster file until the rule that owns removal has been applied.

**A feature dated after the decision was unknown at decision time.** An invite-time cutoff keeps later rows out of that invite’s features.

**Spend labels where the current label is unsure.** The budget buys the highest uncertainty first and stops when the next label would not fit.

**Finish the matching rule before a heavier method.** Do the matching rule, the conversion, the relabel, the sample, and the scan.

## 7. Technical foundations at working professional depth

### Identity resolution at working depth

Identity resolution, also called record linkage or entity resolution, decides whether two records refer to the same real-world entity. In a hospital cluster the entity is a person. Peter Christen’s data-matching process names five stages: preprocess, index, compare, classify, and evaluate. This morning’s operational form is normalize, block, decide, cluster, and evaluate.

**Normalize.** Names are compared after a stated folding of case, spacing, and punctuation. Phones are compared after a stated folding of country codes and separators. Dates are compared after calendar conversion. Identifiers are compared as identifiers, including any check-digit field the source stored. A failed check digit marks the identifier as weak evidence. The person remains a person. ONC’s patient-identification guidance treats check digits as a control that can catch a mistyped number. The waitlist keeps the human being.

**Block.** Blocking proposes candidate pairs so the job avoids comparing every row with every other row. Pairwise comparison is quadratic. A block might be "same clinic number at the same site," "same civil identifier," or "same phone and same date of birth." A block is a search strategy with a miss cost. A clinic-number block misses a person whose number changed and proposes two people who reused a number. A phone-only block proposes twins. A household-identifier block proposes a mother and a newborn. Multi-pass blocking reduces missed candidates. Blocking proposes. The written rule decides.

**Decide.** Deterministic rules use exact stated conditions, such as a replacement field that names the earlier visitor number. Probabilistic rules score agreement across several fields. Healthcare identity work usually needs both.

Fellegi and Sunter’s 1969 theory is the classical frame for that third stage. Two files are populations whose records may or may not describe the same person. A comparison of a pair produces a **comparison vector**: coded agreements and disagreements on each characteristic. Some vectors are common among true matches and rare among true non-matches. Some are common in both classes, as when the only agreeing field is a shared household phone or a common surname.

For every such vector the linkage rule assigns three dispositions: **link**, **possible link**, and **non-link**. Two error probabilities are fixed in advance: the probability of linking an unmatched pair, and the probability of non-linking a matched pair. Among rules that meet those error levels, the optimal rule minimizes the probability of a possible link, because a possible link costs clerical review. If the possible-link mass is large, the linkage process is of doubtful operational use. A rule that forces every pair into match or non-match has removed the only place twins and incomplete records can wait.

William Winkler’s Census Bureau overview restates the rule operationally. A **match weight** is a likelihood ratio: the probability of the observed agreement pattern among true matches, divided by the probability of that pattern among true non-matches. In Winkler’s notation the weight is \(R = P(\gamma \mid M) / P(\gamma \mid U)\), where \(\gamma\) is the comparison vector, \(M\) is the class of true matches, and \(U\) is the class of true non-matches. A high weight is a match. A low weight is a non-match. The middle band is clerical review. Thresholds come from the error bounds the organization is willing to accept. A vendor’s default threshold is a product setting. A clinical safety case needs the error bounds the organization accepted.

Frequency weights matter. Agreement on a rare name is stronger evidence than agreement on a common name. Agreement on a reused clinic number is weak evidence, because reuse is a known local defect. An **m-probability** is the chance of seeing this agreement pattern when the pair is a true match. A **u-probability** is the chance of seeing the same pattern when the pair is a true non-match. Those probabilities can be estimated, including by expectation-maximization, only when the pair set contains a usable match class. A waitlist extract with a handful of true duplicates and many household collisions is a poor unsupervised training set. Deterministic replacement links and refused household links still have to be written as rules.

Two caveats belong beside the weight. Classical weights often assume that comparison outcomes on different fields are conditionally independent given match status. That is the naive-Bayes assumption. Household phones, shared civil identifiers, and reused clinic numbers violate it. A mother and a newborn can share a civil identifier and a phone. Twins can share a phone and a birth date. Those agreements are real, and they are dependent evidence of a household. A weight that treats a shared phone as independent evidence of identity will over-link twins and households. A written refuse rule has to sit above the weight. Otherwise the clerical band fills with households, and a tired reviewer merges them to clear the queue.

The second caveat is operational. Clerical review is expensive. A rule that sends most pairs to review has left the identity job unfinished. The possible-match region is where adjudication belongs. The identity note names the residual review band.

**Cluster.** Once pairs are accepted, the job forms clusters. Transitivity is a hazard: if A links to B and B links to C, a naive clusterer puts A and C together. That is correct only when every accepted link is a true same-person link. One false merge in the chain can collapse a household, a set of twins, or two people who reused a clinic number. Write the refused links as carefully as the accepted links.

**Evaluate.** Christen treats clerical review as part of evaluation. Measure false matches and false non-matches on a reviewed sample. Record the review cost. Record the residual possible-match band. A waitlist figure that cannot name those three facts is still a claim.

### EMPI, duplicates, overlays, and overlaps

ONC’s 2025 SAFER Patient Identification guide recommends an enterprise-wide master patient index before data are imported. The EMPI holds demographics and medical record numbers, including multiple numbers when different parts of the organization issue their own. The EMPI assigns a unique identifier that is distinct from the medical record number. Registration staff look for an existing record before they create a new one. High-similarity records that fail to match because demographics are missing go to manual review. The matching algorithm is typically probabilistic. Policies are reviewed at least annually.

AHIMA’s names are the vocabulary a health-information manager will use. A **duplicate** is two or more medical record numbers for the same person: a missed link. The waitlist over-counts, and reminders can go twice. An **overlay** is two people commingled in one record: a false merge. Care facts can attach to the wrong person. Newborns and multiples are a known overlay setting, which is why a shared household identifier cannot close a merge. An **overlap** is one person holding more than one unique identifier across facilities, usually after a merger. A cluster waitlist that counts overlaps as two people will over-count.

SAFER practice 3.2 requires the organization to monitor and remediate duplicates, overlays, and overlaps. Error queues are daily work. After a merge, clinicians are told what care was delivered while the records were wrong. That clinical-safety step is an operational fact. The lecture leaves care protocols with the clinician. The engineer owns the identity rule, the error queue, and the audit trail. Repair verbs follow the error: deduplicate a missed link, disentangle an overlay, link an overlap. A one-time cleanup that leaves registration unchanged will refill the queue.

GAO-19-197 is useful background. Matching across providers still depends on demographics. Inaccurate, incomplete, or inconsistently formatted names and dates make matching fail. No single identifier or algorithm closes the problem. Even a strong civil identifier leaves refused links in place, because households, newborns, twins, visitors, and reused local numbers still exist.

Today’s non-goal is explicit. The morning leaves the cluster EMPI in place. It writes the identity rule the waitlist count will use, and it refuses a merge-on-any-shared-field shortcut that an untuned EMPI would also refuse. An EMPI auto-merge is a proposal from a system. Identity is the written rule plus the evidence on the pair.

### False merge versus missed link

The two errors are asymmetric in a care setting. `sources.md` already records the ranking: a false merge is usually worse than a missed link, because an overlay can place one person’s facts in another person’s path. A missed link fragments a record and inflates a count. Both are defects. The identity note still names which residual error the rule leaves for human review.

A **false split** is the lecture’s name for a missed link. A **false merge** is the lecture’s name for an overlay when the two people have been collapsed. An **overlap** is the multi-site form of a missed link.

A missed link leaves one person as two clusters. Counts inflate. Work duplicates. Repair is a link, with both source rows retained. A false merge puts two people in one cluster. Counts deflate. The more serious harm is attachment: the wrong person can receive a letter, a reminder, a booking, or a status answer. Repair is a disentangle, which is harder after downstream systems have written onto the merged cluster.

Transitivity makes a false merge contagious. One bad link can pull a third row into the cluster. The cluster file therefore stores refused links.

Repair is a later act, distinct from the original decision. FHIR `Patient.link` exists because duplicate records are common. A `replaced-by` link marks a record that must no longer be used and points to the surviving record. A `replaces` link on the surviving record points back to the inactive record. `refer` and `seealso` cover index and distributed-record cases. A waitlist cluster file that keeps accepted links, refused links, and source rows can still be audited. A destructive merge that overwrites two rows into one and drops the refused pair cannot.

FHIR also separates the person from the identifier. A Patient resource carries zero or more identifiers, each with a system and a value. Two equal strings from two issuers are two identifiers until the systems are known to be the same. Identifier use can be usual, official, temporary, secondary, or old. `multipleBirth` exists because twins are a known identity hazard. A shared identifier value is evidence. The person is the resource.

The identity note states the unit, the accepted links, the refused links, the residual review band, the error the rule is built to refuse, and the residual error that still needs a human. A project that lowers the match threshold to catch missed links often creates overlays. For a care waitlist, the default refuse is the false merge. Missed links remain defects and go to review when the evidence is incomplete.

### One person is not one row

The sentence is a unit statement. Several rows can belong to one person. A waitlist line that collapsed a parent and a child is one row and two people. An Iqama row and the visitor row it replaces are two rows and one person. A reused clinic number can sit on two rows that are two people.

The count that operations can defend is the count of clusters after the rule has run. The count of rows is a property of the extract. Both numbers can be reported. Name the unit, and mark each number as said, counted, or measured. A director’s preferred figure stays a claim until the person count exists.

Sign-in identity remains a different object. A level of assurance says how strongly the cluster checked the person who opened a session. A strongly signed-in session can still point at the wrong waitlist person if the history was merged on a household identifier. Today’s repair is the waitlist person.

### Calendar conversion

A date is a calendar fact. Digits without a calendar are a string.

ISO 8601-1:2019 specifies representations of Gregorian dates and of times on a 24-hour clock. It excludes non-Gregorian calendars. A string that looks like `YYYY-MM-DD` is a civil day only after the calendar is known. The access language already states the operational rule: convert a Hijri date, then sort and join on the civil day. Text sorting of mixed strings produces an order that no clinic lived.

The source calendar has to be named because "Hijri" is a family. Unicode CLDR distinguishes several Islamic calendar types. The generic `islamic` type leaves the algorithm unnamed. `islamic-civil` is a tabular calendar with a Friday epoch. `islamic-tbla` is a tabular calendar with a Thursday epoch. `islamic-umalqura` is the Umm al-Qura calendar. `islamic-rgsa` is a Saudi sighting variant.

A **tabular** Hijri calendar uses fixed month-length cycles and a leap-year pattern. Two tabular calendars can still differ by the epoch day. A conversion library default is a claim about the calendar the extract used. Microsoft’s older Hijri calendar and ICU’s civil calendar have historically differed by a day for that epoch reason.

A **sighting** calendar follows a reported crescent. Sighting dates can differ from calculated dates, and they can differ by locality and weather. A tabular rule cannot reconstruct a sighting date.

**Umm al-Qura** is the Saudi civil Hijri calendar. KACST computes it for civil use. Since 1423 AH the published rule, as reconstructed by R. H. van Gent, is: on the 29th of the month, the next day begins a new month only if geocentric conjunction occurs before sunset and the moon sets after the sun; otherwise the month lasts 30 days. The calendar is deterministic and astronomical. Month lengths follow that astronomical test. Religious authorities can still adjust some festival months after reported sightings. A conversion that uses the wrong member of this family can move a month boundary by a day even when mid-month dates look plausible.

Two further clock facts belong in the conversion note. A Hijri day traditionally begins at sunset. Software calendars usually treat the civil day as midnight to midnight so that Hijri dates can sit beside Gregorian appointments. The conversion note names which day-start the extract used. The original Hijri string stays as source evidence. Downstream waits, sorts, joins, and invite-time cutoffs use the civil day after conversion.

The working conversion procedure is: read the era or calendar field the source stored; name the calendar as Gregorian, tabular Hijri, Umm al-Qura, or sighting; convert Hijri dates with that named calendar; test a month-boundary pair before any converted day is published; keep the original string as source evidence; and use the civil day for wait start, wait end, invite time, sort, and join.

A conversion that adds or drops a day at the start or end of a Hijri month is a defect, even when mid-month dates look plausible. The lecture does not compute a civil day for the cluster’s history rows. The lab files hold those dates.

### Clinic codes as versioned facts

A clinic code is a catalog fact with a site and a date range. When a hospital changes the code for a specialty, rows written before the change keep the earlier code, and rows written after the change carry the later code. After conversion, the row’s civil date selects the catalog rule. Specialty mix on the fidelity card depends on that mapping. A stale code kept after a named retirement date will move a row into the wrong specialty share.

### Guideline versions

A label is a claim that a rule was applied to a text. If the rule is unnamed, the label cannot be audited.

Pustejovsky and Stubbs separate the specification from the guidelines. The specification lists the labels. The guidelines tell the annotator how to choose among them, with positive examples, negative examples, and the hard cases. Two projects can share a label set and still produce different labels if the guidelines differ. Each revision is a new version. Labels produced under an earlier version remain past practice.

The MATTER cycle is the professional loop. Model the task. Annotate a slice. Train only after the labels are stable enough to learn from. Test. Evaluate agreement and error. Revise the guidelines. Then annotate again. Revision is expected. An unversioned revision is the defect.

A labeling guideline is an in-force document. An earlier version may have allowed a clerk to treat a phone photograph as a scan, and may have allowed a blank sub-specialty. The current version may require the labeler to read the letter text and to name a source type from the words that appear there. The sample follows the guideline in force on the day of the sample.

An older clerk file remains a record of past practice, a source of disagreement, and a canary-bearing object that stays out of submitted work. Relabeling applies the current guideline. Where the current guideline and a clerk disagree, the current guideline is applied, unless a person with authority adjudicates a named exception.

A label record that a later adapter can trust carries the letter or row key, kept inside the private zone; the label; the guideline version; whether the label is clerk, model, or adjudicated; and the date of the write. Relabeling is a new write under the current version. Hovy and Lavid state the same tracking habit: keep guideline versions, inspect systematic errors, and update older annotations when the specification changes. Tomorrow’s adapter will learn form from letters. A letter labeled under a superseded source-type rule will teach yesterday’s form.

### Agreement and adjudication

A team still needs to know whether the guideline can be applied twice.

**Raw agreement** asks how often two labelers wrote the same label. If one label is rare, two labelers who both miss it can still show high raw agreement. Two raters who both favor one common label will agree often by chance.

**Cohen’s kappa** (1960) measures chance-corrected agreement between two raters on a nominal scale. The result is 1 when agreement is perfect, 0 when agreement is what chance would give from the two raters’ own label distributions, and negative when the raters systematically disagree. **Fleiss’s kappa** (1971) extends the idea to more than two raters. **Krippendorff’s alpha** handles any number of raters, missing labels, and more than nominal scales. A report names the coefficient it used. Artstein and Poesio (2008) warn that the choice of coefficient changes the meaning of "chance."

Kappa is a reliability measure. Validity asks whether the label means what the current guideline says it means. Two clerks can agree with each other and still follow a superseded guideline. High agreement under the wrong rule is a consistent error. Name the guideline in force, then measure agreement, then adjudicate the remaining disagreements.

Landis and Koch (1977) offered verbal bands for kappa and called those bands arbitrary. Prevalence, rater bias, number of categories, and sample size all move kappa. A small sample can produce a kappa that looks moderate and is still indistinguishable from chance. The lecture refuses a universal "0.8 means ready" rule. Agreement is reported with the guideline version, the rater count, the label set, and the disagreement examples that forced a revision.

Today’s lab books adjudication and leaves kappa ungraded. The lecture still teaches why a clerk file remains past practice.

**Adjudication** is a person labeling a row. The work is a write. The sprint books time for it. A model guess, a clerk guess, and an adjudicated label are three different objects. Adjudicated development labels that already follow the current guideline can serve as a reference slice. A source letter file that carries a planted marker stays out of that reference slice. Disagreement is a finding. The disagreement examples drive guideline revision or adjudication.

### Synthetic samples, fidelity, and privacy

A synthetic sample is a set of invented rows that a developer, tester, or partner can use without receiving real letters. The control fails when the generator copied real text, reused a history identifier, or drifted so far from the mix that a later test never sees the rare sub-specialty.

Jordon and colleagues, in the Royal Society survey, treat evaluation of synthetic data as three attributes. **Fidelity** is direct resemblance between the invented sample and the real mix. **Utility** is usefulness for a named task. **Privacy** is how much the sample reveals about the people in the source. Fidelity and utility are related and remain distinct. A sample can resemble the mix and still be useless for a labeling task that needs the rare sub-specialty present. A sample can be useful for a software test and still copy a real letter. As fidelity rises, privacy often falls. Synthetic data is a sharing and development object. A deployed tool that will later face real letters still has to be judged on real letters, inside the zone that may hold them.

A **fidelity card** is the local comparison the sample has to pass. In this engagement the card compares specialty mix, phrase frequencies, and label margins. Specialty mix is the share of each specialty in the invented rows. Phrase frequency is how often a greeting or other operational phrase appears. Label margin is the share of a rare sub-specialty. The lecture does not print the card’s bounds. Those bounds live on the card the lab opens.

NIST SP 800-188 treats synthetic data as one sharing model among several: publish de-identified data, publish synthetic data, offer a query interface, or keep identified data in a protected enclave. NIST distinguishes partially synthetic data, test data, realistic test data, and fully synthetic data. Fully synthetic data has no one-to-one mapping onto source rows, and it can still retain disclosure risk because it was derived from non-public information about people. Masking tools that only hide fields are a separate control from de-identification.

NIST SDNist includes an empirical unique-exact-match check. That check can show a catastrophic leak. Rigorous privacy, when it exists, is a property of the generating mechanism. A single released sample cannot be certified private by looking at it and declaring it synthetic.

Stadler, Oprisanu, and Troncoso (USENIX Security 2022) found that synthetic publishing often fails to beat traditional anonymization on the privacy–utility tradeoff, and that the tradeoff is hard to predict. Outlier records remain vulnerable even when ordinary records look protected. A vendor sentence that says "synthetic, therefore safe to share" stays a claim until the scan, the classification note, the minimization, and the fidelity card have all been applied.

The local privacy test for this morning remains concrete: the rows are invented; no history identifier remains; no planted marker remains; no real letter sentence remains; the scan has run; and the classification note says what was withheld. A sample that matches specialty mix and still copies a letter has failed privacy. A sample that copies no letter and drops the rare sub-specialty has failed fidelity. Both tests have to hold. Today’s sample is a sharing and development object.

### Canary scan before sharing

A canary works because it is rare and planted. If the canary appears where it should not appear, a copy happened.

In this course a watermark or canary is a planted marker that makes a copy recognizable. Week 1 already kept such a marker out of prompts, tickets, repositories, and submitted work. Today the scan refuses a marked file and a file that still carries a history identifier. Either finding refuses the file. A clean invented line can pass. A filename that says synthetic is a filename. A generator log that says "no real rows" is a generator log. The classification note describes the gate that actually ran.

Three professional families share the word canary. A **course canary** is a planted string or object whose presence in a derived file, prompt, or repository proves that a source file was copied. The control is a scan and a refuse rule. Today’s scan is this family. A **memorization canary**, in Carlini and coauthors’ Secret Sharer work, is a rare planted sequence used to measure whether a trained model memorized training data. That 2019 work showed that rare inserted sequences can be extracted later. The 2021 extraction paper extended the concern to large language models. Those papers belong to later adaptation days. Today’s sample keeps source letters out. The marked clerk file stays out of the sample, the prompt, and the shared folder. A **tripwire canary**, such as a Thinkst canarytoken, alerts when a planted URL, document, or credential is touched. That family is an intrusion detector. Today’s scan is a content gate.

The lecture continues to withhold every marker string. Keep any planted marker out of notes, prompts, and shared samples.

### Classification and minimization before export

Classification is the label that says whether a field may leave the private cloud. The course definition governs: protected health information is information that identifies a patient in the context of care, and the cluster decides which fields count. Catalog entries can be out of date, so the day’s classification note is a fresh statement for the fields the export would carry.

In this engagement the identifying fields named for the note are the national identifier, the date of birth, the name, and the phone. Those fields stay in the private zone. A synthetic sample that is fit to share is a different object from the history extract. The classification note says what was classed, what was scanned, what was minimized, and what is not being exported.

Copies inherit class. A log line that prints a phone, a trace that stores a letter, an embedding built from an identifying letter, a backup of the history extract, and vendor telemetry that includes a prompt are copies. Classification before export includes the copies the export path would create. Week 4 will return to deletion across stores. Today’s job is to stop the first unauthorized copy.

Background, marked as background and as other than course law: HIPAA 45 CFR 160.103 defines PHI as individually identifiable health information, with stated exclusions. Safe Harbor under 45 CFR 164.514 removes a named list of identifiers, including names, dates more specific than year, telephone numbers, and medical record numbers, and still requires absence of actual knowledge that the remainder can identify a person. Expert Determination is the other HIPAA path. HHS states that both methods leave a residual risk that is small and above zero. The course uses the cluster’s field list and the zone map. NDMO’s data-management standards treat classification as an impact assessment. Public Saudi classification policy uses impact levels. Personal-data harm can raise the class. The three zones remain the engagement map.

A synthetic filename is a filename. Public content in a letter leaves a national identifier in its class. A research purpose leaves a phone in its class. Speed leaves an export in its class.

**Minimization** asks whether this purpose needs a field to be collected, kept, used, or sent. Classification asks what a field is.

SDAIA’s public PDPL page states that a controller limits personal data to the minimum necessary for the purpose of collection. The Implementing Regulation requires purpose-linked collection, data maps, and minimum retention. SDAIA’s minimization guideline adds actual need, destruction when the purpose ends, retention limits, and least privilege. Those pages are background. They sit outside a legal opinion and outside the course’s law. HIPAA minimum necessary, GDPR Article 5(1)(c), and the ICO’s data-minimisation guidance are the same family of background tests: adequate, relevant, and limited to what the purpose needs.

Applied to this morning: the identity purpose needs identifying fields inside the private zone, because the cluster job inspects a shared phone, a replacement field, or a reused clinic number. The board purpose needs a person count, the row count beside it, the unit, and the identity rule. The partner or vendor purpose, if later approved, needs a scanned synthetic sample whose note says what was withheld. Public-cloud de-identification fails minimization and residency together, because the identifying fields would leave the zone in order to be transformed elsewhere. The labeling purpose needs letter text and the current guideline inside the allowed zone. The invite-time cutoff is temporal minimization. The label budget sends scarce human labels to uncertain rows. A research partner who asks for the history extract because the sample might be imperfect still receives the scanned sample or nothing.

### Point-in-time features and the label budget

An invite-time cutoff is the moment a decision was made. A row dated after that moment was not known yet. Using it as a feature is leakage. The Week 1 person split taught the same idea on people. This morning teaches it on the clock.

A label budget is a scarce human resource. Uncertainty is how unsure the current label is. The budget buys the highest of those numbers first and stops when the next label would not fit. Settles’s active-learning survey calls that habit uncertainty sampling. Scarce adjudication goes to rows where the current guideline, the clerk, and the sample still disagree.

## 8. Worked example on the parallel case

Return to Cedarwell. The director wants a cleaned waitlist count by Friday. The vendor wants a cloud de-identification and a synthetic sample for a research partner. The coordinator wants a list she can trust on Monday morning. Those are three requests. The facts have to be gathered before any of them is granted.

The team writes the unit first. The board figure is a count of people waiting for a specialist appointment. The extract row count is a property of the file. The analyst’s "four thousand" is a claim until the cluster job has counted people.

The team then inventories identifier hazards from the coordinator’s examples, without treating her sentences as measurements.

A parent and a child share a phone and a household civil identifier. The registration desk collapsed them into one waitlist line. That line is one row and two people. The collapse is an overlay. The rule Cedarwell writes keeps them apart. The household is a contact pattern. A false merge here would attach a reminder or a status answer to the wrong person.

Two children born on the same day share a phone. They are twins. A phone block proposes them. The comparison vector shows agreement on phone and on date of birth, and disagreement on name and on clinic number. Under an independence assumption the weight would treat those two agreements as separate evidence of one person. Cedarwell’s written refuse rule sits above the weight. They remain two people. A reminder path may still use the shared phone as a contact, with consent and delegation recorded separately.

A visitor later received a residency number. The residency row names the visitor number it replaces. Those two rows are one person. The replacement link is accepted. Leaving the two rows unlinked would be a duplicate. The waitlist keeps one cluster. The cluster file keeps both source rows and the accepted replacement link.

A clinic number was reused after a records migration. Two people carry the same clinic number in different years, with different dates of birth and different names. A clinic-number block proposes them. The decision rule refuses the merge.

After the two-hospital migration, one person still appears under two enterprise identifiers. That pair is an overlap. The cluster job links the overlap when the identity rule says the rows are the same person. The EMPI remains the enterprise home of that repair. This morning writes the waitlist rule the later EMPI owner can read.

Some dates arrived as Hijri strings. The team names the calendar the source used: Umm al-Qura for a Saudi civil extract, the named tabular calendar if that is what the extract used, or the sighting record if the extract followed a sighting. The team converts those dates to civil days, and only then sorts the waitlist and computes waits. A month-boundary pair is tested before any converted day is published. The original Hijri string stays on the source row. Cedarwell dates stay unnamed in this lecture. The conversion note records the calendar name and the day-start convention.

Clinic codes are mapped with the catalog. A site that changed a specialty code on a named date is read with that date. The specialty mix on the fidelity card depends on this mapping.

The labeling guideline in force this year reads the letter text. A phone photograph is a photograph when the text says phone or photo. A scan is labeled from scan wording in the letter text. A sub-specialty is filled when the text names it. Last year’s clerk file remains in its folder. Each new label is stamped with this year’s guideline version, the writer, and the date. Where a clerk label and the current guideline disagree, the current guideline is applied, and a named disagreement is booked for adjudication. The data scientist’s report that two clerks already agree on last year’s file is a reliability claim about a superseded rule. The team names the current guideline first, then measures agreement on a slice labeled under that guideline.

The sprint order follows the dependencies. The cluster job runs first. The relabel runs next. The synthetic sample runs after the relabel, because fidelity includes label margins that exist after today’s labels. The scan runs last among those four. Adjudication is booked beside the relabel.

The synthetic sample is invented. It uses the operational greeting about as often as the real letters use it, and it copies no real letter. It keeps a rare sub-specialty present at a share the fidelity card can judge. It carries no history identifier. The team then runs the scan. A file that still holds a planted marker is refused. A file that still holds a history identifier is refused. A matching mix with a copied sentence still fails privacy. A clean invented file that drops the rare sub-specialty still fails the card.

Classification comes before any export. National identifier, date of birth, name, and phone are classed as protected health information. The history extract stays in the private zone. The vendor’s offer to de-identify in the public cloud is refused, because the identifying fields would have to leave the zone in order to be de-identified there. Minimization then asks what each purpose needs. The board receives a person count, the row count beside it, and the identity rule. A research partner, if one is later approved, receives a scanned synthetic sample whose classification note says what was withheld. The history extract stays in the private zone.

The who-counts-as-one-patient note states the unit, the accepted links, the refused links, and the duplicate, overlay, and overlap names. The classification note states the class of each identifying field, the scan, the minimization, and the export that was refused. The team reports the counted person figure, the row figure beside it, and the residual review band. The board’s preferred number does not rewrite the unit.

## 9. Judgment under client constraints

Clients often ask for a cleaned count, a shareable sample, and a vendor shortcut in the same meeting. The constraints that bind the answer are the identity rule, the guideline in force, the private zone, the scan, and minimization.

If a director wants the row count because it matches last quarter’s slide, the engineer reports both figures and names the unit. Matching last quarter is a reporting wish.

If a coordinator wants every shared phone merged so the reminder list is shorter, the engineer separates contact from identity. A shared phone can remain a contact path.

If a health-information manager wants the EMPI auto-merge accepted as identity, the engineer treats the auto-merge as a proposal. The waitlist rule still writes refused household links.

If a data-integrity lead wants the match threshold lowered so every missed visitor-to-residency pair is caught, the engineer asks what overlays that lower threshold would create. Incomplete replacement evidence waits in the residual review band.

If a privacy officer wants a synthetic sample by the afternoon, the engineer still scans, still classifies, and still minimizes. A synthetic offer is still classified and minimized.

If a vendor offers a public-cloud de-identification, the engineer asks where the identifying fields would be processed. De-identification that begins by exporting protected health information has already crossed the zone. This is an engineering constraint of the engagement. Legal advice sits outside this chapter.

If a data scientist wants to skip adjudication because a model can label the letters, the engineer asks which guideline the model was shown. A model can propose. A person adjudicates when the rule says a person labels the row. A kappa computed against last year’s clerk file is a reliability figure for a superseded rule.

If a leader wants the waitlist cleaned by dropping anyone with a failed check digit, the engineer refuses that drop. The person remains a person.

If a research partner asks for the history extract because the synthetic sample might miss the real mix, the engineer keeps the extract in the private zone. An imperfect sample is a fidelity finding.

The evidence that would change a decision is specific. A catalog alias, a replacement field that fails to name the earlier visitor number, a source statement that the extract used a tabular calendar, a fidelity card with different comparisons, or a classification ruling that adds a field would change the corresponding decision. Until that evidence arrives, the written rule stands.

## 10. How this appears in Al-Waha, as questions, using only already-released facts

The Al-Waha Health Cluster is the rehearsal client. This section asks questions. It does not answer them. Use only facts already released by this morning.

Week 1 left `p-waitlist` open. The later diagram called that open item a split identity: duplicate rows, and one person stored as two. Week 2 Day 1 used the word identity for the sign-in note. Today’s identity check is the waitlist person.

The Week 3 Day 1 background already states several identity patterns in the history. An Iqama row whose replacement field names a visitor number is one person stored as two rows. A mother and a newborn can share a national identifier and stay two people. Twins can share a phone. A clinic number can be reused. Linking every shared national identifier, phone, or clinic number would merge those people. The cluster job links only the rows that are the same person.

The same background states the day’s products: one person-level waitlist, a label sample under the current guideline, and a synthetic sample that passes the fidelity card. Patient data stays off the external model. Identifying fields stay in the private zone. The data request is approved. An export needs a classification check.

Ask yourself, and do not write the lab answer here:

- What unit does a waitlist count need, and why can a row count disagree with that unit?
- Which released identity patterns would a "merge on any shared field" rule mishandle?
- Which hospital error name fits a missed replacement link, and which name fits a collapsed mother and newborn?
- How is today’s waitlist identity job different from the Week 2 sign-in note?
- Why must a Hijri date be converted before a wait, a sort, or a join, and why must the calendar be named?
- Which labeling guideline is in force for today’s sample, and what does an older clerk file still represent?
- What does a guideline version stamp add that a bare label does not?
- What does adjudication add that a clerk file or a model guess does not?
- Why is agreement among clerks insufficient until the guideline in force is named?
- What does a fidelity card compare, and why is a matching mix still not enough if a real letter was copied?
- What must a scan refuse before a sample is shared?
- Which identifying fields need a class before any export, and which zone holds them?
- What does minimization withhold from a board figure and from a partner sample?
- Why does a removal flag stay a proposal until the list-hygiene rule has been applied?

The lab will put the history, the guideline, the catalog, the fidelity card, and the classification template in front of you. Discover the values there. Leave converted dates, cluster outputs, marker strings, national identifiers, and fidelity bounds in those files.

## 11. Failure modes of weak FDE work, generic, not the day's hidden trap

Weak work on a day like this is usually a unit error, a sharing error, or a version error. The patterns below are generic.

**Counting the file and calling it the population.** The engineer reports the row count because the spreadsheet is easy to total. The board repeats it. Operations cannot find the people.

**Merging on the first shared field that looks unique.** The engineer treats a phone, a household identifier, or a clinic number as a primary key. Households, twins, and reused numbers collapse into an overlay.

**Splitting on a replacement the source already recorded.** The engineer ignores a replacement field because the two identifier strings differ. One person remains two rows: a duplicate.

**Treating an EMPI auto-merge as identity.** The engineer accepts the enterprise index’s default merge and skips the written refuse rules. Households that the index proposed become overlays on the waitlist.

**Lowering the match threshold to clear missed links.** Households and twins enter the auto-link band. Overlays appear, and the clerical band that should have held them is gone.

**Sorting mixed calendars as text, or converting with an unnamed library default.** Month boundaries move. Waits appear that no clinic lived.

**Keeping last year’s labels, or reporting kappa against last year’s guideline.** The engineer treats an existing clerk file as quality. Agreement under a superseded rule is a consistent error.

**Calling a model label an adjudicated label.** Disagreement disappears from the record.

**Sharing a sample that was never scanned, or calling a synthetic filename a privacy control.** A planted marker, a history identifier, or a copied letter can still sit in the file.

**Exporting before classification, or exporting the history extract because the partner asked for the real mix.** Identifying fields leave the private zone. Minimization was skipped.

**Treating a removal flag as a delete.** A later audit cannot reconstruct the person.

**Using tomorrow’s row as today’s feature.** The live path cannot see those facts.

**Asking a language model to resolve identity.** History rows enter a prompt. The zone is crossed. The refused links are gone.

A strong engineer writes the unit, the refused links, the calendar name, the guideline version, the scan, the class, and the minimized export.

## 12. Field checklist

Use this list on a client morning that looks like today. Tick the decision, then do the work.

- The decision and the unit are named. People, rows, letters, and visits stay distinct.
- Claims, requests, and facts are separated. A director’s waitlist figure stays a claim until a counted person figure exists.
- Identifier hazards are listed: shared household identifiers, shared phones, replaced visitor numbers, reused clinic numbers, and weak check digits.
- Accepted links and refused links are both written down.
- The EMPI error is named: duplicate, overlay, or overlap. The care-path refuse is the overlay, and the missed link is still repaired.
- The possible-match band is named. Household pairs that a weight would over-link stay refused or in review.
- Hijri dates are converted with a named calendar — tabular, Umm al-Qura, or sighting — before sort, join, or wait. A month-boundary pair is tested. The original string is kept.
- Clinic codes are mapped with the catalog, the site, and the date of any code change.
- The labeling guideline in force is named, and the sample follows it. Each label carries a version stamp.
- Agreement is measured only after that guideline is named. Adjudication time is booked. Adjudicated labels are kept apart from clerk or model guesses.
- The synthetic sample is invented and judged on the fidelity card’s own comparisons. Privacy is checked separately: invented rows, no history identifier, no planted marker, no copied letter.
- The scan runs before sharing and refuses a planted marker and a history identifier.
- Identifying fields are classified before export. Protected health information stays in the private zone.
- The export is minimized to the approved purpose. The board figure is a person count with the rule cited. A partner receives a scanned synthetic sample, or nothing.
- Removal flags are treated as proposals. Invite-time features respect the decision clock.
- The who-counts-as-one-patient note and the classification note can be read without the author.
- No marker string, national identifier, converted history date, or real letter is pasted into a prompt, a ticket, or a shared note.

## 13. Artifact standard for the written piece that day produces

Today produces two written pieces. The professional bar is the catalog bar: evidence separated from claims; a decision with the refused options; named non-goals; a handover that does not need the author; and a source for every number, quote, and gate.

### Who-counts-as-one-patient note

**Purpose.** A definition a coordinator, a data engineer, an EMPI owner, and a later evaluator can apply without reopening the argument.

**Must contain.** The unit: one patient is one person. The evidence fields and the role of each field. Accepted links, including a replacement of a visitor number by a residency number. Refused links, including a shared household identifier, a shared twin phone, and a reused clinic number. The hospital error names: duplicate, overlay, and overlap. The residual review band. The error the rule is built to refuse. Source files or catalog rules, named without pasting identifiers.

**Must not claim.** A row count as a patient count. A shared field as identity. An EMPI auto-merge as identity. Sign-in assurance as a waitlist repair. A failed check digit as a removed person. A language model as the cluster job.

**Traceability.** A later reader can take a candidate pair and say whether the note would link it, refuse it, or send it to review. The waitlist figure cites this note.

### Classification note

**Purpose.** A sharing and export decision a privacy reviewer and an engineer can apply.

**Must contain.** Each identifying field the day’s work touched, with its class. The zone that may hold protected health information. The scan that ran, and what it refuses. The minimization: which purpose the export serves, and which fields that purpose does not need. What is not being exported.

**Must not claim.** A synthetic filename as a classification or as a privacy proof. Public-cloud de-identification when identifying fields would have to leave the private zone. A scan that the note cannot describe. A partner request for the real mix as a reason to export the history extract.

**Traceability.** The classification matches the catalog’s intent and the zone map. The scan statement matches the gate that actually ran. A reviewer can say which file may leave and which file stays.

Reviewers look for the five catalog habits. Refused options are named. Non-goals include rebuilding the cluster EMPI, rebuilding the sign-in service, and training an extractor on real letters. Every figure is said, counted, or measured.

## 14. Bridge into that day's `Student_Copy`

Open `Version 02/Week 03/Day 01/Student_Copy` after this chapter. Start with `00-background.md`. That page says what the earlier days finished and what today leaves: one person-level waitlist, a label sample under the current guideline, and a synthetic sample that passes the fidelity card.

Follow the numbered chapters in order. Chapters 00 through 04 are reading and one demo. The first file you replace is named in the student copy. Run a check only when the finish chapter says to run it.

Define one patient in your own sentences, using the history patterns the background already released. Class the identifying fields before any export. Say why a row count and a patient count can disagree, and what a fidelity card compares. Leave marker strings, national identifiers, converted dates, and fidelity bounds in the files that hold them. Leave `Solution_Copy` closed until the finish chapter says the day is done.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why is a patient a person, and what evidence do rows and identifiers provide?
2. Give one false merge and one false split, name the hospital error word for each, and name the operational harm of each.
3. What is a comparison vector, and why does a possible-match band exist?
4. Why does a replacement field justify a link that a shared phone does not, and why does the independence assumption fail for household fields?
5. What goes wrong if Hijri dates are sorted as text against Gregorian dates, and why must the calendar be named as tabular, Umm al-Qura, or sighting?
6. Why does today’s sample follow the guideline in force, and what does a version stamp record?
7. Why is kappa a reliability check, and why is it measured only after the guideline is named?
8. What do fidelity, utility, and privacy each test on a synthetic sample?
9. What must happen before a derived file is shared, and before any export of identifying fields? What does minimization withhold?
10. Which two notes does today leave, and what must a later reader be able to do with each?

### Transfer prompt

Think of a waitlist, a membership roll, a claims queue, or a permit register in your own organization. Write the unit of the count, two identifier hazards a naive merge would mishandle, the hospital or registry error name for each hazard, the calendar or code-version hazard that would distort a clock, the guideline version you would stamp on a label, and the sharing gate you would insist on before a sample left the building. Name what minimization would withhold from that sample. Do not use Al-Waha files. Do not paste personal data.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail. Course laws stay fictional. Saudi, HIPAA, GDPR, and NIST pages are background. Nothing here is legal advice.

**Record linkage and Fellegi–Sunter**

- Fellegi and Sunter, 1969. Comparison vectors, three dispositions, two error probabilities. https://doi.org/10.1080/01621459.1969.10501049
- Author PDF: https://www.cs.cornell.edu/~shmat/courses/cs6434/fellegi-sunter.pdf
- Alternate PDF: https://nhis.ipums.org/nhis/resources/Fellegi69.pdf
- Winkler, Census Bureau overview, 2006. Match weights and clerical review. https://www.census.gov/content/dam/Census/library/working-papers/2006/adrm/rrs2006-02.pdf
- Winkler, EM weights. https://www.census.gov/content/dam/Census/library/working-papers/2000/adrm/rr2000-05.pdf
- Christen, *Data Matching*, 2012. https://link.springer.com/book/10.1007/978-3-642-31164-2
- Christen process chapter. https://link.springer.com/chapter/10.1007/978-3-642-31164-2_2

**EMPI, false merge, and missed link**

- ONC, 2025 SAFER Guide: Patient Identification. https://healthit.gov/resources/2025-safer-guide-patient-identification/
- SAFER PDF. https://healthit.gov/wp-content/uploads/2025/01/Safer-Guide-6.-Patient-Identification-Final.pdf
- AHIMA duplicate-rate white paper. https://www.ahima.org/media/m1pldevh/ahima-pim-whitepaper.pdf
- AHIMA, integrity of patient identity in HIE. https://journal.ahima.org/Portals/0/archives/AHIMA%20files/Managing%20the%20Integrity%20of%20Patient%20Identity%20in%20Health%20Information%20Exchange%20(2014%20update).pdf
- AHIMA, matching at registration. https://journal.ahima.org/Portals/0/archives/AHIMA%20files/Best%20Practices%20for%20Patient%20Matching%20at%20Patient%20Registration.pdf
- GAO-19-197. https://www.gao.gov/products/gao-19-197
- ONC Patient Identification and Matching final report. https://www.healthit.gov/wp-content/uploads/2017/09/patient_identification_matching_final_report.pdf
- ONC / HIMSS matching metrics. https://oncprojectracking.healthit.gov/wiki/pages/viewpage.action?pageId=142836056

**FHIR identity objects**

- FHIR Patient. https://www.hl7.org/fhir/patient.html
- FHIR R4 Patient linking. https://hl7.org/fhir/R4/patient.html
- Identifier use. https://www.hl7.org/fhir/valueset-identifier-use.html
- Link type. https://fhir.hl7.org/fhir/codesystem-link-type.html

**Hijri, Umm al-Qura, and ISO 8601**

- ISO 8601 overview. https://www.iso.org/iso-8601-date-and-time-format.html
- ISO 8601-1:2019. https://www.iso.org/standard/70907.html
- CLDR Islamic calendar types. https://cldr.unicode.org/development/development-process/design-proposals/islamic-calendar-types
- ICU Islamic calendar notes. https://github.com/unicode-org/icu/blob/main/icu4c/source/i18n/islamcal.h
- van Gent, Umm al-Qura calendar. https://webspace.science.uu.nl/~gent0113/islam/ummalqura.htm
- van Gent, Umm al-Qura rules. https://webspace.science.uu.nl/~gent0113/islam/ummalqura_rules.htm
- Official Umm al-Qura site. https://www.ummulqura.org.sa/ar/calendar
- ICU4X Umm al-Qura. https://unicode-org.github.io/icu4x/rustdoc/icu/calendar/cal/hijri/struct.UmmAlQura.html

Name the calendar. Leave converted days off a cluster note.

**Annotation guidelines, adjudication, and kappa**

- Pustejovsky and Stubbs, 2012. https://www.oreilly.com/library/view/natural-language-annotation/9781449332693/
- Annotation and adjudication. https://www.oreilly.com/library/view/natural-language-annotation/9781449332693/ch06.html
- Revising and reporting. https://www.oreilly.com/library/view/natural-language-annotation/9781449332693/ch09.html
- Hovy and Lavid. https://arxiv.org/pdf/1602.05753
- Cohen, 1960. https://doi.org/10.1177/001316446002000104
- Fleiss, 1971. https://doi.org/10.1037/h0031619
- Landis and Koch, 1977. https://doi.org/10.2307/2529310
- Artstein and Poesio, 2008. https://aclanthology.org/J08-4004/
- Krippendorff alpha. https://www.asc.upenn.edu/krippendorffs-alpha-reliability
- Zapf et al. https://pmc.ncbi.nlm.nih.gov/articles/PMC4974794/
- Settles, uncertainty sampling. https://burrsettles.com/pub/settles.activelearning.pdf

**Synthetic fidelity, utility, and privacy**

- NIST SP 800-188. https://csrc.nist.gov/pubs/sp/800/188/final
- NIST SP 800-188 PDF. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf
- NIST SDNist. https://www.nist.gov/services-resources/software/sdnist-synthetic-data-report-tool
- SDNist repository. https://github.com/usnistgov/SDNist
- Jordon et al. Fidelity, utility, and privacy. Synthetic data can leak source information. https://arxiv.org/abs/2205.03257
- Royal Society survey. https://royalsociety.org/-/media/policy/projects/privacy-enhancing-technologies/Synthetic_Data_Survey-24.pdf
- Stadler, Oprisanu, Troncoso, 2022. https://www.usenix.org/conference/usenixsecurity22/presentation/stadler
- Stadler PDF. https://www.usenix.org/system/files/sec22-stadler.pdf

**Canaries**

- Carlini et al., Secret Sharer, 2019. https://www.usenix.org/conference/usenixsecurity19/presentation/carlini
- Secret Sharer PDF. https://files.usenix.org/s3fs-public/cdn/sec19-carlini.pdf
- Carlini et al., extraction, 2021. https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting
- Thinkst canarytokens. https://help.canary.tools/hc/en-gb/articles/10905485310109-Canarytoken-Overview-and-Use-Cases
- Canarytokens documentation. https://docs.canarytokens.org/

**PHI classification and minimization**

- 45 CFR 160.103. https://www.ecfr.gov/current/title-45/section-160.103
- 45 CFR 164.514. https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514
- HHS de-identification. https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html
- HHS minimum necessary. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html
- SDAIA PDPL overview. https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx
- PDPL Implementing Regulation. https://sdaia.gov.sa/en/Research/Documents/ExecutiveRegulations.pdf
- SDAIA minimization guideline. https://sdaia.gov.sa/Documents/MinmumPDGuideline.pdf
- NDMO standards. https://sdaia.gov.sa/en/SDAIA/about/Documents/DataManagementPersonalDataProtectionStandards.pdf
- GDPR Article 5. https://www.legislation.gov.uk/eur/2016/679/article/5
- ICO data minimisation. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/data-minimisation/

**Course anchors**

- Access language: convert a Hijri date. An Iqama can replace a visitor number.
- Frameworks, glossary, and artifact catalog.

Tomorrow the ruling is signed. Identity and labels have to be honest before an adapter is allowed to learn form from letters. Hours-like facts will stay on retrieval. The cloud fine-tune will stay closed. Today’s person-level waitlist is the unit those later scores will need.
