# T07 — SQL and messy enterprise data

This topic is about **SQL on messy enterprise data**. The decision it trains is: which table holds the fact, which row is current, which clock starts the wait, which load may run twice, and when a dashboard number must be treated as a display. The **system of record** is the system that holds the fact. A dashboard number is a display. A number on a slide is not that system.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

Enterprise facts rarely arrive as a clean teaching table. Operational truth lives in several systems, clocks, and export formats. One system records the vessel call. Another records the berth assignment. A **mart**, a prepared table built for reporting, copies a subset overnight. A dashboard then prints a wait. Leaders treat that wait as the operation. The printed wait is a **claim** until a query against the system that holds the fact, on a named clock and population, produces a number you can defend.

**SQL**, Structured Query Language, asks a relational database for rows, joins, filters, and aggregates. A **table** is a named set of rows that share columns. SQL is the working tool. The professional skill is the decision in front of the query: which system holds the fact, which rows belong in the population, which duplicate is the same event, and which timestamp is the business event.

This topic trains that decision. You will join without inflating counts, keep one current row when history is many rows, classify duplicates, separate **event time** (when the business fact happened) from **processing time** (when a system recorded it), load CSV and JSON as untrusted files, validate, and make a load **idempotent**: doing the same load twice changes nothing. A dashboard number stays a display until the system of record has been queried.

The decision in a client room:

- Do this: name the fact, the system that holds it, the current-row rule, and the clock; validate the export; load so a replay is safe; recompute the figure.
- Refuse this: a chart median copied into a measured cell; a join that multiplies rows and then counts them as events; a latest row chosen by file order; a silent merge of two spellings; a second load that inserts the same calls again.
- Evidence that would change the decision: a later extract showing the mart clock is the business clock; a key proving two rows are two events; a berth log with a different close rule; a receipt showing the second run wrote zero new rows.
- Weak work: a fluent dashboard story, a spreadsheet total, and a query written after the family was already chosen.

A **fact**, in this course, is a sentence you can point at in a file, a log, or a measurement you hold. The glossary sentence is the rule: the system of record holds the fact. A number on a slide is a display.

## 2. Why an FDE needs it

An FDE owns a production outcome inside one client's constraints. Many outcomes start as a number on a page: a wait, a backlog, a miss rate, a cost. Week 1 Day 02 is the measurement morning. Leaders' figures arrive. A figure stays a claim until a baseline prints it, or until you can point at it in a file and still mark it as their figure. SQL turns a table fact into a counted or measured number.

The deployment gap, the distance between a capable demo and a working path, is often a data gap. The demo reads a cleaned sample. The client runs on overnight files, reused identifiers, two spellings of one name, and a chart whose start column is a typing time. An engineer who cannot join, deduplicate, and name a clock will ship the chart or stall until a warehouse team is free.

SQL also protects the approach choice. When a fact lives in a table, the first candidate is a query, a rule, or a workflow. A language model that restates a table fact spends tokens to guess what a join already knows. That comparison is wasted if the query uses the wrong grain, current row, clock, or a double-loaded file.

Messy data is the ordinary enterprise condition. Codd's relational model assumes keys, types, and integrity. Client extracts often lack a declared key and arrive as CSV from one desk and JSON from a vendor. Kimball treats slowly changing attributes as a design problem. Akidau and colleagues separate event time from processing time. Hohpe and Woolf treat an idempotent receiver as required when a file may be delivered more than once. Later topics deepen systems of record, data quality, identity, and event idempotency. Those pages assume you can already write the query, name the current row, and keep the dashboard as a display.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Name the fact, the system of record, the display, and the mart when those objects disagree.
2. Write a join at a declared grain, and detect fan-out before you aggregate.
3. Apply current-row logic with a business key, a validity window, and a tie-break rule.
4. Classify duplicates as exact copies, near copies, or distinct events that share a weak key, and park uncertain pairs for review.
5. Name event time and processing time, convert zones, and keep a wait whose start column is unnamed out of a measured cell.
6. Treat CSV and JSON exports as untrusted files: encoding, delimiter, quoting, types, nested arrays, and missing fields.
7. Validate a load with row counts, key uniqueness, referential checks, domain checks, and a clock check, and keep failed rows in a reject table.
8. Design an idempotent load: a stable load identity, a natural key, an upsert or merge, and a receipt that a second run wrote zero new business rows.
9. Recompute a dashboard figure from the system of record, and keep the dashboard number marked as a claim until that recomputation exists.
10. Produce a query note a later reader can rerun: grain, joins, current-row rule, clock, population, open cases, and the counted result.

## 4. Prerequisites

Open [P03 Spreadsheet-to-SQL thinking](P03-spreadsheet-to-sql.md) before this topic. P03 is the floor: a sheet is a table, a filter is a `WHERE`, a lookup is a join, a pivot is a `GROUP BY`, and a row count is a population only after you know what one row means. This topic assumes that mapping. It then adds the enterprise failures that a clean sheet hides.

You should also be able to read a short SQL statement: `SELECT`, `FROM`, `WHERE`, `JOIN`, `GROUP BY`, `HAVING`, and `ORDER BY`. Run a query against a local extract, inspect the result, and write down the grain. Server administration belongs to a later operations topic.

Helpful neighbors, opened when the work needs them:

- [T05 Terminal, Git, and unfamiliar code](T05-terminal-git.md) for running a client extract on an unfamiliar machine.
- [T06 Production Python](T06-production-python.md) when the load is a script.
- [T16 Baselines and measurement design](T16-baselines-measurement.md) when the recomputed number becomes a rival a heavier method must beat.
- [T19 Systems of record, clocks, and lineage](T19-systems-of-record.md) for the later, fuller treatment of which system holds which fact.
- [T20 Data quality, pipelines, and data contracts](T20-data-quality-pipelines.md) for contracts between producers and consumers.
- [T40 Events, webhooks, files, and idempotency](T40-events-idempotency.md) when the same habit applies to events.

Course words keep the course meanings. A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **baseline** is the simple score a heavier method has to beat. **In force** names a document whose status, dates, and site make it the rule today. A **stage gate** is a required approval on the path from idea to go-live. A **zone** is a place a system can run.

## 5. Mental model

Hold eight pictures.

**One fact, one system of record.** If the number is later disputed, which system would an auditor open? That system holds the fact. Dashboards, slides, and board packs are displays. A mart can be the table the chart reads. Name the mart, and name the operational register when the two disagree.

**Grain before join.** **Grain** is what one row means. One vessel call differs from one berth assignment. A join is legal only after both grains are named. A one-row-per-call table joined to many assignments per call produces many rows per call. Counting those rows as calls inflates the population.

**Current row is a written rule.** History tables keep every assignment. The current berth is the open assignment under the client's rule: empty `valid_to`, a true `is_current` flag, or the latest `assigned_at` after a documented tie-break. File order is a processing accident.

**A duplicate is a decision.** Two rows can be the same event copied twice, two spellings of one vessel, or two real calls that share a weak name. Exact copies collapse on a stable key. Near copies go to match, possible match, and non-match. Distinct events stay distinct. A false merge hides a real wait.

**Two clocks, always.** Event time is first line ashore, inspection complete, or claim received. Processing time is the clerk's save, the nightly job, or the vendor's retry. A chart median has named a number. The start column, stop column, zone, and open cases still have to be named.

**An export is a copy.** CSV and JSON snapshots carry encoding, delimiter, quoting, null spelling, and clock. They can be truncated or mixed with another day's file. The file is evidence of what was exported. The system of record remains the live system, or the named extract whose lineage you can defend.

**Validation is a gate.** Count the file, check keys, check assignments, parse timestamps, and park failed rows in a reject table. A dashboard built on unvalidated rows inherits every silent drop.

**A load must survive a second run.** Jobs fail halfway and get rerun. A blind insert doubles the population. Idempotency means the second run of the same load identity leaves the business tables as the first successful run left them. A receipt records rows read, inserted, updated, unchanged, and rejected.

The working loop: name the fact, the system of record, and the display; inspect grain and keys; write the current-row rule; name both clocks; validate; load idempotently; recompute; mark remaining leader figures as claims.

## 6. Decision rules

Use these rules when a folder of extracts arrives and a chart is already on the wall.

**Rule 1. Name the fact before the query.** Write the sentence the number claims to support, with unit, population, clock, and statistic.

**Rule 2. Name the system of record, the mart, and the display as three objects.** If they disagree, keep both numbers and both clocks. The dashboard figure stays a claim until you recompute it.

**Rule 3. Declare the grain of every table you will join.** A join whose grain you cannot state stays unwritten.

**Rule 4. Count the left table before and after the join.** A grown count is fan-out. Reduce the right table to one current row, or aggregate at the declared grain.

**Rule 5. Reduce history to the current row before joining it to a fact table.** Break ties with a documented column such as `assignment_id`.

**Rule 6. Prefer a stable business key over a display name.** Park a row whose stable key is missing. A key invented from a spelling changes the population.

**Rule 7. Collapse exact duplicates on the business key.** Keep near duplicates in a review bucket. A false merge hides a real wait.

**Rule 8. Name event time and processing time on every wait.** Convert zones before subtracting. Keep open cases beside any median of completed waits.

**Rule 9. Treat CSV and JSON as untrusted inputs.** Confirm encoding, delimiter, quoting, header, types, and null spellings. Nested JSON arrays are child tables.

**Rule 10. Validate, then load.** Keep a reject table. A silent drop is a changed population.

**Rule 11. Make the load idempotent.** Use a stable identity, upsert on the business key, and record a receipt. A second run of the same identity writes zero new business rows.

**Rule 12. Recompute the dashboard figure.** If the numbers disagree, keep both clocks and both populations.

**Rule 13. Keep identifying rows out of prompts.** A coding assistant may see a query or a schema.

**Rule 14. Write the reopener.** A later file, a corrected clock, or a key that splits two merged calls can reopen today's figure.

## 7. Foundations at working depth

### 7.1 Tables, keys, and grain

A **primary key** uniquely identifies a row. A **business key** is the identifier the operation already uses: a call id, a claim id, a part number. A **surrogate key** is assigned by the database and rarely travels across exports. Prefer the business key when you join client systems.

**NULL** means unknown or absent. `NULL = NULL` is unknown, and `WHERE column = NULL` matches nothing. Use `IS NULL`. Treating a NULL stop time as zero hours invents completed calls.

Write grain as a sentence: "This table has one row per vessel call." Test it: `SELECT call_id, COUNT(*) FROM vessel_call GROUP BY call_id HAVING COUNT(*) > 1` should return no rows if `call_id` is unique. ISO/IEC 9075 is the SQL standard. Engines differ in date functions and upsert syntax. Record the engine beside the query.

### 7.2 Joins at working depth

A **join** combines rows using a key condition. An **inner join** keeps matches on both sides. A **left join** keeps every left row and fills unmatched right columns with NULL. An **anti-join** keeps left rows with no match, written as a left join filtered by `right.key IS NULL`, or as `NOT EXISTS`. Use the anti-join to find orphan calls and export lines that never landed.

Join on keys, and write the grain of the result. A call table joined to current assignments at one row per call stays at call grain. The same call table joined to assignment history becomes one row per assignment, which is correct for an assignment question and wrong for a call count.

**Fan-out** is row growth after a join. Detect it by counting before and after:

```sql
SELECT COUNT(*) AS calls FROM vessel_call;
SELECT COUNT(*) AS joined_rows
FROM vessel_call AS c
JOIN berth_assignment AS a ON a.call_id = c.call_id;
```

If `joined_rows` exceeds `calls`, extra assignments multiplied calls. An average on that result weights calls that changed berth more heavily. Reduce to the current assignment, or to the assignment the wait definition names, before you average.

Many-to-many joins need a bridge table. Joining vessel to cargo lot through a name creates a cartesian product. A `WHERE` on a right-table column turns a left join into an inner join, because NULL fails the predicate. Put that condition in `ON` if unmatched left rows must remain. `SELECT DISTINCT` after a careless join hides fan-out and can collapse two real events. Fix the grain first.

### 7.3 Current-row logic

History exists because assignments, statuses, and prices change. **Current-row logic** selects the current state, or the state at a named time.

**Open interval.** `valid_from` and `valid_to`; current means `valid_to IS NULL`. Kimball's Type 2 slowly changing dimension closes the old row and opens a new one.

**Current flag.** `is_current` is trustworthy only if the producer maintains it. Test: at most one current row per business key.

**Latest timestamp.** Maximum `assigned_at` per key, plus a tie-break. Fragile when two updates share a timestamp, or when a correction carries an earlier business time and a later processing time.

A safe query names partition, order, and tie-break:

```sql
SELECT call_id, berth_id, assigned_at, assignment_id
FROM (
  SELECT call_id, berth_id, assigned_at, assignment_id,
    ROW_NUMBER() OVER (
      PARTITION BY call_id
      ORDER BY assigned_at DESC, assignment_id DESC
    ) AS rn
  FROM berth_assignment
) AS ranked
WHERE rn = 1;
```

`ROW_NUMBER` assigns 1 inside each `call_id`. Write both order columns in the query note. Point-in-time questions use the validity window: `valid_from <= timestamp` and (`valid_to` is null or `valid_to > timestamp`). Today's dashboard berth cannot answer last Tuesday's dispute.

Test: count keys with more than one current row, count keys with zero current rows, and read five histories by eye. If the flag and the open interval disagree, name the producer defect first.

### 7.4 Duplicates

**Exact duplicate.** Same business key and payload, or the same load line repeated. Collapse on the key and record the copy count.

**Same event, dirty key.** Trailing space, a different date format, or a reused call id after a yearly reset. Trim, case-fold where case is insignificant, parse dates, then collapse.

**Near duplicate identity.** `AL NOOR` and `Al-Noor` may be one vessel. Fellegi and Sunter's outcomes apply: match, possible match, and non-match. Possible matches wait for a reviewer. [T21](T21-identity-resolution.md) carries linkage further. Keep a stable key when one exists.

**Distinct events, weak key.** Two calls by the same vessel in one week are two events. Collapsing on vessel name destroys the second wait.

Detect exact duplicates with a grouped count. Detect near duplicates with a normalized name plus IMO or arrival date, then review. Detect key reuse when one `call_id` carries two arrival dates that cannot belong to one visit. Until the client can add a unique constraint, the load enforces uniqueness and writes collisions to the reject table.

### 7.5 Clocks

A wait subtracts two timestamps. Both need a meaning, a zone, and a precision. Akidau, Chernyak, and Lax treat event time versus processing time as fundamental for late events, retries, and batch windows. A clerk who types yesterday's arrival this morning creates a processing-time stamp.

Name start and stop in operational language. On a port desk, starts include AIS arrival, pilot boarding, first line ashore, and typing time. Stops include all-fast, first crane move, and departure. Each pair is a different wait. Write the chart's pair, then ask whether the extract columns store those events.

ISO 8601 and RFC 3339 describe timestamps with an offset. A CSV cell `2026-03-03 14:00` with no offset may be local port time, UTC, or the exporter's laptop. A JSON field ending in `Z` is UTC. Convert before subtracting. A `DATE` column has no time of day; mixing a date start with a timestamp stop leaves the unit unclear. Write hours, working days, or calendar days.

A call with a start and no stop is still waiting. Report the median of completed waits beside the count of open cases and, when the definition allows, the age of the open wait as of a named as-of time. A mart loaded at 02:00 and a register read at 11:00 can disagree because more calls finished.

Test unparsable timestamps, future timestamps, stop before start, zone jumps, and a start column whose values match typing time. Ten rows compared with the clerk's log often settle the meaning.

### 7.6 CSV exports

**CSV** is a text table. RFC 4180 describes comma-separated records, with quoting when a field contains a comma, quote, or line break. Client files often use semicolons, tabs, repeated headers, or a byte-order mark. Encoding may be Windows-1256 or UTF-8.

Read a CSV as a producer artifact: hash the file; detect encoding and stop if names fail to decode; detect delimiter and quoting on a line whose name contains the delimiter; compare the header with the last load; count data rows, including parse failures; type identifiers as text so leading zeros survive.

CSV has no nested structure. Several berth ids packed into one cell are a child table. Split them with a declared grain, or reject the file. A truncated CSV can still open. A last line that fails to parse is an incomplete transfer.

### 7.7 JSON exports

**JSON** carries objects, arrays, strings, numbers, booleans, and null. RFC 8259 is the interchange standard. Flatten the tree to tables. A top-level `batch_id` belongs in the load identity. An array of calls becomes the call table. Nested `assignments` become a child table with `call_id` copied down. Missing key, `null`, and `""` are three states until the producer says otherwise. Large identifiers must be strings, because many parsers store JSON numbers as IEEE doubles. Extra keys are a contract change; log them.

JSON Schema, or a written field list, is the validation contract. A load that accepts any object will eventually accept a vendor error payload as a call. Pagination is one export spread across pages. Follow the continuation token to the end and record the page count.

### 7.8 Validation

Validation asks whether the extract can support the named fact.

| Check | Question | Failure example |
| --- | --- | --- |
| File integrity | Did the whole file arrive? | Truncated last line |
| Schema | Are required columns present? | `arrival_time` renamed to `arr_ts` |
| Types | Do values parse? | `32/13/2026` in a timestamp |
| Keys | Is the business key unique at grain? | Two rows with the same `call_id` |
| Referential | Does every child key exist? | Assignment with unknown `call_id` |
| Domain | Are values in the allowed set? | Berth `Z9` outside `A1` to `D4` |
| Clock | Do start and stop parse, share a zone, and order? | All-fast before first line |
| Population | Is the row count in a plausible band? | 40 calls after a usual 400 |
| Current row | At most one current assignment per call? | Two rows with empty `valid_to` |
| Reconciliation | Do control totals match? | Producer says 412; file holds 409 |

Failed rows go to a **reject table** with load identity, raw payload, and failed check. Business tables receive rows that passed, or rows repaired by a written rule. An undocumented spreadsheet edit is a hidden load. Ask the producer for control totals. DAMA dimensions such as completeness, validity, uniqueness, consistency, and timeliness name the check. The check itself stays operational: this column, this rule, this reject.

### 7.9 Idempotent loads

A **load** reads an export and writes business tables. Loads are retried. **Idempotency** means the same load identity applied twice leaves the business tables unchanged after the first successful application.

**Load identity.** Producer batch id, or file name plus SHA-256 of the bytes, stored in `load_receipt`. A successful identity returns the first receipt and writes no business rows on replay.

**Staging.** Raw rows keyed by load identity and line number. Staging may hold duplicates. Business tables enforce uniqueness.

**Natural key upsert.** Insert a new key. Update when the payload changed and correction is allowed. Leave identical payloads unchanged. PostgreSQL `INSERT ... ON CONFLICT` and SQL `MERGE` are usual tools. Every engine needs one business row per key and a defined correction rule.

**Correction versus duplicate.** A later file with a repaired all-fast time is a correction if the producer says the later file wins, and a duplicate if the first successful load wins. Write the rule. Always-overwrite can destroy a manual correction. Insert-only can freeze a known error.

**Receipt.** Load identity, times, rows read, inserted, updated, unchanged, rejected, and status.

Idempotency fails when the identity includes the clock, when insert lacks a unique key, or when delete-and-reload fails halfway. Prefer upsert, and keep the previous successful state until the new load validates. Exactly-once delivery is rare across organizations. At-least-once delivery plus an idempotent load is the practical design. Hohpe and Woolf's idempotent receiver remembers identities already applied.

### 7.10 Aggregates, medians, and the dashboard as a display

`COUNT(*)` counts rows. `COUNT(column)` counts non-null values. `COUNT(DISTINCT call_id)` counts keys. Null keys are a reject. A **mean** is the arithmetic average. A **median** is the middle ordered value. Name the chart's statistic and recompute that statistic. `GROUP BY` must cover every selected non-aggregated column. Write the population: "calls that berthed in March" excludes open, cancelled, and April calls. Keep open cases visible beside the median.

A dashboard number depends on operational systems, extracts, loads, mart transforms, the chart filter, clock, refresh time, and statistic. The chart can be right for its definition and still answer a different question from the board's words. In the room: "The chart prints 6.4 hours. That figure is a claim until we recompute it from the named system, on the named clock, for the named population." Google SRE asks for a named indicator before a picture.

When a fact lives in a table, a SQL path reads that table. A token path asks a language model to restate the fact. Count tokens and read today's rates if cost is required. Freeze no brochure price. A token path loses harder on messy tables, because the model cannot see grain, current-row rule, or double load unless those rules are already in the query.

## 8. Worked example on a parallel case

The invented **Tuwair Port Authority** runs a waiting-time dashboard for vessel calls. Tuwair is a fictional port. Every count, clock, and figure below is invented for this parallel case.

### 8.1 The claim on the wall

The operations board prints: "Median arrival-to-berth wait: 6.4 hours. Source: Port Wait Dashboard, refreshed 06:00." The 6.4 hours is a claim. The refresh time is a fact about the display. The footnote names `recorded_arrival` as the start. The column name is a fact. Whether that column is first line ashore is a second question.

You name three objects: the display (6.4 hours, refreshed 06:00); the mart `wait_mart`, rebuilt nightly and read by the dashboard; and the candidate systems of record, `tos_vessel_call` and `berth_assignment`. "Waiting time improved" stays unwritten as a measured sentence.

### 8.2 The extracts

The night folder holds `tos_vessel_call_2026-03-31.csv` (call_id, imo, vessel_name, recorded_arrival, first_line_ashore, all_fast), `berth_assignment_2026-03-31.json` (nested assignments with valid_from and valid_to), `wait_mart_2026-03-31.csv`, and a control note: 412 calls, 508 assignment rows. You hash each file. Vessel names and cargo remarks stay out of prompts.

### 8.3 Validation before any median

The call CSV holds 412 data rows. Two rows share `call_id` `TW-1844`, with names `AL NOOR` and `Al-Noor` and the same IMO `9123456`: a same-event dirty duplicate. `TW-1902` and `TW-1908` share the name `GULF STAR` and different IMO numbers: distinct events. TOS timestamps lack offsets; the clerk confirms local port time. JSON assignment times end in `Z` and are converted before comparison.

Flattened JSON yields 508 assignment rows. Eleven calls have two assignments with empty `valid_to`. Those keys go to review. Four assignment rows name a missing `call_id`. Two calls have `all_fast` before `first_line_ashore`. Both classes go to the reject table. After collapsing `TW-1844`, 411 distinct calls remain. The receipt records 412 read, 1 exact duplicate, 411 staged.

### 8.4 Current row, then join

Current assignment is the latest `valid_from`, with `assignment_id` as tie-break, after zone conversion. The eleven double-open calls stay out of berth attribution until the berth office closes one interval. They remain in the call population as current-row defects. The left join keeps eighteen March calls with no assignment visible. A junior query joined calls to all 508 assignment rows and averaged `wait_hours`, producing 508 rows from 411 calls. That query stays in the notes as the fan-out comparison. The decision query stays at call grain.

### 8.5 Two clocks, two medians

On validated clocks among the 411 calls:

**Chart clock.** Start `recorded_arrival`, stop `all_fast`, completed calls only. Median 6.4 hours. This matches the dashboard and the mart.

**Operational clock.** Start `first_line_ashore`, stop `all_fast`, completed calls only. Median 9.1 hours. Thirty-seven calls have first line and no all-fast. Twenty-two have neither: still at anchorage as of the extract.

On ten sampled calls, `recorded_arrival` matches typing time and `first_line_ashore` matches the berth log. The chart clock is processing time. The operational clock is event time. Both numbers can be true of their definitions. The board sentence "arrival-to-berth wait" sits closer to first line ashore. The named operations owner chooses the official clock. `wait_mart.wait_hours` equals the chart-clock subtraction. You name both systems.

### 8.6 An idempotent reload

A rerun of the original insert load doubled `tos_vessel_call` to 824 rows and moved the median. The replacement load uses file hashes plus producer date as identity, stages the rerun, and upserts on `call_id` and `assignment_id`. The second run writes: 412 read, 0 inserted, 0 updated, 411 unchanged, 1 duplicate collapsed, successful-replay. The chart-clock median returns to 6.4 hours.

A later correction file with a repaired `all_fast` is a new identity. Tuwair's written rule allows a later successful load to update clock fields and leaves `call_id` and IMO unchanged. A second application of that correction is a replay.

### 8.7 What you write down

The query note holds the fact, display, systems, grain, current-row rule, duplicate classes, both clocks, validation, receipt, and reopener. 6.4 hours stays the dashboard number. 9.1 hours stays the operational-clock recomputation. The reopener: berth-office close of the eleven double-open intervals; a written decision that typing time is the official start; a later extract with a different zone.

## 9. Judgment under client constraints

Client constraints change the path. They leave the decision intact.

**Access is narrow.** CSV and JSON drops may be all you receive. Hash, control total, and as-of time become the evidence you hold. Name the live system as the system of record, and mark the extract as a copy.

**The warehouse team owns the mart.** You may be refused permission to change `wait_mart`. Recompute from the operational extracts, write both clocks, and ask the owner to confirm the chart definition.

**The vendor JSON is the only assignment source.** Park double-open calls. A temporary winner rule is allowed only when the operations owner writes it down.

**Residency and privacy.** Crew lists, cargo owners, and phone numbers stay in the allowed zone. Take only the columns the wait needs.

**Time pressure before a board meeting.** Recompute the chart clock and show that 6.4 matches the mart. Keep 6.4 marked as the chart-clock figure if the board's words describe first line ashore. Two clocked numbers are safer than one blended figure.

**The client wants a model to clean the data.** Specified cleaning is a rule: trim, parse, reject, upsert. A proposed spelling match stays in the possible-match bucket until a rule or a reviewer accepts it.

**Dialect and tooling limits.** SQLite on a client laptop can still run grain checks, the current-row window, and the median. Record the engine. A later warehouse move repeats the same checks.

Keep a claim marked as a claim when a leader wants a single operational sentence. The recomputed numbers, the clocks, and the reject counts are the product of the morning.

## 10. Where this appears in an FDE engagement

This topic appears whenever a client's operation is described by a number that someone else computed.

**Arrival and discovery.** Interviews name the register, the log, the overnight file, and the chart. Write those names down. The chart stays unmarked as a measurement.

**Measurement morning.** Each leader figure needs a system of record, a clock, a population, and a kind: said, counted, or measured. A table fact starts as a query, a rule, or a workflow.

**Thin slice and integration.** A status answer reads the live record. A nightly file still needs validation and an idempotent load. A replayed file must leave a single business row.

**Evaluation and incidents.** A score on a double-loaded table scores the load defect. The receipt and the query note show which identity ran, which rows were rejected, and which clock the chart used.

**Handover.** Grain, current-row rule, clock, validation checks, and load identity belong in the pack the client can rerun.

On the course rehearsal, the fictional Al-Waha Health Cluster is the running client. This topic leaves Al-Waha questions, family assignments, and figures in the day's files. Carry the transferable questions: which system holds the fact a chart displays, which clock starts the wait, which rows are current, which load would double the population, and which counted number you can defend from a file you hold.

Week 1 Day 02 is the morning that typically needs this topic. Later mornings reuse the habit when a mart wait, a nightly file, or a live status read appears.

## 11. Failure modes

These failures are generic.

**The dashboard is treated as the system of record.** 6.4 hours is copied into a measured cell. The operational register stays closed.

**The query uses the wrong grain.** Assignment-history rows are counted as calls.

**Current row is chosen by accident.** The last JSON element, last CSV line, or maximum surrogate key wins. Two open assignments remain.

**Duplicates are merged on a display name.** Two `GULF STAR` vessels become one. Exact copies of one `call_id` also survive, and a rerun doubles the population.

**The clock is unnamed.** A median is reported with no start, stop, zone, or open-case count.

**CSV and JSON are trusted because they opened.** Encoding breaks names. Nested assignments are ignored. A truncated file loads as a complete night.

**Validation is skipped.** Orphans, stop-before-start clocks, and a sudden drop in row count land in the business table.

**A replay inserts new rows.** The median moves. No receipt exists.

**Open cases vanish.** The median of completed calls is presented as the queue.

**A language model restates the table.** A fluent number arrives. Grain, clock, and double load stay unexamined, and identifying rows leave the folder.

**DISTINCT hides fan-out.** Two real events that share a name collapse.

**Correction and replay are treated as the same event.** A repaired all-fast is ignored, or a replay overwrites a manual correction.

Strong work names the fact, the system of record, the grain, the current-row rule, both clocks, the validated export, and the idempotent load. The dashboard number stays a display until the recomputation exists.

## 12. Field checklist

Use this list on the morning the extracts arrive.

- Write the fact the number claims to support, in one sentence, with unit, population, and statistic.
- Name the display, the mart, and the candidate systems of record. Keep the dashboard figure in the claim kind.
- Hash each export. Record file name, size, time, and producer control total.
- Declare the grain of every table. Count keys. List collisions.
- Detect fan-out: count before and after every join.
- Write the current-row rule: partition, order, tie-break. Test for zero current rows and for more than one.
- Classify duplicates: exact copy, dirty key, near identity, distinct event. Park possible matches.
- Name event time and processing time. Convert zones. Check stop after start. Count open cases beside the median.
- Read CSV for encoding, delimiter, quoting, header, and identifier-as-text. Read JSON for batch id, nesting, missing versus null, and pagination.
- Run validation: schema, types, keys, referential integrity, domain, clock, population band, current-row, reconciliation. Write rejects.
- Load with a stable identity, staging, upsert on the business key, a written correction rule, and a receipt. Rerun once and confirm zero new business rows.
- Recompute the dashboard statistic on the chart's clock and on the operational clock. Keep both numbers if they differ.
- Keep identifying rows out of prompts.
- Write the reopener: the later file, clock decision, or key repair that would change the figure.
- Leave a query note a later reader can rerun without calling you.

## 13. Artifact or evidence

The artifact is a **query note** plus a **load receipt**. Together they let a later reader defend or reopen the number.

### Query note

The purpose is a recomputation a colleague can repeat. The note contains:

- The fact sentence: unit, population, statistic, as-of time.
- Display, mart, and system of record, named separately.
- Each table's grain and business key.
- Each join, with before-and-after counts.
- The current-row rule, including tie-break, and the keys that failed the current-row test.
- Duplicate classes and the review bucket.
- Event-time columns, processing-time columns, zone, and open-case counts.
- The SQL, or a pointer to the versioned query file, and the engine.
- The counted or measured result, labeled as such.
- The dashboard figure, labeled as a claim, and whether the chart-clock recomputation matched it.
- The reopener.

A measured cell points at the query result. A said cell points at the chart or the leader's page. Mixing those kinds is a defect in the note.

### Load receipt

The purpose is to prove what a run did. The receipt contains load identity, file hashes, start and end time, rows read, inserted, updated, unchanged, rejected, and status. A replay of the same identity shows zero inserted and zero updated business rows. Reject rows remain available with the failed check.

### What the artifact keeps out

The artifact keeps a screenshot from standing as the only evidence. It keeps a median with no clock out of the measured cell. It keeps a cleaned spreadsheet with no rule out of the load path. It keeps a second load with no receipt out of the operating record. Identifying sample rows stay in the extract.

A later designer, auditor, or client operator should be able to rerun the note and obtain the same counted result, or see exactly which input changed.

## 14. Course lookup

Open this topic when a morning needs SQL, messy extracts, clocks, or a dashboard figure that must be tied to a system of record.

| Day | Why this topic is on the map |
| --- | --- |
| Week 1 Day 02 | Leaders' numbers arrive. Name the system of record. Separate event time from processing time. Treat a chart figure as a claim until a file or a baseline supports a counted number. A table fact starts as a query. |

Related mornings that reuse the habit, without making this topic a substitute for those lectures:

- Week 1 Day 03, when a workflow must apply an event once.
- Week 2 Day 02, when feeds and a mart wait appear again.
- Week 2 Day 05, when a site drops a nightly file.
- Week 3 Day 01, when one person is stored as more than one row.

The [course map](course-map.md) lists every topic a day typically needs. The day's chapters remain the day-tied procedure. The lab remains the day's work. Lab commands, check strings, and rehearsal-client answers stay in the day's files.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and what does a weak engineer do with a dashboard median?
2. Why may a mart be the table a chart reads, and still need the operational register named beside it when the two disagree?
3. What is grain, and how do you detect fan-out after a join?
4. Write a current-row rule with a partition, an order, and a tie-break. Which two tests show the rule failed?
5. Name four duplicate classes. Why is a merge on vessel name unsafe?
6. How do event time and processing time differ? Why must open cases sit beside a median of completed waits?
7. Which CSV defects change a population without failing to open the file?
8. How does a nested JSON array become a child table, and why must large identifiers stay strings?
9. Which validation checks belong on a nightly operational extract, and where do failed rows go?
10. What makes a file load idempotent? What does the receipt show after a successful replay?
11. Why can a chart-clock median and an operational-clock median both be recomputed correctly and still disagree?
12. What belongs in a query note so a later reader can rerun the number?

### Transfer prompt

Choose a desk you know: a port gate, an insurer's claims intake, a factory spare-parts catalog, a municipal permit counter, a benefits portal. Keep rehearsal-client names off the page.

Write one page.

- Name one dashboard or spreadsheet figure the desk repeats. Mark it as a claim.
- Name the display, the mart if one exists, and the system of record.
- Name the grain of the main table, one join that could fan out, and the current-row rule if history is stored.
- Name one duplicate risk and one clock risk.
- Name the export format, two validation checks, and the load identity that would make a rerun safe.
- Write the fact sentence you would recompute, including open cases.
- Name the evidence that would change the recomputed number.

Bring the page to the next teaching morning.

### Further reading

Summaries only. Open the primary page when you need the statement. Engine manuals date with versions.

- ISO/IEC 9075, SQL standard. Keys and null semantics.
- Codd, "A Relational Model of Data for Large Shared Data Banks," CACM, 1970.
- Kimball and Ross, *The Data Warehouse Toolkit*. Grain and slowly changing dimensions.
- Akidau, Chernyak, and Lax, VLDB 2015. https://www.vldb.org/pvldb/vol8/p1792-Akidau.pdf
- Kleppmann, *Designing Data-Intensive Applications*. System of record versus derived view.
- RFC 4180 CSV. https://www.rfc-editor.org/rfc/rfc4180
- RFC 8259 JSON. https://www.rfc-editor.org/rfc/rfc8259
- RFC 3339 timestamps. https://www.rfc-editor.org/rfc/rfc3339
- ISO 8601 date and time formats.
- Hohpe and Woolf, *Enterprise Integration Patterns*. Idempotent receiver.
- Fellegi and Sunter, JASA 1969. https://doi.org/10.1080/01621459.1969.10501049
- DAMA-DMBOK data-quality dimensions.
- Google SRE SLOs. https://sre.google/sre-book/service-level-objectives/
- PostgreSQL docs: https://www.postgresql.org/docs/
- SQLite docs: https://www.sqlite.org/docs.html

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Name the fact, the system that holds it, the current row, the clock, and the load. A dashboard number is a display.
2. **Three objects.** Display, mart, system of record. If they disagree, keep every name on the page.
3. **Grain.** One row means one call, or one assignment, or one export line. Write the sentence before the join.
4. **Fan-out.** Count before the join and after the join. A grown count is a grain change.
5. **Current row.** Partition, order, tie-break. Test zero current rows and two current rows.
6. **Duplicates.** Exact copy, dirty key, near identity, distinct event. Park possible matches. A merge on a display name changes the population.
7. **Two clocks.** Event time, processing time, zone, open cases. A median of finished work hides the queue.
8. **Exports.** CSV: encoding, delimiter, quoting, identifiers as text. JSON: batch id, nested arrays as child tables, missing versus null.
9. **Validation gate.** Schema, keys, referential checks, clocks, control totals. Rejects stay visible.
10. **Idempotent load.** Stable identity, upsert, correction rule, receipt. A replay writes zero new business rows.
11. **Parallel case.** Tuwair chart clock 6.4 hours matches the mart. First line ashore prints a different median. Both numbers stay, with clocks named.
12. **Artifact.** Query note and load receipt. A later reader reruns the number without calling you.
13. **Refuse.** Chart copied into a measured cell. Join counted as events. Reload that inserts. Model that restates a messy table.
14. **Course pointer.** Week 1 Day 02 needs this habit. The lab files hold the rehearsal client's figures.
