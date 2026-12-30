# T08 — HTTP, REST, JSON, and API contracts

This topic is about **the published agreement between a caller and a service**. The decision it trains is: which contract is in force, which call the contract allows, which failure the caller must treat as final, and what evidence would change that decision.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

An **API**, or application programming interface, is a named way for one program to ask another program for work. On the web that ask usually travels as **HTTP**, the Hypertext Transfer Protocol. The caller sends a request. The service returns a response. **REST**, Representational State Transfer, is a style for organizing those requests around resources. **JSON**, JavaScript Object Notation, is the usual text format for the bodies those requests carry. An **API contract** is the published agreement that says which requests are legal, which credentials they need, which fields a body may contain, which errors the service will return, and how a caller should behave when the service is busy or the network fails.

The decision this topic trains is operational. When a client system offers an HTTP interface, the forward deployed engineer decides whether the current published contract can support the next piece of work. That decision has four parts.

1. **What to do.** Read the contract in force. Call only listed operations. Present the named credential. Page collections as the contract describes. Honor rate limits. Retry only when the method and the failure make a second attempt safe. Parse errors as the contract shapes them. Generate a client from the current spec. Ignore unknown ordinary fields. Fail when a required current field is missing.
2. **What to refuse.** A call against yesterday's field list. A write retried as if it were a read. A credential in a query string or a log. A generated class that crashes on an additive field the spec allows. A default invented to hide a missing required field. A mock response treated as a live contract.
3. **What evidence would change the decision.** A newer spec. An owner notice. A live response that matches current required fields. A `Retry-After` wait. A stable error code. A successful read of an additive unknown field, and a failed read of a missing required field.
4. **What weak work looks like.** A hand-written client that encodes last week's memory. HTTP 200 treated as proof the business fact is true. A retry loop that doubles a reservation. A page that displays a retired field because the old screen looked familiar.

HTTP is the wire. REST arranges resources on that wire. JSON is one representation. The contract is the object the engineer sits with.

## 2. Why an FDE needs it

A forward deployed engineer embeds with one client and connects a proof to the systems that client already runs. Those systems speak HTTP. They publish OpenAPI files, identity notes, rate-limit pages, and error catalogs. They change overnight. They refuse unsigned callers. They return a window of rows and a cursor. They answer 429 when a planning job is too eager.

A scored proof against a stand-in is a useful slice. The next step asks that proof to live beside a real interface. The deployment gap here is the distance between a notebook function that returned a dictionary and a client that can survive a published contract: authentication, authorization, pagination, limits, retries, errors, versions, unknown fields, and generated code.

The FDE also talks to the people who own those interfaces. A catalog owner or identity office will cite status codes, required fields, and token audiences. Separating a 401 from a 403, a missing field from a null, or a 429 from a 503 decides whether the next action is to sign in, to ask for a permission, to wait, to regenerate the client, or to escalate.

Later integration reuses this floor. Feeds, webhooks, identity services, and operator tools sit on HTTP contracts even when the payload is a health-record resource, a CSV drop, or an event envelope. [T39](T39-enterprise-integration.md), [T40](T40-events-idempotency.md), [T41](T41-legacy-feeds.md), and [T42](T42-identity-sso.md) carry those neighbouring topics. This topic is the HTTP and contract layer they assume.

Treat the published contract as a fact, a teammate's memory as a claim, and a sponsor's wish that the portal stay up tonight as a request. A live response is evidence about the service that answered. A mock response is evidence about the mock.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Read an HTTP request and response and name the method, target, headers, body, status, and representation.
2. Distinguish a safe method from an idempotent method, and use that distinction when deciding whether a retry is allowed.
3. Separate authentication from authorization on an API call, and refuse a call whose credential the contract does not accept.
4. Consume a paginated collection without inventing a total the service did not return.
5. Honor a rate limit, including HTTP 429 and `Retry-After`, and refuse a retry storm.
6. Write a retry policy that retries transient failures on safe or idempotent calls, and that retries a write only with an idempotency key or an equivalent guarantee.
7. Parse an error contract, including a problem-details body, and keep a stable error code separate from a human sentence.
8. Read an OpenAPI description as the machine contract: paths, operations, parameters, schemas, required fields, and security schemes.
9. Classify a contract change as additive or breaking, and pin, migrate, or run two versions for a named window.
10. Ignore unknown ordinary fields, and fail when a required field the current contract names is missing or malformed.
11. Generate a client from the current spec, leave generated code unedited, and test the two consumer rules after generation.
12. Produce a contract note a later reader can follow.

## 4. Prerequisites

This topic assumes [T06 — Production Python](T06-production-python.md). You should be able to write a small Python program that calls a function, handles an exception, reads configuration from the environment, and keeps a secret out of source control. HTTP clients here are described as behavior. Language syntax stays with T06.

Helpful neighbours: [T05](T05-terminal-git.md) for reading an unfamiliar spec and repository, [T07](T07-sql-messy-data.md) for treating a live system as the holder of a fact, and [T10](T10-linux-networking.md) for TLS, DNS, and the path a request takes.

Course words keep their course meanings. A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. A **system of record** holds the fact. An **in-force** document is the rule today. A **zone** is a place a system can run. **Idempotency** means doing the same logical operation twice has the same effect as doing it once.

This topic teaches the HTTP face of authentication: which credential a call presents, which status a missing or insufficient credential produces, and why a decoded token stays untrusted until it has been validated. Sessions and SSO belong with T42.

## 5. Mental model

Hold eight pictures.

**A request and a response.** The caller names a method, a target, headers, and sometimes a body. The service returns a status, headers, and sometimes a body. The status is the first sentence. The body is the representation or the error.

**The contract beside the implementation.** The implementation is the running service. The contract is OpenAPI, a human notice, an error catalog, a rate-limit page, and an identity note. When they disagree, keep both accounts until the owner settles them.

**Two questions on every protected call.** Authentication asks who is presenting proof. Authorization asks whether that party may perform this action on this resource. A valid token can still be refused.

**A collection as a window.** Pagination is the contract for walking the window: offset and limit, or a cursor the service issued. The caller follows the contract.

**A budget.** A rate limit is a published budget of calls. HTTP 429 means the budget is spent for now. `Retry-After` is the wait instruction.

**A retry as a decision.** A retry is a second request. It is safe when a second copy cannot create a second business effect, or when the contract supplies an idempotency key. A timeout is uncertainty. Uncertainty on a write is a reason to look up the result or retry with the same key.

**An error as a contract.** A 4xx or 5xx status is incomplete without the body the contract promised. A problem-details object, a stable `code`, and a correlation identifier are facts an operator can use.

**A tolerant reader with a hard floor.** Take the fields you need and ignore unknown ordinary fields. If a required current field is missing or malformed, fail the read. Tolerance without that floor invents records. Strictness without tolerance crashes on an additive change.

A generated client encodes the current spec. It can still be a brittle reader. Authorization, pagination loops, rate-limit handling, and retry policy remain application work.

## 6. Decision rules

**Read the contract in force before you write or regenerate a client.** The current OpenAPI file, the owner's notice, the identity note, and the error catalog are facts. Last week's field list is a claim.

**Call only operations the current contract lists.** An omitted operation is unpublished. Yesterday's wrapper stays off the live path.

**Present the credential the security scheme names.** Put bearer tokens and API keys in headers. Leave secrets out of query strings, source files, and logs. A 401 means authentication failed. A 403 means the caller was understood and still refused.

**Validate a token before you trust a claim.** Check issuer, signature, audience, and expiry. Decoding reveals claims. Validation makes those claims usable.

**Authorize on the server for every request.** Deny by default. A hidden button is a user-interface choice.

**Page the way the contract describes.** Follow `next` links or cursors until the collection is finished. Treat a missing total as unknown.

**Honor the rate limit.** On 429, wait for `Retry-After` when present. Back off. Cap attempts.

**Retry transient failures on safe or idempotent methods.** GET, HEAD, PUT, and DELETE are the usual idempotent methods. Retry a POST only with an idempotency key the contract accepts, or after a lookup that shows the first attempt did not land.

**Set timeouts.** A timeout is a failed attempt and weak evidence that the service did nothing.

**Parse the error contract.** Branch on status and stable code. Show a readable sentence. Keep tokens and stack traces out of that sentence.

**Treat JSON types as written.** `null` is a value. Absence is a different fact. `"12"` is a different value from `12`.

**Ignore unknown ordinary fields.** Store a new field only with a use and a residency rule.

**Fail when a required current field is missing or malformed.** Invent no successful-looking default.

**Generate from the current spec.** Leave generated code unedited. After generation, test two payloads: an additive unknown field succeeds; a missing required field fails.

**Pin a version the owner still supports.** On a breaking change, migrate or run a named overlap window.

**What would change the decision.** A newer in-force spec. A live payload with the required fields. A published overlap window. A raised rate budget. An identity note that names a credential the client can present.

## 7. Foundations at working depth

This section is the working knowledge a practitioner needs before sitting with a client's interface owner. Public standards are summarized. Commands stay with the engagement lab.

### HTTP: request, response, and status

HTTP is a request-response protocol. RFC 9110, HTTP Semantics, describes methods, status codes, fields, and representations. A request has a method, a target URI, headers, and an optional body. A response has a status, headers, and an optional body.

The method names the action: GET, POST, PUT, PATCH, DELETE, HEAD. The target names the resource. Headers carry `Authorization`, `Content-Type`, `Accept`, `Idempotency-Key`, `Retry-After`, `ETag`, and `If-Match`, among others the contract may require. The body carries a representation, often JSON.

HTTPS is HTTP over TLS. TLS protects bytes in transit. The caller still presents the contract's credential. Path and certificate problems belong with T10.

Status families: 2xx succeeded in HTTP terms; 3xx redirects; 4xx asks the caller to inspect the request, credential, or permission; 5xx means the service failed a request that may have been valid. A 200 with a body that omits a required field is an HTTP success and a contract failure.

| Status | Usual meaning on an API |
| --- | --- |
| 200 / 201 / 204 | Success with a body, a created resource, or no body. |
| 400 / 422 | Malformed request, or a body that parsed and failed validation. |
| 401 / 403 | Authentication failed, or the caller is understood and refused. |
| 404 / 409 / 412 | Absent or hidden resource, state conflict, or failed precondition. |
| 429 | Rate limit exceeded. RFC 6585. |
| 500 / 502 / 503 / 504 | Service failure, bad gateway, unavailable, or gateway timeout. |

A client that retries every 4xx will retry a 403. A client that discards every 5xx will discard a 503 that asked for a later attempt.

### Methods, safety, and idempotency

RFC 9110 distinguishes **safe** methods from **idempotent** methods. GET and HEAD are the usual safe methods: they retrieve. PUT, DELETE, GET, and HEAD are the usual idempotent methods: sending them more than once has the same intended effect as sending them once. POST is neither safe nor idempotent by default. PATCH is not guaranteed idempotent.

A GET that timed out may be retried. A PUT that replaces a resource with the same body may be retried. A POST that creates a reservation may have succeeded even though the caller saw a timeout. A second POST can create a second reservation.

Course **idempotency** is the business property: doing the same logical operation twice changes nothing. A POST becomes safe to retry when the contract accepts an idempotency key and the service records that key. Stripe's public documentation is a cited example: the same key on a retry returns the original result. An IETF draft has described an `Idempotency-Key` header. The specific contract must name the header. Invent none.

Conditional requests support safe updates. An `ETag` validates a representation. `If-Match` asks the service to change the resource only if it is still the version the caller read. A 412 means the resource moved. The caller re-reads.

### REST as a resource style

REST, as Roy Fielding described it, identifies resources by URI, transfers representations, uses a uniform interface, and keeps requests stateless. An FDE reads the published resources as they are. A resource is a business noun: a part, a claim, a permit, a reservation. Collections list members. Query parameters filter, sort, and page. A caller that invents `pageSize=5000` against a cap of 100 will be refused or truncated.

Statelessness means each request carries what the service needs to understand it, including the credential. Follow pagination links the contract actually returns.

### JSON as the usual representation

JSON, RFC 8259, has objects, arrays, strings, numbers, `true`, `false`, and `null`. Property order is insignificant. Names should be unique. `Content-Type: application/json` names the representation. UTF-8 is the interchange encoding. A 415 means the service refused the body's media type.

JSON Schema names types, required properties, enumerations, and whether extra properties are allowed. OpenAPI 3.1 follows JSON Schema Draft 2020-12. OpenAPI 3.0 used a subset. Read the `openapi` version before assuming a keyword.

Three JSON facts cause repeated defects. Absence and `null` are different: a missing property was omitted; a present `null` was included as "no value." Types are part of the contract: `12` and `"12"` differ. Extra properties are allowed unless the schema closes the object. OpenAPI 3.0 and JSON Schema Draft 2020-12 both default `additionalProperties` to true. A property may be omitted unless `required` lists it.

A client that treats every unknown name as fatal is stricter than the schema default. A client that treats a missing required field as empty success is looser than the contract.

### Authentication on an API call

**Authentication** verifies who is presenting proof. The party presents an API key, a bearer token, a client certificate, or another named scheme. A 401 should include `WWW-Authenticate`. **Authorization** asks whether that party may perform this action on this resource. A 403 is the usual refusal after authentication. Some services return 404 to hide existence. The contract in force names the status. The client still refuses the action.

**API keys** belong in headers. A key in a query string leaks through logs, referrer headers, and history. Keys usually identify an application. Rotate and scope them.

**Bearer tokens**, RFC 6750, travel as `Authorization: Bearer`. Whoever holds the token can present it. A bearer token is an API credential. A session cookie is a different object.

**OAuth 2.0**, RFC 6749, issues access tokens to resource servers. Client credentials sign a confidential client in with no person present. Authorization code is the user-facing path. RFC 9700 requires PKCE for public clients and forbids the password grant. OAuth 2.1 remains a labelled draft. T42 carries identity depth.

**Mutual TLS** presents a client certificate. The contract names the trust store and the mapped identity.

A **JWT**, RFC 7519, is a compact claims format. Anyone holding it can decode the payload. Validation checks signature, issuer, audience, and expiry. RFC 8725 asks the relying party to choose allowed algorithms and bind keys to the issuer. This topic teaches those defensive checks.

Keep person credentials and service credentials apart. A service token that opens a person session mixes a machine with a human. Tokens, keys, and cookies stay out of logs. A correlation identifier may be logged.

### Pagination

**Pagination** reads a collection in windows. **Offset and limit** (`offset=40&limit=20`) are easy and fragile: an insert can repeat a row, a delete can skip a row, and large offsets become expensive. **Cursor pagination** returns a page and an opaque cursor. The caller sends that cursor for the next page, leaves it undecoded, and invents no next value. RFC 8288 `Link` headers with `rel="next"`, or a JSON `next_cursor`, are common. Stop when the contract says the walk is finished.

Honor the maximum page size. Keep filter and sort stable. Treat a missing `total` as unknown. Persist the cursor if a job must resume. Label a first-page sum as a first-page sum.

### Rate limits

A **rate limit** is a published budget of requests in a window, sometimes with a concurrency cap or daily quota. When the budget is spent, the usual status is 429. `Retry-After`, RFC 9110, names a delay in seconds or an HTTP date. Emerging `RateLimit` headers remain draft practice. 429 and `Retry-After` are the published floor when the contract names them.

Read the limit before a bulk job. Spread calls. On 429, wait at least `Retry-After` when present, otherwise back off. Cap retries. Distinguish 429, this caller's budget, from 503, the service's ability to serve anyone. Immediate parallel retries are a retry storm. If OpenAPI omitted 429, ask the owner and record the answer.

### Retries, timeouts, and backoff

A **timeout** stops waiting. Connect timeout and read timeout are different clocks. A **retry** is a new attempt. Retry transient failures: dropped connections, 502, 503, 504, and 429 after waiting. Leave 400, 401, 403, 404, and 422 unretried with the same request.

Policy: retry only named methods and statuses; exponential backoff; jitter so workers do not wake together; cap attempts and total wait; honor `Retry-After`; log attempt count, status, and correlation identifier without the credential; fail in public after the cap.

The dangerous case is the **uncertain write**. A POST was sent. The connection dropped. A blind retry can duplicate the effect. Honest options: retry with the same idempotency key; look up a client-supplied identifier; or stop for a person to reconcile. T40 carries fuller idempotency design. A 504 means a gateway gave up. Upstream work may still be running. The same rule applies.

### Error contracts

An **error contract** has three layers: status, body, and stable code. **RFC 9457**, Problem Details for HTTP APIs, obsoletes RFC 7807. The usual media type is `application/problem+json`. Members include `type`, `title`, `status`, `detail`, and `instance`. Extensions may add a stable `code` and a correlation identifier. Clients branch on `type` or `code`. People see `title` or `detail` when those sentences are safe to display.

Check status before parsing a success schema. Parse the error media type the contract names. Treat an unexpected error shape as a contract failure. Map 401 to credential repair, 403 to stop, 404 to absent or hidden, 409 to re-read, 422 to a repaired body, 429 to wait, and 503 to wait and escalate if it persists. A 422 that names the missing field lets the caller repair the body.

### OpenAPI as the machine contract

**OpenAPI** describes HTTP APIs: servers, paths, operations, parameters, bodies, responses, schemas, and security schemes. Versions 3.0 and 3.1 are the ones an FDE most often meets. A path such as `/v2/parts/{part_number}` holds operations. `operationId` often becomes a generated method name; renaming it is a client change. `required` lists properties that must be present. Security schemes name bearer, API key, OAuth2, OpenID Connect, or mutual TLS. A generated client that omits the scheme sends unsigned calls.

OpenAPI is necessary and incomplete. Rate budgets, walk rules, idempotency keys, and retirement notices often live beside the file. If documents disagree, keep both accounts until the owner settles them. A stand-in call is evidence about the stand-in.

### Versioning

An API **version** is a named edition of the contract. URI versioning (`/v1`, `/v2`) is visible in logs. Header or media-type versioning keeps URIs stable and is easy to omit. Additive evolution with no version number holds only while every change stays additive and every caller is a tolerant reader.

An **additive** change lets conforming callers continue: a new optional field, parameter, or endpoint. A **breaking** change can make yesterday's conforming caller fail or misread: a removed or renamed field, a type change, a newly required request field, a removed operation, a changed auth scheme, a narrowed enumeration. A minor spec bump that removes a field is still breaking.

Ask for the overlap window and sunset date. Pin the version in configuration. Record the spec file and publication date. An unpinned "latest" client can change without a deployment.

### Unknown fields and the tolerant reader

Martin Fowler named the **Tolerant Reader** in 2011: take the elements you need and ignore the rest. Generated classes often fail this test by forbidding extra properties the schema allowed.

The course floor:

1. Ignore unknown ordinary fields. Store a new field only with a use and a residency rule.
2. Fail when a required current field is missing or malformed. Invent no default.
3. Stop when an unknown field changes meaning and the client cannot process it safely. A dropped "do not use this record" flag hides the instruction.

FHIR publishes the same habit: ignore unknown properties, and stop on unexpected modifiers the client cannot process. This topic states the general JSON form.

Send request fields the current schema names. A retired request field sent "for compatibility" is yesterday's contract.

### Generated clients

A **generated client** is code produced from the current spec. OpenAPI Generator is the public example. After an overnight change, regeneration is the honest starting point. Yesterday's generated client is yesterday's spec.

Generate from the file in force. Leave generated code unedited. Put timeouts, retries, pagination, rate-limit waits, authorization, and domain mapping in wrappers. Take omitted operations off the live path. After generation, test the two consumer payloads. If the generator forbade extra properties, configure the reader to ignore unknown ordinary fields and retest.

Generation leaves authorization, residency, and business tools to the application. Watch quieter generator defects: a nullable field typed as required, a date-time typed as naive local time, a closed enumeration that rejects a newly legal value. Read the types against the schema.

## 8. Worked example on a parallel case

Kestrel Works is an invented factory that builds industrial pumps. The spare-parts catalog is the system of record for part identity and on-hand quantity. The catalog API is `parts-catalog`. The identity service is `kestrel-iam`. Every figure below is invented for Kestrel Works.

### Friday's client

The buyer portal used a hand-written client. It called `GET /v1/parts/{sku_legacy}` and required `sku_legacy`, `description`, and `on_hand`. Planning reserved stock with `POST /v1/reservations` and retried that POST on every timeout. Scanners put a shared API key in a query string. The portal requested `limit=1000` and treated the first response as the full catalog. A dashboard summed that page and labelled the sum "parts below reorder." The team had last read the `/v1` OpenAPI file in March.

### Monday's publication

On Sunday evening the catalog owner published a notice and `parts-catalog-v2.yaml`, OpenAPI 3.1. `/v2` was in force from Monday 06:00. `/v1` remained until Friday 18:00. Consumers had to ignore unknown ordinary fields. `sku_legacy` was retired; `part_number` was the identifier. Optional `bin_location` might appear. Lists used cursor pagination, maximum `limit` 100. Sixty requests per minute produced 429 and `Retry-After`. Errors used `application/problem+json`. `POST /v2/reservations` required `Idempotency-Key`.

The item schema required `part_number`, `description`, and `on_hand`, left `bin_location` optional, and left `additionalProperties` at the default. Security schemes named bearer tokens from `kestrel-iam`. The query-string key was absent from `/v2`. The identity note said the portal presents a person token, planning presents client credentials with `reservations.write`, and a scanner token may read parts and may not reserve.

The plant manager's wish to keep Monday's screens unchanged was a request. The notice, the OpenAPI file, and the identity note were facts.

### Regenerating and testing

The FDE refused a proposal to type `sku_legacy` back into the portal. The current schema no longer listed it. The engineer generated a client from the `/v2` file. Wrappers added timeouts, bearer headers, cursor walking, 429 waits, and problem-details parsing. Generated files stayed unedited.

The first generated model forbade extra properties. A stand-in item that included `bin_location` crashed. The notice and the schema default allowed that field. The team treated the crash as a client defect, configured the reader to ignore unknown ordinary fields, and regenerated.

A payload with the three required fields plus `bin_location` succeeded. The portal used the required fields and left `bin_location` unstored, because it had no use and no residency rule for bin data. A payload that omitted `on_hand` failed. Quantity stayed uninvented. A payload with `on_hand` as `"14"` failed the number type.

### Auth, pages, limits, retries, errors

The portal presented a person token. Planning presented its client-credentials token. A scanner token that posted a reservation received 403 and `code` `insufficient_scope`. A scanner that still sent the query-string key received 401 on `/v2`. The planning token was refused as a buyer sign-in. Validation checked issuer, signature, audience, and expiry. Logs kept a correlation identifier and left the token out.

`GET /v2/parts?limit=100` returned 100 items and `next_cursor`. The portal walked until the cursor was absent, keeping `below_reorder=true` on every page. Friday's dashboard had summed a truncated `/v1` page. Monday's completed walk returned 246 parts below reorder. That 246 is a Kestrel Works fact from that walk. The FDE recorded filter, page size, cursor completion, and timestamp.

The first planning job fired 80 reservation POSTs in a tight loop and retried timeouts immediately. The catalog returned 429 with `Retry-After: 12`. The job ignored the header. The repaired job paced to 60 per minute, waited 12 seconds on 429, retried GET on 503 with backoff and jitter capped at four attempts, and retried a timed-out POST only with the same `Idempotency-Key`. On-hand moved once. A new key on that retry was refused: a new key is a new logical operation. A 404 on a part read stayed unretried.

A reservation above `on_hand` returned 409 with problem details, `code` `insufficient_stock`, and `correlation_id` `c-1842`. The portal branched on the code. The buyer saw that stock was insufficient and that the part page could still be read. A 422 named a missing `quantity`. A 500 HTML page was logged as a contract failure and left unparsed as a part record.

### Version window and the shift

The portal moved to `/v2` on Monday because the generated client and consumer tests were ready. `/v1` stayed available for warehouse tools until Friday. After sunset, a leftover `/v1` script failed. The repair was regeneration from the `/v2` spec.

A buyer signed in and saw `part_number`, description, and on-hand quantity from `parts-catalog`. Successful reservations showed the service identifier. Stock failures showed the 409 sentence. Scanners could read and could not reserve. The dashboard showed 246 after a completed walk. The retired field stayed off the screen.

## 9. Judgment under client constraints

**The owner published on Sunday.** Read the notice, regenerate, retest the two consumer payloads, and replan.

**The sponsor wants the old screen tonight.** Keep the overlap window for callers that still need `/v1`. Move the portal when `/v2` can read a live part. Say what still works.

**A developer wants `sku_legacy` as an alias.** An alias the schema does not list is a second contract. Until the owner publishes it, the identifier is `part_number`.

**A generated client still requires a retired field.** That client is yesterday's spec. Generate from the current file, then test the two consumer rules.

**The client crashes on `bin_location`.** Compilation of Friday's types is weak evidence. Monday's payload is the test.

**The planning job is late, so someone raises concurrency.** Extra workers against 60 per minute produce 429 faster. Pace the job. Honor `Retry-After`. Ask the owner if the budget is too small.

**A timeout tempts a second POST.** Reuse the idempotency key, look up the reservation, or stop. A new key is a new reservation.

**Identity is a pasted header.** Discover the issuer. Validate. Refresh through the identity path. Keep person and service credentials on different paths.

**The first page looks complete.** Walk the cursor. Label an unfinished walk unfinished.

**Two documents disagree.** Keep both accounts until the owner settles them. The sentence that makes Monday easier is a request.

**A stand-in is greener than production.** Repeat the consumer tests in the live environment the contract names, inside the allowed zone.

**Evidence that would change the decision.** A spec that again lists `sku_legacy`. A published alias. A live `/v2` read with the required fields. A written rate-budget increase. An identity note that names a scanner credential the client can present.

## 10. Where this appears in an FDE engagement

This topic appears whenever a proof has to call a system the client already runs.

On arrival, an OpenAPI file and the sentence "the API is stable" arrive together. Treat the sentence as a claim. Ask which version is in force, which credential this environment accepts, how collections page, what the rate budget is, how errors are shaped, and how long the previous version remains.

When a proof connects to a live interface, generated code, consumer tests, timeouts, and a readable failure path belong on the path. A status tool still has to survive the live read.

Sign-in and API credentials meet here. T42 carries sessions and SSO. The contract note still names the scheme each operation requires and the status an unsigned or unauthorized call receives.

Owners publish overnight. Regenerate, retest unknown fields and missing required fields, and take omitted operations off the live path. A write waits when it cannot yet be shown against the current contract.

Dashboards and nightly jobs meet pagination and rate limits. Writes meet the idempotency rule. T40 carries idempotent consumers. The HTTP caller still refuses a blind POST retry.

Handover needs the contract note, the pinned spec, the regeneration path, and the consumer tests. [T63](T63-handover.md) covers handover. This topic supplies the API evidence.

The course rehearsal client is the fictional Al-Waha Health Cluster. This topic leaves that case unsolved. On a morning that publishes a new records spec, open the day's files for the client's names, fields, and identity rules. Use this topic for the method: read the spec in force, generate from it, ignore unknown ordinary fields, fail on a missing required field, present the named credential, and leave unpublished operations off the live path.

Healthcare language stays operational. A clinician assigns urgency. Emergency wording is handed to a human. An assistant leaves triage with a clinician. An HTTP status is a protocol fact.

## 11. Failure modes

These failures appear on factories, insurers, permit desks, ports, and clinic networks.

**The patched field name.** Yesterday's field is typed back into the client. The live service no longer sends it.

**The crash on an unknown field.** An optional additive field is treated as fatal. A generated model that forbids extra properties often causes this.

**The invented default.** A missing required field becomes a blank or a zero. The dashboard reports a fabricated quantity.

**The coerced type.** `"14"` is converted to a number. The producer defect survives until a later sum is wrong.

**Null confused with absence.** A required check passes a payload the schema would fail, or a present `null` is stored as an omission.

**The first-page total.** One page is labelled as the collection. Offset walks then skip or repeat rows.

**The decoded cursor.** The caller increments an opaque cursor. The walk drifts.

**The retry storm.** Workers retry 429 immediately and in parallel.

**The retried POST.** A timed-out create is sent again with a new key or no key. The business effect happens twice.

**The retried 403.** Every 4xx is treated as transient.

**The missing timeout.** A hung call occupies the worker. No error contract is parsed.

**The 200 that failed the schema.** HTTP success is treated as a complete record.

**The ignored problem body.** Two different 409 codes become one vague failure.

**The secret in the query string, or the token in the log.** Anyone who can read logs or history can call the API.

**The service token as a person.** A planning credential opens a buyer session. Audit cannot say who asked.

**Login without authorization.** A valid token is treated as permission for every operation.

**The unsigned generated client.** Methods exist. The security scheme was never attached. Every call returns 401.

**The unpinned version.** "Latest" changes production without a review.

**The overlap window ignored.** The portal stays on `/v1` after sunset, or jumps to `/v2` before consumer tests exist.

**The stand-in treated as live.** The mock never sends the additive field and never returns 429.

**The hand-edited generated file.** The next regeneration restores the spec, or the patch is lost.

**The leaking error sentence.** A stack trace, internal host, or token appears on the page.

**The write on a stale client.** A reservation is demonstrated on yesterday's path to calm a sponsor.

## 12. Field checklist

1. Name the system of record and the base URL you are actually calling.
2. Collect the OpenAPI file, notice, identity note, error catalog, and rate-limit page. Mark claim, request, or fact.
3. Record OpenAPI version, API version in force, overlap window, and sunset.
4. List current operations. Strike operations the spec omitted.
5. Name the security scheme for each operation. Separate person and service credentials.
6. Confirm secrets live in the environment or a secret store, and are absent from source, query strings, and logs.
7. Validate tokens: issuer, signature, audience, expiry.
8. Record pagination mechanism, page-size cap, stop condition, and whether a total exists.
9. Record the rate budget, 429 behavior, and `Retry-After`.
10. Write timeouts, retryable methods and statuses, backoff, jitter, cap, and the write idempotency rule.
11. Record error media type, stable codes, and the person-facing sentence.
12. Record required response fields for each dependent read.
13. Generate from the current spec. Leave generated files unedited.
14. Test an additive unknown field: the read succeeds.
15. Test a missing required field: the read fails, and no default is invented.
16. Walk a collection to completion, or label the walk unfinished.
17. Exercise 401, 403, 404, 409, 422, and 429 on an allowed environment.
18. Pin spec file name, publication date, and version in the contract note.
19. Keep unpublished writes off the live path. Say what still works.
20. Leave the note where a later reader can regenerate after the next overnight change.

## 13. Artifact or evidence

The learner should produce a **contract note** a later engineer can follow without interviewing the author.

The note contains the system of record, environment, and base URL; spec file, OpenAPI version, API version, publication date, and sunset; operations in force and operations the previous client used that the current spec omitted; security schemes, credential kinds, and this service's 401 versus 403 behavior; pagination, rate budget, timeout and retry policy, and the write idempotency rule; error media type, stable codes, and person-facing sentences; required fields for each dependent read; consumer rules; generated-client identity and the two payload-test results; missing evidence, and the closed path that stays closed until that evidence arrives.

A live read of one item supports the note. It is incomplete without the two payload tests, the pagination walk, and the credential check. A compiling generated client is incomplete without the consumer tests. A sentence that cannot be pointed at a spec, notice, log, or measurement stays marked as a claim.

## 14. Course lookup

Open this topic when a morning uses HTTP calls, JSON bodies, OpenAPI files, generated clients, credentials on a request, pagination, rate limits, retries, or error bodies.

The [course map](course-map.md) lists **Week 2 Day 01** as the morning that typically needs this topic, beside [T41](T41-legacy-feeds.md) and [T42](T42-identity-sso.md). Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that day's answers in the day's files. Read those files for the client's published spec, field list, and identity rules.

Week 2 Day 02 brings feeds and events. Later operations days assume a client that can fail honestly. Return here when a status code, a required field, or a retry decision is the thing to get right.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which four parts does that decision have?
2. Why can HTTP 200 still be a failed read?
3. Which methods are safe, which are idempotent, and how does that change a retry after a timeout?
4. What is the difference between 401 and 403 on a protected operation?
5. Why does a cursor stay opaque, and why is offset pagination fragile when the collection changes?
6. What should a client do on 429 with `Retry-After: 12`?
7. Why is a timed-out POST an uncertain write, and which retries are honest?
8. What do RFC 9457 problem details give a client that a bare status leaves unnamed?
9. Which operational facts often live outside the OpenAPI file?
10. Which contract changes are additive, and which are breaking?
11. State the two consumer rules, and the extra stop for a field that changes meaning.
12. Why can a generated client crash on an additive field that JSON Schema allows by default?
13. What belongs in a contract note a later reader can regenerate from?
14. What evidence would reopen a path closed because the current contract could not support it?

### Transfer prompt

Choose a real desk you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal. Keep Al-Waha names off the page. Write a one-page contract note for one HTTP API that desk depends on. Include version in force, one read and one write, the credential, pagination, the rate budget if published, the error shape, the retry rule for the write, and the two consumer tests. If you cannot point at a spec or a live response, mark the missing sentence as a claim and name the owner who could turn it into a fact.

### Further reading

Public sources are summarized above and left unpasted.

RFC 9110 HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110.html. RFC 8259 JSON: https://www.rfc-editor.org/rfc/rfc8259.html. RFC 6585: https://www.rfc-editor.org/rfc/rfc6585.html. RFC 8288 web linking: https://www.rfc-editor.org/rfc/rfc8288.html. RFC 9457 problem details: https://www.rfc-editor.org/rfc/rfc9457.html. OpenAPI: https://spec.openapis.org/oas/latest.html. JSON Schema: https://json-schema.org/specification. RFC 6749 OAuth 2.0: https://www.rfc-editor.org/rfc/rfc6749.html. RFC 6750 bearer tokens: https://www.rfc-editor.org/rfc/rfc6750.html. RFC 7519 JWT: https://www.rfc-editor.org/rfc/rfc7519.html. RFC 8725 JWT BCP: https://www.rfc-editor.org/rfc/rfc8725.html. RFC 9700 OAuth security BCP: https://www.rfc-editor.org/rfc/rfc9700.html. OAuth 2.1 remains a labelled draft: https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/. Fowler, Tolerant Reader: https://martinfowler.com/bliki/TolerantReader.html. Stripe idempotent requests: https://docs.stripe.com/api/idempotent_requests. Fielding, REST dissertation, 2000, as the origin of the style. Read the client's published contract as the rule in force.

Vendor rate limits and generator defaults date quickly. Confirm them against the contract in force.

## 16. Instructor slide spine

Lean slides. One idea each. The topic remains the after-class reference.

1. **The contract is the object.** HTTP is the wire. REST arranges resources. JSON carries representations.
2. **Request, response, status.** Status first, then schema. 200 can still fail the contract.
3. **Safe, idempotent, uncertain.** GET may retry. POST after a timeout is uncertain. An idempotency key makes a write retry honest when the contract names it.
4. **401 and 403.** Authentication presents proof. Authorization decides the action. Validate tokens. Keep secrets out of URLs and logs.
5. **Collections are windows.** Walk to the stop condition. A first page is a partial fact.
6. **Budgets and retries.** 429 means wait. Honor `Retry-After`. Back off with jitter. Cap attempts.
7. **Errors are contracts.** Problem details, stable codes, readable sentences.
8. **OpenAPI is necessary and incomplete.** Rate limits, notices, and identity notes sit beside the file.
9. **Additive or breaking.** Pin the version. Name the sunset.
10. **Two consumer rules.** Ignore unknown ordinary fields. Fail when a required current field is missing.
11. **Generate, then test.** Current spec in. Two payloads: additive field succeeds; missing required field fails.
12. **Kestrel Works Monday.** `/v2` in force. Cursor walk. 429 honored. Reservation retried with the same key.
13. **Close the path in public.** Say what still works. Evidence reopens the path.
