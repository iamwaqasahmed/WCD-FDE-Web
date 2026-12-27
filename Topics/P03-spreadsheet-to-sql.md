# P03 — Spreadsheet-to-SQL thinking

This prep topic moves a reader from a sheet a person can see to a query a system can rerun. The decision it trains is: which question the sheet is answering, and how to ask the same question of a table without trusting a pasted total.

## 1. What this topic is, and the decision it trains

A spreadsheet total is a claim until the filter, the clock, and the duplicate rule are named. **SQL** is the language that asks a relational table those questions again.

## 2. Why an FDE needs it

Leaders send sheets. The system of record is often a table. An FDE who cannot join two tables cannot check the sheet.

## 3. Learning objectives

- Name the grain of a row.
- Filter, join, and count.
- Spot duplicates.
- Refuse a total with no clock.

## 4. Prerequisites

[P01](P01-technical-english.md).

## 5. Mental model

A row is not always a person. A total needs a denominator and a clock.

## 6. Decision rules

1. Name the grain.
2. Name the clock.
3. Count duplicates.
4. Rerun the question as a query.
5. Mark the sheet total as a claim until then.

## 7. Foundations at working depth

SELECT, WHERE, JOIN, GROUP BY. Current-row logic. CSV export as a hostile input.

## 8. Worked example on a parallel case

A permit office sheet says 400 open files. The table has 400 rows and 310 distinct applicants. The grain was wrong.

## 9. Judgment under client constraints

The sheet may be the only file granted today. The FDE still names the missing clock.

## 10. Where this appears in an FDE engagement

Measurement day and data days.

## 11. Failure modes

- Trusting the sheet total.
- Counting rows as people.
- No clock.

## 12. Field checklist

- Grain named.
- Clock named.
- Duplicates counted.
- Query written.

## 13. Artifact or evidence

A one-page grain and clock note beside the sheet.

## 14. Course lookup

Before Week 1 Day 02. Then [T07](T07-sql-messy-data.md).

## 15. Review, transfer, and further reading

1. Why is a row not always a person?
2. What must a total name?

Transfer: take one sheet at work and name its grain and clock.

Further reading: [T07 SQL and messy enterprise data](T07-sql-messy-data.md).

## 16. Instructor slide spine

1. Sheet total is a claim.
2. Grain.
3. Clock.
4. Duplicates.
5. Query.
6. Permit office example.
