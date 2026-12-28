# T21 — Identity resolution

This topic is about **identity resolution**: deciding whether two records refer to the same person. The decision it trains is: when to link, when to refuse a merge, when to send a pair to review, and what evidence would change that decision.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

Identity resolution, also called record linkage or entity resolution, decides whether two records describe the same real-world entity. In this topic the entity is a person. The unit still has to be named before any count, payment, reminder, or evaluation is treated as honest.

**One person is not one row.** A row is one line in a file and evidence of a recording event. A person is one human being. Several rows can belong to one person. One row can also collapse two people when a desk treated a household, a shared phone, or a reused case number as the unit. A row count is a property of a file. A person count is a claim about humans until the identity rule is written down.

The decision this topic trains has four parts.

1. Name the unit the operation actually needs: a person, a household, a case, a payment, or a row.
2. Write the rule that links rows that belong to one person, and write the rule that keeps people apart.
3. Choose, for each candidate pair, one of three dispositions: link, refuse, or send to review.
4. Name the error the rule is built to refuse first, and name the residual error that still needs a human.

Two errors sit at the center of that decision. A **false merge** collapses two people into one record or one cluster. A **missed link** leaves one person stored as two records or two clusters. The two errors are asymmetric in many operations. A false merge can attach one person's facts, payments, reminders, or status answers to another person. A missed link fragments a history and inflates a count. The engineer writes which error the operation will refuse first, and still repairs the other.

A third sentence governs the evidence. **Shared identifiers open inspection; they do not close a merge.** A phone, an address, a household number, a family civil identifier, a reused local case number, a common surname, or a default date of birth can cause two rows to look alike. That likeness is a reason to open the pair. The merge stays open until the written rule has compared the remaining fields and the refuse rules have stayed silent.

The evidence that would change the decision is specific: a replacement field that names an earlier identifier; a catalog window for a local number; a source statement that household members each hold their own issued identifier; a reviewed sample that shows false merges; a classification ruling on a field. Until that evidence arrives, the written rule stands.

## 2. Why an FDE needs it

A forward deployed engineer owns a production outcome inside one client's constraints. Later work often rests on a unit: a caseload, a wait, a payment total, a reminder list, a training split, an evaluation score, a board figure. If that unit is a row, the later work inherits the file's accidents. If that unit is a person, someone has to write who counts as one person.

Identity resolution appears whenever a client asks for a cleaned count, a de-duplicated list, a master index, or a model that must keep the same person on one side of a split. It also appears when a vendor offers to merge on a shared field, to buy a referential lookup, or to let a language model decide who is who. Those offers are proposals. The engineer still writes the rule.

The cost of skipping the job is operational. A benefits office that pays on rows can pay one person twice, or can stop a payment because two people were collapsed onto one case. A reminder path that treats a shared phone as identity can send one person's status to another person in the household. An evaluation that splits on rows can place the same person in training and in scoring. A board that repeats a row total as a person total will later discover that the operation cannot find the people.

Sign-in identity is a different object. [T42](T42-identity-sso.md) covers how strongly a system checked the person who opened a session. This topic covers whether two history rows describe the same human being.

The FDE who can write the unit, the accepted links, the refused links, the residual review band, and the error the rule refuses has finished the identity job for that purpose. A matcher without that note is a proposal engine.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define one person as one human being, and keep a row, an identifier, a household, a cluster, and an enterprise identifier as separate objects.
2. State why a shared identifier opens an inspection and leaves the merge open, with examples from phones, household numbers, reused local numbers, and default values.
3. Distinguish a false merge from a missed link, name the operational harm of each, and say which error a given operation refuses first.
4. Apply a written identity rule to household identifiers, replaced visitor numbers, twins or same-day siblings, reused case numbers, Arabic and transliterated names, and blank or default values.
5. Distinguish a deterministic match, a probabilistic match, and a referential match, and describe Fellegi–Sunter linkage as a comparison vector, a match weight, and three dispositions: link, possible link, and non-link.
6. Explain blocking as a proposal stage, clustering as a consequence of accepted links, and transitivity as a hazard when one false merge sits in a chain.
7. Evaluate a linkage on a reviewed sample, report false merges and missed links separately, and name the residual review band.
8. Produce an identity note that a later reader can apply to a candidate pair without reopening the argument.

## 4. Prerequisites

Read these topics first if the ideas are new.

- [T07 — SQL and messy enterprise data](T07-sql-messy-data.md). You should already be able to count rows, join tables, and notice that a column that looks like a key can repeat, collide, or change. Identity resolution starts after that observation. A `COUNT(*)` is a row count. A person count needs a rule that SQL alone does not invent.
- [T20 — Data quality, pipelines, and data contracts](T20-data-quality-pipelines.md). You should already treat completeness, validity, uniqueness, and timeliness as quality claims, and you should already expect a contract to name the grain of a table. Identity resolution is the grain decision when the grain is a person. A pipeline that drops "duplicate" rows on the first shared field has made an identity decision without writing one.

Helpful neighbors: [T19](T19-systems-of-record.md) for systems of record, [T16](T16-baselines-measurement.md) for a figure that needs a unit and a source, and [T42](T42-identity-sso.md) for sign-in assurance as a different identity object.

Course words keep the course meanings. A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **baseline** is the simple score a heavier method has to beat. A **zone** is a place a system can run. **In force** names a document whose status, dates, and site make it the rule today.

## 5. Mental model

Hold these objects apart. If they collapse, the later week inherits the collapse.

A **row** is one line in a file. Two rows can describe one person. One row can describe two people if a desk stored a household as the unit.

A **person** is one human being. In a benefits office the beneficiary is one person. In a clinic the patient is one person. A household, a case, and a payment remain distinct from the person.

An **identifier** is a field that often points at a person: a local case number, a civil identifier, a phone, a name, a date of birth, an address. Identifiers can collide, be reused, be shared inside a household, be replaced, or be filled with a default.

A **household** is a set of people who share a dwelling, a contact path, or a family file. Sharing is evidence of a household. It is weak evidence of one person.

A **cluster**, in identity work, is the set of rows the written rule has decided belong to one person. The person count is the count of clusters after the rule has run. Report the row count beside it, name the unit, and mark each number as said, counted, or measured.

An **enterprise index** is the organization's record of which local records belong to one person. In a hospital cluster that index is often called an EMPI. In a benefits office it may be called a master person index. The enterprise identifier is distinct from a local case number. A local identity job can write a person-level view for one purpose and still leave the enterprise index in place.

A **match family** is the kind of evidence a rule is willing to treat as a link. A **deterministic** match uses exact stated conditions. A **probabilistic** match scores agreement across several fields. A **referential** match checks a record against an external authoritative source.

A **comparison vector** is the coded agreement and disagreement of a pair on each characteristic. A **match weight** is a score derived from that vector. A **possible link** is a pair whose evidence is incomplete. It waits for review.

A **false merge** is two people treated as one. A **missed link** is one person treated as two. Hospital identity work uses three neighboring names: a **duplicate** is a missed link inside one facility; an **overlay** is a false merge; an **overlap** is one person holding more than one unique identifier across facilities. A benefits office can use the same three shapes: two case numbers for one beneficiary, two beneficiaries commingled on one case, and one person still split across two offices after a merger.

A **refused link** is a pair the rule inspected and kept apart. The cluster file stores refused links so a later audit can reconstruct the decision. A **residual review band** is the set of pairs the rule declined to close.

If a model is later trained or scored, a **person split** keeps a person entirely in training or entirely in scoring. A **row split** can place the same person on both sides.

## 6. Decision rules

Use these rules in order. Defend them in a design review.

**Name the unit before you count.** A caseload decision counts people. A payment decision may count payments. A household-benefit decision may count households, and then still needs the people inside the household. A count without a unit is a claim.

**A shared identifier opens an inspection.** Households share phones and addresses. Parents and dependents can share a household number. Twins and same-day siblings can share a phone and a birth date. A local case number can be reused after a migration. Open the pair. Compare the remaining fields. Write the disposition. Agreement on a phone, a household number, an address, a common surname, or a default date of birth leaves the merge open until that disposition is written.

**Name the match family.** A replacement field that names an earlier identifier is deterministic evidence. A scored agreement across several fields is probabilistic evidence. A lookup against an authoritative registry is referential evidence. Each family still sits under the written refuse rules.

**Treat Arabic script, transliteration, and blanks as matching hazards.** Compare the Arabic name when both rows carry it. Treat a Latin spelling difference as a matching question. A blank, a default date of birth, a placeholder phone, a name stored as Unknown, or a default case code is weak evidence. A default is missingness wearing a value.

**Keep people apart when the rule says they are apart.** A parent and a dependent stay two people when a household identifier matches. Twins stay two people when a phone matches. Two people who inherited the same case number after reuse stay two people.

**Name the error.** A missed link fragments one person. A false merge commingles two people. Write which error the operation refuses first. In a path that can pay, remind, or disclose to the wrong person, refuse the false merge first, and still repair the missed link. Keep the possible-match band for incomplete evidence.

**Blocking proposes. The written rule decides.** Each blocking key has a miss cost and a false-proposal cost. Multi-pass blocking reduces missed candidates. A proposal remains a proposal.

**Cluster only accepted links.** If A links to B and B links to C, a naive clusterer puts A and C together. That is sound only when every accepted link is a true same-person link. One false merge in the chain can collapse a household. Store refused links so a later reader can see that a shared phone was inspected and declined.

**Evaluate on a reviewed sample.** Measure false merges and missed links separately. Record the review cost and the residual possible-match band.

**Leave identifying fields in the zone allowed to hold them.** An identity purpose needs names, dates of birth, phones, and civil identifiers inside that zone. A board purpose needs a person count, the row count beside it, the unit, and the identity rule.

**A vendor auto-merge is a proposal.** An enterprise index, a referential hit, or a matching product can raise confidence. The identity note still writes accepted links and refused links. Finish the matching rule before a heavier method consumes the person unit.

## 7. Foundations at working depth

### 7.1 The unit problem

Enterprise files record events. An application, a payment, and a registration each write a row. Those events become one person only after a rule says so.

SQL can count rows, distinct values, and join keys. [T07](T07-sql-messy-data.md) trains that floor. Distinct on a phone counts phones. Distinct on a case number counts case numbers. A person count waits until the identity rule says which rows belong together and which rows stay apart.

A data contract can name the grain of a table. [T20](T20-data-quality-pipelines.md) trains that habit. Identity resolution is the work that makes a person grain true. A contract that says "one row per beneficiary" and then keys the table on a household phone has named a grain the data do not yet have.

The working report carries the row count of the extract and the person count after the rule. Each figure is marked as said, counted, or measured. A director's "about twelve thousand people" is a claim until the cluster job has counted people.

### 7.2 Christen's process as the engineering wrapper

Peter Christen’s *Data Matching* names a practical process: preprocess, index, compare, classify, and evaluate. The operational form used in this library is normalize, block, decide, cluster, and evaluate.

**Normalize.** Names, phones, dates, and identifiers are compared after a stated folding. Dates are converted when the source used a non-Gregorian calendar. A failed check digit marks the identifier as weak evidence. The person remains a person. This topic pastes no identifier and teaches no check-digit formula.

**Block.** Blocking proposes candidate pairs so the job avoids comparing every row with every other row. Pairwise comparison is quadratic. Classical blocking considers pairs that agree on a characteristic such as surname or date of birth. Multi-pass blocking uses several characteristics so a typo in one field does not hide a true pair. A case-number block misses a person whose number changed and proposes two people who reused a number. A phone-only block proposes twins and households. A household-identifier block proposes a parent and a dependent. A default-date block proposes strangers who share the registration default.

**Decide.** The written rule assigns link, possible link, or non-link. The three match families sit on this stage. Refuse rules sit above every family.

**Cluster.** Accepted links form clusters. Transitivity is applied only to accepted links. Refused links stay stored.

**Evaluate.** Clerical review is part of evaluation. A reviewed sample of links, non-links, and possible links estimates false merges and missed links.

### 7.3 Three match families

A **deterministic** match uses exact stated conditions: a replacement field that names the earlier visitor number; a local case number unique inside a named catalog window; exact agreement on a civil identifier whose type and issuer are known, after household refuse rules. A later reader can reapply the stated condition. The family fails on a typo, a transliteration, a blank, a household collision, or a reused number outside the stated window. CDC’s February 2025 immunization de-duplication guidance reports that purely deterministic implementations eventually hit a ceiling of diminishing returns, and it recommends combining deterministic and probabilistic methods. That page is background.

A **probabilistic** match scores agreement across several fields, including near spellings and rare-name weights. It needs a written comparison vector, a weight, thresholds, and a residual review band. A vendor default threshold is a product setting.

A **referential** match checks a record against an external authoritative source. A hit can raise confidence that an issued identifier exists. Households and reused local numbers still exist after that check. ONC’s 2025 SAFER Patient Identification guide asks organizations to understand referential matching beside probabilistic and deterministic algorithms. That page is healthcare background. The same three families apply to a benefits portal.

The identity note names which family produced each accepted link, which refuse rule sat above that family, and which residual pairs remain in review.

### 7.4 Fellegi–Sunter at working depth

Fellegi and Sunter’s 1969 paper is the classical frame for the probabilistic family. A comparison of a pair produces a comparison vector of coded agreements and disagreements. The linkage rule assigns **link**, **possible link**, or **non-link**.

Two error probabilities are fixed in advance: linking an unmatched pair, which is a false merge, and non-linking a matched pair, which is a missed link. Among rules that meet those error levels, the optimal rule minimizes the possible-link probability, because clerical review is costly. A rule that forces every pair into match or non-match removes the only place twins, households, and incomplete records can wait. A rule that sends most pairs to review leaves the identity job unfinished.

William Winkler’s Census Bureau overview writes the match weight as a likelihood ratio \(R = P(\gamma \mid M) / P(\gamma \mid U)\), where \(\gamma\) is the comparison vector, \(M\) is the class of true matches, and \(U\) is the class of true non-matches. A high weight is a match. A low weight is a non-match. The middle band is clerical review. Thresholds come from the error bounds the organization accepted.

An **m-probability** is the chance of seeing this agreement pattern when the pair is a true match. A **u-probability** is the chance of seeing the same pattern when the pair is a true non-match. Agreement on a rare name is stronger evidence than agreement on a common name. Agreement on a reused case number or a default date of birth is weak evidence.

Two caveats belong beside the weight. Classical weights often assume that comparison outcomes are conditionally independent given match status. Household phones, shared household identifiers, shared addresses, and reused local numbers violate that assumption. A parent and a dependent can share a household identifier and a phone. Twins can share a phone and a birth date. Those agreements are dependent evidence of a household. The written refuse rule sits above the weight.

Unsupervised estimation of m-probabilities and u-probabilities needs a usable match class. A caseload extract with a handful of true duplicates and many household collisions is a poor training set. Deterministic replacement links and refused household links still have to be written as rules.

Fellegi and Sunter treated a large possible-link mass as a sign that the linkage process is of doubtful operational use. The identity note names the residual review band, the reviewer, and the booked time.

### 7.5 Shared identifiers, households, and reuse

A **phone** is a contact path. Households share phones. A reminder system may use a shared phone as a contact, with consent recorded separately. Identity remains a person decision. An **address** is a dwelling fact. Address agreement opens an inspection. The merge stays open.

A **household identifier** is a family or case-file key. Benefits systems store it because eligibility rules look at household composition. A parent and a dependent can share it and remain two people.

A **civil identifier** is stronger evidence when each person holds their own issued number. Public background, kept apart from any case and from any legal opinion: some schemes issue a distinct number to each resident, including dependents. A shared household pattern can still appear when a desk copied a family head’s number onto a dependent row, or when a visitor number and a later residency number both remain in the extract. A civil-looking string is still an identifier to inspect, scoped to its issuer and type.

A **local case number** is unique only inside the window the catalog states. After a migration or a recycling policy, the same local number can sit on two people. A **name** is weak alone. A full name chain is stronger than a given name and a family name.

### 7.6 Arabic names, transliteration, blanks, and defaults

Arabic names need their own folding. A full name chain often carries a given name, a father’s name, a grandfather’s name, and a family name. Short vowels are usually unwritten, so one Arabic name can appear as several Latin spellings. The definite article, a compound given name, and a lineage word such as bin or ibn can be attached, split, or dropped. Forms often cut the chain and sometimes put the family name first.

Compare the Arabic script when both rows carry it. Treat a Latin transliteration difference as a matching question. Lowering a match threshold to catch transliteration variants fills the clerical queue with common given names. The repair is a stated folding, then the other fields.

Blank and default values are a matching hazard of the same family. A default date of birth, a filler phone, a name stored as Unknown, or a catalog default case code will agree across unrelated rows. CDC’s 2025 de-duplication guidance tells registries to strip placeholder names such as Baby, Girl, Unknown, and None, and to eliminate filler phones, before matching. A default is missingness wearing a value.

### 7.7 False merge versus missed link

A **missed link** leaves one person as two records. The history is fragmented, a person count inflates, and a payment path can pay twice. Repair is a link, with both source rows retained. Hospital language calls the single-facility form a duplicate and the multi-facility form an overlap.

A **false merge** treats two people as one. A payment, a reminder, a status answer, or a letter can go to the wrong person, or can stop because the collapsed record looks ineligible. Repair is a disentangle. Hospital language calls this an overlay.

A false merge is usually worse than a missed link when the path can act on the wrong person. A missed link is still a defect. Lowering the match threshold to catch missed links often creates false merges. For a path that can pay or disclose to the wrong person, the default refuse is the false merge. Incomplete replacement evidence waits in the residual review band.

Repair verbs follow the error: deduplicate a missed link, disentangle an overlay, link an overlap. Healthcare language stays operational. A clinician assigns urgency. An assistant does not triage.

FHIR `Patient.link` is a useful design pattern: keep source rows, record `replaced-by` or `replaces`, and keep identifiers scoped to their issuer. `multipleBirth` exists because twins are a known identity hazard. Two equal identifier strings from two issuers are two identifiers until the systems are known to be the same.

### 7.8 Clustering, evaluation, zone, and neighboring jobs

A cluster identifier is a new object, distinct from a case number, a civil identifier, and a sign-in subject. Transitivity is a hazard: A linked to B and B linked to C puts A and C together only when both edges are true same-person links. When a chain is doubtful, send the doubtful edge to review before the cluster is closed. After two rows are accepted as one person, a surviving-record rule still has to say which local number remains active, which fields win when the two rows disagree, and which source row remains as evidence.

Evaluation draws a reviewed sample of auto-links, auto-non-links, and possible links, concentrated near the thresholds. False merges and missed links are counted separately. The residual review band and the blocking miss are recorded. Evaluation is re-run when a source, a threshold, or a refuse rule changes. A single match-rate figure can hide either error.

Identifying fields stay in the zone allowed to hold them. Classification says what a field is. Minimization says whether this purpose needs that field to leave. This topic is not legal advice. A language model asked to “deduplicate this list” would take identifying fields into a prompt and return a fluent cluster that a later audit cannot reapply as a written rule.

Neighboring jobs stay distinct. Sign-in belongs to [T42](T42-identity-sso.md). A household rule decides who lives together. A payment destination can be shared. Dropping a weak-evidence row removes a person from the operation. Calendar conversion and catalog as-of joins keep clocks and codes honest beside identity.

## 8. Worked example on a parallel case

The invented Qamar Housing Support Office runs a municipal benefits portal. Nothing in this vignette is a real beneficiary’s record. The office pays monthly housing support, sends status letters, and reports a caseload to a municipal board. Two neighborhood offices were merged into one portal last year, and each office previously issued its own local case numbers.

The operations director wants a cleaned caseload by Friday: how many people currently receive housing support. An analyst counted the Monday extract and wrote that row total on the first slide. A caseworker who works the queue every morning does not trust the slide. A vendor offers to merge on any shared civil identifier or phone and return a “single beneficiary view.”

Those are three requests. The director wants a board figure. The caseworker wants a list she can trust on Monday morning. The vendor wants a merge shortcut.

The team writes the unit first. The board figure is a count of people currently receiving housing support. The extract row count is a property of the file. The analyst’s total is a claim until the cluster job has counted people. Household composition remains a separate object, because some eligibility rules look at household income. The caseload the director asked for is still a person count: a payment, a letter, and a status answer attach to a person. After the rule has run, the team reports the row count as counted from the extract and the person count as counted from the clusters. The director’s last-quarter sentence stays marked as said.

The caseworker can point at hazards. The team treats those sentences as pairs to inspect.

A parent and an adult child share a phone, an address, and a household number. The intake desk collapsed them into one portal line because the desk treated the household as the unit. That line is one row and two people. The collapse is a false merge. A letter or a payment stop on that line can hit the wrong person. The rule Qamar writes keeps them apart. The household number remains available for household-income work.

Two siblings born on the same day share a phone. They remain two people. A phone block proposes them. The comparison vector shows agreement on phone and on date of birth, and disagreement on name and on local case number. Under an independence assumption the weight would treat those two agreements as separate evidence of one person. Qamar’s written refuse rule sits above the weight. A reminder path may still use the shared phone as a contact, with consent recorded separately.

A visitor later received a residency number. The residency row names the visitor number it replaces. Those two rows are one person. The replacement link is accepted as deterministic evidence. Leaving the two rows unlinked would be a missed link. The cluster file keeps both source rows and the accepted replacement link.

A local case number was reused after the portal migration. Two people carry the same case number in different years, with different dates of birth and different names. A case-number block proposes them. The decision rule refuses the merge.

After the two-office merger, one person still appears under two enterprise identifiers. The cluster job links that overlap when the identity rule says the rows are the same person. The enterprise index remains the home of that repair. The caseload job writes a person-level view for this count and leaves the enterprise index in place.

One row stores the given name in Arabic. Another stores a Latin transliteration of a similar name, with a different case number and a different date of birth. The written rule treats the Latin spelling as a matching question and refuses the merge when the remaining fields disagree. A third pair shares a default date of birth that registration wrote when the clerk left the field blank. That agreement is weak evidence. The default opens an inspection. The merge stays open.

A referential lookup, if Qamar later buys one, can confirm that an issued identifier exists. The household refuse rules stay in place after that lookup.

The identity note then states the unit, accepted links, refused links, the possible-link band, the error refused first, the match family for each accepted class, and the non-goals. One beneficiary is one person. Accepted links include a named visitor-to-residency replacement and a multi-office overlap whose demographics agree. Refused links include a shared household number, a shared phone without remaining-field agreement, a reused case number with disagreeing demographics, and a default date of birth as the main agreement. Possible links include a blank replacement field, a transliteration pair whose remaining fields mostly agree, and a multi-office pair with a missing date of birth. False merge is refused first. Missed replacement links are still repaired. Non-goals include rebuilding the enterprise index, rebuilding sign-in, and asking a language model to cluster the extract.

The team then runs the stages. Names, phones, and dates are normalized. Arabic script is compared when both rows carry it. Placeholder names and filler phones are marked as weak evidence. Blocking uses local case number, civil identifier, phone, household number, and a name-plus-birth-year key. Each block is a proposal list. The cluster job uses only accepted links. The reused-number pair, the siblings, and the parent-and-child pair stay as separate clusters. The visitor-and-residency pair becomes one cluster. The multi-office overlap becomes one cluster after review.

A reviewed sample counts false merges and missed links separately. The residual review band is named, with the caseworker as reviewer and with time booked before Friday’s board figure. The person count is the count of clusters among people currently receiving support. The row count sits beside it. The board receives those two figures, the unit, and the identity rule in short form. Identifying fields stay in the zone allowed to hold them. The vendor’s merge-on-any-shared-field offer stays a proposal. A later payment run and a later person split use the same clusters.

## 9. Judgment under client constraints

Clients often ask for a cleaned count, a shorter reminder list, and a vendor shortcut in the same meeting. The constraints that bind the answer are the unit, the written rule, the refuse-first error, the review band, and the zone.

If a director wants the row count because it matches last quarter’s slide, the engineer reports both figures and names the unit.

If a caseworker wants every shared phone merged so the reminder list is shorter, the engineer separates contact from identity. A shared phone can remain a contact path.

If a household-eligibility officer wants the household as the caseload unit, the engineer asks which decision the figure serves. Household income can be a household fact. A payment stop, a letter, and a person count remain person facts unless the benefit rule itself pays the household as one payee. Even then, the people inside the household stay distinct for identity.

If an enterprise-index owner wants the auto-merge accepted as identity, the engineer treats the auto-merge as a proposal. The caseload rule still writes refused household links.

If a data-integrity lead wants the match threshold lowered so every missed visitor-to-residency pair is caught, the engineer asks what false merges that lower threshold would create. Incomplete replacement evidence waits in the residual review band.

If a vendor offers a referential lookup as a complete identity repair, the engineer accepts the lookup as one match family and keeps the household refuse rules.

If a privacy officer wants identifying fields removed before matching, the engineer explains that the identity purpose needs those fields inside the allowed zone. Reporting can still minimize: the board figure carries counts and the rule.

If a leader wants the caseload cleaned by dropping anyone with a failed check digit, a blank name, or a filler phone, the engineer keeps the person in the operation. Weak evidence stays in review.

If a data scientist wants to split a later model on rows, the engineer asks whether the same person can appear on both sides. A person split uses the clusters.

If a vendor offers a language model to “find the duplicates,” the engineer keeps identifying fields out of an external prompt. A model can propose pairs for review. The merge stays open until the rule closes it.

The evidence that would change a decision is specific: a catalog window for a local case number, a replacement field that fails to name the earlier visitor number, a source statement about dependent identifiers, a reviewed sample that shows false merges, or a classification ruling that adds a field. Until that evidence arrives, the written rule stands.

## 10. Where this appears in an FDE engagement

Identity resolution appears when a leader’s figure arrives and the unit of that figure is a person; when two systems are joined on local keys; when a reminder, letter, or payment path acts on a person; when a master index is proposed; when a model needs a person split; when a sample is shared; and when sign-in is already solved and history identity remains open.

A join on a local key can miss a person whose key changed and can collide two people who reused a key. The join needs the identity rule, or it needs an explicit statement that the join is a local-key join. An FDE may write a purpose-built person view for one count and still leave the enterprise index in place. Identifying fields used for matching stay in the allowed zone.

The rehearsal client for this program is the fictional Al-Waha Health Cluster. When a course morning asks who counts as one patient, open this topic, then do the day’s discovery in the day’s files.

Healthcare appearances of the same method stay operational. A waitlist count needs a person unit. A false merge can place one person’s facts in another person’s path. A clinician assigns urgency. An assistant does not triage.

## 11. Failure modes

Weak work on identity is usually a unit error, a shared-field error, or a threshold error.

**Counting the file and calling it the population.** The engineer reports the row count because the spreadsheet is easy to total. Operations cannot find the people.

**Merging on the first shared field that looks unique.** A phone, a household identifier, an address, or a local case number is treated as a primary key. Households, twins, and reused numbers collapse into a false merge.

**Treating a default date, a filler phone, or a Latin spelling difference as identity.** Placeholder agreement creates false links. Transliteration is judged without the remaining fields.

**Splitting on a replacement the source already recorded.** One person remains two rows. The caseload inflates. A payment can go out twice.

**Treating an enterprise auto-merge or a referential hit as identity.** Households that the index proposed become false merges. Reused local numbers remain.

**Lowering the match threshold to clear missed links.** Households and twins enter the auto-link band. False merges appear.

**Clustering on transitivity after one weak link, or storing only accepted links.** A chain collapses people the refuse rule would have kept apart. A later audit cannot see the refuse rule.

**Dropping weak-evidence rows.** A failed check digit, a blank name, or a filler phone becomes a silent removal.

**Reporting one match rate, using a row split, or asking a language model to resolve identity.** The asymmetric harm disappears. The same person sits on both sides of a cut. Identifying fields enter a prompt.

**Confusing sign-in with history identity, or household with person.** A successful login is treated as a de-duplicated caseload. A household-income rule is used as a person-merge rule.

A strong engineer writes the unit, the accepted links, the refused links, the match family for each accepted class, the residual review band, the error refused first, and the two counts with their units.

## 12. Field checklist

Use this list on a client morning that needs a person unit.

- Name the decision and the unit. Keep people, households, cases, payments, and rows distinct.
- List identifier hazards: shared household identifiers, phones, and addresses; replaced visitor numbers; reused local numbers; Arabic and transliterated names; blanks and defaults.
- Treat shared identifiers as inspection openers. Leave the merge open until the written rule closes it.
- Name the match family. Write accepted links and refused links.
- List blocking keys with miss cost and false-proposal cost.
- Name the error refused first. Repair both errors. Name the residual review band, the reviewer, and the time.
- Cluster only accepted links. Check transitivity. Retain source rows. Write the surviving-record rule.
- Compare Arabic script when both rows carry it. Mark defaults as weak evidence.
- Count false merges and missed links separately on a reviewed sample.
- Keep identifying fields in the allowed zone. Give the board counts, units, and the rule.
- Keep sign-in identity as a separate object. Leave the identity note readable without the author.
- Keep client identifiers, phones, and real names out of prompts, tickets, and shared notes.

## 13. Artifact or evidence

The learner should be able to produce an **identity note**: a definition a caseworker, a data engineer, an index owner, and a later evaluator can apply without reopening the argument.

**Purpose.** State who counts as one person for a named decision.

**Must contain.** The decision and the unit: one person is one human being. Neighboring units that stay distinct. The role of each evidence field. The match family for each accepted class. Accepted links, including a recorded visitor-to-residency replacement. Refused links, including a shared household identifier, a shared sibling phone, a reused local number, and a default-value agreement. The residual review band, reviewer, and booked time. The error refused first. The clustering rule. Person count and row count, each marked as said, counted, or measured. Source files named without pasting identifiers.

**Claims the note refuses.** A row count as a person count. A shared field as identity. An enterprise auto-merge as identity. A referential hit as a finished refuse rule. Sign-in assurance as a history repair. A failed check digit as a removed person. A language model as the cluster job. A household as one person.

**Traceability.** A later reader can take a candidate pair and say whether the note would link it, refuse it, or send it to review. The caseload figure cites this note.

A second, smaller artifact is a **reviewed-sample sheet**: pair keys kept inside the allowed zone, the rule’s disposition, the reviewer’s disposition, and the error class if they disagree. The sheet is evidence for the two error counts.

## 14. Course lookup

Open this topic on **Week 3 Day 01**, when the morning’s work needs a person unit, a written identity rule, and a distinction between a false merge and a missed link. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic is a lookup for that morning. The day’s files hold the day’s discovery.

Neighbors on the same morning, for other parts of the work: [T23](T23-annotation-labels.md) for labels and guidelines in force, [T24](T24-synthetic-data.md) for invented samples, and [T25](T25-documents-bilingual.md) for documents, scans, and bilingual content.

Earlier foundations: [T07](T07-sql-messy-data.md) and [T20](T20-data-quality-pipelines.md). Sign-in identity remains [T42](T42-identity-sso.md).

## 15. Review, transfer, and further reading

### Review

1. Why is a person a different object from a row, and what evidence do rows and identifiers provide?
2. Give one false merge and one missed link, and name the operational harm of each.
3. Why does a shared phone, household number, or address open an inspection while the merge stays open?
4. What distinguishes a deterministic match, a probabilistic match, and a referential match?
5. What is a comparison vector, and why does a possible-match band exist?
6. Why does a replacement field justify a link that a shared phone leaves open?
7. Why do Arabic transliteration and default values need their own matching rules?
8. Why does the independence assumption fail for household fields?
9. What goes wrong if clustering applies transitivity after one weak accepted link?
10. Why must false merges and missed links be counted separately?
11. How is history identity different from sign-in identity?
12. What must an identity note contain so a later reader can apply it to a candidate pair?

### Transfer prompt

Think of a benefits roll, a membership list, a claims queue, a permit register, or a clinic waitlist in your own organization. Write the unit of the count, two identifier hazards a naive merge would mishandle, the false-merge or missed-link name for each hazard, the match family you would use, the refuse rule that sits above a shared identifier, and the review band you would keep. Name what a board figure may carry, and what identifying fields must stay in the allowed zone. Use your own organization’s public process, and keep personal data out of the note. Leave Al-Waha files closed for this transfer.

### Further reading

Public sources are summarized here. Course laws stay fictional. Health-IT pages are background. Nothing here is legal advice.

- Fellegi and Sunter, 1969. https://doi.org/10.1080/01621459.1969.10501049
- Winkler, Census Bureau overview, 2006. https://www.census.gov/content/dam/Census/library/working-papers/2006/adrm/rrs2006-02.pdf
- Christen, *Data Matching*, 2012. https://link.springer.com/book/10.1007/978-3-642-31164-2
- AHIMA duplicate, overlay, and overlap definitions. https://www.ahima.org/media/m1pldevh/ahima-pim-whitepaper.pdf
- ONC, 2025 SAFER Guide: Patient Identification. https://healthit.gov/resources/2025-safer-guide-patient-identification/
- GAO-19-197. https://www.gao.gov/products/gao-19-197
- CDC IIS de-duplication best practices, February 2025. https://www.cdc.gov/iis/media/pdfs/2025/02/De-Duplication_Best_Practices_Report.pdf
- FHIR Patient. https://www.hl7.org/fhir/patient.html
- [T07](T07-sql-messy-data.md), [T20](T20-data-quality-pipelines.md), [T42](T42-identity-sso.md)

## 16. Instructor slide spine

Keep slides lean. One idea each. The topic remains the after-class reference.

1. **One person is not one row.** A row is a recording event. A person is a human being. A count needs a unit.
2. **Objects to hold apart.** Row, person, identifier, household, cluster, enterprise identifier, sign-in subject.
3. **Shared identifiers open inspection.** Phone, address, household number, reused local number, default date. The merge stays open.
4. **False merge versus missed link.** Two people as one; one person as two. Name the harm. Name the error refused first.
5. **Three dispositions.** Link, possible link, non-link. Incomplete evidence waits.
6. **Three match families.** Deterministic, probabilistic, referential. Refuse rules sit above every family.
7. **Fellegi–Sunter in one picture.** Comparison vector, match weight, two thresholds, review band in the middle.
8. **Independence fails in a household.** Shared phone and shared birth date are dependent evidence. The refuse rule sits above the weight.
9. **Blocking proposes.** Case-number, phone, household, default-date. Each key misses some pairs and proposes others.
10. **Cluster only accepted links.** Transitivity after a weak link collapses a household. Store refused links.
11. **Qamar benefits portal.** Parent and adult child; same-day siblings; visitor replacement; reused case number; default birth date. Person count beside row count.
12. **Evaluate two errors.** Reviewed sample. False merges and missed links separately. Residual review band named.
13. **What leaves the zone.** Board figure: counts, unit, rule. Identifying fields stay. A model prompt is a poor identity engine.
14. **The identity note.** Unit, accepted links, refused links, review band, error refused first. A later reader can apply it to a pair.
