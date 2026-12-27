# Week 3, Day 02 expert companion — Adapt form, retrieve facts, keep the ruling

Read this companion after the morning chapter, or after you finish the chapter. It holds the remaining 2024–2026 mechanisms, the primary sources, and the self-paced defense. It does not solve the simulation. It does not print a register hash, a GPU count, a price, a score, a gold label, a held-out label, or a routing answer for Al-Waha.

The morning chapter already taught the day's decision: score a repaired prompt, diagnose leftover failures as form, fact, mixed, or illegal, retrieve facts that change, adapt leftover form on a registered private-zone adapter, and refuse any path the ruling, the register, the quota, or the price cap has closed. This companion stays on Amana Mutual for worked texture. Al-Waha remains questions.

## 1. Prompt repair as the first form lever

Prompt engineering is the first form lever because it changes the call without changing weights, without creating a new register row, and without spending the GPU quota. OpenAI's prompt guide asks for clear instructions, a named output shape, and a few examples of the desired answer. OpenAI's accuracy guide places that work at the start of the matrix: write a prompt, run it on representative examples, inspect why examples failed, then pull a lever. https://developers.openai.com/api/docs/guides/prompt-engineering and https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy

A repaired prompt on a letter task has four ordinary parts. The instruction names the job: extract the named fields, and return only those fields. The schema names each field and the closed list of legal values, so a source type cannot silently become a default. The examples show house form: a photograph, a portal upload, and a broker note, each with the sub-type the text already contains. The refusal line keeps emergency wording as a handoff, and keeps identifying fields off any public path. The weights stay as they were.

Score the repaired prompt on the same slice the adapter will later face. If leftover form remains, the adapter is a candidate. If the repaired prompt already fills the form fields, adaptation is unnecessary weight. A thin prompt that was scored once, then abandoned, has not used the first form lever. Weak work blames leftover form on the weights before the schema, the closed list, and the house examples were written.

Prompt repair is a weak store of changing facts. Pasting this morning's hours into the prompt works only while someone remembers to paste the next circular. Retrieval is the fact lever. Prompt repair is the form lever that comes before an adapter.

Few-shot examples are still prompt engineering. After OpenAI retired self-serve fine-tuning on 15 December 2026, the public model-optimization page told teams that still held training data to try few-shot prompting, including the preferred response from a preference pair. That advice is a prompt repair. It is not a trainer. https://developers.openai.com/api/docs/guides/model-optimization

On Amana Mutual, the team writes the closed list of source types, names the sub-type field, and shows three house examples. The repaired prompt stays local. Identifying fields stay off the external model. The prompt is scored and left unserved. Leftover form on letters, if it remains, is then an adapter candidate.

Change one prompt element at a time. A schema change, a closed-list change, and an example change are three experiments. Scoring them together hides which repair moved the leftover. OpenAI's prompt guide asks the engineer to test changes systematically against the same examples. The repaired prompt that will be the baseline is the last scored version, not the first thin draft.

## 2. Leftover-failure workbook

After the prompt is scored, sort every leftover into one of four classes. Change one thing. Remeasure on the same held-out slice. The frameworks page already named that loop. This workbook makes the four classes operational.

**Form.** The fact sat in the letter or the message. The shape was wrong. Typical leftovers: a default source type, a blank named sub-type, one collapsed intent, a house shorthand left unexpanded, a clause identifier dropped while rewriting. First repair: prompt engineering. Second repair, if the repaired prompt still fails the gate: an adapter. Huyen calls these behavior-based failures. OpenAI calls them model-optimization cases.

**Fact.** The answer lives in a table or circular the call never retrieved, or the retrieved table is stale. Typical leftovers: hours that disagree with this morning's circular, a document checklist from last season, a live claim status invented by the model. Repair: retrieval or a tool. Adapting weights cannot honestly repair a missing lookup. Huyen calls these information-based failures. OpenAI calls them context-optimization cases.

**Mixed.** One item carries both a form miss and a fact miss, or the model received the right span and still filled the wrong form. Typical leftover: a letter that names a photograph, receives a default source type, and also carries an hours sentence that disagrees with the circular. Split the leftover. Repair the fact on the retrieval clock. Repair the form on the prompt, then the adapter if the prompt still fails. One lever cannot honestly close a mixed leftover. OpenAI's retrieval discussion already named the right-span, wrong-form case. A wrong span asks for retrieval work. A right span with the wrong source type asks for prompt repair or an adapter.

**Illegal.** The path would send identifying fields to the external model, serve an unapproved hash, or grade urgency. Repair: refusal. A better prompt that still leaks has not repaired an illegal call. Emergency wording still hands off to a human. The assistant does not grade urgency.

Walk four Amana items as a workbook, without scores.

1. A letter names a phone photograph and a named sub-type. The prompt returns a default source type and a blank sub-type. Class: form. Repair: prompt, then adapter if needed.
2. A portal message asks whether a claim is still open. The prompt writes a fluent status. Class: fact, and the family is a tool. Repair: call the system of record.
3. A letter names a photograph, and the same call also answers branch hours from last year's letters. Class: mixed. Repair: retrieval for hours; prompt or adapter for source type.
4. A claimant asks for hours and includes a name and a phone. Class: illegal if that payload would travel to the external model. Repair: refuse the identifying fields on that path. Hours may still be retrieved on the private path.

Two traps sit beside the four classes. A prompt that already fills the form fields makes adaptation unnecessary weight. Extra retrieved examples on a form task the model has already learned can add noise. OpenAI's form-like correction example found that adding retrieval after fine-tuning lowered accuracy. Use the lever the failure names. Stack the levers when both failures remain.

A scored slice has identifiers the evaluation can join. A domain line used for training is training text. Reporting a training-text match as an evaluation is a claim about the training set.

## 3. SFT, DPO, and ORPO

Three training objectives appear in public fine-tuning literature. This morning does not run any of them. The lab selects a registered adapter row. Literacy still matters, because a vendor or a data scientist will use the names.

**Supervised fine-tuning, or SFT,** trains on labeled input-output pairs. The loss raises the likelihood of the desired completion. SFT is the usual way to teach leftover form: a source type, an intent label, a house phrasing. The training set has to follow the guideline in force, stay in the allowed zone, and be scanned before use. OpenAI's archived self-serve workflow described SFT as examples of correct responses, useful for classification, format, and instruction-following failures. That hosted path is now closed for new jobs. The method remains. https://developers.openai.com/api/docs/guides/supervised-fine-tuning

**Direct preference optimization, or DPO,** trains on chosen-versus-rejected pairs. Rafailov and colleagues showed that the usual reinforcement-learning-from-human-feedback objective can be rewritten as a classification loss on those pairs, using a frozen reference model so the update stays close to that reference. DPO does not fit a separate reward model. It still needs a reference snapshot, usually the SFT model. A preference pair that contains a claimant name is identifying text and stays in the private zone. https://arxiv.org/abs/2305.18290

**Odds-ratio preference optimization, or ORPO,** folds a supervised term and an odds-ratio preference term into one stage. Hong and colleagues argued that SFT raises the likelihood of desired tokens and can also raise the likelihood of disfavored styles, so a mild penalty on the rejected style can sit beside the supervised loss. ORPO does not keep a separate reference model. The public pages are https://arxiv.org/abs/2403.07691 and https://aclanthology.org/2024.emnlp-main.626/.

The three objectives answer different data shapes. SFT wants a labeled completion. DPO and ORPO want a preferred and a rejected completion. A house preference edit is form. It is not, by itself, a DPO job. A later trainer, if the ruling and the quota ever allowed one, would still have to name the objective, the base, the zone, and the register row. Preference pairs that contain a name, a phone, or claims text stay in the private zone. A rejected draft is still a copy. This morning serves a registered adapter. It does not stand up SFT, DPO, or ORPO.

SFT can also be the first stage before DPO. ORPO's claim is that the supervised term and the preference term can share one stage. Neither claim changes today's serving rule. A preference-tuned checkpoint is a new artifact. It needs a named base, a zone, and an approved register row before it can be served.

OpenAI's public documentation records that the self-serve fine-tuning API and the Fine-tuning tab in the dashboard shut down on 15 December 2026, ahead of an earlier January 2027 cutoff. Existing fine-tuned models may still serve until their base models shut down. New self-serve jobs are closed. Job history through that API is no longer available. The accuracy matrix still stands. This engagement's allowed path was never a vendor cloud-tune. https://developers.openai.com/api/docs/deprecations

## 4. LoRA variants as literacy

The course adapter on this day is LoRA: a frozen base plus a low-rank update. Public PEFT practice now names several variants. They are literacy for reading a config, a paper, or a vendor slide. They are not a menu the lab asks you to train.

**rsLoRA** replaces \(\alpha / r\) scaling with \(\alpha / \sqrt{r}\), so a higher rank is not silently damped. PEFT exposes this as `use_rslora`. A rank change without a scale reading remains an uncontrolled training change. Kalajdzievski, 2023, is the usual citation. https://huggingface.co/docs/peft/package_reference/lora

**DoRA**, weight-decomposed LoRA, splits a weight into magnitude and direction. LoRA handles the direction. A separate vector handles the magnitude. Liu and colleagues reported gains at low rank, at a higher training cost. PEFT notes that DoRA currently supports linear and Conv2D layers, and that disabling adapters does not currently work with DoRA. A DoRA artifact is a different artifact from a plain LoRA artifact. https://huggingface.co/papers/2402.09353

**AdaLoRA** allocates rank by layer, pruning less important ranks so the budget moves toward layers that need it. Zhang and colleagues, 2023. A fixed rank on every targeted matrix is the LoRA default. AdaLoRA is a different capacity choice.

**LoRA+** uses a larger learning rate for matrix \(B\) than for matrix \(A\). Hayou and colleagues reported faster convergence. The served artifact is still a LoRA pair. The optimizer recipe changed.

**VeRA** freezes shared random \(A\) and \(B\) matrices and trains small scaling vectors. The adapter file shrinks. The forward pass still uses the frozen projections. VeRA is a serving-size idea, not a reason to skip the register.

**PiSSA** initializes the adapter from the principal singular components of the base weight and freezes the residual. PEFT documents that PiSSA cannot be applied directly to quantized weights in the ordinary path, and that saving only the adapter is not enough after some quantized PiSSA paths, because the base weights were modified. A PiSSA run that changed the base has created a new base identity. https://huggingface.co/docs/peft/developer_guides/quantization

**LoftQ** initializes the adapter to absorb quantization error. PEFT recommends targeting as many linear layers as possible when LoftQ is used, which again points at all-linear targets.

The professional habit is to read the config. Rank, alpha, scale rule, target modules, DoRA flag, and initialization all travel with the artifact. An adapter trained with a different variant is a different adapter, even if the rank number looks the same. The register still decides which object may be served. This morning does not choose among these variants. It reads the registered row.

## 5. All-linear practice

Hu and colleagues often adapted the query and value projections. That default survived in many tutorials. Later public work moved the quality baseline.

QLoRA, in 2023, reported that query-and-value adapters missed 16-bit fine-tuning quality, and that adapting all linear layers closed that gap. PEFT therefore documents `target_modules="all-linear"` as the QLoRA-style setting, because linear-layer names differ by architecture. When the string `all-linear` is passed, PEFT selects linear and Conv1D modules and, on a pretrained model, leaves the output layer out. https://huggingface.co/docs/peft/developer_guides/lora

Biderman and colleagues, in 2024, compared LoRA with full fine-tuning on programming and mathematics. Attention-only LoRA lagged adapters that also touched the MLP layers. Thinking Machines Lab's 2025 note *LoRA Without Regret* reported the same direction on the models they measured: applying LoRA to all layers, and especially to the MLP, beat attention-only placement. They also reported that adding attention adapters on top of MLP adapters bought little extra on those runs. https://arxiv.org/abs/2405.09673 and https://thinkingmachines.ai/blog/lora/

All-linear practice is a serving-identity fact as well as a quality practice. Rank is width. Target modules are breadth. An all-linear adapter spends more adapter memory than a query-value adapter. The quota still binds. The register still records which matrices were touched. Two adapters with the same rank and different target modules are different artifacts. A tutorial that prints a rank and a query-value default has named neither the client's quota nor the registered row.

On a decoder-only model, the ordinary all-linear set includes the attention projections and the MLP projections. Embedding tables and the language-model head are a separate choice. If new tokens were added, those tables are usually saved in full. The professional check is to read the trainable count from the artifact. A count that is far below the expected all-linear count usually means a module name did not match.

This morning selects a registered row. If that row records all-linear targets, the served object is an all-linear adapter. If it records a narrower set, the served object is that narrower adapter. The lecture does not name the client's target modules.

## 6. Merge identity

Merge is a serving choice and an identity choice. Because the LoRA update is linear, \(BA\) can be added into \(W_0\). Hu and colleagues presented that merge as the reason LoRA can serve with the same inference path as the frozen base.

PEFT exposes four operations that change the served object.

`merge_adapter` folds the update into the base and keeps a copy of the adapter weights so a later unmerge is possible. After the merge, the forward pass uses the merged weights. PEFT currently warns that if only some active adapters are merged, the remaining active adapters are silently not applied.

`unmerge_adapter` subtracts the kept adapter weights and restores the separable pair.

`merge_and_unload` returns a standalone model with the adapter folded in and the PEFT modules removed. The returned model has the architecture of the base. It is a full-size artifact.

`disable_adapter` is a context manager that runs the base without merging. `unload` removes the adapter modules without merging and returns the base.

https://huggingface.co/docs/peft/package_reference/peft_model

Those operations create distinct serving identities. An unmerged adapter on a frozen base is one object. A merged full-size checkpoint is a second object. The base with the adapter disabled is a third object. A probe that reports the adapter hash while the process is serving a merged checkpoint has named the wrong object. A register row must say which object is approved.

Quantized merge is a fourth numerical fact. For quantization methods that support merge, `merge_adapter` dequantizes the base weight, adds the adapter weights, and quantizes the result again. `unmerge_adapter` does the same in reverse, so it does not restore the original quantized weights. Repeated merge and unmerge cycles can accumulate rounding error. Recovery of the original quantized weights requires reloading the base. PEFT's quantization guide therefore recommends `disable_adapter` when the job needs to switch between base and adapter on a quantized model. Some formats refuse merge: GPTQ merge can raise an error; AQLM adapters are saved separately because merging into AQLM weights is not possible; INC and Transformer Engine paths currently refuse merge. https://huggingface.co/docs/peft/developer_guides/quantization

On Amana Mutual, operations may later ask to merge "so serving is simpler." The engineer asks which object the register approved. A merged checkpoint needs its own register identity. Disabling the adapter would serve the base, which is a different object from the approved adapter row. On a quantized base, unmerge is not a return to the original bits.

## 7. Forgetting as a measured risk

Forgetting is the loss of an earlier skill after adaptation. A form win that silently drops a required earlier behavior is an unfinished ship decision.

Biderman and colleagues compared LoRA with full fine-tuning on programming and mathematics, in instruction-tuning and continued-pretraining regimes. In their standard low-rank settings, LoRA learned less of the new domain and forgot less of the base model's earlier skills. Rank controlled that trade: higher rank learned more and forgot more. LoRA mitigated forgetting more than weight decay or dropout on the tasks they measured. Full fine-tuning learned perturbations whose rank was far above typical LoRA ranks. Those are paper findings. They do not license a slogan that LoRA cannot forget. https://arxiv.org/abs/2405.09673

The PEFT overview already asks the engineer to measure whether earlier knowledge survived. The operational check is narrow. Name an earlier skill the served path still needs. Score that skill on a slice the adapter did not train on. Compare the adapted model with the named base, including with the adapter disabled if the serving stack allows that comparison. If the earlier skill fell below the gate the desk still needs, the adapter stays unshipped, or the rank and the data are revisited inside the quota.

Forgetting is also a rank fact. A wider adapter that clears the form gate and drops an earlier required skill has spent capacity in the wrong place. The professional choice remains the smallest rank that clears the measured gate inside the quota, with the earlier skill remeasured.

On Amana Mutual, the desk still needs an earlier skill the small local base already had, such as refusing to invent a claim status. After the adapter is scored on letters and messages, the team remeasures that earlier skill. A form improvement that lost the earlier skill is not a ship.

`disable_adapter` is the honest comparison when the serving stack allows it. Run the named base with the adapter disabled, then run the adapter-on-base, on the earlier-skill slice. If the disabled run keeps the earlier skill and the adapted run loses it, the leftover is forgetting, not a missing fact. A merged checkpoint makes that comparison harder, because the base is no longer sitting beside the adapter. That is another reason merge is an identity choice.

## 8. Memorization, defensive only

Memorization is the emission of training text, including identifiers, after adaptation. Carlini and colleagues showed that language models can emit verbatim training strings, including names and phone numbers, even when a string appeared rarely. NIST AI 600-1 treats memorization and leakage as privacy risks to measure. OWASP LLM02:2025 treats sensitive-information disclosure as a measurable application risk. https://arxiv.org/abs/2012.07805, https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf, and https://genai.owasp.org/llmrisk/llm02:2025-sensitive-information-disclosure/

This companion teaches the defensive duty. It does not teach extraction methods, prompt attacks, or recovery procedures.

The defensive controls are ordinary. Scan training text before it is used. Keep identifying letters in the allowed zone. Follow the guideline in force. Treat adapter weights, checkpoints, and any merged model as copies of the training text. Name those copies on the residency note. Deleting the training folder and leaving the adapter is unfinished deletion. Week 4 will return to deletion across stores.

A high rank can memorize more. An adapter trained on last year's letters can memorize last year's hours. Fluency after a circular is then a stale copy. Retrieval cites the current table.

A defensive measurement, when the privacy office asks for one, is a check that served outputs on allowed prompts do not emit scanned identifiers from the training set. The check is a disclosure test. It is not a license to reconstruct training strings. If an identifier appears, the incident is a residency incident. The adapter is a copy. The zone map still applies.

On Amana Mutual, an adapter trained on identifying letters inherits their zone. A vendor deletion promise does not change that fact. Copies in vendor telemetry, logs, and checkpoints would still sit in a closed zone.

## 9. Multi-adapter serving

One frozen base can carry many small adapters. That is one of LoRA's serving gifts. The register still decides which objects may be loaded.

Merged serving makes mixed-adapter batching harder, because each task wants a different merged matrix. A merged extraction model and a merged intent model are two full-size copies. Unmerged serving keeps switching cheaper and may cost a little latency.

Public systems made unmerged multi-adapter serving practical. Punica, at MLSys 2024, kept one copy of the backbone on a GPU and batched LoRA computation across adapters, so a cluster could serve many LoRA models without a full weight copy per task. S-LoRA stored adapters in main memory, fetched the adapters needed by the current batch, and used unified paging for adapter weights and key-value cache. vLLM later exposed multi-LoRA serving so concurrent calls to different adapters can share a batch. Those papers report throughput figures from research setups. They are not client measurements. https://proceedings.mlsys.org/paper_files/paper/2024/file/054de805fcceb78a201f5e9d53c85908-Paper-Conference.pdf, https://arxiv.org/abs/2311.03285, and https://docs.vllm.ai/en/latest/features/lora.html

The engagement rule is stricter than the serving literature. An adapter that is technically loadable is not yet legal to serve. Each loaded adapter needs an approved register row, a matching base, a zone, and a named served object. An unregistered cloud-tune fixture stays unloaded. A request that names an adapter the process has not approved is refused.

Multi-adapter serving also spends the serving copy of the quota. The frozen base sits in memory. Each loaded adapter adds a smaller object. A merged copy adds a full-size object. Week 4 will treat chat and batch as a shared pool. Today the training-fit quota is the count that binds a rank choice. Borrowing serving GPUs to finish a fit spends a pool the later week will need.

On Amana Mutual, extraction and intent could later sit as two adapters on one approved base. Hours stay on retrieval. The router sends each task to its mechanism. A single adapted model that "knows the hours" has collapsed two clocks into one release.

Each loaded adapter still names its base. An extraction adapter trained on one local base cannot be swapped onto a different local base because the ranks match. The config names the base. The register names the base. Mixed-adapter batching does not relax that match. A request that asks for an adapter whose base is not the loaded base is a different model, even if the file still loads.

## 10. Quota beyond Kubernetes

A quota is a hard limit. Weak work treats it as a preference, a target, or a slide. Kubernetes ResourceQuota is one public analog: an extended resource such as `nvidia.com/gpu` cannot be overcommitted, and a pod that would exceed the namespace cap is rejected. https://kubernetes.io/docs/concepts/policy/resource-quotas/

The same hard limit appears on other stacks. A cloud account quota refuses a GPU instance launch that would exceed the region's allowance. AWS documents those account and region caps as service quotas. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html Slurm treats GPUs as generic resources. A job that asks for more GPUs than the partition can grant does not start. https://slurm.schedmd.com/gres.html NVIDIA Multi-Instance GPU partitions one physical GPU into isolated slices, each with its own memory and compute. A scheduler that only counts whole cards can miss that the job asked for a slice the node does not have. https://docs.nvidia.com/datacenter/tesla/mig-user-guide/ A bare-metal host with a cgroup or a device binding still has a count.

The lecture does not print the client's count. The quota file holds it. The professional check is the same on every stack: after rank, target modules, batch, sequence length, and quantization are chosen, does the fit stay inside the allowed count? A fit that misses the count is refused. Quality does not buy extra GPUs. A paper result that fitted a large model on one research GPU is a method. The client's quota is the constraint.

Memory still has five ordinary terms: the frozen base, the trainable adapter, gradients and optimizer state, activations, and the serving copy. Activations often dominate. A long letter in a batch can spike memory even when the adapter itself is small. All-linear targets spend more adapter memory than query-value targets. A merged 16-bit serving copy has a different footprint from an unmerged adapter on a quantized base. The quota conversation has to name which object will sit on the GPU at serve time.

On Amana Mutual, the team reads the quota from the finance file. A QLoRA-style fit is the candidate when a useful rank would otherwise miss the quota. The same refusal would apply if Amana's quota were enforced by a cloud account cap or a Slurm partition. This companion invents none of Amana's count.

## 11. Retrieval versus fine-tune

Huyen's *AI Engineering* states the split in book language: fine-tuning is for form; RAG is for facts. Information-based failures happen when outputs are factually wrong or outdated. Behavior-based failures happen when the model ignores format, style, or the task. Fine-tuning can worsen hallucinations if the data are poor. RAG and fine-tuning can combine. Summarize the book. Do not paste it. https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch07.html

OpenAI's matrix is the operational twin. Context optimization covers missing, stale, or proprietary knowledge. Model optimization covers inconsistent format, tone, or reasoning. Start with a prompt and an evaluation set. Diagnose. Pull the matching lever. The levers stack. They are not maturity stages.

Ovadia, Brief, Mishaeli, and Elisha compared unsupervised fine-tuning with retrieval for knowledge injection. Retrieval consistently outperformed fine-tuning on the knowledge-intensive tasks they measured, including knowledge the fine-tune had seen. That paper is evidence against baking hours into weights. It is not a ban on form adaptation. https://arxiv.org/abs/2312.05934

Lewis and colleagues introduced RAG as a generator plus a retriever over a non-parametric store, with provenance as a design goal. Hours need provenance. A generated sentence about hours has no circular a coordinator can open. Tomorrow owns citation mechanics: in force, audience, and version. Today the family decision is enough. https://arxiv.org/abs/2005.11401

Hours-like knowledge stays retrievable because it is published, scoped, dated, auditable, and cheap to change. A circular can replace hours without a training cycle. An adapter would need a new training set, a new register row, and a new evaluation. A temporary bake "until retrieval is ready" becomes the production store. Retrieval can start as a table lookup.

Form stays a prompt, then an adapter if leftover form remains. Source type, named sub-type, intent labels, house shorthand, and preferred phrasing are form. They are stable enough to learn from a labeled set under the guideline in force.

If both fail, split the leftover. Repair retrieval of the facts first when the facts are the harm. Then adapt leftover form. Extra retrieved examples on a form task can add noise. Use the lever the failure names.

On Amana Mutual, hours questions stay on retrieval. When Amana later publishes seasonal hours, operations updates the table. The next lookup cites the new hours. An adapter trained on last year's letters would still carry last year's hours until a new release replaced it.

## 12. Residency background

Residency is where a field is allowed to be stored and processed. The engagement has three places a system can run: hospital or on-premises data centers, the private cloud, and the public-cloud model. Identifying fields stay in the private zone. The external model is for content classed as public. Course laws stay fictional. Public pages below are background. They are not legal advice.

The identifying fields named for the note are the national identifier, the date of birth, the name, and the phone. Hours, when classed as public, may sit on the public side. A phone photograph of a letter is a source type, distinct from the phone field of a person.

Every copy counts. A training set, a domain line, a preference pair, a prompt log, a trace, an embedding of a letter, a cache, a backup, an adapter checkpoint, a merged model, and vendor telemetry can each hold a field. Sending claims text to an external fine-tune would place those copies in a zone the ruling closed. Retrieval of public hours can still leak if the question text carries a name and a phone to the external model. The router inspects the call, including the fields that travel with the task. This companion does not answer which Al-Waha calls would send identifying fields to the external model. The lab discovers that from the ruling, the catalog, and the router.

**Minimum necessary.** As a US teaching baseline, HIPAA's minimum-necessary standard asks a covered entity to limit use and disclosure of protected health information to what the purpose needs. An hours lookup can proceed without placing a national identifier on the external model. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html and https://www.ecfr.gov/current/title-45/section-164.502

**Saudi public background, clearly separated.** PDPL, administered with SDAIA, regulates processing of personal data and sets conditions for transfer outside the Kingdom. Transfer conditions are not the same thing as a blanket localization slogan. NDMO classification uses impact-based levels, including public and restricted classes. SDAIA's generative-AI guidance for government tells employees to keep generative tools on public-classified data. The signed ruling is the in-force constraint for this engagement. https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx, https://sdaia.gov.sa/en/SDAIA/about/Documents/DataClassificationPolicy.pdf, and https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf

**Sovereignty, residency, localization.** Sovereignty is about which law applies. Residency is about where data is stored or processed. Localization is a stricter stay-in-country rule for named datasets. Return to the course words: zone and residency.

A residency note lists fields, zones, and copies. A public hours table is not a reason to treat a co-submitted name as public. Yesterday's synthetic sample is not authorization for identifying fields on the external model. A vendor deletion promise is a claim.

On Amana Mutual, the note places claimant identifier, date of birth, name, and phone in the private zone, and places published hours on the public side when the catalog says so. Copies named on the note include training sets, domain lines, preference pairs, prompts, traces, embeddings, adapter checkpoints, merged models, backups, and vendor telemetry.

## 13. Review questions

1. What does a repaired prompt contain on a letter task, and why is that repair the first form lever?
2. How do you sort a leftover into form, fact, mixed, or illegal, and what repair does each class ask for?
3. Why can one lever not honestly close a mixed leftover?
4. How do SFT, DPO, and ORPO differ in data shape, reference model, and training stage?
5. Why does this morning refuse to run any of those trainers?
6. What did OpenAI retire on 15 December 2026, and what may existing fine-tuned models still do?
7. Name four LoRA variants, and say which config field would tell you that a served artifact is not plain LoRA.
8. Why is all-linear practice a serving-identity fact as well as a quality practice?
9. What serving identities do merge, unmerge, disable, and a quantized merge create?
10. Why does unmerge on a quantized base fail to restore the original bits?
11. How would you measure forgetting without treating a paper slogan as evidence?
12. What defensive controls follow from memorization risk, and why does this companion refuse to teach extraction methods?
13. Why does multi-adapter serving still require an approved register row for each loaded adapter?
14. Name three GPU-quota analogs beyond Kubernetes, and say what a missed count requires.
15. Why do hours stay on retrieval after a form adapter exists?
16. Which copies belong on a residency note after an adapter is served?
17. Why can a public hours question still leak identifying fields?
18. What would a privacy reviewer need to see before accepting a vendor deletion promise?

## 14. Transfer prompt

Think of a regulated client in your own organization. Write one repaired prompt for a form task, one mixed leftover and the two repairs it needs, one hours-like fact that must stay retrievable, the serving identity you would insist on before a merge, the forgetting check you would run after adaptation, and the residency copies you would name. Do not use Al-Waha files. Do not paste personal data.

## 15. Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- OpenAI, Prompt engineering. https://developers.openai.com/api/docs/guides/prompt-engineering
- OpenAI, Optimizing LLM Accuracy. https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy
- OpenAI, Model optimization. Few-shot repair after the hosted fine-tune path closed. https://developers.openai.com/api/docs/guides/model-optimization
- OpenAI deprecations. Self-serve fine-tuning shut down on 15 December 2026. https://developers.openai.com/api/docs/deprecations
- OpenAI, Supervised fine-tuning. Archived self-serve workflow. https://developers.openai.com/api/docs/guides/supervised-fine-tuning
- Rafailov et al., DPO. https://arxiv.org/abs/2305.18290
- Hong et al., ORPO. https://arxiv.org/abs/2403.07691
- Hu et al., LoRA. https://arxiv.org/abs/2106.09685
- Dettmers et al., QLoRA. https://arxiv.org/abs/2305.14314
- PEFT LoRA reference, including rsLoRA and DoRA notes. https://huggingface.co/docs/peft/package_reference/lora
- PEFT LoRA developer guide, including all-linear targets. https://huggingface.co/docs/peft/developer_guides/lora
- PEFT quantization, including quantized merge and disable. https://huggingface.co/docs/peft/developer_guides/quantization
- PEFT model methods, including merge, unmerge, and disable. https://huggingface.co/docs/peft/package_reference/peft_model
- Liu et al., DoRA. https://huggingface.co/papers/2402.09353
- Biderman et al., LoRA learns less and forgets less. https://arxiv.org/abs/2405.09673
- Thinking Machines Lab, LoRA Without Regret, 2025. https://thinkingmachines.ai/blog/lora/
- Punica, multi-tenant LoRA serving. https://proceedings.mlsys.org/paper_files/paper/2024/file/054de805fcceb78a201f5e9d53c85908-Paper-Conference.pdf
- S-LoRA. https://arxiv.org/abs/2311.03285
- vLLM LoRA adapters. https://docs.vllm.ai/en/latest/features/lora.html
- Huyen, *AI Engineering*, chapter 7. https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch07.html
- Ovadia et al., Fine-Tuning or Retrieval? https://arxiv.org/abs/2312.05934
- Lewis et al., RAG. https://arxiv.org/abs/2005.11401
- Kubernetes Resource Quotas. https://kubernetes.io/docs/concepts/policy/resource-quotas/
- AWS EC2 service quotas. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html
- Slurm GRES scheduling. https://slurm.schedmd.com/gres.html
- NVIDIA MIG user guide. https://docs.nvidia.com/datacenter/tesla/mig-user-guide/
- Carlini et al., extracting training data. Cited here only as the reason to scan and to treat weights as copies. https://arxiv.org/abs/2012.07805
- OWASP LLM02:2025. https://genai.owasp.org/llmrisk/llm02:2025-sensitive-information-disclosure/
- NIST AI 600-1. https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf
- HIPAA minimum necessary, US teaching baseline. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html
- SDAIA generative-AI guidance for government, public background. https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf
- Morning chapter, Week 3 Day 02. The companion does not replace it.

Tomorrow the index has to cite an in-force document the asker may see. Hours stay on retrieval. Today's residency note is the map that retrieval still has to obey.
