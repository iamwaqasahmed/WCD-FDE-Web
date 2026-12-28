# T19 — Systems of record, clocks, and lineage

This topic is about **the system that holds the fact, the clock that makes a figure meaningful, and the trail that lets a later reader rebuild that figure**. The decision it trains is: which store to trust, which clock to name, which version to cite, what to refuse when a dashboard disagrees with a live system, and what evidence would let a published number become a measurement.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **system of record** is the system that holds the fact. A slide, a tile, a warehouse extract, a cache, and a conversation memory can each be useful. Each can also be the wrong place to look when someone asks whether a business fact is true.

Three questions sit under every figure an FDE is asked to trust.

The first question is **ownership**. Which system is allowed to say that the fact happened, and which system is allowed to change that fact? Ownership is a registry fact, a contract fact, or a published interface fact. The table a dashboard team found easy to export is a convenience, and convenience is a weak owner.

The second question is **clock**. **Event time** is when the business fact happened. **Processing time** is when a system recorded, forwarded, or computed it. Two further clocks appear on almost every estate: **ingestion time**, when a consumer or engine received the notice, and **extract time**, when a warehouse or mart snapshot was taken. A figure that omits its clock is a picture of a number.

The third question is **lineage**. **Lineage** is the trail from a published figure back to the source rows, the source version, the transform version, the clock, the grain, and the as-of time. **Grain** is what one row, or one aggregated figure, actually represents. A later reader who cannot rebuild the figure from that trail is being asked to trust a sentence.

The decision this topic trains is operational. When a leader quotes a wait, a count, a status, or a "current" picture, the FDE names the system of record, names the clock, names the grain, and asks for the source and version. The FDE reads the live system when the question is current operational state. The FDE reads a versioned warehouse extract when the window is closed and the trail is intact. The FDE keeps the published figure as a **claim** until the system of record and the named clock agree. A **claim**, in this library, is their sentence, or a figure they published. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **request** is what you will do next.

Evidence that would change the decision includes a live interface the warehouse has yet to hold, a rebuilt source version, a later-sequence correction, a late arrival, or a document **in force** whose version the figure never recorded.

This topic sits in Cluster D, Data foundations. Later topics on data quality, identity, events, and legacy feeds use the habit this topic installs: name the store, name the clock, name the version.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client, owns a production outcome, and leaves something the client can run. That work fails when figures travel without their stores.

Leaders quote tiles. Operations staff quote the live screen. Finance quotes last night's extract. A vendor quotes a containment percent from another site. An assistant, if built carelessly, quotes a fluent sentence assembled from yesterday's prompt. The FDE who treats the loudest number as the fact will ship a system that disagrees with the warehouse, the live register, and the person standing at the desk.

The competency under load is integration with the systems the client actually runs, together with measurement that can survive an audit. A proof of concept often reads a convenient extract. A production path has to know whether that extract is the owner of the fact, a delayed copy, or a mart built for a different question. Kimball's warehouse teaching is the public source for the split: operational systems of record put data in; analytic stores get data out. A **mart** is a subset of the warehouse presentation area for one business process. The mart can be the table a chart reads and still be the wrong clock for the operational question.

Clocks matter because operational streams lag. Event time and processing time diverge, and events need not arrive in generation order. A wait chart windowed by processing time places some event-time facts in the wrong bucket. A due-date clock that starts when the clerk typed the row disagrees with a policy that starts when the notice arrived. Week 1 Day 03 uses that distinction beside the SLA start the policy names. This topic teaches the clocks. The day's packet still names the client's start.

Lineage matters because a figure without a version cannot be rerun. Extract version 14 is a different measurement from extract version 15 after a scanner clock repair. An FDE needs a trail a later engineer can follow: source, version, clock, grain, as-of, and the query that produced the number.

The harm of a wrong store is operational. A truck is promised an eighteen-minute wait while the live terminal still holds a longer queue. A claims desk pays twice because a replay was treated as a new notice. A patient-access desk quotes a wait from a mart whose start column nobody can name.

Later families depend on the same habit. A tool call fetches a live fact. A query starts when the fact is already in a table. Retrieval starts when the fact is a document that can change. The first design sentence remains: name the decision, the system of record, and the harm of a wrong answer.

## 3. Learning objectives

By the end of this topic you should be able to do the following work on a client you have not yet seen.

1. Name a system of record, and keep dashboards, slides, caches, marts, and conversation memory in their places.
2. Choose a live system or a warehouse according to whether the question is current state or a closed window.
3. Name event time, processing time, ingestion time, and extract time before trusting a figure.
4. Explain lag, retries, clock skew, and late arrivals.
5. Declare grain, and trace every figure to a source, version, clock, grain, and as-of time.
6. Keep a published figure as a claim until the system of record and the named clock agree.
7. Separate replay, correction, and late arrival.
8. Record document versions, and write a lineage note a later engineer can rerun.
9. Refuse a dashboard as warehouse, a warehouse as live current state, and a named clock as measurement before the owner agrees.
10. Transfer the method to a later client.

## 4. Prerequisites

Read [T07 — SQL and messy enterprise data](T07-sql-messy-data.md) before this topic. T07 is the floor. You should already be able to open an unfamiliar table, name the grain of a row, handle missing values, join on a stable key, and write a query whose result you can defend. This topic then asks a prior question: which table, which system, which clock, and which version should the query have used.

You should also already be able to separate a claim, a request, and a fact, and to mark every number as said, counted, or measured. Those frames live on the lecture [frameworks](<../Lecture Notes/frameworks.md>) page. A said number is copied from a leader, a vendor, or a slide. A counted number is a count you made from a file you hold. A measured number is a recomputation you can defend from a named file, a named clock, and a named version.

Useful neighbours, each with its own topic:

- [T04](T04-outcome-metrics.md) for a metric that names numerator, denominator, window, clock, and source.
- [T16](T16-baselines-measurement.md) for the rival a heavier method has to beat.
- [T20](T20-data-quality-pipelines.md) for the contract that says which fields a consumer may trust.
- [T40](T40-events-idempotency.md) for replay, inbox keys, and at-least-once delivery.
- [T41](T41-legacy-feeds.md) for nightly files, missed nights, and hospital message shapes.

Healthcare language stays operational. A clinician assigns urgency. Emergency wording is handed to a human. An assistant leaves triage, diagnosis, and care advice to clinicians. Course laws stay fictional. Real public institutions, when mentioned at all, are background and never legal advice.

## 5. Mental model

Hold seven objects, and keep them separate.

**The fact.** A fact is a business sentence that can be true or false at a named time: this truck crossed the inbound gate; this vessel is alongside; this claim file is held for an adjuster. The slide sentence and the model's paraphrase are later objects.

**The system of record.** One system may hold that fact and change it. Other systems may copy, display, or compute from it. A **reference table** can help a join and still fail to own the fact. Travel minutes or a holiday calendar can be authoritative for their own purpose and remain a different store from the live wait.

**The live system.** The live system accepts writes as work happens. It answers "what is true now," subject to lag, incomplete visits, and authorization. A live read is a tool call when the fact lives there.

**The warehouse.** The warehouse gets data out. It holds history, conformed keys, and snapshots. It is often right for last quarter and wrong for a truck still in the queue. It can be honest and still be hours behind.

**The mart and the dashboard.** A mart is a prepared table for one business process. A dashboard displays a mart, a cache, or a live query. A mart can be the system the chart reads. Name it, and add the operational register when the two disagree.

**The clock.** Four clocks are enough vocabulary for field work.

| Clock | Meaning |
| --- | --- |
| Event time | When the business fact happened |
| Ingestion time | When a consumer, engine, or collector received the notice |
| Processing time | When a row was written, a message was forwarded, or a figure was computed |
| Extract time | When a warehouse or mart snapshot was taken |

A fifth start appears when a policy names an SLA clock. That start is a policy fact. It may coincide with event time. It may name a different event. The policy names it.

**The lineage trail.** Every reused figure carries a trail: source system, source object, source version or extract identifier, transform or query version, clock, grain, inclusion rule, as-of time, and the person or job that produced it. If a rule in force participated, the trail also names the document identifier and version.

```
Business fact (event time)
        |
        v
Live system of record  --writes-->  operational row
        |                                |
        | copy / feed / nightly file     | live read (tool)
        v                                v
Warehouse extract (extract time)     Current operational answer
        |
        v
Mart (grain, clock, transform version)
        |
        v
Dashboard / slide / assistant reply   <-- display, still a claim until traced
```

Two disagreements are ordinary. The live system and the warehouse disagree because the warehouse has yet to load this morning's writes, or because a late event arrived after extract time. The mart and the live system disagree because the mart used a different start column, grain, or inclusion rule. Honest engineering names both pictures. Averaging them produces a third number nobody can rebuild.

A **civil day** is a further conversion. A timestamp becomes a civil day after zone, calendar, and cut-off are known. Course language also uses **zone** for the three places a system can run. Those are different objects. A UTC timestamp is a civil day only after the published civil-time zone converts it. T19 names the clock. The client's calendar still has to be read.

## 6. Decision rules

Use these rules in the order written. For each rule: do the named action, refuse the cheap substitute, and name the evidence that would change the decision.

**Name the fact before you name the store.** "Median minutes from inbound gate scan to outbound gate scan, for visits that completed yesterday, in the port's published zone" is a fact-shaped sentence. "Median truck wait" is incomplete.

**Name the system of record for that fact.** Ask which system may create the fact, which system may correct it, and which published contract says so.

**Ask whether the question is live or historical.** A live question reads the live system, or a documented replica whose lag is named. A historical question may read the warehouse after the extract version and the clock are named.

**Name the clock before you trust the figure.** Write event time, processing time, ingestion time, or extract time beside the number. An unnamed start column leaves the figure as a claim. A policy SLA start wins over a convenient export column.

**Declare the grain.** A median of completed visits is a different grain from a median of hour buckets. A count of people is a different grain from a count of rows.

**Trace the figure to a source and a version.** Record source system, source version, transform or query version, as-of time, and inclusion rule. A figure that cannot be rerun from that trail stays a claim.

**Keep a published figure as a claim until the system of record agrees.** Naming the clock is necessary. Agreement with the system of record is the later sentence that lets the figure become a measurement.

**Read the live system when the operational answer can still change.** Open visits, holds, current queue depth, and "is this vessel alongside" belong to the live store.

**Read the warehouse when the window is closed and the trail is intact.** Last quarter's dwell and a board pack that must be rerun belong to a versioned extract. The warehouse still names its clock.

**Treat a replay as a delivery fact.** A second delivery of the same event identity leaves the business store unchanged. A later sequence is a correction. A late arrival has an event time earlier than its processing time.

**Record the document version when a rule participated.** Identifier and version go on the file. An in-flight piece of work keeps the version it started on, unless the client's own rule says otherwise.

**Put every stored copy on the map.** Logs, traces, caches, mart extracts, backups, and vendor telemetry are copies. Name the copy, and leave it labelled as a copy.

**Fetch a live fact before stating it.** The reply matches the tool result. A remembered count from an earlier turn is a stale working view.

**Write what would change the decision.** A live interface, a source rebuild, a correction, a different policy start, or an accepted warehouse lag can reopen the choice.

## 7. Foundations at working depth

This section is the working knowledge a practitioner needs before sitting with a client who quotes a tile. Public sources are summarized.

### 7.1 System of record, system of engagement, and copies

A **system of engagement** is the screen, portal, or assistant through which a person acts. A trucker app that shows a wait is a system of engagement. The terminal operating system that recorded the gate scans is the system of record for those scans.

| Object | Job | What it can answer | Limit a later reader must keep |
| --- | --- | --- | --- |
| Live operational system | Hold and change the fact | Current state, subject to its lag | A closed historical window, unless history is retained |
| Warehouse | Analytic history and conformed keys | Closed windows, trends, reruns | Current state, unless lag is named and accepted |
| Mart | One process, prepared for reporting | The chart's own question, after clock and grain are named | A different start, grain, or live queue |
| Dashboard | Display | What leaders currently see | Whether the number is measured |
| Cache | Speed | A recent read, if invalidation is honest | Authority after the origin changed |
| Slide or board pack | Communication | What was said | The fact itself |
| Conversation memory | Working view of a session | What this turn already fetched | A later status, after the store moved |

A cache is a performance store. Freshness is a clock property. RFC 9111 is the HTTP form of that distinction. The circular in force remains the store for hours. On a model-serving path, the **model register** is the system of record for what may be served. An alias or an unapproved hash is a different object.

### 7.2 Warehouse versus live system

Kimball's split remains the teaching source. Operational systems capture transactions as the business runs. Warehouses collect, conform, and present those transactions for analysis. The live system is close to event time, with its own processing delay. The warehouse is close to extract time, with a further transform delay.

Use the live system when the question is current state, the fact can still change, a person is about to act, a tool must fetch the fact before an assistant may state it, or the warehouse extract is older than the client's named tolerance.

Use the warehouse when the window is closed, the question needs history the live system keeps poorly, the board pack must be rerun from a frozen extract, the live system cannot bear analytic load, or the grain is a conformed historical grain the mart already declared.

Name the lag. A warehouse that loads at 02:00 can be right for yesterday and wrong for 09:00 operations. A "real-time warehouse" is still a copy. Ask the lag, the late-arrival rule, and the correction rule. A live replica is honest when replication lag is named and writes still go to the owner.

Nightly files are a warehouse-shaped cousin. A full picture file often means last complete file wins. A delta file is a different contract. A missed night leaves yesterday's picture. T41 carries feed depth. T19's rule: name whether the picture is live, last complete file, or a mart, and name the clock.

### 7.3 Event time versus processing time

Apache Beam defines event time as the timestamp on the data element, and processing time as the clock on the system processing the element. The lag is real. Events need not appear in generation order. Akidau's *Streaming 101* states the same two domains. In a real pipeline the skew is non-zero and variable. Shared resource limits, distributed-system contention, and the data's own disorder all move the skew. A port scanner that buffers overnight, a hospital interface that retries after a reconnect, and a clerk who types yesterday's paper this morning are field pictures of that skew.

If the question is when events occurred, windowing solely by observation time places some event-time facts in the wrong bucket. Event-time windows then face a completeness problem: how long to wait for late data.

A **watermark** is a progress mark in event time. Beam describes it as a global notion of input completeness. A perfect watermark needs perfect knowledge of the input. A heuristic watermark is an estimate. Late data is a first-class case. An FDE asks whether yesterday's wait figure was closed before late gate scans arrived.

Four field consequences follow. A wait that starts at "row created" is a processing-time start. A wait that starts at "gate scanned" is an event-time start. Arrival order, sequence order, and file order can disagree; name both reads. A retry updates an attempt timestamp; the original event time stays. Clock skew on the producing device produces event times that later need correction, and the original row, the correction, and the repair ticket belong on the lineage trail.

Ingestion time sits between event time and processing time. Extract time sits later still. A mart snapshot at 06:10 cannot contain a 07:40 correction. Name the clock that the figure actually used.

### 7.4 Grain, inclusion, and open cases

Kimball's grain page is the public statement: declaring the grain is the pivotal step; the grain establishes exactly what a single fact-table row represents; different grains belong in different tables.

A wait is a duration from a start and an end. The start can be inbound scan, queue ticket issued, first offered slot, booking, or a convenient extract column. Open cases belong beside a median of completed cases. Inclusion rules are part of grain: completed visits only; trucks only; one terminal or all terminals. A count of rows is a grain error when one person, truck, or vessel can produce many rows.

### 7.5 Lineage: source, version, and rebuild

W3C PROV defines provenance as information about entities, activities, and people involved in producing a piece of data. An FDE lineage note is a field form of that idea.

A usable trail names the figure, the said/counted/measured kind, the source system and object, the source version, the transform version, the clock, the grain, the inclusion rule, the as-of time, any document version, the producer, and the rebuild path.

Version is the part teams skip. A table name is a location. Extract `gate_visits_2026-12-14_v14` is a version. Transform `wait_mart_2026.11.3` is a version. A live API response needs an as-of time and, where offered, a resource version. A document in force needs identifier and version.

Slowly changing dimensions version attributes. Type 1 overwrites. Type 2 adds a new row and keeps history. Late-arriving facts can belong to yesterday and arrive after yesterday's extract closed. The honest warehouse reopens the window, records a late-arrival bucket, or states that yesterday excluded late facts. A silent tile change without a version bump breaks the trail.

Every figure traces to a source and version. That sentence is the lineage rule of this topic.

### 7.6 Replay, correction, late arrival, and dual pictures

A **replay** is a second delivery of a notice the store has already applied. The event identity is the same. The business store stays unchanged. A replay creates no new event time. T40 carries the inbox design.

A **correction** is a later sequence about the same business object. The gate time is restamped after a scanner repair. The original event time may change because the producer corrected the fact. The processing time of the correction is a new processing time.

A **late arrival** is a notice whose event time is earlier than the processing window currently open. Yesterday's scan arrives this morning. A figure closed on processing time will have missed it. A figure closed on event time needs a late-arrival rule.

A **dual picture** is two honest reads that disagree. Live queue depth now, and yesterday's completed-visit median, may both be true. A dashboard that prints one number labelled "wait" has collapsed two pictures.

Most operational streams deliver at least once. The consumer records a stable identity and the business write together.

### 7.7 Civil time, calendars, and policy starts

A timestamp is an instant. A civil day is a local date after zone, calendar, and cut-off are known. IANA zone names carry offset and daylight-saving history. ISO 8601 gives a Gregorian representation. A Hijri date is converted before any sort against a Gregorian date. The official Umm al-Qura site is public background. Course laws stay fictional. The client's named calendar governs.

An SLA clock has a start the policy names. Event time, processing time, and that SLA start are three clocks. A due date computed from processing time, when the policy named event time, is a service harm even when the arithmetic is tidy. Week 1 Day 03 looks up this topic because intake clocks fail in this way. The day's packet still holds the client's start, weekend, holidays, and counting rule.

### 7.8 Tool results, working views, and documents in force

When a fact lives in a live system, a tool fetches it. The model proposes. The application executes. A number in the reply matches the tool result. Session memory is a working view. A compacted summary of a queue count leaves the store in place as the owner.

When a fact is a document that can change, retrieve and cite the document in force. Status, dates, site, and version decide authority. A draft is a proposal. Recency is a poor substitute for status. The retrieve records identifier and version.

A tool result and a warehouse extract can both be true and still answer different questions. The tool answers the live store now. The extract answers a versioned historical read. The lineage note says which one the figure used.

### 7.9 Said, counted, measured, and the audit question

A **said** number is the tile, the slide, the vendor percent, the director's sentence. A **counted** number is a count from a held file or a live query you ran, still labelled with store, clock, grain, and version. A **measured** number is a recomputation you can defend, on a named split or a named closed window, with the trail intact.

An auditor, a later engineer, and a sceptical operations lead will ask the same questions. Which system held the rows. Which version. Which clock. Which grain. Which inclusion rule. Which as-of time. Which document version. If those answers are missing, the figure is unfinished.

## 8. Worked example on a parallel case

The parallel case is **Qasr Port Authority**, an invented port. Qasr runs two container terminals, a truck gate complex, and a public waiting-time dashboard. The facts below are invented for Qasr.

### 8.1 The estate Qasr actually runs

**QuayTOS** is the live terminal operating system and the system of record for gate scans, yard moves, and vessel berth-on and berth-off. Scanners stamp event time. QuayTOS writes processing time when the row commits.

**BerthBook** holds planned berth windows. The interface note names QuayTOS as owner of physical alongside, and BerthBook as owner of the planned window.

**PortLedger** is the warehouse. It loads QuayTOS after 02:00. Yesterday's load is `gate_visits_2026-12-14_v14`.

**WaitMart** is the mart the dashboard reads. Transform `wait_mart_2026.11.3` computes a median of completed truck visits. Its start column is `scan_loaded_at`, the processing time at which PortLedger loaded the inbound scan.

**HarborBoard** is the public dashboard. On 15 December 2026 the wall tile reads **median truck wait, 18 minutes**, with no clock, grain, extract version, or as-of time.

Qasr's published civil-time zone is `Asia/Riyadh`. That sentence is a domain fact about this invented port.

### 8.2 The morning disagreement

The operations director asks whether HarborBoard can be trusted. Truckers have begun to treat 18 minutes as a promise. The gate supervisor says the live queue is worse than the tile. The warehouse analyst says PortLedger is "the source of truth for reporting."

The FDE writes two fact-shaped questions. First: median minutes from inbound gate scan to outbound gate scan, for truck visits that completed on 14 December 2026, in `Asia/Riyadh`. Second, live: how many trucks are inside the terminal now, with an inbound scan and no outbound scan. HarborBoard has printed one number and labelled it "wait."

### 8.3 Name the stores

| Fact | System of record | Copies and displays |
| --- | --- | --- |
| Inbound and outbound gate scans | QuayTOS | PortLedger extract, WaitMart, HarborBoard |
| Physical vessel alongside | QuayTOS | BerthBook planned window, HarborBoard vessel tile |
| Planned berth window | BerthBook | HarborBoard |
| Yesterday's completed-visit median, as reported | WaitMart, after trail | HarborBoard tile |
| Current trucks inside | QuayTOS live read | A cached tile, if one exists |

The warehouse analyst's sentence is marked as a claim. PortLedger can be the reporting store after version, clock, and grain are named. PortLedger is a copy of QuayTOS.

### 8.4 Name the clocks on one visit

Truck `T-8841` produces four timestamps.

| Clock | Value | Meaning |
| --- | --- | --- |
| Event time, inbound | 14 December 2026, 06:51 `Asia/Riyadh` | Scanner stamp of the inbound crossing, after a later correction |
| Processing time, inbound | 14 December 2026, 07:04 `Asia/Riyadh` | QuayTOS commit of the inbound row |
| Extract time | 15 December 2026, 02:18 `Asia/Riyadh` | PortLedger load `gate_visits_2026-12-14_v14` |
| Mart compute time | 15 December 2026, 06:10 `Asia/Riyadh` | WaitMart transform `wait_mart_2026.11.3` |

The original inbound stamp had been 07:02. A scanner repair produced a later-sequence correction. Event time moved to 06:51. Extract `v14` contains 06:51. A cache that still held 07:02 is stale.

WaitMart's `scan_loaded_at` is a processing-time start. For `T-8841` that value is 02:18 on 15 December, because the warehouse loads overnight. The tile never said which duration it printed.

### 8.5 Recompute on the named clock and grain

Identifying plate strings stay in the client's store. The note records counts and medians only.

Live QuayTOS at 08:40 `Asia/Riyadh` on 15 December 2026: 41 trucks have an inbound scan and no outbound scan.

PortLedger extract `v14`, event-time start and end, grain one completed truck visit, trucks only, open visits counted beside the median: 27 minutes among 612 completed visits. Open visits at extract close: 19, a different as-of from the 08:40 live count.

WaitMart `wait_mart_2026.11.3`, start `scan_loaded_at`: 18 minutes. That 18 is the tile, now counted from the mart, and still the wrong clock for the trucker's question. The three figures answer three questions.

### 8.6 Trace every figure to a source and version

| Figure | Value | Source and version | Clock and grain | Rebuild |
| --- | --- | --- | --- | --- |
| A, HarborBoard tile | 18 min | WaitMart `wait_mart_2026.11.3` on extract `v14` | Processing time, `scan_loaded_at`; completed truck visit; as-of 15 Dec 2026 06:10 | Rerun that transform on `v14` |
| B, event-time wait | 27 min | PortLedger extract `v14`, copied from QuayTOS | Event time, inbound to outbound scan; 19 open visits beside the median; as-of 02:18 | Same query on `v14` |
| C, trucks inside | 41 | QuayTOS live read | As-of 15 Dec 2026 08:40; truck currently inside | Same live query, new as-of |

A later reader who reruns Figure C tomorrow and expects 41 has misunderstood a live figure.

Vessel `MV North Quay` shows as alongside on HarborBoard. QuayTOS holds berth-on event time 02:14 and processing time 02:41. BerthBook holds a planned window that ended at 01:30. The public tile is labelled as planned or as physical, according to the owner of the fact the tile claims to show.

### 8.7 Replay, correction, and a late scan

At 09:12 a partner retries the inbound notice for `T-8841` with the same event identity. QuayTOS already holds the visit. The retry is a replay. The live count stays 41.

At 11:26 the scanner repair wrote the correction that moved inbound event time from 07:02 to 06:51. Extract `v14` includes it. If a later extract `v15` reloads the day, Figure B is rerun on `v15`. HarborBoard may keep showing 18 until WaitMart is rebuilt. The FDE records that the tile's transform still points at `v14` and at the processing-time start.

At 08:55 a buffered scanner uploads an inbound scan whose event time is 14 December 23:41. Processing time is 15 December 08:55. The scan is a late arrival. Extract `v14` closed at 02:18 and omits it. Figure B stays a figure about extract `v14`. A restated yesterday requires a new extract version and a new trail.

### 8.8 What the worked example refused

The 18-minute tile stayed a labelled mart figure. HarborBoard stayed a display of WaitMart. PortLedger stayed a historical copy for the live queue question. Planned berth windows stayed apart from physical alongside. A replay stayed a delivery fact. Yesterday stayed unrestated until a new extract version existed. Every reused figure carried a source and a version.

If Qasr later publishes a live wait API whose lag operations accept, Figure C can move to that API, and the trail will name the API version. If the port's service policy names inbound event time as the official wait start, Figure B becomes the candidate official figure, still after inclusion rules and open cases are published.

## 9. Judgment under client constraints

**Authority.** A director can prefer the tile. The interface note can name QuayTOS as owner of gate scans. A document in force beats a wish. Two disagreeing documents stay as two accounts until someone with authority settles them.

**Operations.** Promising 18 minutes while the live queue is worse is a service harm. The public sentence names clock, grain, and as-of, or the tile comes down. A live count of trucks inside is a different question from yesterday's median.

**Load and time.** Use the warehouse for closed windows, and a documented live read with named lag and authorization for current state. A board pack that must be rerun needs a frozen extract version.

**Privacy and residency.** Plate, driver, and cargo identifiers stay in the allowed zone. Identifying rows stay in the client's store. Logs and mart extracts sit on the residency map. On a health-cluster client, patient identifiers stay in the private zone.

**Lag and politics.** Invent no lag tolerance the client has left unpublished. Write that waiting improved only when a measurement on a named clock and version supports the sentence.

**Clinical analogue.** A wait figure can affect staffing. Clinical urgency stays with a clinician. Emergency wording is handed to a human. A status reply still matches the system of record.

Judgment on this topic is the willingness to leave three numbers where a sponsor asked for one, each with a store, a clock, a grain, a source, and a version.

## 10. Where this appears in an FDE engagement

This section describes the engagement pattern. The course rehearsal remains a pointer. Its files, clocks, and figures stay in the day's packets.

**Arrival and discovery.** Interviews produce sentences about waits, queues, and "the system." Watching the work shows which screen staff actually trust. A slide in the arrival pack is a claim.

**Measurement.** Leaders' numbers arrive. Each figure is marked said, counted, or measured. Each problem row names a system of record. If a mart and an operational register disagree, both are named. A wait chart that names a start column has named a clock. Whether that clock is the business clock is a second question.

**Thin-slice intake.** Event time, processing time, and the SLA start the policy names sit side by side. The path records the document version in force. A replay leaves one business object. Week 1 Day 03 looks up this topic for that habit. Due dates stay in that day's packet.

**Live integration.** Feeds arrive from the systems that own the facts. A dashboard clock can disagree with the warehouse. A mart read is labelled with clock and grain. Subscriptions to owners come before any use of a tile. Week 2 Day 02 looks up this topic for that habit. Owners, figures, and columns stay in that day's packet.

**Assistants and tools.** A status question is a tool call against the system of record. A remembered count is a working view. A citation mark is support when the in-force document and version are named.

**Evaluation and incidents.** An evaluation that scores a fluent status sentence without reading the store has graded prose. Traces, tool results, and the operational row hold what happened. A CPU board is a different store.

**Handover.** After the FDE leaves, the client holds the lineage notes, the named owners, and the runbook that says which store to read when the tile and the live screen disagree.

On a later client the nouns change. The stores change. The habit stays.

## 11. Failure modes

- **The tile as owner.** A dashboard wait is copied as a measured fact. Clock, grain, source, and version stay unnamed.
- **The warehouse as live.** A nightly extract answers "what is true now."
- **The live system as the board pack.** An unbounded analytic query runs against the operational store.
- **The convenient column.** Processing time stands in for event time.
- **The unnamed grain.** Hour-bucket medians are compared with visit medians. Row counts are reported as person counts.
- **The missing version.** The note says "the warehouse" or "the latest extract."
- **The silent restatement.** Yesterday's tile changes with no new version.
- **The replay as a new fact.** A second delivery creates a second visit or wait.
- **The correction as a replay.** A later sequence is ignored because the object identifier was already seen.
- **The late arrival as today's event.** Event time is overwritten with processing time.
- **The cache as origin.** A cache is treated as authority after the live store changed.
- **The planned window as physical state.** A schedule is quoted as if the vessel were already alongside.
- **The fluent status.** An assistant restates a remembered count. The tool is left uncalled.
- **The mixed owners.** Related facts from two systems receive one owner, or none.
- **The identifying trail.** Plate strings, national identifiers, or patient rows enter a shared document or prompt.
- **The author-only handover.** Only the builder can rerun the figure.

These failures are generic. They describe weak store-and-clock work on any estate.

## 12. Field checklist

- The fact is a business sentence, with start, end, population, and zone.
- The system of record is named from a contract, registry, or interface note.
- Live, warehouse, mart, dashboard, cache, and slide are labelled.
- The question is live or historical, and the store matches.
- The clock the figure used is named.
- Grain, inclusion, and open cases are declared.
- Every reused figure traces to source, version, transform, clock, grain, and as-of.
- A published figure stays a claim until the owner and the named clock agree.
- Replay, correction, and late arrival stay separate.
- A participating document is recorded by identifier and version.
- Civil day, where needed, has zone, calendar, and cut-off from client documents.
- A live fact is fetched before it is stated.
- Stored copies sit on the residency map. Identifying rows stay out of shared prompts.
- A later engineer can rerun the lineage note. Reopeners have owners.

If any line is unanswered, the figure is unfinished.

## 13. Artifact or evidence

The learner should be able to produce a **lineage note**: a one-page record of the stores, clocks, and versions behind the figures an engagement will reuse.

The note names each fact, the system of record, copies, and displays. It marks each question live or historical. It names clock, grain, inclusion, open cases, source version, transform version, and said/counted/measured kind. It records replay, correction, late-arrival, document version, stored copies, reopeners, and owners.

A dashboard stays a display. A warehouse extract stays a historical copy for a live question. A named clock stays short of measurement until the owner agrees. A figure without source and version cannot be rerun.

A later reader can tell which store to query, which version to load, which clock to use, and which wall number is still a claim.

A second, smaller piece of evidence is a **clock card** for one operational event: event time, ingestion time, processing time, extract time, and any policy start, each with the system that wrote it.

## 14. Course lookup

Open this topic when a morning needs systems of record, clocks, or lineage. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. Lab answers stay in the day's packet.

| Day | Why this topic is on the map |
| --- | --- |
| [Week 1 Day 03](<../Lecture Notes/Week 01/Day 03.md>) | Intake keeps event time, processing time, and the SLA start the policy names as separate clocks. The path records the document version in force. A replay leaves one business object. Due dates, calendars, and start events stay in that day's packet. |
| [Week 2 Day 02](<../Lecture Notes/Week 02/Day 02.md>) | Live feeds have owners. A mart can be useful and still be the wrong clock. Grain is named beside the clock. A wait figure stays a claim until the system of record agrees. Owners, figures, and columns stay in that day's packet. |

Week 1 Day 02 first named the system of record beside approach choice. Later days reuse the habit: a tool result for a live fact, a register for a served model, a circular in force for hours, a nightly file whose missed night leaves yesterday's picture. Return here when the question is which store holds the fact, which clock the figure used, and which source and version a later reader needs.

## 15. Review, transfer, and further reading

### Review questions

1. What is a system of record, and why is a slide a display?
2. Which questions belong to a live operational system, and which belong to a warehouse?
3. How do event time and processing time differ, and why does the skew between them vary?
4. What jobs do ingestion time and extract time do beside those two clocks?
5. Why must a wait chart name its start column and its grain?
6. Why do open cases belong beside a median of completed cases?
7. What fields belong on a lineage trail if a later reader is to rebuild a figure?
8. How does a replay differ from a correction, and how does a late arrival differ from both?
9. Why does naming the clock leave a published figure as a claim until the system of record agrees?
10. Why must a live fact be fetched before an assistant states it?
11. On the Qasr port, why were 18 minutes, 27 minutes, and 41 trucks three different figures?
12. What would a later reader need in order to rerun Qasr's 27-minute figure next month?

### Transfer prompt

Take a dashboard, warehouse extract, or live operations screen in your own organization. Write one page naming the fact, the system of record, whether the question is live or historical, the clock the screen uses, the clock the business question needs, the grain, and the source and version a later reader would load. Name one replay, correction, or late arrival that would change the number. Keep identifying rows, secrets, and hostnames out of any shared prompt. Leave the official figure unwritten until the store and the clock agree.

### Further reading

- Apache Beam programming guide: https://beam.apache.org/documentation/programming-guide/
- Tyler Akidau, *Streaming 101*: https://www.oreilly.com/radar/the-world-beyond-batch-streaming-101/
- Tyler Akidau, *Streaming 102*: https://www.oreilly.com/radar/the-world-beyond-batch-streaming-102/
- Apache Flink, timely stream processing: https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/
- Kimball Group, grain: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/
- Kimball dimensional modeling techniques: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/
- W3C PROV overview: https://www.w3.org/TR/prov-overview/
- RFC 9111: https://www.rfc-editor.org/info/rfc9111/
- Standard Webhooks: https://www.standardwebhooks.com/
- CloudEvents: https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md
- ISO 8601: https://www.iso.org/iso-8601-date-and-time-format.html
- IANA Time Zone Database: https://www.iana.org/time-zones
- Lecture [frameworks](<../Lecture Notes/frameworks.md>)
- [T07](T07-sql-messy-data.md), [T20](T20-data-quality-pipelines.md), [T40](T40-events-idempotency.md), [T41](T41-legacy-feeds.md)

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Name the store, the clock, the grain, the source, and the version before you trust a figure.
2. **System of record.** The system that holds the fact. Slide, tile, cache, and memory are other objects.
3. **Warehouse versus live system.** Current state reads the live owner. Closed windows may read a versioned extract. Name the lag.
4. **Four clocks.** Event, ingestion, processing, extract. A policy SLA start is a fifth named start.
5. **Event time versus processing time.** The two clocks diverge. Late data is ordinary. A watermark is a completeness mark.
6. **Grain.** Declare what one row and one median represent. Count open cases beside a completed-case median.
7. **Lineage.** Every figure traces to a source and version, plus transform, clock, grain, and as-of.
8. **Replay, correction, late arrival.** Same identity: unchanged store. Later sequence: correction. Earlier event time, later processing: late arrival.
9. **Qasr tile.** 18 minutes on a processing-time mart. 27 minutes on event-time extract `v14`. 41 trucks live. Three questions.
10. **Claim until agreement.** Naming the clock is necessary. The system of record still has to agree.
11. **Tool result.** A live fact is fetched. The reply matches the store. Memory is a working view.
12. **Field bar.** Checklist and lineage note. Handover means a later engineer can rerun the figure.
13. **Course lookup.** Week 1 Day 03 clocks and in-force versions. Week 2 Day 02 owners, marts, and grain. Packets hold the day's answers.
14. **Transfer.** Same method, new nouns. The stores will change. The trail still has to exist.
