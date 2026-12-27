# Week 3, Day 02 — Adapt form, retrieve facts, keep the ruling

Read this chapter before you open the day's `Student_Copy`. It teaches the idea of the morning. It does not do the lab.

Yesterday the data request produced a person-level waitlist, labels under the guideline in force, and a scanned synthetic sample. Today a signed ruling decides where training may happen and which model may be served. Week 1 already separated a change of weights from a lookup of a document. Today that split meets a signed constraint, a model register, a GPU quota, and a price cap.

## 1. Field vignette

The claims operations director of Amana Mutual wants a faster intake desk. Amana Mutual is an invented regulated insurer. It receives claim letters, portal messages, and broker notes. Nothing in this vignette is a real claimant's record.

The director's covering note asks for "a fine-tuned model that knows our claims language, our branch hours, and our document checklist, trained on last year's letters in the vendor's cloud." The vendor already hosts a large external model that Amana uses for public brochure text. The privacy office has signed a ruling: claimant identifiers and claims text stay off that external model. Training stays on Amana's private cloud. A cloud fine-tune is closed.

The private cloud has a small GPU quota. Finance has a price cap and a latency budget. The model register lists a small local model, a local embedding model, and one approved adapter row whose base is the small local model. An unregistered cloud-tune fixture exists in a vendor pack.

A weak prompt on the small local model can be scored. After that score, leftover failures split by kind. Letters fail on form: a default source type, and a blank named sub-type the letter text already contains. Messages fail on intent, except that emergency wording still hands off to a human. Hours fail because the prompt never saw this morning's circular. Some letters fail twice: the source type is wrong, and the hours sentence disagrees with the circular. That mixed leftover needs two repairs.

A vendor then offers an unregistered hash and a cloud-tune story. The first questions stay professional: which family each job belongs to, which hash is legal to serve, where each field may be processed, and why hours-like knowledge stays retrievable when it changes.

A default source type is a form failure. A missing circular is a fact failure. An identifying name on a public hours question is an illegal call. A letter that misses both the source type and the circular is mixed. Those four leftovers have four repairs.

## 2. Why this day exists in an FDE engagement

Week 1 Day 2 already separated fine-tuning from retrieval, and taught the smallest approach that can work: if a language model is still required, start with a prompt and an evaluation set; retrieve for missing facts; adapt weights only for leftover form or behavior failures.

The syllabus names prompt engineering, parameter-efficient fine-tuning, domain adaptation, and a comparison of prompting, fine-tuning, and retrieval. Those bullets are easy to hear as a fashion sequence. OpenAI's accuracy guide treats them as levers for different leftover failures. Huyen's *AI Engineering* treats retrieval as the fact path and fine-tuning as the form path. The FDE job is to pull the lever that matches the leftover failure, inside the ruling.

A client will often ask for one fine-tune that "knows everything." Extraction of named fields can be a prompt, then an adapter if the prompt fails the gate. Intent of a message can follow the same path. A published fact that changes by circular stays a retrieval question. A score from labeled columns remains classical machine learning. Clinical urgency remains blocked.

Prompt engineering is the first form lever. A clearer schema, a closed list of source types, and a few house examples can repair leftover form without touching weights. An adapter is the second form lever, and only after that repaired prompt has been scored.

Serving is a register decision. An unapproved hash is refused. A call that sends identifying fields to the external model is refused. A fit that needs more GPUs than the quota allows is refused. A quote that prices local tokens at the external rate can miss the cap. Training remains a zone decision. Hours remain a clock decision.

OpenAI's public documentation records that self-serve fine-tuning retired on 15 December 2026. The accuracy matrix still stands. This engagement's allowed path was never a vendor cloud-tune. The revised approach memo keeps Week 1 families and adds customization only where a measured leftover failure remains. The residency note maps every copy a training set, a prompt log, or an adapter checkpoint can hold.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Separate a prompt, an adapter, and retrieval, and name the leftover failure each one is built to repair.
2. Treat prompt engineering as the first form lever, and score a repaired prompt before proposing an adapter.
3. Diagnose a leftover failure as form, fact, mixed, or illegal, before choosing retrieval, prompt repair, an adapter, or refusal.
4. Explain LoRA as a frozen base plus a low-rank update, including initialization, scaling, target modules, merge, unmerge, disable, and the named base.
5. Explain a PEFT adapter as a small artifact that names its base, its rank, and its target modules.
6. Explain QLoRA as quantized storage of a frozen base plus higher-precision adapter training, used to keep a fit inside a GPU quota.
7. Treat register lineage, hash, status, base, zone, and served object as the serving identity.
8. Record residency for identifying fields, including every copy a later reviewer must be able to find.
9. Retrieve for facts that change and adapt for leftover form, and explain why hours-like knowledge stays retrievable when it changes.
10. Treat forgetting and memorization as measured risks, and distinguish SFT, DPO, and ORPO as training methods this morning does not run.
11. Revise an approach memo without dropping Week 1 families, and write a residency note a later reader can apply.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to separate a claim, a request, and a fact. You should already know the Week 1 family words, the three zones, and that identifiers stay off the external model. You should already know that Week 2 Day 4 left a health probe that reports a registered hash, and yesterday's products: a person-level waitlist, labels under the guideline in force, and a scanned synthetic sample.

Yesterday's guideline-in-force labels and scanned sample are the only honest training material for leftover form. A person split still matters if the same claimant can appear in more than one letter.

This chapter does not cover the lab steps. It does not name the files to replace, the commands to run, the check messages, or the values that live in the register, the quota file, the price cap, or the held-out slices. It does not run a training loop, and it does not print a register hash, a GPU count, a price, a score, or a held-out label. Those belong to the `Student_Copy`.

## 5. Mental model

Hold three customization objects apart, then hold two control objects beside them, then the method names under the adapter.

A **prompt** is an instruction given at call time. The weights stay as they were. Prompt engineering is the first form lever: clearer instructions, a closed schema, and a few house examples. A prompt is a weak store of changing facts.

An **adapter**, in this course, is a small set of extra weights attached to an approved base model. The base stays frozen. The adapter learns leftover form from allowed examples and is registered before it is served. It can also memorize facts and identifiers from training text, and it can forget earlier skills.

**Retrieval** looks up an answer in a document or a table the asker is allowed to see. It is the path for facts that change. Tomorrow that citation must also be in force and in audience. Today the family decision is enough.

The **register** is the system of record for serving. A row names an identifier, a hash, a base, a zone, and a status. Only an approved row may be served. The hash is copied from the row. The served object also has to be named: adapter-on-base, merged weights, or the base with the adapter disabled. **Residency** is where a field may be stored and processed. Identifying fields stay in the private zone. Public hours may be classed as public. Every copy counts.

**LoRA** freezes \(W\) and trains two small matrices whose product is a low-rank update. Rank is width. **QLoRA** stores the frozen base in a narrow type and trains the LoRA matrices in a higher type. **PEFT** is the family name. LoRA is the method this engagement registers. **SFT**, **DPO**, and **ORPO** are training objectives. This morning does not run any of them.

The mental model in one sentence: score a repaired prompt, retrieve facts that change, adapt leftover form on a registered private-zone adapter, and refuse any path the ruling, the register, the quota, or the price cap has closed. Name the leftover failure before you name the lever.

## 6. Decision rules and heuristics

**Start with the family, then customize.** Name the decision, the system of record, and the harm of a wrong answer. A table fact starts as a query or a classical model. A changing document starts as retrieval. A live status starts as a tool.

**Diagnose before you customize.** After the prompt baseline, sort leftover failures into form, fact, mixed, or illegal. Missing or stale facts ask for retrieval or a tool. Inconsistent form asks for prompt repair, then an adapter if the prompt still fails the gate. A mixed leftover is split and repaired on both clocks. An illegal call is refused.

**Use the accuracy matrix in course words.** Context optimization covers a missing, stale, or proprietary fact. Model optimization covers drifting format, tone, or instruction-following. Start at the prompt. Pull the lever the failures name. Extra retrieved context can add noise to a form task.

**Repair the prompt before you adapt.** Write the schema, name the closed list, and show a few house examples. Score that repaired prompt on the same slice the adapter will face. An adapter ships only if it beats that baseline and still meets cost, latency, privacy, and ownership gates. The served path and the scored baseline are different objects.

**Adapt for form. Retrieve for facts.** Source type, sub-specialty wording, intent labels, house shorthand, and preferred phrasing are form. Branch hours, holiday hours, and circular checklists are retrieval. If both fail, repair retrieval of the facts first when the facts are the harm, then adapt leftover form.

**Hours-like knowledge stays retrievable when it changes.** Hours are published, site-specific, and seasonal. Retrieval can cite the current table the morning after a circular.

**Train only where the ruling allows.** Claims text and identifying fields stay off the external model. Labels follow the guideline in force. Scan before training text is used. A synthetic sample permits sharing an invented mix.

**Serve only an approved register row.** The legal hash is copied from the approved adapter row. Adapter identity includes the base. A merged checkpoint, an unmerged pair, and a disabled adapter are three serving identities.

**Fit inside the GPU quota.** Rank, batch, sequence length, target modules, and quantization are choices under a quota. QLoRA is one way to keep a useful rank inside the quota. A fit that asks for more GPUs than the quota allows is refused. Kubernetes is one enforcement analog. The quota is a hard limit wherever the job runs. Choose the smallest rank that clears the gate. The lecture does not name the client rank.

**Price the path residency allows.** Local tokens at the local rate. External tokens at the external rate. Latency sits in the same budget. A cheaper external path that the ruling closed is outside the candidate set.

**Refuse a call that would send identifying fields to the external model.** The router inspects the fields that travel with the task, including a name attached to a public hours question. Hours questions return retrieval. A tabular score stays classical.

**Keep Week 1 families on the revised memo.** Customization is a second table for tasks that still need a language model.

**Record residency as fields and zones.** National identifier, date of birth, name, and phone stay in the private zone. Hours can be public when the catalog classes them as public.

**Domain adaptation is form.** House shorthand, clause identifiers, and preferred phrasing are behavior. Hours stay on retrieval.

**Measure forgetting and memorization.** An adapter that clears the form gate can still lose an earlier skill, or emit a training string. Both risks are scored.

**Emergency wording still hands off to a human.** The assistant does not grade urgency.

## 7. Technical foundations

### 7.1 Prompt, adapter, and retrieval as three mechanisms

A prompt changes the context of a call. The model reads the instruction, the schema, and any examples, then produces tokens. OpenAI's accuracy guide uses an exam analogy: learned memory is many examples of the task; in-context memory is looking the fact up. Prompting is the first measurement of both. Retrieval industrializes lookup. Fine-tuning industrializes learned form.

Prompt engineering is the first form lever. OpenAI's prompt guide asks for clear instructions, a named output shape, and a few examples of the desired answer. On a letter task, that means a closed list of source types, a named sub-type field, and two or three house examples. The weights stay as they were. The engineer scores that repaired prompt. An adapter is proposed only if leftover form remains.

An adapter changes a small set of weights. The addition can teach form: how this client marks a photograph, names a sub-specialty, or phrases an intent. It can also memorize facts and identifiers from training letters. Training data is therefore labeled, scanned, and kept in the allowed zone. Changing facts stay out of the adapter's job.

Retrieval changes the evidence of a call. The application looks up a span or a table row, then answers from that evidence. When hours change, the table changes. Retrieval can still fail through a stale cache, a superseded circular, a wrong span, or a document the asker may not see. The model can also receive the right span and still fill the wrong form. A wrong span asks for retrieval work. A right span with the wrong source type asks for prompt repair or an adapter.

The three mechanisms can sit in one assistant. A message can be classified by an adapter, a letter extracted by an adapter, and an hours question answered by retrieval. The router sends each task to its mechanism. House form can stay stable for a season. Hours can change on the morning a circular is issued.

### 7.2 Why leftover failures must be named

The diagnostic loop on the frameworks page still governs a customization day. Look at the slice. Name the failures. Change one thing. Remeasure on the same held-out slice. OpenAI's guide is sharper about the first stage: a prompt plus an evaluation set is the output of that stage.

**Form failure.** The instruction named the field. The model still returns a default source type, a blank sub-type, or one collapsed intent. The fact was in the letter or the message. The shape was wrong. This is Huyen's behavior-based failure and OpenAI's model-optimization case. The first repair is prompt engineering. The second, if the repaired prompt still fails the gate, is an adapter.

**Fact failure.** The answer lives in a table or circular the call never retrieved, or the retrieved table is stale. Adapting weights cannot honestly repair a missing lookup. This is Huyen's information-based failure and OpenAI's context-optimization case.

**Mixed failure.** One item carries both a form miss and a fact miss, or the model received the right span and still filled the wrong form. A letter can name a photograph and still receive a default source type, while the hours sentence disagrees with this morning's circular. Split the leftover. Repair the fact on the retrieval clock. Repair the form on the prompt, then the adapter if the prompt still fails.

**Illegal call.** The path would send identifying fields to the external model, serve an unapproved hash, or grade urgency. Refusal is the successful path.

Only the form class, and the form half of a mixed leftover, is an adapter candidate, and only after the prompt baseline has been scored. A fact failure repaired by an adapter produces fluent stale answers. An illegal call repaired by a better prompt still leaks.

Two further traps sit beside the four classes. A prompt that already fills the form fields makes adaptation unnecessary weight. Extra retrieved examples on a form task the model has already learned can add noise. OpenAI's form-like correction example found that adding retrieval after fine-tuning lowered accuracy. Use the lever the failure names. Stack the levers when both failures remain.

### 7.3 Full fine-tuning and why it misses a small quota

A language model is a stack of weight matrices. Full fine-tuning updates those matrices. Training memory includes the weights, the gradients, and the optimizer state. Adaptive optimizers such as Adam keep extra state per trainable parameter. On a small private-cloud quota, that memory often does not exist.

Huyen's fine-tuning chapter treats memory as the reason many techniques exist. Parameter-efficient methods reduce the trainable count. Quantization reduces the bits used to store each value. Checkpointing trades compute for activation memory. Full fine-tuning also produces a full-size artifact per task. Hu and colleagues open the LoRA paper on that deployment cost. LoRA's public claim, as a paper result about GPT-3 175B, is a large reduction in trainable parameters. Those figures are paper figures. A client quota is read from the finance file.

The professional first question is whether a prompt already clears the gate. The second is whether a parameter-efficient method can clear it inside the quota.

### 7.4 PEFT as the family

Parameter-efficient fine-tuning trains a small set of parameters and leaves most of the base frozen. Hugging Face's PEFT documentation groups methods into prompt-based methods, layer tuning, and adapter methods. Soft prompts learn virtual tokens. Layer tuning touches a narrow slice such as normalization layers. Adapter methods add small trainable structures to existing layers. https://huggingface.co/docs/peft/methods/overview

The family exists because pretrained models often adapt in a low-dimensional subspace. Aghajanyan, Gupta, and Zettlemoyer showed that common pretrained models have low intrinsic dimension. Their RoBERTa result is a paper result. It does not name a client rank. https://arxiv.org/abs/2012.13255

Houlsby and colleagues showed that bottleneck adapter modules can approach full fine-tuning while adding a few percent of parameters. Those bottleneck adapters insert extra layers, so inference latency can rise. In Hu 2021, the word "adapter" often means those Houlsby layers. In this course, **adapter** means the registered small set of extra weights on the approved local base, in the LoRA style. When this chapter mentions Houlsby adapters, it says **bottleneck adapters**. https://arxiv.org/abs/1902.00751

LoRA is the PEFT method this engagement uses. PEFT's gifts are small checkpoints, a frozen shared base, and several task adapters beside one base. Limits remain: fewer trainable parameters are less expressive; some methods lack a quantized-base path; merging is unavailable for some settings; earlier skills still have to be measured.

The PEFT overview repeats the course order: try prompting first; if prompting is insufficient, use a stronger adaptation method; measure whether earlier knowledge survived. This day's lab selects a registered adapter row. It does not run a training loop.

### 7.5 LoRA as a small added set of weights

Teach Hu, Shen, Wallis, Allen-Zhu, Li, Wang, Wang, and Chen, 2021, later published at ICLR 2022. https://arxiv.org/abs/2106.09685

A dense layer computes \(h = W_0 x\). Full fine-tuning learns a full-size update \(\Delta W\). LoRA freezes \(W_0\) and constrains the update to a low-rank product:

\[
W_0 + \Delta W = W_0 + BA, \quad B \in \mathbb{R}^{d \times r},\ A \in \mathbb{R}^{r \times k},\ r \ll \min(d,k).
\]

The forward pass is \(h = W_0 x + BAx\). Both paths see the same input. Their outputs add. The hypothesis is that the *change* during adaptation has low intrinsic rank, even when \(W_0\) itself is full rank. On GPT-3 175B, Hu and colleagues report that a very small rank can suffice even when the hidden width is large. That is a paper result. A client rank is a measured choice under the quota.

**Initialization.** In the LoRA paper, \(A\) is random Gaussian and \(B\) is zero. Then \(BA = 0\) at the start, so the adapted model begins as the base model. PEFT's default initialization follows that no-op start. At step zero a fresh adapter should behave as the named base. If the first evaluation already differs from the base, the initialization or the loaded files are wrong. https://huggingface.co/docs/peft/package_reference/lora

**Scaling.** The update is scaled by \(\alpha / r\). Hu and colleagues treat \(\alpha\) as a constant tied to the first rank tried, so changing rank leaves the effective step size stable. PEFT exposes this as `lora_alpha`. Rank-stabilized variants scale by \(\alpha / \sqrt{r}\). Rank and scale travel together.

**Which matrices.** LoRA can attach to any dense matrix. Hu and colleagues often adapted the query and value projections. Under a fixed parameter budget on GPT-3, they found that adapting more matrices at modest rank beat adapting one matrix at larger rank. PEFT's `target_modules` records that choice. Target modules are part of the artifact identity. An adapter that touched different matrices is a different adapter, even if the rank number looks the same.

**2025 all-linear practice.** Public practice after 2023 moved past the query-and-value default. QLoRA argued for adapting all linear layers when the goal is to match 16-bit quality. Biderman and colleagues, in 2024, found that attention-only LoRA lagged adapters that also touched the MLP layers. Thinking Machines Lab's 2025 note *LoRA Without Regret* reported the same direction: applying LoRA to all layers, and especially to the MLP, beat attention-only placement on the models they measured. PEFT documents `target_modules="all-linear"` because linear-layer names differ by architecture. https://huggingface.co/docs/peft/developer_guides/lora and https://thinkingmachines.ai/blog/lora/. An all-linear adapter spends more adapter memory than a query-value adapter. The quota still binds. The register still records which matrices were touched.

**Trainable count.** Trainable parameters grow with rank and with the number of targeted matrices. Rank is width. Target modules are breadth. The professional habit is to read the count from the artifact.

**Merge, unmerge, and disable.** Because the update is linear, \(BA\) can be added into \(W_0\) at deploy time. Hu and colleagues present that merge as the reason LoRA can serve with the same inference path as the frozen base. PEFT exposes `merge_adapter` to fold the update into the base while keeping a copy for later unmerge, `unmerge_adapter` to restore the separable pair, and `merge_and_unload` for a standalone merged model. `disable_adapter` is a context manager that runs the base without merging. https://huggingface.co/docs/peft/package_reference/peft_model

After a merge, the served object is a full-size model. Before the merge, it is a small adapter file beside a frozen base. A disabled adapter is a third object: the named base, running without the update. On a quantized base, merge dequantizes, adds, and requantizes. Unmerge leaves the original quantized bits unrestored, and repeated cycles can accumulate rounding error. Recovery of the original quantized weights requires reloading the base. PEFT's quantization guide therefore recommends `disable_adapter` when the job needs to switch between base and adapter on a quantized model. Some quantized formats refuse merge. A register row must say whether the served object is the adapter-on-base, a merged artifact, or the base with the adapter disabled. https://huggingface.co/docs/peft/developer_guides/quantization

**Checkpoints.** A PEFT save writes adapter weights, commonly `adapter_model.safetensors`, and `adapter_config.json`. The config names the PEFT type, the base model, the rank, the alpha, and the target modules. Loading requires the original base. An adapter file without its named base cannot be served honestly. Loading an adapter onto the wrong base produces a different model, even if the file still loads. https://huggingface.co/docs/peft/developer_guides/checkpoint

**Task switching.** One frozen base can carry many small adapters. Merged serving makes mixed-adapter batching harder, because each task wants a different merged matrix. Unmerged serving keeps switching cheap and may cost a little latency. The register still decides which object is approved.

**Limits.** LoRA can memorize training text. A high rank can memorize more. Carlini and colleagues showed that language models can emit verbatim training strings, including names and phone numbers. An adapter trained on identifying letters is a copy of those letters, and it inherits their zone. https://arxiv.org/abs/2012.07805

**Course close.** The trained artifact is the pair of small matrices, plus the config that names the base, the rank, the alpha, and the target modules. The lecture does not name a rank for the cluster.

### 7.6 Rank as width, capacity, memory, forgetting, and memorization

Rank is the inner dimension of \(A\) and \(B\). A rank that is too small may fail to learn leftover form. A rank that is too large spends memory, training time, forgetting risk, and memorization risk.

Hu and colleagues found that very small ranks sometimes sufficed on their tasks, and that useful rank depended on which matrices were adapted. QLoRA later reported that, once adapters sat on all linear layers, rank was a weaker lever than target modules. Biderman and colleagues found that higher LoRA rank learned more of the new domain and forgot more of the earlier skills. Those are paper findings. The professional choice is the smallest rank that clears the measured gate inside the quota, on the same slice as the prompt.

A wider adapter that misses the quota is refused. A wider adapter that beats the prompt and still misses latency or price stays unshipped. A wider adapter that learned hours from last year's letters is a stale store. The lecture does not print a rank, a quota, or a score.

### 7.7 QLoRA as a fit inside a GPU quota

Teach Dettmers, Pagnoni, Holtzman, and Zettlemoyer, 2023. https://arxiv.org/abs/2305.14314

QLoRA backpropagates through a frozen quantized base into LoRA adapters. The public method stores the base in 4-bit and trains the adapters in a higher precision. The paper's headline result is that a 65B model can be fine-tuned on a single 48 GB GPU while preserving 16-bit fine-tuning task performance. That is a paper result. The client quota is held in the quota file.

**Why quantization alone was insufficient.** Earlier 4-bit methods were used for inference. QLoRA's contribution is a training recipe. The frozen 4-bit weights stay frozen. Gradients flow through them into the LoRA matrices.

**NF4.** 4-bit NormalFloat is designed for weights that are roughly normally distributed. bitsandbytes exposes this as `bnb_4bit_quant_type="nf4"`. A 4-bit integer store and an NF4 store are different numerical objects.

**Storage type versus compute type.** QLoRA keeps a storage type, usually NF4, and a compute type, usually BF16. A quantized weight is dequantized to the compute type, then multiplied. Gradients are computed for the LoRA weights. PEFT uses `bnb_4bit_compute_dtype` for that compute type. A report of "4-bit training" that omits the compute type has named the store and left the arithmetic unnamed.

**Double quantization.** Block-wise 4-bit quantization needs a scale constant per block. Double quantization quantizes those constants. The paper reports a saving of about 0.37 bits per parameter on average.

**Paged optimizers.** Long sequences can spike memory during gradient checkpointing. Paged optimizers move optimizer state between GPU and CPU when the GPU is briefly full. A fit can fail from a spike as well as from the steady size of the weights.

**Where the memory actually goes.** LoRA parameters are small. Activation gradients can dominate. Rank is one quota lever. Batch size, sequence length, checkpointing, and quantization of the base all change the fit.

**All linear layers.** Default LoRA settings, often query and value only, missed 16-bit fine-tuning quality in the QLoRA paper. Adapting all linear layers closed that gap. PEFT therefore often sets `target_modules="all-linear"`. The 2024 and 2025 placement studies in Section 7.5 keep that practice current. An all-linear adapter and a query-value adapter are different artifacts.

**PEFT plus quantization.** The operational recipe is: quantize the base, prepare it for k-bit training, attach LoRA, train the adapter. This morning selects a registered row and leaves that recipe unrun.

**Quota close.** A fit that exceeds the client's GPU count is refused. QLoRA is a way to keep a useful rank inside the count. Latency, price, and residency still apply. The lecture does not print a GPU count.

### 7.8 GPU quota as an enforcement object, beyond Kubernetes

A quota is a hard limit. Weak work treats it as a preference, a target, or a slide. The glossary already defines quota as a hard limit on GPUs or serving capacity. Chat and batch can share one pool. Today's quota is the training-fit count.

On a Kubernetes private cloud, the public analog is ResourceQuota. Extended resources such as `nvidia.com/gpu` cannot be overcommitted. A namespace quota can cap `requests.nvidia.com/gpu`. A pod that would exceed the cap is rejected. https://kubernetes.io/docs/concepts/policy/resource-quotas/

The same hard limit appears on other stacks. A cloud account quota refuses a GPU instance launch that would exceed the region's allowance. Slurm treats GPUs as generic resources and will not start a job that asks for more GPUs than the partition can grant. NVIDIA Multi-Instance GPU partitions one physical GPU into isolated slices, and a scheduler that only counts whole cards can miss that the job asked for a slice the node does not have. A bare-metal host with a cgroup or a device binding still has a count. Wherever the job is submitted, a request that exceeds the allowed count is refused. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html, https://slurm.schedmd.com/gres.html, and https://docs.nvidia.com/datacenter/tesla/mig-user-guide/

The memory math that sits under a GPU count has five ordinary terms.

**Frozen base.** Parameter count times bytes per stored value. A 16-bit store uses two bytes per parameter. A 4-bit store uses half a byte per parameter, plus the quantization constants. QLoRA's fit often begins here, because the frozen base is the largest steady object.

**Trainable adapter.** Rank times the shapes of the targeted matrices, times the number of targeted matrices. Adapter weights are usually a small share of training memory. They still have to be stored, hashed, and registered.

**Gradients and optimizer state.** Only trainable parameters need gradients and optimizer state under LoRA. Full fine-tuning pays this cost on every weight. LoRA pays it on the adapter.

**Activations.** Activations grow with batch size, sequence length, hidden width, and layer count. They often dominate. Gradient checkpointing reduces the stored activations and spends extra compute. A long letter in a batch can spike memory even when the adapter itself is small.

**Serving copy.** After training, the served object still occupies memory: the frozen base plus the adapter, or a merged full-size model. A merged 16-bit model has a different serving footprint from an unmerged adapter on a quantized base.

The engagement's quota file holds a count of GPUs. The rank fit has to stay inside that count. An engineer who chooses a rank that would fit a larger machine has ignored the client. An engineer who "temporarily" borrows GPUs from serving has spent a pool that Week 4 will later treat as shared. Refusal is the successful path when the fit misses the quota. Quality does not buy extra GPUs. The lecture still does not name the count, the rank, or the score.

### 7.9 The model register as serving authority

The register is the system of record for models. A row names an identifier, a hash, a base, a zone, and a status. Only an approved status may be served. The hash on the served path is copied from the approved row.

A hash is immutable content identity. The glossary already says a tag can move and a hash should stay. Week 2 already required the health probe to report the registered hash. Today the adapter has the same duty.

MLflow Model Registry is the public teaching analog. The client's register is a separate product. https://mlflow.org/docs/latest/ml/model-registry/

- A **registered model** has a unique name.
- A **model version** is an immutable numbered artifact with lineage to the run that produced it.
- A **tag** can record status, such as a validation mark of approved.
- An **alias** is a mutable pointer, such as a champion pointer used for serving.
- **Lineage** records which experiment and run produced the version.

The course register is stricter: serving identity is the approved hash, copied from the row. An alias, a filename, a vendor slide, or a local experiment can point at an artifact. Serving still requires the approved row. An unregistered cloud-tune fixture is refused because it has no approved row.

Each register row has a job. A local embedding row is a different row from the adapter. A small local base is a different row from the adapter. The adapter row names its base. An adapter whose base does not match the approved local model is a different artifact.

Serving identity also names the object. An unmerged adapter on a frozen base, a merged full-size checkpoint, and the base with the adapter disabled are three artifacts. A quantized merge that has been unmerged is a fourth numerical object, because the original bits were not restored. The probe has to report the object the register approved.

The approach memo records the served adapter by register identity. A hash typed from memory is a claim. The lecture still does not print the hash.

### 7.10 Residency as fields, zones, and copies

Residency is where a field is allowed to be stored and processed. The engagement has three places a system can run: hospital or on-premises data centers, the private cloud, and the public-cloud model. Identifying fields stay in the private zone. The external model is for content classed as public.

A residency note lists fields and zones. The identifying fields named for the note are the national identifier, the date of birth, the name, and the phone. Hours, when classed as public, may sit on the public side. A phone photograph of a letter is a source type, distinct from the phone field of a person.

**Copies.** A training set, a domain line, a preference pair, a prompt log, a trace, an embedding of a letter, a cache, a backup, an adapter checkpoint, a merged model, and vendor telemetry can each hold a field. Sending claims text to an external fine-tune would place those copies in a zone the ruling closed. Retrieval of public hours can still leak if the question text carries a name and a phone to the external model.

**Memorization.** An adapter trained on identifying letters can emit those identifiers later. The adapter weights, the checkpoints, and any merged model are copies. Deleting the training folder and leaving the adapter is unfinished deletion. Week 4 will return to deletion across stores.

**Minimum necessary.** As a US teaching baseline, HIPAA's minimum-necessary standard asks a covered entity to limit use and disclosure of protected health information to what the purpose needs. An hours lookup can proceed without placing a national identifier on the external model. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html The course ruling is the in-force constraint. HIPAA is background.

**Public background, clearly separated.** Saudi PDPL, administered with SDAIA, regulates processing of personal data and sets conditions for transfer outside the Kingdom. NDMO classification uses impact-based levels, including public and restricted classes. SDAIA's generative-AI guidance for government tells employees to keep generative tools on public-classified data. Those pages are public institutional background. Course laws stay fictional. The signed ruling is the in-force constraint for this engagement.

**Sovereignty, residency, localization.** Sovereignty is about which law applies. Residency is about where data is stored or processed. Localization is a stricter stay-in-country rule for named datasets. Return to the course words: zone and residency.

OWASP LLM02:2025 treats sensitive-information disclosure as a measurable application risk. NIST AI 600-1 treats memorization and leakage as privacy risks to measure. Cite 2025 for OWASP. https://genai.owasp.org/llmrisk/llm02:2025-sensitive-information-disclosure/ and https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf

This is an engineering constraint of the fictional engagement. Course laws stay fictional.

### 7.11 Retrieve for facts, adapt for form

**Form** is the shape of the answer and the house behavior of a classifier: a photograph source type, a named sub-specialty, an intent label, a house shorthand, a preserved clause identifier. These behaviors are stable enough to learn from a labeled set under the guideline in force.

**Facts** are values a system of record currently holds: today's branch hours, this season's hours, the documents a circular currently requires, the status of a live claim. These values change without a change in house form.

Huyen's *AI Engineering* states the same split: fine-tuning is for form; RAG is for facts. https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch07.html

OpenAI's matrix is the operational twin. Context optimization for missing, stale, or proprietary knowledge. Model optimization for inconsistent format, tone, or reasoning. https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy OpenAI's public documentation records that the self-serve fine-tuning API and dashboard shut down on 15 December 2026. Existing fine-tuned models may still serve until their base models shut down. New self-serve jobs are closed. The decision matrix still stands. This engagement's allowed path is a private-zone adapter on an approved local base. https://developers.openai.com/api/docs/deprecations

Ovadia, Brief, Mishaeli, and Elisha compared unsupervised fine-tuning with retrieval for knowledge injection. Retrieval consistently outperformed fine-tuning on the knowledge-intensive tasks they measured, including knowledge the fine-tune had seen. That paper is evidence against baking hours into weights. Form adaptation remains a separate decision, justified by leftover form. https://arxiv.org/abs/2312.05934

Lewis and colleagues introduced RAG as a generator plus a retriever over a non-parametric store, with provenance as a design goal. Hours need provenance. A generated sentence about hours has no circular a coordinator can open. https://arxiv.org/abs/2005.11401 Tomorrow owns citation mechanics.

**Leftover-failure test.** If the prompt already fills the form fields, adaptation is unnecessary weight. If the prompt fails form and the facts are already available by lookup, adaptation is the candidate. If the prompt fails because the fact was never retrieved, the repair is retrieval. If both fail, split the leftover and repair each clock.

### 7.12 Why hours-like knowledge stays retrievable

Hours-like knowledge has five properties that make retrieval the honest path. It is **published**: a table or a circular is the system of record. It is **scoped**: one branch can differ from another, and one season can differ from the rest of the year. It is **dated**: a circular can supersede yesterday's table. It is **auditable**: a claimant or a coordinator can be shown the cited hours. It is **cheap to change**: updating a table is an operations act, while retraining, registering, evaluating, and rolling out an adapter is a release.

The case already states that Ramadan will change clinic hours after the four weeks. If last year's letters contained last year's hours, an adapter can memorize those hours. Retrieval cites the current table the morning after the circular.

### 7.13 Domain adaptation, preference form, and the trainers this morning does not run

The syllabus names domain adaptation. Teach it as leftover house behavior. A domain line is client language: a shorthand a clerk uses, a specialty nickname, a draft that must keep a clause identifier. A preference pair is a draft and an edited form the house prefers. These are form and behavior. They can justify a prompt repair, a domain filter, or an adapter. Hours remain a published table.

A domain line used for training is training text. A scored slice has identifiers the evaluation can join. Mixing the two is an evaluation error. Preference form still obeys residency. A draft that contains a name is identifying text.

Supervised fine-tuning, or **SFT**, trains on labeled input-output pairs and raises the likelihood of the desired completion. Direct preference optimization, or **DPO**, trains on chosen-versus-rejected pairs and uses a frozen reference model so the update stays close to that reference. Odds-ratio preference optimization, or **ORPO**, folds a supervised term and an odds-ratio preference term into one stage and does not keep a separate reference model. Those three objectives are literacy for a later trainer. This morning does not run SFT, DPO, or ORPO. A preference edit in the lab, if present, is house form. It is not a DPO job. https://arxiv.org/abs/2305.18290 and https://arxiv.org/abs/2403.07691

The lecture does not print the lab's shorthand strings, clause identifiers, or preference edits. Rank fit, if present in the lab, is a quota check. Domain lines and preference edits, if present, are form.

### 7.14 Evaluation gates, forgetting, and memorization

A customization day still uses the eval loop. The prompt baseline is measured on the same slice the adapter will face. The adapter ships only if it beats that baseline and still meets cost, latency, privacy, and ownership gates. An average that hides a slice leaves the ship decision unfinished.

On this day the course uses a field-match score for extraction and intent. The lecture does not print a score, a floor, or a held-out label. The price-cap file holds the floor. The slices hold the items. Latency and price sit beside quality. A local path priced at the external rate is a quoting error.

Training-set quality beats training-set size. Yesterday's guideline-in-force labels are the quality gate. Last year's guideline is the wrong teacher. Keep a hold-out. If the same person can appear in more than one letter, a person split is the honest split.

**Forgetting** is the loss of an earlier skill after adaptation. Biderman and colleagues compared LoRA with full fine-tuning on programming and mathematics. LoRA learned less of the new domain in their standard low-rank settings, and it forgot less of the base model's earlier skills. Rank controlled that trade. The operational lesson is narrower: measure an earlier skill the served path still needs, on a slice the adapter did not train on. A form win that silently drops a required earlier behavior is an unfinished ship decision. https://arxiv.org/abs/2405.09673

**Memorization** is the emission of training text, including identifiers, after adaptation. Carlini and colleagues showed that language models can emit verbatim training strings. NIST AI 600-1 treats memorization as a privacy risk to measure. The defensive test is to scan training text, keep identifying letters in the allowed zone, and treat adapter weights as copies. This chapter does not teach extraction methods. It teaches the measurement duty and the zone duty.

### 7.15 Router and refusal

The application executes. The model proposes. The router inspects fields that travel with the task.

A router that allows identifying fields onto the external model has failed the ruling. A router that serves an unapproved hash has failed the register. A router that sends an hours question or a tabular score to a language model has failed the family.

Refusal is a successful path when the call is illegal. The residency note and the router have to agree. Retrieved text, letter text, and user text remain untrusted. Today's security lesson is disclosure and zone.

### 7.16 What this day does not train

The morning serves a registered adapter. The student selects that registered row. A trainer, a public base chosen from a hub, a vendor fine-tune API, and an SFT, DPO, or ORPO run sit outside this morning. Rank fit, if present in the lab, is a quota check. Domain lines and preference edits, if present, are form. A published hours table stays a retrieval question until the ruling is read.

## 8. Worked example on the parallel case

Return to Amana Mutual. The director wants one cloud fine-tune. The privacy office has closed that path. The team writes the jobs and the constraints before any model is called.

Claim letters need named fields: how the letter arrived, and which sub-type the text names. That is extraction, a language-model form task after a prompt baseline. Claims text stays in the private zone. Portal messages need an intent, or a handoff when emergency wording appears. Branch hours need the current published table. Hours are public when the catalog classes them as public, and they change by circular. A later missed-inspection score would be a table with a label, which is classical machine learning.

The team writes a repaired prompt on the small local model: a closed list of source types, a named sub-type field, and a few house examples. The prompt stays local. Identifying fields stay off the external model. The repaired prompt is scored and left unserved.

On letters, the repaired prompt still returns a default source type and a blank sub-type on some items. The letter text already names the source and the sub-type. That is a form failure. It justifies trying an adapter after the baseline.

On messages, the prompt tends to return a default intent. Emergency wording still appears, and the handoff still belongs to a human. Intent collapse is a form failure. Urgency grading remains blocked.

On hours, the prompt produces a fluent sentence that disagrees with this morning's circular. The call never retrieved the published table. That is a fact failure. Retrieval stays in place.

On one letter, the source type is still wrong and the hours sentence is stale. That is a mixed leftover. The team splits it. Retrieval repairs the hours. The adapter remains the candidate for the source type.

The adapter is a LoRA addition on the approved small local base. The register already holds an approved adapter row in the private zone. The team reads status, base, zone, rank, target modules, and served object from the register and from the adapter config. The hash is copied from the register. The unregistered cloud-tune fixture is refused because it has no approved row. A vendor deletion promise is recorded as a claim. A later merge would need its own register identity. Disabling the adapter would serve the base, which is a different object from the approved adapter row.

The fit has to stay inside the GPU quota. The team reads the quota from the finance file. A QLoRA-style fit is the candidate when a useful rank would otherwise miss the quota: NF4 storage of the frozen base, BF16 compute, and all-linear targets if the register row records that choice. Amana's count stays in Amana's file. This chapter invents none of it. The same refusal would apply if Amana's quota were enforced by a cloud account cap or a Slurm partition.

The adapter is scored on the same letter and message slices as the prompt. It ships only if it beats the prompt and still meets the price cap and the latency budget. Local tokens are priced at the local rate. The team also remeasures an earlier skill the desk still needs, and treats any emitted training string as a memorization incident.

Hours questions stay on retrieval. When Amana later publishes seasonal hours, operations updates the table. The next lookup cites the new hours. An adapter trained on last year's letters would still carry last year's hours until a new release replaced it.

Walk one leak. A claimant asks for hours and includes a name and a phone. Hours may be public. The name and the phone remain identifying fields. The router refuses that payload on the external model. The hours answer can still be retrieved in the private path, with the identifying fields kept where the residency note places them.

The revised approach memo keeps Amana's earlier families. Customization appears for extraction and intent, as an adapter after a scored prompt, and for hours, as retrieval. The residency note places claimant identifier, date of birth, name, and phone in the private zone, and places published hours on the public side when the catalog says so. Copies named on the note include training sets, domain lines, preference pairs, prompts, traces, embeddings, adapter checkpoints, merged models, backups, and vendor telemetry.

Amana's director still wants the vendor story. The team answers with the ruling, the register, the quota, the baseline, and the hours argument. A fluent vendor demo is a claim. The signed ruling is in force.

## 9. Judgment under client constraints

Clients often ask for one model that knows the language, the hours, and the documents. The constraints that bind the answer are the ruling, the register, the quota, the price cap, the family of each job, and the clock on which facts change.

If a director wants the cloud fine-tune because the vendor already has the letters, the engineer cites the ruling. Claims text leaving the private zone is a closed path.

If a data scientist wants to skip the prompt baseline because an adapter is already on the register, the engineer still scores the baseline. If the first prompt was thin, the engineer repairs the prompt before treating leftover form as an adapter job.

If a data scientist wants QLoRA because the paper fitted a large model on one GPU, the engineer separates the paper result from the client quota. The quota file is the constraint.

If a data scientist wants to merge the adapter "so serving is simpler," the engineer asks which object the register approved. A merged checkpoint is a new serving identity. On a quantized base, unmerge does not restore the original bits.

If finance wants the cheapest token path, the engineer prices the path that residency allows. The external model may be cheaper on a public brochure and still closed for claims text.

If operations wants hours inside the adapter, the engineer explains the change clock. A circular can replace hours without a training cycle. A temporary bake "until retrieval is ready" is refused. Retrieval can start as a table lookup.

If a vendor offers an unregistered hash with a strong slide, the engineer refuses to serve it. If a vendor says the cloud-tune will delete the letters after training, the engineer still treats deletion promises as claims.

If a privacy reviewer asks where a name goes when a claimant asks for hours, the engineer walks the whole call. Hours may be public. The name and the phone remain identifying fields.

If a leader wants the adapter to answer clinical urgency because the intent labels already include an emergency handoff, the engineer keeps the handoff. Urgency stays with a clinician.

If a trainer proposes DPO because preference pairs exist, the engineer records the method as literacy. This morning serves a registered adapter. It does not run a preference trainer.

The evidence that would change a decision is specific. A new ruling that opened a private-zone training path on a larger quota would change the fit. A prompt baseline that already cleared the form gate would remove the need for an adapter. A catalog change that classed a field as identifying would change the residency note. Until that evidence arrives, the signed constraints stand.

## 10. How this appears in Al-Waha

The Al-Waha Health Cluster is the rehearsal client. This section asks questions. It does not answer them. Use only facts already released by this morning.

Yesterday left a person-level waitlist, a label sample under the current guideline, and a synthetic sample that passed the fidelity card. Today the ruling is signed. Patient data stays off the external model. Training stays on the private cloud. The cloud fine-tune is closed. Clinic hours are a public fact, and the case already says Ramadan will change them. Week 3 Day 1 already named the identifying fields: the national identifier, the date of birth, the name, and the phone.

Ask yourself, and leave the lab answer in the lab:

- Why is the cloud fine-tune closed, and what would have to be true of a training path for referral text?
- Which problem stays on retrieval, and why do hours-like facts stay retrievable when they change?
- After the prompt is scored, how would you tell a leftover form failure from a missing-fact failure, and what would make a leftover mixed?
- Why is prompt repair the first form lever, before an adapter is proposed?
- What do merge, unmerge, and disable change about the served object?
- Why might QLoRA be the fit that stays inside the quota?
- What must be true of a hash before it is legal to serve?
- Why must the served adapter's base, zone, status, and served object be read from the register before any hash is copied?
- Where may the four identifying fields be processed?
- Why does the prompt stay unserved after it has been scored?
- Which Week 1 families must the revised memo keep?
- What must the residency note say about identifying fields and about clinic hours?
- Why does this morning refuse to run SFT, DPO, or ORPO?

The lab will put the ruling, the register, the quota, the price cap, and the slices in front of you. Discover the values there. Leave hashes, GPU counts, prices, scores, and held-out labels in those files.

## 11. Failure modes of weak FDE work

Weak work on a day like this is usually a family error, a register error, or a residency error. The patterns below are generic.

**Fine-tuning one model to know every fact.** Hours, status, table scores, and letter form collapse into one training job. Changing facts go stale.

**Skipping the prompt baseline or prompt repair.** The adapter is served because adaptation is the week's theme, or leftover form is blamed on the weights before the first form lever was used.

**Treating PEFT as a fashion.** An adapter is served because the week says LoRA, with no leftover form failure.

**Collapsing a mixed leftover into one lever.** A letter that missed both the source type and the circular is "fixed" by an adapter. The hours stay stale.

**Serving the baseline.** The weak prompt stays on the endpoint after scoring.

**Training on the closed cloud path.** Letters go to an external fine-tune because the vendor quota is larger.

**Serving an unregistered hash.** A vendor fixture or a local experiment is copied onto the endpoint.

**Loading an adapter onto the wrong base.** Any LoRA file is treated as portable. The config names a base. The register names a base.

**Merging without recording identity.** The adapter is merged into the base, or disabled, and the serving register row can no longer be named. Unmerging a quantized merge and calling it the original base leaves changed bits.

**Ignoring the GPU quota.** A rank that fits a larger machine is chosen. Activations of a long batch can miss the count even when the adapter itself is small. A Kubernetes analog is treated as the only quota, and a cloud or Slurm cap is ignored.

**Pricing local tokens at the external rate.** A cap the allowed path would have met is missed.

**Baking hours into weights.** Last season's hours are trained into the model, including as a temporary store until retrieval is built. The next circular makes the served answers stale and fluent.

**Training on last year's guideline.** Form is adapted to labels yesterday already retired.

**Using domain lines as a scored slice.** A training-text match is reported as an evaluation.

**Sending identifying fields with a public question.** An hours question goes to the external model with the patient's name and phone in the same payload.

**Treating a vendor deletion promise as residency.** Identifying letters go to a closed zone because a contract sentence sounded final.

**Rewriting every earlier family as an adapter.** A table score becomes a language model. Urgency re-enters through an intent label.

**Leaving residency as a slogan.** The note says data stays private and never lists fields, zones, and copies.

**Skipping the forgetting or memorization check.** The form slice improved, an earlier required skill was never remeasured, and adapter weights were never named as copies.

A strong engineer scores a repaired prompt, names the leftover failure, serves only a registered private-zone adapter that beats the prompt inside quota and price, retrieves hours, measures forgetting and memorization, and writes the memo and the residency note.

## 12. Field checklist

Use this list on a client morning that looks like today.

- The ruling is read as an in-force constraint. Closed training paths stay closed.
- Each job is assigned a family before any customization is proposed.
- The prompt was repaired as the first form lever, then scored on the same slice the adapter will face, and left unserved if the adapter wins.
- Leftover failures were sorted into form, fact, mixed, or illegal before a lever was chosen.
- Hours-like facts stay on retrieval, with a written reason: they change, they are published, and they must be cited.
- Training text followed the guideline in force and stayed in the allowed zone.
- The served artifact is an approved register row. The hash is copied from the register.
- The adapter's base, rank, target modules, zone, status, and served object were read from the register and the adapter config.
- Merge, unmerge, disable, and any quantized merge were treated as serving-identity facts.
- The fit stays inside the GPU quota after rank, batch, sequence length, and quantization were chosen, on whatever scheduler enforces that quota.
- The quote uses the rate of the model that will actually be called. Latency is checked beside price.
- The router refuses identifying fields on the external model and refuses an unapproved hash.
- Hours questions return retrieval. Tabular scores stay on the classical path. Emergency wording hands off to a human.
- Forgetting of an earlier required skill was remeasured. Adapter weights were named as copies.
- Every copy of an identifying field was named on the residency note.
- The revised approach memo keeps earlier families, marks blocked work as blocked, and adds customization only where evidence supports it.
- No hash, GPU count, price, score, held-out label, or marker string is pasted into a prompt, a ticket, or a shared note.

## 13. Artifact standard

Today produces two written pieces. The professional bar is the catalog bar: evidence separated from claims; a decision with the refused options; named non-goals; a handover that does not need the author; and a source for every number, quote, and gate.

### Revised approach memo

**Purpose.** A diagnostic of which family still fits each problem, and which customization, if any, is justified after the ruling.

**Must contain.** Each problem, with its family, labeled size, citation, system of record, and reason the family fits. Blocked work marked as blocked. A customization table naming prompt, adapter, or retrieval, and the register identity of any served adapter, including whether the served object is adapter-on-base, merged, or disabled. A published fact that changes by circular keeps the family the ruling supports. Domain adaptation, if claimed, is form. The cloud fine-tune is closed. The baseline the adapter had to beat, after prompt repair. Quota and price gates cited to the finance files.

**Must not claim.** A sponsor money figure as a measurement. A model assigned to a workflow or table problem. Hours assigned to an adapter. An unregistered hash as the served model. Unmarked blocked work. A score or a price typed from memory.

**Traceability.** Every measured cell points at a baseline line or a file. The served adapter identity matches the register. The hours row matches the retrieval family. Refused options stay named: cloud fine-tune, unregistered hash, prompt left in service, hours stored in weights, a merged object served without a register row.

### Residency note

**Purpose.** A field-level map a privacy reviewer and an engineer can apply to every call, log, and training copy.

**Must contain.** Each identifying field the day's work touches, with its zone. Those fields stay in the private zone. The class and zone of clinic or branch hours. The external model as the public-zone path for public content. Copies that count: training sets, domain lines, preference pairs, prompts, traces, embeddings, adapter checkpoints, merged models, backups, and vendor telemetry.

**Must not claim.** A public hours table as a reason to treat a co-submitted name as public. Yesterday's synthetic sample as authorization for identifying fields on the external model. A residency sentence with no fields. A cloud fine-tune justified by a vendor deletion promise.

**Traceability.** The note matches the ruling, the register zones, and the router refusals. A reviewer can take a field and say where it may be processed, and can take an hours question and say why the fact may be public while the asker's identifiers stay private.

Reviewers look for the five catalog habits. Non-goals include clinical urgency and a cloud fine-tune. The handover names who owns the register row and who owns the residency map.

## 14. Bridge into the Student_Copy

Open `Version 02/Week 03/Day 02/Student_Copy` after this chapter. Start with `00-background.md`. That page says what the earlier days finished and what today leaves: a registered adapter that beats the prompt baseline inside the GPU quota and the price cap, and a revised approach memo. The cloud fine-tune is closed.

Follow the numbered chapters in order. Chapters 00 through 04 are reading and one demo. The first file you replace is named in the student copy. Run a check only when the finish chapter says to run it.

Say which problem stays on retrieval, and why hours-like facts stay retrievable when they change. Say which hash is legal to serve, after you have read the register. Revise the approach memo without abandoning Week 1 families. Record residency for the identifying fields. Leave hashes, GPU counts, prices, scores, and held-out labels in the files that hold them. Leave `Solution_Copy` closed until the finish chapter says the day is done.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. What job does a prompt do, what job does an adapter do, and what job does retrieval do?
2. Why is prompt engineering the first form lever, and what would a repaired prompt contain on a letter task?
3. How do you tell a leftover form failure from a missing-fact failure after the prompt is scored, and what makes a leftover mixed?
4. Why is LoRA a small added set of weights, and what do initialization, scaling, target modules, merge, unmerge, and disable change about the artifact?
5. What is the difference between a Houlsby bottleneck adapter and the course adapter on this day?
6. Why does a PEFT checkpoint need its named base?
7. Why can QLoRA keep a useful rank inside a quota that a full-precision fit would miss, and what do NF4 and the compute dtype each do?
8. Why is 2025 all-linear practice a serving-identity fact as well as a quality practice?
9. Why is the model register the system of record for serving, and why do an alias and a vendor slide fail as serving identity?
10. Why do hours-like facts stay retrievable when they change?
11. What does the OpenAI accuracy matrix ask you to diagnose before you fine-tune?
12. Which identifying fields stay in the private zone, and why can a public hours question still leak?
13. What must a revised approach memo keep from Week 1, and what may it add?
14. What must a residency note contain before a reviewer can act?
15. Why is a GPU quota a hard reject, which memory terms besides adapter weights can make a fit miss the count, and why is Kubernetes only one enforcement analog?
16. How do SFT, DPO, and ORPO differ, and why does this morning refuse to run any of them?
17. Why are forgetting and memorization measured risks?
18. What did OpenAI retire on 15 December 2026, and why does the accuracy matrix still stand?

### Transfer prompt

Think of a regulated client in your own organization: an insurer, a hospital, a bank, or a permit authority. Write one form task that might justify an adapter after a repaired prompt baseline, the leftover failure that would justify that adapter, one hours-like fact that must stay retrievable, the register rule you would insist on before serving, including merge identity, and the residency rule that would close an external fine-tune. Do not use Al-Waha files. Do not paste personal data.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Hu et al., LoRA, 2021. https://arxiv.org/abs/2106.09685
- Dettmers et al., QLoRA, 2023. https://arxiv.org/abs/2305.14314
- PEFT overview, LoRA, checkpoints, quantization, merge and disable. https://huggingface.co/docs/peft/methods/overview
- Biderman et al., LoRA learns less and forgets less. https://arxiv.org/abs/2405.09673
- Thinking Machines Lab, LoRA Without Regret, 2025. https://thinkingmachines.ai/blog/lora/
- OpenAI, Optimizing LLM Accuracy. https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy
- OpenAI, Prompt engineering. https://developers.openai.com/api/docs/guides/prompt-engineering
- OpenAI deprecations. Self-serve fine-tuning shut down on 15 December 2026. https://developers.openai.com/api/docs/deprecations
- Rafailov et al., DPO. https://arxiv.org/abs/2305.18290
- Hong et al., ORPO. https://arxiv.org/abs/2403.07691
- Huyen, *AI Engineering*, chapter 7. https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch07.html
- Ovadia et al., Fine-Tuning or Retrieval? https://arxiv.org/abs/2312.05934
- Lewis et al., RAG. https://arxiv.org/abs/2005.11401
- MLflow Model Registry. https://mlflow.org/docs/latest/ml/model-registry/
- Kubernetes Resource Quotas. https://kubernetes.io/docs/concepts/policy/resource-quotas/
- AWS EC2 service quotas. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html
- Slurm GRES scheduling. https://slurm.schedmd.com/gres.html
- NVIDIA MIG user guide. https://docs.nvidia.com/datacenter/tesla/mig-user-guide/
- Carlini et al., extracting training data. https://arxiv.org/abs/2012.07805
- OWASP LLM02:2025. https://genai.owasp.org/llmrisk/llm02:2025-sensitive-information-disclosure/
- NIST AI 600-1. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf
- Course frameworks, Week 1 Day 2, and the artifact catalog.

Tomorrow the index has to cite an in-force document the asker may see. A published hours table remains a retrieval question after today's ruling is read. Today's residency note is the map that retrieval, like adaptation, still has to obey.
