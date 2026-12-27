# P01 — Reading technical English for this program

This is a **prep** topic. It is about reading the English that carries technical and professional work in this program. The decision it trains is: treat a sentence as a claim, a request, a fact, a definition, a constraint, or an instruction; follow only what the sentence actually authorizes; and name the evidence that would change that reading.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

Technical English is the ordinary English used to describe systems, rules, measurements, and work. It uses everyday grammar. It also uses named terms, modal verbs, status words, clocks, and numbers that a casual reading can flatten. A **modal verb** is a word such as *must*, *shall*, *should*, *may*, or *can*. Each one changes what the sentence requires. A **status word** is a label such as *draft*, *in force*, *superseded*, or *proposed*. Each one changes whether the sentence is the rule today.

Lecture chapters, topic pages, client packets, circulars, interview notes, dashboards, and steering slides all arrive as English. A reader who treats every sentence as equally settled will build on the wrong kind of sentence.

The decision this topic trains has four parts.

1. **What to do.** Name the kind of sentence in front of you. Keep the speaker, the date, the status, the clock, and the unit attached to any figure. Look up a course word when the page uses it as a defined term. Follow an instruction only after you know which document is in force for this reader and this site.
2. **What to refuse.** Refuse to treat a heading, a fluent paragraph, a product name, a date inside a sponsor sentence, or a number on a slide as evidence. Refuse to collapse two disagreeing documents into one convenient account. Refuse to follow a draft as if it were the rule today.
3. **What evidence would change the decision.** A file you hold, a log, a measurement you ran, a document whose status and dates make it the rule today, or a named owner who can confirm a term. A later sentence that restates the same claim is still a claim.
4. **What a weak reader does instead.** Skims for familiar words. Treats *should* as *must*. Treats an example as a definition. Quotes a percentage without its denominator. Copies a sponsor sentence into the plan.

A **claim**, in this library, is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. Those three course words stay in force for every later topic. This prep page is the floor under them: you cannot separate claim from fact if you cannot yet see what a sentence is doing.

## 2. Why an FDE needs it

A **forward deployed engineer** embeds with one client, owns a production outcome, and leaves something the client can run. The work starts with language. The sponsor speaks. The floor speaks. A circular speaks. A dashboard speaks. Those speakers can be sincere and still describe different objects, different clocks, and different owners.

RAND’s 2024 interviews with experienced AI practitioners ranked misunderstanding of intent and purpose as a leading cause of AI-project failure. That finding is what practitioners believe, from interviews. It is a reason to read the arriving sentence as a hypothesis about a problem, and a reason to unpack a product name into the jobs people are trying to get done. A **job-to-be-done** is the progress a person is trying to make in a situation. A product name is usually a proposed hire for several jobs.

The syllabus asks for working proficiency in English, particularly for technical materials. Working proficiency here means you can tell an instruction from an explanation, a definition from an example, a draft from a page that is in force, and a published figure from a measurement you hold. The mixed cohort includes engineers, data people, architects, product managers, and consultants. Every later topic still assumes that you can read a professional page and keep its claims marked. In Weeks 5 and 6 the client changes. The sentence kinds stay the same.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Name the kind of a professional sentence: claim, request, fact, definition, constraint, instruction, example, or status.
2. Keep speaker, date, status, clock, unit, and denominator attached to any figure you repeat.
3. Read modal verbs at the strength the page wrote, and keep *should* as a recommendation.
4. Treat a heading, a product name, and a fluent paragraph as pointers to the sentence that defines or measures.
5. Separate a definition from an example, and a scope word such as *all*, *some*, or *typically* from a universal rule.
6. Treat a document as in force only when status, dates, and site make it the rule today.
7. Keep two disagreeing documents as two accounts until a system of record settles them.
8. Unpack a sponsor product sentence into jobs, users, and owners, and mark the whole sentence as a claim.
9. Produce a reading note a later reader can reconstruct, and name the evidence that would change the reading.

## 4. Prerequisites

This is a floor topic. You need working English and the willingness to slow down on a professional page. Python, SQL, and cloud experience can wait.

Read [How to use this library](00-how-to-use.md) once. Keep the [glossary](glossary.md) nearby. Course words keep the meanings on that page: claim, request, fact, baseline, zone, in force, and stage gate.

Later prep topics assume this reading habit. [P02](P02-python-terminal-floor.md) assumes you can tell an instruction from a picture of a file. [P03](P03-spreadsheet-to-sql.md) assumes you can keep a clock and a denominator attached to a number. [P04](P04-cloud-vocabulary.md) assumes you can treat a vendor sentence as a claim until a zone and a residency rule are named. When a morning uses a defined word, open the matching topic from the [course map](course-map.md).

## 5. Mental model

Read a professional page as a stack of sentence kinds, sitting on a source, under a status, at a clock.

```text
source  ->  status and dates  ->  sentence kind  ->  what you may do next
   |              |                    |                      |
 who wrote     draft / in force     claim / fact /         follow, ask,
 it, and when  / superseded         instruction /          measure, or
                                    definition             refuse
```

A **source** is the person, office, file, or system that produced the sentence. A sponsor, a clerk, a vendor, a dashboard, and a circular are different sources. The same words from two sources remain two sentences.

A **status** is the life-cycle label on a document. A draft can be useful and still fail to be the rule. A superseded page can explain history. **In force**, in this library, means a document whose status, dates, and site make it the rule today.

A **sentence kind** is the job the sentence is doing.

| Kind | What it is | What you may do with it |
| --- | --- | --- |
| Claim | Their sentence, or a figure they published | Copy it with speaker and date. Keep it marked as published. |
| Request | What you will do next | Name the next file, person, or measurement. |
| Fact | A sentence you can point at in a file, a log, or a measurement you hold | Use it, and keep the pointer. |
| Definition | The meaning a page assigns to a term | Use that meaning on that page. Look up the course meaning when the library has one. |
| Constraint | A limit on what may be stored, shown, decided, or built | Keep it attached to the work. A constraint is often a stage-gate input. |
| Instruction | A step the page authorizes you to take | Follow it in the document that is in force for this task. |
| Example | An illustration of a rule | Keep it as an illustration. |
| Status | A label on a document, a row, or a model | Read it before you treat the surrounding text as current. |

A **clock** is the time rule a figure uses. Arrival time, completion time, working-day time, and wall-clock time can all be sincere and still disagree. A **unit** is what the number counts: minutes, cases, people, rows, or conversations. A **denominator** is the valid-event count under a rate. A percentage without a denominator is a slogan.

The mental model is a habit of attachment. Every sentence you reuse keeps its source, its status, its kind, and, when it is a figure, its clock, unit, and denominator.

## 6. Decision rules

Use these rules when a page, a meeting, or a slide asks you to act.

1. **Name the kind before you reuse the sentence.** If you cannot name the kind, keep it out of a plan, a memo, or a prompt.
2. **Keep the speaker and the date.** A claim copied without its speaker becomes an orphan figure that later looks like a fact.
3. **Read the modal verb as written.** *Must* and *shall* require. *Should* recommends. *May* permits. *Can* describes ability.
4. **Read status, dates, and site before you follow a document.** A page that is not in force for this reader and this site is background.
5. **Treat a definition as local until the library or the client confirms it.** Course words keep the course meanings.
6. **Keep examples in the example column.** An illustration of a refused case is not the full refusal list.
7. **Keep two disagreeing documents as two accounts.** Name the system of record you still need. A **system of record** is the system that holds the fact. A number on a slide is not that system.
8. **Unpack a product sentence into jobs.** Book, answer, notify, and decide are different jobs. A named person who already owns a decision is a reason to stop.
9. **Ask for the producing file.** If a figure cannot be pointed at, it remains a claim.
10. **Stop at the open gate.** A **stage gate** is a required approval on the path from idea to go-live. Construction language on a kickoff slide leaves that gate open.

Evidence that would change a reading includes a producing file, a measurement you hold, a document that is in force, a named owner’s confirmation of a floor term, and a clock definition that reconciles two figures. A second slide that repeats the first slide leaves the reading unchanged.

## 7. Foundations at working depth

### 7.1 How professional pages are built

A professional page usually has a title, a status line, a purpose, definitions, rules, examples, and sometimes a table. The title names the subject. The status line says whether the page may govern. Definitions bind words. Rules bind action. Examples illustrate. Tables compress rules and often hide the clock in a column header. Read the status line and the date before the body. A fluent draft can still fail to be the rule today.

ISO/IEC/IEEE 29148, the public requirements-engineering practice, treats a requirement as a statement that is necessary, verifiable, and clear enough for a later reader to test. When a sentence cannot be tested, it is not yet a requirement. It may still be a useful claim.

### 7.2 Definitions, examples, and scope

A **definition** assigns a meaning. An **example** shows one case. A **scope word** limits how far a rule reaches. *All* is universal. *Some* is partial. *Typically* is a pattern. *Including* opens a list. *Consisting of* usually closes it. *And* requires both sides. *Or* can mean either, or both; when the page is silent, write the ambiguity down and ask.

Watch for a definition that arrives late. A kickoff slide may use *urgent*, *open*, *closed*, or *complete* as if the room already shared the meaning. The floor often has a different meaning, and a circular may have a third. Collect the candidate meanings. The sponsor’s meaning arrived first. That is a reason to record it, and a reason to keep looking.

### 7.3 Numbers, clocks, and comparisons

A number in professional English is a compressed claim until you restore what was compressed.

| Question | Why it matters |
| --- | --- |
| Who published it? | A vendor figure remains a claim about the site that produced it. |
| What does one unit count? | Rows, people, cases, and conversations are different grains. |
| Which clock? | Start-to-finish, queue time, and dwell time can all be called “waiting.” |
| Which window? | Last week, last quarter, and “since go-live” are different populations. |
| Which filter? | “All cases” and “cases that reached a desk” are different denominators. |
| Compared with what? | A baseline is the simple score a heavier method has to beat. A comparison without a baseline is a mood. |

When two figures disagree, write both clocks. Keep them apart. Ask which system of record produced each figure, and whether the two figures were ever meant to measure the same thing.

### 7.4 Instructions and explanations

An **instruction** authorizes a step. An **explanation** tells you why a step exists, or what a term means. Course days keep those jobs apart. A lecture chapter teaches a decision. A lab chapter authorizes steps. A topic page teaches a transferable idea. On a client page, a circular may explain a policy and then instruct a desk. Follow the instruction that is in force. Keep the explanation as context. A coding-assistant reply is an explanation at best. It is not a client instruction, and it is not a fact.

### 7.5 Tables, footnotes, and headings

A heading is a pointer. The sentence under the heading carries the rule. A footnote often carries the clock, the exclusion, or the site limit. A table cell often carries a number whose meaning lives in the column header and in a note under the table. Read the header, the note, and the cell as one sentence.

When a table and a paragraph disagree, keep both. The paragraph may be a claim. The table may be an extract. The extract may still be the wrong grain. [P03](P03-spreadsheet-to-sql.md) trains that grain decision. This topic trains you to notice the disagreement and to keep the two accounts apart.

### 7.6 Bilingual and operational pages

Client work can arrive in more than one language. Treat a translation as a new source. Keep the original title, the translator if named, and the status of the original. A translated draft is still a draft.

Healthcare language in this library stays operational. A clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage. Keep care decisions with the named clinical owner. This topic teaches reading.

### 7.7 What “working English” means on Day 1

You need the ability to slow a page down, mark sentence kinds, and write a next request. A short reading note beats a long paraphrase.

## 8. Worked example on a parallel case

The parallel case is the Nadira Municipality permit desk. The facts are invented. The skill is reading.

You arrive on a Sunday. The desk issues building, shop, and event permits. A slide from the Director of Municipal Services, dated that morning, says:

> An AI permit assistant, live in six weeks, that answers every applicant, scores urgency, and clears the backlog.

You copy the sentence with the speaker and the date. You mark the whole sentence as a claim. You unpack the jobs: answer an applicant, score urgency, clear a backlog. You write candidate users: applicants, counter clerks, inspectors, and the officer who already owns urgency for safety-related permits. Six weeks stays inside the claim. A date inside a sponsor sentence is part of the claim.

A clerk hands you three pages.

The first page is a circular titled *Counter hours and document list*, marked `status: in_force`, with dates that cover today, and scoped to Nadira counters. It says applicants *must* bring an identity document, and that event permits *should* be filed ten working days ahead. You keep *must* and *should* apart. You still check whether a later circular superseded this one.

The second page is a draft titled *Urgency guide*, marked `status: draft`, with no site list. It describes three urgency bands and gives two examples. You keep it as background. You leave scoring to the page that is in force. You write a request: ask the officer who owns urgency which guide is in force today.

The third page is a dashboard printout. It says “average wait: 11 days.” The column header says *closed permits, last quarter*. A footnote says withdrawn applications are excluded. You restore the compressed sentence: among permits that closed last quarter, excluding withdrawals, the printed average was 11 days. That printout is a claim until you hold the producing extract. You also ask which clock “wait” uses: filing to decision, or filing to first inspection.

A vendor account manager offers a containment figure from another city. **Containment**, in contact-center language, is the share of conversations handled without a person. You write the figure beside the other city. Nadira is this desk. The published figure remains a claim about the site that produced it.

Your reading note for the morning is short.

| Sentence | Kind | Source and status | Next request |
| --- | --- | --- | --- |
| AI permit assistant, live in six weeks | Claim | Director slide, that morning | Unpack jobs; do not plan construction |
| Identity document must be brought | Instruction, if the circular is in force | Counter circular, in force, Nadira | Confirm no later circular |
| Event permits should be filed ten working days ahead | Recommendation | Same circular | Do not write it as a hard stop |
| Three urgency bands | Background | Draft guide | Ask the urgency owner what is in force |
| Average wait: 11 days | Claim | Dashboard printout, closed permits, last quarter, withdrawals excluded | Ask for the producing extract and the clock |
| Vendor containment figure | Claim | Other city, vendor | Keep it off Nadira’s baseline |

The backlog is still unmeasured. The approach is still unchosen. The fluent kickoff has stayed a claim. That is the reading decision.

## 9. Judgment under client constraints

Time is short. The sponsor wants a date. A vendor wants a pilot. A clerk wants the circular the counter actually uses. Keep those pressures from changing a sentence kind.

When a sponsor asks whether the wait is 11 days, answer with the restored sentence and the missing pointer: closed permits last quarter, withdrawals excluded, producing extract and clock still needed. When a draft is the only page in the room, say so, and ask who can confirm the page in force.

When two offices use the same word for different objects, keep two columns. *Open* at the counter may mean “filed and unpaid.” *Open* in the inspector’s list may mean “paid and awaiting a visit.” [P03](P03-spreadsheet-to-sql.md) continues that problem at the table grain. When a page is classified, read only what the access grant allows, and keep the classification on the note. A reading note is a copy. Copies inherit constraints.

When the client’s English is a second language for the speaker, confirm nouns. Guessing a noun because the sentence was fluent is how the wrong object enters the plan. Course laws stay fictional. A circular in a parallel case is an invented client document.

## 10. Where this appears in an FDE engagement

Reading technical English appears on the first morning and on every later morning. Arrival work marks the sponsor sentence, the access rule, and the interview notes. Measurement work reads numbers with clocks and denominators. Approach work reads a problem statement without letting a product name choose the method. Integration work reads a contract and a status field. Evaluation work reads a score beside its baseline. Security and privacy work reads a classification and a document that is in force. Steering work reads a readout as a decision request, with claims still marked.

In this program, the rehearsal client is named only as a pointer. This topic does not answer rehearsal questions or interpret rehearsal files. When a course morning uses a defined word, open the matching topic. In a real engagement, the same habit appears in the first client folder you are allowed to open.

## 11. Failure modes

These are generic weak readings. They are not a day’s hidden trap.

1. **Heading trust.** A title is quoted as the rule, and the status line is unread.
2. **Modal upgrade.** *Should* becomes *must* in the notes.
3. **Example promotion.** Two illustrations become the full policy.
4. **Orphan figure.** A number is copied without speaker, date, clock, unit, or denominator.
5. **Silent merge.** Two disagreeing documents become one averaged story.
6. **Draft as rule.** A fluent draft governs because the in-force page was harder to find.
7. **Product-name planning.** The sponsor’s product sentence becomes the scope, including a date and a decision a named person already owns.
8. **Vendor transfer.** A figure from another site is treated as this client’s baseline.
9. **Translation collapse.** A translated draft is treated as the original page in force.
10. **Paraphrase without a pointer.** A later reader cannot find the sentence that was read.
11. **Assistant as source.** A coding-assistant reply is copied as if it were a circular or a measurement.
12. **Scope-word blindness.** *Typically* is read as *always*.

A weak reader produces a confident summary. A strong reader produces a shorter note with kinds, sources, and next requests.

## 12. Field checklist

Use this list when you open a professional page or leave a kickoff.

- I copied the arriving sentence with speaker and date.
- I named the sentence kind before I reused it.
- I read status, dates, and site before I treated a document as in force.
- I kept *must*, *should*, *may*, and *can* at the strength the page wrote.
- I kept definitions, examples, and scope words in separate columns.
- I restored clock, unit, window, filter, and denominator on every figure I repeated.
- I kept two disagreeing documents as two accounts, and named the system of record I still need.
- I unpacked a product sentence into jobs, users, and owners.
- I wrote the next request: the file, the person, or the measurement.
- I kept classified text inside the grant I hold, and left care decisions with the named clinical owner.
- I treated a coding-assistant reply as a possible explanation, never as a client source.
- I can show a later reader the original sentence and the kind I assigned.

## 13. Artifact or evidence

The artifact this topic asks for is a **reading note**. It is a short table or a short set of labeled lines. A later reader should be able to reconstruct the morning from it.

A usable reading note contains:

1. The original sentence, or a faithful short quotation, with speaker and date.
2. The sentence kind.
3. The source and the status, including whether the document is in force.
4. For a figure: clock, unit, window, filter, and denominator, or an explicit statement that one of those is missing.
5. The next request.
6. What you refused to treat as settled.

The evidence that the reading was sound is reconstructability. A colleague who was not in the room can see what was claimed, what was instructed, what remains unmeasured, and what you will do next. On a course day, the day’s own written pieces remain the day’s pieces. This prep artifact is practice for the habit those pieces assume.

## 14. Course lookup

Open this topic before Day 1 if professional technical English is still slow for you. Open it again whenever a morning’s pages mix claims, instructions, drafts, and figures.

| When | Why the reading habit is under load |
| --- | --- |
| Before Day 1 | The library and the first packet assume marked claims and defined terms. |
| Week 1 Day 01 | Arrival is hearing an ask and keeping interview notes reconstructable. |
| Week 1 Day 02 | Leaders’ numbers need clocks, baselines, and systems of record. |
| Week 1 Day 05 | A steering readout keeps claims marked and asks for a decision. |
| Week 2 Day 02 | Feed descriptions and status fields have to be read as contracts. |
| Week 3 Day 03 | A document that is in force has to be distinguished from a search hit. |
| Week 3 Day 05 | Requirements have to be readable, testable, and scoped. |
| Week 4 Day 05 | Handover language has to stay reconstructable for a later reader. |
| Weeks 5 and 6 | A new client brings new nouns. The sentence kinds stay the same. |

The [course map](course-map.md) lists the core topics each day typically needs. This prep page is the floor under those topics.

## 15. Review, transfer, and further reading

### Review questions

1. What is the difference between a claim, a request, and a fact in this library?
2. Why is a date inside a sponsor sentence part of the claim?
3. What three tests decide whether a document is in force?
4. How do *must* and *should* differ in a note you will reuse?
5. What must stay attached to a percentage before you repeat it?
6. Why do two disagreeing documents stay two accounts?
7. What belongs in a reading note so that a later reader can reconstruct the morning?
8. What evidence would change a reading from claim to fact?
9. What does a heading fail to carry that the status line and the body carry?
10. How should a vendor figure from another site be filed?

### Transfer prompt

Take one page from your own organization: a circular, a dashboard printout, a vendor slide, or a steering note. Write a reading note with sentence kinds, sources, statuses, and next requests. Use your page. The method should still make sense there.

### Further reading

Public sources, summarized. Prefer the primary page. Nothing here is legal advice.

- ISO/IEC/IEEE 29148, requirements engineering practice. A requirement should be necessary, verifiable, and clear enough for a later reader to test.
- Barbara Minto, *The Pyramid Principle*. Lead with the decision, then the supporting reasons.
- Rob Fitzpatrick, *The Mom Test*. People answer the question asked.
- RAND, *The Root Causes of Failure for Artificial Intelligence Projects*, 2024. Practitioner interviews on misunderstanding intent and purpose.
- [Glossary](glossary.md). [P03](P03-spreadsheet-to-sql.md). [T59](T59-requirements-writing.md).

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **Prep topic.** Reading technical English. Decision: name the sentence kind before you reuse it.
2. **Three course words.** Claim, request, fact. Keep speaker and date on every claim.
3. **Sentence kinds.** Claim, request, fact, definition, constraint, instruction, example, status.
4. **In force.** Status, dates, and site. A draft is background.
5. **Modal verbs.** Must, should, may, can. Keep each at the strength the page wrote.
6. **Figures.** Clock, unit, window, filter, denominator.
7. **Two accounts.** Disagreeing documents stay apart until a system of record settles them.
8. **Product sentences.** Unpack into jobs, users, and owners. A date is part of the claim.
9. **Parallel case.** Nadira permit desk: circular, draft, dashboard, vendor figure.
10. **Reading note.** Original sentence, kind, source, missing pointer, next request.
11. **Failure modes.** Heading trust, orphan figures, draft as rule, vendor transfer.
12. **Close.** What to do, what to refuse, what evidence would change the reading.
