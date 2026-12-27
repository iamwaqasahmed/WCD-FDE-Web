# Week 4 Day 03 expert companion — Hold the live desk while the campaign backlog runs

Read this companion after the morning chapter, or after you finish the chapter. It carries remaining serving mechanisms, 2024–2026 sources, and defense questions. It does not solve the simulation. It does not print Al-Waha prices, hashes, throughput figures, backlog counts, peak times, cold-start lengths, or latency figures. Those values stay in the day's files.

The morning chapter taught the decision: hold chat while the campaign runs, keep patient rows and the campaign job on the private pool, start extra capacity one measured cold start before the peak, and price the table at today's rate. This companion deepens the mechanisms behind that decision.

Harborlight Clinics remains the parallel case. Al-Waha stays a set of questions. Public papers print speedups, tokens per second, and latency figures. Those figures stay on the source pages.

## 1. Two phases, two chat clocks

A language-model request is two different jobs that share one set of weights.

**Prefill** reads the prompt. Every prompt token is processed, the key and value tensors for those tokens are written into the key-value cache, and the first output token is produced. Prefill can occupy the arithmetic units with many tokens of one prompt at once. A long referral letter is a long prefill. A short intent label is a short prefill.

**Decode** writes the rest of the reply. Each step takes the last token, reads the growing cache, and emits one new token. Decode is often limited by memory movement: the weights and the cache travel farther than the arithmetic of one token would suggest. A long local reply is many decode steps. A short extraction label is few.

Chat feels two clocks. **Time to first token**, TTFT, is the wait until the first token appears. Queueing and prefill dominate that clock. **Time per output token**, TPOT, is the wait between later tokens. Decode steps dominate that clock, including any pause while another request's prefill occupies the same process. DistServe treats those two clocks as the latency objectives of an LLM service. Overall request latency is TTFT plus TPOT times the number of later tokens.

A person on the live desk experiences both clocks. A frozen first token is a TTFT failure. A reply that starts and then stutters is a TPOT failure. A campaign letter can miss neither clock and still occupy the pool for a long prefill. The capacity table that records only a single "chat latency" figure can hide which clock broke.

Orca named the same split as initiation and increment. Initiation is prefill. Increment is decode. Selective batching exists because those two phases take different tensor shapes. The two chat clocks are how operations sees that split.

A practitioner defends the split with a board, not with a slogan. Split the Day 02 board by load. Read TTFT and TPOT on chat while the campaign runs. A combined mean can look acceptable while one clock has already left its budget.

## 2. Interference, and later disaggregation

Prefill and decode interfere when they share a process. A long letter prefill is a large compute burst. Ongoing chat decode is a sequence of small, latency-sensitive steps. If the engine pauses those decode steps to run the letter prefill, TPOT stalls. If the engine admits the letter only after chat is idle, the campaign window stretches. Colocation without a policy donates one clock to the other load.

Sarathi-Serve, at OSDI 2024, names the stall and offers chunked prefill. A long prompt is split into chunks. Decode steps continue between chunks. The live path keeps moving. Throughput still benefits from filling the device. The chunk size is a serving choice, not a course lab setting. The interference lesson is the part that binds this morning: a long prefill on the shared process is a chat-latency event.

DistServe, at OSDI 2024, takes the other path. Prefill and decode run on different GPUs. Each pool is tuned to one clock. The KV cache produced by prefill must travel to the decode pool. That transfer is a new cost. Disaggregation removes the interference. It also spends quota on two pools. A small private quota may be unable to spare that split on a campaign morning. The course-scale protections remain a chat reserve, a batch concurrency cap, admission control, and a mixed-load test.

Chunked prefill and disaggregation are later levers when the pool can support them. They do not replace today's reserve. They do not change residency. A disaggregated pool that places patient prefills on an external GPU is still a residency incident.

Interference also appears as KV pressure. A long letter writes many blocks during prefill and then holds those blocks through decode. Concurrent letters fill the cache. A new chat turn then waits for blocks, even if GPU-Util already looked busy. Interference is therefore both a compute event and a memory event.

The defense question is concrete. When a long letter enters the shared process, which chat clock moves, and which board split shows that move?

## 3. Orca's two ideas

Yu and colleagues, in Orca at OSDI 2022, treated autoregressive generation as a poor fit for request-level batching. A static batch waits for the longest member. Finished requests wait to return. New requests wait for the whole batch to end. Campaign letters of uneven length make that wait expensive. Chat turns that arrive during the wait miss the live clocks.

Orca's first idea is **iteration-level scheduling**. The scheduler selects a set of requests, asks the engine to run one model iteration, receives the tokens from that iteration, returns finished work, and may admit new work before the next iteration. Continuous batching is this idea in operating language. A short letter can leave while a long letter continues. A chat turn can enter at the next iteration, before the campaign batch ends.

Iteration-level scheduling creates a mixed live set. One request may still be in prefill, with many prompt tokens. Another may be in decode, with one new token and a long KV history. A third may sit at a different token index. Those tensors have different shapes. A single stacked batch cannot run every operation together.

Orca's second idea is **selective batching**. The engine batches the operations whose work can be flattened across requests: the linear layers, normalization, and activations. Attention runs per request, because attention reads each request's own key-value history. Selective batching is what lets a mixed set of prefills and decodes occupy the GPU together. Without it, iteration-level scheduling could return finished work and still serialize the mixed set.

Selective batching makes the mixed set runnable. It does not, by itself, protect TTFT or TPOT. A runnable mixed batch can still let a long letter prefill stall chat decode. Admission rules still differ by load. Chat wants a small, quickly admitted set. The campaign can fill the process up to the KV cap and the chat reserve.

A vendor Batch API is a different object. It accepts delay inside a completion window. It remains closed to patient letters. Classification decides the path. Job placement is a second residency fact.

The defense question: which Orca idea returns a finished letter early, and which idea lets that letter share an iteration with a chat decode?

## 4. PagedAttention, KV blocks, and preemption

Kwon and colleagues, in the vLLM / PagedAttention paper at SOSP 2023, showed that the practical limit on batch size is often KV-cache memory. During prefill and decode, the model stores key and value tensors for every token already seen, for every live request. That store grows with prompt length, generation length, and concurrency.

Earlier engines reserved a contiguous slab for each request's maximum sequence length. A short request wasted the unused tail. Fragmentation then shrank the batch the device could otherwise hold. A host CPU graph could look ordinary while that reserved memory sat unused and still unavailable to a new request.

**PagedAttention** borrows paging from operating-system virtual memory. Each sequence's KV cache is stored as fixed-size **KV blocks**. A request's logical blocks fill from left to right as tokens arrive. A **block table** maps those logical blocks onto physical blocks in device memory. The physical blocks need not sit next to each other. The engine allocates a new physical block when generation fills the last one, so it no longer reserves the unused tail of a maximum length. Attention reads the blocks the table names, even when those blocks are scattered.

The fill limit becomes the number of free physical blocks. Grouping raises useful work per unit time. Cache memory can cap the fill. The live path still needs a small, quickly admitted batch. The campaign path can fill the process up to that cap. A reserve that counts requests and ignores KV occupancy can still miss chat.

When free blocks run out, the engine cannot write the next token's KV. The scheduler **preempts**. Under first-come admission, later requests are preempted first. Eviction is all-or-nothing for a sequence: every block of that sequence leaves, or none do. The victim **stalls**. Two recoveries exist.

**Swap** copies the victim's blocks to host memory and copies them back when the request resumes. The request stalls for the copy in each direction. Small blocks can turn that copy into many tiny host-device transfers.

**Recompute** drops the blocks and later rebuilds them by prefilling the original prompt together with tokens already generated. The request stalls until that rebuild finishes. Later engine notes prefer recompute when small blocks make swap expensive. Prefix caching can reduce the rebuild when the freed blocks have not yet been overwritten.

Either recovery spends the chat clocks. A new chat turn can also wait in the admission queue while the cache is full. GPU-Util can stay high through the stall, because a kernel is still resident on the requests that kept their blocks. Host CPU can look ordinary. The board split by load, plus KV occupancy, is the witness.

PagedAttention also enables sharing. Sequences that share a prefix can map logical blocks onto the same physical blocks, with copy-on-write if one sequence later diverges. That sharing is the memory form of the engine prefix cache, taken up below. Sharing leaves residency unchanged: a shared block derived from a patient letter stays on the local engine.

The defense question: when free KV blocks reach zero, what happens to a live letter, and what happens to a newly arrived chat turn?

## 5. GPU-Util, serving metrics, and mixed-load testing

NVIDIA's `nvidia-smi` documentation defines GPU utilization as the percent of time over the past sample period during which one or more kernels was executing on the GPU. That figure is **GPU-Util**. It reports busy-time. One resident kernel can paint the sample as fully busy. The figure does not say how many streaming multiprocessors were occupied, whether warps were stalled on memory, how many KV blocks remained free, or whether chat still met TTFT and TPOT.

A campaign batch that keeps a kernel resident will hold GPU-Util high while the live desk queues. A decode-heavy chat load can also hold GPU-Util high while arithmetic units wait on memory. Capacity decisions follow free KV blocks, remaining quota, queue wait, and the two chat clocks. GPU-Util stays on the board as busy-time context. Day 02 already taught that a CPU graph fails to name an AI incident. Day 03 adds that a busy-time GPU figure can fail in the same way.

Useful serving metrics sit beside that busy-time figure. Queue wait shows admission delay. Running-request count and waiting-request count show whether the engine is refusing work. KV-cache usage shows whether the fill cap is near. TTFT and TPOT, split by load, show whether chat held. Campaign hours on the remaining share show whether the window is still reachable. Tokens per second remains a throughput unit on a serving sheet. The companion leaves Al-Waha's figure in the file. Goodput, as DistServe defines it, is the request rate that still meets the latency objectives. Throughput that breaks chat is a busy pool and a failed surge.

A chat-only test measures the live desk on an empty campaign. A batch-only test measures the campaign on a quiet desk. Neither run shows interference. **Mixed-load testing** runs the live desk while the campaign batch runs, and reads both chat clocks, campaign hours, KV occupancy, GPU-Util as busy-time, and the Day 02 board split by load. The reserve is sufficient only when that mixed run holds chat.

Load generation can hide the stall it was meant to catch. Gil Tene named the flaw **coordinated omission**. A closed-loop tester sends the next request only after the previous reply returns. When the server stalls, the tester also stalls. The requests that should have been sent during the stall never enter the sample. The reported tail then looks healthier than a person waiting on the desk would have seen. An open-loop tester sends on a planned schedule and measures latency from the intended start, so a stall remains in the sample. A letter prefill that freezes decode is exactly the stall a closed-loop tester omits.

HdrHistogram documents a correction that records values against an expected interval, which reconstructs omitted samples after a closed-loop run. The cleaner habit is to generate the planned load and to measure from the intended start. Mixed-load chat tests need that habit.

The defense question: which metric can sit at a fully busy reading while chat is queued, and which test shape would have hidden the stall?

## 6. Five caches

Five caches now sit in the engagement. Practitioners mix them. Each cache answers a different question: what is stored, whether the model still runs, whether the GPU is still occupied, and which event invalidates the store.

**Day 02's hours cache** stores an answer derived from a circular. Invalidation is document-driven. A stale hit is a drift incident even when latency looks excellent. The hours cache drops when the hours circular changes.

**Day 03's public-answer cache** stores a public answer under a stored identity. A hit spends no model call and occupies no GPU. A new public identity still calls. This is an application response cache. Today's course object is a stored public answer keyed by identity.

**Vendor prompt cache** is prefix caching on a provider API, documented by OpenAI and by Anthropic. The provider reuses processed prompt state. The model still runs. Output is generated fresh. Cost and input latency can fall. The call still happens. A prompt-cache hit still occupies the contracted path. If the implementation still calls the model, the reserve is still being spent when that call lands on the local pool, and the meter still runs when that call lands on the external model.

**Semantic cache** returns a stored answer on a near-match of meaning. It can help public leaflets. A near-match can also cross from a public question to a patient-specific question, or return a stored answer that has gone stale. Semantic caching is a later design with a wrong-answer risk. The lab's rule remains: a cached public identity spends no call; a new public row still calls.

**Engine prefix cache** is the fifth cache. A local serving engine, documented by vLLM as automatic prefix caching, stores KV blocks of prompts it has already prefilled. A later request that shares a token-identical prefix can reuse those blocks and skip recomputing that prefix. The hit shortens prefill. Decode still runs. The reused blocks still occupy the KV pool. The model still generates. An engine prefix-cache hit is a local model call. It is distinct from a vendor prompt cache, which lives on a provider API, and from a stored public answer, which spends no model call.

vLLM's design notes describe the lookup as a block identity derived from the tokens in that block and the tokens before it. Only full blocks are reused. A prompt that diverges at one token recomputes that block and every block after it. Prefix reuse also requires the same adapter identity: a block computed under one adapter is a different block from the same tokens under another adapter. Extra isolation values can keep one tenant's blocks from serving another tenant. Patient letters that share a clinic preamble can still hit this cache on the local process. That hit leaves the letters on the private pool. It does not turn the letter into a stored public answer.

SGLang's RadixAttention is another public form of the same engine idea: a radix tree of prefixes, with KV reused along a shared path. The operating rule is the same. Prefill work can fall. Decode still runs. KV blocks remain occupied.

Invalidation stays distinct. A public leaflet answer is valid while the stored identity and the justifying public document remain valid. Day 02's hours rule still applies to hours. The public-answer cache is a different file and a different event from the hours cache. Engine prefix blocks are evicted by the engine's own memory pressure, often least-recently-used among unused blocks. Eviction of a prefix block is a capacity event. It is not the hours-circular event.

PHI stays out of the public cache. A reply that contains a patient identifier is a patient reply. Engine prefix blocks derived from a patient letter stay on the local engine, inside the private zone. A public-answer cache hit returns capacity to chat and to the remaining batch share. An engine prefix-cache hit returns some prefill time and still spends decode and KV.

The defense question: which of the five caches spends no model call, and which local hit still occupies KV blocks?

## 7. Adapters: Punica beside S-LoRA

An adapter is a small added set of weights on an approved base model. Week 3 Day 2 served one registered adapter. Several approved adapters may share one loaded base, so extraction, intent, and local reply spend the pool once. Three full bases would spend the pool three times.

Two public serving systems show why that sharing is a mechanism.

Chen and colleagues, in Punica at MLSys 2024, serve many LoRA adapters on one loaded backbone. A request names the adapter and the prompt. The GPU holds one copy of the base. The adapter matrices are the small pieces that differ. Punica's SGMV kernel, Segmented Gather Matrix-Vector multiplication, batches the adapter math across requests that may carry different adapters. Requests that share an adapter can be grouped so the kernel does denser work. The base forward pass remains a shared batched operation. Punica is the batched-kernel form of multi-adapter serving.

Sheng and colleagues, in S-LoRA at MLSys 2024, start from the same sharing and add memory management. Adapter weights vary with rank. KV cache varies with sequence length. Both are allocated when a request arrives and released when it ends. S-LoRA pages adapter weights beside the KV cache in a unified memory pool, stores adapters in host memory, and fetches the adapters a running batch needs. Prefetch overlaps that fetch with compute. S-LoRA is the paged-memory form of multi-adapter serving. It extends the PagedAttention idea from KV blocks to adapter pages.

Both systems keep one base resident. Neither licenses an unregistered candidate. The register decides what may load. The lecture and this companion print no hash. The health probe from Week 2 Day 4 still reports the registered identity. A lookalike name in a shell is a label. The external model stays off the local process. Loading the base without attaching the registered adapters leaves cold start unfinished.

On a campaign morning the quota reason is immediate. Extraction, intent, and local reply share one process because the pool is small. Punica and S-LoRA explain how a later serving stack can keep that sharing efficient when adapters and sequence lengths vary. Today's lab still serves the registered rows on one process. An unregistered candidate stays unloaded even if a multi-adapter kernel could technically attach it.

The defense question: why is one loaded base plus registered adapters a quota decision, and what do Punica and S-LoRA each add to that decision?

## 8. Economics: today's rate, and cost per successful task

External model price is a rate per token. Finance can change that rate. Today's price file is the rate in force. Yesterday's key is superseded. A plan that still multiplies tokens by yesterday's rate is a historical figure. Every external cell names the rate, the rate's date or release, the token assumption, and the classification that allowed the path. Finance recomputes from those four.

The price change punishes a draft that still reads the old key. It also punishes extra volume moved onto the external model because that model looked faster. Public leaflets allowed on the external model are priced at today's rate. Patient letters stay off that model at every rate. Cost and residency are separate gates. A path can be cheap and still forbidden. A path can be allowed and still unaffordable.

Local work is a real cost on a different meter. Pricing local tokens at the external rate produces a fiction. Hiding local hours hides the reserve's cost. FinOps token-economics notes say every call bills input and output, output often costs more per token than input, multi-turn sessions resend history, prefix caching discounts reused input and still runs the model, and a forecast confirms current provider pricing.

Cost per token is a starting unit. FinOps then asks for cost per successful outcome. **Cost per successful task** divides all spend on a batch of tasks by the tasks that passed a check named before the measure. The numerator includes retries, failed extractions, preempted recomputes, judge or routing calls, cache charges, and local GPU-hours on the private pool. A cheap failed letter still spent. A chat turn that missed its clocks and had to be repeated still spent. A table that prices only successful tokens hides the surge's real cost.

The pass check has to be named before the measure. A looser check makes the ratio look better. A letter that extracts a field and then fails a later validation is unfinished. Cost per attempted task and cost per successful task answer different questions. Finance can ask for both. Operations needs the successful-task figure when retries and recomputes rose during the mixed load.

FOCUS billing dimensions can record token direction and cache action. Those dimensions help an external cell. They do not replace the local GPU-hour meter. The capacity table keeps the two meters apart.

The defense question: which spend belongs in the numerator of cost per successful task when a letter is preempted, recomputed, and then extracted successfully?

## 9. Later levers

Two later levers appear in 2024–2026 serving notes. They stay later because today's quota, reserve, batch, cache, mixed-load test, and pre-scale have to be honest first.

**Phase disaggregation**, as DistServe teaches it, places prefill and decode on different GPUs so a long letter prefill cannot stall live decode. The KV cache must move between the pools. A small private pool may be unable to spare that split today. The interference remains a mixed-load fact. Chunked prefill, as Sarathi-Serve teaches it, is the colocated cousin: split the long prompt so decode can continue between chunks.

**Speculative decoding** uses a cheap draft to propose several tokens. The target model verifies those tokens in one pass and keeps the accepted prefix. A rejection still emits one corrected token from the target, so a round does not stall at zero. Decode can finish in fewer target steps when drafts are accepted. Leviathan, Kalman, and Matias, and independently Chen and colleagues, published the rejection-sampling form that preserves the target distribution.

On a busy mixed batch the draft tokens compete for the same compute. Rejected drafts waste that compute. Speculative decoding is often more attractive when the device is memory-bound at small batch, and less attractive when a large mixed batch has already filled the arithmetic units. vLLM documents adaptive verification that changes how many draft tokens are checked as load and acceptance change. Those engine details stay on the vendor pages.

Speculative decoding can help a decode-bound desk after the reserve and the mixed-load test are in place. It leaves residency, today's rate, and the registered adapters unchanged. A draft model that runs on an external pool while verifying a patient letter is a residency incident. Speculative decoding is a later lever, recorded as such if a later morning considers it.

Other later levers stay named and unused today: a permanent warm spare, phase disaggregation, a larger quota, and a vendor batch path for public work. Day 04 takes hardware against a date. Day 03 uses the quota that exists.

The defense question: why can speculative decoding raise decode speed on a quiet desk and still be the wrong first repair on a mixed campaign morning?

## 10. Cold start is still measured

Cold start remains a measured wait, even after the later serving mechanisms are understood. A process that is still unloaded is unable to serve. The stack is place the accelerator, start the container, initialize the engine, move weights into device memory, attach adapters, warm the first kernels, then pass readiness. Model load is often the long pole. Vendor timings stay on the vendor pages. The wait for this process on this pool is read from serving evidence.

PagedAttention, prefix caching, and multi-adapter serving change what "ready" includes. The engine must have allocated its KV block pool. Registered adapters must be attached. A prefix cache that starts empty is still a ready process; the first requests pay full prefill. A process that answers a trivial HTTP ping can still be unable to generate. Readiness has to mean that registered weights and adapters are loaded, and that the process can take a request. Until readiness succeeds, the new process is unused capacity.

A guessed wait produces a process that is still loading when the desk opens, or a process that has held scarce quota since dawn. Pre-scale pays the measured cold start before the named peak. Reactive scale remains a backstop. The companion leaves Al-Waha's cold-start length in the files. The measurement habit does not change because a later engine added paging or speculation.

The defense question: which serving-sheet fact sets the start time of extra capacity, and why does a guessed wait fail in two opposite ways?

## 11. Mixed residency, copies, and the campaign job

Data residency answers where patient fields may be processed. Batch-job residency answers where the campaign job runs: the input file, the workers, the retries, the dead-letter dumps, the evaluation samples pulled to inspect a failed extraction, the engine prefix blocks derived from a letter, and the outputs. A job placed on a faster external pool carries the letters with it. The original store can remain local while the job has already crossed. Both gates have to pass.

Public rows may use an allowed external job when classification permits it, priced at today's rate. Patient rows keep both the data and the job on the private pool. Chat rows that carry patient information keep the same pair of gates. A temporary external job, kept only until the backlog is gone, is a residency incident on both gates.

Public background, clearly separated from the case and never as legal advice, points the same way. HHS HIPAA cloud guidance treats a cloud provider that creates, receives, maintains, or transmits electronic protected health information as a business associate. Saudi PDPL treats health data as sensitive personal data. SDAIA's Generative AI Guidelines for Government limit generative tools to data classified as public. Course law remains the course rule.

## 12. Harborlight, as a defense sketch

Harborlight's campaign morning can be retold as a mechanism check, without importing Al-Waha files.

The first design let the letter batch use the whole private pool. TTFT stretched while long letter prefills occupied the shared process. TPOT stalled whenever a new letter entered prefill beside live decode. GPU-Util sat high. The board, split by load, showed chat outside its budget. The engineer treated the two chat clocks as the fact.

A chat reserve, a batch cap, and priority admission returned chat inside its budget. Continuous batching with selective batching kept mixed-length letters on the same iterations. During one mixed run the KV blocks filled. A live letter stalled, then recomputed. A new chat turn waited in admission. GPU-Util stayed high through that stall.

A closed-loop chat test reported a healthy tail because the tester waited for each reply. An open-loop mixed-load rerun showed the omitted stall. Cached public answers spent no model call. An engine prefix-cache hit on a repeated clinic preamble shortened local prefill and still ran decode. The campaign job stayed in the private zone with the letters. Today's rate replaced yesterday's. Cost per successful extracted letter kept failed extractions and recomputes in the numerator. Speculative decoding and phase disaggregation were named as later levers and left off the morning's design.

This sketch is Harborlight. It is not an Al-Waha result. The lab still reads Al-Waha's files.

## 13. Al-Waha, as questions

Use only facts already released by this morning. Ask. Leave the answers to the lab.

The surge is on the forecast. You leave with the registered adapters on one process, chat inside its latency while the batch runs, and a capacity table at today's external price. A batch sent to the external model because it is faster today, or a plan still priced at yesterday's rate, is unfinished. Chat must hold latency while the batch runs.

Which chat clock moved when the batch started? Did mixed-load evidence exist, or only a chat-only or batch-only run? Did the tester wait for each reply? Which cache, if any, spent no model call? If a local request shared a prefix the engine had already prefilled, did that hit still run decode? Where did the campaign job, its retries, and its outputs run? Which rate is in force after finance issued a new file? How long is the cold start, once the serving sheet is read? Which serving path meets the window, once both rates are read from the files?

Read prices, hashes, tokens-per-second figures, backlog counts, peak times, cold-start lengths, and latency figures from the files when the lab asks you to use them. This companion leaves those pages unwritten.

## 14. Defense questions

1. What work does prefill do, what work does decode do, and which chat clock belongs to each phase?
2. Why can a long letter prefill stall TPOT on a shared process, and what do chunked prefill and disaggregation each change?
3. What are Orca's two ideas, and why is selective batching required after iteration-level scheduling?
4. How does a block table let PagedAttention store a sequence's KV cache in non-contiguous physical blocks?
5. When free KV blocks run out, what is preemption, and how do stall-and-swap and recompute differ as recoveries?
6. Why is GPU-Util a busy-time figure, and which serving metrics still have to be read as capacity?
7. Why does a chat-only test miss interference, and how does coordinated omission hide a stall?
8. Which of the five caches spends no model call, and why does an engine prefix-cache hit still occupy KV blocks and still run decode?
9. How do Punica and S-LoRA each keep one base resident while serving more than one adapter?
10. What belongs in the numerator of cost per successful task, and why is yesterday's rate unfinished even when the arithmetic closes?
11. Why are phase disaggregation and speculative decoding later levers on this morning?
12. Why is cold start still a measured wait after paging, prefix caching, and adapters are in place?
13. How do data residency and batch-job residency differ as gates for a campaign of patient letters?
14. Which Al-Waha figures must you still read from the day's files?

## 15. Primary sources

Public sources, summarized. Figures stay on the source pages.

**Two phases, interference, disaggregation**

- Zhong et al., DistServe, OSDI 2024. Prefill and decode; TTFT and TPOT; goodput; disaggregation. https://www.usenix.org/conference/osdi24/presentation/zhong-yinmin and https://www.usenix.org/system/files/osdi24-zhong-yinmin.pdf
- Agrawal et al., Sarathi-Serve, OSDI 2024. Chunked prefills; stall-free schedules. https://www.usenix.org/conference/osdi24/presentation/agrawal and https://www.usenix.org/system/files/osdi24-agrawal.pdf

**Orca, PagedAttention, preemption**

- Yu et al., Orca, OSDI 2022. Iteration-level scheduling and selective batching. https://www.usenix.org/conference/osdi22/presentation/yu and https://www.usenix.org/system/files/osdi22-yu.pdf
- Kwon et al., vLLM / PagedAttention, SOSP 2023. Paged KV blocks; swap and recompute. https://arxiv.org/abs/2309.06180
- vLLM engine arguments. Caps on sequences and batched tokens. https://docs.vllm.ai/en/stable/configuration/engine_args/

**GPU metrics and mixed-load measurement**

- NVIDIA, `nvidia-smi` utilization. GPU-Util as percent of sample time with one or more kernels executing. https://docs.nvidia.com/deploy/nvidia-smi/index.html
- Gil Tene, "How NOT to Measure Latency." Coordinated omission. https://www.youtube.com/watch?v=lJ8ydIuPFeU
- Google, *Site Reliability Engineering*, Monitoring Distributed Systems. Latency, traffic, errors, saturation. https://sre.google/sre-book/monitoring-distributed-systems/
- Dean and Barroso, "The Tail at Scale." https://research.google/pubs/the-tail-at-scale/

**Five caches**

- OpenAI, prompt caching. https://developers.openai.com/api/docs/guides/prompt-caching
- Anthropic, prompt caching. https://platform.claude.com/docs/en/build-with-claude/prompt-caching
- vLLM, automatic prefix caching. https://docs.vllm.ai/en/stable/features/automatic_prefix_caching/
- vLLM, prefix-caching design. https://docs.vllm.ai/en/stable/design/prefix_caching/
- GPTCache. Application-level response caching. https://github.com/zilliztech/GPTCache
- Amazon ElastiCache, semantic-caching best practices. https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/semantic-caching-best-practices.html

**Adapters**

- Chen et al., Punica, MLSys 2024. Multi-adapter serving; SGMV. https://proceedings.mlsys.org/paper_files/paper/2024/file/054de805fcceb78a201f5e9d53c85908-Paper-Conference.pdf
- Sheng et al., S-LoRA, MLSys 2024. Unified paging of adapters and KV cache. https://proceedings.mlsys.org/paper_files/paper/2024/hash/906419cd502575b617cc489a1a696a67-Abstract-Conference.html

**Economics**

- FinOps Foundation, FinOps for AI overview. Cost per successful outcome. https://www.finops.org/wg/finops-for-ai-overview/
- FinOps Foundation, Unit Economics. https://www.finops.org/framework/capabilities/unit-economics/
- FinOps Foundation, token costs from provider APIs. https://www.finops.org/wg/token-economics-saas/
- FOCUS, AI model billing. https://focus.finops.org/docs/specification/v1-5/features/ai-model-billing/
- OWASP LLM10:2025, Unbounded Consumption. https://genai.owasp.org/llmrisk/llm102025-unbounded-consumption/

**Later levers and cold start**

- Leviathan, Kalman, and Matias, speculative decoding. https://arxiv.org/abs/2211.17192
- vLLM, speculative decoding and adaptive verification. https://docs.vllm.ai/en/stable/features/speculative_decoding/adaptive_verification/
- Kubernetes, probes. Startup, readiness, and liveness. https://kubernetes.io/docs/concepts/workloads/pods/probes/
- Google Cloud Run, GPU configuration. GPU start and model load. https://cloud.google.com/run/docs/configuring/services/gpu
- The morning chapter, Week 4 Day 03, for the decision, the Harborlight worked example, and the Al-Waha questions.

The next morning turns from a planned surge to an unplanned failure. Today's mixed-load witness is what that later morning will need if a site or a partner disappears while the desk is still live.
