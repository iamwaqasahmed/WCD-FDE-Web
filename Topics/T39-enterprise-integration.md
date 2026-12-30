# T39 — Enterprise APIs and system integration

This topic is about **connecting to the systems the client actually runs**. The decision it trains is: build, configure, extend, or change the process with no new software; and how to diagnose a failure that sits on a system boundary.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Integration** is making two systems exchange a fact without losing identity, clock, or meaning. A **system boundary** is the place where one system's owner, clock, contract, and failure mode meet another's. The forward deployed engineer stands on that boundary. The client rarely has one clean API. The estate is a mix of a modern HTTP service, a vendor product with a configuration screen, a nightly file, a message queue, a database view a previous team was allowed to read, and a clerk who still types a status from a printout.

The decision this topic trains has four parts.

1. **What to do.** Name the system of record for each fact that must cross. Name the interface, the owner, the clock, and the contract. Prefer configure or extend when a product the client already runs can do the job. Build a connector only when the boundary requires it. Change the process, with no new software, when the fact can travel by a clerk's existing step and the harm of delay is acceptable. Write the promise the interface can confirm, and write the promise it cannot.
2. **What to refuse.** A live capability the interface cannot confirm. A demo that assumes one clean REST API. A connector built because building feels like engineering. A silent drop of a field the downstream desk still uses. A diagnosis that guesses about "the API" without a trace, a contract, or a named owner.
3. **What evidence would change the decision.** A published live interface the file-only picture omitted. A product feature the vendor already ships. A residency or network rule that closes an inbound port. A procurement owner who holds the vendor API. A trace that shows the failure on the far side of the boundary.
4. **What weak work looks like.** A slide that says "integrated" because a laptop called a mock. A live inspection slot promised from a nightly file. A field renamed in the connector and never mapped back. A failure ticket that names no correlation identifier and no side of the boundary.

[T08](T08-http-api-contracts.md) is the HTTP and contract floor. [T19](T19-systems-of-record.md) is the store, clock, and lineage floor. [T40](T40-events-idempotency.md) takes arrival patterns and apply-once further. [T41](T41-legacy-feeds.md) takes sector and legacy feeds further. This topic is the integration decision those floors serve: which path to take, and how to stand on the boundary when something fails.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client, owns a production outcome, and leaves something the client can run. Bloomberry's analysis of public FDE postings, updated January 2026, placed integrating systems and APIs among the top listed responsibilities. Treat those percentages as a snapshot. The operational fact remains: a proof that assumes a clean REST API dies on the first nightly file, the first vendor-owned endpoint, and the first IT rule that forbids a new inbound port.

The deployment gap here is the distance between a notebook that returned a dictionary and a path that can survive the client's estate. The estate has owners who did not attend the kickoff. It has clocks that disagree. It has a vendor who changes a field without asking the FDE. It has a procurement contract that names who may call the API. It has a night operator who will be the first person to see a failed drop.

Clients will offer shortcuts. A sponsor will say the systems "already talk." A vendor will offer a connector whose mapping is a black box. A previous contractor will leave a script that reads a table the current owner no longer allows. An assistant, if built carelessly, will quote a status the live interface never confirmed.

The harm is operational. A permit applicant is told an inspection is booked when the inspections system will not see the request until tomorrow's file. A claims desk opens a second case because two interfaces wrote the same fact. A factory catalog shows a part as in stock because a cache outlived the warehouse extract. Diagnosis that cannot name the boundary wastes the night.

Later topics reuse this decision. Events need an identity and a clock. Identity needs a token the interface will accept. Hybrid environments decide which zone the connector may run in. Testing grades the store and the contract. Handover leaves the integration note with a named owner.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define integration as exchange of a fact across a boundary without losing identity, clock, or meaning.
2. Map systems of record, copies, and interfaces for one operational fact.
3. Choose build, configure, extend, or no new software, and write the reason.
4. Separate request/response, webhook, poll, and file drop as arrival patterns, and match the promise to the pattern.
5. Read an interface for owner, clock, contract, authentication, pagination, rate limit, and failure mode.
6. Apply a tolerant reader: ignore unknown ordinary fields, fail on a missing required fact.
7. Diagnose a boundary failure with traces, contracts, and owners.
8. Write an integration note a later reader can follow.

## 4. Prerequisites

Read these topics first.

- [T08 HTTP, REST, JSON, and API contracts](T08-http-api-contracts.md). Integration often sits on an HTTP contract. Status, pagination, rate limits, retries, unknown fields, and generated clients are assumed here.
- [T19 Systems of record, clocks, and lineage](T19-systems-of-record.md). A fact that crosses a boundary still has one owner. Event time, processing time, and extract time stay named.
- [T10 Linux, networking, and the customer environment](T10-linux-networking.md). A connector that cannot reach the far side is a network fact before it is an application fact. Inbound ports, proxies, and name resolution belong on the map.

Useful neighbors: [T11](T11-cloud-containers-cicd.md), [T40](T40-events-idempotency.md), [T41](T41-legacy-feeds.md), [T42](T42-identity-sso.md), [T43](T43-hybrid-environments.md), [T49](T49-observability.md). You should already be able to separate a claim from a fact, name a system of record, and read a published contract.

## 5. Mental model

Hold five objects in mind, and keep them separate.

The **system of record** holds the fact. A status API may be the owner of permit status. An inspections system may be the owner of whether an inspector visited. A warehouse extract may be a delayed copy. The connector is a carrier. The carrier does not become the owner because it is convenient to query.

The **interface** is the published way a fact leaves or enters a system: an HTTP operation, a webhook, a poll, a file drop, a queue, a database view, or a human step. Each interface has a **contract**: fields, credentials, clocks, errors, and limits. An unpublished table read is an interface without a contract. Treat it as a claim until the owner confirms it.

The **clock** is when the fact is true for the question being asked. A live status read answers "what is true now, as this system holds it." A nightly file answers "what was true when the extract ran." A webhook answers "the producer says this happened, at this event time, and we received it at this ingestion time." Mixing those clocks produces a fluent lie.

The **owner** is the person or team who can change the contract, grant the credential, open the path, and accept a failed drop. An interface without an owner is a future incident. The FDE names the owner on the map before writing the connector.

The **failure mode** is how this interface fails, and what the consumer does next. A timeout on a read may be retried. A timeout on a write is an uncertain write. A missing file at 02:10 is a missed night. A 429 is a wait. A 403 is a permission. A field that vanished is a contract break. Diagnosis starts by naming which of those happened, on which side of the boundary.

A useful picture is a customs desk between two warehouses. Each warehouse has a ledger. The desk does not rewrite either ledger. It checks the papers, stamps the time, and refuses a crate whose papers name a different crate. The FDE is that desk. The papers are the contract. The stamp is the clock. The crate identifier is the identity of the fact.

The path runs in order. Name the fact. Name the system of record. Name the interface and the owner. Name the clock. Read the contract. Choose build, configure, extend, or no new software. Write the promise the interface can confirm. Instrument the boundary so a later failure can be placed. Leave the integration note.

## 6. Decision rules

**Name the system of record before naming the connector.** A dashboard, a cache, and a conversation memory are copies. The connector reads or writes the owner, or it names the copy and the lag.

**Prefer configure or extend when the product already does the job.** A vendor workflow, a built-in webhook, or a supported export is often the smaller path. Building a second path beside a product the client already pays for creates two owners of the same fact.

**Build a connector only when the boundary requires it.** A connector is justified when no product path carries the fact, when the client's rule forbids the product path, or when the fact must be transformed through an anti-corruption layer the product cannot express. Write that justification.

**Change the process with no new software when the harm of delay is acceptable and a clerk already has a step.** A thin slice that emails a queue to the inspections desk can be the honest first path. Automating a lie is worse than a queued human step.

**Match the promise to the interface clock.** A live API can support a live confirmation, subject to the contract. A nightly file can support a queued update and a next-morning confirmation. A poll can support a confirmation after the next successful poll. Write the lag the operation can tolerate.

**Do not promise a live capability the interface cannot confirm.** If inspections arrive only as a nightly file, the assistant may say the request is queued for the next drop. It may not say the slot is booked.

**Diagnose with traces and contracts.** A correlation identifier, a request identifier, a file name, a checksum, and the contract version belong on the incident. A guess about "the API" is not a diagnosis.

**Keep an anti-corruption layer at the boundary.** Translate the far system's model into the local model. Do not leak the far system's field names into every screen. Do not silently rename a field and lose the map.

**Apply the tolerant reader on ordinary fields, and fail closed on a required fact.** Unknown additive fields may be ignored. A missing required identifier, status, or clock stops the write.

**Name the credential and the network path.** A connector that works on the FDE laptop and fails in the client network is unfinished. [T42](T42-identity-sso.md) carries person versus service identity. [T43](T43-hybrid-environments.md) carries zone and egress.

What would change the decision: a live interface the owner now publishes; a product feature that removes the need to build; a network rule that closes the planned path; a vendor who will not grant a credential; a trace that places the fault on the far side.

## 7. Foundations at working depth

### 7.1 Integration styles and the cost of coupling

Hohpe and Woolf, *Enterprise Integration Patterns*, remain the public catalog for how systems exchange messages. The useful teaching for an FDE is the coupling each style creates. A **file transfer** couples the two sides on a shared drop location, a naming rule, and a clock. A **shared database** couples them on a schema neither side fully owns. **Remote procedure invocation** couples them on a live call and a shared availability window. **Messaging** couples them on a channel, a message identity, and a consumer that can survive delay. See the catalog at https://www.enterpriseintegrationpatterns.com/.

Point-to-point integration is honest when two systems must exchange one fact. It becomes expensive when every new system needs a private wire to every existing system. A hub, an integration platform, or a message bus can reduce the number of wires. It also creates a new owner, a new failure domain, and a new place where meaning can be lost. The FDE asks whether the client already runs such a hub, who owns it, and whether this engagement is allowed to add a spoke.

A **canonical data model** is a shared vocabulary used on the bus. It helps when many systems must speak. It harms when the canonical model is designed in a workshop and never mapped back to each system's actual fields. An **anti-corruption layer** is the opposite discipline at one boundary: keep the far model outside, translate at the edge, and keep the local model stable. Fowler's writing on bounded contexts is the public source for that split. The FDE uses the smaller of the two that the estate can keep.

### 7.2 Build, configure, extend, or no new software

**Configure** means using a product the client already runs, through its supported settings: a webhook URL, a field map, a scheduled export, a role grant. The product owner and the vendor remain on the path. The FDE writes the settings, the owner, and the test that shows the fact crossed.

**Extend** means adding a supported plugin, script, or custom field inside the product's extension points. Extension is still the product's contract. An unsupported database write into a vendor schema is a hidden build, and it breaks on the next upgrade.

**Build** means writing a connector, a small service, or a job the client will operate. Build is justified when configure and extend cannot carry the fact. Build creates a new artifact, a new identity, a new secret, a new runbook, and a new owner. [T63](T63-handover.md) will later ask whether that owner can run it.

**No new software** means changing the sequence of human work, the form, or the queue so the fact travels without a new program. This is a legitimate integration decision. It is the right first slice when the live interface does not exist and the operation can wait until morning.

The weak engineer treats build as the professional default. The stronger engineer writes the four options, strikes the ones the estate cannot support, and keeps the smallest path that can confirm the fact.

### 7.3 Arrival patterns and the promise they can keep

**Request/response** is a live call. The caller asks. The service answers. This pattern can confirm a live fact when the service is the system of record and the call succeeded under the contract. It fails when the far side is down, slow, or rate-limited. Timeouts, retries, and circuit breaking belong on this path. [T50](T50-reliability-failover.md) carries degradation.

**Webhook** is a push. The producer calls the consumer when something happens. The consumer must authenticate the producer, accept a duplicate, and answer quickly. [T40](T40-events-idempotency.md) carries signature checks and apply-once. A webhook can support near-live updates when the producer is reliable and the consumer is reachable. IT may forbid the inbound port the webhook needs.

**Poll** is a repeated ask. The consumer asks for changes since a cursor, a timestamp, or a sequence. Polling works when the producer cannot push and the consumer can tolerate the poll interval. The promise is "confirmed after the next successful poll," plus the producer's own lag. A poll that uses processing time as if it were event time will skip or double facts when clocks skew.

**File drop** is a batch. A file lands on a share, a bucket, or an SFTP folder. The consumer checks arrival, name, checksum, and schema, then applies the rows. The promise is queued until the drop is applied. A missed night leaves yesterday's picture. A partial file is a failed drop, not a partial truth, unless the contract names a restart rule.

Some estates mix patterns. A live status API and a nightly inspections file can sit on one desk. The integration note writes two promises, not one blended sentence.

### 7.4 Contracts, credentials, and consumer rules

An HTTP interface is read as [T08](T08-http-api-contracts.md) already taught: version in force, operations, security scheme, pagination, rate limit, errors, required fields. Generate the client from the current spec. Leave generated code unedited. Ignore unknown ordinary fields. Fail when a required current field is missing.

A file interface has a contract too: folder, name pattern, encoding, delimiter, header row, required columns, checksum file, arrival window, and the rule for a late or duplicate file. A file without a checksum can still be applied. The note then records that integrity is a claim.

A queue interface has a contract: topic or queue name, message identity, schema, acknowledgement rule, retry, and dead letter. Acknowledgement before the business write is a lost-message risk. Acknowledgement after the write, with an idempotent consumer, is the usual honest path.

Credentials are part of the contract. A person token, a service token, and a vendor API key are different grants. A service identity that can read a feed must not become a person's session. Secrets live in the environment or a secret store. They stay out of the image, the repository, the query string, and the log. [T11](T11-cloud-containers-cicd.md) and [T42](T42-identity-sso.md) carry that practice.

Rate limits and pagination are integration facts. A planning job that walks a catalog must honor the budget. A first page is a partial fact. A connector that treats HTTP 200 as proof the business fact is true has skipped the body.

### 7.5 Mapping, identity, and meaning

A field map is a table: far name, local name, type, required or optional, clock, and transform. A transform that changes meaning is a decision, not a convenience. Truncating a timestamp to a date can move a fact across a civil-day boundary. Mapping a vendor status code onto a local status requires the vendor's code list in force.

Identity must survive the crossing. A permit number, a claim identifier, a part code, and a person key are the handles later systems will join on. [T21](T21-identity-resolution.md) carries matching when identifiers disagree. The integration note records which identifier is authoritative on each side, and what happens when the far side sends a blank.

Meaning also includes units, enumerations, and nulls. A missing value, an empty string, and a sentinel such as `N/A` are three facts. A connector that turns all three into null has destroyed evidence. A connector that invents a default for a missing required fact has written a lie.

Bilingual estates add a further map. An issued Arabic status label and an English display label may both be required. The system of record may store a code. The interface may send the code, the label, or both. Citation and display use the issued label. Search may use a normalized copy. [T25](T25-documents-bilingual.md) carries documents. The integration note still records which field is the code and which field is the label.

### 7.6 Versioning, overlap, and silent change

Interfaces change. An additive field is usually safe for a tolerant reader. A removed field, a renamed field, a changed type, and a changed meaning are breaking. Pin the version in the note. When the owner publishes a sunset, run the overlap window the owner names, or migrate before the sunset.

Vendors sometimes change a file layout without a version bump. The consumer detects that change by schema check, not by hope. A row count that suddenly halves, a new column in the header, and a date format that flipped from day-month to month-day are contract events. Fail the drop. Alert the owner. Leave yesterday's applied picture labelled with its clock.

A generated client rebuilt from the new spec is the HTTP form of the same discipline. A hand-typed field the spec removed is a future outage.

### 7.7 Diagnosis across a boundary

A boundary failure has a side. The local service may have sent a legal request and received a timeout. The far service may have applied the write and failed to answer. The network may have dropped the packet. The file may have landed with a bad checksum. The credential may have expired. The clock on the far host may have jumped.

Place the failure with evidence.

1. **Correlation.** Carry a request identifier or correlation identifier on every hop. Log it on both sides when the owners allow. A ticket without that identifier starts as a search.
2. **Contract.** Compare the request and the response, or the file and the schema, with the version in force. A 422 with a stable error code is a contract fact.
3. **Clock.** Record send time, receive time, and the far system's event time when present. A "missing" update may be a lag the promise already named.
4. **Owner.** Ask the far owner for their log of the same identifier. The FDE does not invent the far system's state.
5. **Replay versus new fact.** A second delivery of the same identity is a replay. A later sequence is a correction. [T40](T40-events-idempotency.md) and [T19](T19-systems-of-record.md) carry that split.

Distributed tracing, as OpenTelemetry describes it, is the production form of correlation: a trace identifier crosses process boundaries so a later reader can see the hops. https://opentelemetry.io/docs/concepts/signals/traces/. A client who cannot yet run a tracer still needs the identifier in the logs.

A circuit breaker stops calling a failing partner instead of waiting out every timeout. Degrade means saying what still works. If the inspections file is late, live permit status may still be readable. The operator message names both facts.

### 7.8 Environments, promotion, and the mock

A mock is evidence about the mock. A sandbox is evidence about the sandbox. Production is evidence about production. The integration note names which environment was called, which credential was used, and which contract version that environment published.

Promotion of a connector follows the same rule as promotion of any service: the artifact that was tested is the artifact that runs. Config and secrets attach at runtime. A connector that hard-codes the sandbox URL will call the sandbox from production, or fail to start. [T11](T11-cloud-containers-cicd.md) carries packaging. [T48](T48-deployment-release.md) carries release.

Some clients have no sandbox. The FDE then uses a recorded fixture, a read-only production credential if the owner grants one, and a written limit on writes. A write test against production without an owner grant is a refused act.

### 7.9 Security and untrusted input at the boundary

Every payload that crosses a boundary is untrusted input. A JSON body, a CSV cell, a webhook, a file name, and a vendor error sentence can carry unexpected content. Validate against the contract. Do not execute a field. Do not interpolate a field into a query or a shell. Do not render a field as HTML without encoding. [T53](T53-ai-security.md) carries prompt injection when a retrieved or tool-returned field later enters a model. The integration layer still treats the field as data.

Least privilege applies to the connector identity. A read of permit status does not need a grant to delete permits. A file-drop identity needs write on the drop folder and read on the archive, not administrator on the share.

Inbound webhooks need authentication of the producer. An open URL that accepts any POST is an invitation to write false facts. Signature checks belong to [T40](T40-events-idempotency.md). The integration decision is to refuse an unsigned inbound path.

## 8. Worked example on a parallel case

The invented municipal permit desk of **Qasr District** runs two systems. The **permit register** is a modern service. It publishes a status API: given a permit number, it returns status, site, applicant display name, and last-updated event time. The contract is an OpenAPI file, version 3, with a service credential and a rate budget. The **inspections system** is older. It does not publish a live booking API. Each night it drops a CSV of inspection outcomes to a folder the IT office owns. The file contract names the columns, a checksum sidecar, and an arrival window that ends at 02:30 local time.

Steering asks for "live permit tracking, including inspection slots." A weak design draws one box labelled Integrations and promises a live slot. A second weak design builds a scraper against the inspections clerk's screen because the screen looks live.

The FDE maps the facts first.

| Fact | System of record | Interface | Clock | Owner |
| --- | --- | --- | --- | --- |
| Permit status | Permit register | Status API v3 | Last-updated event time on the row | Register product owner |
| Inspection outcome | Inspections system | Nightly CSV plus checksum | File extract time, and inspection event time on the row | Inspections supervisor, IT for the folder |
| Inspection slot booked | Inspections system | None live | Unknown until the file or a clerk confirmation | Inspections supervisor |

The decision is mixed, and the note says so.

Permit status is a **configure** path if the register already allows a read-only integration client. The FDE requests that client, stores the secret in the client's secret store, generates a reader from the OpenAPI file, and writes the tolerant-reader tests: an additive field succeeds; a missing `status` fails.

Inspection outcomes are a **build** of a small consumer, because no product the desk runs already applies that CSV into the permit timeline. The consumer waits for the file and the checksum, checks the schema, applies each row once by inspection identifier, and records received-at. A missed 02:30 window raises a named alert. Yesterday's outcomes stay labelled with yesterday's extract time.

Inspection slot booking is **no new software** for the first slice. The desk clerk submits the request on the inspections system's own form. The assistant may say the request is queued with the inspections desk. It may not say the slot is booked. A live booking promise waits for a live interface the inspections owner publishes.

IT forbids a new inbound port. A vendor webhook from a third-party inspector app is therefore closed. The note records the closed path and the evidence that would reopen it: a written network grant, or a poll the vendor can support outbound from the client network.

Diagnosis is rehearsed before go-live. A status read that times out carries a correlation identifier. The register owner can search that identifier. A CSV whose checksum fails is not applied. The inspections supervisor receives the file name and the checksum mismatch. A row whose permit number is blank fails that row and continues only if the file contract allows a quarantine file. The note names that rule.

The integration note that leaves the room has systems, contracts, clocks, owners, the build/configure/extend/no-new-software decision, refused promises, the closed inbound path, and the diagnosis identifiers. Steering can still want "all live." The FDE sequences the change: live status now, queued inspection outcomes after the first successful night, live slots only after a live interface exists.

## 9. Judgment under client constraints

IT may forbid a new inbound port, a new outbound host, or a new service account. The design uses the allowed path. A poll from inside the client network may be allowed when a webhook is not. A file drop on an existing share may be allowed when a new bucket is not. The FDE writes the constraint as a fact and redesigns. Arguing the constraint in the connector code wastes the week.

Procurement may own the vendor API. The credential, the rate budget, and the right to call production may sit in a contract the technical owner cannot waive. The FDE names that dependency as a gate. A demo against a public vendor sandbox is a claim about the sandbox.

The far owner may refuse to change a field the local desk wants. The anti-corruption layer then translates, or the local screen shows the far value as the far value. Inventing a local field the far system does not hold creates a second system of record.

A sponsor may ask the FDE to read a production table "because the API is slow." An unpublished table read is a refused path until the owner confirms the grant, the clock, and the upgrade risk. Speed is a poor reason to couple to a schema the vendor will migrate.

Security may require that applicant names never leave the allowed zone. The connector then runs in that zone, and logs redact the name. [T43](T43-hybrid-environments.md) carries the residency map. The integration note still lists the field.

When evidence is missing, close the path in public. Say what still works. A live status read can ship while slot booking stays queued. A partial honest system is a professional outcome. A blended promise is not.

## 10. Where this appears in an FDE engagement

Integration appears after the thin slice, when real systems arrive, and again at handover. Discovery names the systems people actually use, including the spreadsheet and the night file. Scoping writes which interfaces are in, and which live promises are out. The first connector is often a read. Writes wait for identity, idempotency, and an owner who will accept a failed write.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha interfaces, fields, counts, or measurements. When a course morning needs this idea, open the course map. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab.

On a later real-client project the nouns change. The duties stay: name the system of record, name the interface clock, choose the smallest path, refuse a live promise the interface cannot confirm, and leave a note a later owner can run.

Handover is unfinished while the connector's owner, secret path, missed-file alert, and contract version live only in the FDE's memory.

## 11. Failure modes

**Assuming one clean API.** The estate has a file, a queue, and a vendor screen. The design that speaks only REST misses the fact the desk actually uses.

**Promising live data from a nightly file.** The applicant hears "booked." The inspections system will not see the row until the drop. Trust fails in the morning.

**No owner on the boundary.** The file fails. Nobody is named. The FDE becomes the unofficial owner after leaving.

**Silent field drops.** A column the clerk uses is omitted from the map. The screen looks clean. The desk returns to the old spreadsheet.

**Connector as second system of record.** Local status is edited in the connector store and never written back. Two truths appear.

**Unpublished table read.** The vendor upgrade renames the column. The connector fails, or worse, reads the wrong column.

**Mock treated as production.** The sandbox accepted a write the production contract refuses. Go-live fails on the first real credential.

**Retry of an uncertain write.** A timeout on a booking POST is retried without an idempotency key. Two slots are consumed. [T40](T40-events-idempotency.md) carries the apply-once rule.

**Guess diagnosis.** The ticket says "API down." No identifier, no contract version, no side of the boundary. The night is spent in chat.

**Secret in the connector image.** The image is copied to a laptop. The credential leaves with it.

**Inbound path with no producer authentication.** Any caller can post a false status.

**Canonical model designed and never mapped.** The bus carries a field no source system can populate. Consumers invent defaults.

**Clock blend.** File extract time is displayed as "live as of now." The operator acts on yesterday.

**Build beside a product that already configures the path.** Two integrations drift. The vendor-supported path is the one the client can renew.

## 12. Field checklist

1. Name each fact that must cross, and the system of record for that fact.
2. Name each interface: API, webhook, poll, file, queue, view, or human step.
3. Name the owner who can change the contract, grant the credential, and accept a failure.
4. Name the clock the promise will use: live read, poll lag, or extract time.
5. Collect the contract in force: spec, file layout, schema, error list, rate budget.
6. Write the build, configure, extend, or no-new-software decision, with the reason.
7. Record the credential kind: person, service, or vendor key. Keep secrets out of the image and the log.
8. Record the network path IT allows. Close any path that needs a forbidden port.
9. Write the field map, including identifiers, units, nulls, and bilingual labels where needed.
10. Apply the tolerant reader. Test an additive unknown field and a missing required fact.
11. Write the retry rule. Writes retry only with an idempotency guarantee the contract names.
12. Carry a correlation identifier, file name, or message identity on every hop.
13. Name the missed-night, timeout, 429, 403, and schema-break behaviors.
14. Separate mock, sandbox, and production evidence.
15. Write refused promises in the same note as the promises the interface can confirm.
16. Leave the integration note where a later owner can regenerate the client after the next contract change.

If any line is unanswered, the integration is unfinished.

## 13. Artifact or evidence

The learner should produce an **integration note**: a record a later engineer can follow without interviewing the author.

The note names each fact, system of record, copy, and display. It names each interface, contract version, owner, credential kind, network path, and clock. It records the build/configure/extend/no-new-software decision. It records the field map and the consumer rules. It records retry, idempotency, and failure behaviors. It records refused promises and closed paths, with the evidence that would reopen them. It records the diagnosis identifiers.

A successful laptop call is incomplete without the owner, the clock, and the refused promise. A generated client is incomplete without the two consumer tests. A sentence that cannot be pointed at a spec, a file contract, a log, or an owner confirmation stays marked as a claim.

A second, smaller piece of evidence is a **boundary card** for one interface: far system, local system, fact, identity field, clock, owner, failure mode, and what still works when this interface is down.

## 14. Course lookup

Open this topic when a morning uses system boundaries, connectors, vendor APIs, file drops beside live services, or a diagnosis that sits between two owners.

The [course map](course-map.md) places neighboring integration topics on **Week 2 Day 01** and **Week 2 Day 02**, beside [T08](T08-http-api-contracts.md), [T40](T40-events-idempotency.md), [T41](T41-legacy-feeds.md), and [T42](T42-identity-sso.md). **Week 4 Day 05** returns to connections at handover, beside [T41](T41-legacy-feeds.md) and [T63](T63-handover.md). Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that day's answers in the day's files.

Return here when the question is which path to take, which promise the interface can confirm, and which side of the boundary failed.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which four parts does that decision have?
2. Why is the connector a carrier, and why does the system of record stay the owner of the fact?
3. When should the FDE configure or extend, and when is a build justified?
4. When is no new software the honest integration path?
5. Which promise can a live status API support, and which promise can a nightly file support?
6. What belongs on a field map besides far name and local name?
7. State the two consumer rules for ordinary fields and required facts.
8. Why is an unpublished production table read a refused path until the owner confirms it?
9. Which evidence places a boundary failure on one side or the other?
10. Why must a timeout on a write be treated as uncertain?
11. What does IT's refusal of a new inbound port do to a webhook design?
12. What belongs in an integration note a later owner can run?
13. On the Qasr permit desk, why were live status, queued inspection outcomes, and refused live slots three different decisions?
14. What evidence would reopen a live inspection-slot promise?

### Transfer prompt

Choose a real desk you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal. Keep Al-Waha names off the page. Map two systems that desk depends on and the fact that must cross. Name the system of record, the interface, the clock, and the owner. Write the build/configure/extend/no-new-software decision. Write one promise the interface can confirm and one promise you would refuse. If you cannot point at a contract or an owner, mark the missing sentence as a claim.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Hohpe and Woolf, *Enterprise Integration Patterns*. Catalog: https://www.enterpriseintegrationpatterns.com/
- Fowler, Tolerant Reader: https://martinfowler.com/bliki/TolerantReader.html
- Fowler, Bounded Context: https://martinfowler.com/bliki/BoundedContext.html
- OpenAPI: https://spec.openapis.org/oas/latest.html
- RFC 9110 HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110.html
- OpenTelemetry traces: https://opentelemetry.io/docs/concepts/signals/traces/
- Google SRE, handling overload and retries: https://sre.google/sre-book/handling-overload/
- Course anchors: [T08](T08-http-api-contracts.md), [T19](T19-systems-of-record.md), [T40](T40-events-idempotency.md), [T41](T41-legacy-feeds.md), [T42](T42-identity-sso.md), [T43](T43-hybrid-environments.md)

Vendor connector catalogs and iPaaS feature lists date quickly. Confirm them against the client's estate and the contract in force.

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Build, configure, extend, or no new software. Match the promise to the interface.
2. **Five objects.** System of record, interface, clock, owner, failure mode.
3. **The connector is a carrier.** The owner of the fact stays the system of record.
4. **Four paths.** Configure first when the product can do the job. Build only when the boundary requires it.
5. **Arrival patterns.** Request/response, webhook, poll, file drop. Each keeps a different promise.
6. **Consumer rules.** Ignore unknown ordinary fields. Fail on a missing required fact.
7. **Diagnose the boundary.** Correlation identifier, contract version, clock, owner.
8. **Qasr permit desk.** Live status. Queued inspection file. No live slot promise.
9. **Constraints.** Forbidden inbound port. Procurement-owned vendor API. Close the path in public.
10. **Failure.** Live promise from a nightly file. Silent field drop. Guess diagnosis.
11. **Artifact.** Integration note and boundary card.
12. **Neighbors.** T08, T19, T40, T41, T42.
13. **Course lookup.** Week 2 connections. Week 4 Day 05 handover.
14. **Transfer.** Two systems at work. One fact that must cross.
