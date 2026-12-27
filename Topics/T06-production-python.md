# T06 — Production Python

This topic is about **production Python**: scripts and small services that a client can run, inspect, and trust after the author has left the room. The decision it trains is: when a one-shot script is enough, when the same job must become a small service, and what evidence would change that choice. A production path types its inputs, names its errors, waits only as long as the client allows, retries only a fault that can succeed later, writes structured logs, and keeps tests that can fail.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

Production Python is the habit of writing Python that another person can operate. A file arrives late. A partner host stalls. A clerk types a part code with a trailing space. A second run must leave the catalog in the same state as the first run. A later engineer must be able to say, from a log line, which request failed, which attempt it was, and why the path stopped.

A **script** starts, does one named job, and exits. A **small service** stays up and answers requests. The first thin slice is often a script that reads a file the client already produces. The next slice is often a small service that a clerk, a portal, or a later tool call can ask for a live fact. This topic trains the promotion decision, and the operating rules that travel with either shape.

The decision has four parts.

1. **What to do.** Keep the job as a script while one operator runs it on a known file and can read the exit code. Promote it to a small service when another person, another process, or a later day must ask for a fact while the job is still needed. In both shapes, type the boundary, fail on a missing required field, set a timeout on every wait, retry only a transient fault, log one JSON object per event, and keep a test that goes red when the rule is broken.
2. **What to refuse.** Refuse a notebook cell presented as the production path. Refuse a wait with no timeout. Refuse a retry of a write that is unsafe to repeat. Refuse a log line that a person can read and a machine cannot parse. Refuse a suite that stays green when the named fault is present.
3. **What evidence would change the decision.** A named operator who will rerun the job. A partner timeout published in a contract. A write that creates a second business object if it runs twice. A log store that already expects JSON. A client rule that names the retry count. A test that still passes after the partner is replaced with a fake that times out.
4. **What a weak engineer does.** Ships a script that prints "done" and exits 0 after a partial write. Catches every exception and continues. Retries a payment-class write because the first call timed out. Logs a free sentence with no request identity. Treats a green laptop run as proof that the client can operate the path.

Later topics on HTTP contracts, software testing, observability, and reliability take the same habits under a wider operating load.

## 2. Why an FDE needs it

A forward deployed engineer, or FDE, sits with one client and leaves something the client can run. The gravel-road path is often Python: a reader for last night's file, a checker for a required field, a caller for a partner lookup, a writer for a held record. The client rarely has a clean platform waiting. The engineer writes the rough path, then decides what should be generalized and what should be thrown away.

The standard library already reads CSV, JSON, and JSONL, opens HTTP, writes logs, and runs tests. The course floor uses Python 3.12 or newer and the standard library. A later client may allow a third-party HTTP library or a test runner. The habits stay the same.

The competency under load is deploy, observe, and operate, even in Week 1. A thin slice that cannot name its failure is a demo. A thin slice that writes a structured log, exits with a named code, and keeps a test is a path an operator can inherit. Week 4 will later watch latency, errors, and cost. Those watches start with the log fields and timeout numbers this topic asks you to write down.

Python also sits beside discovery. A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A printed count becomes a candidate fact only after the input file, the filter, and the clock are named. A stock figure becomes a candidate fact only after the partner response, the timeout, and the attempt count are logged.

Junior FDE work often underbuilds a temporary script that becomes critical, or overbuilds a durable service for a one-time cleanup. The promotion decision repairs both mistakes. The same junior work often hides failure inside a printed sentence.

## 3. Learning objectives

By the end of this topic you should be able to do the following work on a client you have not yet seen.

1. Distinguish a script from a small service by who runs it, how long it lives, and what evidence it must leave.
2. Place types at the boundary: function annotations, a `dataclass` or `TypedDict` for a record, and a runtime check for a required field that arrived as text.
3. Name an error class, raise it at the place the rule is known, and map it to an exit code or a service response the caller can act on.
4. Set a timeout on every network wait and every lock wait, and treat a timeout as a named fault.
5. Retry a transient fault with a named attempt count, exponential backoff, and jitter. Record a permanent fault. Keep a write safe to repeat before you retry it.
6. Write structured logs as one JSON object per event, with a request identity, an outcome, and no secret.
7. Write tests that pin the clock, fake the partner, and go red when a required field is missing, a timeout fires, or a retry budget is spent.
8. Produce a one-page operating note that names the job, the inputs, the timeout, the retry rule, the log fields, the tests, and the non-goals.
9. Transfer the same method to a second client whose nouns differ and whose operating rules still have to be read from that client's documents.

## 4. Prerequisites

Open [T05 Terminal, Git, and unfamiliar code](T05-terminal-git.md) first. You need to move in a terminal, read an unfamiliar repository, and keep a change in Git so a later reader can see what ran.

Readers who still need the language floor should also open [P02 Python and terminal from the course floor](P02-python-terminal-floor.md). That prep topic covers running Python, reading a traceback, and recognising JSON, JSONL, CSV, and YAML. This topic assumes you can write a function, open a file, and read a dictionary.

Later topics take pieces of this work further. [T08](T08-http-api-contracts.md) owns HTTP, REST, JSON, and API contracts. [T40](T40-events-idempotency.md) owns events, webhooks, files, and idempotency. [T44](T44-software-testing.md) owns software testing as a discipline, including clocks, fixtures, and journeys. [T49](T49-observability.md) owns observability. [T50](T50-reliability-failover.md) owns reliability and safe degradation. This topic gives you the Python shape those later topics assume.

## 5. Mental model

Hold four layers in mind. Each layer has a job. A failure in a lower layer becomes a lie in a higher layer if the path hides it.

```
  Operator or caller
           |
           v
  Boundary: types, required fields, untrusted text
           |
           v
  Work: the named job, with a timeout on every wait
           |
           v
  Fault path: classify, retry or record, then stop
           |
           v
  Evidence: structured log, exit code or response, test
```

The **boundary** is where the outside world enters. A CSV row, a JSON body, an environment variable, a partner response, and a clerk's typed code are all untrusted until the program has checked them. A type annotation tells a later reader and a type checker what the function expects. A runtime check tells the running program what actually arrived. Both are needed. PEP 484 states that type hints are optional at runtime. The interpreter will still add a string to an integer if the annotation was ignored and the check was never written.

The **work** is the named job. For a script, the job is "read last night's supplier file and write the catalog extract." For a small service, the job is "answer one lookup for one part code." The work may call a partner. Every such call needs a timeout. Python's `urllib.request.urlopen` accepts a timeout in seconds for blocking operations. A missing timeout leaves the wait unbounded.

The **fault path** classifies what happened. A **transient** fault may succeed if the step is tried again: a timeout, a connection reset, a partner 503. A **permanent** fault stays failed on retry: a missing required field, a part code the catalog has never held, a 404 for a resource the contract says is absent. Retry the transient fault. Record the permanent fault. Stop when the retry budget is spent.

The **evidence** is what a later person can point at. A script leaves an exit code, an output file, and a log. A small service leaves a response, a log, and a health fact. A test leaves a red or green result that another engineer can rerun. A printed "done" is a claim. The log line, the output file, and the test result are facts.

Promotion follows the operator count. One operator, one file, one morning: a script is the smaller path. Many callers and a live fact: a small service is the smaller honest path. A service that still prints to a terminal the operator never opens has kept the script's evidence and lost the operator.

## 6. Decision rules

Use these rules when you sit with a client and a Python path is on the table.

**Keep a script while the job is batch, named, and rerunnable.** The input is a file or a dated extract. The operator can start the job, wait, and read the exit code. The output is a file the next step already knows how to read. Write the script so a second run on the same input leaves the same output.

**Promote to a small service when a live caller needs an answer.** A clerk, a portal, a later tool, or another service must ask for a fact that lives now. The process stays up. Each request has an identity. Each request has a timeout budget. Each request writes a log line. A health check can say whether the process is willing to take work.

**Type the boundary, then check the boundary.** Annotate functions. Represent a record as a `dataclass` or a `TypedDict`. At runtime, fail when a required field is missing or has the wrong shape. Ignore an unknown field the contract does not need. A tolerant reader keeps unused fields and still fails on a missing required fact.

**Raise a named error at the place the rule is known.** Catch that error at the edge, where you can log it and map it to an exit code or a response. Let an unexpected error surface. A bare `except` that continues is a hidden fault.

**Put a timeout on every wait.** Name the number from the client's contract, the partner's published limit, or a written operating note. A timeout is a transient fault unless the client's rule says otherwise.

**Retry only a transient fault, and only a step that is safe to repeat.** Limit attempts. Use exponential backoff with jitter. Cap retries at one layer. A GET lookup is usually safe to repeat. A POST that opens a record needs an idempotency key before a retry is honest. [T40](T40-events-idempotency.md) carries that rule in depth.

**Log one JSON object per event.** Include time, level, event name, request identity, and outcome. Keep secrets, tokens, and personal fields out of the log. A human sentence may sit beside the fields. The fields are what a later search uses.

**Keep tests that can fail.** Pin the clock. Fake the partner. Assert the output file, the exit code, the response, and the log fields. A test that sleeps on the wall clock is a weak receipt. [T44](T44-software-testing.md) carries the wider testing discipline.

**Write the operating note before you call the path production.** Name the job, the inputs, the timeout, the retry count, the log fields, the tests, the owner, and the non-goals. A path with no note is a path the client cannot run after you leave.

**Change the decision when the evidence changes.** A one-time cleanup can stay a script if the output is checked and the script is then retired. A script that three teams now call every hour has already become a service in practice. Write that fact down and promote the path, or give the callers a file contract they can live with.

## 7. Foundations at working depth

This section covers scripts and small services, types, errors, timeouts, retries, structured logs, and tests. Public sources are summarized. Prefer the primary pages in section 15.

### Scripts and small services

A production script reads configuration, opens the input, does the work, writes the output to a temporary name, then replaces the final name so a crash leaves the previous good file in place. It logs the start, the counts, and the stop. It exits 0 on success and a nonzero code on failure. The 12-factor practice treats configuration as environment and logs as an event stream on standard output.

Keep `main` thin: parse arguments, load configuration, call the work function, map errors to exit codes. The work function stays testable because it receives typed inputs and returns typed outputs. Logic that lives only under `if __name__ == "__main__"` is hard to test and hard to reuse when the job later becomes a service.

A small service adds a request loop. Each request is parsed, checked, handled, and answered. The process needs a start, a stop, and a health fact. A first FDE slice can use a small standard-library HTTP server around one handler. The handler is the same work function the script would have called. Promotion then becomes a change of entry point.

Configuration belongs outside the code. A partner URL, a timeout, a retry count, and a log level change between hosts. Read them at start. Fail at start if a required setting is missing. Secrets stay in the environment or the client's secret store, and they stay out of the repository, the log, and a committed fixture.

Idempotent output matters for both shapes. A script that appends on rerun doubles the catalog. A service that opens a new hold on every retry of the same request identity leaves two holds. Write a full output and replace. Key a write on the request identity. Log the second arrival. Leave the business store unchanged.

Exit codes are part of the script contract. Agree a small table with the operator: 0 success, 1 permanent input fault, 2 partner timeout after the retry budget, 3 configuration fault at start. The table belongs in the operating note.

### Types

A **type hint** names the expected type of an argument, a return value, or a field. PEP 484 introduced the convention. Python 3.12 accepts `list[str]` and `dict[str, int]`. A checker such as mypy can read those annotations before the program runs. The interpreter leaves them unenforced.

Annotate every function a later reader will call, including `-> None`. Keep annotations simple.

A **dataclass** declares fields with annotations; `dataclasses` then supplies construction, representation, and equality. Use one for a record the program owns after the boundary check. A **TypedDict** names the keys of a JSON dictionary at the edge. Convert to a dataclass once the required fields are present.

Runtime checks still sit at the boundary. CSV and JSON arrive as text. `quantity` may arrive as `"12"`, `""`, or `"twelve"`. The annotation `quantity: int` leaves the text unconverted. Write a parser that accepts the contract's shape and raises a named error otherwise.

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class CatalogRow:
    part_code: str
    site: str
    quantity: int
```

`frozen=True` makes the row immutable after construction. Optional fields need a written rule. `quantity: int | None` means the catalog may omit the count. A silent zero is a new fact the client never published.

Unknown fields follow the tolerant-reader rule. Keep them if a later step needs the original row. Ignore them in the work function. Fail when a required field is missing. A partner who adds `warehouse_bin` leaves a reader intact if that reader never required the field. A partner who drops `part_code` has broken the contract.

A clean mypy run shows that annotated functions agree with each other. Last night's file still needs a runtime check and a test with a bad fixture.

### Errors

Python reports a runtime fault as an **exception**. Built-in exceptions include `ValueError`, `TypeError`, `KeyError`, `TimeoutError`, and `OSError`. Production code adds named exceptions for the client's rules: `MissingRequiredField`, `UnknownPartCode`, `PartnerTimeout`, `RetryBudgetSpent`. Raise the error where the rule is known. Catch it at the edge.

```python
class CatalogError(Exception):
    """Base error for the catalog path."""

class MissingRequiredField(CatalogError):
    def __init__(self, field: str) -> None:
        super().__init__(f"missing required field: {field}")
        self.field = field
```

A script logs the error and exits with the agreed code. A service logs the error and returns a response the caller can act on. Catch a specific class. Use `except Exception` only at the process edge, and only to log, map, and stop. Chain the cause: `raise PartnerTimeout("stock lookup") from exc` keeps the original `TimeoutError` in the traceback.

Fail closed on a required fact. If `part_code` is missing, stop that row or that request. If the client's rule allows a reject file, write it, log the count, and name the outcome. Partial success needs a written rule. A nightly script may load good rows and reject bad rows when the reject file, the log, and an exit code for "completed with rejects" all exist. A lookup that cannot reach the partner returns a named fault and invents no stock figure.

### Timeouts

A **timeout** bounds a wait. Network calls, lock waits, and partner lookups all need one. An unbounded wait holds a clerk or a worker until a human kills the process, and the kill leaves no structured log of the stall.

`urllib.request.urlopen` takes `timeout` in seconds. A server that does not respond raises `TimeoutError`. If the caller omits the argument, the global default socket timeout is used, and that default is unbounded unless the process has set one. Production code passes the timeout on the call.

A tighter contract splits **connect timeout** from **read timeout**. urllib3 documents that split. A standard-library first slice can pass one timeout and write the number in the operating note.

The number comes from evidence: a partner contract, a clerk wait in the operating note, or a measurement of ordinary partner latency on the client's host. Write the number, the source, and the date.

A timeout is usually transient. A timeout on a write is more dangerous than a timeout on a read, because the write may have landed after the caller stopped waiting. The next attempt must carry the same request identity, or the path must ask the system of record what happened. [T08](T08-http-api-contracts.md) and [T40](T40-events-idempotency.md) carry the contract and the identity.

A service also needs a **request deadline**: the whole request, including retries, must finish inside a named budget. Write the per-attempt timeout and the request deadline as two numbers.

### Retries

A **retry** is a second attempt of the same step after a transient fault. Google's SRE writing on cascading failures is the operations source. Limit retries per request. Use exponential backoff with jitter. Cap retries at one layer. If three layers each retry three times, one user action can become sixty-four attempts.

**Exponential backoff** increases the wait after each failed attempt, often by doubling up to a cap. **Jitter** adds a random offset so many clients retry across a window. Google's production-service practice requires exponential backoff with jitter on every remote call.

Classify before you retry.

| Fault | Class | Action |
| --- | --- | --- |
| Connect timeout, read timeout, connection reset | Transient | Retry inside the budget |
| HTTP 503, HTTP 429 with a wait hint | Transient | Retry, and honour `Retry-After` when present |
| HTTP 400, missing required field, unknown part code | Permanent | Record and stop |
| HTTP 401, HTTP 403 | Permanent for this credential | Record, alert the owner, stop |
| HTTP 404 on a lookup the contract says may be absent | Permanent for this identity | Return the named absence |

Retry only a step that is safe to repeat. RFC 9110 treats GET, PUT, and DELETE as idempotent methods. POST becomes safe to retry when the API adds a key. A stock lookup with GET can retry. A reserve that creates a hold needs the request identity on every attempt.

A client policy names the count. A platform default of unlimited retry remains a platform default. Temporal's activity retry policy, for example, has no attempt limit unless the caller sets one. Retry at the layer that owns the partner call. Log every attempt with request identity, attempt number, timeout, fault class, and wait. When the budget is spent, record a **dead letter** or an operator fault. A dead letter is a record that an event was not applied after the retry count. The store refuses the write.

### Structured logs

A **structured log** is an event written as named fields a program can parse. Python's logging cookbook shows JSON serialization. A production path writes one JSON object per line, often called JSONL.

Use `logging.getLogger(__name__)` in library modules. Configure handlers at the process edge. The default level is WARNING, so a production process must set the level the operating note names.

| Field | Purpose |
| --- | --- |
| `ts` | Time of the event, in a named zone or in UTC |
| `level` | INFO, WARNING, ERROR |
| `event` | A stable name, such as `catalog.row.rejected` |
| `request_id` | The identity of this script run or this service request |
| `attempt` | The attempt number, when a retry exists |
| `outcome` | `ok`, `rejected`, `timeout`, `budget_spent` |
| `error_class` | The named error, when the outcome is a fault |

Add the business keys the operator searches. Leave out secrets, tokens, and personal fields. A log is often copied to a wider store; treat that store as a second residency question. [T54](T54-privacy-deletion.md) carries privacy and deletion.

`print` remains useful for ordinary console output. Operating evidence still goes through the logger. OpenTelemetry names logs, traces, and metrics as three signals. This topic asks for structured logs first. [T49](T49-observability.md) carries the wider watch.

Log script start and stop with rows read, written, and rejected. Log each service request with duration. A log that records only failures hides a slow success.

### Tests

A **test** runs the work on a known input and fails when the result disagrees with the rule. `unittest` is in the standard library. pytest is a common third-party runner with the same job. The course floor can stay on `unittest`.

Production Python tests stay small and cover the operating rules:

1. A good fixture produces the expected output file or response.
2. A missing required field raises the named error and leaves the store unchanged.
3. A partner timeout is retried up to the budget, then recorded.
4. A permanent fault is recorded on the first attempt.
5. A second run with the same request identity leaves one business object.
6. A log line for a failed request carries `request_id`, `attempt`, and `error_class`.

Pin the clock. Pass a clock function into the work. The test supplies a fixed time. Fake the partner with a client that returns a body, raises `TimeoutError`, or returns 503. Keep each test in its own temporary folder. Include one bad fixture so the suite can go red. Run it on a clean checkout. The operating note names the command, the fixtures, and the faults the suite covers. [T44](T44-software-testing.md) carries the wider testing discipline.

## 8. Worked example on a parallel case

This section works an invented factory spare-parts catalog in full. The facts below belong to **Halden Works**, a fictional two-site manufacturer. They are teaching facts for this parallel case. Another client's timeouts, retry counts, and part-code rules live in that client's documents.

### The published Halden rules

Halden Works runs plants at East Quay and Ridge Mill. Stores clerks look up spare parts by a `part_code` of the form `HW-` plus four digits. The catalog extract is the file the purchasing desk already trusts. Last night's supplier file arrives from Millwright Parts as CSV. A partner warehouse answers a live stock lookup.

Halden's operating note, invented for this case, publishes these rules.

- A catalog row requires `part_code`, `site`, and `quantity`. `site` is `east-quay` or `ridge-mill`. `quantity` is an integer of zero or more.
- An unknown extra column is kept on the reject-or-keep path and ignored by the loader.
- The nightly script may complete with rejects. It writes `catalog_extract.csv` and `catalog_rejects.csv`. Exit 0 means a clean load. Exit 1 means the input file was unreadable. Exit 2 means the load completed with rejects. Exit 3 means configuration was missing at start.
- The live lookup is a GET to the partner stock host. Connect timeout is 2 seconds. Read timeout is 5 seconds. The request deadline is 12 seconds.
- A timeout or a 503 is retried. The budget is three attempts. Backoff starts at 0.2 seconds, doubles, and adds jitter of up to 0.1 seconds.
- A 404 is a named absence. The clerk sees "no stock record." The path records the absence on the first attempt.
- Every run and every lookup writes JSONL. Required fields are `ts`, `level`, `event`, `request_id`, `outcome`. A lookup also writes `part_code`, `site`, and `attempt`.
- A second nightly run on the same supplier file replaces the extract.

These numbers are Halden facts. Another client's note supplies that client's numbers.

### The first morning: a script that looked finished

A contractor left `load_catalog.py`. The script opened the CSV, wrote rows to `catalog_extract.csv`, printed `done`, and exited 0. On Tuesday the supplier added a `bin` column. The script still loaded. On Wednesday a row arrived with an empty `part_code`. The script wrote a blank code and still printed `done`. On Thursday the operator reran the script, and the extract doubled because the writer appended.

The visiting FDE treated the printed `done` as a claim. The facts were the extract, the missing reject file, the exit code, and the absence of a log. The decision was to keep the job as a script, because one operator still ran it each morning on one file, and to make that script operable.

### The script path, worked

The loader now has four small modules. `parse.py` turns one CSV row into a `CatalogRow` or raises `MissingRequiredField`. `load.py` reads the file, collects good rows and rejects, and returns both lists. `write.py` writes a temporary file and replaces the final name. `main.py` reads configuration, calls the loader, writes JSONL, and maps errors to exit codes.

A Wednesday row with an empty `part_code` becomes a reject. The log line is one JSON object:

```json
{"ts": "2026-03-12T06:14:02Z", "level": "ERROR", "event": "catalog.row.rejected", "request_id": "nightly-2026-03-12", "outcome": "rejected", "error_class": "MissingRequiredField", "field": "part_code", "line": 184}
```

The extract holds only good rows. The reject file holds the original line and the reason. The script exits 2. The operator has a fact: the load completed with rejects, and line 184 is the first place to look.

A Thursday rerun replaces `catalog_extract.csv`. The log records `rows_read`, `rows_written`, and `rows_rejected`. The purchasing desk reads one extract. The second run is a replay of the same nightly identity.

The tests use a temporary folder. One fixture is a three-row CSV with a valid East Quay row, a valid Ridge Mill row, and a row with a blank `part_code`. The suite asserts two written rows, one reject, exit 2, and a log line whose `error_class` is `MissingRequiredField`. A second test reruns the loader on the same fixture and asserts that the extract still holds two rows.

### The second morning: a live lookup

Stores clerks asked for a live stock figure before they raised a pick. The nightly extract answers a loaded catalog. A live figure needs the partner. The FDE promoted the lookup to a small service. The handler receives `part_code` and `site`, checks the types, calls the partner with the Halden timeouts, and returns a typed result.

The partner stalled on a Monday. The first attempt hit the 5-second read timeout. The helper logged attempt 1, waited with backoff and jitter, and tried again. Attempt 2 returned 503. Attempt 3 returned a body with `quantity_on_hand`. The clerk received the figure. The log held three lines with the same `request_id` and attempts 1, 2, and 3. The request finished inside the 12-second deadline.

A later lookup for `HW-0000` returned 404. The helper recorded a permanent absence on attempt 1. The clerk saw "no stock record." A retry would have spent the partner budget on a fact the contract already named.

A timeout on all three attempts spent the budget. The service returned a named fault. The clerk saw "stock lookup unavailable." The log outcome was `budget_spent`. The service returned the named fault and left the quantity unset. A guessed zero would have been a false fact on the pick ticket.

### What the worked example decided

Halden kept the nightly load as a script and promoted the live lookup to a small service. Both paths typed the boundary, named the errors, and wrote JSONL. The lookup added timeouts and a retry budget. The script added a reject file and a replace-on-rerun rule. The tests pinned the fixtures and faked the partner. A later client would write that client's numbers.

## 9. Judgment under client constraints

Client constraints change the shape of the same habits. The rules stay. The numbers and the allowed libraries change.

**Standard library only.** Some client hosts allow no extra packages. Write the timeout with `urllib.request`, the tests with `unittest`, and the logs with `logging` and `json`. Record that constraint in the operating note.

**A locked-down host.** The process may write logs only to standard output. Follow the 12-factor log stream. The host collector becomes the log store.

**A partner with a published wait.** Use the published wait as the source of the timeout, then add a small margin the operating note names. A timeout shorter than ordinary latency creates false transient faults. A timeout longer than the clerk's patience creates a service the floor will bypass.

**A write the partner cannot key.** If the partner POST has no idempotency key, a timeout leaves an unknown outcome. Ask the system of record what happened, or stop and hand the request to a person. A blind retry can create a second hold or a second pick.

**A one-time cleanup.** A repair of one historical file can stay a script. It still needs a dry-run mode, a reject file, a log, and a test on a copy. After the repair is checked, retire the script or archive it with the note.

**A mixed team.** The operating note uses the client's nouns. The exit-code table is short. The test command is one line. [T63](T63-handover.md) carries client autonomy.

**A stage gate.** A **stage gate** is a required approval on the path from idea to go-live. A path that will write a system of record may need that approval even when the code is short. The operating note, the tests, and a sample log are the evidence the gate can read.

**Zone and residency.** A **zone** is a place a system can run. A field the client keeps in a private zone stays off a public log store and off a public partner.

**Time pressure.** Write the timeout, the named error, and one failing test before a demo if the path will be rerun after the demo. A gravel road can be rough. It still needs a named failure.

## 10. Where this appears in an FDE engagement

Production Python appears wherever the engagement writes a path the client will rerun. The nouns change. The habits stay.

On arrival, the first Python job is often a measurement script: count rows, list missing fields, compare two extracts. That script already needs a typed parser, a named error, a log, and a test if the count will be quoted as a fact. A **baseline** is the simple score a heavier method has to beat. A baseline script that cannot be rerun is a weak baseline.

On a first thin slice, the path starts at a real event, applies the client's rules, and stops at a named human step. The Python reads a notice, checks required fields, calls named tools, writes a held record, and logs the outcome. Timeouts sit on the tool calls. Retries sit on transient partner faults. A write that opens a file needs a replay rule. The day's packet holds the client's rules.

On later integration days, the same Python calls HTTP APIs, reads nightly files, and maps partner statuses. [T08](T08-http-api-contracts.md) and [T41](T41-legacy-feeds.md) carry the contracts and the feeds.

On test and deploy days, [T44](T44-software-testing.md) and [T48](T48-deployment-release.md) carry the suite and the host. A service that starts with a missing required setting, or that cannot say it is healthy, will fail the later probe.

On operate days, structured logs start an incident reconstruction. [T49](T49-observability.md) and [T52](T52-incidents-runbooks.md) carry that watch.

On a real-client project, a municipal permit desk, a claims queue, a benefits portal, or a spare-parts catalog will each publish different files and waits. Read that client's documents. Write that client's numbers in the operating note.

The running rehearsal is Al-Waha. Open the day's packet for that client's rules. This topic leaves those questions in the packet, and it invents no Al-Waha counts, waits, or measurements.

## 11. Failure modes

These are generic failures of weak production Python. They are teaching failures, unused as a map of any one course day's hidden trap.

**The printed success.** The script prints `done` and exits 0 after a partial write, a skipped row, or a partner timeout. Repair with an exit-code table, a reject file, and a log outcome.

**The unbounded wait.** A partner call has no timeout. A human kills the process. Repair with a timeout, a request deadline, and a named timeout error.

**The retry storm.** Every layer retries. A timeout becomes nine or sixty-four partner calls. Repair with one retry layer, a named budget, backoff, and jitter.

**The unsafe retry.** A write times out. The caller retries with a new identity. The store holds two records. Repair with a request identity, an idempotent write, or a person who checks the system of record.

**The swallowed error.** A bare `except` logs nothing and continues. Repair with a named error, a catch at the edge, and a fail-closed rule for a missing required field.

**The annotation without a check.** `quantity: int` meets the CSV value `"twelve"`. The program fails later with a `TypeError`. Repair with a parser at the edge.

**The free-sentence log.** The log says `lookup failed, try again`. A later search cannot find the request, the part code, or the attempt. Repair with JSONL and stable field names.

**The secret in the log.** A token or a personal field is written because the whole request body was dumped. Repair with a field allow-list and a fake token in tests.

**The append-on-rerun.** The operator reruns the nightly script. The extract doubles. Repair with write-then-replace, keyed on the run identity.

**The green suite that cannot fail.** Tests use only a happy fixture, the real partner, and the wall clock. Repair with a bad fixture, a fake partner, a pinned clock, and a test that asserts the named error.

**The notebook handover.** The path lives in notebook cells with hidden state. Repair with a module, a `main`, a test, and an operating note.

**The premature platform.** A one-time cleanup becomes a framework with plugins. Repair with the promotion decision in section 6.

**The silent promotion.** Three teams call a script by copying its output folder. The script has no request identity, no health fact, and no timeout. Repair by promoting the path, or by publishing a file contract the callers can live with.

## 12. Field checklist

Use this list on a client host before you call a Python path ready for someone else to run.

1. The job is named. The shape is a script or a small service, and the operating note says why.
2. Configuration is read at start. A missing required setting fails at start.
3. Secrets are outside the repository and outside the log.
4. Boundary parsers check required fields and ignore unknown fields the contract leaves unused.
5. Functions a later reader will call are annotated. Records the program owns are dataclasses or an equivalent typed shape.
6. Errors are named. The edge maps them to an exit code or a response.
7. Every network wait has a timeout. A service request has a deadline.
8. Retries apply to transient faults only, with a named budget, backoff, and jitter, at one layer.
9. Writes that may be retried carry a request identity and leave one business object.
10. Logs are JSONL with time, level, event, request identity, and outcome.
11. A script writes output by replace. A rerun leaves the same business result.
12. Tests cover a good fixture, a missing field, a timeout, a spent budget, and a replay.
13. The suite runs on a clean checkout. One test can go red.
14. The operating note names the owner, the command, the numbers, the log fields, the tests, and the non-goals.
15. A later engineer can run the path without the author in the room.

## 13. Artifact or evidence

The learner should produce a short **Python operating note** and the evidence the note points at. A later reader can run the path from the note.

The note contains:

- The job name, the client nouns, and the shape: script or small service.
- The inputs, the required fields, and the unknown-field rule.
- The outputs, the exit-code table or the response table, and the rerun rule.
- The timeout, the request deadline, the retry budget, and the source of those numbers.
- The log fields, the log destination, and the fields that stay out of the log.
- The test command, the fixtures, and the faults the suite covers.
- The owner, the host, the zone, and the non-goals.
- A sample log line from a successful run and a sample log line from a named fault.

The evidence beside the note is the repository path, a clean test run, the output of one good run, and the reject or fault record from one bad run. A screenshot of a printed `done` is a claim. The note, the log, the output file, and the test result are facts.

For Halden, the note would hold the invented rules in section 8. For a later client, the note holds that client's rules, copied from that client's documents, with the source named.

## 14. Course lookup

Open this topic from Week 1 Day 03 onward, whenever a morning asks you to write or read a Python path that another person must be able to run.

Week 1 Day 03 is the first thin slice of a working path. The path reads a notice, applies rules, calls named tools, and stops for a person. Production Python is the operating shape of that slice: required fields, named errors, timeouts on tool calls, bounded retries, structured logs, and a path a later reader can rerun. The day's packet holds the client's rules. This topic leaves that day's answers in the packet.

Week 1 Day 04 adds a caller and tool calls under a privilege boundary. The same timeouts, logs, and named faults sit on each tool call.

Week 1 Day 05 scores proof. A measurement script that cannot be rerun is a weak proof.

Week 2 uses the same habits on HTTP contracts, feeds, tests, deploy, and a Friday readout. Week 3 uses them on data pipelines, retrieval services, and evaluation runs. Week 4 uses them on incidents, release, reliability, and handover. Weeks 5 and 6 use them on a real client.

The lecture chapter still comes first on a course day. The lab still comes after the lecture. This topic unlocks no day and holds no lab answers.

Before Day 1, readers who need the floor should open [P02](P02-python-terminal-floor.md) and [T05](T05-terminal-git.md). Open this topic when the work moves from running Python to leaving Python the client can operate.

## 15. Review, transfer, and further reading

### Review questions

1. A clerk needs a live stock figure. The nightly extract is already loaded. Which shape do you choose, and which evidence would keep the job as a script?
2. A CSV field arrives as `"twelve"` while the annotation says `int`. What does the type checker know, and what must the runtime parser do?
3. A partner GET times out. A partner POST that opens a hold times out. How do the two retry decisions differ?
4. Three layers each retry three times. How many partner calls can one clerk action produce, and which layer should own the retry?
5. A log line says `lookup failed`. Which fields are missing before a later engineer can reconstruct the request?
6. A suite stays green. The only fixture is a happy CSV. Which test would you add first, and why?
7. A script prints `done` and exits 0. The extract is missing twenty rows. Which facts would you collect before you trust the run?
8. A one-time cleanup succeeded. The script is still on the scheduler a month later. What decision was skipped?

### Transfer prompt

Take the Halden method to a different invented client: a municipal permit desk that receives a nightly CSV of applications and offers a live status lookup to a clerk. Invent the permit desk's nouns, required fields, timeout, retry budget, and exit codes. Write the operating note. Name which job stays a script and which job becomes a small service. Keep the same habits: types, errors, timeouts, retries, structured logs, and tests. Leave Al-Waha closed. The rehearsal packet is the place for that client's rules.

### Further reading

Public sources, summarized. Prefer the primary pages. Read the page for the Python version the client host runs.

- Python, Errors and Exceptions tutorial. https://docs.python.org/3/tutorial/errors.html
- Python, Built-in Exceptions. https://docs.python.org/3/builtins/exceptions.html
- PEP 484, Type Hints. https://peps.python.org/pep-0484/
- Python, `typing`. https://docs.python.org/3/library/typing.html
- Python, `dataclasses`. https://docs.python.org/3/library/dataclasses.html
- Python, Logging HOWTO. https://docs.python.org/3/howto/logging.html
- Python, Logging cookbook, structured logging. https://docs.python.org/3/howto/logging-cookbook.html
- Python, `urllib.request` timeout behaviour. https://docs.python.org/3/library/urllib.request.html
- Python, `unittest`. https://docs.python.org/3/library/unittest.html
- pytest documentation, if the client host allows that runner. https://docs.pytest.org/en/stable/
- 12-factor app, config and logs. https://12factor.net/
- Google SRE, Addressing Cascading Failures. Retry budgets, backoff, jitter, one layer. https://sre.google/sre-book/addressing-cascading-failures/
- Google SRE, Production Services Best Practices. https://sre.google/sre-book/service-best-practices/
- RFC 9110, HTTP Semantics, idempotent methods. https://www.rfc-editor.org/rfc/rfc9110
- Martin Fowler, Tolerant Reader. https://martinfowler.com/bliki/TolerantReader.html
- Martin Fowler on non-determinism in tests. Pin the clock.
- OpenTelemetry logs, as the later signal model. https://opentelemetry.io/docs/concepts/signals/logs/

## 16. Instructor slide spine

Twelve lean slides. One idea each. The topic remains the after-class reference.

1. **Decision.** Script or small service. What to refuse. What evidence changes the choice.
2. **Four layers.** Boundary, work, fault path, evidence.
3. **Script shape.** Config, parse, work, replace output, log, exit code.
4. **Service shape.** Request identity, handler, health, deadline.
5. **Types.** Annotate. Check at runtime. Required field fails. Unknown field ignored.
6. **Errors.** Named class. Catch at the edge. Fail closed.
7. **Timeouts.** Every wait. Connect and read. Request deadline.
8. **Retries.** Transient only. Budget. Backoff and jitter. One layer. Safe to repeat.
9. **Logs.** One JSON object. Request identity. No secrets.
10. **Tests.** Pin the clock. Fake the partner. A bad fixture goes red.
11. **Halden.** Nightly script kept. Live lookup promoted. Numbers from Halden's note.
12. **Handover.** Operating note, clean suite, sample logs. The client can run the path.
