# T20 — Data quality, pipelines, and data contracts

This topic is about **whether a downstream figure may be trusted**. The decision it trains is: when a pipeline output may be used, when it must be refused, and what evidence would change that decision.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **pipeline** is the path that moves data from a producer to a consumer. The producer may be a live system, a nightly file drop, an event topic, or a catalog extract. The consumer may be a warehouse table, a mart, a dashboard, a model feature, or a later engineer who has to defend a figure. Between those two ends sit arrival, schema, validation, load, transform, and publication. Each of those steps can succeed while the figure at the end is still unfit to use.

**Data quality** is fitness for a named use. Accuracy is one part of that fitness. Completeness, uniqueness, timeliness, validity, consistency, and traceability sit beside it. A row that parses can still be late, incomplete, duplicated, or detached from the system that owns the fact.

A **data contract** is the written agreement between a producer and its consumers. It names the owner, the schema, the required fields, the clocks, the freshness promise, the quality rules, and the rule for a break. A sample file illustrates the contract. The sample is evidence of one delivery. The contract is the rule the next delivery must still meet.

The decision this topic trains is operational. After you have profiled a feed, you decide whether the current picture may be published, whether the previous complete picture must be kept, whether a quarantine store must hold the failed rows, and whether a leader's figure remains a **claim**. A **claim**, in this library, is their sentence or a figure they published. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **request** is what you will do next.

You refuse a green dashboard tile as a measurement, a silent drop of bad rows as a quality control, and a reconstructed schema invented from yesterday's file when today's producer published a different shape.

Evidence that would change the decision is specific. A contract version in force, a complete file inside the lateness window, a validation report that names every failed check, a freshness measurement against the named clock, and a lineage hop that shows the source of each published field can move a figure from claim toward measurement. Until those objects exist, the figure stays labeled.

## 2. Why an FDE needs it

A forward deployed engineer sits with one client and leaves something the client can run. That something usually reads the client's data. The data arrives through the estate the client actually operates: live APIs, event topics, plant or hospital feeds, catalog extracts, and files that drop on a schedule. An FDE who wires a model, a dashboard, or an assistant to the first file that opened will ship a fluent system that disagrees with the warehouse, the producer, and the person who works the list every morning.

T07 taught SQL on messy enterprise data: nulls, duplicates, clocks, and joins that look tidy until the grain is named. T19 taught systems of record, clocks, and lineage: who owns a fact, and which timestamp makes a figure meaningful. T20 is the next decision. After the owner and the clock are named, the pipeline still has to prove that today's delivery met the contract, that missing fields were reported, that a late file followed a written rule, and that a later reader can walk from the published figure back to the source hop.

This work sits under several competencies at once. Integrate with the systems the client actually runs. Measure quality with evidence. Leave artifacts a later engineer can operate. A proof of concept that loaded a convenient extract can look finished. Production begins when the next night's file is late, a required column disappears, or a validation job "succeeds" by dropping the rows that would have moved the median.

Healthcare language stays operational. A clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage, diagnose, or advise on care. A wait figure used in an access conversation still needs a named clock, a named grain, and a pipeline that reported its own failures. Course laws stay fictional. Real Saudi public institutions may appear only as background, clearly separated from any case, and never as legal advice.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define a pipeline, a data contract, and data quality as fitness for a named use, and keep a sample, a contract, and a published figure as three objects.
2. Run **schema forensics**: reconstruct the shape a producer actually emitted, compare it with the contract in force, and refuse to invent a field dictionary from a sample.
3. Distinguish five missing-field states: absent key, null, empty string, default sentinel, and a listed value dropped by policy. Report each state. Fill none of them from guesswork.
4. Treat a **late file** as a delivery fact with its own clocks, completeness rule, and hold rule. Keep the previous complete picture when the contract says so.
5. Build **validation that reports**: every check writes a report a later reader can inspect, including failed counts, slices, and unexpected examples, before any load is called successful.
6. Measure **freshness** against a named clock and a named threshold, and keep a stale picture labeled as stale.
7. Write **lineage** at hop level and at column level, so a published field can be walked back to the producer, the transform, and the clock.
8. Decide, under client constraints, whether to publish, quarantine, hold the previous picture, or refuse the figure, and name the evidence that would change that decision.
9. Produce a data-contract note and a validation report a later engineer can operate without the author in the room.

You should also be able to refuse a green job status as proof of quality, a silent imputation as a repair, and a folder path as lineage.

## 4. Prerequisites

Read these topics first.

- [T07 — SQL and messy enterprise data](T07-sql-messy-data.md). You should already be able to query a messy table, keep nulls visible, name grain, and refuse a join that silently multiplies rows.
- [T19 — Systems of record, clocks, and lineage](T19-systems-of-record.md). You should already be able to name the system that holds a fact, name event time apart from processing time, and treat lineage as the record of where a figure came from.

Helpful neighbours, if you need them while reading: [T08](T08-http-api-contracts.md) for API contracts, [T16](T16-baselines-measurement.md) for measurement design, [T40](T40-events-idempotency.md) for files, events, and replay, and [T41](T41-legacy-feeds.md) for older sector feeds. T20 uses their objects when a pipeline has to decide whether today's delivery may be trusted.

Course words keep the meanings in the [glossary](glossary.md): claim, request, fact, baseline, zone, in force, stage gate.

## 5. Mental model

Hold eight objects apart. Collapse any two of them and the later figure inherits the collapse.

**The producer** is the system allowed to emit the data. Ownership is a contract fact. A warehouse copy, a dashboard extract, and a partner mailbox can hold a replica. The replica is a later hop.

**The contract** is the agreement in force: owner, delivery mode, filename or topic, encoding, schema version, required fields, clocks, freshness, quality rules, completeness rule, lateness window, and the action on a break. A field engagement may start with a short page. The page still has to name those objects.

**The delivery** is one arrival: a file, a batch, a partition, or a window of events. Arrival, completeness, load, and publication are four events. A file can arrive and remain unloaded. A file can load and leave the published picture unchanged. A green scheduler tick says the job ran. The tick leaves open whether the delivery met the contract.

**The observed schema** is the shape schema forensics actually found: column names, types, null rates, unexpected keys, encoding, and row counts. The observed schema is evidence. The contract schema is the rule. When they disagree, the disagreement is the finding.

**The missing-field state** is the precise way a required value failed to appear. Absent, null, empty, default, and policy-dropped are five states. A quality report that writes "missing" for all five has hidden the repair.

**The validation report** is the inspectable result of the checks. A job that drops failed rows and exits zero has produced a quieter table. The report is still missing.

**Freshness** is the age of the picture the consumer is about to use, measured against a named clock. File modification time, event time, extract time, and publication time can disagree.

**Lineage** is the walk from a published field back through each hop to the producer. A folder path is a location. Lineage is the history of the hops.

```
Producer --delivery--> Arrival (complete? on time?)
                           |
                           v
                    Schema forensics  --compare--> Contract in force
                           |
                           v
                    Validation that reports
                           |
              +------------+-------------+
              |                          |
        Quarantine / hold          Load and transform
        previous picture                 |
                                         v
                                  Freshness check
                                         |
                                         v
                                  Publish with lineage
                                         |
                                         v
                                  Consumer / mart / model
```

The published figure sits at the end. It inherits every unlabeled hop above it.

Three clocks stay named on every delivery. **Event time** is when the business fact happened. **Arrival time** is when the delivery became available to the consumer. **Processing time** is when a job loaded or transformed it. **Publication time** is when a dashboard or mart first showed the new picture. T19 already required the clock on a figure. T20 requires the clock on the delivery as well.

## 6. Decision rules

Use these rules in order. Defend them in a design review.

**Name the use before you score quality.** A nightly operations board, a regulatory extract, and a model feature can share a table and still need different fitness. Write the use, the unit, the grain, and the harm of a wrong figure.

**Read the contract in force before you open the sample.** The sample illustrates one delivery. The contract names the owner, the schema version, the required fields, and the break rule. A leftover sample from last quarter is last quarter's illustration.

**Run schema forensics on the delivery you actually received.** Record observed columns, types, encodings, row counts, and unexpected keys. Compare that record with the contract. A renamed column, a dropped required field, and an extra debug key are three findings.

**Report every missing-field state.** Count absent keys, nulls, empty strings, and default sentinels separately. Keep a policy-dropped listed value off the stored record when the zone or classification rule requires that drop, and write the drop on the report.

**Treat completeness as part of arrival.** A file still under a temporary name is an unfinished transfer. A truncated file is a failed delivery. Load a complete file. Keep the previous complete picture when the contract says last complete file wins.

**Apply the lateness rule the contract wrote.** A late file inside the allowed window may still load, with the lateness recorded. A late file outside the window holds the previous picture and raises the named owner. Invent no window the contract omitted.

**Make validation report before it repairs.** Every check writes pass, fail, counts, slices, and unexpected examples. Quarantine failed rows when the contract allows a partial load. Refuse the load when a required field, a schema break, or a completeness failure sits above the contract's threshold.

**Measure freshness on a named clock.** Compare the picture's age with the warn and error thresholds. A stale picture may still be shown when operations need yesterday's last complete view. Label it stale. Keep the word "current" off a stale tile.

**Write lineage for every published field.** Name the producer, the delivery identifier, the transform, the contract version, and the clock. A figure whose lineage stops at "the warehouse" remains a claim.

**Publish only after the report, the freshness check, and the lineage hop exist.** A consumer that needs a figure today can receive the previous complete picture, labeled with its age and its hold reason. Invent no repair that the producer did not emit.

Evidence that would change a hold: a complete on-contract delivery, a contract revision in force, a producer statement that a renamed column is the new required field, or a freshness measurement that shows the picture is inside the threshold. Until that evidence arrives, the written rule stands.

## 7. Foundations at working depth

Terms are defined here so a mixed cohort can use them on a client morning. Each subsection ends in a decision, a refusal, and the evidence that would change the decision.

### Data quality as fitness for a named use

Wang and Strong's 1996 study asked data consumers what quality meant to them. Accuracy was one dimension among many. Consumers also needed timeliness, completeness, interpretability, traceability, and representational consistency. Quality is judged against the task the consumer is trying to finish.

ISO 8000 is the international series on data quality. Part 1 states the principles. Part 8 treats concepts and measurement. Part 61 names the processes of data-quality management. The series is a management frame. A pipeline still needs local rules a job can execute.

NDMO's published data-management standards, as Saudi public background and as material other than course law, treat data quality as fitness for purpose. The public text names six dimensions: completeness, uniqueness, timeliness, validity, accuracy, and consistency. Use that vocabulary when a public-sector client already speaks it. The client's contract in force remains the local rule.

A working operational set for a pipeline is enough for this topic: completeness of required rows and fields; uniqueness at the declared grain; timeliness of arrival and of the published picture; validity of type, format, range, and code list; accuracy against the system of record on a reviewed sample; consistency across hops, sites, and clocks after the contract's mapping; and traceability from the published field to the producer and the transform.

Accuracy needs a comparison with the system of record. A pipeline can prove validity and completeness without yet proving accuracy. Say which dimension a check actually measured.

**Decision.** Score quality against a named use and named dimensions. A single "data is clean" sentence is refused. A reviewed sample that agrees with the system of record would let accuracy move from unmeasured to measured.

### Data contracts

A data contract binds a producer to consumers. Industrial forms include a schema registry page, an OpenAPI document, a partner interface note, and a YAML contract under the Open Data Contract Standard. ODCS, governed under LF AI & Data, treats a contract as a versioned agreement. Required blocks cover identity and schema. Optional blocks cover quality rules, service levels, ownership, security, and support. A field engagement can start smaller. The professional minimum is still owner, delivery, schema version, required fields, clocks, freshness, quality rules, completeness, lateness, and break action.

The contract is in force when its status, dates, and site make it the rule today. A draft contract is a proposal. A superseded partner note is history. Two documents that disagree stay as two accounts until someone with authority settles them.

Schema evolution needs an upgrade order. Confluent compatibility language is the industrial vocabulary. BACKWARD means a consumer on the new schema can read data written with the previous schema, so consumers move first. FORWARD means data written with the new schema can be read by a consumer on the previous schema, so producers move first. FULL means both directions. A file drop with no compatibility engine still needs the same sentence: pin the version, ignore additions the contract omits, fail or raise a gap when a required field the pinned version named is missing, and write which side moves first.

Martin Fowler's Tolerant Reader is the consumer habit for extra fields: take the fields you need, ignore the rest. A missing required field still fails. JSON Schema leaves additional properties open by default, so the consumer still applies the contract's ignore-unknown rule and stores the keys the contract lists.

**Decision.** Execute the contract in force. Pin the version. Name the upgrade order. A sample, a draft, and a superseded note stay illustrations. A newly issued contract with a later effective date would change the pin.

### Schema forensics

**Schema forensics** is the reconstruction of the shape a producer actually emitted, followed by a comparison with the contract. Open the file or the topic. Record encoding, delimiter or format, header presence, column names, inferred types, null rates, distinct counts, min and max, unexpected keys, and row count. Then write the comparison table.

Forensics answers questions a contract page cannot answer by itself. Did today's producer emit the pinned names? Did a software upgrade rename a required column? Did a JSON payload add a debug key? Did a CSV arrive with a byte-order mark that turned the first header into a different string? Did a type change turn a timestamp into a date-only string? Did a required column remain present and become entirely defaulted?

A sample payload is one forensic specimen. Profile more than one delivery when the estate allows it. A single clean sample can hide a weekly encoding change.

Forensics refuses invention. If the contract omitted a field dictionary, the forensic record names the observed headers and stops. Guessing that column 7 "must be" the berth identifier invents a schema the producer never published. If two deliveries disagree, both observations stay on the record.

SQL from T07 is the working tool. Count rows. Count nulls. Count distinct business keys. Compare headers with the contract list. Keep the queries in the forensic note so a later engineer can rerun them.

**Decision.** Profile the delivery, compare it with the pinned contract, and write the disagreement. Invented field names stay unused. A published field dictionary, or a contract revision that adopts the observed rename, would change what the consumer may store.

### Missing fields

A required field can fail to appear in five states. Treat them separately, because the repair and the harm differ.

**Absent key.** The column or JSON key is not in the delivery. This is a schema break. The producer changed shape, or the consumer is reading the wrong version.

**Null.** The key is present. The value is the database or JSON null. The producer emitted a row and declined to fill the field.

**Empty string.** The key is present. The value is `""` or a whitespace-only string. Spreadsheet and CSV producers often write empty strings where a database would write null. A consumer that tests only for null will count these rows as present.

**Default sentinel.** The key is present. The value is a placeholder the source system wrote when a clerk left the field blank: `UNKNOWN`, `N/A`, `1900-01-01`, a repeated filler digit, or a catalog default code. T21 later treats default values as weak identity evidence. T20 treats them as missingness wearing a value. Completeness checks that count non-null cells will call a sentinel-filled column complete.

**Policy-dropped listed value.** The contract lists the field. A zone, classification, or minimization rule still keeps the value off the stored record. The field was present. Policy refused retention. The report records the drop. The stored table shows the field absent for a lawful reason.

Imputation is a later, named transform. Filling a missing berth identifier with yesterday's berth, or filling a missing timestamp with load time, invents a fact the producer never emitted. If a use can proceed with a quarantined row, quarantine the row and report it. If the use cannot proceed, hold the previous picture.

SQL three-valued logic belongs here. A `WHERE berth_id <> 'UNKNOWN'` predicate drops nulls as well as the sentinel, because a comparison with null yields unknown. Count each state with an explicit predicate. T07 already required that habit. T20 requires the counts on the validation report.

**Decision.** Classify and count each missing-field state. Quarantine or hold according to the contract. Silent fill, and a completeness score that treats sentinels as present, are refused. A producer repair that emits the true value, or a contract revision that makes the field optional, would change the hold.

### Late files

A **late file** is a delivery whose arrival time sits after the contract's due time. Lateness is a delivery fact. It is separate from a missed night, an empty published book, a truncated file, and a schema failure. Those five events need five names, because the hold rule can differ.

Apache Beam's programming guide is the public teaching source for event time, processing time, and late data. Beam tracks an arrival estimate for a window. Data that arrives after that estimate, carrying an event time inside a closed window, is late. Beam's default allowed lateness is zero. A pipeline can allow a stated lateness and emit an updated result when late data arrives. The field translation is the same idea on a nightly drop. The contract names the due time, the allowed lateness, and what a late complete file may still do.

Completeness sits in front of lateness. Many producers write under a temporary name and rename when the write finishes. A consumer that opens the temporary name can load a partial file. Arrival of a complete file is the event the contract cares about. A file that arrived under the temporary name and never renamed is an unfinished transfer.

Hold rules are contract facts. Common honest rules include: last complete file wins; a missed night keeps yesterday's picture; a delta file applies only the changed rows; a late complete file inside the window replaces the picture and records the lateness. Clearing yesterday's picture because tonight's file is late invents an empty operation the producer never published.

Four clocks belong on the late-file note. Event time of the business facts inside the file. Arrival time of the complete file. Processing time of the load. Publication time of the dashboard. A tile that says "current" after a missed night has mixed those clocks.

Replay still binds. Loading the same complete file twice leaves the same picture. T40 carries idempotency in full. T20 needs the sentence so a late retry cannot double-count rows.

**Decision.** Name the late-file event, apply the contract's lateness and hold rule, and label the published picture with its clocks. Invented windows, partial loads, and a cleared picture on a missed night are refused. A complete file that arrives inside a newly agreed window would change the hold.

### Validation that reports

Validation is a set of assertions the contract named. A validation that reports writes the result of every assertion, including the failures, before the pipeline is allowed to call the load successful.

Great Expectations documents this shape. An expectation is a verifiable assertion. A validation result records whether the batch met the assertion, with counts and unexpected examples. dbt tests follow a neighbouring habit: a test is a query that should return zero failing rows, and a failed test is a recorded result. The tool is optional. The report is required.

A useful report names, for each check: the contract rule, the dimension, the slice, the rows examined, the rows failed, the threshold, the severity, and a small set of unexpected examples with identifiers the zone allows. A warning can allow publication with a label. An error can force quarantine or a hold. The contract names which checks are warnings and which are errors.

Silent drop is the failure this subsection exists to stop. A loader that skips unreadable rows, writes the remaining rows, and exits zero has changed the grain of the published table. The median can move because the hard rows disappeared. The report would have shown the drop. The green job status hid it.

Partial load is allowed only when the contract says so. Quarantine stores the failed rows with the reason. The published table carries the accepted rows. The report carries both counts. A consumer of the published table can see the quarantine count beside the figure.

Validation runs on the delivery, and again after transform when a transform can create a new defect. A join that multiplies rows is a T07 defect. The post-transform uniqueness check is the T20 report of that defect.

**Decision.** Run the contract's checks and keep the report. Publication cites the report. A green exit code, a silent drop, and a dashboard with no failed-row count are refused. A contract revision that changes a threshold or a severity would change the publication rule.

### Freshness

**Freshness** is fitness of age. A complete, valid, on-contract picture can still be too old for the use. The operations board that opens at 07:00 may need last night's file. A live berth display may need a picture younger than fifteen minutes. The use writes the threshold.

dbt's freshness configuration is a clear public form. A loaded-at field or query supplies the timestamp. `warn_after` and `error_after` name two ages. A scheduled check writes a result a later reader can trend. The same idea applies without dbt: name the clock, name the warn age, name the error age, measure, and record.

Choose the clock with care. File modification time can move when a file is copied. Arrival time of the complete file is a delivery clock. The maximum event time inside the file is a business clock. Publication time is a consumer clock. A freshness check that uses load time can call a picture fresh because the job reran on yesterday's file.

Stale publication needs a label. Operations may still need yesterday's last complete berth list. The tile can show that list. The tile also shows the age, the missed or late delivery, and the hold reason. The word "live" stays off that tile.

Freshness and lateness interact. A file that arrived late and then loaded can still sit inside the freshness threshold if the use allows that age. A file that arrived on time and then sat unloaded is a processing delay. Name which hop spent the time.

**Decision.** Measure age on a named clock against named thresholds, and label a stale picture as stale. A freshness check on copy time, and a "current" label on a held picture, are refused. A measurement that shows the picture inside the error threshold would allow an unlabeled current publication, still with the clock named.

### Lineage

T19 introduced lineage as the record of where a fact came from. T20 requires lineage that a pipeline can defend.

Hop-level lineage names each dataset and each job: source file or topic, landing table, validated table, quarantine table, transform, mart, dashboard extract. Column-level lineage names, for each published field, the source field, the transform, and any default or drop. OpenLineage's object model is the public industrial form: jobs, datasets, runs, and facets. W3C PROV is the conceptual form: entities, activities, and agents, with derivation and attribution.

Lineage answers incident questions. Which delivery produced this median? Which contract version was pinned? Which rows sat in quarantine? Which transform renamed the berth field? Which clock did the freshness check use? A later engineer who cannot answer those questions cannot defend the figure.

Lineage also answers change questions. When a producer renames a column, column-level lineage shows every mart field that will break. When a classification rule drops a listed value, lineage shows that the stored absence was a policy drop.

Keep lineage inside the zone that may hold the underlying fields. A lineage record that copies a sensitive payload into a public catalog has created a new store. Record identifiers, hops, and clocks. Leave payload samples in the zone that already holds them.

**Decision.** Write hop-level and column-level lineage for every published field, and keep the lineage store inside the allowed zone. A folder path, a warehouse nickname, and a lineage record that copies sensitive payloads outward are refused. A catalog that already emits run-level lineage would let the note cite that catalog, still with the contract version and clocks named.

### Pipelines as a sequence of honest hops

A pipeline is a sequence of hops. Each hop has an input, an output, a contract, a report, and a lineage record. Landing keeps the raw delivery. Validation writes the report and the quarantine. Load writes the accepted picture. Transform writes the consumer shape. Publish writes the mart or the feature table. Each hop can fail closed.

Fail closed means the hop refuses to emit a picture the contract cannot defend. Fail open means the hop emits whatever it could parse. Operational dashboards often need a held previous picture, which is a controlled fail-closed publication of an older complete view.

Batch and stream share the same objects. A stream uses windows, an arrival estimate, and allowed lateness. A batch uses due time, complete-file arrival, and a hold rule. Both still need schema forensics, missing-field counts, validation reports, freshness, and lineage.

**Decision.** Name each hop, fail closed or hold by contract, and keep the report with the hop. A single job that lands, repairs, loads, and publishes with one exit code is refused as an operable design. A later platform that emits per-hop reports would let the note cite those reports.

## 8. Worked example on a parallel case

The parallel case is **Harban Port Authority**, an invented port with three container terminals: North Quay, East Mole, and Outer Basin. Nothing in this case is a real port, a real vessel, or a real operations figure. The skill is the same skill a later client will need: decide whether a waiting-time figure may be published after schema forensics, missing-field counts, a late file, a validation report, a freshness check, and a lineage walk.

Harban's operations director wants the morning board to show median hours from arrival at anchorage to berth. The board currently shows **14 hours** and the word **live**. The figure is a claim. The warehouse team says the nightly loader "usually succeeds."

### Read the contract in force

The interface note in force names the producer of each terminal file as that terminal's operating system. Each terminal drops `berth_events_YYYYMMDD.csv` by 06:00 local time. The file is written under a `.tmp` name and renamed when the write finishes. Last complete file wins. A missed night keeps yesterday's picture. Allowed lateness is two hours. After 08:00, a missing complete file holds yesterday's picture and pages the terminal owner.

The pinned schema version is 4. Required fields are `vessel_call_id`, `terminal_id`, `arrived_at`, `berthed_at`, and `berth_id`. Grain is one vessel call. The wait is `berthed_at` minus `arrived_at`, in hours, on event time. Freshness error threshold for the 07:00 board is a picture whose complete-file arrival is after 06:00 on the board's civil day, or a held picture labeled with its age. Extra keys are ignored. A required field that is absent, null, empty, or a named sentinel fails the row into quarantine. Publication requires a validation report.

### Run schema forensics on this morning's deliveries

North Quay's complete file arrived at 05:41. The header reads `vessel_call_id,terminal_id,arrived_at,berthed_at,berth_code,tos_debug`. Version 4 required `berth_id`. The producer emitted `berth_code`. The extra key `tos_debug` is unlisted. Schema forensics records a renamed required field and an extra key. The consumer does not guess that `berth_code` is `berth_id`. The contract owner is asked. Until the owner confirms a version-5 pin, North Quay's delivery is a schema break.

East Mole's complete file arrived at 05:52. The header matches version 4. Forensics then counts missing-field states on `berth_id`: 0 absent keys, because the CSV header is present; 7 nulls; 4 empty strings; 19 rows with the sentinel `UNKNOWN`. A completeness check that counted only nulls would have reported 7. The report records 30 failed rows.

Outer Basin's drop folder shows `berth_events_20261226.csv.tmp` at 07:10 and no renamed complete file. At 08:05 the complete file appears. Arrival is late by two hours and five minutes, outside the two-hour window. The contract holds yesterday's Outer Basin picture.

### Write the validation report

The report for the board morning records three deliveries.

| Delivery | Arrival | Schema | Missing-field fails | Load action |
| --- | --- | --- | --- | --- |
| North Quay | 05:41 complete | `berth_id` renamed; extra `tos_debug` | not scored; schema break first | hold previous North Quay picture |
| East Mole | 05:52 complete | matches version 4 | 7 null, 4 empty, 19 `UNKNOWN` | load accepted rows; quarantine 30 |
| Outer Basin | 08:05 complete, late | matches version 4 | 0 | hold previous Outer Basin picture; lateness outside window |

East Mole's accepted rows load. The quarantine table holds the 30 failed rows with the missing-field state on each row. The loader's old habit had dropped those 30 rows and exited zero. The report now shows 30 quarantined calls. The median on East Mole's accepted rows is a different figure from a median that silently omitted them. Both figures can be computed. The published figure cites the accepted grain and the quarantine count.

### Measure freshness and write lineage

The 07:00 board cannot show a live Harban-wide median. North Quay is held on a schema break. Outer Basin is held on lateness. East Mole loaded, with quarantine. The board shows three terminal tiles, each labeled with picture age, hold or load action, and quarantine count. The Harban-wide median stays unpublished. A combined median across a held picture and a partial load would mix grains and clocks.

Lineage for East Mole's published wait field records: producer East Mole operating system; delivery `berth_events_20261226.csv`; contract version 4; landing table; validation report identifier; accepted table; wait transform on event time; mart field `median_wait_hours`; freshness clock complete-file arrival 05:52. North Quay and Outer Basin lineage records stop at hold, with the previous delivery identifier and the hold reason.

### What the engineer refused

The engineer refused the 14-hour live tile. The engineer refused to map `berth_code` onto `berth_id` without a contract revision. The engineer refused to treat `UNKNOWN` as a present berth. The engineer refused to load Outer Basin's late file outside the window. The engineer refused a Harban-wide median that mixed held and partial pictures. The engineer refused a green loader status as the quality record.

Evidence that would change the morning: a version-5 contract that adopts `berth_code` and names the upgrade order; a producer repair that fills East Mole's berth identifiers; a complete Outer Basin file inside a newly agreed window; a freshness measurement that still meets a revised board threshold. Until that evidence arrives, the labeled tiles and the unpublished combined median stand.

## 9. Judgment under client constraints

Clients often ask for a live figure, a cleaned table, and a vendor dashboard in the same meeting. The constraints that bind the answer are the contract in force, the zone map, the freshness the use actually needs, and the time the producer needs to repair a break.

If a director wants the combined median because last week's pack used one number, report the terminal tiles, the hold reasons, and the unpublished combined figure. Offer the last complete combined picture, labeled with its age, when that older picture is the honest operations view.

If a warehouse lead wants the loader to keep dropping bad rows so the job stays green, keep the report and the quarantine. A green job that hid 30 failed calls will train the board to trust a thinner grain.

If a terminal vendor says the renamed column is "the same field," ask for a contract revision with a version pin and an upgrade order. Until that revision is in force, the rename is a schema break.

If a data steward wants missing berths filled from yesterday's assignment so completeness looks high, refuse the fill. Yesterday's berth belongs to a different vessel call.

If a privacy officer wants full row payloads in a shared ticket, keep unexpected examples inside the allowed zone. The shared report carries counts, states, and identifiers the zone allows.

If a model owner wants tonight's features from a late file because training cannot wait, name the lateness, the hold rule, and the leakage risk of mixing clocks. A feature table inherits the pipeline's clocks.

If a vendor offers a quality score with no report, treat the score as a claim. Ask for the checks, the thresholds, the failed counts, and the lineage.

A contract in force, a complete delivery, a report, a freshness measurement, and a lineage hop can reopen publication. A leader's request for a live tile leaves the hold in place.

## 10. Where this appears in an FDE engagement

This topic appears whenever a client figure, a feature table, or an assistant answer depends on a delivery the estate produced overnight or on a live feed the estate already runs.

On an integration morning, the work is to subscribe to the feeds in force, pin the schema, ignore unlisted keys, and label a mart read with its clock and grain. T20 adds the pipeline questions that sit beside that integration note. Did today's delivery match the pinned schema? Which required fields were missing, and in which state? Did validation write a report? Is the mart fresh on a named clock? Can lineage walk from the tile to the producer?

On a data-preparation morning, the work is to clean history, convert calendars, resolve identity, and prepare samples. T20 adds the contract and lineage questions that sit beside that cleaning. Which catalog version was joined, and as of which day? Which feature was available at the decision clock? Which quality report says the history extract met its contract before identity rules ran?

On a later operations morning, the same objects return as incidents. A missed night, a schema break, a stale cache, and a silent drop are four different pages in a runbook. T49 and T52 carry observability and incidents in full. T20 supplies the quality objects those pages monitor.

The running rehearsal client is the fictional Al-Waha Health Cluster. Topics do not solve Al-Waha. When a course day hands you feeds, extracts, catalogs, or history files, open the packet, read the contract pages the day released, and write what those pages actually say. Leave packet answers in the files that hold them.

A useful engagement sequence is short. Read the contract in force. Profile the delivery. Count missing-field states. Apply the late-file and completeness rule. Run validation that reports. Measure freshness. Write lineage. Then decide whether the figure may be published.

## 11. Failure modes

**The sample as contract.** Every key in the first payload is stored. A debug key becomes a warehouse column.

**The invented field dictionary.** Forensics found headers the contract never named. The engineer maps them by guess and publishes.

**The renamed column treated as a synonym.** A producer upgrade emits a new name. The consumer aliases it in silence.

**The five missing states collapsed into "null."** Empty strings and `UNKNOWN` sentinels count as present. Completeness looks high.

**The silent fill.** Load time becomes event time. Yesterday's berth becomes today's berth. The report never shows a repair.

**The partial file loaded.** The consumer opened a `.tmp` name. The picture is half a night.

**The late file treated as an empty operation.** Yesterday's picture is cleared. The board shows no vessels because tonight's file is late.

**The green job.** Failed rows were dropped. The exit code is zero. The median moved. No report exists.

**The freshness check on copy time.** A copied yesterday file looks new. The tile says live.

**The combined figure across mixed holds.** One terminal loaded, one held, one quarantined a slice. The port-wide median is published as current.

**The folder path as lineage.** The note says "from the warehouse." The delivery identifier, the contract version, and the transform are missing.

**The lineage store that copies payloads.** A catalog outside the zone now holds sample rows from the delivery.

**The quality score with no dimension.** A vendor reports 96 percent clean. Completeness, validity, and freshness were never separated.

**The contract draft treated as in force.** A proposed schema is executed. The producer still emits the previous version.

A strong engineer writes the forensic comparison, the missing-field counts, the late-file hold, the validation report, the freshness label, and the lineage hop, then decides.

## 12. Field checklist

Use this list on a client morning that depends on a pipeline. Tick the decision, then do the work.

- The use, the unit, the grain, and the harm of a wrong figure are named.
- The contract in force is identified: owner, delivery, schema version, required fields, clocks, freshness, quality rules, completeness, lateness, and break action.
- Schema forensics has profiled the delivery actually received and compared it with the pinned contract.
- Missing-field states are counted separately: absent, null, empty, default sentinel, and policy-dropped listed value.
- Completeness of the delivery is proven. A temporary name, a truncated file, and a complete file are three observations.
- Lateness is measured against the contract window. The hold rule is applied. The previous complete picture is kept when the contract says so.
- Validation has written a report with checks, counts, slices, severity, and unexpected examples the zone allows.
- Failed rows are quarantined or the load is held, according to the contract. Silent drop is absent from the path.
- Freshness is measured on a named clock against warn and error thresholds. A stale picture is labeled stale.
- Lineage walks from each published field to producer, delivery, contract version, transform, and clock, inside the allowed zone.
- The published figure cites the report, the freshness measurement, and the lineage hop. A mixed-hold combined figure stays unpublished.
- Open questions have an owner. A schema rename waits on a contract revision.

## 13. Artifact or evidence

The learner should be able to produce two written pieces, or one note that contains both.

### Data-contract note

**Purpose.** The agreement a producer, a consumer, and an on-call engineer can execute.

**Must contain.** Owner. Delivery mode and completeness rule. Schema version pin and upgrade order. Required fields and the ignore-unknown rule. Clocks. Freshness thresholds. Quality checks with dimension, severity, and threshold. Lateness window and hold rule. Missing-field states the contract treats as failures. Quarantine or hold action. Zone and retention of payloads and reports. Non-goals. Open questions with an owner.

**Must not claim.** That a sample is the contract. That a draft is in force. That a renamed column is a synonym without a revision. That a dashboard is the system of record.

**Traceability.** Every owner, field, clock, and threshold points at the page that stated it.

### Validation and lineage report

**Purpose.** The evidence that today's delivery may, or may not, be published.

**Must contain.** Delivery identifiers and arrival times. Schema-forensics comparison. Missing-field counts by state. Late-file or missed-night finding. Each check with rows examined, rows failed, and severity. Quarantine counts. Load or hold action. Freshness measurement and label. Lineage from each published field to producer, delivery, contract version, transform, and clock. The publication decision, including any figure that remains a claim.

**Must not claim.** That a green job is a quality result. That a silent drop cleaned the table. That a stale held picture is live. That lineage ends at a warehouse nickname.

**Handover.** An engineer who did not run the load can tell which delivery was accepted, which rows were quarantined, why a picture was held, how old the published view is, and where each published field came from.

## 14. Course lookup

Open this topic when a course morning needs pipelines, contracts, schema breaks, missing fields, late files, validation reports, freshness, or lineage.

| Day | Why this topic is typically needed |
| --- | --- |
| Week 2 Day 02 | Feeds, schema pins, ignored extra keys, mart clocks, and the difference between a published figure and a system of record. |
| Week 3 Day 01 | History extracts, catalog lineage, as-of facts, availability time, and the quality of the files identity and labeling work will trust. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers. Later mornings that meet a nightly file path still use the late-file and completeness habits in this topic. The day's packet holds the partner rule.

## 15. Review, transfer, and further reading

### Review

1. Why is data quality fitness for a named use, and why is accuracy only one dimension?
2. What does a data contract name that a sample file cannot settle?
3. What does schema forensics record, and what does it refuse to invent?
4. How do absent, null, empty, default sentinel, and policy-dropped listed value differ?
5. Why can a completeness check that counts only nulls overstate completeness?
6. Which five delivery events must stay named: late file, missed night, empty publication, truncated file, and schema failure?
7. Why must validation write a report before a load is called successful?
8. Which clock should a freshness check use, and why can copy time lie?
9. What does column-level lineage add beside hop-level lineage?
10. When may a previous complete picture be published, and how must it be labeled?

### Transfer prompt

Think of a nightly file, a warehouse extract, or a dashboard in your own organization. Write eight sentences a colleague could check. Name the producer and the contract in force. Name one required field and the missing-field states you would count. Name the completeness rule and the lateness window. Name one validation check and the report it must write. Name the freshness clock and the stale label. Name the lineage hop from one published field back to the producer. Keep personal data, secrets, and internal hostnames out of any shared prompt. Do not use Al-Waha files.

### Further reading

Public sources are summarized here. Open the primary pages when you need the standard itself. Course laws stay fictional. Saudi public pages are background. Nothing here is legal advice.

- Wang and Strong, "Beyond Accuracy: What Data Quality Means to Data Consumers," 1996. https://doi.org/10.1080/07421222.1996.11518099
- ISO 8000-1:2022, Data quality — Overview. https://www.iso.org/standard/81745.html
- ISO 8000-8:2015, Information and data quality: Concepts and measuring. https://www.iso.org/standard/60805.html
- Open Data Contract Standard, Bitol / LF AI & Data. https://bitol.io/odcs/ and https://github.com/bitol-io/open-data-contract-standard
- JSON Schema. https://json-schema.org/specification
- Martin Fowler, Tolerant Reader. https://martinfowler.com/bliki/TolerantReader.html
- Confluent Schema Registry compatibility. https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html
- Great Expectations. https://docs.greatexpectations.io/docs/home/
- dbt source freshness. https://docs.getdbt.com/docs/deploy/source-freshness
- Apache Beam programming guide, arrival estimates and late data. https://beam.apache.org/documentation/programming-guide/
- OpenLineage. https://openlineage.io/docs/
- W3C PROV-DM. https://www.w3.org/TR/prov-dm/
- NDMO Data Management and Personal Data Protection Standards, data-quality domain, as public background. https://sdaia.gov.sa/ndmo/Files/PoliciesEn001.pdf
- Kimball grain. https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Publish, quarantine, hold, or refuse. A green job is a job status.
2. **Eight objects.** Producer, contract, delivery, observed schema, missing-field state, validation report, freshness, lineage.
3. **Contract in force.** Owner, schema pin, required fields, clocks, freshness, lateness, break action. Sample illustrates.
4. **Schema forensics.** Profile the delivery. Compare with the pin. Invent no field dictionary.
5. **Five missing states.** Absent, null, empty, sentinel, policy drop. Count them apart. Fill none by guess.
6. **Late and incomplete files.** Temporary name, truncated file, late complete file, missed night. Last complete picture when the contract says so.
7. **Validation that reports.** Checks, counts, slices, severity, quarantine. Silent drop changes the grain.
8. **Freshness.** Named clock, warn, error. Stale pictures stay labeled.
9. **Lineage.** Hop and column. Delivery identifier, contract version, transform, clock.
10. **Harban morning.** Three terminals, three actions. Combined median unpublished.
11. **Refuse list.** Sample as contract, silent fill, green job, live label on a hold, folder path as lineage.
12. **Artifact.** Contract note plus validation and lineage report. A later engineer can operate both.
13. **Course lookup.** Week 2 Day 02 and Week 3 Day 01. Packet holds the day's answers.
