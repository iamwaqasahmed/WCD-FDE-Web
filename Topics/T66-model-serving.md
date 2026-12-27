# T66 — Production model serving

This topic is about **serving a registered model under quota, latency, and cold start**. The decision it trains is: how chat and batch share a pool, which hash is live, which zone may see the work, and what evidence would change a serving plan.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Serving** is the production path that turns a request into tokens. A registered model hash is loaded. A request is prefilled and decoded. Requests may be batched. A **quota** is the hard pool of accelerators or contracted capacity. A **cold start** is the wait while a new process loads weights before it can take a request. Chat and batch often share that pool. If batch takes the whole pool, the live desk misses its latency. If a cold start begins at the peak, the first requests of the surge wait on a loading process.

The decision this topic trains has four parts.

1. **Which artifact is live.** Serve only a hash the model register approves. The probe reports that hash. An alias, a notebook path, or an unapproved file is refused.
2. **How the pool is shared.** Reserve capacity for chat. Let batch borrow unused reserve. Return the reserve when a chat turn arrives. Keep private work in the private zone.
3. **How cold start and price are handled.** Pre-scale if a cold start would miss the budget. Record today's price. Yesterday's price is a claim.
4. **What evidence would change the plan.** Chat latency leaving its budget. A probe reporting the wrong hash. A residency ruling. A cold-start measurement. A price sheet that moved. A batch that can wait.

A **claim** is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. "The faster public model can take the backlog" is a claim until zone, hash, and latency are checked. A **model register** is the system of record for which model artifact may be served. [T34](T34-lora-model-register.md) carries the register. This topic carries the live path.

The topic is done when a later reader can see the live hash, the chat reserve, the cold-start plan, the zone, and the capacity table priced at today's rate.

## 2. Why an FDE needs it

A forward deployed engineer leaves a system the client can run under the client's quota. Week 2 shipped a probed service. Week 3 served a registered adapter inside a GPU quota. Week 4 Day 03 asks whether serving can hold live-desk latency while a campaign backlog runs. A campaign batch can starve chat. A cold start can miss the first requests of a peak. A faster public model can still be a residency incident.

vLLM and similar engines are production machinery, not a certification track. Continuous batching, prefill versus decode, and paged attention are serving ideas the FDE must be able to explain to an operator. The client does not need a research lecture. The client needs a live desk that holds its latency, a batch that finishes inside its window, and a probe that reports the hash.

[T48](T48-deployment-release.md) ships a named, probed, hashed service. [T51](T51-cost-capacity.md) estimates cost and keeps a reserve. This topic is the serving mix: chat, batch, cold start, hash, and zone together.

A weak engineer sends private batch to a public model because it is faster today, lets batch consume the pool, and prices the plan at yesterday's rate. A professional engineer pins the hash, reserves chat, pre-scales from the forecast, keeps private work private, and rebuilds the table at today's price.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define serving as the production path from request to tokens.
2. Separate prefill from decode, and name the two chat clocks those phases create.
3. Explain static batching, dynamic batching, and continuous batching as serving acts.
4. Treat paged attention as a serving idea: key-value blocks, preemption, stall or recompute.
5. Reserve enforceable capacity for chat when batch shares the pool.
6. Define cold start, and pre-scale from a forecast so readiness completes before the peak.
7. Serve only a registered hash, and require the probe to report it.
8. Keep private work in the private zone, including a temporary backlog.
9. Record tokens, latency, and today's price in a capacity table.
10. Produce a capacity and serving note a later operator can follow.

## 4. Prerequisites

Read these topics first.

- [T48 — Deployment, serving, and release](T48-deployment-release.md). Artifact identity, probe, secrets, rollback. Serving assumes a named release.
- [T51 — Cost, capacity, and procurement timing](T51-cost-capacity.md). Quota, reserve, today's price, lead time. Serving spends that capacity.
- [T34 — Model adaptation, LoRA, and the model register](T34-lora-model-register.md). Only a registered approved hash may run.

Useful neighbors: [T29](T29-llm-fundamentals.md) for tokens and context; [T43](T43-hybrid-environments.md) for zones; [T49](T49-observability.md) for latency split by load; [T50](T50-reliability-failover.md) for degrade; [T11](T11-cloud-containers-cicd.md) for the runtime; [T66](T66-model-serving.md) is this page.

You should already be able to separate a claim, a request, and a fact.

## 5. Mental model

Hold seven objects, and keep them separate.

The first object is the **registered hash**. The artifact the register approves. Serving loads that hash. The probe reports it.

The second object is the **serving pool**. Accelerators or contracted capacity. One hard pool. Competing loads.

The third object is the **chat path**. Live desk turns. Latency budget. Needs a reserve.

The fourth object is the **batch path**. Campaign letters, nightly extracts, backfills. Can wait more than chat. Must still finish inside its window. Must stay in the allowed zone.

The fifth object is the **prefill and decode**. Prefill reads the prompt. Decode emits tokens. A long letter prefill on a shared process is a live-desk event.

The sixth object is the **cold start**. Load weights, warm caches, pass readiness. Reactive scaling that starts at the peak misses the first minutes.

The seventh object is the **capacity table**. Quota, reserve, batch window, cold-start time, today's price, refused options.

```text
request
   |
zone check  ->  private work stays private
   |
hash check  ->  registered hash only
   |
chat reserve held
   |
prefill, then decode  (batching as designed)
   |
probe reports hash and readiness
   |
capacity table at today's price
```

Goodput that meets chat latency is the live-desk measure. Raw throughput that breaks that latency is a batch victory and a desk failure.

## 6. Decision rules

Use these rules when a surge, a campaign, or a serving review asks how the pool will be shared.

**Rule 1. Serve the registered hash only.** Weak move: load "the latest notebook."

**Rule 2. The probe reports the hash.** Weak move: a green probe with no artifact identity.

**Rule 3. Reserve chat capacity.** Weak move: one pool, first come first served, until chat complains.

**Rule 4. Batch may borrow unused reserve.** Return it when chat arrives. Weak move: a permanent batch lock on the whole pool.

**Rule 5. Pre-scale if cold start would miss the budget.** Weak move: start the new process at the peak.

**Rule 6. Keep private work in the private zone.** A temporary copy is still a copy. Weak move: send the backlog to a public model until it clears.

**Rule 7. Split mixed files before any call.** Weak move: one campaign file, mixed public and private rows, one endpoint.

**Rule 8. Record today's price.** Weak move: a plan that closes on yesterday's rate.

**Rule 9. Cache public answers when the circular is unchanged.** Cached public answers spend no model call. Weak move: regenerate every public FAQ.

**Rule 10. Measure chat and batch separately.** Combined accelerator busy-ness can stay high and uninformative. Weak move: one utilisation number as the desk's health.

**Rule 11. Name degrade.** If the pool cannot hold both, say what still works. Weak move: silent chat collapse.

**Rule 12. Write the serving note.** Hash, reserve, cold start, zone, price, refused options. Weak move: a verbal "we scaled."

Evidence that would change the plan includes a latency measurement, a probe hash, a residency ruling, a cold-start time, a new price sheet, and a batch window that can move. A vendor speed claim on a public endpoint leaves residency unchanged.

## 7. Foundations at working depth

### 7.1 Serving is production

A notebook generate call is a demonstration. Production serving has identity, hash, quota, latency, batching, readiness, rollback, and a zone. [T48](T48-deployment-release.md) ships the service. This topic decides how that service spends the pool under mixed load.

### 7.2 Prefill and decode

**Prefill** processes the prompt and builds the key-value state. **Decode** emits tokens one step at a time, reading that state. Chat latency has two clocks: time to first token, and time per later token. A long campaign letter spends a long prefill. If that prefill shares the chat process without a reserve, the live desk waits behind the letter.

Operators need those two clocks on the board. A single average latency hides a prefill stall.

### 7.3 Batching

Three serving acts share a name.

| Act | What it does |
| --- | --- |
| Static grouping | The client or the job groups items before the call |
| Dynamic server batching | The server waits briefly to fill a batch |
| Continuous batching | The server adds and retires sequences as they finish |

An unbatched rate can miss a window even when the hardware is the same. Batching raises throughput. It can also raise chat wait if the batch is large and chat has no reserve. Write the batching choice beside the reserve.

### 7.4 Paged attention as a serving idea

Paged attention, as vLLM's public papers and docs describe it, stores key-value state in blocks rather than in one contiguous slab per sequence. The serving consequence: more sequences can share memory, and a full cache becomes a preemption event. Preemption stalls or recomputes. Chat goodput can fall even when the GPU looks busy. The FDE does not need to derive the paper. The FDE needs to know that a full key-value cache is an operating event, and that the board should show preemption or stall, not only utilisation.

### 7.5 Chat reserve

The live desk keeps an enforceable slice of the pool. When chat is idle, batch may borrow. When a chat turn arrives, the slice returns. The reserve is a serving control, not a hope. [T51](T51-cost-capacity.md) names the reserve as a capacity rule. This topic implements it on the serving path.

Measure chat latency on the chat load. A combined busy-ness figure cannot show a starved desk.

### 7.6 Cold start and pre-scale

Cold start includes pulling the image if needed, loading weights, warming, and passing readiness. A process that has started is not yet a process that can take a request. Readiness gates traffic. [T48](T48-deployment-release.md) carries probes.

If the forecast names a peak, start early enough that cold start completes before the peak. Reactive autoscaling remains a backstop. It is a weak primary plan when cold start is long.

### 7.7 Hash and register

The register names base, adapter, hash, approval, zone, and status. Serving reads the register. Rollback serves the previous approved hash. The probe reports the live hash so an incident can see what actually ran. [T34](T34-lora-model-register.md) and [T52](T52-incidents-runbooks.md) meet here.

### 7.8 Zone and mixed files

Private letters stay on the private pool. Public leaflets may use a public model when the ruling allows. A campaign file that mixes both is split before any call. A temporary public copy of private letters is a residency incident. [T43](T43-hybrid-environments.md) follows every copy. Serving is one of those copies.

### 7.9 Price and today's sheet

Token and accelerator prices move. A capacity table priced at yesterday's external rate is unfinished. Record the date of the sheet. Finance owns the budget. The FDE writes the table. Invent no price in this topic; a real engagement reads the client's sheet.

### 7.10 Cache, degrade, and public answers

A public FAQ whose circular has not changed may be served from cache. The cache drops when the circular changes. [T49](T49-observability.md) carries that freshness. If the private pool cannot hold chat and batch, degrade: keep chat, queue batch, or lengthen the batch window. Write the degrade. Do not silently send private batch away.

### 7.11 Healthcare stays operational

When the client is clinical, patient letters stay in the private zone. A clinician assigns urgency. Serving capacity is an operating design. Give no care protocol.

### 7.12 Tokens, goodput, and the capacity table

Record tokens in and tokens out, chat latency, batch completion against the window, and cost at today's price. Goodput is completed work that met the latency or window rule. Raw tokens per second can rise while chat goodput falls. The table shows both loads. Invent no figure in a teaching note; a real engagement measures.

### 7.13 Autoscaling as backstop

Reactive autoscaling watches a metric and starts processes. If cold start is long, reactive scale misses the peak. Pre-scale from the forecast. Keep reactive scale as a backstop for an unexpected rise. Write both. A plan that only says "the autoscaler will handle it" is unfinished when cold start exceeds the first minutes of the surge.

### 7.14 Readiness versus liveness

Liveness asks whether the process is alive. Readiness asks whether it can take a request. A process still loading weights may be live and not ready. The probe the board watches for traffic is readiness. [T48](T48-deployment-release.md) carries probes. Serving adds the hash to that report.

### 7.15 Rollback of a hash

Rollback serves the previous approved hash. The serving note names that hash. An incident that cannot say which hash was live cannot roll back honestly. The register, the probe, and the rollback target agree.

### 7.16 Private quota as a hard pool

A private quota is a hard pool. Borrowing a public model is not extra quota for private work. If the pool cannot hold the mix, change the mix: reserve chat, queue batch, lengthen the window, or rent capacity the lead time allows. Write the trade. [T61](T61-delivery-judgment.md).

### 7.17 Prefill and decode

Prefill reads the prompt. Decode writes tokens. A long letter in prefill can stall other chat turns if the pool has no reserve. Name the two clocks when the latency budget is tight.

### 7.18 Continuous batching

Production engines batch decode steps across requests. Throughput can rise while a single chat turn waits longer. Measure chat latency, not only tokens per second.

### 7.19 Registered hash

The probe reports the live hash. An unregistered adapter is not served. [T34](T34-lora-model-register.md) and [T48](T48-deployment-release.md).

### 7.20 Cold start

A cold start loads weights and warms the engine. If the first requests of a peak would miss the budget, pre-scale from the forecast. [T28](T28-forecasting.md).

### 7.21 Zone

Private batch stays in the private zone. A faster public endpoint does not win against residency. [T43](T43-hybrid-environments.md).

### 7.22 Today's price

Record the date of the price sheet. Invent no price in this topic.

### 7.23 Healthcare stays operational

Patient letters stay in the private zone. Serving capacity is an operating design. Give no care protocol.

### 7.24 Chat reserve and registered hash

Prefill reads the prompt. Decode writes tokens. Continuous batching can raise throughput while a chat turn waits longer. Measure chat latency, not only tokens per second. Keep a chat reserve. Batch borrows unused capacity, then returns it.

The probe reports the live hash. An unregistered adapter is not served. If cold start would miss the first requests of a peak, pre-scale from the forecast.

Private batch stays in the private zone. A faster public endpoint does not win against residency. Record the date of the price sheet. Invent no price.

If the private pool cannot hold chat and batch, degrade: keep chat, queue batch, or lengthen the batch window. Write the degrade. Do not silently send private batch away.

When the client is clinical, patient letters stay in the private zone. Give no care protocol.

### 7.25 Capacity table

The capacity note names the live hash, the chat reserve, the batch window, the cold-start plan, the zone, and the date of the price sheet. Combined utilisation is not health if chat latency is already missing the budget. Private work stays in the private zone.

### 7.26 Probe, hash, and degrade

The probe reports the live hash and whether chat is inside the latency budget. An unregistered hash fails the probe. If the pool cannot hold chat and batch, degrade in writing: keep chat, queue batch. Do not silently send private batch to a public model. Record today's price sheet date.

### 7.27 Shared pool

Chat and batch share accelerators. Chat keeps a reserve. Batch borrows unused capacity and returns it. Cold start is planned from the forecast. Private batch stays private. The probe reports the registered hash.

### 7.28 Serving note

The serving note names hash, reserve, batch window, cold-start plan, zone, degrade, and price-sheet date. Chat latency is the live budget. Combined utilisation is not health. Private work stays private. The probe reports the registered hash.

### 7.29 Live path

The live path serves the registered hash, keeps a chat reserve, plans cold start, stays in the allowed zone, and records today's price. Batch does not starve chat. Degrade is written. The probe reports the hash.

### 7.30 Prefill, decode, and the chat budget

Prefill reads the prompt. A long letter can occupy the engine while other chat turns wait. Decode writes tokens one step at a time. Continuous batching can raise tokens per second and still miss a chat latency budget if the pool has no reserve. The serving note therefore records chat latency, not only throughput. A campaign batch that is allowed to fill the pool is a refused design when the live desk has a latency promise.

Cold start is a separate clock. Loading weights and warming the engine can miss the first requests of a peak. If the forecast says the peak will arrive before a cold replica is ready, pre-scale. [T28](T28-forecasting.md). The probe still reports the registered hash after the scale-up. An unregistered adapter is not served because the queue is long. Private letters stay in the private zone even when a public endpoint is faster today. The probe reports the registered hash. Chat latency remains the live budget after the batch window opens. Combined utilisation is not health if that budget is already missed. The serving note records the hash, the reserve, the zone, and the date of the price sheet. The probe reports the registered hash.

## 8. Worked example on a parallel case

Cedarline Clinics is an invented private clinic group with a two-site private cloud. A screening campaign opens. Local clinics send referral letters in a burst. The patient-access desk still answers live chat. Both loads want the same small pool of graphics processors in the private cloud. Registered adapters run on one serving process. Public leaflet answers may use a stored cache. Patient letters stay in the private zone.

Mid-morning the operations lead asks to send the campaign letters to a faster external model until the backlog is gone, and says finance already priced that path yesterday.

The serving facts the team reads:

- The forecast names the campaign window and a peak at the opening of the campaign desk.
- The serving sheet records cold-start time.
- The board, split by load, shows chat latency leaving its budget while combined accelerator busy-ness stays high.
- Letters arrive one at a time.
- A candidate process started at the named peak is still loading weights.
- The capacity draft still uses yesterday's external rate.

The team refuses the external path for the letters. Those letters carry patient information. A temporary copy would still be a residency incident. The mixed campaign file is split. Patient rows stay on the registered local adapters. Chat rows that name a referral stay on that same local path. The live desk receives a reserved slice. When chat is idle, the batch borrows the unused slice. When a chat turn arrives, the slice returns. Letters are grouped so the local process can finish inside the forecast window. One new process starts early enough that cold start completes before the peak. Cached public answers spend no model call. The capacity table is rebuilt at today's external rate. A plan priced at yesterday's rate is returned as unfinished.

The live desk recovers. The campaign continues on the local pool. Finance receives a table with the refused options written beside the chosen ones. Invent no Cedarline latency or price figure in this topic; the parallel case teaches the decision.

## 9. Judgment under client constraints

Residency beats a faster public endpoint. Write the refusal.

A client may have a tiny quota. Reserve chat. Lengthen the batch window. Ask finance for a rental if lead time allows. [T51](T51-cost-capacity.md) and [T61](T61-delivery-judgment.md) carry that trade.

A vendor may quote a tokens-per-second figure from a different batch size and a different prompt length. Treat it as a claim. Measure on the client's mix.

An unregistered hash may score better on a notebook. The register wins.

When the client is clinical, keep patient text private. A clinician assigns urgency. Give no care protocol.

## 10. Where this appears in an FDE engagement

This topic appears on surge day, on any mixed chat-and-batch load, when a hash is served, and when a capacity table must tell the truth about today's price.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha quotas, hashes, prices, or measurements. When a course morning needs this idea, open the [course map](course-map.md). The lecture chapter still comes first. The lab still comes after the lecture.

On a later client, ask which hash is live, how chat is reserved, how long cold start takes, which zone holds the batch, and which price sheet the table used.

## 11. Failure modes

**Unregistered hash.** Notebook artifact in production.

**Probe without hash.** Green and unidentified.

**No chat reserve.** Batch starves the desk.

**Cold start at the peak.** First requests wait on loading weights.

**Public model for private batch.** Temporary copy as incident.

**Mixed file, one endpoint.** Public and private rows together.

**Yesterday's price.** The table closes on a replaced rate.

**Combined utilisation as health.** Chat latency hidden.

**Cache after a circular change.** Stale public answers.

**No degrade.** Silent collapse.

**Vendor speed claim as fact.** Different mix, different number.

**Clinical urgency on the serving path.** When the client is clinical, capacity work is treated as triage.

A weak engineer chases throughput. A stronger engineer holds chat latency, the hash, and the zone.

## 12. Field checklist

1. Registered hash pinned.
2. Probe reports the hash.
3. Chat reserve named and enforceable.
4. Batch borrow-and-return written.
5. Prefill and decode clocks on the board.
6. Batching choice written.
7. Cold-start time measured.
8. Pre-scale from the forecast.
9. Private work in the private zone.
10. Mixed files split.
11. Today's price on the table.
12. Chat and batch measured separately.
13. Cache freshness tied to the circular.
14. Degrade named.
15. Serving note written. When the client is clinical, patient text stays private.

## 13. Artifact or evidence

The learner should be able to produce a **capacity and serving note**.

**Must contain.** Live hash and register pointer. Probe fields. Quota. Chat reserve. Batch window and batching choice. Cold-start time and pre-scale plan. Zone split. Today's price and sheet date. Chat versus batch measures. Degrade. Refused options.

**Must not claim.** That a public model may take private batch because it is faster. That yesterday's price is today's. That combined utilisation proves the desk is healthy. That an unregistered hash may serve.

**Traceability.** A later operator can see which hash is live, how chat is reserved, when the extra process starts, and which rows may never leave the private pool.

## 14. Course lookup

Open this topic when a morning uses model serving, chat reserve, cold start, batching, or a mixed quota.

| Day | Why this topic |
| --- | --- |
| Week 4 Day 03 | The morning that typically needs this topic. T48 and T51 sit beside it. |
| Week 3 Day 02 | A registered adapter is served inside quota. |
| Week 2 Day 04 | A probed service is shipped. Serving later spends that path. |
| Week 4 Day 04 | Failover and degrade inherit the serving plan. |
| Weeks 5 and 6 | A real client proof that serves a model still needs hash, zone, and quota honesty. |

The lecture chapter still comes first. The lab still comes after the lecture. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What is serving, and how does it differ from a notebook call?
2. Why keep a chat reserve?
3. What must the probe report?
4. How do prefill and decode create two chat clocks?
5. What are the three batching acts?
6. What is cold start, and why pre-scale?
7. Why is a temporary public copy still a residency incident?
8. Why must chat and batch be measured separately?
9. Why rebuild the table at today's price?
10. What is paged attention as a serving idea?
11. What evidence would change a serving plan?
12. What must the serving note contain?
13. What must it not claim?
14. Where does private clinical text stay?

### Transfer prompt

Name the live path and the batch path of one model at work. Write the hash source, the reserve, and the zone. Leave confidential prompts and prices in the systems that hold them.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- vLLM public docs and PagedAttention papers, as serving background. Product pages date.
- Kwon et al., efficient memory management for LLM serving, public paper background.
- Course anchors: [T34](T34-lora-model-register.md), [T43](T43-hybrid-environments.md), [T48](T48-deployment-release.md), [T51](T51-cost-capacity.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Hash, reserve, cold start, zone, today's price.
2. **Serving is production.** Notebook generate is a demo.
3. **Registered hash.** The probe reports it.
4. **Prefill and decode.** Two clocks. Long letters stall chat.
5. **Batching.** Throughput can break chat latency.
6. **Chat reserve.** Batch borrows unused slice, then returns it.
7. **Cold start.** Pre-scale from the forecast.
8. **Zone.** Private batch stays private.
9. **Cedarline.** Campaign and chat share a pool. External path refused.
10. **Today's price.** Yesterday's sheet is unfinished.
11. **Refuse.** Unregistered hash. Combined utilisation as health.
12. **Artifact.** Capacity and serving note.
13. **Neighbors.** T34, T43, T48, T51.
14. **Course lookup.** Week 4 Day 03. Lecture first. Lab after.
