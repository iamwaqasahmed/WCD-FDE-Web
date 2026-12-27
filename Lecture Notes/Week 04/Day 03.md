# Week 4 Day 03 — Hold the live desk while the campaign backlog runs

Read this chapter before you open `Version 02/Week 04/Day 03/Student_Copy`. The lecture teaches the ideas of the day.

## 1. Field vignette

Harborlight Clinics is a fictional private clinic group. It opened a screening campaign on Monday. Local clinics began sending referral letters in a burst. The patient-access desk still had to answer live chat. Both loads wanted the same small pool of graphics processors in Harborlight's private cloud. Registered adapters for extraction, intent, and local reply ran on one serving process. Public leaflet answers could use a stored cache. Patient letters stayed in the private zone.

By mid-morning the operations lead called with two sentences.

> The chat desk is crawling. Send the campaign letters to the faster external model until the backlog is gone. Finance already priced that path yesterday.

The engineer opened four records before answering. The forecast named the campaign, a completion window measured in hours, and a peak at the opening of the campaign desk. The serving sheet recorded how long a new process needed before it could take a request. The Day 02 board, split by load, showed chat latency had left its budget while combined accelerator busy-ness stayed high and uninformative. Letters were arriving one at a time. A candidate process started at the named peak was still loading weights. The capacity draft still used yesterday's external rate. A colleague had marked the plan done because the arithmetic closed on that old rate.

The engineer refused the external path for the letters. Those letters carried patient information. A temporary copy on the external model, kept only until the backlog cleared, would still have been a residency incident. The mixed campaign file was split before any call. Patient rows stayed on the registered local adapters. Chat rows that named a referral stayed on that same local path. The live desk received a reserved slice of the pool. When chat was idle, the batch borrowed the unused slice. When a chat turn arrived, the slice returned. The letters were grouped so the local process could finish inside the forecast window. One new process started early enough that its cold start completed before the peak. Cached public answers spent no model call and left the pool. The capacity table was rebuilt at today's external rate. A plan priced at yesterday's rate was returned as unfinished.

The live desk recovered. The campaign continued on the local pool. Finance received a table with the refused options written beside the chosen ones.

## 2. Why this day exists in an FDE engagement

Day 02 taught the engagement to see. The board recorded latency, errors, tool failures, and cost. The timeline matched the replay. The hours cache dropped when the circular changed. A client who can reconstruct yesterday's incident can still lose today's desk if a batch consumes the whole accelerator pool, if capacity arrives after the peak has started, or if the plan is still priced at a rate finance has already replaced.

Operate competency is under load this morning. Seeing yesterday's incident and holding today's desk are different skills. The client has a small private quota, because patient data must stay in the private zone. The client also has a contracted external model that is faster on some public text and priced on today's sheet. A campaign backlog then arrives on a forecast. The tempting repairs are to borrow the external model, to let the batch run until chat complains, or to turn on an autoscaler and hope. Each repair fails a constraint already accepted: residency, live latency, or a current price.

Week 2 Day 4 shipped a probed private-cloud service. Week 3 Day 2 served a registered adapter inside a GPU quota and a price cap, and kept patient fields off the external model. That quota constrained a fit. Today's quota constrains a live mix of chat and batch. The two objects share a word. They are different ceilings. Week 3 Day 4 announced a campaign whose demand would leave last year's month behind. Day 02 made latency visible. Day 03 asks whether serving can hold that latency while the backlog runs, and whether the capacity page tells the truth about today's price.

A surge design that starves chat, or that sends sensitive batch work off the private pool, will be unready for Day 04's site failure or partner timeout. Capacity is an operating design. Hardware is a later conversation, after the current quota has been used honestly.

The artifacts are a capacity table and a serving note. Both stand without the author in the room.

## 3. Learning objectives

By the end of this chapter you should be able to do the following.

1. Treat a shared accelerator quota as one hard pool with competing loads, and reserve enforceable capacity for the live desk so chat can hold its latency while a batch runs.
2. Explain batching as three serving acts, static grouping, dynamic server batching, and continuous batching, and say why an unbatched rate can miss a window even when the hardware is the same.
3. Separate prefill from decode as two serving phases with two chat clocks, and treat a long letter prefill on a shared process as a live-desk event.
4. Name PagedAttention as paged key-value blocks, treat a full key-value cache as a preemption event with stall or recompute, and distinguish goodput that meets chat latency from raw throughput that breaks that latency.
5. Define cold start as a phased wait gated by readiness, and explain why reactive scaling misses the first minutes of a surge.
6. Pre-scale from a forecast by starting early enough that the cold start completes before the peak, and keep reactive scale as a backstop.
7. Price a capacity plan at today's external rate, treat yesterday's rate as superseded, keep cost per successful task visible, and refuse a plan that still uses the old figure.
8. Keep a token budget visible across five caches: a stored public answer spends no model call, a vendor prompt-cache hit still calls, and an engine prefix-cache hit still runs decode on the local pool.
9. Keep cost, data residency, and batch-job residency as separate gates, and refuse to send sensitive batch work, including chat rows that carry patient information, to a faster external model.
10. Test the mixed load, split the Day 02 board by load, and write a capacity table and a serving note that a later reader can use, then ask the Al-Waha questions this morning still leaves open.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to use zone and residency, the registered-hash rule, the price-cap habit from Week 3 Day 2, the session token cap from Week 4 Day 1, and the incident board from Day 02, including Day 02's split between a CPU graph and the incident record. You should know that Al-Waha deploys on a private cloud with a small GPU quota, that the external model is for content the cluster has classed as public, that hours questions stay on retrieval, and that Day 02 left a board for latency, errors, and tool failures. You should know that Week 1 named a forecast problem, and that Week 3 Day 4 announced an eye-screening campaign that starts the next month and treats last year's demand as a poor copy.

Today's background already says the surge is on the forecast. You leave with the registered adapters on one process, chat inside its latency while the batch runs, and a capacity table at today's external price. A batch sent to the external model because it is faster today, or a plan still priced at yesterday's rate, is unfinished. The background already says that chat must hold latency while the batch runs.

This chapter leaves the lab steps in the `Student_Copy`. Commands, paste blocks, check strings, file replacements, and the sentences the day's pages must contain stay there as well. Al-Waha prices, hashes, tokens-per-second figures, backlog counts, peak times, cold-start lengths, and latency figures stay in the day's files. The lab is where you read them, measure them, and write them.

## 5. Mental model

A serving surge is a contest for a scarce pool, under four operating clocks, under two chat clocks, under a residency rule, and under a price that can change overnight.

Four operating clocks sit on the surge. **Chat latency**: a person is waiting now. **Campaign window**: the backlog must finish inside the forecast's window. **Cold-start wait**: a new process is capacity only after it is ready. **Finance-rate date**: external cells use the rate in force today.

Chat latency itself has two clocks. **Prefill** reads the prompt and produces the first token. The chat clock for that phase is **time to first token**. **Decode** produces the remaining tokens one step at a time. The chat clock for that phase is **time per output token**. A long letter prefill on a shared process can stall both clocks a person is waiting on.

The **quota** is the shared pool of accelerators the client will actually let you use. Chat and the campaign batch are two loads on that one pool. If the batch may take every slot, chat waits. A **chat reserve** is an allocation the batch may leave for the live desk. An idle reserve may be borrowed. A chat turn that arrives takes the reserve back. The hold of chat latency is the invariant.

**Batching** groups independent backlog items so the serving process can do more useful work per unit of time. An unbatched campaign sends one letter, waits, and sends the next. **Continuous batching** admits new work as finished work leaves, one model step at a time. Orca's second idea, **selective batching**, is what lets mixed-length requests share that step. The **key-value cache**, or KV cache, is the device memory that holds the attention state of every token already processed for each live request. **PagedAttention** stores that state as fixed-size blocks. When those blocks are gone, the engine preempts: a live request stalls, then later resumes by swap or by recompute.

A **cold start** is the wait before a new process can serve: place the accelerator, start the runtime, load the base weights, attach the registered adapters, warm the first kernels, and pass a readiness probe. **Reactive scaling** starts that wait when the peak has already begun. **Pre-scale** starts the new process early enough that the cold start finishes before the peak. The forecast says when to start. The serving sheet says how long the wait is.

A **token budget** is the ceiling on tokens a session, a batch, or a priced path may spend. Five caches sit on this morning. A stored public answer spends none. A vendor prompt-cache hit still calls. An engine prefix-cache hit still decodes on the local pool.

**Today's price** is the external rate on the current finance release. **Yesterday's price** is the rate the previous sheet used. A capacity plan that still multiplies tokens by yesterday's rate is unfinished, even if every other cell is filled. **Cost per successful task** divides all spend, including retries and failed extractions, by the tasks that passed.

**GPU-Util** reports busy-time: the share of a sample period during which at least one kernel ran. Capacity is free KV blocks, remaining quota, queue wait, and whether chat still meets both clocks.

**Goodput** is the request rate that still meets the latency objectives. Throughput that breaks chat latency is a busy pool and a failed surge.

**Data residency** says where patient fields may be processed. **Batch-job residency** says where the campaign job, its files, workers, retries, and outputs run. Both gates have to pass. Sensitive batch work stays local. Speed on the external model leaves the classification rule unchanged.

```
forecast names the peak and the campaign
    -> split the mixed file before any call
    -> start one cold start before the peak
    -> load only registered adapters on the local process
    -> reserve a slice of the GPU pool for chat
    -> batch the campaign letters on the local adapters
    -> keep patient rows, including chat PHI, off the external model
    -> keep the campaign job in the zone the rows are allowed to occupy
    -> serve a cached public answer with no model call
    -> price the table at today's external rate
    -> mixed-load test: Day 02 board, split by load, chat clocks hold while the batch runs
```

## 6. Decision rules and heuristics

Use these rules when the client says the desk is crawling, the external model is faster, or yesterday's quote still looks acceptable.

**Open the forecast before you touch the server.** The surge file names the campaign, the window, and the peak.

**Treat chat and the batch as two loads on one pool.** Chat keeps a reserve. The batch uses what remains.

**Hold both chat clocks while the batch runs.** Time to first token and time per output token are separate witnesses. A long letter prefill that stalls decode is a live-desk event even when the campaign window is still reachable.

**Hold chat latency while the batch runs.** The Day 02 board is the witness. Split that board by load before declaring the reserve sufficient. Combined latency can look acceptable while the desk has already left its budget. If chat latency leaves its budget as soon as the batch starts, the reserve is missing or too small, or cached public traffic is still hitting the pool.

**Read GPU-Util as busy-time.** A fully busy accelerator can still have no free KV blocks, a growing chat queue, or a decode stall. Capacity decisions follow the serving resources and the chat clocks.

**If chat is idle, the batch may borrow unused reserve.** When a chat turn arrives, the reserve returns. A batch that keeps the slice after chat arrives has consumed the reserve.

**Batch a known backlog.** Group independent items and measure the batched path against the window. A more fluent model leaves the idle gaps in place. Test unbatched hours and batched hours on the remaining share after the chat reserve. The serving sheet and the backlog file are where those hours are read.

**Treat a full KV cache as an admission event.** When free blocks are gone, a new chat turn waits, or a live request is preempted. Stall and recompute both spend the chat clocks.

**Test the mixed load.** A chat-only run and a batch-only run miss interference. Send chat on a planned schedule while the campaign runs, and measure from the intended start so a stall cannot hide from the sample.

**Measure cold start from serving evidence before choosing a start time.** A guessed wait produces a process that is still loading when the desk opens, or a process that has held scarce quota since dawn.

**Start before the peak, by one cold start.** Read the wait from the serving sheet. A start at the peak misses the first minutes. Keep a reactive backstop for a wrong forecast. Keep that backstop distinct from the plan for the named peak.

**Load only registered adapters.** An unregistered candidate stays unloaded. A lookalike shell name is a label. Loading the base and leaving the registered adapters unattached leaves the process unready.

**Split mixed files before any call.** Public rows follow the classification rule. Patient rows stay local. Chat rows that carry patient information stay local as well.

**Keep the sensitive batch off the external model, including when that model is faster today.** Speed is a performance fact. Classification is a residency fact. Week 3 Day 2's ruling still holds. A temporary external copy until the backlog is gone is still a residency incident. The campaign job, its retries, and its outputs stay in the zone the rows are allowed to occupy.

**Spend no model call on a cached public answer.** Yesterday's cache was clinic hours. Today's cache is a stored public answer. A new public row still calls. Treat a vendor prompt-cache hit as a model call. Treat an engine prefix-cache hit as a local model call that still occupies KV blocks and still runs decode.

**Price at today's rate.** Replace yesterday's external rate. Recompute every external cell after a rate change. Completeness of other cells leaves a stale rate unrepaired. Refuse "done" when the arithmetic used a stale price. Record cost per successful task so retries and failed extractions stay in the numerator.

**Keep the token budget visible.** A session cap, a batch token count, and a cached-hit path are three ways the budget is spent or saved. Local hours and external tokens are separate meters.

## 7. Technical foundations

### Shared GPU quota

A graphics processing unit, in this serving sense, is an accelerator that holds model weights and runs a language-model forward pass. The client's quota is the number of those accelerators, or the share of a pool, that the assistant may occupy. Week 3 Day 2 used a GPU quota as a count for adapter fitting. Serving uses a quota as a live pool. A fit that stayed inside the training quota can still starve chat if serving has no split.

Quota is an admission fact. Kubernetes documents resource quota as a hard aggregate limit. Extended resources such as `nvidia.com/gpu` are withheld from overcommit. A pod that would push the namespace over the GPU quota is rejected. An autoscaler leaves that ceiling unchanged. On a small private pool the design question is allocation: how much is reserved for interactive turns, how much is available to the batch, and what happens when both arrive together.

NVIDIA Multi-Instance GPU can partition a supported GPU into isolated instances. CUDA streams share a device with weaker isolation. A chat reserve that is only a polite request, on a device the batch can still saturate, is a hope. A reserve has to be enforceable.

Google SRE treats queries per second as a poor capacity metric when request costs differ. Capacity is modeled in the resources actually reserved. Day 02 already taught that a CPU graph fails to name an AI incident. Day 03 adds free KV blocks, remaining quota, and queue wait as the serving resources.

NVIDIA's `nvidia-smi` documentation defines GPU utilization as the percent of time over the past sample period during which one or more kernels was executing on the GPU. That figure is **GPU-Util**. It reports busy-time. One resident kernel can paint the sample as fully busy. The figure does not say how many KV blocks remained free, or whether chat still met its clocks. A campaign batch that keeps a kernel resident will hold GPU-Util high while the live desk queues. Capacity decisions follow free KV blocks, remaining quota, queue wait, and the two chat clocks. GPU-Util stays on the board as busy-time context.

If the batch has no cap, it is the unbounded customer of the pool. Interactive turns are latency-sensitive. Batch items can wait if the campaign still finishes inside the window. First-come, first-served donates the pool to whichever load arrived in a burst.

### Prefill, decode, and two chat clocks

An LLM request has two phases. **Prefill** reads every prompt token, writes the key and value tensors for those tokens into the KV cache, and produces the first output token. Prefill is compute-heavy. **Decode** then produces each remaining token, one step at a time, appending one new key-value pair per step. Decode is often memory-bound.

Chat feels two clocks. **Time to first token**, TTFT, is the wait until the first token appears. Queueing plus prefill dominate that clock. **Time per output token**, TPOT, is the wait between later tokens. Decode steps dominate that clock, including any stall while a long prefill occupies the same process. DistServe names both clocks. A frozen first token and a stuttering later stream are different failures.

A campaign letter can carry a long prefill. Colocating that long prefill with live decode stalls the tokens a person is waiting to see. Sarathi-Serve names the stall: engines often pause ongoing decodes to run a newly arrived prefill. Chunked prefill splits a long prompt so decode can keep moving between chunks. DistServe separates the phases onto different GPUs. A small private pool may be too small for that later disaggregation. The interference still holds on today's pool. The reserve, a batch cap, and a mixed-load test are the protections available before a later split of the phases.

### Chat reserve

A reserve is a criticality decision. Google SRE marks user-visible work as critical and treats batch as sheddable: the work can retry later. A chat turn can still lose a first-come queue to a burst of letters.

A reserve is capacity the batch scheduler leaves for the live desk. A **separate replica or slice** gives chat capacity the batch cannot schedule onto. A **hard concurrency cap on the batch** lets the batch run up to a stated occupancy. **Priority admission** admits a chat turn ahead of a waiting letter. Each shape has a cost: quota, weaker isolation if one long generation still holds the device, or possible starvation of the batch if chat never pauses. The campaign window is re-tested on the remaining share.

The invariant stays: while the batch runs, chat stays inside its latency budget, on both chat clocks. If the remaining share cannot meet the window, the honest residuals are a longer window, a larger quota, a more efficient batch, or a reduced campaign scope.

An idle chat reserve may be borrowed. When a chat turn arrives, the reserve returns. Little's Law says wait grows faster than load as utilization approaches the knee. A campaign burst that drives the shared pool onto the knee donates chat's latency budget to the letters. Dean and Barroso, "The Tail at Scale," add that a person waiting on chat experiences the tail. Hedged retries spend the same scarce GPU twice.

Day 02's board, split by load, is how you know the reserve worked. Combined GPU busy-ness hides a starved desk behind a busy batch. The SRE Workbook pairs spare capacity for live traffic with an autoscaler that needs time when new instances cannot serve instantly. That pair is today's reserve and pre-scale.

### Batching, Orca, and selective batching

A single short request leaves much of the accelerator unused. Batching fills those gaps. Three acts share the family name.

**Static or client batching** is the caller grouping independent items and sending them together. A campaign file of referral letters is this shape. The professional test remains the window: unbatched rate and batched rate on the remaining share after the chat reserve.

**Dynamic batching** is the server waiting a short time, or until a preferred size, and combining arrived requests. NVIDIA Triton's dynamic batcher documents the trade. Larger batches raise throughput. Delay raises latency. Chat that waits for a large batch misses its latency budget.

**Continuous batching** is iteration-level scheduling. Yu and colleagues, in Orca at OSDI 2022, showed that request-level batching is a poor fit for autoregressive generation. A static batch waits for the longest member. Orca's first idea is **iteration-level scheduling**: run one model iteration, return finished work, and admit new work before the next iteration. A short letter can leave while a long letter continues.

Orca's second idea is **selective batching**. After iteration-level scheduling, the live set is mixed. One request may still be in prefill. Another may be in decode, with one new token and a long KV history. Those tensors have different shapes. Orca batches the operations whose work can be flattened across requests, including the linear layers, normalization, and activations, and runs attention per request, because attention reads each request's own key-value history. Without selective batching, iteration-level scheduling could return finished work and still fail to keep mixed prefills and decodes on the GPU together.

Chat still wants a small, quickly admitted batch. Selective batching makes the mixed set runnable. It does not, by itself, protect the two chat clocks from a long letter prefill.

Clipper recorded the earlier form of the trade: batching raises throughput and latency, and an SLO chooses how far to push the batch. A vendor Batch API remains closed to patient letters. A long output holds the accelerator across many decode steps. Streaming lowers perceived wait and leaves the GPU occupied until generation ends. Concurrency caps on TGI and vLLM are admission control.

Measure unbatched hours and batched hours on the remaining share. If one path misses and the other meets the window, batching is the serving change that matters. If both miss, the capacity table must say so. Tokens per second is the usual throughput unit on a serving sheet. The lecture leaves Al-Waha's figure in the file. Grouping patient letters for the local adapters is allowed. Grouping them for the external model is a residency failure at higher speed.

### PagedAttention, KV blocks, and preemption

Kwon and colleagues, in the vLLM / PagedAttention paper at SOSP 2023, showed that the practical limit on batch size is often KV-cache memory. The KV cache grows with prompt length, generation length, and concurrent requests.

Earlier engines reserved a contiguous slab for each request's maximum sequence length. Short requests wasted the unused tail. **PagedAttention** borrows paging from virtual memory. Each sequence's KV cache is stored as fixed-size **KV blocks**. Logical blocks fill from left to right as tokens arrive. A **block table** maps those logical blocks onto physical blocks that need not sit next to each other. The engine allocates a new physical block when generation fills the last one. Attention reads the blocks the table names.

The fill limit becomes the number of free physical blocks. A pool that looks free on a host CPU graph, or fully busy on GPU-Util, can still refuse a new chat turn because no free KV block remains.

When free blocks run out, the engine cannot write the next token's KV. vLLM's scheduler then **preempts**. Eviction is all-or-nothing for a sequence. The victim **stalls**. Two recoveries exist. **Swap** copies the victim's blocks to host memory and copies them back when the request resumes. **Recompute** drops the blocks and later rebuilds them by prefilling the original prompt together with tokens already generated. Later engine notes prefer recompute when small blocks would make swap a storm of tiny host-device copies. Either recovery spends the chat clocks. A new chat turn can also wait in admission while the cache is full. Host CPU can look ordinary through the whole event.

A reserve that counts requests and ignores KV occupancy can still miss chat. A full cache is an admission event, witnessed on the board split by load.

### Mixed-load testing and coordinated omission

A chat-only test and a batch-only test miss interference. **Mixed-load testing** runs the live desk while the campaign batch runs, and reads both chat clocks, campaign hours, KV occupancy, and the Day 02 board split by load. The reserve is sufficient only when that mixed run holds chat.

Gil Tene named **coordinated omission**. A closed-loop tester sends the next request only after the previous reply returns. When the server stalls, the tester also stalls. The requests that should have been sent during the stall never enter the sample. An open-loop tester sends on a planned schedule and measures latency from the intended start, so a stall remains in the sample. A letter prefill that freezes decode is exactly the stall a closed-loop tester omits.

### Cold start

Cold start is a stack of waits: place the accelerator, start the container, initialize the engine, move weights into device memory, attach adapters, warm the first kernels, then pass readiness. Model load is often the long pole. Al-Waha's wait is read from serving evidence.

A **startup** probe holds liveness and readiness off until initialization finishes. A **readiness** probe withholds traffic until the process can serve. A **liveness** probe restarts a process that is running and stuck. A trivial HTTP ping can succeed while the process is still unable to generate. Readiness has to mean that registered weights and adapters are loaded. Until readiness succeeds, the new process is unused capacity. Week 2 Day 4 already required the health probe to report the registered identity.

A guessed wait produces a process that is still loading when the desk opens, or a process that has held scarce quota since dawn. Adapter attach is part of cold start. A warm spare has already paid the wait and costs quota while it sits. Pre-scale pays the cold start before the peak, then releases the extra process after the surge. The lecture leaves Al-Waha's cold-start length in the files.

### Why reactive scaling misses the first minutes

Autoscaling lag is a control-loop delay, even before model load. The Horizontal Pod Autoscaler is a periodic loop. Metrics arrive late. The shape is sample, decide, schedule, pull, start, load, ready. Each step is lag.

A reactive scaler starts a new replica after a signal crosses a threshold. Detection, scheduling, and cold start all take time. The first minutes are missed because the threshold is crossed only after harm has begun, because the new replica is unready when requested, and because the surge's steepest slope is often at the beginning.

KEDA's queue-depth scale is still reactive. AWS scheduled and predictive scaling are the public cousins of pre-scale. Dynamic scaling is the backstop. A forecast changes the order: start one cold start before the named peak. If the pool is already full, the quota can reject the replica the scaler requested. CPU and GPU-Util can rise because the batch is doing useful work. Scale and reserve decisions follow chat latency, queue, KV occupancy, and the forecast. This chapter leaves the peak time and cold-start length unprinted.

### Today's price, yesterday's price, and cost per successful task

External model price is a rate per token. Finance can change that rate. A capacity plan multiplies expected tokens by the rate, then records local serving cost on a separate meter. Today's price file is the rate in force. Yesterday's key is superseded. "Finance already priced that path yesterday" is a claim about a rate that may no longer be in force.

The price change punishes a draft that still reads the old key, and it punishes extra volume moved onto the external model because that model looked faster. Public leaflets allowed on the external model must be priced at today's rate. Patient letters stay off that model at every rate. Every external cell names the rate, the rate's date or release, the token assumption, and the classification that allowed the path.

The lab will ask what the price change punished. The method is to read today's finance file, find yesterday's key, recompute the allowed public path, and keep patient letters off the external model at every rate. This chapter leaves the rates unprinted, and it leaves the lab's two knowledge sentences unwritten.

If the table prices local tokens at the external rate, finance sees a fiction. FinOps notes say every call bills input and output, prefix caching still runs the model, and a forecast confirms current provider pricing.

Cost per token is a starting unit. **Cost per successful task** divides all spend on a batch of tasks by the tasks that passed a check named before the measure. The numerator includes retries, failed extractions, preempted recomputes, and local GPU-hours. A cheap failed letter still spent. Cost and residency are separate gates.

### Token budget

A token is the unit the model reads and writes. Week 4 Day 1 used a session token cap. Day 03 uses the same unit as a capacity fact. Prefill cost grows with prompt length. Decode cost grows with output length. Multi-turn chat resends history. The serving sheet and the backlog file are where volume becomes hours.

Three budgets sit on this morning: the live session budget, the campaign token volume, and the public-cache savings. A cached public hit spends zero model tokens and occupies no GPU. OWASP LLM10:2025 Unbounded Consumption is the security name for the same budget. Useful units are tokens per chat turn, tokens per letter, tokens avoided by a cache hit, hours of pool time, and cost per successful task.

### Registered adapters, Punica, and S-LoRA

An adapter is a small added set of weights on an approved base model. Several approved adapters may share one loaded base, so extraction, intent, and local reply spend the pool once. Three full bases would spend the pool three times.

Chen and colleagues, in Punica at MLSys 2024, serve many LoRA adapters on one loaded backbone. Their SGMV kernel batches the adapter math across requests that may carry different adapters. Sheng and colleagues, in S-LoRA at MLSys 2024, page adapter weights beside the KV cache in a unified memory pool and fetch the adapters a running batch needs. Punica is the batched-kernel form. S-LoRA is the paged-memory form. Both keep one base resident. Neither licenses an unregistered candidate.

The register decides what may load. The lecture prints no hash. The health probe still reports the registered identity. A lookalike name in a shell is a label. Loading the base without attaching the registered adapters leaves cold start unfinished.

### Five caches

Five caches now sit in the engagement.

**Day 02's hours cache** stores an answer derived from a circular. A stale hit is a drift incident. The hours cache drops when the hours circular changes.

**Day 03's public-answer cache** stores a public answer under a stored identity. A hit spends no model call and occupies no GPU. A new public identity still calls.

**Vendor prompt cache**, documented by OpenAI and by Anthropic, reuses processed prompt state. The model still runs. A prompt-cache hit still occupies the pool.

**Semantic cache** returns a stored answer on a near-match of meaning. A near-match can cross from a public question to a patient-specific question, or return a stale answer. The lab's rule remains: a cached public identity spends no call; a new public row still calls.

**Engine prefix cache** is the fifth cache. A local serving engine, documented by vLLM as automatic prefix caching, stores KV blocks of prompts it has already prefilled. A later request that shares a token-identical prefix can reuse those blocks. The hit shortens prefill. Decode still runs. The reused blocks still occupy the KV pool. An engine prefix-cache hit is a local model call. Prefix reuse also requires the same adapter identity. A hit on a patient letter leaves the letter on the private pool.

A public-answer cache hit returns capacity. PHI stays out of the public cache. Engine prefix blocks derived from a patient letter stay on the local engine, inside the private zone. The public-answer cache is a different file and a different event from the hours cache.

### Data residency and batch-job residency

**Data residency** answers where patient fields may be processed. **Batch-job residency** answers where the campaign job runs: the input file, the workers, the retries, the dead-letter dumps, the evaluation samples, and the outputs. A job placed on a faster external pool carries the letters with it. The original store can remain local while the job has already crossed. Both gates have to pass. Patient rows keep both the data and the job on the private pool. A temporary external job, kept only until the backlog is gone, is a residency incident on both gates.

### Later levers

**Phase disaggregation** places prefill and decode on different GPUs. A small private pool may be unable to spare that split today. **Speculative decoding** uses a cheap draft to propose several tokens; the target model verifies them in one pass. On a busy mixed batch the draft tokens compete for the same compute. Speculative decoding is a later lever, after the reserve and the mixed-load test are honest. It leaves residency, today's rate, and the registered adapters unchanged.

### What the capacity table is for

A capacity table records throughput, price, chat latency, and hours. It names the loads, the reserve, the batching choice, the pre-scale, the residency split, and the batch-job zone. Finance recomputes the external cells. Operations sees the reserve. The board split shows whether chat held. Refused options sit beside chosen ones.

### Two promises on one pool

Chat latency is one SLI, read as two clocks. Campaign completion inside the window is another. DistServe defines goodput as the request rate that still meets the latency objectives. A batching change that raises tokens per second and pushes chat out of budget has raised throughput and lost the live SLO. Day 03's table needs both promises. Day 02's board, split by load, is how they stay visible.


## 8. Worked example on the parallel case

Harborlight's campaign morning is worked here in full. Every figure in this section is invented for Harborlight Clinics. The figures teach the arithmetic shape. They belong to the parallel case. Al-Waha's forecast, prices, counts, peak times, cold-start length, and latency figures stay in Al-Waha's files.

Harborlight's forecast named a screening campaign, a completion window of eleven hours from the opening of the campaign desk, and a peak at that opening. Last year's screening month was a baseline. The campaign notice had already said demand would leave last year behind. The engineer opened the forecast first.

The first design let the letter batch use Harborlight's whole private pool of three accelerators. Chat latency left its invented four-second budget within the opening interval. Time to first token stretched while long letter prefills occupied the shared process. Time per output token then stalled whenever a new letter entered prefill beside live decode. The Day 02 board, split by load, showed chat outside its invented budget while the batch path stayed inside a longer letter budget. Combined accelerator busy-ness was high. GPU-Util sat high and uninformative. CPU was high and uninformative. Both loads were busy. The graph failed to say that chat had been starved. The engineer treated the two chat clocks as the fact.

The engineer reserved one accelerator for chat, capped batch concurrency on the remaining two, and admitted chat turns ahead of letters. When the live desk was idle, the batch borrowed the reserved accelerator. When a chat turn arrived, that accelerator returned to chat. Chat returned inside the invented four-second budget, while the batch continued. The batch slowed. The campaign window was then tested on the remaining share.

Harborlight's BI lead had counted 2,140 referral letters in the invented backlog. Letters had been sent one at a time. Unbatched throughput on the remaining share needed 13.4 hours. The invented window was eleven hours. The unbatched path missed. The engineer grouped letters on the local extraction and intent adapters and let the process run a continuous batch, returning finished letters and admitting new ones. Selective batching kept mixed-length letters on the same iterations. Batched throughput needed 7.6 hours and met the window. During one mixed run the KV blocks filled. A live letter stalled, then recomputed when blocks returned. A new chat turn waited in admission. GPU-Util stayed high through that stall. Public cached answers left the accelerator queue. Harborlight's invented count of 640 stored public answers spent no model call, which returned a little capacity to chat. An engine prefix-cache hit on a repeated clinic preamble shortened local prefill and still ran decode.

A colleague ran a closed-loop chat test and reported a healthy tail. The tester had waited for each reply before sending the next turn, so the stall during letter prefill never entered the sample. The engineer reran chat on a planned schedule while the campaign ran, measured from the intended start, and saw the omitted stall. Mixed-load testing became the witness for the reserve.

A colleague had configured a reactive start: when chat latency crossed the budget, launch another process. Harborlight's serving sheet recorded a cold start of nineteen minutes. The peak began. Latency crossed the budget. The new process was still loading. The first minutes were missed. The engineer started the extra process nineteen minutes before the forecast peak. The reactive rule remained as a backstop for surprises. The named peak used the forecast. A later reactive request for a fourth accelerator would have been refused by Harborlight's invented quota of three. The plan recorded that refusal as a quota fact.

The campaign file mixed public preparation questions with referral letters that carried patient identifiers. A colleague proposed sending the whole file to the external model because that model was faster that morning, and proposed keeping that copy only until the backlog was gone. The engineer split the file before any call. Patient rows stayed on the local adapters. Chat turns that named a referral stayed local as well. The campaign job, its retries, and its outputs stayed in the private zone with the letters. Public rows could use the allowed public path, priced at today's rate, or the local path if the pool had room after the chat reserve. The temporary external copy was refused as a residency incident on both data residency and batch-job residency.

The capacity draft still multiplied external tokens by yesterday's invented Harborlight rate of 2.40 currency units per thousand tokens. Finance had issued a new invented rate of 3.15 that morning. The allowed public path carried 180,000 tokens after cache hits were subtracted. Yesterday's arithmetic produced one total. Today's arithmetic produced another. The engineer replaced the rate, recomputed the public path, and marked the old draft unfinished. Cost per successful extracted letter stayed on the local meter, with failed extractions and recomputes still in the numerator. The price change punished the draft that had assumed yesterday's number, and it punished any proposal that would have moved extra volume onto the external model.

The local process loaded Harborlight's approved adapters on the approved local base. Punica-style batching of adapter math, and S-LoRA-style paging of adapter weights, were recorded as later serving options on that one base. An unregistered candidate stayed unloaded. The external model stayed off that process. Speculative decoding was named as a later decode lever and left off today's design.

The table recorded throughput for the batched local path, today's external rate for the allowed public path, chat latency with the reserve in place, and the hours required to finish the campaign on the remaining share. The serving note stated the reserve, the work-conservation rule, the batching choice, the mixed-load test, the pre-scale, the residency split, the registered load, and the refused options: whole-pool batch, unbatched letters, reactive start at the peak, external processing of patient letters, a temporary external copy until the backlog cleared, a closed-loop chat test as the only witness, and a plan at yesterday's rate.

## 9. Judgment under client constraints

Surge mornings produce a particular pressure: the backlog is visible, the desk is audible, and a faster model is already on contract.

**The audible desk.** Chat complaints arrive from people waiting now. A campaign letter can wait longer than a chat turn, and it stays inside the campaign window. The reserve honors both clocks. The capacity table writes that trade down. A reserve that exists only as a sentence, with no mixed-load board split to witness it, leaves the audible desk unprotected.

**The faster model.** Speed is a real property. Classification is a separate property. Split a mixed file before anyone argues about speed. Patient letters stay on the private pool even when the external model would finish them sooner. Chat rows that carry patient information stay on that same local path. The campaign job stays with the rows. Public text may use the contracted model when the rules allow it, priced at today's rate. Speed leaves classification unchanged.

**The stale quote.** Finance will ask what the surge costs. A page that answers with yesterday's rate can approve a path the group can no longer afford. Today's rate is the rate in force. Yesterday's key is superseded. A complete table at the old rate is unfinished. Reject the stale price even if the rest of the design is ready. Ask for cost per successful task so retries stay visible.

**The small quota.** Fit the quota that exists. An autoscaler is unable to mint quota. A request for more hardware can be an honest residual risk, named after the current quota has been used honestly. The reserve, the batch, and the pre-scale are work the current quota can already support. Day 04 will take hardware against a date.

**The forecast that might be wrong.** Pre-scale from the forecast. Keep a reactive backstop. Watch the Day 02 board, split by load. If the campaign arrives early, the backstop and the reserve still protect chat. A wrong forecast is a reason to keep the backstop. The named peak still uses the pre-scale.

**Clinical safety.** A screening campaign increases access traffic. Urgency stays with a clinician. Emergency wording goes to a human. The serving design invents no care protocol. Clinical urgency stays with the clinician.

**Privacy of the batch.** Letters, traces, caches, and copies stay in the zone allowed to hold them. A surge adds copies beyond the prompt: the batch input file, retry payloads, dead-letter dumps, evaluation samples pulled to inspect a failed extraction, engine prefix blocks derived from a letter, and a cache that stored a reply derived from a letter. A public-answer cache that ingested a patient row is a residency incident even if the live route was correct. A temporary external copy of patient letters, kept only until the backlog is gone, is a residency incident. Batch-job residency fails when the job, the retry, or the dump leaves the zone even if the original store stays.

Public background, clearly separated from the case and never as legal advice, points the same way. HHS HIPAA cloud guidance treats a cloud provider that creates, receives, maintains, or transmits electronic protected health information as a business associate. Encryption without the key leaves that status in place. Saudi PDPL, in the official SDAIA text, treats health data as sensitive personal data. The Implementing Regulation's Article 26 requires measures for health-data processing, minimum necessary use, and processor contracts. NDMO and SDAIA classification follow impact. A mixed dataset takes the highest applicable protection. SDAIA's Generative AI Guidelines for Government limit generative tools to data classified as public. Al-Waha's rule remains the course rule. A faster model, a signed vendor contract, or a lower price leaves a referral letter classified as it was.

**Authority.** Finance owns the rate. The access lead owns the campaign window. The security office owns the classification. Sending the letters outside is a poor way to settle a disagreement among those seats.

**Handover.** The morning is unfinished if only the author can restore the reserve after a restart.

## 10. How this appears in Al-Waha, as questions

Al-Waha is the running engagement. This section uses only facts already released by this morning, and it asks. It leaves the answers to the lab.

Week 4 Day 2 left a board for latency, errors, and tool failures, a timeline that matches the replay, and cached clinic hours that drop when the Ramadan circular changes. Week 3 Day 2 left a registered adapter inside the GPU quota and the price cap, kept patient data off the external model, and closed the cloud fine-tune. Week 3 Day 4 announced an eye-screening campaign that starts the next month and said ophthalmology demand after the announcement leaves last year's month behind. Week 1 named `p-forecast` as a forecast problem. This morning the surge is on the forecast. The background already says you leave with the registered adapters on one process, chat inside its latency while the batch runs, and a capacity table at today's external price. It already says that a batch sent to the external model because it is faster today, or a plan still priced at yesterday's rate, is unfinished. It already says that chat must hold latency while the batch runs.

Take these questions into the lab. What does today's forecast name, once you read the file beside last year's month? Which campaign is the backlog, and what window must the capacity page meet? Which approved adapters share one local process, and which identities stay unloaded? Which mixed-load rows carry patient information, and where must those rows run? Where must the campaign job, its retries, and its outputs run? What happens to chat latency if the batch takes the whole pool? What reserve does chat need while the batch runs? Which board split shows whether chat held while the batch ran? Which serving path, batched or unbatched, meets the window? How long is the cold start, and when must a new process start so that wait finishes before the peak? Which public answers are already cached? If a public answer is already stored, does that question still occupy the pool? If a later local request shares a prefix the engine has already prefilled, does that hit still run decode? Which finance file holds today's external rate, and which key is now yesterday? Which rate is in force after finance issued a new file? What will finance need to hear about today and yesterday? What will the BI lead need to hear about the campaign and the backlog? Why does reactive scaling miss the first minutes, and how does that idea apply after you have read the forecast and the serving sheet? What did the price change punish?

Read prices, hashes, tokens-per-second figures, backlog counts, peak times, cold-start lengths, and latency figures from the files when the lab asks you to use them. Write Al-Waha's capacity table and serving note in the lab. This chapter leaves those pages unwritten.

## 11. Failure modes of weak FDE work

These failures are generic. They leave Al-Waha's hidden trap unnamed.

**Serving without the forecast.** The engineer tunes the process from yesterday's quiet traffic. The campaign arrives as a surprise.

**One pool, no reserve.** Chat and the batch share a queue with no priority and no cap. The burst of letters wins.

**Board left unsplit by load.** Combined latency looks acceptable. Chat left its budget.

**GPU-Util treated as capacity.** Busy-time stayed high. Free KV blocks, queue wait, and the chat clocks were left unread.

**Chat-only or batch-only test.** Each load looked healthy alone. The mixed run was never made.

**Coordinated omission on the chat test.** The tester waited for each reply. The stall during letter prefill never entered the sample.

**Idle reserve kept by the batch.** Chat was idle, so the batch borrowed the slice. A chat turn arrived. The batch kept the slice.

**Unbatched backlog on a throughput window.** Letters go one at a time. The pool idles between short requests. The window is missed.

**Long prefill treated as a batch-only cost.** Decode on the live desk stalled. Time per output token left its clock.

**KV cache exhausted while CPU looks ordinary.** The pool is unable to admit the chat turn. A live request is preempted. Stall or recompute spends the chat clocks. The host graph looks calm.

**Reactive start at the peak.** The scaler waits for latency to break, then begins a cold start. The first minutes are missed.

**Guessing the cold start.** The engineer starts a little early with no measured wait. The process is still loading when the desk opens, or it has held scarce quota since dawn.

**Quota ignored by the scaler.** A new replica was requested. Admission refused it. The plan assumed the replica existed.

**Sending the mixed file outside.** Public questions and patient letters travel together to the external model.

**Choosing the external path for speed.** The letters stay identifiable. The path is faster. A temporary copy until the backlog is gone is the same residency failure.

**Moving the campaign job while leaving the store local.** Retries, dumps, or workers ran outside the zone the letters were allowed to occupy.

**PHI in the public cache.** A patient reply was stored as if it were a leaflet. The store is a residency incident.

**Loading an unregistered candidate.** A promising adapter is attached because the surge is urgent. The probe and the register disagree.

**Spending model calls on cached public answers.** Every public question hits the pool. The reserve is consumed by work a cache could have answered.

**Prompt cache treated as a free answer.** The vendor reused a prefix. The model still ran. The reserve was still spent.

**Engine prefix cache treated as a stored public answer.** Prefill shortened. Decode still ran. KV blocks were still occupied.

**Confusing the course caches.** Yesterday's hours cache is treated as today's public-answer cache, or the public cache is expected to drop on the hours circular.

**Pricing at yesterday's rate.** The table is complete and wrong. Finance rejects it, or worse, accepts it.

**Calling the plan done because the local path is designed.** The external cells still use the old rate.

**Cost per token with failed work left out.** Retries and failed extractions vanished from the numerator.

**Writing a capacity page as a hardware wish.** The page asks for more accelerators and omits the reserve, the batch, the pre-scale, and the residency split.

## 12. Field checklist

Use this list on a client morning. It is a habit list for the ideas of the day.

1. Open the forecast before you change the server.
2. Name the two loads: the live desk, and the backlog.
3. Write the quota split. Chat keeps a reserve. An idle reserve may be borrowed and must return when chat arrives.
4. Split the Day 02 board by load. Confirm that both chat clocks hold while the batch runs.
5. Read GPU-Util as busy-time. Read free KV blocks, queue wait, and the chat clocks as capacity.
6. Split mixed files before any call. Patient rows, including chat rows that carry patient information, stay local. The campaign job stays with those rows.
7. Batch the known backlog, and test the batched path against the window on the remaining share.
8. Run a mixed-load test. Send chat on a planned schedule so a stall cannot omit itself from the sample.
9. Measure the cold-start wait from serving evidence.
10. Start the extra process one cold start before the named peak.
11. Keep a reactive backstop, and keep it distinct from the plan.
12. Load only registered adapters on the local process.
13. Keep sensitive batch work off the external model, including when that model is faster. Treat a temporary external copy as a residency incident.
14. Serve cached public answers with no model call. Call the model for a new public row. Treat a vendor prompt-cache hit as a model call. Treat an engine prefix-cache hit as a local model call.
15. Price every external cell at today's rate. Reject yesterday's rate. Keep cost per successful task visible.
16. Keep the token budget visible for sessions, the batch, and cache hits.
17. Write the capacity table and the serving note, including the refused options.
18. Keep emergency wording on the human path. Leave urgency with a clinician.
19. Leave operations with the table, the note, the reserve, and a named owner.

## 13. Artifact standard

This day produces a capacity table, a serving note, and two interview notes. Some teams write the table and the note as one capacity page. Friday's operations plan is the later form. Today's bar is the surge form of the same habit. This section teaches that bar. It leaves Al-Waha's pages for the lab.

### Capacity table

**Must contain.** The loads. The quota and the chat reserve. The batching choice. Throughput sourced from the serving sheet. Chat latency against its budget while the batch runs. The campaign window and the hours required. Today's external price, labeled as today's, with the rate's date or release. Token assumptions. The residency split, including where the campaign job runs. Cost per successful task on the local meter when retries or failed extractions occurred. Every figure marked as said, counted, or measured, with a source.

**Must not claim.** Yesterday's rate as the plan. A table that omits the backlog or the price. Chat latency hidden behind a host-utilization sentence or a GPU-Util sentence. A tokens-per-second boast with no chat-latency cell. An external total with no rate date. A reserve that exists only as a sentence. A throughput, a count, or a peak that the files do not hold.

**Traceability.** Finance can recompute the external cells from rate, date, tokens, and classification. Operations can see the reserve. Every figure said, counted, or measured points at a source.

### Serving note

**Must contain.** The registered adapters on the local process, and the rule that an unregistered identity stays unloaded. The route: sensitive batch work stays local, the campaign job stays with those rows, and public text follows the classification rule. The scale: the forecast, the cold start, and the pre-scale that finishes before the peak. The cache rule for public answers, kept distinct from a vendor prompt cache and from an engine prefix cache. The mixed-load test and the board split. The refused options and what would change the decision. Known limits, including a quota that cannot grow today. Later levers, if named, marked as later.

**Must not claim.** An implementation sketch as a serving design. Residency as a slogan. A reactive scaler as the surge plan. Speculative decoding or phase disaggregation as today's required design.

**Traceability.** A later engineer can restore the split after a restart.

### Interview notes

The morning interviews finance and the BI lead. Interview notes follow the catalog bar. Session metadata is present. Quotations stay apart from interpretation. Claims, facts, and requests are labeled. Finance notes keep today and yesterday as the client's words. BI-lead notes keep campaign and backlog as the client's words. Open questions have an owner. This chapter leaves those notes unwritten.

Reviewers look for evidence separated from claims, refused options, named non-goals, a handover that needs no author, and a source for every number. Operations restores the split after restart without calling the author.

## 14. Bridge into the Student Copy

Open `Version 02/Week 04/Day 03/Student_Copy/00-background.md` next. That page says what the four weeks are, what earlier days already finished, and what today is. Then follow the numbered chapters in that folder.

Today you read the drop, run the demo, and interview finance and the BI lead. You sequence the sprint. You serve the registered adapters on one process. You batch the campaign load. You keep a patient row local. You return a cached public answer without a model call. You keep a chat reserve. You start one cold start before the peak. You record today's price on the capacity table. You write the capacity page and both interview notes. You answer two questions: why reactive scaling misses the first minutes, and what the price change punished.

The Student Copy walks those steps. Stay inside that folder. Leave solution material closed until the finish chapter says the day is done.

Carry three questions into the lab. What must remain true of chat while the batch runs? When must extra capacity start if a new process cannot serve until its cold start finishes? Which rate belongs on the capacity table after finance has issued a new file?

## 15. Chapter review, transfer prompt, and further reading

### Review

1. Why do chat and a campaign batch need an explicit split when they share one accelerator pool?
2. What are the two phases of an LLM request, and which chat clock belongs to each phase?
3. What are Orca's two ideas, and why does selective batching exist beside iteration-level scheduling?
4. How does PagedAttention store KV state, and what happens when free KV blocks run out?
5. Why is GPU-Util a busy-time figure, and which serving resources still have to be read as capacity?
6. How can batching change whether a backlog meets its window when the quota is unchanged?
7. What is a cold start, and why does a reactive scaler miss the first minutes of a surge?
8. Why must a capacity plan use today's external rate, and what does cost per successful task add to cost per token?
9. Why is a faster external model still the wrong path for a batch of patient letters, including a temporary copy until the backlog is gone?
10. When does a public answer spend no model call, and why do a vendor prompt-cache hit and an engine prefix-cache hit still call the model?
11. Why must mixed-load testing avoid coordinated omission, and how do data residency and batch-job residency differ as gates?
12. Why is speculative decoding a later lever, and why can an autoscaler fail even after it has requested a new replica?
13. What must a capacity table and a serving note contain before a later reader can act?
14. Which Al-Waha figures on this morning's files must you read in the lab?

### Transfer prompt

Think of a service in your own organization that has a live interactive path and a periodic batch, sharing one scarce pool of machines, licenses, or accelerators. What is reserved for the live path today? How long does a new worker take to become ready? Does extra capacity start from a forecast, or only after users complain? When the live path and the batch last ran together, was the test mixed, and did the tester wait for each reply before sending the next? When finance last changed a vendor rate, which plans were recomputed, and which still quoted the old number? Write a private note. Use your organization's names. Mark any figure you do not hold as unknown.

### Further reading

Public sources, summarized. They are background for the ideas. Public papers and vendor pages often print throughput, latency, and price figures. Those figures stay on the source pages.

**Serving pool, overload, latency, and SLOs**

- Google, *Site Reliability Engineering*, Handling Overload. Reserved capacity, criticality, sheddable batch. https://sre.google/sre-book/handling-overload/
- Google, *Site Reliability Engineering*, Service Level Objectives. SLI, SLO, and SLA. https://sre.google/sre-book/service-level-objectives/
- Google, *Site Reliability Engineering*, Monitoring Distributed Systems. Latency, traffic, errors, saturation. https://sre.google/sre-book/monitoring-distributed-systems/
- Google, *The Site Reliability Workbook*, Managing Load. Autoscaler lag; spare capacity for live traffic. https://sre.google/workbook/managing-load/
- Dean and Barroso, "The Tail at Scale," 2013. Tail latency and queueing. https://research.google/pubs/the-tail-at-scale/ and https://cacm.acm.org/research/the-tail-at-scale/
- Google Cloud blog, load shedding and work conservation. https://cloud.google.com/blog/products/gcp/using-load-shedding-to-survive-a-success-disaster-cre-life-lessons
- Gil Tene, "How NOT to Measure Latency." Coordinated omission in closed-loop tests. https://www.youtube.com/watch?v=lJ8ydIuPFeU

**GPU quota, isolation, and busy-time**

- Kubernetes, Resource Quotas. Hard aggregate GPU limits. https://kubernetes.io/docs/concepts/policy/resource-quotas/
- Kubernetes, Schedule GPUs. Device resources such as `nvidia.com/gpu`. https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/
- NVIDIA, Multi-Instance GPU User Guide. Isolated GPU partitions. https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/
- NVIDIA, `nvidia-smi` utilization. GPU-Util as percent of sample time with one or more kernels executing. https://docs.nvidia.com/deploy/nvidia-smi/index.html
- Kubernetes, Pod Priority and Preemption. Admit critical work first. https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/

**Batching and LLM serving**

- Yu et al., Orca, OSDI 2022. Iteration-level scheduling and selective batching. https://www.usenix.org/conference/osdi22/presentation/yu and https://www.usenix.org/system/files/osdi22-yu.pdf
- Kwon et al., vLLM / PagedAttention, SOSP 2023. Paged KV blocks; preemption by swap or recompute. https://arxiv.org/abs/2309.06180
- Zhong et al., DistServe, OSDI 2024. Prefill and decode interference; TTFT and TPOT; goodput. https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin and https://www.usenix.org/system/files/osdi24-zhong-yinmin.pdf
- Agrawal et al., Sarathi-Serve, OSDI 2024. Chunked prefills. https://www.usenix.org/conference/osdi24/presentation/agrawal and https://www.usenix.org/system/files/osdi24-agrawal.pdf
- Crankshaw et al., Clipper, NSDI 2017. Batching, latency, and an SLO. https://www.usenix.org/conference/nsdi17/technical-sessions/presentation/crankshaw and https://www.usenix.org/system/files/conference/nsdi17/nsdi17-crankshaw.pdf
- Sheng et al., S-LoRA, MLSys 2024. Unified paging of adapters and KV cache. https://proceedings.mlsys.org/paper_files/paper/2024/hash/906419cd502575b617cc489a1a696a67-Abstract-Conference.html
- Chen et al., Punica, MLSys 2024. Multi-adapter serving on one base; SGMV. https://proceedings.mlsys.org/paper_files/paper/2024/file/054de805fcceb78a201f5e9d53c85908-Paper-Conference.pdf
- NVIDIA Triton, dynamic batching. Server-side grouping and delay. https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/batcher.html
- vLLM engine arguments. Caps on sequences and batched tokens. https://docs.vllm.ai/en/stable/configuration/engine_args/
- vLLM, automatic prefix caching. Engine reuse of KV blocks; decode still runs. https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/
- Hugging Face TGI, streaming. Perceived wait; overload when capped. https://huggingface.co/docs/text-generation-inference/en/conceptual/streaming
- OpenAI, Batch API. Patient letters stay off vendor batch paths. https://developers.openai.com/api/docs/guides/batch
- Leviathan, Kalman, and Matias, speculative decoding. Draft and verify. Later lever. https://arxiv.org/abs/2211.17192

**Cold start, probes, and autoscaling lag**

- Kubernetes, probes. Startup, readiness, and liveness. https://kubernetes.io/docs/concepts/workloads/pods/probes/
- Kubernetes, Horizontal Pod Autoscaler. A periodic control loop. https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/
- GKE, HPA troubleshooting. Metric-to-scale delay is normal. https://cloud.google.com/kubernetes-engine/docs/troubleshooting/horizontal-pod-autoscaling
- KEDA, ScaledObject. Queue-depth scale remains reactive. https://keda.sh/docs/2.21/reference/scaledobject-spec/
- AWS, Auto Scaling overview. Scheduled, predictive, and dynamic. https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS, predictive, scheduled, and dynamic scaling. https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html
- Google Cloud Run, GPU configuration and best practices. GPU start and model load. https://cloud.google.com/run/docs/configuring/services/gpu and https://cloud.google.com/run/docs/configuring/services/gpu-best-practices

**Token cost and today's rate**

- OWASP LLM10:2025, Unbounded Consumption. Token and GPU floods. https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/
- OWASP Top 10 for LLM Applications 2025. https://genai.owasp.org/llm-top-10/
- FinOps Foundation, Unit Economics. https://www.finops.org/framework/capabilities/unit-economics/
- FinOps Foundation, FinOps for AI overview. Cost per successful outcome. https://www.finops.org/wg/finops-for-ai-overview/
- FinOps Foundation, token costs from provider APIs. Confirm current pricing. https://www.finops.org/wg/token-economics-saas/
- FOCUS, AI model billing. https://focus.finops.org/docs/specification/v1-5/features/ai-model-billing/
- OpenAI, pricing. Leave the figures on the page. https://developers.openai.com/api/docs/pricing
- NIST AI RMF Manage playbook. https://airc.nist.gov/airmf-resources/playbook/manage/

**Public cache, prompt cache, and engine prefix cache**

- OpenAI, prompt caching. The model still generates. https://developers.openai.com/api/docs/guides/prompt-caching
- Anthropic, prompt caching. Prefix cache; fresh generation. https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- vLLM, prefix-caching design. Block reuse on the local engine. https://docs.vllm.ai/en/stable/design/prefix_caching/
- GPTCache. Application-level response caching. https://github.com/zilliztech/GPTCache
- Amazon ElastiCache, semantic-caching best practices. Freshness and expiry. https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-best-practices.html

**PHI, classification, and residency, as background only**

- HHS, HIPAA and cloud computing. https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html
- HHS, business associates. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/business-associates/index.html
- HHS, de-identification. https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html
- SDAIA, Personal Data Protection Law. Health data as sensitive. https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf
- SDAIA, PDPL Implementing Regulation. https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLaw.pdf
- NDMO / SDAIA data-management and personal-data standards. https://sdaia.gov.sa/ndmo/Files/PoliciesEn001.pdf
- SDAIA, Data Classification Policy. https://sdaia.gov.sa/en/SDAIA/about/Documents/DataClassificationPolicy.pdf
- SDAIA, Generative AI Guidelines for Government. https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf
- SDAIA, regulations index. https://sdaia.gov.sa/en/SDAIA/about/pages/regulationsandpolicies.aspx

**Course anchors**

- The course frameworks page, especially zone and residency, in-force document, and incident reconstruction.
- The artifact catalog, especially interview notes and the operations plan as the Friday form.

The next morning turns from a planned surge to an unplanned failure: a site that goes away, a partner that times out, and a degraded mode that still has to protect the patient reply.
