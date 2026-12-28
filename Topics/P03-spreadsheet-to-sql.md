# P03 — Spreadsheet-to-SQL thinking

This prep topic moves a reader from a sheet a person can see to a query a system can rerun. The decision it trains is: which question the sheet is answering, and how to ask the same question of a table without trusting a pasted total.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A spreadsheet total is a claim until the filter, the clock, and the duplicate rule are named. **SQL**, Structured Query Language, is the language that asks a relational table those questions again. A **table** is a named set of rows that share columns. A **row** is one record. The **grain** of a row is what one row stands for: one application, one applicant, one inspection, one day. A row is not always a person.

The decision this topic trains has four parts.

1. **What to do.** Name the grain. Name the clock. Count duplicates. Rerun the question as a query. Mark the sheet total as a claim until then.
2. **What to refuse.** Refuse a total with no clock. Refuse counting rows as people when the grain is applications. Refuse a pasted total as a measurement. Refuse a join that silently multiplies rows.
3. **What evidence would change the decision.** A query that prints the same question. A distinct count. A clock column. A duplicate list. A denominator.
4. **What a weak reader does instead.** Trusts the sheet. Counts rows as people. Forgets the filter. Copies the total into a slide.

A **claim**, in this library, is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A sheet total is a claim. A query against the table, with grain and clock named, can become a counted fact. The **system of record** is the system that holds the fact. A number on a slide is not that system.

The topic is done when you can take one sheet, name its grain and clock, and write the question as a query a later reader can rerun.

## 2. Why an FDE needs it

Leaders send sheets. The system of record is often a table. An FDE who cannot join two tables cannot check the sheet. Week 1 Day 02 is the measurement morning. A figure stays a claim until a baseline prints it, or until you can point at the number in a file and still mark it as their figure.

[P01](P01-technical-english.md) trains you to keep a clock and a denominator attached to a number. This page trains you to find those parts in a sheet and to ask the same question in SQL. [T07](T07-sql-messy-data.md) takes messy enterprise data further: current-row logic, event time versus processing time, hostile CSV loads. This prep page is the floor: grain, clock, duplicates, and a rerunnable question.

The mixed cohort includes people who live in spreadsheets. That skill is useful. It becomes a measurement only when the question can be rerun.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Name the grain of a row.
2. Name the clock a total uses.
3. Filter, join, and count in SQL at a working floor.
4. Spot duplicates, and distinguish a duplicate row from a second event.
5. Refuse a total with no clock.
6. Mark a sheet total as a claim until a query reruns the question.
7. Treat a CSV export as a hostile input: types, blanks, and extra commas.
8. Write a one-page grain and clock note beside the sheet.
9. Explain why a join can inflate a count.
10. Know when to open [T07](T07-sql-messy-data.md) for current-row and messy-data work.

## 4. Prerequisites

[P01](P01-technical-english.md). You need to keep speaker, clock, unit, and denominator attached to a figure.

Helpful later: [T07](T07-sql-messy-data.md), [T16](T16-baselines-measurement.md), [T19](T19-systems-of-record.md). This page does not replace those topics.

## 5. Mental model

Hold six objects.

The **sheet** is a picture a person can see. It may hide the filter, the clock, and the grain.

The **table** is the rows a query can rerun. The table may be the system of record, or an export of it.

The **grain** is what one row stands for. Applications, applicants, inspections, and days are different grains.

The **clock** is the time rule. Arrival time, completion time, working-day time, and file time can disagree.

The **duplicate rule** says when two rows are the same event. Without it, a count inflates.

The **query** is the rerunnable question: select, filter, join, group, count.

```text
sheet total (claim)
      |
name grain
      |
name clock and filter
      |
count duplicates
      |
rerun as SQL
      |
counted fact, with denominator
```

A total needs a denominator and a clock. "400 open files" is unfinished until you know 400 of what, open by which rule, as of when.

## 6. Decision rules

1. **Name the grain.** One row is one what? Weak move: count rows as people.
2. **Name the clock.** As of when, and which timestamp? Weak move: a total with no date.
3. **Name the filter.** Which rows were included? Weak move: trust a sheet whose filter is hidden.
4. **Count duplicates.** Weak move: assume every row is a new event.
5. **Rerun the question as a query.** Weak move: paste the total into the measurement cell.
6. **Mark the sheet total as a claim until then.** Weak move: treat a leader's sheet as a baseline.
7. **Check a join for fan-out.** If one application joins to many inspections, counting rows after the join counts inspections, not applications. Weak move: join, then count.
8. **Treat CSV as hostile.** Blanks, extra commas, and text dates are ordinary. Weak move: load and trust.
9. **Keep current-row logic in mind.** History may be many rows. [T07](T07-sql-messy-data.md) carries the full rule. Weak move: take the last row in file order.
10. **Write the grain and clock note.** Weak move: a query with no sentence that says what it counts.

Evidence that would change a reading includes a distinct count, a clock column, a duplicate list, and a query printout. A second sheet that repeats the first total leaves the claim as a claim.

## 7. Foundations at working depth

### 7.1 Grain

Ask: if I delete one row, what disappears from the world? One application? One person? One inspection visit? A permit office sheet that lists applications will over-count people if one applicant has three open files.

Write the grain in a sentence: "One row is one application." Then count applications, and count distinct applicants as a second question.

### 7.2 Clock

A total is as-of a moment, on a named timestamp. "Open" may mean no completion date. "This week" may mean working days. A sheet exported on Monday and a query run on Wednesday can both be sincere and still disagree. Name the clock. [T19](T19-systems-of-record.md) takes clocks further.

### 7.3 SELECT, WHERE, JOIN, GROUP BY

At this floor:

- `SELECT` names the columns.
- `WHERE` filters rows.
- `JOIN` puts two tables side by side on a key.
- `GROUP BY` counts or sums by a grain.
- `COUNT(*)` counts rows. `COUNT(DISTINCT applicant_id)` counts distinct applicants.

You do not need every SQL feature on this page. You need to ask the sheet's question again, with grain and clock named.

### 7.4 Duplicates

Two rows may be:

- The same event loaded twice.
- Two events for the same person.
- A history row and a current row.

Count them. Do not silently merge two spellings. [T21](T21-identity-resolution.md) takes identity further. Here, list the duplicates and say which rule you used.

### 7.5 Joins and fan-out

A join can multiply rows. One application with three inspections becomes three rows. `COUNT(*)` after that join counts inspection-rows. If the question was "how many applications," the grain broke. Count distinct application identifiers, or aggregate before the join.

### 7.6 Current-row logic

A table may keep history. The current status is one row per application, chosen by a business key and a validity rule, not by file order. This prep page asks you to notice history. [T07](T07-sql-messy-data.md) carries the full current-row practice.

### 7.7 CSV export as a hostile input

A CSV is a table with commas. Fields may contain commas. Dates may be text. Blanks may mean unknown or zero. An export may include a title row. Load carefully. Validate. Do not treat the export as cleaner than the system it came from.

### 7.8 Sheet totals as claims

Leaders send sheets because sheets are easy to see. The FDE thanks the sender, names grain and clock, and reruns. The sheet remains useful as a claim and as a pointer to the question. It is not yet a measurement.

### 7.9 Denominator

A rate needs a denominator. "Half the files are late" needs the valid-event count. A sheet that prints a percentage without the denominator is a slogan. [T04](T04-outcome-metrics.md) carries metrics. This page asks you to notice the missing denominator.

### 7.10 When the sheet is the only file granted today

Name the missing clock. Name the missing grain. Ask for the table. Do not invent a query against a table you do not hold. The grain and clock note can still be written: what the sheet appears to count, and what is missing.

### 7.11 Filters the sheet hides

A spreadsheet filter can hide rows while the total still looks official. Ask which filter was on when the total was copied. A pivot table can change grain without saying so. Ask what one row of the pivot stands for. If the sender cannot say, the total stays a claim.

### 7.12 Two sheets, two questions

Two sheets can both be sincere and still answer different questions. One counts applications. One counts applicants. Do not average them. Write both questions. Rerun both if the table is held.

### 7.13 Worked query shape

A floor query for the permit example looks like this shape, with the client's real column names substituted:

```sql
SELECT COUNT(*) AS open_applications,
       COUNT(DISTINCT applicant_id) AS open_applicants
FROM applications
WHERE certificate_date IS NULL;
```

The sentence beside the query says what was counted, on which clock, and which duplicate rule applied. The query without the sentence is unfinished. This page does not carry course lab queries. The skill is the question.

### 7.14 From this floor to T07

When the table has history, reused identifiers, two spellings, or a dashboard clock that disagrees with the event, open [T07](T07-sql-messy-data.md). This prep page stops at grain, clock, duplicates, and a rerunnable question.

### 7.15 A total is a claim until the query can rerun it

A sheet total needs a grain, a clock, and a duplicate rule. Until those are named, the total is a claim. SQL is how the same question is asked of a table and rerun tomorrow. [T07](T07-sql-messy-data.md).

### 7.16 Grain, clock, and duplicates

Name what one row is: a person, a visit, a file, or a line. Name the clock the total uses. Count distinct identities beside row counts. A sheet that says 400 open files may hold 310 applicants. Rerun the question as a query. [T07](T07-sql-messy-data.md).

## 8. Worked example on a parallel case

A permit office sheet says 400 open files. The invented facts belong to this parallel case. The table has 400 rows and 310 distinct applicants. The grain was wrong if the question was "how many applicants are waiting." The grain was right if the question was "how many applications are open." The sheet did not say which question it answered.

The clock was also missing. "Open" on the sheet meant no certificate date. Some rows were waiting on inspection. Some were waiting on the applicant. One total hid two queues.

Duplicates: twelve application identifiers appeared twice, once from a morning export and once from an afternoon correction. Counting rows counted those twelve twice.

The FDE writes a grain and clock note:

- Sheet claim: 400 open files, speaker and date.
- Grain on the table: one row is one application, after duplicate rule.
- Distinct applicants: a second count.
- Clock: open as of the export time, using certificate date empty.
- Query: filter open, count applications, count distinct applicants, list duplicate identifiers.

The sheet total stays a claim until that query prints. Invent no further permit-office figure in this topic; the parallel case teaches the questions.

## 9. Judgment under client constraints

The sheet may be the only file granted today. The FDE still names the missing clock. Ask for the table. Do not pretend the sheet is the system of record.

A leader may want the total unchanged. Keep the claim visible. Put the counted figure beside it, with grain and clock.

A CSV may be all that a partner can send. Validate it. Name what the export cannot prove.

## 10. Where this appears in an FDE engagement

Measurement day and data days. Also whenever a sheet arrives as "the numbers."

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha counts or measurements.

On a later client, take the sheet, name grain and clock, and rerun.

## 11. Failure modes

**Trusting the sheet total.** The claim becomes the baseline.

**Counting rows as people.** Grain wrong.

**No clock.** The total cannot be rerun.

**Hidden filter.** The sheet excluded rows nobody named.

**Join fan-out.** Counts inflate.

**Duplicates ignored.** Double loads look like volume.

**File order as current row.** History mistaken for today.

**CSV trusted.** Types and blanks ignored.

**Percentage without denominator.** A slogan.

**Query with no sentence.** A later reader cannot tell what was counted.

A weak reader pastes the total. A stronger reader names grain and clock and reruns.

## 12. Field checklist

- Grain named.
- Clock named.
- Filter named.
- Duplicates counted.
- Distinct count written when the question is about people.
- Join checked for fan-out.
- Sheet total marked as a claim.
- Query written.
- Denominator named for any rate.
- CSV treated as hostile if that is the input.
- Missing table named if only a sheet was granted.
- Grain and clock note written.

## 13. Artifact or evidence

A one-page grain and clock note beside the sheet.

**Must contain.** Sheet claim, speaker, date. Grain. Clock. Filter. Duplicate rule. Query or the reason the table is not yet held. Counted figure if the query ran. Denominator if a rate is claimed.

**Must not claim.** That a sheet total is a baseline. That a row is a person. That a total with no clock can be rerun.

**Traceability.** A later reader can rerun the query and see the same grain and clock.

## 14. Course lookup

Before Week 1 Day 02. Then [T07](T07-sql-messy-data.md).

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. Why is a row not always a person?
2. What must a total name?
3. Why is a sheet total a claim?
4. What does `COUNT(DISTINCT ...)` answer that `COUNT(*)` does not?
5. How can a join inflate a count?
6. What is a duplicate rule?
7. Why is CSV a hostile input?
8. What do you do when the sheet is the only file granted?
9. What belongs in the grain and clock note?
10. When do you open T07?

### Transfer prompt

Take one sheet at work and name its grain and clock. Write the question as a query if you hold the table. Leave confidential row values out of the note.

### Further reading

- [T07 SQL and messy enterprise data](T07-sql-messy-data.md).
- [T04](T04-outcome-metrics.md), [T16](T16-baselines-measurement.md), [T19](T19-systems-of-record.md).
- [P01](P01-technical-english.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Which question is the sheet answering?
2. **Sheet total is a claim.** Until grain, clock, and query.
3. **Grain.** A row is not always a person.
4. **Clock.** As of when, on which timestamp.
5. **Duplicates.** Count them.
6. **Query.** SELECT, WHERE, JOIN, GROUP BY.
7. **Fan-out.** A join can multiply rows.
8. **Permit office.** 400 rows, 310 applicants. The grain was the question.
9. **Artifact.** Grain and clock note.
10. **Neighbors.** P01, T07, T19.
