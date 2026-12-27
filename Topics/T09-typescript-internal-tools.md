# T09 — TypeScript and internal tools

This topic is about **enough full-stack skill to build or repair a console, a status page, or an operator dashboard**. The decision it trains is: when to repair the page the operators already open, when to add a thin typed page on a contract you can point at, and when to refuse a rewrite, a second store, or a figure the page cannot prove. Evidence that would change the decision includes a contract the current page no longer matches, a named user who cannot finish the task, a clock the page hides, and a write the server never authorised.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

An **internal tool** is a page or small application that a named operator, clerk, supervisor, or on-call engineer uses to see work and, when policy allows, to act on it. Three surfaces appear again and again in field work.

A **console** is the staff surface. A coordinator, dispatcher, or duty officer signs in, sees a queue, opens one row, and takes a bounded action. A **status page** is the read surface. A driver, applicant, patient, or partner looks up one fact: where the file sits, whether the gate is open, whether the receipt is pending. An **operator dashboard** is the watch surface. A shift lead sees counts, ages, last-feed times, and the few exceptions that need a person.

**Full-stack skill**, in this topic, means you can follow a fact from the system of record, through an HTTP contract, into a typed page, and back through a write the server still owns. You can open an unfamiliar repository, find the page, find the fetch, find the type or the missing type, and repair the path a named person uses. You can also build a thin page when no page exists and the contract already exists.

**TypeScript** is a static type checker for JavaScript. The TypeScript Handbook describes it as a tool that runs before the program runs and reports when a value of one kind is used where another kind was expected. JavaScript remains the language the browser and Node.js execute. TypeScript adds names, shapes, and checks that disappear when the code is compiled. The running page still sees JavaScript. A type that compiled is a claim about the source. A JSON body that arrived over the network is still an untrusted value until the page inspects it.

The decision this topic trains is operational.

1. **Repair or build.** If a page already exists and a named user can almost finish the task, repair that page. If no page exists and the contract is already published, build the smallest page that shows the contract honestly. If the sponsor asks for a new product while the current page lies about the clock, the lie is the first job.
2. **What the page may show.** The page may show a fact the contract returned, with the clock and the source named. The page may show that the fetch failed, that the list is empty, or that the figure is stale. The page may refuse a write the signed-in role does not own.
3. **What the page may not invent.** A blank cell filled with a guessed wait, a colour that stands in for a missing status, and a fluent sentence copied from a model reply are weak substitutes for a field the contract named.
4. **What evidence changes the call.** A published contract that renamed a field. A screenshot of the page beside the JSON the same minute. A named user who cannot find the next action. A server log that shows the write never arrived. A residency rule that keeps a field off this surface.

Treat the page as the last mile of a contract: typed at the boundary, honest about failure, and finishable by the person who has to use it.

## 2. Why an FDE needs it

A forward deployed engineer sits with one client and leaves a path the client can run. Operators rarely live in a notebook, a SQL console, or a model playground. They live on a page that either tells the truth about this morning or sends them back to a phone line.

Week 2 of this program asks for a full-stack application that uses APIs, enterprise data, and a workflow a person can finish. The syllabus later asks for monitoring dashboards. Both requests fail when the engineer cannot open the page, read the fetch, match the JSON to the contract, and repair the break before the afternoon review.

Internal tools make earlier habits visible. A **claim** on a slide becomes a number on a dashboard, and that number stays a claim until the page names the system of record and the clock. An **API contract** from [T08](T08-http-api-contracts.md) is unused until a client reads the fields the contract publishes. A **tool result** beats a fluent sentence, so a status page prints the tool field. A **human in the loop** write is real when the console waits for the named person and the server checks that wait. Adoption fails in small ways: a spinner that never ends, an error that says `undefined`, a status that changes colour and never announces the new words.

The FDE who can repair a console in the client's repository is useful in the first integration week. Palantir's public writing on field engineering treats the rough working path as the thing that earns the later highway. An internal page is often that gravel road: thin, typed, and honest enough for this client to run.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Distinguish a console, a status page, and an operator dashboard by user, job, and allowed write.
2. Follow a fact from a system of record through an HTTP contract into a page, and name the clock the page displays.
3. Read enough HTML, CSS, and browser JavaScript to find the element, the event, and the fetch that a broken page uses.
4. Explain TypeScript as a compile-time checker whose types erase, and keep runtime checks at the JSON boundary.
5. Model page state as a small union: loading, ready, empty, stale, and failed.
6. Call `fetch`, check `response.ok`, parse JSON as `unknown`, and narrow the value against the contract.
7. Repair a field rename, a missing empty state, a swallowed HTTP error, and a status that never reaches assistive technology.
8. Keep secrets, service tokens, and protected fields off the browser bundle.
9. Treat operator notes, query strings, retrieved documents, and model text as untrusted input, and render them as text.
10. Refuse a rewrite, a second store, a guessed figure, and a write the server does not authorise, and name the evidence that would reopen each refusal.
11. Produce a short repair note: user, task, contract, clock, states, refusals, and the check a later engineer can rerun.

You should also be able to refuse five tempting moves: shipping a dashboard whose numbers have no source; treating a compiled type as proof that the live JSON still matches; hiding a failed fetch behind yesterday's cached row; putting a long-lived secret in front-end code; and calling a staff walkthrough evidence that the named operator finished the task.

## 4. Prerequisites

Read [T08 — HTTP, REST, JSON, and API contracts](T08-http-api-contracts.md) before this topic. T08 is the contract this page consumes. You need methods, status codes, JSON objects, required fields, and the habit of treating a published schema as the agreement between client and server. This topic assumes you can open a contract, name the path, and say which fields a successful body must carry.

Helpful earlier floors, if you still need them:

- [T05 — Terminal, Git, and unfamiliar code](T05-terminal-git.md), for opening a repository you did not write.
- [T06 — Production Python](T06-production-python.md), because many client backends in this program are Python services the page will call.
- [T07 — SQL and messy enterprise data](T07-sql-messy-data.md), when the dashboard's number comes from a query.

Later topics take the same page further. [T42](T42-identity-sso.md) owns sign-in and authorisation in depth. [T44](T44-software-testing.md) owns tests that can fail. [T46](T46-usability-acceptance.md) owns specified users and finished tasks. [T49](T49-observability.md) owns the signals a monitoring board reads. [T53](T53-ai-security.md) owns application and AI security. [T68](T68-operator-interfaces.md) owns operator-interface design as an integration topic. This topic stays on the engineering floor: enough TypeScript and browser skill to build or repair the page.

## 5. Mental model

Hold eight objects in mind.

**The named user and the named task.** A truck dispatcher finishing "which gate is holding, and how old is that fact?" is a different job from a driver finishing "what is my wait?" ISO 9241-11 treats usability as an outcome of use by specified users. The page exists for that pair.

**The system of record.** The system that holds the fact. A dashboard tile is a view. If the tile and the record disagree, the record wins until someone explains the lag.

**The contract.** The published agreement: path, method, status codes, and JSON shape. T08 taught you to read it. This topic teaches you to consume it without guessing.

**The clock.** Every operational figure has a time. `observed_at` on the payload, the time the page fetched, and the time the operator is looking are three clocks. A page that prints a wait and hides the observation time invites a stale decision.

**The page state.** Before the first byte returns, the page is loading. After a 200 with rows, it is ready. After a 200 with an empty list, it is empty. After a 200 whose `observed_at` is older than the freshness rule, it is stale. After a network failure or a 5xx, it is failed. Those five states are the minimum honest machine.

**The type boundary.** TypeScript checks the source you wrote. `JSON.parse` and `response.json()` return values the compiler did not see. The boundary function takes `unknown` and either returns a typed contract object or fails closed.

**The trust boundary.** Anything that arrived from a person, a query string, a partner feed, a retrieved document, or a model is untrusted. The browser will execute markup if you ask it to. The page renders text.

**The server still owns the write.** The console may hide a button. The server still checks the session, the role, and the record. A hidden button is a courtesy. Authorisation lives on the server.

```
Named user + named task
        |
        v
Page state: loading | ready | empty | stale | failed
        |
        v
fetch(contract path) --> status + JSON as unknown
        |
        v
narrow to contract type --> render text, clock, source
        |
        +--> write? --> server checks session, role, record
        |
System of record remains the fact
```

Keep this picture when a sponsor asks for "a modern dashboard." The modern part is optional. The named user, the contract, the clock, and the honest states are the job.

## 6. Decision rules

**Name the user, the task, and the surface before you open an editor.** A status page for a driver, a console for a dispatcher, and a dashboard for a shift lead can share a contract and still need different fields, writes, and empty states.

**Prefer repair when a page already carries the task.** Read the current page, the current fetch, and the current contract. Change the smallest set of files that restores an honest path.

**Build thin when no page exists and the contract already exists.** One HTML document, one TypeScript module, one fetch, and the five states can carry a first operator path. Add a framework when the client's repository already uses one, or when page count and interaction genuinely need it.

**Read the contract before you read the old page's field names.** The contract in force is the source. The old page is a claim about last month.

**Check the HTTP status before you trust the body.** MDN's Fetch documentation is explicit: the `fetch` promise rejects on network failure, and it still fulfils when the server returns 404 or 500. `response.ok` is the first gate.

**Parse JSON as `unknown`, then narrow.** A type assertion such as `as GateList` tells the compiler to stop asking. Write a function that checks required fields and returns a typed value or a named failure.

**Show the clock and the source on every operational figure.** A wait of 25 minutes observed four minutes ago is a different fact from a wait of 25 minutes observed yesterday. If the contract omitted the clock, the page says the clock is missing.

**Keep yesterday's row only when you label it stale.** A cached ready state can help a flaky network. An unlabelled cache hides the age. Write the freshness rule where the client can see it.

**Render untrusted text as text.** Set `textContent`, or use a framework default that escapes. Leave `innerHTML` for markup you wrote. OWASP's XSS prevention guidance treats untrusted data as anything the application did not create, including stored notes and service responses.

**Keep secrets on the server.** A browser bundle is readable. API keys, service tokens, and database passwords stay in server environment configuration. The page sends the user's session. The server attaches the service credential.

**Authorise on the server.** The console may show or hide actions from the role the session already holds. The write endpoint still checks that role. A service token is a machine identity. A page label of admin leaves that identity a machine.

**Make status perceivable.** WCAG 2.2 success criterion 4.1.3 asks that status messages be programmatically determinable so assistive technology can present them without moving focus. Pair every status change with words, and give in-place updates a status role.

**Refuse a second system of record.** A dashboard that writes its own wait into local storage, then reads that wait back as truth, has created a shadow store. The page may cache. The record stays where the client already keeps it.

**Stop when the contract cannot support the ask.** If the sponsor wants a live booking button and the contract publishes only a status read, the page shows status and says booking is unavailable.

## 7. Foundations at working depth

### Three surfaces, three jobs

Write the surface down before you write a component.

| Surface | Typical user | Typical task | Typical write |
| --- | --- | --- | --- |
| Status page | Driver, applicant, partner, patient | Look up one fact and the next step | Rare; sometimes a callback request |
| Console | Coordinator, dispatcher, duty officer | Work a queue, open a row, act | Bounded, authorised, often human-in-the-loop |
| Operator dashboard | Shift lead, on-call engineer | See counts, ages, feed health, exceptions | Usually none; sometimes an acknowledge |

Keep internal notes on the console. Keep booking writes off a watch dashboard unless that dashboard is also the queue. Show the observation clock on every operational tile.

Audience is part of the contract. A field the operations system holds may still be forbidden on the status page. Residency and audience travel with the field. Enforce a rule you already wrote down.

### The browser stack you actually repair

Most internal tools you inherit are a small stack.

**HTML** names the structure: headings, landmarks, forms, tables, buttons, and labels. Prefer the element whose job matches the action. A clickable `div` is harder to reach by keyboard and harder to name.

**CSS** names layout, spacing, and visible state. You need enough CSS to keep a table readable, to show a failed state with words as well as colour, and to keep the next action visible on the laptop the operator uses.

**JavaScript** in the browser finds elements, listens for events, calls `fetch`, and writes results back into the document. The Document Object Model, or DOM, is the browser's tree of the page. `document.querySelector` finds a node. `addEventListener` attaches a handler. `textContent` writes text.

**TypeScript** sits in the repository as `.ts` or `.tsx` files. The compiler, `tsc`, or a bundler that invokes it, emits JavaScript. The browser runs that JavaScript. If the emitted files are stale, the types in the editor describe yesterday's source.

**Node.js** is a JavaScript runtime outside the browser. Many internal tools use it for the small server that serves the page, holds secrets, and proxies the client's API so the browser stays on one origin. Node's own introduction describes an event-driven runtime with first-class HTTP. A thin Node server is often enough. A Python service the client already runs is also enough, provided the contract holds.

When you open an unfamiliar front-end repository, walk this path in order: `package.json` for scripts and dependencies; `tsconfig.json` for strictness and emit; the HTML entry; the module the HTML loads; the fetch call; the render function; the server or proxy. T05's habit applies: read before you rewrite.

### TypeScript as a checker, and the erasure rule

The TypeScript Handbook is clear about the goal: catch type errors before the program runs. Everyday mistakes include a typo on a field name, a wrong assumption about an API, and a missing null check.

Two consequences matter on an internal tool.

First, **types erase**. After compilation, `estimated_wait_minutes: number` is gone. The running page will read `undefined` if the live JSON used a new name. A green compile is evidence about the source. This morning's payload still needs a runtime check.

Second, **strictness is a dial**. The TypeScript `strict` family includes `noImplicitAny` and `strictNullChecks`. With those checks on, a missing annotation becomes an error, and `null` or `undefined` must be handled. The official `strict` page notes that TypeScript 6.0 enables `strict` by default, and that later versions may add further checks under the same flag. For a new internal tool, keep strict checks on. For an inherited tool that compiled only with strictness off, turn checks on in a named change and repair the errors the checker then shows.

`any` opts out of checking. `unknown` is the type-safe counterpart: a value may be anything, and you use it after you narrow it. JSON belongs in `unknown`.

### Everyday types an internal tool actually uses

You can repair most operator pages with a small type vocabulary.

- `string`, `number`, `boolean` for fields the contract named.
- `string | null` when the contract says a field may be absent as null.
- `Gate[]` for a list.
- A **union** such as `"open" | "held" | "closed"` for a status the contract enumerates.
- An **object type** for one row: `{ gate_id: string; state: GateState; estimated_wait_minutes: number }`.
- A **discriminated union** for page state, with a literal `kind` field the renderer switches on.

```ts
type GateState = "open" | "held" | "closed";

type GateRow = {
  gate_id: string;
  state: GateState;
  estimated_wait_minutes: number;
};

type GateList = {
  observed_at: string;
  source: string;
  gates: GateRow[];
};

type PageState =
  | { kind: "loading" }
  | { kind: "ready"; data: GateList }
  | { kind: "empty"; data: GateList }
  | { kind: "stale"; data: GateList; age_minutes: number }
  | { kind: "failed"; message: string };
```

The renderer then switches on `kind`. TypeScript's control-flow analysis, described in the Handbook chapter on narrowing, follows `if`, `switch`, and equality checks and refines the type in each branch. A `switch` that forgets `"failed"` is a missing state.

Optional fields deserve care. `wait_minutes?: number` means the field may be missing. Under `strictNullChecks`, you handle the missing case before you print a number.

### The JSON boundary

This is the skill that separates a typed demo from a typed tool.

```ts
function isGateState(value: unknown): value is GateState {
  return value === "open" || value === "held" || value === "closed";
}

function parseGateList(value: unknown): GateList {
  if (typeof value !== "object" || value === null) {
    throw new Error("Gate list must be an object");
  }
  const body = value as Record<string, unknown>;
  if (typeof body.observed_at !== "string" || typeof body.source !== "string") {
    throw new Error("Gate list missing clock or source");
  }
  if (!Array.isArray(body.gates)) {
    throw new Error("Gate list missing gates");
  }
  const gates: GateRow[] = body.gates.map((row, index) => {
    if (typeof row !== "object" || row === null) {
      throw new Error(`Gate row ${index} must be an object`);
    }
    const item = row as Record<string, unknown>;
    if (
      typeof item.gate_id !== "string" ||
      !isGateState(item.state) ||
      typeof item.estimated_wait_minutes !== "number"
    ) {
      throw new Error(`Gate row ${index} does not match the contract`);
    }
    return {
      gate_id: item.gate_id,
      state: item.state,
      estimated_wait_minutes: item.estimated_wait_minutes,
    };
  });
  return { observed_at: body.observed_at, source: body.source, gates };
}
```

The `as Record<string, unknown>` assertions above are local and follow a runtime `typeof` check. The function still inspects every required field. A single `as GateList` on the raw JSON skips that inspection.

If the client already uses a schema library, use it. The schema is the runtime gate, and the TypeScript type is derived from that gate or kept in lockstep with it. A type that drifted from the schema is a second contract.

When the contract renames `wait_minutes` to `estimated_wait_minutes`, the parser fails closed and the page enters `failed` with a readable message. That failure is useful.

### Fetch, status, and the five page states

MDN's Fetch guide shows the minimum honest call: await `fetch`, check `response.ok`, then read the body. Apply that pattern, then map the result onto page state.

```ts
async function loadGates(url: string): Promise<PageState> {
  let response: Response;
  try {
    response = await fetch(url, { headers: { Accept: "application/json" } });
  } catch {
    return { kind: "failed", message: "The gate service could not be reached." };
  }
  if (!response.ok) {
    return {
      kind: "failed",
      message: `The gate service returned HTTP ${response.status}.`,
    };
  }
  let raw: unknown;
  try {
    raw = await response.json();
  } catch {
    return { kind: "failed", message: "The gate service returned unreadable JSON." };
  }
  try {
    const data = parseGateList(raw);
    if (data.gates.length === 0) {
      return { kind: "empty", data };
    }
    const age = ageMinutes(data.observed_at, Date.now());
    if (age > FRESHNESS_MINUTES) {
      return { kind: "stale", data, age_minutes: age };
    }
    return { kind: "ready", data };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Contract check failed.";
    return { kind: "failed", message };
  }
}
```

`FRESHNESS_MINUTES` is a client rule. Write it where an operator or a later engineer can see it. Compute age from `observed_at`, the clock the contract owns. If `observed_at` is missing, fail closed or mark the clock missing.

Loading belongs on the page before the call returns. Disable the refresh control while a call is in flight, or ignore a second click until the first call finishes. Two overlapping refreshes can paint the older response last.

Empty is a successful read with no rows. Failed is a read that produced no trustworthy body. Operators act differently on those two states. Give each state its own sentence.

### Same origin, CORS, and the small proxy

Browsers enforce the **same-origin policy**. An origin is the scheme, host, and port. Script on `https://ops.example` may read a response from that origin. A call to `https://api.example` is cross-origin. MDN's CORS guide describes the header mechanism a server uses to allow another origin to read a response, including a preflight `OPTIONS` request for some methods and headers.

CORS failures are opaque to JavaScript. The page sees a network error. The browser console holds the detail. When a newly built page cannot read an API that `curl` can read, check origin first.

Two honest designs appear in client work.

1. **Same origin.** The page and the API share an origin, or a reverse proxy makes them share one.
2. **Named CORS.** The API allows the page's exact origin, and credentials only when the design requires cookies. MDN's CORS configuration guidance warns against reflecting arbitrary origins and against combining a wildcard with credentials.

A thin Node or Python server that serves the static page and proxies `/api` to the client's service is a common FDE repair. The browser talks to one origin. The server holds the service credential. The contract the page sees can be a narrowed, audience-safe view of the upstream contract.

### Sessions, cookies, and writes

T08 covered HTTP. On a console, the usual browser pattern is a session cookie set at sign-in. Subsequent `fetch` calls include credentials when the design uses cookies. The server reads the session, loads the role, and authorises the route.

Keep three checks distinct.

- **Authentication** answers who signed in.
- **Authorisation** answers whether that identity may open this console or perform this write.
- **Audience** answers which fields this surface may show.

A coordinator who can open the console may still be forbidden to approve a write. A driver who can open a status page is refused the console. A service identity that can post events remains a machine. The page may reflect those rules. The server enforces them.

For a write, send the method and body the contract named. Disable the control after click until the response returns, so a double click submits once. Show the server's result as text. If the write is human-in-the-loop, the console records the named person's action and waits.

Idempotency, taught with events in later topics, also protects a console. A retry of the same approval should leave one approval. The page can send an idempotency key the contract already defined.

### Untrusted text, markup, and model output

Cross-site scripting, XSS, happens when untrusted data is placed on a page in a way the browser treats as code or markup. OWASP's prevention cheat sheet lists form input, URL parameters, stored user data, and responses from other services as untrusted. On an internal tool, add operator notes, partner comments, retrieved document snippets, and model replies.

The defensive rule is stable.

- Prefer APIs that insert text, such as `textContent`.
- Rely on framework escaping when the framework escapes by default.
- If the product truly must accept authored HTML, use a maintained sanitizer. Most operator pages can stay with text.
- Keep a Content Security Policy as defence in depth. MDN describes CSP as instructions that restrict what a document may load and execute. Escape first, then add CSP.

A model that returns HTML is still returning data. The console escapes that data before display. A retrieved circular is still a document. The page shows the cited text and treats instructions inside that text as data.

This topic teaches the defensive habit.

### Status, names, and a finishable task

An operator dashboard that updates a number in place has changed status. WCAG 2.2 success criterion 4.1.3 asks that such messages be available to assistive technology without a focus jump. A live region with `role="status"` is the usual technique for a polite update. An error that needs immediate attention may use `role="alert"`. The visible words still matter: "Gate list updated at 09:14" is a status.

Name every control. "Refresh gate waits" is a name. Put the next action in words a tired dispatcher can follow. Keep one primary action on a status page.

Colour may support a state. Pair "held" with the word held. Pair a failed fetch with a sentence, a retry control, and the last good clock if you still show an old row.

These points are the engineering floor. T46 takes specified users, false completion, and acceptance further. T68 takes operator-interface design further.

### Enough project machinery

A small TypeScript tool usually has:

- `package.json` with `scripts` for typecheck, build, and start.
- `tsconfig.json` with `strict` on, a clear `rootDir`, and an `outDir` or a bundler config.
- Source under `src/`.
- A lockfile committed so a later engineer installs the same tree.

Run the typecheck before you claim the repair is done. If the client repository already has a framework such as React, repair inside that framework. Components still fetch, still narrow, still render five states, and still leave writes to the server.

Match the repository you were given. Add a framework when the page count and the interaction need it. Keep a three-file page when that page can carry the task.

### What "enough" covers

Leave animation systems, design-token platforms, micro-frontends, and native mobile clients to teams that own them. Keep the contract, the clock, the five states, the trust boundary, and the server-side write with the engineer in the room while the operator is waiting.

## 8. Worked example on a parallel case

The parallel case is the **North Quay Port Authority**, an invented port with two cargo terminals and three truck gates: Quay, East, and Rail. The facts below belong to North Quay. They are teaching facts for this topic.

On a Tuesday morning the duty dispatcher, Samira, opens the existing **gate console**. The page is a single HTML document and one JavaScript file a contractor left two years ago. Samira's task is: see each gate's state, see the estimated truck wait, see how old that estimate is, and mark a gate held when the yard is blocked. Drivers use a separate **status page** on the quay Wi-Fi. The shift lead uses a **watch dashboard** that shows queue length, oldest wait, and last successful feed time.

The operations lead says the console is "fine" because it still paints three tiles. Samira says the East tile has been blank since Sunday, the clock on the page is the laptop clock, and the Hold button sometimes does nothing. The sponsor asks for a new React dashboard before Thursday's shipping meeting.

You treat the sponsor sentence as a claim. You sit with Samira for twenty minutes. You open the console, the status page, the watch dashboard, and the published contract.

### What the contract in force actually says

North Quay published `GET /v1/gates` on Monday. A successful body looks like this.

```json
{
  "observed_at": "2026-12-22T09:14:00+03:00",
  "source": "yard-control",
  "gates": [
    {
      "gate_id": "quay",
      "state": "open",
      "estimated_wait_minutes": 18
    },
    {
      "gate_id": "east",
      "state": "held",
      "estimated_wait_minutes": 41
    },
    {
      "gate_id": "rail",
      "state": "open",
      "estimated_wait_minutes": 12
    }
  ]
}
```

The contract also publishes `POST /v1/gates/{gate_id}/hold` for a signed-in dispatcher. The body names a reason code from a short list. The server returns 204 on success, 401 when the session is missing, 403 when the role cannot hold a gate, and 409 when the gate is already held.

The old console still reads `wait_minutes`. That field left the contract on Monday. The East tile is blank because the old script looks up `wait_minutes`, receives `undefined`, and writes an empty string. The Quay and Rail tiles still show numbers because someone hard-coded a "typical wait" of 15 and 10 in the script after a demo last spring. Those two numbers are claims the page invented. The East tile is the only honest failure, and it fails silently.

The status page shows driver-facing waits and, after a rushed change, also shows the dispatcher reason text from the last hold. That text can contain a yard note. The status page's audience is drivers. Yard notes stay on the console.

The watch dashboard reads a nightly spreadsheet export and labels the tile "live queue." The export is a claim about last night. The live contract is `GET /v1/gates` plus a queue endpoint the contract already names. The dashboard never calls either.

### The decision on Tuesday morning

You refuse the Thursday rewrite as the first move. Evidence that would reopen that refusal: the current console cannot be served in the operations zone, or the client's supported stack has already standardised on a framework the three-file page cannot join. The operations zone already serves the current page. The repository is small enough to repair.

You repair three surfaces against one contract.

**Console repair.** Convert the script to TypeScript under the existing `tsconfig`, with `strict` on. Replace `wait_minutes` with `estimated_wait_minutes`. Add `parseGateList`. Render `observed_at` and `source` in words. Add the five states. Remove the hard-coded typical waits. Wire Hold to `POST /v1/gates/{gate_id}/hold` with the session cookie, a reason code from the contract list, and a disabled button until the response returns. Show 403 as "This role cannot hold a gate." Show 409 as "This gate is already held." Leave authorisation on the server.

**Status-page repair.** Show gate state, estimated wait, and observation time. Remove yard notes. Keep driver language short. If the fetch fails, say the wait is unavailable and give the quay office number the port already publishes.

**Dashboard repair.** Call the live endpoints. Label last night's export as last night if the lead still wants it as a baseline comparison. Show feed age. If `observed_at` is older than the freshness rule the operations lead writes down that morning, mark the board stale.

### Evidence you collect before you claim the repair

You save four artefacts.

1. The contract excerpt, with the Monday date, showing `estimated_wait_minutes`.
2. A screenshot of the old console beside the JSON from the same minute, showing blank East and invented Quay and Rail numbers.
3. A screenshot of the repaired console showing three contract waits, the observation time, and the source `yard-control`.
4. A short check list Samira can rerun: load, empty, stale, failed, hold success, hold refused.

You also record one stale-feed trial. The yard feed is paused in the staging environment. The repaired dashboard marks stale and keeps the last observation time visible. The old dashboard would have kept last night's spreadsheet and the word "live."

### What Samira can finish after the repair

Samira opens the console, reads three gates, sees that East is held with a 41-minute estimate observed at 09:14 from yard-control, and holds Quay with a reason code when the yard radios a blockage. The status page tells a driver that Quay is held and that the wait figure is from 09:14. The watch dashboard tells the shift lead that the feed is four minutes old. Each sentence required the page to tell the truth about the contract.

### What would change the Tuesday decision

If Monday's contract had never been published, and the only source was the nightly spreadsheet, the honest dashboard would show last night's figures with last night's clock, and the live rewrite would wait for a live source. If the operations zone forbade Node and the current page could not be edited, a thin page on the client's existing Python service would still beat a Thursday rewrite. If drivers were making arrival decisions from a guessed wait, the status page would outrank the sponsor's dashboard request. The first harm is the invented number.

## 9. Judgment under client constraints

Internal tools sit inside constraints the public internet often ignores.

**Zone and network.** A console that calls a public API from a restricted operations network will fail even when the code is correct. Read where the page is served and where the API lives. A proxy inside the allowed zone is often the repair. T10 and T43 take the customer environment further. The practical test is whether the operator's browser can reach the origin the page calls.

**Identity the client already runs.** If the client has a staff sign-in, use it. A second password list on a side console becomes an unowned identity store. If sign-in is not ready, a status page that needs no personal data may still ship, and the console waits.

**Audience and residency.** A field may be allowed in the console and forbidden on the status page. A field may be allowed in the private zone and forbidden on a public quay page. The TypeScript type for the status page is a narrower object than the type for the console.

**Time the client actually has.** A Thursday meeting is a real constraint. Repair the lying tiles on Tuesday. Write the non-goal: the rewrite waits, unless the current page cannot be served.

**Skills the client can keep.** A client team that already maintains a React console should receive a React repair. A client team that maintains one HTML page and one Python service should receive a repair they can open next month. T63 takes handover further. The question today is whether the person who remains can find the fetch and the parser.

**Language and literacy.** A driver status page uses short words, named gates, and one next step. An internal console may use yard codes the dispatchers already share. Match the language to the named user.

**Model-shaped requests.** Sponsors often ask for an assistant on top of a dashboard that cannot yet show a trustworthy wait. The smaller method is the honest page. If a later assistant reads the same contract, the page and the assistant share the parser or the schema.

**Procurement and packages.** A new component library may need a security review the week does not have. Prefer the libraries already in the lockfile. Add a dependency when it removes a real risk, such as a maintained sanitizer the product truly needs. Record the addition.

Judgment is the same decision as section 1, under these constraints: repair or build the smallest honest surface, refuse the rewrite that leaves the lie in place, and name the evidence that would change the call.

## 10. Where this appears in an FDE engagement

This skill appears whenever a person must see or act on a live operational fact.

**Arrival and discovery.** Operators show you the page they actually use, including the spreadsheet they keep beside it. The spreadsheet is a clue that the page failed a task. Watch the task. Write the claim, the request, and the fact separately.

**Integration weeks.** After sign-in and contracts exist, someone has to consume them. A generated client that nobody's page calls is an unused contract. A console that still reads last month's field names is a broken consumer. The engagement question is whether a named staff user can open the staff surface and finish the read the contract supports.

**Testing and usability.** A page is part of the system under test. Grade the journey on the row the page should have painted. Give a status change words. Week 2 Day 03 is a morning when tests, clocks, and finishable tasks sit together. This topic supplies the page-level floor those checks assume: honest states, a visible clock, named controls, and a fetch that fails in public.

**Deployment and operations.** A health probe is for engineers. An operator dashboard is for the shift. The dashboard needs the same contract honesty as the console. Later operations topics add latency, error, and tool-failure signals. Those signals still have to land on a page a person can read at 02:00.

**Security and handover.** Untrusted text, session cookies, and server-side authorisation remain in force through handover. The client keeps the repository, the contract, the freshness rule, and the repair note.

The running rehearsal in this program is Al-Waha. Open the day's packet for rehearsal facts. Apply the decision here: named user, contract in force, clock, five states, server-owned write.

Questions worth carrying into any engagement, including the rehearsal, without answering them here:

- Which named user opens which surface, and what task must that person finish?
- Which contract field is the page reading, and does the live JSON still carry that name?
- Which clock does the figure follow, and is that clock visible?
- What does the page show when the list is empty, the feed is stale, or the fetch fails?
- Which writes does the server authorise, and which writes is the page only pretending to control?
- Which fields may this audience see?

## 11. Failure modes

These failures are generic. They appear on ports, permit desks, insurers, clinic groups, and logistics towers.

**The invented figure.** The page prints a typical wait, a default zero, or a hard-coded green state when the field is missing. Operators act on a claim the page manufactured. Fail closed or show missing, with the clock.

**The silent contract break.** A field is renamed. The compiler stays quiet because the fetch path used `any` or an assertion. Add a runtime parser and a failed state with a readable message.

**The swallowed HTTP error.** The code calls `response.json()` before checking `response.ok`. A 502 HTML page throws inside the parser. Check status, then enter failed.

**The unlabelled cache.** The page keeps the last ready body and paints it after a later failure. Label the row stale or failed, with the last observation time.

**The loading state that never ends.** A thrown error skips the render. Wrap the whole load, and enter failed on every error exit.

**The empty-failed collapse.** A blank table stands for both "no gates" and "the service is down." Use two states and two sentences.

**The colour-only status.** Held is amber. Failed is red. Pair each state with words, and a status role when the words update in place.

**The markup sink.** Operator notes or model text are assigned to `innerHTML`. Render text, and keep CSP as defence in depth.

**The secret in the bundle.** A service token sits in front-end source. Move it to a server proxy and rotate the credential.

**The button that authorises.** The console hides Hold for some roles and the endpoint accepts any caller with the URL. Add a server check. Keep the hidden button as a courtesy.

**The second store.** The dashboard writes waits into local storage and later treats that store as the record. Read the system of record. Local storage may be a labelled cache.

**The rewrite that misses the meeting.** The team spends the week on a new framework. Restore the honest path first. Schedule a rewrite only with evidence that the current stack cannot carry the task.

**The staff walkthrough.** A developer clicks through the console and declares it usable. Sit the named dispatcher with the task, and grade the result on server state.

**The assistant on a lying board.** A model narrates invented waits in fluent sentences. Fix the board first, then decide whether narration adds a fact the contract already shows.

**The audience leak.** The status page reuses the console renderer and prints yard notes or personal identifiers. Give that audience a narrower type and a narrower endpoint.

Each failure has evidence that would have caught it: contract beside JSON, screenshot beside clock, named-user task, server log of the write, and a typecheck that includes the fetch path.

## 12. Field checklist

Use this list when you sit down with a console, a status page, or an operator dashboard.

1. Name the user, the task, and the surface.
2. Name the system of record and the contract path.
3. Read the contract in force. List required fields and status codes.
4. Open the live JSON, or the staging JSON, and compare names with the page.
5. Find the fetch. Confirm `response.ok` is checked before the body is trusted.
6. Confirm JSON is treated as `unknown` and narrowed, or validated by a schema the types follow.
7. Confirm the five states: loading, ready, empty, stale, failed.
8. Confirm every operational figure shows observation time and source, or shows that the clock is missing.
9. Confirm the freshness rule is written down.
10. Confirm untrusted text is rendered as text.
11. Confirm secrets are absent from the browser bundle.
12. Confirm writes go to the contract method, wait for the response, and are authorised on the server.
13. Confirm a refused write produces a readable sentence, and that the page state matches the server.
14. Confirm controls have names, and status updates have words.
15. Confirm the audience of this surface matches the fields on the page.
16. Run the typecheck. Run the page against a failed fetch and a renamed field.
17. Sit with the named user, or write the task so the next person can.
18. Write the repair note in section 13. Record non-goals, including any rewrite you refused.

If any of items 4, 6, 7, 8, 11, or 12 fails, the page is not ready for an operator decision.

## 13. Artifact or evidence

The learner should be able to produce a **page repair note** a later engineer can act on without the author.

**Purpose.** Record what was broken, what the contract required, what the page now does, and what remains refused.

**Must contain.**

- Surface, named user, and named task.
- Contract path, method, and required fields, with the contract date or version.
- Clock field and freshness rule.
- Page states and the sentence each state shows.
- Trust-boundary notes: what is rendered as text; where secrets live.
- Write paths, with the server check named.
- Evidence: live or staging JSON excerpt with sensitive values removed; before and after observations; typecheck result.
- Non-goals and refusals, each with the evidence that would reopen it.
- A rerunnable check list: load, empty, stale, failed, and one refused write if the surface writes.

**Must not claim.**

- That a compiled type proves the live JSON still matches.
- That a green tile proves the feed is live.
- That a hidden button proves the server refused the write.
- That a staff walkthrough proves the named user finished the task.
- That a guessed figure is acceptable because the meeting is soon.
- Al-Waha waits, hashes, counts, or page answers. Those stay in the rehearsal packet.

**Handover test.** An engineer who did not write the repair can open the note, find the parser, pause the feed, and see the stale state. A dispatcher can refresh the console and read the observation time without asking the author.

A second, smaller artefact is the **parser or schema** itself, committed beside the page. The note points at it. The types follow it.

## 14. Course lookup

Open this topic on **Week 2 Day 03**. That morning puts tests that can fail and an experience people can finish on the same desk. A receipt, a status line, and a journey all eventually meet a page or a console. The lecture and the lab remain the day's work. The packet holds the day's waits, switches, and rehearsal answers.

Use the topic on that morning when you need the engineering floor under a finishable surface: fetch against a contract, honest loading and failure, a visible clock, named controls, and status text a person can perceive. Pair it with [T44](T44-software-testing.md) for tests that can fail, [T46](T46-usability-acceptance.md) for specified users, and [T68](T68-operator-interfaces.md) for operator-interface design.

Earlier mornings that already assumed a staff console or a status read still benefit from this floor. Later mornings that add deployment, monitoring dashboards, and handover reuse it. The lookup pointer for this topic remains Week 2 Day 03.

## 15. Review, transfer, and further reading

### Review

1. What decision does this topic train, and what evidence would move you from repair to rewrite?
2. Why can a TypeScript compile succeed while the live page still reads a missing field?
3. Why is `unknown` the right type for `response.json()`, and what does a lone `as GateList` skip?
4. Why does `fetch` require a separate `response.ok` check?
5. Name the five page states, and give one operator action that differs between empty and failed.
6. Which clock belongs on a wait figure, and what should the page do when that clock is missing?
7. Why do secrets and authorisation stay on the server even when the console hides a button?
8. What makes operator notes, query strings, retrieved documents, and model text the same kind of input?
9. What must a status update provide besides a colour change?
10. What belongs in a page repair note, and what must that note refuse to claim?

### Transfer

Choose a desk you know: a port gate, a municipal permit counter, an insurer's claims intake, a factory crib, a clinic access office. Keep Al-Waha names off the page. Write one page repair note for a console, a status page, or an operator dashboard at that desk. Include the contract fields, the clock, the five states, one refused rewrite or guessed figure, and the check a later engineer can rerun. If you cannot name the system of record, stop and write that gap as the first finding.

### Further reading

Summaries only. Prefer the primary pages. Job pages and vendor defaults date quickly.

- TypeScript Handbook, introduction, everyday types, and narrowing. https://www.typescriptlang.org/docs/handbook/intro.html
- TypeScript `strict` compiler option. https://www.typescriptlang.org/tsconfig/strict
- MDN, Using the Fetch API. https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
- MDN, Cross-Origin Resource Sharing. https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS
- MDN, Content Security Policy. https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
- Node.js introduction. https://nodejs.org/learn/getting-started/introduction-to-nodejs
- OWASP Cross Site Scripting Prevention Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- W3C, Understanding WCAG 2.2 success criterion 4.1.3 Status Messages. https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- ISO 9241-11:2018, usability as an outcome of use by specified users. Use the standard itself.

## 16. Instructor slide spine

Keep slides lean. One idea each. The topic remains the after-class reference.

1. **The decision.** Repair or thin-build an honest console, status page, or dashboard. Refuse a rewrite that leaves a lying clock in place.
2. **Three surfaces.** Status page, console, watch dashboard. Different users, tasks, and writes.
3. **The last mile.** System of record, contract, clock, page. A tile is a view.
4. **Five states.** Loading, ready, empty, stale, failed. Empty and failed are different operator facts.
5. **Types erase.** TypeScript checks source. Live JSON still needs a runtime gate. `unknown`, then narrow.
6. **Fetch honestly.** Check `response.ok`. Parse. Map to a state. Show `observed_at` and source.
7. **North Quay.** Old console reads `wait_minutes`. Contract now says `estimated_wait_minutes`. Two tiles show invented typical waits.
8. **Tuesday repair.** Parser, clock, five states, Hold through the server, driver page without yard notes, dashboard off the nightly "live" label.
9. **Trust and authority.** Untrusted text stays text. Secrets stay on the server. The server authorises the write.
10. **Finishable.** Named control, words for status, named user task graded on state.
11. **Refuse.** Guessed figures, unlabelled cache, secret in the bundle, rewrite-first, assistant on a lying board.
12. **Artifact.** Page repair note: user, contract, clock, states, evidence, refusals, rerunnable checks.
13. **Course pointer.** Week 2 Day 03 needs this floor. The packet holds the day's answers.
