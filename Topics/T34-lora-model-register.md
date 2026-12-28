# T34 — Model adaptation, LoRA, and the model register

This topic is about **when to change a model's behavior, and which artifact may be served**. The decision it trains is: prompt versus retrieval versus adapter, and the rule that only a registered approved hash may run.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Fine-tuning** changes a model's weights on curated examples. **PEFT** is parameter-efficient fine-tuning: add a small set of weights instead of changing every weight. **LoRA** is low-rank adaptation, the common PEFT method. **QLoRA** is a quantized fit used when the GPU quota is tight.

An **adapter** is that small added set of weights. A **model register** is the system of record for what may be served. An alias, a slide, or an unapproved hash is not that row.

**Full fine-tuning** updates the base matrices themselves. It is heavier to train, heavier to store, and harder to roll back. An FDE rarely needs it when a LoRA adapter can clear leftover form.

The decision: leave the weights alone, retrieve, or adapt; and refuse to serve anything the register does not approve.

What to do. Measure the prompt baseline. Name the leftover failure as fact or form. If leftover form remains, consider an adapter inside quota, price, and residency. Register the artifact. Serve only an approved hash. Keep the prompt baseline as the rival.

What to refuse. Refuse a fine-tune offered as a store of hours, catalogs, circulars, or live status. Refuse an adapter proposed before the prompt was scored. Refuse a public fine-tune of private data when residency forbids it. Refuse serving "the latest notebook."

What evidence would change the decision. A repaired prompt that later clears the form gate. A leftover form failure that remains on the held-out slice. A signed ruling that closes an external training path. A quota that cannot hold the fit. An adapter that beats the prompt on form and still loses an earlier required skill.

What a weak engineer does instead. The weak engineer trains on the client's letters to "teach the model the catalog," serves the last checkpoint from a laptop, and never writes the hash.

## 2. Why an FDE needs it

Clients ask to "train it on our data" when the real failure is a missing circular or a bad prompt. Adaptation is for leftover form or behavior after a prompt baseline. It is not the default for missing facts. Serving an unregistered artifact is an operations and safety failure.

Week 3 of this program returns to the split under a signed constraint, a model register, a GPU quota, and a price cap. The professional idea stays the same as [T31](T31-prompt-retrieve-adapt.md). Serving identity becomes a hash the probe can read.

Public practice agrees on the split. Hu and colleagues, 2021, introduced LoRA as a way to adapt a frozen base with a small number of trainable weights. https://arxiv.org/abs/2106.09685 Dettmers and colleagues, 2023, introduced QLoRA so a useful fit can stay inside a smaller GPU memory budget. https://arxiv.org/abs/2305.14314 Chip Huyen's *AI Engineering* treats retrieval as the fact path and fine-tuning as the form path. Those papers leave the client's evaluation set in place.

An FDE also has to leave artifacts. A later reader needs the leftover-failure class, the prompt baseline, the register row, the refused public fine-tune, and the rollback hash.

## 3. Learning objectives

After this topic, the reader can:

- Separate prompt, retrieval, and adaptation.
- Explain LoRA and QLoRA without running a training lecture.
- Name rank, target modules, merge identity, and quota as gates.
- Use a register, quota, price, and residency as gates.
- Refuse an unapproved hash.
- Keep the prompt baseline as the rival the adapter must beat.
- Write a residency and register note a later reader can apply.

## 4. Prerequisites

[T31 Prompt versus retrieval versus adaptation](T31-prompt-retrieve-adapt.md), [T29 LLM fundamentals](T29-llm-fundamentals.md), [T43 Hybrid environments](T43-hybrid-environments.md).

Useful neighbors: [T16](T16-baselines-measurement.md) for the baseline, [T23](T23-annotation-labels.md) for labels under the guideline in force, [T24](T24-synthetic-data.md) for synthetic training rows, [T45](T45-llm-evaluation.md) for the held-out slice, [T51](T51-cost-capacity.md) for price and quota, and [T66](T66-model-serving.md) for serving the registered hash.

Course words keep the course meanings. A **baseline** is the simple score a heavier method has to beat. A **zone** is a place a system can run. A **stage gate** is a required approval. Changing facts stay retrievable. Adaptation is leftover form or behavior after a prompt baseline.

## 5. Mental model

Facts that change stay retrievable. Form failures that remain after a prompt baseline may justify an adapter. The register names the base model, the adapter, the hash, the approval, and the zone. Serving reads the register. It does not read a notebook path.

Hold six objects.

The **base model** is the approved frozen weights, named by version and hash. An adapter is meaningless without the base it was fit on. Serving the adapter on a different base is a different artifact.

The **prompt baseline** is the scored prompt on the approved base, including schema, closed lists, and house examples. The adapter has to beat this rival on the same held-out slice.

The **adapter** is the small set of extra weights. In LoRA those weights are low-rank matrices attached to named modules of the base. Rank is how wide those matrices are. The adapter can be stored beside the base, or merged into a derived set of weights. Merge identity still has to be hashed and registered.

The **training set** is curated examples under the guideline in force. It is labeled, scanned, and kept in the allowed zone. It is not a dump of live letters. Carlini and colleagues showed that language models can emit verbatim training strings. https://arxiv.org/abs/2012.07805 Training text is therefore a copy with residency and memorization risk.

The **register row** is the system of record for serving: name, base, adapter hash, training data class, evaluation score, approver, zone, status, and rollback hash. Status values are ordinary: proposed, evaluated, approved, retired.

The **serving path** loads only the approved hash. The probe reports the hash. An incident reads the hash. Rollback serves the previous approved hash.

The mental model in one sentence: score the prompt, retrieve changing facts, adapt leftover form only inside the gates, and serve only the hash the register approved.

## 6. Decision rules

1. Measure the prompt baseline first.
2. If the failure is a missing or changed fact, retrieve.
3. If the failure is leftover form or behavior, consider an adapter.
4. Fit only inside quota, price, and residency.
5. Register the artifact. Serve only an approved hash.
6. Keep the prompt baseline as the rival the adapter must beat.
7. A public fine-tune of private data is closed when residency forbids it.
8. Repair the prompt before treating leftover form as an adapter job.
9. Pin the base hash. An adapter fit on one base is not approved on another.
10. Remeasure an earlier skill the served path still needs. Forgetting is a measured risk.
11. Scan training text for identifying fields and for facts that belong in retrieval.
12. Name the rollback hash before go-live.
13. A fit that cannot be registered is not a deployment.
14. Write what would change the choice: a prompt that later clears the gate, a quota change, or a ruling that opens or closes a zone.

## 7. Foundations at working depth

### 7.1 What LoRA changes

A linear layer in a transformer is a large matrix. Full fine-tuning updates every entry. LoRA freezes that matrix and adds a low-rank update: two smaller matrices whose product has the same shape as the original layer, with a chosen **rank** much smaller than the layer width. Hu and colleagues showed that this update can adapt large models while training a small fraction of the weights. The FDE does not need to derive the factorization. The FDE needs to know that rank, the modules that receive adapters, and the base hash are design choices that belong in the register.

**Target modules** are the layers that receive the low-rank update. Common choices include attention projections. A wider target set trains more weights and can fit more form. It also spends more quota. The choice is measured on the held-out slice, not copied from a blog default.

**Alpha** is a scaling factor on the adapter update. It is a training hyperparameter. It belongs in the training record. It does not belong in a client slide as a quality claim.

**Merge** folds the adapter into a derived copy of the base. An unmerged serve keeps the base and the adapter as two objects the runtime combines. Either path can be valid. Both paths need a hash of what actually runs. A merged file whose hash was never registered is an unapproved artifact.

LoRA adapters are small enough to store many of them. That convenience is also a risk: a laptop can accumulate unregistered adapters. The register, not the folder, decides what may serve.

### 7.2 QLoRA and quota

QLoRA quantizes the frozen base so the fit can stay inside a small GPU quota. Dettmers and colleagues used 4-bit quantization of the base, with the adapter trained in a higher precision. The FDE does not need to implement the quantizer. The FDE needs to know that quantization is a memory gate, that the quantized fit is still an artifact that must be evaluated, and that a quota miss is a closed path until capacity changes.

Quota has three ordinary parts: GPU memory for the fit, GPU time against a shared pool, and a price cap. A fit that would starve the live desk is a capacity decision. [T51](T51-cost-capacity.md) and [T66](T66-model-serving.md) carry pool sharing. Chat keeps a reserve when a training job runs.

A QLoRA fit that clears the quota and misses the form gate is still a failed adapter. Memory success is not quality success.

The choice between LoRA and QLoRA is a capacity choice first. If the approved base already fits the quota in the precision the client serves, LoRA is the simpler fit: fewer moving parts, one less quantization step to evaluate. If the base does not fit, QLoRA is the candidate that can keep the job on the allowed hardware. Either fit still has to beat the prompt baseline. A team that chooses QLoRA because a blog called it modern, while the base already fits, has added a quantization variable without a gate that required it.

Serving precision can differ from training precision. The evaluation that approves the hash runs on the serving path the desk will actually call. A fit scored on a training notebook and then served through a different runtime is an unfinished comparison.

### 7.3 Prompt, retrieval, and adaptation as three repairs

[T31](T31-prompt-retrieve-adapt.md) already named the leftover-failure classes. This topic applies them at serving depth.

A missing circular is a fact failure. Retrieval repairs it. An adapter trained on last season's letters can memorize last season's hours and then write them fluently after the circular changed.

A default source type on a letter that already named the source is a form failure. Prompt repair is the first lever. An adapter is the second lever, only if the repaired prompt still fails the gate.

A live stock count is a tool call. An adapter cannot honestly own a live row.

A mixed leftover is split. Retrieval or a tool repairs the fact. The adapter remains a candidate only for the leftover form.

OpenAI's public accuracy guide warns against a linear story from prompt to retrieval to fine-tune. Diagnose first. Ovadia, Brief, Mishaeli, and Elisha found that retrieval outperformed unsupervised fine-tuning on the knowledge-intensive tasks they measured. https://arxiv.org/abs/2312.05934 Those figures belong to their tasks. They warn against baking changing facts into weights.

### 7.4 Training data, labels, and memorization

Training examples are labeled under the guideline in force. [T23](T23-annotation-labels.md). A guideline change can retire a training set. Synthetic rows, if used, are marked as synthetic and kept off the held-out slice. [T24](T24-synthetic-data.md).

The training set is scanned for identifying fields, secrets, and facts that change. A letter that contains a supplier identifier stays in the allowed zone. A public fine-tune of that letter is closed when residency forbids the public path.

Memorization is a serving risk. An adapter that emits a training string, a supplier identifier, or a house example verbatim has failed a privacy and a quality gate, even if the form score rose. Evaluation includes a memorization check on held-out prompts that should not reproduce training text.

Biderman and colleagues studied continued pretraining and found a trade between new-domain learning and forgetting of earlier skills. The FDE remasures an earlier skill the served path still needs: a refusal, a schema, a bilingual sentence, or a tool-call format. An adapter that writes the plant code form and then stops emitting valid JSON is an unfinished ship decision.

### 7.5 The model register

The register row should carry: name, base, hash, training data class, evaluation score, approver, zone, and status. Rollback means serving the previous approved hash, not "the last file on disk."

A fuller row, when the client can operate it, also carries: adapter rank and target modules, training-set identifier and guideline version, prompt-baseline score on the same slice, memorization check, latency on the serving hardware, price per completed task, expiry or review date, and the probe identity that will report the hash.

Status is a stage gate. Proposed means a fit exists. Evaluated means the held-out slice has been scored against the prompt baseline. Approved means a named person accepted the row. Retired means the hash must not serve. Serving reads approved rows only.

An alias such as "parts-lora-latest" is an operations convenience. The alias must resolve to an approved hash. A silent alias move is a release. [T48](T48-deployment-release.md).

The probe reports the hash the process actually loaded. A dashboard that shows the intended alias while the process loaded a notebook file is an incident waiting to be named. [T49](T49-observability.md) and [T52](T52-incidents-runbooks.md) carry the later machinery.

### 7.6 Serving, rollback, and the prompt that still runs

Serving loads the approved base and the approved adapter, or the approved merged hash. The prompt that was scored still runs, unless the evaluation showed that a different prompt plus the adapter is the approved pair. Changing the prompt after approval is a change. Changing the adapter after approval is a change.

Rollback is a register act. The previous approved hash is named before go-live. A rollback that "finds yesterday's file" is not a rollback.

If the adapter is served in a private zone, the training job, the checkpoints, the logs, and the evaluation dumps stay in that zone. A public notebook that held private letters is a residency incident even if the served adapter later moved.

### 7.7 Cost, latency, and ownership

An adapter adds training, evaluation, registration, and a serving object the client must operate. A prompt that already clears the gate creates none of those objects. Retrieval adds a lookup. The heavier path ships only if it beats the baseline on the same split and still meets cost, latency, privacy, and ownership gates.

A person-owned decision stays blocked even when a local adapter is cheap. In a health setting, a clinician assigns urgency. The assistant does not triage. These notes give no care protocol.

### 7.8 What this topic leaves to neighbors

This topic does not teach a training script, a lab command, or a vendor console click-path. It teaches the decision, the gates, and the register. Hugging Face PEFT documentation is public literacy for engineers who will later run a fit. The client's quota, ruling, and register remain the gates.

### 7.9 Evaluation that can approve a hash

The held-out slice is named before the fit. It is not rebuilt after the adapter scores. The metric is named before the fit: house-code match, schema validity, refusal match, or the client's equivalent. The prompt baseline and the adapter are scored on that same slice, with the same base, the same sampling setting, and the same later checks.

A gain on form is necessary and insufficient. The approval packet also carries: schema validity, refusal behavior, memorization, latency, zone, and the earlier skill the path still needs. [T45](T45-llm-evaluation.md) carries slice design. This topic needs the register consequence: a hash is approved against a named packet, not against a feeling that the notebook looked better.

If the slice is small, report the counts. A move from 27 of 40 to 36 of 40 is readable. A percentage with no denominator is a claim. Wilson intervals and other small-slice cautions belong to T45. The register still records the raw counts.

### 7.10 Full fine-tuning, preference methods, and other later names

Full fine-tuning remains a later candidate when PEFT cannot clear leftover form and the quota, price, and residency gates still allow a heavier train. It produces a new base hash. Rollback then serves the previous approved base, not an adapter beside an unchanged base.

Preference methods such as DPO appear in public literacy as ways to fit a model toward chosen and rejected drafts. In this library they are form tools, and only after a prompt baseline. A house preference edit does not store a circular. [T26](T26-approach-families.md) still comes first. This topic does not turn those names into a training lecture.

## 8. Worked example on a parallel case

A factory spare-parts desk at the invented Qamar Foundry wants part codes written in the plant's house style. The figures below are invented teaching figures for this parallel case. Worker names and badge numbers stay out of prompts.

The prompt baseline already extracts the code from public catalog text. On an invented held-out slice of 40 public catalog lines, the repaired prompt writes the house code form on 27 lines. Thirteen lines still write "bearing 12" instead of the plant code form `BRG-0012`. The catalog text already named the part. That leftover is form.

Hours and stock stay on retrieval and tools. East-mill hours live in this morning's circular. Live stock lives in the stores system. A named supervisor owns the jump-the-queue call. Those jobs are not adapter jobs.

The FDE considers a LoRA adapter on the local small model, inside the GPU quota and the price cap. The public cloud fine-tune is closed because the sample letters contain supplier identifiers. The training set is 120 public catalog lines labeled under the guideline in force, scanned, and stored in the private zone. Rank and target modules are recorded. The fit stays inside the quota. Chat keeps its reserve.

The adapter is scored on the same 40-line slice. It writes the house form on 36 lines. The prompt baseline wrote 27. The adapter beats the rival on form. A memorization check finds no verbatim supplier identifier. A schema check finds that JSON validity held. Latency on the local hardware stays inside the desk budget.

The adapter is registered only after it beats the prompt baseline on the held-out slice and the hash is approved. The register row names: base hash of the local small model, adapter hash, training-set identifier, data class public-catalog, prompt score 27 of 40, adapter score 36 of 40, approver the maintenance systems owner, zone private, status approved, rollback hash the prompt-only serve of the same base.

The serving path refuses any other hash. A notebook checkpoint named `lora-final-v3` is not served. The probe reports the approved adapter hash. An incident runbook says: if form regresses, serve the rollback hash, which is the prompt-only path.

A later circular changes East-mill hours. The adapter is not retrained. Retrieval cites the new circular. A later request to "train the catalog into the model" is refused: catalog substitutes remain a retrieval job.

If the adapter had scored 28 of 40, the FDE would have kept the prompt baseline. A one-line gain that spends quota, price, and a new serving object is not a ship. If the adapter had scored 36 of 40 and emitted a training identifier, the ship would still wait.

### 8.1 Walk one closed path and one serving refusal

A vendor offers to fine-tune Qamar's sample letters in a public region, quoting a higher public-benchmark score. The letters contain supplier identifiers. The residency ruling keeps identifying text in the private zone. The public fine-tune is closed. The vendor's score is a claim about that benchmark. Qamar's gate is the 40-line house-form slice on the local base.

After approval, a contractor copies `lora-final-v3` onto the serving host "so the desk can try it tonight." The serving path reads the register, finds no approved row for that file's hash, and refuses to load it. The desk continues on the approved hash. The incident log records the refused load. The contractor's file may be evaluated later. Evaluation is not serving.

### 8.2 What the night shift can do without the engineer

The night shift can read the register row, confirm the probe hash, and roll back to the prompt-only hash if house form regresses. They do not retrain. They do not paste a new circular into the adapter. They retrieve the circular. The residency and register note is the leave-behind that makes that night possible.

## 9. Judgment under client constraints

A vendor may offer to fine-tune on the client's data in a public region. Residency can close that path even if the score would rise. A team may want to serve "the latest notebook." The register wins.

A data scientist may want to skip the prompt baseline because "LoRA is this week's method." The engineer still scores the baseline. If the first prompt was thin, the engineer repairs the prompt before treating leftover form as an adapter job.

Finance may want the cheapest path. The engineer prices training, evaluation, and serving, and compares them with a prompt that might still be repaired. A public fine-tune that is cheap and closed by residency is not a candidate.

A security reviewer asks where the sample letters went. The engineer walks training store, checkpoints, logs, evaluation dumps, and any vendor telemetry. A deletion promise is a claim. The zone map is the fact.

Operations may want hours inside the adapter so the desk has "one model." The engineer explains the change clock. A circular can replace hours without a training cycle.

If the GPU quota cannot hold the fit, the path stays on the prompt baseline, or waits for capacity. An unregistered CPU experiment that "almost worked" is not a serve.

If a leader wants the adapter to decide a person-owned urgency call, the engineer keeps the handoff.

Evidence that would change the Qamar choice includes a repaired prompt that later writes 36 of 40 without an adapter, a quota increase that opens a larger fit, a classification change that makes the catalog lines identifying, and a memorization miss on the current adapter.

## 10. Where this appears in an FDE engagement

Approach day names fine-tuning as a later family. Adaptation day applies the ruling. Serving day loads only the registered hash. Incident day reads the hash from the probe.

On arrival, listen for "train it on our data," "the notebook is the model," and "fine-tune so it knows the catalog." The matching requests are the leftover-failure class, the prompt baseline, the zone ruling, the quota, and the register.

In the thin slice, serve the prompt baseline. In hardening, add a register even if no adapter exists yet: the base hash still needs a row. In handover, leave the residency and register note so a client engineer can refuse an unapproved hash after you leave.

The rehearsal course uses this idea on adaptation day and again when adapters are served under quota. This topic does not answer the rehearsal.

## 11. Failure modes

- Fine-tuning to teach facts that belong in retrieval.
- Serving an unregistered hash.
- Ignoring quota and price.
- Sending private samples to a public fine-tune.
- No prompt baseline.
- Skipping prompt repair, then blaming leftover form on the weights.
- Fitting an adapter on one base and serving it on another.
- Merging an adapter and serving the merged file without a new hash.
- Moving an alias without a release record.
- Training on letters that still contain identifying fields, then storing checkpoints in a public notebook.
- Shipping an adapter that beats form and emits a training string.
- Shipping an adapter that beats form and forgets the schema or the refusal.
- Retraining the adapter when a circular changed, instead of retrieving the circular.
- Rolling back to "the last file on disk."
- Letting a training job starve the live desk.
- Treating a vendor score on a public benchmark as the client's held-out slice.
- Leaving the register empty because "we only have a base model." The base hash still needs a row.
- Choosing QLoRA while the base already fits, then failing to evaluate the quantized serve path.
- Scoring the adapter on a rebuilt slice that the prompt never faced.
- Approving a hash from a training-notebook score that the serving runtime never reproduced.
- Treating a public-benchmark gain as a reason to open a closed residency path.
- Letting a contractor load an unevaluated checkpoint "for tonight."
- Changing the prompt after the adapter was approved, without a new evaluation packet.
- Using full fine-tuning as a first repair for leftover form a LoRA fit has not yet been asked to clear.

A weak engineer serves a laptop checkpoint. A stronger engineer shows the prompt baseline, the leftover class, the gates, the register row, and the rollback hash.

## 12. Field checklist

- Prompt baseline scored.
- Prompt repaired before adaptation was considered.
- Failure class named: fact or form.
- Changing facts remain on retrieval or a tool.
- Quota, price, residency checked.
- Training set labeled, scanned, and zoned.
- Base hash pinned.
- Adapter score beats the prompt baseline on the same slice.
- Memorization and earlier-skill checks ran.
- Register row approved.
- Serving pinned to the hash.
- Probe reports the hash.
- Rollback hash named.
- Chat reserve kept if a fit shares the pool.
- Evaluation packet named before the fit: slice, metric, schema, refusal, memorization, latency.
- Serving runtime matches the runtime that scored the hash.
- Alias, if used, resolves to an approved hash and moves only as a release.

## 13. Artifact or evidence

A **residency and register note**: what may be adapted, where, which hash may be served, and which path is closed.

The note should also carry: leftover-failure class, prompt-baseline score, adapter score on the same slice, training data class, quota and price, approver, zone, rollback hash, and the evidence that would reopen the choice.

A later reader should be able to refuse an unapproved hash and to explain why hours stayed on retrieval.

The note is short enough to operate. It is specific enough that a night shift can confirm the probe hash, refuse a notebook file, and retrieve a new circular without retraining. If the note cannot answer those three acts, the note is unfinished.

## 14. Course lookup

Week 3 Day 02. Returns on Week 4 Day 03 when adapters are served under quota.

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not contain lab commands or rehearsal answers.

## 15. Review, transfer, and further reading

1. When is an adapter the wrong tool?
2. What does the register own?
3. Why must the prompt baseline remain?
4. What does rank mean as a gate, without deriving the paper?
5. Why can QLoRA clear a quota and still fail the form gate?
6. Why is a merged adapter file still a hash that must be registered?
7. What does rollback serve?

Transfer: name one "train it on our data" request. Classify the failure as fact or form.

Further reading: Hu et al., LoRA, 2021; Dettmers et al., QLoRA, 2023; Chip Huyen, *AI Engineering*; Ovadia et al., Fine-tuning or retrieval, 2023; Carlini et al., Extracting training data from large language models, 2021; OpenAI, Optimizing LLM accuracy; Hugging Face PEFT documentation as literacy.

## 16. Instructor slide spine

1. Prompt, retrieve, adapt.
2. Facts stay retrievable.
3. LoRA: frozen base, low-rank update, rank as a gate.
4. QLoRA: quantized fit inside a quota.
5. Register is the system of record.
6. Only an approved hash is served.
7. Factory desk: style adapter; hours stay on retrieval.
8. Residency can close a public fine-tune.
9. Rollback serves the previous approved hash.
10. Artifact: register and residency note.
11. Course lookup: adaptation day, then serving under quota.
12. Transfer: one "train it on our data" request, fact or form.
