# T51 — Cost, capacity, and procurement timing

This topic is about **estimating cost before build, measuring it with quality, and buying against a real date**. The decision it trains is: which capacity plan and which rent-or-buy choice the deadline allows, and what evidence would change that choice.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Cost** is what the path spends to complete a task: tokens, accelerator time, reserved capacity, vendor calls, and the people's time the design still requires. **Capacity** is the shared pool that can do that work: graphics processors, quota, tokens per second, concurrent sessions, and the cold-start wait before a new replica can take a request. **Procurement timing** is the lead time between a purchase decision and a live, allowed capacity.

Token and inference cost is estimated in design, measured with quality, and tracked against budget. Chat keeps a reserve when a batch runs. A purchase that cannot arrive in time loses to a rental that can. Today's price is not yesterday's price. Lead time is a constraint.

The decision this topic trains has four parts.

1. **What to do.** Estimate cost per completed task before build. Measure cost beside quality. Keep a reserve for the live desk. Pre-scale before a forecast peak if cold start would miss the budget. Use today's price. Check lead time against the published date. Rent if buy cannot arrive in time, provided the rental stays inside the zone map. Write the trade-off for finance.
2. **What to refuse.** A plan priced at yesterday's rate. A batch that consumes the whole pool while chat holds the desk. A reactive scale that starts at the peak and misses the first minutes. A public model used as overflow for private letters. A purchase treated as live capacity on the day of the order. A capacity table with no quality column.
3. **What evidence would change the decision.** A measured cost per completed task that still clears the quality gate. A forecast that names the peak. A cold-start time the serving sheet records. A finance sheet with today's rate. A lead time that now meets the date. A zone ruling that allows or forbids the rental.
4. **What weak work looks like.** Arithmetic that closed on an old rate. Chat latency left to complain. Autoscaler hope. A sixteen-week purchase treated as the answer to a date four weeks away.

[T04](T04-outcome-metrics.md) required cost per completed task beside the outcome metric. [T29](T29-llm-fundamentals.md) named tokens as the unit a model reads and writes. This topic asks whether the design can afford the path, hold the live desk, and put capacity in place before the date.

## 2. Why an FDE needs it

A campaign surge and a price change can break a design that was cheap yesterday. A client with a small private quota, because private letters must stay in the private zone, cannot borrow a public model for those letters without a residency incident. A live desk and a backlog then share one pool. The tempting repairs are to send the backlog off the private pool, to let the batch run until chat complains, or to turn on an autoscaler and hope. Each repair fails a constraint already accepted: residency, live latency, or a current price.

Finance owns the date. The FDE writes the trade-off. A yearly sheet that assumes the hardware is already present does not answer time-to-capacity. A purchase with a long lead time can be the cheaper yearly option and still lose to a rental that is live before the published hours change, the campaign opening, or the go-live window.

Week 3 asks whether an adaptation fits a GPU quota and a price cap. Week 4 asks whether serving can hold chat latency while a backlog runs, and whether more capacity can exist before a real date. Those quotas share a word. They are different ceilings. The day's chapters carry that day's procedure. This topic carries the transferable cost and capacity decision.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define cost per completed task, quota, reserve, cold start, pre-scale, lead time, and rent versus buy, and state which plan the deadline allows, what to refuse, and what evidence would change the choice.
2. Estimate cost before build, in the client's currency, at today's price.
3. Measure cost with quality, and refuse a cheaper path that misses the quality gate.
4. Treat a shared accelerator quota as one hard pool with competing loads.
5. Reserve enforceable capacity for the live desk so chat can hold its latency while a batch runs.
6. Explain cold start as a wait gated by readiness, and pre-scale from a forecast so the wait finishes before the peak.
7. Keep private work in the private zone, including during a surge.
8. Choose rent versus buy against a date, residency, and total cost, and write the trade-off for finance.
9. Split chat, batch, embedding, and shadow on the capacity table.
10. Write a capacity table and a rent-versus-buy note a later reader can follow.

## 4. Prerequisites

Read these topics first.

- [T04 — Outcome ownership and success metrics](T04-outcome-metrics.md). Cost per completed task sits beside the outcome metric. A cheaper path that misses the quality gate is not a saving.
- [T29 — LLM fundamentals](T29-llm-fundamentals.md). Tokens, context, and the difference between a prompt, a retrieval, and an adaptation. A longer window spends more. A retrieved fact that changes does not belong in a heavier fine-tune.

Helpful neighbors: [T31](T31-prompt-retrieve-adapt.md) for the family split that changes cost; [T43](T43-hybrid-environments.md) for the zone that limits overflow; [T48](T48-deployment-release.md) for the named serving identity; [T49](T49-observability.md) for measuring live cost and latency; [T50](T50-reliability-failover.md) for capacity after failover; [T66](T66-model-serving.md) for batching, prefill, decode, and serving machinery.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold ten objects. They answer different questions.

The **completed task** is the unit of cost: one desk turn answered, one letter extracted, one claim packet prepared for a human. Cost per token is a serving fact. Cost per completed task is the operating fact finance can compare with the outcome.

The **price sheet** is today's rate: vendor tokens, reserved accelerator hours, rental hours, internal chargeback. Yesterday's sheet is a historical document.

The **quota** is the hard pool the client holds today: GPU count, tokens per minute, concurrent sessions. A fit quota in Week 3 constrained a training or serving choice. A live quota in Week 4 constrains a mix of chat and batch.

The **reserve** is the slice of that pool the live desk can enforce. When chat is idle, batch may borrow the unused slice. When a chat turn arrives, the slice returns.

The **batch** is backlog work with a completion window. Letters arriving one at a time spend the pool differently from letters grouped so the local process can finish inside the forecast window.

The **cold start** is the wait from process start to readiness. Weights load. The hash is checked. Readiness opens. A replica started at the peak is not yet capacity.

The **forecast** names the campaign, the completion window, and the peak. Pre-scale starts early enough that cold start completes before the peak. Reactive scale is a backstop.

The **lead time** is the wait from order to live, allowed capacity: purchase, delivery, install, zone approval, and serving. A box on a loading dock is not yet capacity.

**Rent versus buy** compares a rental that can be live before the date with a purchase that may be cheaper over a year and late for the date. Residency and zone still bind. Total cost of ownership includes power, people, idle time, and exit, after the first two gates of date and zone.

The **zone** still decides where a field may be processed. A faster external model is not overflow for private letters.

The chain runs from an estimate, to a measured cost with quality, to a live reserve, to a forecast pre-scale, to a rent-or-buy choice against the date. A missing link leaves a cheap design that cannot hold the desk or cannot arrive in time.

## 6. Decision rules

**Estimate before build.** Write cost per completed task, the quota the path needs, and the price sheet date. A design with no estimate is unfinished.

**Measure cost with quality.** A cheaper path that misses the quality gate is a refused saving. Record both columns.

**Use today's price.** Rebuild the table when finance replaces the rate. A plan priced at yesterday's rate is returned as unfinished.

**Reserve capacity for the live desk.** Chat keeps an enforceable slice. Batch borrows idle reserve and returns it when chat arrives.

**Split the mixed file before any call.** Private letters stay on the registered local path. Public leaflet answers may use a stored cache or a public model the zone map allows. A mixed campaign file is not sent as one overflow.

**Pre-scale before the peak if cold start would miss the budget.** Start early enough that readiness opens before the forecast peak. Keep reactive scale as a backstop.

**Batch so the local process can finish inside the window.** Grouping is a capacity act. An unbatched rate can miss a window even when the hardware is the same. [T66](T66-model-serving.md) carries the serving machinery.

**Keep private work in the private zone.** A temporary copy on an external model, kept only until the backlog clears, is still a residency incident.

**Rent if buy cannot arrive in time.** Check lead time against the published date. A purchase that misses the date loses to a rental that can, when the rental stays inside the zone and the quality gate.

**Finance owns the date. The FDE writes the trade-off.** Date, zone, quality, yearly cost, and exit. The note does not pretend to be a purchase order.

**Count shadow and retries.** Shadow traffic and retry storms spend the pool. [T49](T49-observability.md) makes that spend visible.

**After failover, recompute capacity.** Half a pool is a new ceiling. [T50](T50-reliability-failover.md) carries the move. This topic carries the remaining reserve.

## 7. Foundations at working depth

Vendor prices date quickly. This topic invents no client price. Parallel-case figures below are invented for that case.

### 7.1 Cost per completed task

[T04](T04-outcome-metrics.md) asked for numerator, denominator, window, clock, and source. Cost uses the same honesty.

**Numerator.** Spend on the path: tokens times today's price, accelerator hours, vendor calls, and any human review the design still requires.

**Denominator.** Completed tasks: desk turns that finished, letters that reached a human-ready extract, packets that cleared the gate.

**Window and clock.** The campaign day, the desk hour, the month. Event time of the task, not the invoice date alone.

**Source.** The serving meter, the vendor invoice, the finance sheet.

A monthly invoice total hides a path that doubled. Split chat, batch, embedding, retrieval, and shadow. Split by site when sites differ.

Quality sits beside cost. A path that is cheap because it skips retrieval and invents hours is not a completed task. [T45](T45-llm-evaluation.md) carries the quality gate.

### 7.2 Tokens, batching, and goodput

A token is the unit a model reads and writes. Input tokens, output tokens, and cached prefixes spend differently. A long letter prefill on a shared process is a live-desk event: chat waits behind the prefill. [T66](T66-model-serving.md) separates prefill from decode.

**Batching** is three serving acts in the usual teaching: static grouping of work, dynamic server batching, and continuous batching. The FDE does not need to certify an engine. The FDE needs to know that an unbatched arrival of letters can miss a window the same hardware could have met, and that a large batch can raise throughput while breaking chat latency.

**Goodput** is work that meets the latency budget. Raw throughput that breaks chat latency is not goodput for the live desk.

Tokens per second is a capacity figure the serving sheet records. This topic invents no universal rate. The client's measurement is the fact.

### 7.3 Quota as a hard pool

A quota is a ceiling. Two loads that each fit alone can miss together. The capacity table lists each load, the peak, the reserve, and the remainder.

Week 3's quota constrained whether an adapter could be served at all. Week 4's quota constrains a live mix. The FDE names which ceiling is in force.

When the pool is private, overflow to a public model is a zone question first and a cost question second. Public leaflet text may be allowed. Claimant letters, applicant files, and shipment files follow the zone map.

### 7.4 Reserve for the live path

The reserve is enforceable. A hope that chat will "usually be fine" is not a reserve.

When chat is idle, batch borrows the unused slice. When a chat turn arrives, the slice returns. The board in [T49](T49-observability.md) splits chat latency from combined accelerator busy-ness. Combined busy-ness can stay high and uninformative while chat has already left its budget.

A campaign that must finish inside a window still yields to the reserve. The batch window may lengthen. The desk latency may not.

### 7.5 Cold start and pre-scale

Cold start is phased. The process starts. Weights load. The registered hash is checked. Readiness opens. [T48](T48-deployment-release.md) kept readiness failed during that wait. Capacity planning uses the same wait.

Reactive scaling starts a replica when the peak has already arrived. The first minutes of the surge then meet a process that is still loading. Pre-scale starts early enough that readiness opens before the peak. The forecast names the peak. The serving sheet names the cold-start wait. The start time is peak minus that wait, with a margin the operator writes.

Reactive scale remains a backstop for an unexpected second peak. It is not the plan for a forecast campaign.

### 7.6 Today's price and the client's currency

Finance publishes a sheet. The sheet has a date. Token prices, rental rates, and chargeback rates move. A design review uses the sheet in force.

The client's currency is the currency of the note: SAR, or the currency the client uses. A vendor page in another currency is converted at the rate finance names, on the date finance names.

Adaptation price caps from an earlier morning still bind. A fine-tune that fitted last month's cap can miss this month's cap. The family split in [T31](T31-prompt-retrieve-adapt.md) still applies: a fact that changes stays on retrieval, which is often the cheaper honest path.

### 7.7 Lead time and time-to-capacity

Lead time includes order, delivery, install, network, zone approval, image, model load, and smoke. A purchase order is not live capacity.

The published date is a fact when the client has written it: campaign opening, hours change, go-live window, contract start. The FDE compares lead time with that date.

If buy cannot arrive in time, rent is the candidate that can. Rent still needs zone approval, a registered hash, and a smoke. A rental in a forbidden region is a refused rental.

If neither rent nor buy can meet the date inside the zone, the honest choices are reshape the date, reshape the scope, or degrade the batch. The note writes that remainder.

### 7.8 Rent versus buy and total cost

After date and zone, total cost of ownership compares the options.

| Factor | Rent | Buy |
| --- | --- | --- |
| Time-to-capacity | Often shorter | Often longer |
| Yearly spend | Often higher per hour | Often lower per hour if utilization holds |
| Zone | Must be an allowed place | Must be an allowed place |
| Exit | Stop the rental | Hardware remains |
| Idle | Pay for hours used, depending on contract | Pay whether idle or busy |
| People | Vendor may operate more of the stack | Client operates more of the stack |

This topic invents no winning column. The note writes the factors. Finance decides.

A rental that takes private letters off the allowed zone loses even if it is cheaper and faster. A purchase that arrives after the date loses even if the yearly sheet is attractive.

### 7.9 Capacity after failure and during shadow

[T50](T50-reliability-failover.md) may leave one site carrying the live desk. The capacity table is recomputed. Batch may wait. The reserve still holds.

Shadow traffic spends capacity. A shadow that starves chat is a refused shadow. [T49](T49-observability.md) keeps shadow off the user reply. This topic counts the spend.

### 7.10 Neighboring topics

[T04](T04-outcome-metrics.md) carries the metric. [T29](T29-llm-fundamentals.md) carries tokens. [T31](T31-prompt-retrieve-adapt.md) carries the family split. [T43](T43-hybrid-environments.md) carries the zone. [T49](T49-observability.md) carries live measurement. [T50](T50-reliability-failover.md) carries failover capacity. [T66](T66-model-serving.md) carries serving machinery. This topic supplies the estimate, the reserve, and the date.

## 8. Worked example on a parallel case

**Najd Mutual** is an invented regulated insurer. A live claims desk answers brokers. A screening campaign opens on a Monday and sends claim letters in a burst. Both loads want the same small pool of graphics processors in Najd Mutual's private cloud. Registered adapters for extraction and local reply run on that pool. Public brochure answers may use a stored cache. Claimant letters stay in the private zone. Finance prices an external model on a sheet that changes. The facts below are invented for Najd Mutual.

### 8.1 Claims, requests, and facts

The operations lead said, "The chat desk is crawling. Send the campaign letters to the faster external model until the backlog is gone. Finance already priced that path yesterday." Those sentences are claims and a wish. The letters carry claimant information. The zone ruling keeps those letters off the external model.

The FDE opened four records before answering. The forecast named the campaign, a completion window, and a peak at the opening of the campaign desk. The serving sheet recorded how long a new process needed before it could take a request. The board, split by load, showed chat latency had left its budget while combined accelerator busy-ness stayed high. The capacity draft still used yesterday's external rate. A colleague had marked the plan done because the arithmetic closed on that old rate.

### 8.2 Zone and split

The mixed campaign file was split before any call. Claimant rows stayed on the registered local adapters. Chat rows that named a claim stayed on that same local path. Public brochure questions used the cache and spent no model call. The external path for letters was refused. A temporary copy, kept only until the backlog cleared, would still have been a residency incident.

### 8.3 Reserve and batch

The live desk received a reserved slice of the pool. When chat was idle, the batch borrowed the unused slice. When a chat turn arrived, the slice returned. Letters were grouped so the local process could finish inside the forecast window. An unbatched arrival had been missing the window on the same hardware.

Chat latency recovered. The campaign continued on the local pool. The batch window lengthened slightly. The desk budget held.

### 8.4 Cold start and pre-scale

A candidate process started at the named peak was still loading weights. The first minutes of the surge had met a replica that was not yet ready. The next peak was pre-scaled: one new process started early enough that cold start completed before the peak. Reactive scale remained a backstop.

### 8.5 Today's price

The capacity table was rebuilt at today's external rate. The plan priced at yesterday's rate was returned as unfinished. The note used the insurer's currency. Cost per completed task sat beside the quality gate. A cheaper external path that missed the zone rule did not enter the quality comparison as a saving.

### 8.6 Rent versus buy

A later published change to desk hours sat on a date four weeks away. A hardware purchase had a sixteen-week lead time. The purchase lost to a rental that could be live before the date, inside the private zone, at a yearly cost finance could see. The rent-versus-buy note wrote date, zone, quality, yearly spend, idle, and exit. Finance owned the date. The FDE wrote the trade-off.

The live desk held. Finance received a table with the refused options written beside the chosen ones: external overflow for letters, yesterday's rate, start-at-peak, and a purchase that misses the date.

## 9. Judgment under client constraints

"Send it to the faster model." "The autoscaler will handle it." "We already ordered the GPUs." Each sentence is a claim or a wish. The zone map, the quota, today's price, and the published date bind.

**Small private quota.** Use the quota honestly: reserve, batch, cache public answers, pre-scale. Do not invent overflow that moves private fields.

**Price change mid-design.** Rebuild the table. Do not defend yesterday's arithmetic.

**No forecast.** Pre-scale needs a peak. If the client cannot name a peak, write the gap, keep the reserve, and treat reactive scale as a weaker plan.

**Rental outside the zone.** A faster rental in a forbidden region is refused. Ask for an allowed rental or reshape the date.

**Buy already ordered.** An order is not live capacity. Write the lead time that remains. If the date is sooner, rent or reshape.

**Quality miss.** A cheap path that fails the gate is not the capacity plan. Return to the family split.

**Healthcare clients.** When the client is a clinic or a public health body, a clinician assigns urgency, and an assistant hands emergency wording to a human. The assistant does not triage. Capacity planning does not become a care protocol. This worked case is an insurer so the cost path can be worked in full. Course laws stay fictional. Nothing here is legal advice.

Refuse yesterday's price. Refuse a batch that starves chat. Refuse private letters on a public overflow. Refuse a purchase treated as live on the day of the order.

## 10. Where this appears in an FDE engagement

Cost and capacity appear when a design must fit a quota and a cap, when a surge arrives, and when a date meets a lead time.

**Discovery.** Ask which quota exists, which price sheet is in force, which zone limits overflow, and which dates are published. "We have GPUs" is a claim.

**Scoping.** Name the reserve, the currency, the cap, and the non-goal of a public model for private fields.

**Build.** Estimate cost per completed task. Choose the family that meets quality at an honest cost.

**Serve.** Reserve chat. Batch the backlog. Pre-scale from the forecast.

**Surge.** Split mixed files. Hold the desk. Measure live cost and latency.

**Procure.** Compare lead time with the date. Write rent versus buy.

**Handover.** Finance and operations can read the table and the note without the builder.

**Reuse.** Estimate, reserve, today's price, and lead time are field patterns.

On the running rehearsal, the same questions appear when a campaign shares a pool with a live desk, and when a purchase meets a date. The day's files hold the client's facts. This topic answers none of those questions.

## 11. Failure modes

**The missing estimate.** Build starts. Cost appears on the first invoice.

**Yesterday's price.** The arithmetic closed. Finance had already replaced the rate.

**The quality-blind saving.** Cost fell. The gate failed. Hours were invented.

**The shared pool with no reserve.** Batch filled the GPUs. Chat crawled.

**The mixed-file overflow.** Private letters went to a public model to clear the backlog.

**The unbatched window miss.** The same hardware could have finished. Letters arrived one at a time.

**The start-at-peak replica.** Cold start ran during the surge. The first minutes missed.

**The autoscaler hope.** Reactive scale was the plan. The forecast peak was known.

**The combined busy-ness comfort.** Accelerators were busy. Chat latency had already left the budget. The board was unsplit.

**The purchase as live capacity.** Hardware was ordered. The date arrived. The pool was unchanged.

**The forbidden rental.** Time-to-capacity was met. The zone was not.

**The yearly-sheet win that misses the date.** Buy was cheaper over a year. The published hours change could not wait.

**The uncounted shadow.** Candidate traffic filled the pool. Chat paid.

**The failover surprise.** One site remained. The table still assumed two.

**The retry storm.** Timeouts multiplied spend and filled the pool.

**The currency muddle.** A vendor page in another currency entered the note with no finance rate.

A weak engineer prices yesterday and hopes the pool holds. A careful engineer estimates, measures with quality, reserves the desk, pre-scales, and buys against the date.

## 12. Field checklist

1. Write cost per completed task before build, in the client's currency.
2. Name the price sheet and its date.
3. Measure cost beside the quality gate.
4. Name the quota in force: fit quota or live mix quota.
5. Split chat, batch, embedding, and shadow on the table.
6. Name the live-desk reserve and how it is enforced.
7. Confirm batch borrows idle reserve and returns it when chat arrives.
8. Split mixed files so private fields stay in the allowed zone.
9. Name cold-start time from the serving sheet.
10. Pre-scale from the forecast so readiness opens before the peak.
11. Keep reactive scale as a backstop.
12. Group batch work so the local process can finish inside the window.
13. Cache public answers that need no model call, when the design allows.
14. Rebuild the table when today's price changes.
15. Name the published date and the lead time of the preferred purchase.
16. Rent if buy cannot arrive in time, inside the zone.
17. Write total cost factors after date and zone.
18. Recompute capacity after failover.
19. Write the capacity table and the rent-versus-buy note.
20. Record known limits: no forecast, no allowed rental, a quality gate still open.

## 13. Artifact or evidence

Produce two artifacts a later reader can act from.

**Capacity table.**

- **Loads.** Chat, batch, embedding, shadow, with peaks.
- **Quota.** The pool in force.
- **Reserve.** The live-desk slice and the borrow rule.
- **Cold start.** Wait, pre-scale start, backstop.
- **Cost.** Per completed task, today's price, currency, quality beside cost.
- **Zone.** Which loads may leave the private pool.
- **Refused options.** Overflow, yesterday's rate, start-at-peak.

**Rent-versus-buy note.**

- **Date.** The published deadline.
- **Lead time.** Purchase to live capacity.
- **Rent.** Time-to-capacity, zone, quality, spend.
- **Buy.** Time-to-capacity, zone, quality, yearly spend, idle, exit.
- **Choice.** Rent, buy, reshape, or degrade, with the reason.
- **Owner.** Finance owns the date. The FDE wrote the trade-off.

Supporting evidence includes the serving sheet, the forecast, a split latency board, and the finance sheet in force. A closed arithmetic on an old rate is supporting color of a weak plan. The artifacts stand on today's price, the reserve, and the date.

## 14. Course lookup

Open this topic when a morning uses token cost, quota, surge, reserve, cold start, or rent versus buy.

| Day | Why this topic is on the map |
| --- | --- |
| Week 3 Day 02 | The morning asks whether an adaptation fits a GPU quota and a price cap. The day's chapters carry that day's procedure. This topic carries the transferable estimate and cap. |
| Week 4 Day 03 | The morning asks the live desk to hold while a campaign backlog runs, at today's price. This topic carries the reserve, the pre-scale, and the split of mixed files. |
| Week 4 Day 04 | The morning asks whether capacity can be live before a published date. This topic carries lead time and rent versus buy. Failover sits in [T50](T50-reliability-failover.md). |

The [course map](course-map.md) lists the other topics those mornings typically need. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need the floor should open [T04](T04-outcome-metrics.md) and [T29](T29-llm-fundamentals.md). Later serving reading is [T66](T66-model-serving.md).

## 15. Review, transfer, and further reading

### Review questions

1. Why must chat keep a reserve when a batch runs?
2. A plan closed on yesterday's rate. Why is it unfinished?
3. Why is a cheaper path that misses the quality gate a refused saving?
4. A replica started at the peak. Why is it not yet capacity?
5. Private letters and public brochures arrived in one campaign file. What happens before any call?
6. Combined accelerator busy-ness is high. Which split still has to be read?
7. When does rent beat buy?
8. A purchase was ordered yesterday. Why is the pool unchanged?
9. After failover, one site remains. What happens to the capacity table?
10. Which evidence would change a rent decision: a shorter lead time, a zone ruling, or a quality miss?

### Transfer prompt

Invent a factory spare-parts desk that shares a small private GPU pool with a quarterly catalog-extraction batch, and a published go-live date that a hardware purchase cannot meet. Write a capacity table and a rent-versus-buy note from section 13. Keep inventory identifiers in the private zone. Use a fresh case. Complete the artifacts from this topic, and leave the course lab closed.

### Further reading

- Google SRE, handling overload. https://sre.google/sre-book/handling-overload/
- Google SRE, service level objectives. https://sre.google/sre-book/service-level-objectives/
- Chip Huyen, GenAI platform notes. https://huyenchip.com/2024/07/25/genai-platform.html
- FDE Council Professional Capability Framework, public draft. Competency domains, not a certification standard.
- Course anchors: [T04](T04-outcome-metrics.md), [T29](T29-llm-fundamentals.md), [T43](T43-hybrid-environments.md), [T49](T49-observability.md), [T50](T50-reliability-failover.md), [T66](T66-model-serving.md)

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Which capacity plan and which rent-or-buy choice the deadline allows.
2. **Estimate, measure, track.** Cost per completed task. Quality beside cost.
3. **Today's price.** Yesterday's sheet is historical.
4. **Shared quota.** Two loads, one pool.
5. **Chat reserve.** Batch borrows idle slice. Chat takes it back.
6. **Cold start and pre-scale.** Start before the peak. Reactive scale is a backstop.
7. **Zone.** Private letters stay private. Public cache spends no model call.
8. **Lead time.** Order is not live capacity.
9. **Rent versus buy.** Date and zone first. Yearly cost after.
10. **Najd Mutual.** Campaign and desk share a pool. Letters stay local. Sixteen-week buy loses to rent.
11. **Failure modes.** No reserve, old rate, start-at-peak, forbidden overflow.
12. **Artifact.** Capacity table and rent-versus-buy note.
13. **Finance owns the date.** The FDE writes the trade-off.
14. **Neighbors.** T04 metric. T49 board. T50 failover. T66 serving.
