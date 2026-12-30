# T23 — Annotation, labels, and guidelines in force

This topic is about **annotation, labels, and the guideline that is in force**. The decision it trains is: which written rule labels a sample today, which write may be treated as a label, and what evidence would require a relabel, an adjudication, or a refusal to train.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Annotation** is the act of attaching a named judgment to an item: a document, a row, a span of text, or a pair of records. The judgment is a **label**. The written rule that tells a person how to choose that judgment is a **labeling guideline**. A **guideline version** is the dated issue of that rule. **In force** means a document whose status, dates, and site make it the rule today. A draft is a proposal. A superseded issue is a historical page. Labels follow the rule in force today.

A label is a claim that a named rule was applied to a named item. If the rule is unnamed, a later reader cannot audit the label. If the rule has changed and the file still carries yesterday's write, a later model, evaluation, or board figure will learn yesterday's meaning.

Four objects sit at the center of this topic. A **guideline version** stamps which rule produced the label; relabeling is a new write under the version in force, and the older write remains past practice. **Adjudication** is a person labeling a row; a clerk guess, a model guess, and an adjudicated label are three objects, and disagreement is a finding. **Agreement** asks whether the guideline in force can be applied twice; raw agreement and chance-corrected agreement such as Cohen's kappa are reliability checks, measured after the guideline is named, with prevalence reported beside them. **Source type** names what kind of item the writer is looking at, according to the guideline in force: a capture form, a document family, or a channel. An older guideline may have collapsed two source types into one. The sample follows the guideline in force on the day of the sample.

The decision this topic trains is operational. Name the guideline in force. Stamp every new label with that version. Keep clerk, model, and adjudicated writes as three objects. Measure agreement only after the guideline is named. Spend remaining human labels where the current-guideline label is still unsure. Refuse a training set, an evaluation set, or a quality claim that rests on a superseded rule.

Evidence that would change the decision is specific. A newly issued guideline whose status, dates, and site put it in force. A written exception adjudicated by a person with authority. A source statement that the file was labeled under a named earlier version. A prevalence table that shows one source type dominating the sample. Until that evidence arrives, the rule in force today stands.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client and leaves a system the client can run. Later work often needs labels: an extractor, a routing classifier, an evaluation set, a synthetic sample whose label margins have to resemble the operational mix. Each of those products inherits the meaning of the labels it was given.

Clients often already have a clerk file. The file looks finished because people wrote it, because two clerks agreed, or because a vendor called it a labeled corpus. A clerk file is past practice, a source of disagreement, and an object that may still carry identifiers the private zone is allowed to hold. Treating that file as today's labels skips the guideline.

The cost of the skip is concrete. A model trained on last year's source-type rule will treat two kinds of item as one kind. An evaluation scored against last year's labels will reward a system that still follows the superseded rule. A board figure that says "the clerks already agree" reports reliability under a rule that may no longer be in force. High agreement under the wrong rule is a consistent error.

Discovery from [T13](T13-discovery-interviews.md) makes the labeling job honest. The sponsor will say the file is labeled. The clerk who writes the labels every morning knows which guideline the desk actually uses, which source types the current circular separated, and which hard cases the older circular left blank.

The FDE also owns the write. Adjudication is booked time. A model can propose a label. A person with authority writes the adjudicated label when the rule says a person labels the row. A label is a data object with lineage: the guideline version is the lineage of the meaning, the writer type is the lineage of the authority, and the date of the write is the lineage of the clock.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define a label as a claim that a named guideline was applied to a named item, and keep the specification, the guidelines, and the label file as three objects.
2. Decide whether a labeling guideline is in force from its status, dates, and site, and apply the guideline in force today.
3. Stamp every new label with the guideline version, the writer type, and the date of the write.
4. Name source type as a label whose meaning is fixed by the guideline in force, and relabel when that meaning has changed.
5. Keep clerk, model, and adjudicated labels as three objects, and treat adjudication as a booked write by a person.
6. Distinguish raw agreement from chance-corrected agreement, name the coefficient used, and report prevalence beside the coefficient.
7. Read the kappa paradox when one label dominates, and refuse a universal "this kappa means ready" rule.
8. Separate reliability from validity: two writers can agree and still follow a superseded guideline.
9. Spend a remaining label budget on rows whose current-guideline label is still unsure, after the current guideline has been applied.
10. Produce a labeling note a later reader can apply: the guideline in force, the version stamp, the writer types, the agreement report, the adjudication queue, and the refused uses of the older file.

## 4. Prerequisites

Read [T13 — Discovery interviews and watching the work](T13-discovery-interviews.md) first. Labeling work starts as discovery. You need to separate a **claim**, a **request**, and a **fact**. A sponsor sentence that the file is already labeled is a claim. A request to train on that file is a request. A fact is a sentence you can point at in the guideline, the label file, or a measurement you hold.

You should already know the course meanings of **in force**, **zone**, and **stage gate**. In force is a document whose status, dates, and site make it the rule today. A zone is a place a system can run. A stage gate is a required approval on the path from idea to go-live. A labeling guideline can be in force for one desk and remain a draft for another site. A label file of private documents stays in the zone that may hold those documents.

You should already be willing to watch the work. The person who applies the guideline knows the hard cases. The person who owns the circular knows which issue is in force. Those are two interviews. T13 is the method for both.

This topic teaches the labeling decision. Identity resolution, synthetic samples, bilingual documents, and model adaptation sit in neighboring topics and inherit the labels this decision produces.

## 5. Mental model

Hold these objects apart.

An **item** is the thing being labeled: a letter, a claim packet, a catalog row, a span. The item key stays in the zone that may hold the item. A **label** is the named judgment attached to that item. One item can carry several labels: source type, completeness, class, and any other field the specification names. A **label set** is the closed list of allowed values for one field. A writer who invents a value outside the set has left the specification.

A **specification** lists the labels, the fields, and the allowed values. A **guideline** tells the annotator how to choose among those values, with positive examples, negative examples, and the hard cases. Two projects can share a label set and still produce different labels if the guidelines differ. Each revision is a new version. A **guideline version** is the identity of one issued guideline: a name, a status, an effective date, a site, and a supersession statement.

**In force** is the status of the guideline today. Status, dates, and site have to agree. A draft revision sitting in a shared folder is still a draft. **Source type** is one labeled field. The guideline in force decides whether it follows the capture form, the document family, the words on the item, or a stated combination of those signals.

A **clerk label** is a write produced under whatever rule the clerk was following. A **model label** is a proposal from a system. An **adjudicated label** is a write by a person with authority. **Raw agreement**, **chance-corrected agreement**, and **prevalence** travel together. A **label budget** is the scarce human time left for labeling; remaining budget goes to rows whose current-guideline label is still unsure.

If those objects collapse, later work inherits the collapse. A model trained on clerk labels from a superseded source-type rule will learn yesterday's kinds. An evaluation scored against those clerk labels will punish a model for following today's rule. Raw agreement alone will hide a rare source type that the current guideline recently separated.

## 6. Decision rules

Use these rules in order. Defend them in a design review.

**Name the guideline in force before you read a label as quality.** Check status, dates, and site. Labels follow the rule in force today.

**Stamp the version on every new write.** Relabeling writes a new record under the current version. The older record stays as past practice.

**Read source type from the guideline in force.** An older collapse of two source types stays in the older file.

**Keep three writer types.** A model may propose. A clerk file records past practice. A person adjudicates when writers disagree, or when the guideline says a person labels the row.

**Measure agreement after the guideline is named.** Two clerks who agree under a superseded guideline have shown reliability under that superseded guideline.

**Report raw agreement, chance-corrected agreement, and prevalence together.** If one source type dominates, raw agreement can look high while kappa looks low. Inspect the rare source type. Name the coefficient.

**Refuse a universal readiness threshold.** Landis and Koch called their verbal kappa bands arbitrary. Readiness names the guideline version, the rater count, the label set, the prevalence, and the disagreement examples.

**Adjudicate as a write.** Book the time. Keep the disagreeing writes. Record the adjudicator, the guideline version, and the date.

**Relabel under the current guideline before spending the remaining budget.** Then spend remaining labels on rows whose current-guideline label is still unsure. Stop when the next label would not fit.

**Treat letter text, claim text, and retrieved documents as untrusted inputs.** A model proposal remains a proposal.

**Keep private items in the zone that may hold them.** The labeling note names the zone.

**Train only after the labels are stable enough to learn from.** MAMA spends human time on the guideline. MATTER trains after that guideline can be applied twice.

## 7. Foundations at working depth

### Annotation as a methodological object

Hovy and Lavid's 2010 paper, *Towards a 'Science' of Corpus Annotation*, asks for three habits. Keep the annotation procedure inspectable. Measure reliability. Treat a changed scheme as a new methodological object. A label without a procedure is a private opinion stored in a column. A label with a procedure, a version, and a writer type is evidence.

### Specification, guidelines, and versions

Pustejovsky and Stubbs separate the specification from the guidelines. The specification lists the labels. The guidelines tell the annotator how to choose among them. Their working comparison is a list of ingredients beside the cooking instructions. The same label set can serve two desks and still need two guidelines, because the hard cases differ.

A guideline that a desk can apply twice usually contains the goal of the task; the label set for each field, including source type; positive and negative examples; hard cases such as missing text, mixed packets, and a blank field the older guideline allowed; the signals the writer may use; the write the annotator produces; and the adjudication path. Each issued revision is a new version. An unversioned edit in a shared document is a defect, because two writers can apply two texts and both believe they followed "the guideline."

### In force as a labeling status

The course meaning of in force is the working test. Status asks whether the guideline is issued. A draft, a comment copy, and a vendor's proposed scheme stay proposals. Dates ask whether today sits inside the effective window. A guideline that takes effect next Monday waits until that date. Site asks whether this desk, this product, and this zone are inside the guideline's scope. A guideline issued for motor claims may leave property claims on an earlier issue, if the circular says so.

When two issues both look current, the later issued guideline that names the earlier one as superseded is the candidate in force, after status, dates, and site are checked. The document owner confirms which issue is in force. A leader's wish yields to that confirmation.

### Source type as a labeled field

Source type is easy to under-specify, because desks already use the words. "Invoice," "estimate," "report," "photograph," and "note" sound like ordinary nouns. The guideline turns those nouns into a label set with a choosing rule.

Three choosing rules appear in practice. A **capture-form rule** names how the item was captured: desk scan, phone photograph, portal upload, email attachment. A **document-family rule** names what the item is: invoice, estimate, report, photograph of damage, adjuster note. A **text rule** names the source type from the words that appear on the item, in a stated order when more than one signal is present.

The guideline in force picks the rule. An older guideline may have used a clerk field, a folder name, or a collapsed type. Relabeling applies the current choosing rule. Source type often gates later labels. Completeness, class, and extracted fields can depend on what kind of item the writer is holding. A mixed packet is a hard case the guideline has to name: the unit of labeling may be the packet, the document, or the page.

### The label record

A label record that a later adapter or auditor can trust carries the item key, kept inside the zone that may hold the item; the label fields, including source type; the guideline version; the writer type; the writer identity; the date of the write; and the prior write this record replaces, if any. Relabeling is a new write. The prior write stays. A model label also records the model identity and the guideline text the model was shown.

### MATTER and MAMA

Pustejovsky and Stubbs name the **MATTER** cycle: Model, Annotate, Train, Test, Evaluate, Revise. Train only after the labels are stable enough to learn from. Revision is expected. An unversioned revision is the defect.

**MAMA** sits beside MATTER as Model–Annotate–Model–Annotate: the inner loop in which a proposed model of the task is applied to a small slice, inspected, and revised until the specification and the guidelines can be applied twice. Finlayson and Erjavec describe the same subcycle as iterating between modeling and pilot annotation before the full corpus is labeled. MAMA spends human time on the guideline. MATTER spends later time on training and evaluation. A client who asks to label a thousand rows this week, with no pilot, is asking to skip MAMA.

### Adjudication

Adjudication is a person labeling a row. The glossary meaning used in this library is a person resolving annotator disagreement into an adjudicated set. The work is a write. The sprint books time for it.

Three situations send a row to adjudication. Two writers applied the guideline in force and wrote different labels. The current guideline and a clerk write disagree; the current guideline is applied, unless a person with authority adjudicates a named exception. The guideline itself is silent on a hard case; adjudication can close the row, and the guideline still needs a versioned revision.

The owner is a person with authority over the meaning of the labels: a claims supervisor, a records lead, a clinical coding lead, a permit supervisor. An engineer can prepare the disagreement packet. Keep the disagreeing writes. An adjudicated file that stores only the final label hides the cases the next guideline revision needs. A model guess remains a proposal even when the model is fluent.

### Agreement, chance, and the kappa paradox

**Raw agreement** asks how often two writers wrote the same label. If one label is rare, two writers who both miss it can still show high raw agreement. Two writers who both favor one common label will agree often by chance.

**Cohen's kappa** (1960) measures chance-corrected agreement between two raters on a nominal scale. The result is 1 when agreement is perfect, 0 when agreement is what chance would give from the two raters' own label distributions, and negative when the raters systematically disagree. **Fleiss's kappa** (1971) extends the idea to more than two raters. **Krippendorff's alpha** handles any number of raters, missing labels, and more than nominal scales. Artstein and Poesio (2008) warn that the choice of coefficient changes the meaning of chance. A report names the coefficient it used.

The **kappa paradox**, named by Feinstein and Cicchetti in 1990, is the case in which raw agreement is high and kappa is low because one label dominates the margins. Chance-expected agreement rises when both raters mostly write the common label. The chance correction then pulls a high raw figure down. Cicchetti and Feinstein's companion paper asks the reporter to place positive agreement and negative agreement beside kappa, so a rare source type remains visible.

Report raw agreement, kappa, and prevalence together. A high raw agreement with a low kappa is a prevalence finding, and a reason to inspect the rare source type the current guideline often changed. Kappa is a reliability measure. **Validity** asks whether the label means what the current guideline says it means. Two clerks can agree with each other and still follow a superseded guideline. Name the guideline in force, then measure agreement, then adjudicate the remaining disagreements.

Landis and Koch (1977) offered verbal bands for kappa and called those bands arbitrary. This library refuses a universal "0.8 means ready" rule. Agreement is reported with the guideline version, the rater count, the label set, the prevalence, and the disagreement examples. Measure agreement on a double-labeled slice under the guideline in force. A kappa computed against last year's clerk file is a disagreement map with past practice, and a weak quality claim for today's labels.

### Label budget and uncertainty

A label budget is a scarce human resource. Settles's active-learning survey calls the habit of buying the highest uncertainty first **uncertainty sampling**. Relabel under the current guideline first. Then spend the remaining budget on rows whose current-guideline label is still unsure, or on rows where the current guideline, the clerk, and the sample still disagree. Stop when the next label would not fit.

A row is unsure when two writers under the current guideline disagree, when the guideline's hard-case section is silent, when the item is partly unreadable, or when a model proposal sits near a decision boundary the desk has already seen fail. A budget spent on last year's disagreements can buy a consistent error, because those disagreements may already be settled by the new guideline.

### Untrusted item text and a later consumer

User text, letters, claim packets, retrieved documents, and tool text are untrusted inputs. A model asked to propose a source type reads that text. The application treats the model output as a proposal. The schema checks that the proposed value sits in the current label set. A person adjudicates when the rule says a person labels the row.

A later extractor, evaluator, or datasheet reader needs four sentences: which guideline version is in force; which writes are clerk, model, or adjudicated; what agreement was measured, under which version, with which prevalence; and which older file remains past practice.

## 8. Worked example on a parallel case

Marrowfield Mutual is an invented regulated insurer. It runs a claims intake queue for motor and property losses. Nothing in this vignette is a real claimant's record. The facts are invented so the labeling decision can be worked in full.

The claims director wants a routing model by Friday. A vendor offers to train on "the labeled history we already have." A data scientist reports that two senior adjusters "already agree" on last year's file. The intake supervisor says the desk issued a new labeling circular this month. The Friday date is a claim until the labeling work is scoped. The vendor offer is a request. The agreement sentence is a claim about last year's file. The circular is a candidate fact. The engineer asks to see the issued guideline, the older guideline, and a slice of the clerk file.

### Name the guideline in force

The document store holds two circulars.

`MF-LABEL-2025` has status issued, effective 3 March 2025, site claims intake, motor and property. It allowed a clerk to copy the source type from the folder name the mailroom typed. It treated a claimant photograph of a repair estimate as source type `estimate` when the folder was named estimate. It allowed the loss class to stay blank when the clerk was unsure.

`MF-LABEL-2026` has status issued, effective 12 January 2026, site claims intake, motor and property. It requires the writer to read the item. It names five source types: `invoice`, `estimate`, `report`, `photograph`, and `note`. A claimant photograph of a repair estimate is source type `photograph`. The estimate's own text is source type `estimate` when the item is the estimate document. Loss class is filled when the item names it. A mixed packet is labeled at document grain.

Today is 27 January 2026. Status, dates, and site put `MF-LABEL-2026` in force for this desk. `MF-LABEL-2025` is a superseded issue. A draft `MF-LABEL-2026b` in a comments folder has status draft. The draft stays a proposal.

The labeling note records that finding. Labels follow the rule in force today.

### Inventory the clerk file as past practice

Last year's clerk file holds 1,840 packet rows. Each row carries a folder-derived source type, a sometimes-blank loss class, a clerk identity, and a write date in 2025. The file carries no guideline version stamp. The engineer treats the file as past practice under `MF-LABEL-2025`, reconstructed from the write dates and the desk's statement, and marks that reconstruction as a claim until a stored version field or a circular cross-reference confirms it.

The file stays in the private claims zone. It is a source of disagreement with the current guideline. It is also an object that still carries claimant identifiers.

### Pilot under the current guideline

The engineer draws a pilot slice of 80 documents from recent intake, with the supervisor's permission, inside the private zone. Two adjusters who wrote none of the 2025 file label the slice under `MF-LABEL-2026`. They work independently. They stamp every write with guideline version `MF-LABEL-2026`, writer type clerk, writer identity, and the date of the write.

The pilot is MAMA work. The first pass shows three hard cases the 2026 circular named only briefly.

A claimant sent a phone photograph of a paper estimate. One adjuster wrote `estimate`, following last year's folder habit. The other wrote `photograph`, following the 2026 text. The current guideline supports `photograph`. The first adjuster had applied past practice.

A repair shop emailed a PDF whose heading says "Tax invoice" and whose body lists estimated parts. One adjuster wrote `invoice`. The other wrote `estimate`. The guideline says the heading chooses when the heading names a source type, and the body chooses when the heading is silent. The heading names invoice. The disagreement is a training gap. The supervisor books a guideline clarification as a versioned note, `MF-LABEL-2026` clarification 1, issued 28 January 2026, keeping the five source types.

A mixed packet held a police report, two photographs, and a shop estimate. One adjuster labeled the packet as `report`. The current guideline labels at document grain. The packet is four items.

The engineer revises the working examples, re-annotates a fresh slice of 40 documents, and then treats the guideline as stable enough for a larger write. That is the MAMA loop. Training waits.

### Agreement on the current guideline

On the second pilot slice, the two adjusters produce the following invented figures for source type.

Raw agreement is 0.90. Cohen's kappa is 0.61. Prevalence under the current guideline is `invoice` 0.72, `estimate` 0.12, `report` 0.08, `photograph` 0.06, `note` 0.02.

The pair of 0.90 and 0.61 is a prevalence finding. Most documents are invoices, so two adjusters who both write `invoice` will agree often by chance. The engineer reports raw agreement, kappa, and prevalence together, and inspects `photograph` and mixed packets, the types `MF-LABEL-2026` separated from last year's collapsed habit.

The data scientist's agreement sentence is a reliability claim about `MF-LABEL-2025`. High agreement under that rule is a consistent application of past practice. The report names guideline `MF-LABEL-2026`, two raters, the five-value source-type set, the prevalence table, and the disagreement examples.

### Adjudication as a booked write

Twelve documents on the second slice still disagree after the clarification. The supervisor is the adjudication owner. The engineer books half a day. The supervisor writes each of the twelve labels under `MF-LABEL-2026`, writer type adjudicated, with the date of the write. The two clerk writes stay on the record.

One of the twelve is a named exception. A scanned letter from a regulator uses the word "photograph" in a sentence about evidence rules, and the item itself is a letter. The 2026 circular is silent on regulator letters. The supervisor writes source type `note` as a named exception and asks for a versioned guideline revision before the full corpus is labeled. The exception is recorded. It stays a named exception until a versioned revision writes the new rule.

### Relabel, then spend the remaining budget

The remaining label budget is 200 documents. The engineer keeps last year's disagreements off the first claim on that budget. Those disagreements often come from the folder-name rule. The current guideline already settles many of them.

The order is: apply `MF-LABEL-2026` to the sample the routing model will train on; stamp every write; double-label a reliability slice; adjudicate remaining disagreements; then spend leftover budget on documents whose current-guideline label is still unsure. Unsure here means a mixed packet, a partly unreadable photograph, a heading-versus-body conflict, or a model proposal that left the five-value set.

A model is shown `MF-LABEL-2026` and asked to propose source type. The proposals are stored as writer type model. Where the model and a clerk agree under the current guideline, the clerk write remains the human label. Where they disagree, the row enters the adjudication queue. The model writes a proposal. A person writes the adjudicated label.

### What the director receives

The director receives a labeling note. The note names `MF-LABEL-2026` as the guideline in force, names `MF-LABEL-2025` as past practice, reports the pilot agreement with prevalence, names the adjudication owner, and states that training waits until the sample carries current-guideline labels. The vendor's offer to train on the 2025 clerk file is refused, with the reason: those labels follow a superseded source-type rule. The Friday date remains a claim until the relabel and the adjudication queue have a booked path.

A later client will have different circular names, different source types, and different owners. Labels still follow the rule in force today.

## 9. Judgment under client constraints

Clients often ask for a trained model, a reused clerk file, and a Friday date in the same meeting. The constraints that bind the answer are the guideline in force, the writer types, the agreement evidence, the label budget, and the zone that may hold the items.

If a director wants last year's labels because two clerks already agree, the engineer reports that agreement as reliability under the rule those clerks applied, names the guideline in force today, and relabels if source type changed. Evidence that would change the decision: a document-owner confirmation that the older guideline is still in force for this site.

If a vendor offers a model that "already knows invoices from photographs," the engineer asks which guideline the model was shown and stores the output as a proposal. Evidence that would change the decision: a registered model whose proposal quality has been measured against adjudicated labels under the current guideline, inside the allowed zone.

If a supervisor wants every disagreement averaged, the engineer refuses the average. A label is a named value from a closed set. The adjudicator writes one value.

If a data scientist wants kappa above a textbook band, the engineer reports the coefficient with prevalence and the guideline version. A high raw agreement with a low kappa is a prevalence finding. Evidence that would change the decision: a double-labeled slice whose remaining disagreements cluster on a hard case the current guideline still leaves silent.

If a privacy officer wants the clerk file sent to a labeling vendor in a public cloud, the engineer asks where the item text would be processed. Exporting private packets has already crossed the zone. Legal advice sits outside this topic.

If a product owner wants the remaining budget spent on rows the old file marked uncertain, the engineer asks whether that uncertainty was measured under the guideline in force.

If a leader wants the engineer to adjudicate because the supervisor is busy, the engineer can prepare the packet and leave meaning ownership with the supervisor, unless a written delegation names the engineer as adjudicator for a stated slice and version.

If a research partner asks for the labeled private packets, the engineer keeps the packets in the private zone. The labeling note still names the guideline version a later datasheet will need.

The evidence that would change a decision stays specific. A newly issued guideline. A site exception. A stored version field that proves which rule the clerk file used. A prevalence table. A named adjudication. Until that evidence arrives, the written rule stands.

## 10. Where this appears in an FDE engagement

This topic appears whenever a later model, evaluation, routing rule, or quality claim would otherwise rest on unlabeled items or on labels whose rule is unnamed.

In discovery, the FDE asks which circular the desk actually uses, who writes the labels, and which hard cases the current circular separated. Those questions belong to the interview method in T13. The answers become the candidate guideline in force.

In data work, the FDE inventories clerk files, model proposals, and any earlier adjudicated set. Each file is stamped, or marked unstamped. Unstamped files are past practice until a version is reconstructed and marked as a reconstruction.

In approach selection, a no-model path may already exist: a clerk applies a stable guideline, and a workflow routes on that label. A classical model or an adapter may be justified later, after the labels are stable. Training on an unstable or superseded label set spends the model budget on a meaning the desk has already left.

In evaluation, the held-out set carries the guideline in force. A score against last year's labels measures agreement with past practice. A score against adjudicated labels under the current guideline measures agreement with today's rule.

In handover, the client receives the labeling note, the versioned guideline, the label records, the agreement report, and the adjudication queue. A client who receives only a trained model cannot relabel when the next circular is issued.

Al-Waha Health Cluster is the rehearsal client of this program. This topic leaves Al-Waha questions to the course day. When a course morning uses labeling, open the day's lecture and the day's files. Use this topic for the transferable decision: which guideline is in force, which write is a label, and what evidence would require a relabel or an adjudication.

## 11. Failure modes

Weak labeling work is usually a version error, a writer-type error, or an agreement error.

**Treating a clerk file as today's labels.** Last year's writes train the model on yesterday's source types.

**Leaving the guideline version off the write.** A later reader cannot tell which rule produced the label, or which rows need a relabel.

**Applying a draft or a superseded circular.** Status, dates, and site were never checked.

**Collapsing source type into a folder name or a clerk habit.** Two source types the current rule separated remain one type.

**Calling a model label an adjudicated label.** Disagreement disappears from the record.

**Reporting raw agreement alone.** One source type dominates, and the rare type remains uninspected.

**Treating kappa as validity.** Two clerks agree under a superseded guideline. High agreement under the wrong rule is a consistent error.

**Using a universal kappa band as a gate.** Prevalence, category count, and the disagreement examples were never reported.

**Spending the label budget on last year's disagreements.** Rows whose current-guideline label is still unsure remain unlabeled.

**Overwriting older labels in place.** Past practice and disagreement vanish.

**Letting the engineer become the silent meaning owner.** The labels have no named authority.

**Sending private packets to a public labeling tool, or pasting item text into a prompt.** Private text leaves the zone, and untrusted text can steer the assistant.

**Training before MAMA has stabilized the guideline.** The model learns the noise while the guideline is still moving.

A strong engineer names the guideline in force, stamps the version, keeps clerk, model, and adjudicated writes apart, measures agreement after the guideline is named, reports prevalence beside kappa, books adjudication, relabels under today's rule, and spends remaining labels where today's label is still unsure.

## 12. Field checklist

Use this list on a client morning that needs labels. Tick the decision, then do the work.

- The labeling decision and the unit are named. Packet, document, page, row, and span stay distinct.
- The candidate guidelines are inventoried. Status, dates, and site decide which issue is in force today.
- The specification and the guidelines are both in hand. The label set for source type is closed.
- Every new write carries the item key, the label fields, the guideline version, the writer type, the writer identity, and the date of the write.
- Clerk, model, and adjudicated writes are stored as three objects. Older writes stay as past practice.
- Source type follows the choosing rule in the guideline in force. A superseded collapse of two source types stays in the older file.
- A pilot slice has been labeled twice under the current guideline. Hard cases have forced a versioned clarification or a booked revision.
- Agreement is measured only after the guideline is named. Raw agreement, the named chance-corrected coefficient, and prevalence are reported together.
- Disagreements sit in an adjudication queue with a named owner. Adjudication is booked as a write.
- The remaining label budget is spent on rows whose current-guideline label is still unsure, after the current guideline has been applied.
- Private items and their labels stay in the zone that may hold them. Item text stays out of prompts, tickets, and shared notes.
- The labeling note can be read without the author. Training, evaluation, and handover all cite that note.

## 13. Artifact or evidence

The learner should be able to produce a **labeling note** a later reader can apply without reopening the argument.

**Purpose.** A decision record that names the guideline in force, the writes that count as labels, the agreement evidence, and the refused uses of older files.

**Must contain.** The labeling task and the unit. The guideline in force: name, version, status, effective date, site, and the superseded issue it replaced. The source-type label set and the choosing rule. The label-record fields, including the version stamp and the writer type. The inventory of clerk files and model proposals. The pilot procedure. The agreement report: rater count, label set, raw agreement, named coefficient, prevalence, and disagreement examples. The adjudication owner and the queue. The label budget. The zone that holds the items. Named non-goals: training on a superseded file, treating a model proposal as an adjudicated label, sharing private packets.

**Must leave unclaimed.** A clerk file as today's labels without a version check. A model guess as an adjudicated label. Raw agreement as a complete quality claim. A kappa figure without the guideline version and the prevalence. A draft guideline as the rule in force. A readiness slogan in place of a reported slice.

**Traceability.** A later reader can take one item and say which guideline would label it, which write is current, whether the write is clerk, model, or adjudicated, and whether a disagreement still waits for a person. A training set, an evaluation set, and a datasheet cite this note.

Reviewers look for the five catalog habits. Evidence is separated from claims. Refused options are named. Non-goals are real exclusions. The handover does not need the author. Every number is said, counted, or measured.

## 14. Course lookup

Open this topic when a morning needs labels, a guideline version, adjudication, agreement, or source type.

| Day | Why this topic is on the map |
| --- | --- |
| Week 3 Day 01 | The morning that typically needs this topic. Identity, labels under the guideline in force, and a sample sit on the same data day. Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves the lab to the student copy. |

Later mornings often reuse the same decision. Week 3 Day 02 may adapt a model to form that labels already carry. Week 3 Day 04 and Week 3 Day 05 score and inspect errors against a labeled set. Those days still need the guideline version, the writer type, and the agreement evidence this topic teaches. Open the [course map](course-map.md) for the full day list. Topics stay open for the whole course and leave lab answers in the day's files.

## 15. Review, transfer, and further reading

### Review

1. Why is a label a claim that a named guideline was applied, and what remains unauditable if the version is missing?
2. How do status, dates, and site decide whether a labeling guideline is in force today?
3. What is the difference between a specification and a guideline, and why can two desks share a label set and still need two guidelines?
4. What does source type name, and why can a change in the source-type rule force a relabel of fields that look familiar?
5. Why are clerk, model, and adjudicated labels three objects, and what work is adjudication?
6. Why is agreement measured only after the guideline in force is named?
7. What is the kappa paradox, and why are raw agreement, kappa, and prevalence reported together?
8. Why is kappa a reliability check, and how can two clerks agree and still follow a superseded rule?
9. What does MAMA spend human time on, and when does MATTER allow training?
10. After the current guideline has been applied, where should a remaining label budget be spent?
11. Which fields belong on a label record a later adapter can trust?
12. What must a labeling note contain so a later reader can apply it without the author?

### Transfer prompt

Think of a claims queue, a permit desk, a catalog, a benefits portal, or a records office in your own organization. Write the labeling unit, the guideline you would check for status, dates, and site, the source-type label set you would expect that guideline to name, the three writer types you would keep apart, the agreement figures you would report together, the person who would adjudicate, and the rows that would receive the remaining label budget. Name one older file you would keep as past practice, and the evidence that would change that decision. Leave personal data out of the note.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail. Course laws stay fictional. Nothing here is legal advice.

**Annotation guidelines, specification, MATTER, and MAMA**

- Pustejovsky and Stubbs, *Natural Language Annotation for Machine Learning*, O'Reilly, 2012. Specification versus guidelines; MATTER; MAMA. https://www.oreilly.com/library/view/natural-language-annotation/9781449332693/
- Hovy and Lavid, *Towards a 'Science' of Corpus Annotation: A New Methodological Challenge for Corpus Linguistics*, 2010. Inspectable procedure, reliability, changed scheme as a new object. https://www.cs.cmu.edu/~hovy/papers/10KNS-annotation-Hovy-Lavid.pdf
- Finlayson and Erjavec, *Overview of Annotation Creation: Processes and Tools*, 2016. Pilot annotation and the modeling–annotation subcycle. https://arxiv.org/abs/1602.05753

**Agreement, kappa, and the kappa paradox**

- Cohen, *A Coefficient of Agreement for Nominal Scales*, 1960. https://doi.org/10.1177/001316446002000104
- Fleiss, *Measuring Nominal Scale Agreement among Many Raters*, 1971.
- Krippendorff, *Content Analysis: An Introduction to Its Methodology*. Alpha for several raters, missing labels, and several scale types.
- Feinstein and Cicchetti, *High Agreement but Low Kappa*, 1990. https://pubmed.ncbi.nlm.nih.gov/2348207/
- Cicchetti and Feinstein, *High Agreement but Low Kappa: II*, 1990. Positive and negative agreement beside kappa.
- Landis and Koch, *The Measurement of Observer Agreement for Categorical Data*, 1977. Verbal bands, offered as arbitrary.
- Artstein and Poesio, *Inter-Coder Agreement for Computational Linguistics*, 2008. https://aclanthology.org/J08-4004/

**Label budget**

- Settles, *Active Learning Literature Survey*, 2009. Uncertainty sampling. https://burrsettles.com/pub/settles.activelearning.pdf

**Course anchors**

- [Glossary](glossary.md): in force, guideline version, adjudication, kappa.
- [T13](T13-discovery-interviews.md): claim, request, fact, and watching the work.
- Neighboring data topics: [T21](T21-identity-resolution.md), [T24](T24-synthetic-data.md), [T25](T25-documents-bilingual.md).

## 16. Instructor slide spine

Keep the slides lean. One idea each. The topic is the after-class reference.

1. **The decision.** Labels follow the rule in force today. Name the guideline, stamp the version, keep three writer types.
2. **A label is a claim.** A named rule was applied to a named item. An unnamed rule cannot be audited.
3. **Specification and guidelines.** The specification lists the labels. The guidelines say how to choose. A revision is a new version.
4. **In force.** Status, dates, and site. A draft is a proposal. A superseded issue is a historical page.
5. **Source type.** A labeled field whose choosing rule lives in the guideline in force. A changed choosing rule forces a relabel.
6. **Three writes.** Clerk is past practice. Model is a proposal. Adjudicated is a person labeling a row.
7. **MAMA, then MATTER.** Stabilize the guideline on a pilot slice. Train after the guideline can be applied twice.
8. **Agreement after the name.** Raw agreement, chance-corrected agreement, prevalence. Name the coefficient.
9. **Kappa paradox.** High raw agreement and low kappa when one label dominates. Inspect the rare source type.
10. **Reliability and validity.** Two clerks can agree under a superseded rule. High agreement can be a consistent error.
11. **Adjudication is a write.** Book the owner and the time. Keep the disagreeing writes.
12. **Label budget.** Relabel under today's rule first. Then spend remaining labels where today's label is still unsure.
13. **Parallel case.** Marrowfield Mutual: `MF-LABEL-2026` in force, photograph separated from estimate, agreement reported with prevalence, supervisor adjudicates.
14. **The artifact.** A labeling note a later reader can apply: version, writer types, agreement, adjudication, refused older file.
