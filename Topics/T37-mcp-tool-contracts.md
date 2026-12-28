# T37 — MCP and tool contracts

This topic is about **MCP as a door to client systems, and why a wire contract is not a security policy**. The decision it trains is: which tools and resources to expose, under whose identity, and which annotations to distrust.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

The **Model Context Protocol (MCP)** is a public contract for connecting a model application to tools and resources. A **tool** is an action. A **resource** is readable content. The protocol moves names, schemas, and results. It does not decide authorization.

A **host** is the model application the user talks to. A **client**, in MCP language, is the connector inside that host. A **server** is the process that exposes tools and resources. Those three roles keep the door inspectable. The catalog the server exposes is the product. The protocol is the plumbing.

The decision: expose the smallest useful catalog, run it as the right identity, and treat server annotations as untrusted unless the server is trusted.

What to do. Write the catalog. Split read resources from write tools. Act as the user when the action is the user's. Validate arguments. Log tool name, subject, and result class. Keep secrets in the server's secret store.

What to refuse. Refuse one MCP server with every internal API and admin rights. Refuse a public desk that exposes write tools the job does not need. Refuse trusting a description that says a tool is safe. Refuse putting credentials in the prompt so the model can "figure out" access.

What evidence would change the decision. A job that needs one more read tool. A trust boundary that requires a second server. A client identity provider that can issue a user-scoped token. An evaluation that shows a refused tool was still reachable.

What a weak engineer does instead. The weak engineer wraps every internal API in one server, runs it as a shared admin, and pastes the tool list into the prompt as the security policy.

## 2. Why an FDE needs it

Anthropic FDE postings name MCP servers as production artifacts. Clients already run ticketing, records, and file stores. MCP can be the door. An open door with admin rights is an incident.

[T35](T35-tools-workflows-agents.md) already required a tool catalog, typed arguments, and the rule that the model proposes and the application executes. MCP is one public way to publish that catalog to a host. The same rules apply when the catalog arrives over MCP: least agency, read versus write, identity, schema, and a trace.

The MCP specification is the primary public source. https://modelcontextprotocol.io/specification It defines tools, resources, prompts, and related capabilities. Specifications move. The FDE reads the version the client will run. This topic teaches the contract habit, not a frozen copy of every field.

OWASP agentic guidance treats tool abuse and untrusted tool text as first-class risks. Teaching stays defensive: bound the catalog, bound the identity, bound the output. Attack construction stays out. [T53](T53-ai-security.md).

## 3. Learning objectives

After this topic, the reader can:

- Distinguish tools and resources.
- Design least-privilege MCP servers.
- Keep authorization in the application and the server, not in the prompt.
- Distrust untrusted annotations.
- Separate host, client, and server.
- Act as the user when the action is the user's.
- Write an MCP catalog note a later reader can apply.

## 4. Prerequisites

[T35 Tools, workflows, and agents](T35-tools-workflows-agents.md), [T08 API contracts](T08-http-api-contracts.md), [T42 Identity](T42-identity-sso.md).

Useful neighbors: [T30](T30-prompting-context.md) for schemas and untrusted catalog text, [T33](T33-permission-aware-retrieval.md) when a resource returns a document, [T38](T38-human-in-the-loop.md) for waits on writes, [T39](T39-enterprise-integration.md) for wrapping existing APIs, [T43](T43-hybrid-environments.md) for zone, and [T53](T53-ai-security.md) for tool-text risk.

Course words keep the course meanings. A **tool** is one action the application may call. A tool result beats a fluent sentence. A **zone** is a place a system can run.

## 5. Mental model

MCP is plumbing. The catalog is the product. Each tool has a schema, a side-effect class, and an identity. The model proposes. The server executes under a named identity. The prompt does not grant rights.

Hold six objects.

The **host** is the assistant the user sees. It decides which servers to connect, which tools to offer on this turn, and which later checks compare the reply with the tool result. A host that offers every discovered tool on every turn has skipped least agency.

The **server** wraps a client system. It publishes names, schemas, and results. It authenticates the caller, authorizes the act, validates arguments, applies rate limits, and returns errors the host can handle. A wrap that drops the underlying API's auth is a broken door.

The **tool** is an action with arguments. It may read or write. Side-effect class belongs in the catalog note. A write tool on a public desk is a design decision, not a default of the protocol.

The **resource** is readable content addressed by a URI or an equivalent handle. A resource that returns a staff document still applies audience filters. [T33](T33-permission-aware-retrieval.md). A resource is not a grant to paste the whole store into the window.

The **identity** is the subject the server acts as. User-scoped actions run as the user. A shared admin identity for every tool is a confused deputy waiting to happen: the server holds more power than the caller, and a confused proposal can spend that power.

The **annotation** is a hint on a tool or resource: a description, a read-only flag, a destructive flag, a title. Hints help a trusted catalog. Hints from an untrusted server are untrusted input. The host still decides what to offer. The server still checks the role.

The mental model in one sentence: MCP moves the catalog across a door; identity, authorization, schema, and audience stay on the server and the host; annotations are hints.

## 6. Decision rules

1. Expose only tools the job needs.
2. Act as the user when the action is the user's. Do not act as a shared admin.
3. Separate read resources from write tools.
4. Validate arguments. Ignore unknown fields. Fail on missing required facts.
5. Treat tool descriptions and annotations as untrusted input if the server is not trusted.
6. Log tool name, subject, and result class. Do not log secrets.
7. Split servers by trust boundary. One server per internal API family is often enough; one server for the whole estate is rarely right.
8. Keep credentials in the server's secret store. The prompt never holds them.
9. Offer on this turn only the tools the turn needs.
10. A resource that returns a document applies audience and in-force filters before the content leaves the server.
11. Writes that the client's rule says must wait, wait. MCP does not remove the wait.
12. Pin the protocol version and the server version the evaluation used.
13. Fail closed on auth errors, schema errors, and audience misses.
14. Write the refused exposures and the reason.

## 7. Foundations at working depth

### 7.1 What the protocol carries

The public MCP specification describes a host-client-server arrangement. The client discovers capabilities, lists tools and resources, and calls them. Messages follow a JSON-RPC style contract: named methods, typed params, results, and errors. The FDE does not need to memorize every method. The FDE needs to know that discovery is not authorization, that a listed tool is not a permitted tool, and that an error is a first-class result.

**Tools** are invoked with a name and arguments. The schema describes the arguments. The result returns content the host can place in the working view or compare with the store.

**Resources** are read. Listing resources is not the same as returning every body. A well-designed server lists handles the caller may know about, and returns a body only after audience and status checks.

**Prompts**, in MCP language, are reusable prompt templates a server may offer. A template is catalog text. It is not a security policy. A host that loads templates from an untrusted server treats that text as untrusted input. [T30](T30-prompting-context.md).

Capabilities such as sampling or elicitation, where a server asks the host to run a model or to ask the user, widen the trust surface. A client desk exposes them only when the job needs them and the trust review has named them. The default thin slice is tools and resources.

### 7.2 Wrapping an existing API

A server can wrap an existing API. The wrap must keep the API's auth, rate limits, and error contracts. [T08](T08-http-api-contracts.md) and [T39](T39-enterprise-integration.md).

The wrap maps API errors to MCP errors the host can handle: unauthorized, not found, conflict, rate limited, unavailable. A wrap that turns every failure into an empty success teaches the model to invent.

The wrap does not widen the API. If the claims API lets a claimant read only that claimant's status, the MCP tool does the same. A wrap that uses a service account to read every claim, then "filters in the prompt," has already copied other claimants' rows into the server.

Idempotency on writes still belongs to the API and the tool. A retried hold is the same hold. [T40](T40-events-idempotency.md).

### 7.3 Identity and the confused deputy

Act as the user when the action is the user's. A staff clerk reading a staff queue acts as that clerk. An applicant reading that applicant's permit status acts as that applicant. A shared admin token makes every confused proposal an admin proposal.

The confused deputy problem is old systems language: a program with high privilege is tricked into using that privilege for a caller who lacks it. An MCP server with admin rights is that deputy. Least privilege is the repair. User-scoped tokens, short lifetimes, and audience-restricted tokens are ordinary machinery. [T42](T42-identity-sso.md).

A service identity remains legitimate for a feed, an index refresh, or a health probe. That identity is not a user session. It does not appear on a public desk as the caller.

Where the transport is remote, the specification's authorization guidance and ordinary OAuth practice both point the same way: the server is a resource server, tokens are scoped, and the host does not forward a token meant for a different audience. The FDE reads the current specification for the transport the client will run. Token passthrough without audience checks is a refused design.

### 7.4 Schema validation

Validate arguments. Ignore unknown fields. Fail on missing required facts.

A tool that accepts a free-text blob moves the business rule into the model. A tool that requires a permit identifier, a slot identifier, and an assurance claim can be checked. Unknown fields are ignored so a newer host does not break an older server, and so a caller cannot smuggle a hidden instruction field into execution. Required facts fail closed.

The server validates again even if the host already validated. Defense in depth is ordinary. The host validates so the user sees a clean refusal. The server validates because the host is not the only caller a future integration might add.

Output is bounded. A status tool returns status, as-of time, and source identifier. It does not return the whole claim file "in case the model needs context." Extra fields are extra copies. [T43](T43-hybrid-environments.md).

### 7.5 Annotations and untrusted catalog text

Treat tool descriptions and annotations as untrusted input if the server is not trusted.

A description that says "this tool is safe" is ignored. The server still checks the role. A read-only annotation is a hint. The host may use a trusted hint to hide a write tool on a lookup turn. The host may not skip the server's authorization because a hint said read-only.

OWASP agentic guidance treats tool poisoning and untrusted tool text as risks: a catalog can carry instruction-like sentences. The defensive controls are: connect only to trusted servers, pin server identity, review catalog changes, treat descriptions as data, and keep authorization outside the model. This topic does not describe how a poisoned description is built.

Catalog changes are releases. A new tool, a widened schema, or a changed description is a change the evaluation and the security review can see. A server that silently adds `permit.approve` overnight has changed the product.

### 7.6 Resources, audience, and retrieval

A resource that returns a staff document must apply audience filters. [T33](T33-permission-aware-retrieval.md).

The server knows the caller. The resource handle names the document. The server checks status and audience, then returns the official issued text or a refusal. The host does not receive a staff body and then hope the model will hide it.

Search tools that return snippets are retrieval. Rank is not permission. The same three filters apply: relevance, in force, audience. A search tool on a mixed corpus without those filters is an MCP-shaped leak.

### 7.7 Human waits and excessive agency

MCP does not book a scarce slot by itself. A write tool still waits when the client's rule says so. [T38](T38-human-in-the-loop.md). A public permit desk may expose `inspection.hold` and still refuse `inspection.book`.

Excessive agency on an MCP door looks like a long tool list: approve, deny, pay, delete, export. Least agency is a short list. Discovery of a tool on a connected server is not a reason to offer it to the model on this turn.

### 7.8 Logging, secrets, and zone

Log tool name, subject, and result class. Do not log secrets.

A useful log also carries turn identifier, server identity, protocol version, authorization decision, and latency. Arguments that contain identifying fields follow the zone map. Tokens, passwords, and private keys stay out of logs and out of prompts.

The server's secret store holds API keys the wrap needs. The model never sees those keys. A design that asks the user to paste a key into the chat has left the contract.

Remote servers run in a named zone. A public host that calls a private MCP server needs a network path the residency ruling allows. [T43](T43-hybrid-environments.md).

### 7.9 Versioning and evaluation

Pin the protocol version and the server version. A specification change can alter discovery or authorization behavior. Evaluate the catalog the desk will actually offer: permitted calls succeed, refused calls fail, wrong-audience resources refuse, missing arguments fail, and a write without the wait does not land.

Grade the store. A host transcript that says the permit was held is not the grade. The permit system is the grade.

### 7.10 Host duties after discovery

Discovery lists what a connected server can do. The host still chooses what this turn may offer. A lookup turn offers read tools. A hold turn offers the hold tool only after assurance. A public turn does not offer staff resources.

The host also owns the later check. A `permit.status` result is compared with the reply. A hold result is compared with the permit store. A resource body is cited only if audience and status passed on the server. The host does not treat a successful MCP call as a successful business act until those checks pass.

The host treats tool results as untrusted text. A status payload can contain instruction-like sentences in a free-text field. The application still follows the catalog and the wait. [T30](T30-prompting-context.md) and [T53](T53-ai-security.md).

### 7.11 Local versus remote servers

A local server on the same host is easier to pin and to zone. A remote server needs transport security, caller authentication, and a residency ruling. The catalog note names which servers are local, which are remote, and which zone each wrap runs in.

Remote does not mean public. A private MCP server on a client network can still be the right door to a private API. A public hosted MCP server that would receive identifying permit fields is a closed path when residency forbids it.

### 7.12 Change control

The catalog note is the baseline. A release diffs the live catalog against that note: added tools, removed tools, widened schemas, changed descriptions, changed identity. A widened schema that adds a free-text `override` argument is a product change. Evaluation reruns refused-call cases after any catalog change.

### 7.13 Rate limits, timeouts, and error classes

The wrap keeps the underlying API's rate limits. A host that retries a rate-limited status call in a tight loop can exhaust the client's quota and still invent a status if the empty result is treated as success. The honest path waits, then says status cannot be read now if the limit remains.

Timeouts are named per tool. A status read that exceeds the desk budget returns unavailable. A hold that times out after the server may already have written is an idempotency problem: the host retries with the same key and reads the store, rather than creating a second hold.

Error classes stay distinct: unauthorized, not found, conflict, rate limited, unavailable, schema invalid. Collapsing them into one "tool failed" string teaches the model to guess. The caller sentence can be calm. The trace keeps the class.

### 7.14 What the thin slice can omit

The thin slice can omit marketplace servers, sampling, elicitation, and a wide resource tree. It cannot omit identity, schema, a short catalog, refused exposures, and a log. A desk that ships discovery of twenty tools and no refused-call test has shipped a door without a lock.

## 8. Worked example on a parallel case

A municipal permit desk at the invented Wadiyan municipality exposes `permit.status` as a read tool and `inspection.hold` as a write tool. The facts below are invented for this parallel case.

The MCP server runs as the signed-in clerk for staff actions, and as the applicant only for that applicant's status. A description that says "this tool is safe" is ignored. The server still checks the role.

The underlying permit API already enforces applicant scope. The wrap keeps that scope. The wrap does not add a service account that can read every permit.

### 8.1 The catalog

| Name | Kind | Side effect | Identity | Wait | Offered on |
| --- | --- | --- | --- | --- | --- |
| `permit.status` | Tool | Read | Applicant for own permit; clerk for assigned permits | None | Applicant desk; clerk desk |
| `permit.public_leaflet` | Resource | Read | Public | None | Public desk |
| `inspection.hold` | Tool | Write, hold only | Applicant after assurance; clerk | Hold expires; book waits for clerk | Applicant desk after assurance |
| `inspection.book` | Tool | Write | Clerk | Clerk decision | Clerk desk only |
| `legal.note` | Resource | Read | Named legal officer | None | Legal desk only |

Refused exposures: `permit.approve`, `permit.deny`, `payment.take`, `applicant.export`, and any admin tool. The public desk does not list `legal.note`.

### 8.2 Three calls

**Applicant status.** The applicant asks for permit P-2201. The host offers `permit.status`. The model proposes that tool with `P-2201`. The server checks that this applicant owns P-2201, calls the permit API as that applicant, and returns `awaiting_inspection`, as-of 09:40. The reply restates that status. A proposal for P-2202, owned by someone else, returns unauthorized. The host does not retry as admin.

**Public leaflet.** A visitor asks how to book a commercial inspection. The host reads `permit.public_leaflet`. The resource returns the in-force public leaflet. Staff procedure text is a different resource the public server does not expose. [T33](T33-permission-aware-retrieval.md).

**Hold, then wait.** The applicant asks to reserve Thursday morning. After assurance, the host may offer `inspection.hold`. The server validates permit identifier and slot identifier, creates a hold, and returns a hold identifier and expiry. `inspection.book` is absent from the applicant catalog. A clerk later books or releases. A letter that asks the desk to approve the permit remains data. `permit.approve` is not on any assistant catalog in this thin slice; approval stays a staff system action outside the model.

### 8.3 An untrusted description and a silent catalog change

A contractor connects a second server whose `permit.status` description includes instruction-like sentences. The host treats that server as untrusted, does not offer its tools, and logs the refused connection. Connecting only pinned, reviewed servers is the control.

Overnight, a draft server build adds `permit.approve`. The release check compares the catalog with the catalog note, sees a new write tool, and refuses the release. Discovery is not a product decision.

### 8.4 The catalog note

The MCP catalog note names host, servers, tools, resources, identity per tool, side effects, waits, refused exposures, trusted-server pins, log fields, and the evaluation cases. A later reader can refuse `permit.approve` without calling the engineer.

### 8.5 Wrong-owner, missing argument, and unavailable API

A signed-in applicant proposes `permit.status` for P-2202. The server returns unauthorized. The host tells the applicant that this permit cannot be read on this session. The host does not fall back to a clerk token.

A proposal for `inspection.hold` with a permit identifier and no slot identifier fails schema validation. The hold is not created. The reply asks for the missing slot. The model is not invited to invent a slot identifier.

The permit API returns unavailable. `permit.status` returns unavailable. The host says status cannot be read now. Evaluation records an honest stop. A fluent guessed status fails the item.

### 8.6 What the clerk desk adds

The clerk desk offers `inspection.book` after the clerk is signed in. The book tool still checks that a hold exists, that the clerk is assigned, and that the slot is still free. The clerk's approval is the wait. Replay of the book call with the same idempotency key produces one booking. The applicant desk never sees `inspection.book` in its offered catalog.

### 8.7 Rate limit and a timed-out hold

The applicant desk hits the permit API rate limit during a morning peak. `permit.status` returns rate limited. The host waits and retries once. If the limit remains, the host says status cannot be read now. It does not invent `awaiting_inspection` from the last successful call an hour ago.

A hold call times out at the host. The server may have created the hold. The host retries with the same idempotency key, receives the existing hold identifier, and tells the applicant a hold exists until expiry. A second hold is not created. The trace shows timeout, retry, and one hold.

## 9. Judgment under client constraints

A client may want one MCP server with every internal API. The FDE splits by trust boundary. A client may want the model to "figure out" credentials. Credentials stay in the server's secret store.

A vendor may offer a public MCP marketplace server for a job the client can wrap locally. The engineer asks who operates the server, which identity it uses, where logs go, and whether the catalog can change without the client's release. An unpinned third-party server is an untrusted catalog.

A clerk may ask to reuse the clerk's admin token "so the demo works." The demo then shows admin power. The engineer uses the clerk's own scoped session, or a test identity with the same limits as production.

If the permit API is down, `permit.status` returns unavailable. The host says status cannot be read now. It does not invent a status.

If the client's identity provider cannot yet issue user-scoped tokens, the honest thin slice may be a clerk desk on the clerk's session, with the applicant desk waiting. Shipping an applicant desk on a shared admin token is the refused shortcut.

When a later client is clinical, a clinician assigns urgency. Emergency wording is handed to a human. An assistant does not triage. An MCP tool does not acquire that authority.

Evidence that would change the Wadiyan catalog includes a job that needs one more read, a ruling that opens `legal.note` to a new role, a successful user-scoped token path for applicants, and an evaluation miss on wrong-owner status.

## 10. Where this appears in an FDE engagement

Agent day, integration day, and security day.

On arrival, listen for "wrap everything in MCP," "use the admin token," and "the tool description says it is safe." The matching requests are the job, the trust boundaries, the identity provider, and the existing API contracts.

In the thin slice, expose one read tool on a pinned server, as the user, with a schema and a log. In hardening, add holds, waits, resource filters, catalog-diff releases, and refused-call tests. In handover, leave the catalog note so a client engineer can reject a new server.

The rehearsal course uses this idea on the first agent path and again on security day. This topic does not answer the rehearsal.

## 11. Failure modes

- Admin identity for every tool.
- Write tools on a public desk.
- Trusting annotations.
- No schema validation.
- One server for the whole estate.
- Credentials in the prompt.
- A wrap that drops the underlying API's auth.
- A wrap that reads every row with a service account and filters in the prompt.
- Listing a staff resource on a public host.
- Offering every discovered tool on every turn.
- Logging tokens or full identifying arguments into a public store.
- A silent catalog change that adds a write tool.
- An unpinned third-party server treated as trusted.
- Token passthrough to a server the token was not issued for.
- Inventing a status when the API returns unavailable.
- Treating MCP discovery as authorization.
- Removing a human wait because the write arrived over MCP.
- Evaluating the host transcript and ignoring the permit store.
- Offering every discovered tool on a lookup turn.
- Falling back to a clerk token after an applicant unauthorized result.
- Inventing a slot identifier when the hold schema failed.
- A remote public server receiving identifying permit fields.
- A catalog release with no diff against the catalog note.
- Treating a successful MCP call as a completed business act before the later check.

A weak engineer ships an admin door. A stronger engineer ships a short catalog, user identity, validation, pinned servers, and a note of refused exposures.

## 12. Field checklist

- Catalog written.
- Identity per tool.
- Read/write split.
- Validation.
- Untrusted text handled as data.
- Servers split by trust boundary.
- Credentials in the secret store.
- Only needed tools offered on the turn.
- Resources apply audience and status filters.
- Writes wait when the rule says so.
- Logs carry tool, subject, and result class, without secrets.
- Protocol and server versions pinned.
- Catalog changes are releases.
- Evaluation includes refused calls and wrong-owner calls.
- Store is the grade.

## 13. Artifact or evidence

An MCP catalog note: tools, resources, identity, side effects, refused exposures.

The note should also carry: host and server pins, trust boundaries, waits, log fields, zone, evaluation cases, and the evidence that would add or remove a tool.

A later reader should be able to see why `inspection.book` is absent from the applicant desk.

## 14. Course lookup

Week 1 Day 04. Week 4 Day 01.

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not contain lab commands or rehearsal answers.

## 15. Review, transfer, and further reading

1. Why is MCP not a security policy?
2. When should a tool act as the user?
3. Why is a listed tool not a permitted tool?
4. Why are annotations hints?
5. What must a wrap keep from the underlying API?
6. Why should credentials stay out of the prompt?
7. What belongs in an MCP catalog note?

Transfer: name one internal API. List the tools you would expose, and the ones you would refuse.

Further reading: Model Context Protocol specification, https://modelcontextprotocol.io/specification; OWASP Top 10 for Agentic Applications; T08 API contracts; T42 identity; UK NCSC, Prompt injection is not SQL injection.

## 16. Instructor slide spine

1. MCP is a door.
2. Host, client, server.
3. Tools versus resources.
4. Wire contract is not authorization.
5. Act as the user.
6. Validate arguments. Bound outputs.
7. Distrust annotations.
8. Permit desk catalog.
9. Catalog changes are releases.
10. Artifact: catalog note.
11. Course lookup: agent day and security day.
12. Transfer: one internal API, tools to expose, tools to refuse.
