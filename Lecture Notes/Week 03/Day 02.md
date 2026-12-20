# Week 3, Day 02 — Adapt form, retrieve facts, keep the ruling

Read this chapter before you open the day's `Student_Copy`. It teaches the idea of the morning. It does not do the lab.

Yesterday the data request produced a person-level waitlist, labels under the guideline in force, and a scanned synthetic sample. Today a signed ruling decides where training may happen and which model may be served. Week 1 already separated a change of weights from a lookup of a document. Today that split meets a signed constraint, a model register, a GPU quota, and a price cap.

## 1. Field vignette

The claims operations director of Amana Mutual wants a faster intake desk. Amana Mutual is an invented regulated insurer. It receives claim letters, portal messages, and broker notes. Nothing in this vignette is a real claimant's record.

The director's covering note asks for "a fine-tuned model that knows our claims language, our branch hours, and our document checklist, trained on last year's letters in the vendor's cloud." The vendor already hosts a large external model that Amana uses for public brochure text. The privacy office has signed a ruling: claimant identifiers and claims text stay off that external model. Training stays on Amana's private cloud. A cloud fine-tune is closed.

The private cloud has a small GPU quota. Finance has a price cap and a latency budget. The model register lists a small local model, a local embedding model, and one approved adapter row whose base is the small local model. An unregistered cloud-tune fixture exists in a vendor pack.

A weak prompt on the small local model can be scored. After that score, leftover failures split by kind. Letters fail on form: a default source type, and a blank named sub-type the letter text already contains. Messages fail on intent, except that emergency wording still hands off to a human. Hours fail because the prompt never saw this morning's circular. Seasonal hours, holiday hours, and a temporary closure live in a published table.

A vendor then offers an unregistered hash and a cloud-tune story. The first questions stay professional: which family each job belongs to, which hash is legal to serve, where each field may be processed, and why hours-like knowledge stays retrievable when it changes.

A default source type is a form failure: the fact sat in the letter, and the shape was wrong. A missing circular is a fact failure. An identifying name on a public hours question is an illegal call. Those three leftovers have three repairs.

## 2. Why this day exists in an FDE engagement

Week 1 Day 2 already separated fine-tuning from retrieval. Fine-tuning changes weights. Retrieval looks up a document that is in force. Week 1 also taught the smallest approach that can work: if a language model is still required, start with a prompt and an evaluation set; retrieve for missing facts; adapt weights only for leftover form or behavior failures.

The syllabus for this morning names the same load: customize foundation models with prompt engineering, parameter-efficient fine-tuning, and domain adaptation, and compare prompting, fine-tuning, and retrieval. Those bullets are easy to hear as a fashion sequence. OpenAI's public accuracy guide treats them as levers for different leftover failures. Chip Huyen's *AI Engineering* treats retrieval as the fact path and fine-tuning as the form path. The FDE job is to pull the lever that matches the leftover failure, inside the ruling.

Week 3 Day 2 is the morning that rule meets a signed constraint. A client will often ask for one fine-tune that "knows everything." The engagement splits that wish into jobs. Extraction of named fields from letters can be a prompt, then an adapter if the prompt fails the gate. Intent of a message can follow the same path. A published fact that changes by circular stays a retrieval question until the ruling and the register are read. A score from labeled columns remains classical machine learning. Clinical urgency remains blocked, because a person already owns that decision.

Serving is a register decision. An unapproved hash is refused. A call that sends identifying fields to the external model is refused. A fit that needs more GPUs than the quota allows is refused. A quote that prices local tokens at the external rate can miss the cap even when the local path would have cleared it. Training remains a zone decision. Hours remain a clock decision: a published table can change on the morning a circular is issued, and a weight release cannot honestly follow that clock.

The revised approach memo is the Week 1 memo meeting Week 3 evidence. Families stay. Customization is added only where a measured leftover failure remains. The residency note is the zone map applied to fields, including every copy a training set, a prompt log, or an adapter checkpoint can hold.

## 3. Learning objectives

After this chapter you should be able to do the following.

1. Separate a prompt, an adapter, and retrieval, and name the leftover failure each one is built to repair.
2. Diagnose a leftover failure as missing or stale context, as inconsistent form, or as an illegal call, before choosing retrieval or an adapter.
3. Explain LoRA as a frozen base plus a low-rank update, including initialization, scaling, target modules, merge, and the named base.
4. Explain a PEFT adapter as a small artifact that names its base, its rank, and its target modules.
5. Explain QLoRA as quantized storage of a frozen base plus higher-precision adapter training, used to keep a fit inside a GPU quota.
6. Treat register lineage, hash, status, base, and zone as the serving identity.
7. Record residency for identifying fields, including every copy a later reviewer must be able to find.
8. Retrieve for facts that change and adapt for leftover form, and explain why hours-like knowledge stays retrievable when it changes.
9. Revise an approach memo without dropping Week 1 families, and write a residency note a later reader can apply.

## 4. Prerequisites, and what this chapter does not cover

You should already be able to separate a claim, a request, and a fact. You should already know the Week 1 family words, the three zones, and that identifiers stay off the external model. You should already know that Week 2 Day 4 left a health probe that reports a registered hash, and yesterday's products: a person-level waitlist, labels under the guideline in force, and a scanned synthetic sample.

Yesterday's guideline-in-force labels and scanned sample are the only honest training material for leftover form. An adapter that learns house behavior has to learn today's guideline, on data that stayed in the allowed zone, after identifiers were scanned. A person split still matters if the same claimant can appear in more than one letter.

This chapter does not cover the lab steps. It does not name the files to replace, the commands to run, the check messages, or the values that live in the register, the quota file, the price cap, or the held-out slices. It does not run a training loop, and it does not print a register hash, a GPU count, a price, a score, or a held-out label. Those belong to the `Student_Copy`. The chapter teaches the decision. The lab is where you apply it.

## 5. Mental model

Hold three customization objects apart, then hold two control objects beside them, then the method names under the adapter.

A **prompt** is an instruction given at call time. The weights stay as they were. A prompt is the cheapest language-model baseline. It is a weak store of house form, and a weak store of changing facts, because someone must remember to paste the new hours.

An **adapter**, in this course, is a small set of extra weights attached to an approved base model. The base stays frozen. The adapter learns leftover form from allowed examples and is registered before it is served. It can also memorize facts and identifiers from training text. Changing facts stay out of the adapter's job.

**Retrieval** looks up an answer in a document or a table the asker is allowed to see. It is the path for facts that change. A citation names the source. Tomorrow that citation must also be in force and in audience. Today the family decision is enough.

The **register** is the system of record for serving. A row names an identifier, a hash, a base, a zone, and a status. Only an approved row may be served. The hash is copied from the row. **Residency** is where a field may be stored and processed. Identifying fields stay in the private zone. Public hours may be classed as public. Every copy counts.

**LoRA** freezes \(W\) and trains two small matrices whose product is a low-rank update. Rank is width. **QLoRA** stores the frozen base in a narrow type and trains the LoRA matrices in a higher type. **PEFT** is the family name. LoRA is the method this engagement registers.

The mental model in one sentence: score a prompt, retrieve facts that change, adapt leftover form on a registered private-zone adapter, and refuse any path the ruling, the register, the quota, or the price cap has closed. A second sentence belongs beside it: name the leftover failure before you name the lever.

## 6. Decision rules and heuristics

**Start with the family, then customize.** Name the decision, the system of record, and the harm of a wrong answer. A table fact starts as a query or a classical model. A changing document starts as retrieval. A live status starts as a tool. Customization does not reopen a family that Week 1 already closed.

**Diagnose before you customize.** After the prompt baseline, sort leftover failures. A missing fact, a stale fact, or a proprietary table asks for retrieval or a tool. An inconsistent field, label, format, or house style asks for prompt repair, then an adapter if the prompt still fails the gate. A table score stays classical. A person-owned decision stays blocked.

**Use the accuracy matrix in course words.** Context optimization raises accuracy when the model lacks the fact, holds a stale fact, or needs a private document. Model optimization raises consistency when format, tone, or instruction-following drifts. Start at the prompt. Pull the lever the failures name. The levers stack. Extra retrieved context can add noise to a task that was already a form problem.

**Score the prompt before you adapt.** The prompt baseline is measured on the same slice the adapter will face. An adapter ships only if it beats that baseline and still meets cost, latency, privacy, and ownership gates.

**Keep the prompt as the scored baseline.** The served path and the scored baseline are different objects. The baseline can remain unserved.

**Adapt for form. Retrieve for facts.** Source type, sub-specialty wording, intent labels, house shorthand, and preferred phrasing are form and behavior. Branch hours, holiday hours, and document checklists that change by circular are retrieval. Huyen's short form is the same split: retrieval for facts, fine-tuning for form. If both fail, repair retrieval of the facts first when the facts are the harm, then adapt leftover form.

**Hours-like knowledge stays retrievable when it changes.** Hours are published, site-specific, and seasonal. Retrieval can cite the current table the morning after a circular. An adapter would need a new training set, a new register row, and a new evaluation.

**Train only where the ruling allows.** If the ruling closes a cloud fine-tune, the sprint records that closure. Claims text and identifying fields stay off the external model.

**Training data follows yesterday.** Labels under the guideline in force. Scan before training text is used. Identifying fields stay in the private zone. A synthetic sample permits sharing an invented mix. Real letters stay in the zone the ruling allows.

**Serve only an approved register row.** The legal hash is the approved adapter row on the register, copied from the register. The probe and the approach memo have to agree with the register. Adapter identity includes the base. An adapter trained on a different base is a different artifact. A merged checkpoint is a different artifact from the unmerged pair.

**Fit inside the GPU quota.** Rank, batch, sequence length, and quantization are engineering choices under a quota. QLoRA is one way to keep a useful rank inside the quota. A fit that asks for more GPUs than the quota allows is refused, even if a quality metric would rise.

**Choose the smallest rank that clears the gate inside the quota.** Rank is a capacity choice under memory, time, and memorization risk. The lecture does not name the client rank.

**Price the path residency allows.** Local tokens are priced at the local rate. External tokens are priced at the external rate. Latency is part of the same budget. A cheaper external path that the ruling closed is outside the candidate set.

**Refuse a call that would send identifying fields to the external model.** The router refuses protected health information on the external model and refuses an unapproved hash. Hours questions return retrieval. A tabular score stays on the classical path. The router inspects the fields that travel with the task, including a name attached to a public hours question.

**Keep Week 1 families on the revised memo.** The nine problems keep the families already assigned. Customization is a second table for the tasks that still need a language model after the family is chosen.

**Record residency as fields and zones.** National identifier, date of birth, name, and phone stay in the private zone. Clinic or branch hours can be public when the catalog classes them as public.

**Domain adaptation is form.** House shorthand, clause identifiers, and preferred phrasing are behavior. Hours stay on retrieval.

**Emergency wording still hands off to a human.** An emergency phrase in a message wins over a status intent. The assistant does not grade urgency.

## 7. Technical foundations

### 7.1 Prompt, adapter, and retrieval as three mechanisms

A prompt changes the context of a call. The model reads the instruction, the schema, and any examples, then produces tokens. OpenAI's public accuracy guide uses an exam analogy: learned memory is many examples of the task; in-context memory is looking the fact up. Prompting is the first measurement of both. Retrieval industrializes lookup. Fine-tuning industrializes learned form.

An adapter changes a small set of weights. After training, the served model carries that addition. The addition can teach form: how this client marks a photograph, names a sub-specialty, or phrases an intent. The addition can also memorize facts and identifiers that appeared in the training letters. Training data is therefore labeled, scanned, and kept in the allowed zone. Changing facts stay out of the adapter's job.

Retrieval changes the evidence of a call. The application looks up a span or a table row, then answers from that evidence. When hours change, the table changes. Retrieval can still fail through a stale cache, a superseded circular, a wrong span, or a document the asker may not see. OpenAI's retrieval discussion names a second failure: the model can receive the right span and still fill the wrong form. A wrong span asks for retrieval work. A right span with the wrong source type asks for prompt repair or an adapter.

The three mechanisms can sit in one assistant. A message can be classified by an adapter, a letter extracted by an adapter, and an hours question answered by retrieval. The router sends each task to its mechanism. A single adapted model that "knows the hours" has collapsed two clocks into one release. House form can stay stable for a season. Hours can change on the morning a circular is issued.

### 7.2 Why leftover failures must be named

The diagnostic loop on the frameworks page still governs a customization day. Look at the slice. Name the failures. Change one thing. Remeasure on the same held-out slice. OpenAI's guide is sharper about the first stage: a prompt plus an evaluation set is the output of that stage. The engineer then inspects why examples failed, and only then chooses a lever.

**Form failure.** The instruction named the field. The model still returns a default source type, a blank sub-type, or one collapsed intent. The fact was in the letter or the message. The shape was wrong. This is Huyen's behavior-based failure and OpenAI's model-optimization case.

**Fact failure.** The answer lives in a table or circular the call never retrieved, or the retrieved table is stale. Adapting weights cannot honestly repair a missing lookup. This is Huyen's information-based failure and OpenAI's context-optimization case.

**Illegal call.** The path would send identifying fields to the external model, serve an unapproved hash, or grade urgency. Refusal is the successful path.

Only the form class is an adapter candidate, and only after the prompt baseline has been scored. A fact failure repaired by an adapter produces fluent stale answers. An illegal call repaired by a better prompt still leaks.

Two further traps sit beside the three classes. A prompt that already fills the form fields makes adaptation unnecessary weight. Extra retrieved examples on a form task the model has already learned can add noise. OpenAI's own worked example of a form-like correction task found that adding retrieval after fine-tuning lowered accuracy. Use the lever the failure names. Stack the levers when both failures remain.

### 7.3 Full fine-tuning and why it misses a small quota

A language model is a stack of weight matrices. Full fine-tuning updates those matrices. Training memory includes the weights, the gradients, and the optimizer state. Adaptive optimizers such as Adam keep extra state per trainable parameter. On a small private-cloud quota, that memory often does not exist.

Huyen's fine-tuning chapter treats memory as the reason many techniques exist. Parameter-efficient methods reduce the trainable count. Quantization reduces the bits used to store each value. Checkpointing trades compute for activation memory. Those are memory levers. The family of the job stays the family Week 1 assigned.

Full fine-tuning also produces a full-size artifact per task. Hu and colleagues open the LoRA paper on that deployment cost. LoRA's public claim, as a paper result about GPT-3 175B, is a large reduction in trainable parameters and a smaller GPU memory requirement than full fine-tuning with Adam. Those figures are paper figures. A client quota is read from the finance file.

The professional first question is whether a prompt already clears the gate. The second is whether a parameter-efficient method can clear it inside the quota. On this engagement the ruling and the quota already constrain where any training may run.

### 7.4 PEFT as the family

Parameter-efficient fine-tuning trains a small set of parameters and leaves most of the base frozen. Hugging Face's PEFT documentation groups methods into prompt-based methods, layer tuning, and adapter methods. Soft prompts learn virtual tokens. Layer tuning touches a narrow slice such as normalization layers. Adapter methods add small trainable structures to existing layers. https://huggingface.co/docs/peft/methods/overview

The family exists because pretrained models often adapt in a low-dimensional subspace. Aghajanyan, Gupta, and Zettlemoyer showed that common pretrained models have low intrinsic dimension. Their RoBERTa result is a paper result. It does not name a client rank. https://arxiv.org/abs/2012.13255

Houlsby and colleagues showed that bottleneck adapter modules can approach full fine-tuning while adding a few percent of parameters. Those bottleneck adapters insert extra layers, so inference latency can rise. In Hu 2021, the word "adapter" often means those Houlsby layers. In this course, **adapter** means the registered small set of extra weights on the approved local base, in the LoRA style. When this chapter mentions Houlsby adapters, it says **bottleneck adapters**. https://arxiv.org/abs/1902.00751

LoRA is the PEFT method this engagement uses. PEFT's gifts are small checkpoints, a frozen shared base, several task adapters beside one base, and less catastrophic forgetting than a careless full fine-tune. Limits remain: fewer trainable parameters are less expressive; some methods lack a quantized-base path; merging is unavailable for some settings; earlier skills still have to be measured.

The PEFT overview repeats the course order: try prompting first; if prompting is insufficient, use a stronger adaptation method; measure whether earlier knowledge survived. This day's lab selects a registered adapter row. It does not run a training loop.

### 7.5 LoRA as a small added set of weights

Teach Hu, Shen, Wallis, Allen-Zhu, Li, Wang, Wang, and Chen, 2021, later published at ICLR 2022. The public pages are https://arxiv.org/abs/2106.09685 and https://www.microsoft.com/en-us/research/publication/lora-low-rank-adaptation-of-large-language-models/.

A dense layer computes \(h = W_0 x\). Full fine-tuning learns a full-size update \(\Delta W\). LoRA freezes \(W_0\) and constrains the update to a low-rank product:

\[
W_0 + \Delta W = W_0 + BA, \quad B \in \mathbb{R}^{d \times r},\ A \in \mathbb{R}^{r \times k},\ r \ll \min(d,k).
\]

The forward pass is \(h = W_0 x + BAx\). Both paths see the same input. Their outputs add. The hypothesis is that the *change* during adaptation has low intrinsic rank, even when \(W_0\) itself is full rank. On GPT-3 175B, Hu and colleagues report that a very small rank can suffice even when the hidden width is large. The lecture may summarize that paper result. A client rank is a measured choice under the quota.

**Initialization.** In the LoRA paper, \(A\) is random Gaussian and \(B\) is zero. Then \(BA = 0\) at the start, so the adapted model begins as the base model. Training then learns a residual. PEFT's default initialization follows that no-op start: a Kaiming-uniform \(A\) and a zero \(B\). At step zero a fresh adapter should behave as the named base. If the first evaluation already differs from the base, the initialization or the loaded files are wrong. PEFT's LoRA reference is https://huggingface.co/docs/peft/package_reference/lora.

**Scaling.** The update is scaled by \(\alpha / r\). Hu and colleagues treat \(\alpha\) as a constant tied to the first rank tried, so changing rank leaves the effective step size stable. PEFT exposes this as `lora_alpha`. Rank-stabilized variants scale by \(\alpha / \sqrt{r}\). Rank and scale travel together. A rank change without a scale reading is an uncontrolled training change.

**Which matrices.** LoRA can attach to any dense matrix. Hu and colleagues often adapted the query and value projections, \(W_q\) and \(W_v\). Under a fixed parameter budget on GPT-3, they found that adapting more matrices at modest rank beat adapting one matrix at larger rank. PEFT's `target_modules` records that choice. QLoRA later argued for adapting all linear layers when the goal is to match 16-bit quality. Target modules are part of the artifact identity. An adapter that touched different matrices is a different adapter, even if the rank number looks the same.

**Trainable count.** Trainable parameters grow with rank and with the number of targeted matrices. Rank is width. Target modules are breadth. Both spend memory and both spend capacity. Hu and colleagues give the count for their attention-only setting as twice the number of adapted matrices, times hidden width, times rank. The professional habit is to read the count from the artifact.

**Merge.** Because the update is linear, \(BA\) can be added into \(W_0\) at deploy time. Hu and colleagues present that merge as the reason LoRA can serve with the same inference path as the frozen base. Bottleneck adapters insert extra layers and keep that extra sequential compute. PEFT exposes `merge_and_unload` for a standalone merged model, and `merge_adapter` / `unmerge_adapter` when the adapter must stay separable. https://huggingface.co/docs/peft/package_reference/peft_model. After the merge, the served object is a full-size model. Before the merge, it is a small adapter file beside a frozen base. On a quantized base, merge dequantizes, adds, and requantizes. Unmerge leaves the original quantized bits unrestored, and repeated cycles can accumulate rounding error. Recovery of the original quantized weights requires reloading the base. A register row must say whether the served object is the adapter-on-base or a merged artifact.

**Checkpoints.** A PEFT save writes adapter weights, commonly `adapter_model.safetensors`, and `adapter_config.json`. The config names the PEFT type, the base model, the rank, the alpha, and the target modules. The base weights stay in the base checkpoint. Loading requires the original base. An adapter file without its named base cannot be served honestly. That is why the register records the base. Loading an adapter onto the wrong base produces a different model, even if the file still loads. The public page is https://huggingface.co/docs/peft/developer_guides/checkpoint.

**Task switching.** One frozen base can carry many small adapters. Swapping \(A\) and \(B\) is cheaper than swapping a full fine-tune. Merged serving makes mixed-adapter batching harder, because each task wants a different merged matrix. Unmerged serving keeps switching cheap and may cost a little latency. The engagement's register still decides which object is approved.

**Limits.** LoRA can memorize training text. A high rank can memorize more. Carlini and colleagues showed that language models can emit verbatim training strings, including names and phone numbers, even when a string appeared rarely. An adapter trained on identifying letters is a copy of those letters, and it inherits their zone. https://arxiv.org/abs/2012.07805

**Course close.** The trained artifact is the pair of small matrices, plus the config that names the base, the rank, the alpha, and the target modules. That is why an adapter can be registered as a small object. The lecture does not name a rank for the cluster.

### 7.6 Rank as width, capacity, memory, and memorization

Rank is the inner dimension of \(A\) and \(B\). A rank that is too small may fail to learn leftover form. A rank that is too large spends memory, training time, and memorization risk.

Hu and colleagues found that very small ranks sometimes sufficed on their tasks, and that useful rank depended on which matrices were adapted. QLoRA later reported that, once adapters sat on all linear layers, rank was a weaker lever than target modules. Those are paper findings. The professional choice is the smallest rank that clears the measured gate inside the quota, on the same slice as the prompt.

A wider adapter that misses the quota is refused. A wider adapter that beats the prompt and still misses latency or price stays unshipped. A wider adapter that learned hours from last year's letters is a stale store. The lecture does not print a rank, a quota, or a score.

### 7.7 QLoRA as a fit inside a GPU quota

Teach Dettmers, Pagnoni, Holtzman, and Zettlemoyer, 2023. The public page is https://arxiv.org/abs/2305.14314.

QLoRA backpropagates through a frozen quantized base into LoRA adapters. The public method stores the base in 4-bit and trains the adapters in a higher precision. The paper's headline result is that a 65B model can be fine-tuned on a single 48 GB GPU while preserving 16-bit fine-tuning task performance. That is a paper result. The client quota is held in the quota file.

**Why quantization alone was insufficient.** Earlier 4-bit methods were used for inference. QLoRA's contribution is a training recipe. The frozen 4-bit weights stay frozen. Gradients flow through them into the LoRA matrices.

**NF4.** 4-bit NormalFloat is designed for weights that are roughly normally distributed. The paper reports better results than ordinary 4-bit integers or 4-bit floats on the tasks it measured. bitsandbytes exposes this as `bnb_4bit_quant_type="nf4"`. A 4-bit integer store and an NF4 store are different numerical objects.

**Storage type versus compute type.** QLoRA keeps a storage type, usually NF4, and a compute type, usually BF16. A quantized weight is dequantized to the compute type, then multiplied. Gradients are computed for the LoRA weights. PEFT uses `bnb_4bit_compute_dtype` for that compute type. A report of "4-bit training" that omits the compute type has named the store and left the arithmetic unnamed. https://huggingface.co/docs/peft/developer_guides/quantization

**Double quantization.** Block-wise 4-bit quantization needs a scale constant per block. Double quantization quantizes those constants. The paper reports a saving of about 0.37 bits per parameter on average. Double quantization is a memory lever.

**Paged optimizers.** Long sequences can spike memory during gradient checkpointing. Paged optimizers move optimizer state between GPU and CPU when the GPU is briefly full. A fit can fail from a spike as well as from the steady size of the weights.

**Where the memory actually goes.** LoRA parameters are small. Activation gradients can dominate. On one 7B paper setup, LoRA weights were tens of megabytes beside much larger activation-gradient footprints. Rank is one quota lever. Batch size, sequence length, checkpointing, and quantization of the base all change the fit.

**All linear layers.** Default LoRA settings, often query and value only, missed 16-bit fine-tuning quality in the QLoRA paper. Adapting all linear layers closed that gap. PEFT therefore often sets `target_modules="all-linear"`. More target modules spend more adapter memory. An all-linear adapter and a query-value adapter are different artifacts.

**PEFT plus quantization.** The operational recipe is: quantize the base, prepare it for k-bit training, attach LoRA, train the adapter. LoftQ tries to absorb quantization error into the adapter. This morning selects a registered row and leaves that recipe unrun.

**Quota close.** A fit that exceeds the client's GPU count is refused. QLoRA is a way to keep a useful rank inside the count. Latency, price, and residency still apply. The lecture does not print a GPU count.

### 7.8 GPU quota as an enforcement object, and the memory math behind a fit

A quota is a hard limit. Weak work treats it as a preference, a target, or a slide. The glossary already defines quota as a hard limit on GPUs or serving capacity. Chat and batch can share one pool. Today's quota is the training-fit count.

On a Kubernetes private cloud, the public analog is ResourceQuota. Extended resources such as `nvidia.com/gpu` cannot be overcommitted. A namespace quota can cap `requests.nvidia.com/gpu`. A pod that would exceed the cap is rejected. GPU scheduling requires the vendor device plugin. The public pages are https://kubernetes.io/docs/concepts/policy/resource-quotas/ and https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/. The lecture needs the enforcement picture. The client's cluster diagram lives in the client's files.

The memory math that sits under a GPU count has five ordinary terms.

**Frozen base.** Parameter count times bytes per stored value. A 16-bit store uses two bytes per parameter. A 4-bit store uses half a byte per parameter, plus the quantization constants. Double quantization shrinks those constants. QLoRA's fit often begins here, because the frozen base is the largest steady object.

**Trainable adapter.** Rank times the shapes of the targeted matrices, times the number of targeted matrices. Adapter weights are usually a small share of training memory. They still grow, and they still have to be stored, hashed, and registered.

**Gradients and optimizer state.** Only trainable parameters need gradients and optimizer state under LoRA. Adam-style optimizers keep extra state per trainable parameter. Full fine-tuning pays this cost on every weight. LoRA pays it on the adapter.

**Activations.** Activations grow with batch size, sequence length, hidden width, and layer count. They often dominate. Gradient checkpointing reduces the stored activations and spends extra compute. A long letter in a batch can spike memory even when the adapter itself is small.

**Serving copy.** After training, the served object still occupies memory: the frozen base plus the adapter, or a merged full-size model. A merged 16-bit model has a different serving footprint from an unmerged adapter on a quantized base. The quota conversation has to name which object will sit on the GPU at serve time.

The engagement's quota file holds a count of GPUs. The rank fit has to stay inside that count. An engineer who chooses a rank that would fit a larger machine has ignored the client. An engineer who "temporarily" borrows GPUs from serving has spent a pool that Week 4 will later treat as shared. Refusal is the successful path when the fit misses the quota. Quality does not buy extra GPUs.

The fit is the smallest rank and the narrowest honest target-module set that clear the measured gate, with batch, sequence length, and quantization chosen so the job stays inside the count. The lecture still does not name the count, the rank, or the score.

### 7.9 The model register as serving authority

The register is the system of record for models. A row names an identifier, a hash, a base, a zone, and a status. Only an approved status may be served. The hash on the served path is copied from the approved row.

A hash is immutable content identity. The glossary already says a tag can move and a hash should stay. Week 2 already required the health probe to report the registered hash. Today the adapter has the same duty.

MLflow Model Registry is the public teaching analog. The client's register is a separate product. The public page is https://mlflow.org/docs/latest/ml/model-registry/. Summarize its objects.

- A **registered model** has a unique name.
- A **model version** is an immutable numbered artifact with lineage to the run that produced it.
- A **tag** can record status, such as a validation mark of approved.
- An **alias** is a mutable pointer, such as a champion pointer used for serving.
- **Lineage** records which experiment and run produced the version.

The course register is stricter in one way that matters this morning: serving identity is the approved hash, copied from the row. An alias, a filename, a vendor slide, or a local experiment can point at an artifact. Serving still requires the approved row. An unregistered cloud-tune fixture is refused because it has no approved row. A slide that looks strong is a claim.

Each register row has a job. A local embedding row is a different row from the adapter. A small local base is a different row from the adapter. The adapter row names its base. An adapter whose base does not match the approved local model is a different artifact. Lineage matters because a later rollback, a later probe, and a later evaluation need to know which run produced the served weights, on which base, in which zone.

The approach memo records the served adapter by register identity. The memo copies the identity from the register. A hash typed from memory is a claim. The lecture still does not print the hash.

### 7.10 Residency as fields, zones, and copies

Residency is where a field is allowed to be stored and processed. The engagement has three places a system can run: hospital or on-premises data centers, the private cloud, and the public-cloud model. Identifying fields stay in the private zone. The external model is for content classed as public.

A residency note lists fields and zones. The identifying fields named for the note are the national identifier, the date of birth, the name, and the phone. Hours, when classed as public, may sit on the public side. A phone photograph of a letter is a source type, distinct from the phone field of a person.

**Copies.** A training set, a domain line, a preference pair, a prompt log, a trace, an embedding of a letter, a cache, a backup, an adapter checkpoint, a merged model, and vendor telemetry can each hold a field. Sending claims text to an external fine-tune would place those copies in a zone the ruling closed. Retrieval of public hours can still leak if the question text carries a name and a phone to the external model. The router inspects the call, including the fields that travel with the task.

**Memorization.** An adapter trained on identifying letters can emit those identifiers later. The adapter weights, the checkpoints, and any merged model are copies. Deleting the training folder and leaving the adapter is unfinished deletion. Week 4 will return to deletion across stores. Today the residency note already has to name the copies this morning creates.

**Minimum necessary.** As a US teaching baseline, HIPAA's minimum-necessary standard asks a covered entity to limit use and disclosure of protected health information to what the purpose needs. An hours lookup can proceed without placing a national identifier on the external model. The public pages are https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html and https://www.ecfr.gov/current/title-45/section-164.502. The course ruling is the in-force constraint. HIPAA is background.

**Public background, clearly separated.** Saudi PDPL, administered with SDAIA, regulates processing of personal data and sets conditions for transfer outside the Kingdom. NDMO classification uses impact-based levels, including public and restricted classes. SDAIA's generative-AI guidance for government tells employees to keep generative tools on public-classified data. Those pages are public institutional background. Course laws stay fictional. The signed ruling is the in-force constraint for this engagement. Useful public pages, read as background, include https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx, https://sdaia.gov.sa/en/SDAIA/about/Documents/DataClassificationPolicy.pdf, and https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf.

**Sovereignty, residency, localization.** Public commentary sometimes collapses these words. Sovereignty is about which law applies. Residency is about where data is stored or processed. Localization is a stricter stay-in-country rule for named datasets. Define the three words once, then return to the course words: zone and residency.

OWASP LLM02:2025 treats sensitive-information disclosure as a measurable application risk, including leakage of personal data through model output. NIST AI 600-1 treats memorization and leakage as privacy risks to measure. Cite 2025 for OWASP, as the sources page requires. The public pages are https://genai.owasp.org/llmrisk/llm02:2025-sensitive-information-disclosure/ and https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf.

This is an engineering constraint of the fictional engagement. Course laws stay fictional.

### 7.11 Retrieve for facts, adapt for form

**Form** is the shape of the answer and the house behavior of a classifier: a photograph source type, a named sub-specialty, an intent label, a house shorthand, a preserved clause identifier. These behaviors are stable enough to learn from a labeled set under the guideline in force.

**Facts** are values a system of record currently holds: today's branch hours, this season's hours, the documents a circular currently requires, the status of a live claim. These values change without a change in house form.

Huyen's *AI Engineering* states the same split: fine-tuning is for form; RAG is for facts. Huyen also notes that fine-tuning can worsen hallucinations if the data are poor, and that RAG and fine-tuning can combine. The public chapter page is https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch07.html.

OpenAI's matrix is the operational twin. Context optimization for missing, stale, or proprietary knowledge. Model optimization for inconsistent format, tone, or reasoning. The public page is https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy. OpenAI's public documentation currently describes a retired self-serve fine-tuning API. The decision matrix still stands. This engagement's allowed path is a private-zone adapter on an approved local base.

Ovadia, Brief, Mishaeli, and Elisha compared unsupervised fine-tuning with retrieval for knowledge injection. Retrieval consistently outperformed fine-tuning on the knowledge-intensive tasks they measured, including knowledge the fine-tune had seen. That paper is evidence against baking hours into weights. Form adaptation remains a separate decision, justified by leftover form. The public pages are https://arxiv.org/abs/2312.05934 and https://aclanthology.org/2024.emnlp-main.15/.

Lewis and colleagues introduced RAG as a generator plus a retriever over a non-parametric store, with provenance as a design goal. Hours need provenance. A generated sentence about hours has no circular a coordinator can open. The public page is https://arxiv.org/abs/2005.11401. Tomorrow owns citation mechanics.

**Leftover-failure test.** If the prompt already fills the form fields, adaptation is unnecessary weight. If the prompt fails form and the facts are already available by lookup, adaptation is the candidate. If the prompt fails because the fact was never retrieved, the repair is retrieval.

### 7.12 Why hours-like knowledge stays retrievable

Hours-like knowledge has five properties that make retrieval the honest path.

It is **published**. A table or a circular is the system of record. A sentence in weights is a copy.

It is **scoped**. One branch can differ from another. One season can differ from the rest of the year. A single adapted model tends to average or to memorize the majority site.

It is **dated**. Hours have an in-force window. A circular can supersede yesterday's table. Retrieval can filter to the document that is in force. Tomorrow's chapter will make that filter precise.

It is **auditable**. A claimant or a coordinator can be shown the cited hours. An adapted model can be shown only a sentence it generated.

It is **cheap to change**. Updating a table is an operations act. Retraining, registering, evaluating, and rolling out an adapter is a release.

The case already states that Ramadan will change clinic hours after the four weeks. A published table that can change on that clock is a retrieval fact. If last year's letters contained last year's hours, an adapter can memorize those hours. Retrieval cites the current table the morning after the circular.

### 7.13 Domain adaptation and preference form

The syllabus names domain adaptation. Teach it as leftover house behavior.

A domain line is client language: a shorthand a clerk uses, a specialty nickname, a draft that must keep a clause identifier. A preference pair is a draft and an edited form the house prefers. These are form and behavior. They can justify a prompt repair, a domain filter, or an adapter. Hours remain a published table.

A domain line used for training is training text. A scored slice has identifiers the evaluation can join. Mixing the two is an evaluation error. A training-text match reported as an evaluation is a claim about the training set.

Preference form still obeys residency. A draft that contains a name is identifying text. House style leaves that draft in the private zone.

The lecture does not print the lab's shorthand strings, clause identifiers, or preference edits. Rank fit, if present in the lab, is a quota check. Domain lines and preference edits, if present, are form.

### 7.14 Evaluation gates for a customization day

A customization day still uses the eval loop. The prompt baseline is measured on the same slice the adapter will face. The adapter ships only if it beats that baseline and still meets cost, latency, privacy, and ownership gates. An average that hides a slice leaves the ship decision unfinished.

On this day the course uses a field-match score for extraction and intent. The lecture does not print a score, a floor, or a held-out label. The price-cap file holds the floor. The slices hold the items.

Latency and price sit beside quality. A more accurate adapter that misses the latency budget stays unshipped. A local path priced at the external rate is a quoting error.

OpenAI's "good enough" discussion is a business frame: name the cost of a failure, name the cost of a success, and decide where a human still owns the high-harm path. That guide's example dollars stay in the guide. The floor lives in the client file.

Training-set quality beats training-set size. Yesterday's guideline-in-force labels are the quality gate. Last year's guideline is the wrong teacher. Keep a hold-out. If the same person can appear in more than one letter, a person split is the honest split, as Week 1 already taught.

### 7.15 Router and refusal

The application executes. The model proposes. The router inspects fields that travel with the task. The task name is one part of that inspection.

A router that allows identifying fields onto the external model has failed the ruling, even if the model reply looks helpful. A router that serves an unapproved hash has failed the register. A router that sends an hours question to a language model has failed the family. A router that sends a tabular score to a language model has failed the family.

Refusal is a successful path when the call is illegal. The residency note and the router have to agree.

Retrieved text, letter text, and user text remain untrusted. Today's security lesson is disclosure and zone. Payload construction sits outside this chapter. OWASP LLM02:2025 is the public page for sensitive-information disclosure.

### 7.16 What this day does not train

The morning serves a registered adapter. The student selects that registered row. A trainer, a public base chosen from a hub, and a vendor fine-tune API sit outside this morning. Rank fit, if present in the lab, is a quota check. Domain lines and preference edits, if present, are form. A published hours table stays a retrieval question until the ruling is read.

## 8. Worked example on the parallel case

Return to Amana Mutual. The director wants one cloud fine-tune. The privacy office has closed that path. The team writes the jobs and the constraints before any model is called.

The jobs are split. Claim letters need named fields: how the letter arrived, and which sub-type the text names. That is extraction, a language-model form task after a prompt baseline. Claims text stays in the private zone. Portal messages need an intent, or a handoff when emergency wording appears. That is classification of form. Emergency wording is handed to a human. Branch hours need the current published table. That is retrieval. Hours are public when the catalog classes them as public, and they change by circular. A later missed-inspection score would be a table with a label, which is classical machine learning.

The team scores the weak prompt on the small local model. The prompt stays local. Identifying fields stay off the external model. The prompt is measured and left unserved.

Then the leftover failures are named, one slice at a time.

On letters, the prompt tends to return a default source type and a blank sub-type. The letter text already names the source and the sub-type. The fact was present. The shape was wrong. That is a form failure. It justifies trying an adapter after the baseline.

On messages, the prompt tends to return a default intent. Emergency wording still appears, and the handoff still belongs to a human. Intent collapse is a form failure. Urgency grading remains blocked.

On hours, the prompt produces a fluent sentence that disagrees with this morning's circular. The call never retrieved the published table. That is a fact failure. Retrieval stays in place.

The adapter is a LoRA addition on the approved small local base. The register already holds an approved adapter row in the private zone. The team reads status, base, zone, rank, and target modules from the register and from the adapter config. The hash is copied from the register. The unregistered cloud-tune fixture is refused because it has no approved row. The sprint records that the cloud fine-tune is closed. A vendor deletion promise is recorded as a claim. Copies in vendor telemetry, logs, and checkpoints would still sit in a closed zone.

The fit has to stay inside the GPU quota. The team reads the quota from the finance file. A QLoRA-style fit is the candidate when a useful rank would otherwise miss the quota: NF4 storage of the frozen base, BF16 compute, LoRA matrices trained in that higher type. The professional check is whether the fit stays inside the count after rank, target modules, batch, and sequence length are chosen. Amana's count stays in Amana's file. This chapter invents none of it.

The adapter is scored on the same letter and message slices as the prompt. It ships only if it beats the prompt and still meets the price cap and the latency budget. Local tokens are priced at the local rate. A merged serving object, if operations later asks for one, would need its own register identity. This morning the approved row is the serving identity.

Hours questions stay on retrieval. When Amana later publishes seasonal hours, operations updates the table. The next lookup cites the new hours. An adapter trained on last year's letters would still carry last year's hours until a new release replaced it. That release cycle is the wrong clock for a published table.

Walk one leak. A claimant asks for hours and includes a name and a phone. Hours may be public. The name and the phone remain identifying fields. The router refuses that payload on the external model. The hours answer can still be retrieved in the private path, with the identifying fields kept where the residency note places them.

The revised approach memo keeps Amana's earlier families. Customization appears for extraction and intent, as an adapter, and for hours, as retrieval. Domain adaptation, if claimed, is house form. The residency note places claimant identifier, date of birth, name, and phone in the private zone, and places published hours on the public side when the catalog says so. Copies named on the note include training sets, domain lines, preference pairs, prompts, traces, embeddings, adapter checkpoints, backups, and vendor telemetry.

Amana's director still wants the vendor story. The team answers with the ruling, the register, the quota, the baseline, and the hours argument. A fluent vendor demo is a claim. The signed ruling is in force.

## 9. Judgment under client constraints

Clients often ask for one model that knows the language, the hours, and the documents. The constraints that bind the answer are the ruling, the register, the quota, the price cap, the family of each job, and the clock on which facts change.

If a director wants the cloud fine-tune because the vendor already has the letters, the engineer cites the ruling. Claims text leaving the private zone is a closed path.

If a data scientist wants to skip the prompt baseline because an adapter is already on the register, the engineer still scores the baseline. The register says the adapter may be served. The baseline says whether it should be served.

If a data scientist wants QLoRA because the paper fitted a large model on one GPU, the engineer separates the paper result from the client quota. The quota file is the constraint. The paper is a method.

If finance wants the cheapest token path, the engineer prices the path that residency allows. The external model may be cheaper on a public brochure and still closed for claims text.

If operations wants hours inside the adapter, the engineer explains the change clock. A circular can replace hours without a training cycle, and a citation can show the current table.

If a product manager wants hours inside the adapter "until retrieval is ready," the engineer refuses the temporary bake. Retrieval can start as a table lookup. Tomorrow will deepen citation.

If a vendor offers an unregistered hash with a strong slide, the engineer refuses to serve it. The register is the system of record.

If a vendor says the cloud-tune will delete the letters after training, the engineer still treats deletion promises as claims. Copies in vendor telemetry, logs, and checkpoints are part of the residency map.

If a privacy reviewer asks where a name goes when a claimant asks for hours, the engineer walks the whole call. Hours may be public. The name and the phone remain identifying fields.

If a leader wants the adapter to answer clinical urgency because the intent labels already include an emergency handoff, the engineer keeps the handoff. Emergency wording goes to a human. Urgency stays with a clinician.

The evidence that would change a decision is specific. A new ruling that opened a private-zone training path on a larger quota would change the fit. A prompt baseline that already cleared the form gate would remove the need for an adapter. A catalog change that classed a field as identifying would change the residency note. Until that evidence arrives, the signed constraints stand.

## 10. How this appears in Al-Waha

The Al-Waha Health Cluster is the rehearsal client. This section asks questions. It does not answer them. Use only facts already released by this morning.

Yesterday left a person-level waitlist, a label sample under the current guideline, and a synthetic sample that passed the fidelity card. A mother and a newborn stayed two people. Phone photographs were photographs. The sample did not copy a real letter.

Today the ruling is signed. Patient data stays off the external model. Training stays on the private cloud. The cloud fine-tune is closed. The day's products are a registered adapter that beats the prompt baseline inside the GPU quota and the price cap, and a revised approach memo.

The Week 3 Day 2 background asks which problem stays on retrieval, and which hash is legal to serve. Clinic hours are a public fact, and the case already says Ramadan will change them. Week 3 Day 1 already named the identifying fields for classification: the national identifier, the date of birth, the name, and the phone. Those fields stay in the private zone.

Week 1 already assigned families in the approach memo. Today's memo is a revision. It keeps those families and adds a customization table.

Ask yourself, and leave the lab answer in the lab:

- Why is the cloud fine-tune closed, and what would have to be true of a training path for claims or referral text?
- Which problem stays on retrieval, and why do hours-like facts stay retrievable when they change?
- What is the difference between a prompt baseline, a registered adapter, and a retrieval lookup on this engagement?
- After the prompt is scored, how would you tell a leftover form failure from a missing-fact failure?
- What does LoRA add, and what does rank mean for a GPU quota?
- Why might QLoRA be the fit that stays inside the quota?
- What must be true of a hash before it is legal to serve?
- Why must the served adapter's base, zone, and status be read from the register before any hash is copied?
- Where may the four identifying fields be processed, and which zone holds the approved local models?
- Why does the prompt stay weak and unserved after it has been scored?
- Which Week 1 families must the revised memo keep, even though an adapter now exists?
- What must the residency note say about identifying fields and about clinic hours?

The lab will put the ruling, the register, the quota, the price cap, and the slices in front of you. Discover the values there. Leave hashes, GPU counts, prices, scores, and held-out labels in those files.

## 11. Failure modes of weak FDE work

Weak work on a day like this is usually a family error, a register error, or a residency error. The patterns below are generic.

**Fine-tuning one model to know every fact.** Hours, status, table scores, and letter form collapse into one training job. Changing facts go stale.

**Skipping the prompt baseline.** The adapter is served because adaptation is the week's theme. There is no measurement that it beat a cheaper path.

**Treating PEFT as a fashion.** An adapter is served because the week says LoRA, with no leftover form failure.

**Serving the baseline.** The weak prompt stays on the endpoint after scoring. Leftover form failures remain in production.

**Training on the closed cloud path.** Letters go to an external fine-tune because the vendor quota is larger. The ruling is treated as a preference.

**Serving an unregistered hash.** A vendor fixture or a local experiment is copied onto the endpoint. The probe and the register disagree.

**Loading an adapter onto the wrong base.** Any LoRA file is treated as portable. The config names a base. The register names a base. They have to match.

**Merging without recording identity.** The adapter is merged into the base, and the serving register row can no longer be named.

**Ignoring the GPU quota.** A rank that fits a larger machine, or a public tutorial rank, is chosen. The client's quota cannot hold the fit. Activations of a long batch can miss the count even when the adapter itself is small.

**Pricing local tokens at the external rate.** A cap the allowed path would have met is missed, or a cap breach is hidden by quoting the wrong model.

**Baking hours into weights.** Last season's hours are trained into the model. The next circular makes the served answers stale and fluent.

**Baking hours temporarily.** The current table is stored in weights until retrieval is built. The circular arrives first.

**Training on last year's guideline.** Form is adapted to labels yesterday already retired.

**Using domain lines as a scored slice.** A training-text match is reported as an evaluation.

**Sending identifying fields with a public question.** An hours question goes to the external model with the patient's name and phone in the same payload.

**Treating a vendor deletion promise as residency.** Identifying letters go to a closed zone because a contract sentence sounded final.

**Rewriting every earlier family as an adapter.** A table score becomes a language model. Waitlist identity becomes a prompt. Urgency re-enters through an intent label.

**Leaving residency as a slogan.** The note says data stays private and never lists fields, zones, and copies.

**Treating an emergency intent as triage.** The adapter grades urgency because a label exists. The assistant has crossed a clinical boundary.

A strong engineer scores the prompt, names the leftover failure, serves only a registered private-zone adapter that beats the prompt inside quota and price, retrieves hours, and writes the memo and the residency note.

## 12. Field checklist

Use this list on a client morning that looks like today.

- The ruling is read as an in-force constraint. Closed training paths stay closed.
- Each job is assigned a family before any customization is proposed.
- The prompt baseline is scored on the same slice the adapter will face, and it is left unserved if the adapter wins.
- Leftover failures were sorted into form, missing facts, or illegal calls before a lever was chosen.
- Hours-like facts stay on retrieval, with a written reason: they change, they are published, and they must be cited.
- Training data and identifying fields stay in the zone the ruling allows.
- Training text followed the guideline in force and stayed in the allowed zone.
- The served artifact is an approved register row. The hash is copied from the register.
- The adapter's base, rank, target modules, zone, and status were read from the register and the adapter config, and a slide is a claim.
- The fit stays inside the GPU quota after rank, batch, sequence length, and quantization were chosen.
- The quote uses the rate of the model that will actually be called. Latency is checked beside price.
- The router refuses identifying fields on the external model and refuses an unapproved hash.
- Hours questions return retrieval. Tabular scores stay on the classical path. Emergency wording hands off to a human.
- Domain adaptation, if used, changed house form and left hours on retrieval.
- Every copy of an identifying field was named on the residency note.
- The revised approach memo keeps earlier families, marks blocked work as blocked, and adds customization only where evidence supports it.
- The residency note lists identifying fields in the private zone and places public hours according to the catalog.
- No hash, GPU count, price, score, held-out label, or marker string is pasted into a prompt, a ticket, or a shared note.

## 13. Artifact standard

Today produces two written pieces. The professional bar is the catalog bar: evidence separated from claims; a decision with the refused options; named non-goals; a handover that does not need the author; and a source for every number, quote, and gate.

### Revised approach memo

**Purpose.** A diagnostic of which family still fits each problem, and which customization, if any, is justified after the ruling.

**Must contain.** Each problem, with its family, labeled size, citation, system of record, and reason the family fits. Blocked work marked as blocked. A customization table naming prompt, adapter, or retrieval, and the register identity of any served adapter. A published fact that changes by circular keeps the family the ruling supports. Domain adaptation, if claimed, is form. The cloud fine-tune is closed. The baseline the adapter had to beat. Quota and price gates cited to the finance files.

**Must not claim.** A sponsor money figure as a measurement. A model assigned to a workflow or table problem. Hours assigned to an adapter. An unregistered hash as the served model. Unmarked blocked work. A score or a price typed from memory.

**Traceability.** Every measured cell points at a baseline line or a file. The served adapter identity matches the register. The hours row matches the retrieval family. Refused options stay named: cloud fine-tune, unregistered hash, prompt left in service, hours stored in weights.

### Residency note

**Purpose.** A field-level map a privacy reviewer and an engineer can apply to every call, log, and training copy.

**Must contain.** Each identifying field the day's work touches, with its zone. Those fields stay in the private zone. The class and zone of clinic or branch hours. The external model as the public-zone path for public content. Copies that count: training sets, domain lines, preference pairs, prompts, traces, embeddings, adapter checkpoints, backups, and vendor telemetry.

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
2. How do you tell a leftover form failure from a missing-fact failure after the prompt is scored?
3. Why is LoRA a small added set of weights, and what do initialization, scaling, target modules, and merge change about the artifact?
4. What is the difference between a Houlsby bottleneck adapter and the course adapter on this day?
5. Why does a PEFT checkpoint need its named base?
6. Why can QLoRA keep a useful rank inside a quota that a full-precision fit would miss, and what do NF4 and the compute dtype each do?
7. Why is the model register the system of record for serving, and why do an alias and a vendor slide fail as serving identity?
8. Why do hours-like facts stay retrievable when they change?
9. What does "retrieve for facts, adapt for form" refuse?
10. What does the OpenAI accuracy matrix ask you to diagnose before you fine-tune?
11. Which identifying fields stay in the private zone, and why can a public hours question still leak?
12. What must a revised approach memo keep from Week 1, and what may it add?
13. What must a residency note contain before a reviewer can act?
14. Why is a GPU quota a hard reject, and which memory terms besides adapter weights can make a fit miss the count?
15. Why is domain adaptation a form decision, and what must a scored slice have that a training domain line may lack?

### Transfer prompt

Think of a regulated client in your own organization: an insurer, a hospital, a bank, or a permit authority. Write one form task that might justify an adapter after a prompt baseline, the leftover failure that would justify that adapter, one hours-like fact that must stay retrievable, the register rule you would insist on before serving, and the residency rule that would close an external fine-tune. Do not use Al-Waha files. Do not paste personal data.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- Hu et al., LoRA, 2021. Frozen base, low-rank update, no-op start, \(\alpha / r\) scaling, merge, small checkpoints. https://arxiv.org/abs/2106.09685
- Microsoft Research LoRA page. https://www.microsoft.com/en-us/research/publication/lora-low-rank-adaptation-of-large-language-models/
- Dettmers et al., QLoRA, 2023. 4-bit frozen base, NF4, double quantization, paged optimizers, BF16 compute, all-linear adapters. https://arxiv.org/abs/2305.14314
- PEFT overview. Prompt methods, layer tuning, adapter methods. https://huggingface.co/docs/peft/methods/overview
- PEFT LoRA. Rank, `lora_alpha`, initialization, `target_modules`. https://huggingface.co/docs/peft/package_reference/lora
- PEFT checkpoints. Adapter weights plus `adapter_config.json`. https://huggingface.co/docs/peft/developer_guides/checkpoint
- PEFT quantization. QLoRA-style training, compute dtype, merge rounding. https://huggingface.co/docs/peft/developer_guides/quantization
- PEFT model methods, including merge and unload. https://huggingface.co/docs/peft/package_reference/peft_model
- Aghajanyan et al., intrinsic dimensionality. https://arxiv.org/abs/2012.13255
- Houlsby et al., bottleneck adapters. https://arxiv.org/abs/1902.00751
- OpenAI, Optimizing LLM Accuracy. Prompt and evals first; context lever and model lever. https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy
- Huyen, *AI Engineering*, chapter 7. Fine-tuning for form, retrieval for facts. https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch07.html
- Ovadia et al., Fine-Tuning or Retrieval? https://arxiv.org/abs/2312.05934
- Lewis et al., RAG. Parametric plus non-parametric memory; provenance. https://arxiv.org/abs/2005.11401
- MLflow Model Registry. Name, versions, lineage, tags, aliases. https://mlflow.org/docs/latest/ml/model-registry/
- Kubernetes Resource Quotas. Hard caps, including GPU resources. https://kubernetes.io/docs/concepts/policy/resource-quotas/
- Kubernetes GPU scheduling. https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/
- Carlini et al., extracting training data. https://arxiv.org/abs/2012.07805
- OWASP LLM02:2025. https://genai.owasp.org/llmrisk/llm02:2025-sensitive-information-disclosure/
- NIST AI 600-1. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf
- NIST AI RMF, as background on measuring a system before claiming it is fit. https://www.nist.gov/itl/ai-risk-management-framework
- SDAIA generative-AI guidance for government, public background. https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf
- NDMO Data Classification Policy, public background. https://sdaia.gov.sa/en/SDAIA/about/Documents/DataClassificationPolicy.pdf
- HIPAA minimum necessary, US teaching baseline. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html
- Course frameworks, Week 1 Day 2, and the artifact catalog.

Tomorrow the index has to cite an in-force document the asker may see. A published hours table remains a retrieval question after today's ruling is read. Today's residency note is the map that retrieval, like adaptation, still has to obey.
