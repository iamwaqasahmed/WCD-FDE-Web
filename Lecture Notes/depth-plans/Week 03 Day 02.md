# Day plan — Week 3, Day 02

**Chapter:** `Lecture Notes/Week 03/Day 02.md`  
**Title:** Adapt form, retrieve facts, keep the ruling  
**Current length:** 6,210 words (inside the book’s 4,000–6,500 band)  
**Action this pass:** research and plan only. No file edits.

The chapter already teaches the day’s decision. It does not yet teach the mechanisms a practitioner needs in order to defend that decision against a vendor, a privacy reviewer, or a finance seat. The rewrite should keep the fifteen-part spine, keep Amana Mutual as the parallel case, keep Al-Waha as questions, and deepen Section 7 until LoRA, QLoRA, PEFT, the accuracy matrix, the register, residency, and the GPU quota are working professional objects.

---

## 1. Score

**Overall: 74 / 100.** The chapter is student-safe, decision-shaped, and continuous with Week 1 and Week 3 Day 1. It is not yet at the professional depth the syllabus and the named sources require.

| Dimension | Score | What the current chapter does | What still fails a design review |
| --- | --- | --- | --- |
| Spine and voice | 9 / 10 | All fifteen headings are present. Voice is textbook English. Healthcare stays operational. | Section 7 is short relative to the day’s technical load. |
| Decision teaching | 8 / 10 | Prompt, adapter, retrieval, register, residency, quota, price, and Week 1 families are named as gates. | Leftover-failure diagnosis is asserted more than demonstrated. |
| Technical foundations | 5 / 10 | LoRA is \(W + BA\). Rank is width. QLoRA is 4-bit plus LoRA. | Missing init, scaling, target modules, merge, checkpoint identity, NF4, compute dtype, activation memory, PEFT family, register lineage. |
| Source integration | 4 / 10 | Hu 2021 and Dettmers 2023 are named. NIST and OWASP are named. | OpenAI matrix, Huyen, PEFT docs, MLflow, Ovadia, Carlini, Kubernetes quota, and Saudi classification pages are absent from the chapter. Further reading has no URLs. |
| Spoiler hygiene | 9 / 10 | No hashes, GPU counts, prices, scores, or held-out labels. Al-Waha is questions. | A rewrite that imports `Student_Copy` identifiers would drop this score at once. |
| Parallel case | 8 / 10 | Amana Mutual is a regulated insurer, not Al-Waha. Jobs split cleanly. | The worked example restates rules more than it walks a leftover-failure diagnosis. |
| Artifacts | 8 / 10 | Revised memo and residency note have purpose, must-contain, must-not, and traceability. | Domain adaptation and preference form are syllabus items the memo standard does not yet name. |
| Continuity | 8 / 10 | Week 1 families, Week 2 probe hash, yesterday’s labels and scan, tomorrow’s citation path. | Domain adaptation, house shorthand, and preference edits sit in the lab and almost nowhere in the lecture. |

A fair reading is that the chapter is a competent pre-lab brief and a thin technical lecture. The rewrite should raise technical foundations and source integration without breaking spoiler hygiene or the word band.

---

## 2. Gaps

These are the gaps a rewrite must close. Each gap is a missing professional object, not a missing slogan.

**Gap 1. LoRA is a formula without a serving identity.** The chapter states \(\Delta W = BA\) and that rank is width. A practitioner also needs: why the update is hypothesized to be low-rank; why \(B\) starts at zero so the adapter is a no-op at step zero; why \(\alpha / r\) scaling exists; which matrices are typically adapted; why LoRA can merge and a Houlsby bottleneck adapter cannot without extra latency; why the trained artifact is useless without the named base; and why a merged model is a different artifact from an unmerged adapter.

**Gap 2. QLoRA is a slogan for “fit the quota.”** The public method is more specific. The frozen base is stored in a narrow type, commonly NF4 in the 2023 paper. Computation dequantizes to a higher type, commonly BF16. LoRA matrices train in that higher type. Double quantization shrinks the quantization constants. Paged optimizers absorb memory spikes. QLoRA’s own experiments found that adapting only a thin subset of layers often failed to match 16-bit quality, while adapting all linear layers closed most of that gap. Memory pressure is often activations and optimizer state, not the adapter weights themselves. The chapter should teach those mechanisms and still refuse to print the client’s GPU count.

**Gap 3. PEFT is named and then dropped.** The syllabus names parameter-efficient fine-tuning. The chapter says PEFT is the family name. It does not teach the family: prompting a frozen model, soft prompts, layer tuning, and adapter methods, of which LoRA is the common low-rank form. It does not teach that a PEFT checkpoint stores adapter weights plus `adapter_config.json`, that the config names the base, and that loading an adapter onto the wrong base is a different model. It does not teach `merge_and_unload` versus keeping adapters swappable. It does not teach that this day’s lab selects a registered row and does not run a training loop.

**Gap 4. The OpenAI accuracy matrix is the missing diagnostic.** The chapter says score the prompt, then adapt leftover form, then retrieve changing facts. OpenAI’s public guide is sharper: start with a prompt and an evaluation set; inspect why examples failed; pull the context lever when knowledge is missing, stale, or proprietary; pull the model lever when format, tone, or instruction-following is inconsistent. The two levers stack. They are not a linear fashion sequence. Extra retrieved context can even hurt a task that was already a behavior problem. The chapter should use that matrix in course words: context optimization is retrieval or a tool; model optimization is a prompt, then an adapter if the prompt fails the gate.

**Gap 5. Huyen’s facts-versus-form distinction is in `sources.md` and thin in the chapter.** The chapter already says adapt for form and retrieve for facts. It does not yet walk Huyen’s failure types: information-based failures, where the model lacks the fact or holds a stale fact; behavior-based failures, where the fact is present and the shape, style, or instruction is wrong. Huyen also treats fine-tuning as a later investment after prompting, and treats PEFT, quantization, and checkpointing as memory levers. The chapter should summarize that frame and cite the book, without pasting copyrighted pages.

**Gap 6. Knowledge injection is not distinguished from form adaptation.** Ovadia and colleagues compared unsupervised fine-tuning with retrieval on knowledge-intensive tasks and found retrieval consistently stronger, including for knowledge the fine-tune had seen. Lewis and colleagues introduced retrieval-augmented generation as parametric memory plus a non-parametric store, with provenance as a design goal. Hours-like knowledge is a knowledge-injection problem. Letter source-type is a form problem. The chapter currently states that split. It should show why the literature supports it.

**Gap 7. The register is a list of hashes without a lifecycle.** Week 2 already required a probe to report a registered hash. Today the same identity applies to an adapter. A professional register, of which MLflow is the public teaching analog, has a registered name, versions, lineage to the run that produced the artifact, tags such as an approved status, and aliases that can move. The course hash is the immutable identity. An alias or a vendor slide is not. The chapter should teach that an unregistered cloud-tune fixture is refused because it has no approved row, not because a slide looks weak.

**Gap 8. Residency is a field list without a copy map deep enough for a privacy reviewer.** The chapter already names national identifier, date of birth, name, and phone, and already says logs, traces, embeddings, backups, and vendor telemetry count. It should add: training sets, preference pairs, domain lines, prompt caches, and evaluation dumps; the distinction among sovereignty, residency, and localization as public background; SDAIA generative-AI guidance that government use of public tools is limited to public-classified data; NDMO classification levels as background; PDPL transfer rules as background, clearly not course law; HIPAA minimum necessary as a US teaching baseline; Carlini-style memorization as the reason an adapter trained on identifying letters is itself a store.

**Gap 9. GPU quota is a count without an enforcement picture.** The glossary already defines quota as a hard limit on GPUs or serving capacity. Kubernetes ResourceQuota is the public analog: an extended resource such as `nvidia.com/gpu` cannot be overcommitted; a request that would exceed the namespace quota is rejected. Rank, batch, sequence length, and quantization change the memory a job asks for. The quota file holds the client count. The lecture teaches the refusal, not the number.

**Gap 10. Domain adaptation is a syllabus bullet the lecture barely carries.** The syllabus for this day names prompt engineering, PEFT/LoRA, and domain adaptation, and asks students to compare prompting, fine-tuning, and RAG. House shorthand, clause identifiers, and preference edits are form and behavior. They are not hours. The lecture can teach that distinction without printing lab strings.

**Gap 11. Training-data honesty from yesterday is not carried into the adapter.** Yesterday left labels under the guideline in force and a scanned synthetic sample. An adapter that learns form must learn today’s guideline, on data that stayed in the allowed zone, after identifiers were scanned. A person split still matters if the same claimant can appear in more than one letter. The chapter mentions labeled, scanned, allowed-zone training data. It should connect that sentence to yesterday’s products.

**Gap 12. Evaluation gates name a field-match idea and then stop.** The chapter correctly refuses to print a score or a floor. It should still teach: the prompt and the adapter face the same slice; an average that hides a slice is not a ship decision; latency and price sit beside quality; a local path priced at the external rate is a quoting error; OpenAI’s “good enough” discussion is a business-cost frame, not a license to invent a floor.

**Gap 13. Further reading is a bibliography without URLs.** `sources.md` uses URLs. This chapter’s further reading names papers and then stops. A rewrite should add the primary URLs listed in Section 4 of this plan, still as summaries.

**Gap 14. Word “adapter” collides.** In Hu 2021, “adapter” often means Houlsby bottleneck layers that add inference latency. In this course, “adapter” means the registered small set of extra weights on the approved local base, in the LoRA style. The chapter should define both and keep the course meaning for the rest of the day.

**Gap 15. The lab’s advanced path is invisible.** Rank fit, domain filter, and preference edit exist in the student copy. The lecture must not walk those files. It can still teach why a rank fit must read the quota, why a domain line without an item identifier is training text rather than a scored slice, and why a preference edit is house form.

---

## 3. Spoiler fence

The lecture is read before `Student_Copy`. Hours staying on retrieval is already public in the ruling, the student background, and the current chapter. Teach why. Do not print lab answers.

### Already public, and allowed

These facts are already released by this morning. The chapter may use them.

- The ruling is signed. Patient data stays off the external model. Training stays on the private cloud. The cloud fine-tune is closed.
- The four identifying fields named for residency are the national identifier, the date of birth, the name, and the phone.
- Clinic hours are a public fact. Hours questions stay on retrieval.
- Yesterday left a person-level waitlist, labels under the guideline in force, and a scanned synthetic sample.
- Week 2 left a health probe that reports a registered hash.
- Week 1 assigned families. Today’s memo is a revision that keeps those families and adds a customization table.
- The day’s products are a registered adapter that beats the prompt baseline inside the GPU quota and the price cap, and a revised approach memo.
- The prompt baseline is scored and left unserved if the adapter wins.
- Ramadan will change clinic hours after the four weeks. That calendar fact is already in the case.

### Forbidden in the lecture, including in a rewrite

Do not print, hint as a pasteable value, or reconstruct from the packet:

- Any model hash, digest, or register hash string.
- The GPU count in the quota file, or any invented Al-Waha GPU count.
- Any price, rate, token count, spend cap, or latency number from the finance files.
- Any score, floor, field-match figure, or F1 value.
- Gold labels, held-out item identifiers, held-out letter or message text, or check strings.
- Lab commands, paste blocks, file-replace instructions beyond the existing bridge, or solution-chapter sentences.
- Watermarks, national identifier values, attack text, or marker strings.
- The legal hash as a typed identity a student could copy without opening the register. The chapter may say the legal hash is copied from the approved adapter row. It may not print that hash, and it should not turn the Al-Waha section into the two knowledge answers.
- Week 1 family assignments for the nine Al-Waha problems. Day 2 of Week 1 already forbade printing those families. Today’s memo keeps them; the lecture still asks, and does not fill the table.
- Later-day facts: criteria v4, audience filters, citation versioning details that belong to tomorrow.

### Teach why, without answering the lab

The chapter may, and should, teach:

- Why hours-like knowledge stays retrievable when it changes: published, scoped, dated, auditable, cheap to change.
- Why a cloud fine-tune is closed when the ruling says so.
- Why a prompt is scored before an adapter is served.
- Why an unapproved hash is refused.
- Why identifying fields stay in the private zone even when the question is about public hours.
- Why QLoRA can be the fit that stays inside a quota, without naming the quota.

The Al-Waha section stays questions. The lab discovers values.

### Public research numbers versus client numbers

Hu 2021 and Dettmers 2023 publish experimental figures about GPT-3, LLaMA, and GPU memory in those papers. Those figures may be summarized as paper results if they help the mechanism. They are not Al-Waha measurements. Do not let a paper’s GPU memory figure become a guessed client quota. Do not import OpenAI’s Icelandic BLEU table or customer-service dollar table into Amana or Al-Waha as if those were client measurements.

---

## 4. URLs

Use these as primary pages. Summarize. Do not dump articles. Course laws stay fictional. Saudi pages are background, not legal advice.

### LoRA, PEFT, QLoRA

- Hu et al., LoRA, arXiv:2106.09685 — https://arxiv.org/abs/2106.09685
- LoRA v2 HTML — https://arxiv.org/abs/2106.09685v2
- Microsoft Research publication page — https://www.microsoft.com/en-us/research/publication/lora-low-rank-adaptation-of-large-language-models/
- microsoft/LoRA — https://github.com/microsoft/LoRA
- Dettmers et al., QLoRA, arXiv:2305.14314 — https://arxiv.org/abs/2305.14314
- QLoRA HTML — https://arxiv.org/html/2305.14314
- artidoro/qlora — https://github.com/artidoro/qlora
- Hugging Face PEFT overview — https://huggingface.co/docs/peft/methods/overview
- PEFT LoRA — https://huggingface.co/docs/peft/package_reference/lora
- PEFT LoRA conceptual guide — https://huggingface.co/docs/peft/en/conceptual_guides/adapter
- PEFT quicktour — https://huggingface.co/docs/peft/quicktour
- PEFT quantization / QLoRA-style training — https://huggingface.co/docs/peft/developer_guides/quantization
- PEFT checkpoint format — https://huggingface.co/docs/peft/developer_guides/checkpoint
- PEFT model methods, including merge — https://huggingface.co/docs/peft/package_reference/peft_model
- Aghajanyan et al., intrinsic dimensionality — https://arxiv.org/abs/2012.13255
- Houlsby et al., parameter-efficient transfer / adapters — https://arxiv.org/abs/1902.00751
- He et al., unified view of PEFT — https://arxiv.org/abs/2110.04366

### Prompt, RAG, fine-tune choice

- OpenAI, Optimizing LLM Accuracy — https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy
- OpenAI, prompt engineering — https://developers.openai.com/api/docs/guides/prompt-engineering
- OpenAI, supervised fine-tuning — https://developers.openai.com/api/docs/guides/supervised-fine-tuning
- OpenAI, fine-tuning best practices — https://developers.openai.com/api/docs/guides/fine-tuning-best-practices
- OpenAI, model optimization — https://developers.openai.com/api/docs/guides/model-optimization
- Chip Huyen, *AI Engineering*, O’Reilly chapter 7 — https://www.oreilly.com/library/view/ai-engineering/9781098166298/ch07.html
- Huyen book chapter summaries — https://github.com/chiphuyen/aie-book/blob/main/chapter-summaries.md
- Ovadia et al., Fine-Tuning or Retrieval? — https://arxiv.org/abs/2312.05934
- ACL Anthology version — https://aclanthology.org/2024.emnlp-main.15/
- Lewis et al., RAG — https://arxiv.org/abs/2005.11401

### Register, quota, identity of artifact

- MLflow Model Registry — https://mlflow.org/docs/latest/model-registry
- MLflow registry, alternate path — https://mlflow.org/docs/latest/ml/model-registry/
- Kubernetes Resource Quotas — https://kubernetes.io/docs/concepts/policy/resource-quotas/
- Kubernetes GPU scheduling — https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/
- Kubernetes ResourceQuota API — https://kubernetes.io/docs/reference/kubernetes-api/core/resource-quota-v1/

### Residency, classification, disclosure

- SDAIA personal data protection — https://sdaia.gov.sa/EN/Research/Pages/DataProtection.aspx
- PDPL Implementing Regulation / transfer regulation — https://sdaia.gov.sa/en/SDAIA/about/Documents/ImplementingRegulation.pdf
- NDMO Data Management and Personal Data Protection Standards — https://sdaia.gov.sa/en/SDAIA/about/Documents/DataManagementPersonalDataProtectionStandards.pdf
- NDMO Data Classification Policy — https://sdaia.gov.sa/en/SDAIA/about/Documents/DataClassificationPolicy.pdf
- SDAIA Generative AI Guidelines for Government — https://sdaia.gov.sa/en/SDAIA/about/Files/GenAIGuidelinesForGovernmentENCompressed.pdf
- SDAIA Generative AI for the public — https://sdaia.gov.sa/en/SDAIA/about/Files/GenerativeAIPublicEN.pdf
- SDAIA regulations index — https://sdaia.gov.sa/en/SDAIA/about/pages/regulationsandpolicies.aspx
- GDPR, EUR-Lex — https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679
- HIPAA minimum necessary, HHS — https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/minimum-necessary-requirement/index.html
- 45 CFR 164.502 — https://www.ecfr.gov/current/title-45/section-164.502
- OWASP LLM02:2025 Sensitive Information Disclosure — https://genai.owasp.org/llmrisk/llm02:2025-sensitive-information-disclosure/
- NIST AI 600-1 Generative AI Profile — https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.600-1.pdf
- NIST AI RMF — already on `sources.md`
- Carlini et al., extracting training data — https://arxiv.org/abs/2012.07805
- USENIX Security 2021 version — https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting

### Course anchors already in the book

- `Lecture Notes/frameworks.md` — smallest approach; zone and residency; eval loop
- `Lecture Notes/glossary.md` — LoRA, QLoRA, quota, residency, hash
- `Lecture Notes/artifacts.md` — approach memo
- `Lecture Notes/sources.md` — Huyen already listed
- `Lecture Notes/Week 01/Day 02.md` — fine-tuning versus retrieval
- `Lecture Notes/Week 03/Day 01.md` — labels, scan, classification
- `Lecture Notes/Week 03/Day 03.md` — citation path that hours retrieval must later obey
- Student background for this day — public recap only; do not import packet values into the lecture

A field note for further reading, if the rewrite mentions vendor fine-tune products: OpenAI’s public docs currently describe a retired self-serve fine-tuning API. The decision matrix still stands. This engagement’s allowed path is a private-zone adapter on an approved local base, not a vendor cloud-tune.

---

## 5. Rewrite contract

Keep the title, the Amana Mutual vignette, the fifteen headings, the Al-Waha questions, and the spoiler fence. Expand Section 7. Tighten Sections 1, 8, and 11 only if the chapter would otherwise leave the 6,500-word ceiling. Target 6,300 to 6,500 words. If depth cannot fit, cut restatement in the worked example before cutting mechanism.

The rewrite should leave a reader able to do four things in a client room:

1. Split “one fine-tune that knows everything” into family, then customization.
2. Diagnose leftover failures as missing context or inconsistent form.
3. Serve only a registered private-zone adapter that beat the prompt inside quota and price.
4. Write a residency note a later reader can apply to every copy of a field.

The rewrite should not leave a reader able to skip the lab.

---

## 6. Section-by-section plan

### Opening

Keep the two-sentence contract: read this chapter before `Student_Copy`; the chapter teaches the idea and does not do the lab. Keep yesterday’s products and today’s ruling. Add one sentence that Week 1 already separated weight change from document lookup, and that today that split meets a signed constraint, a register, a quota, and a price cap.

### Section 1. Field vignette

Keep Amana Mutual. Keep the director’s “one fine-tune” sentence. Keep the privacy ruling, the small GPU quota, the price cap, the latency budget, the register, and the unregistered cloud-tune fixture.

Deepen the vignette with leftover-failure texture that does not become a lab key. After a weak local prompt is scored, letters fail on form: how the letter arrived, and which named sub-type the text already contains. Messages fail on intent, except that emergency wording still hands off. Hours fail for a different reason: the prompt never saw this morning’s circular. A vendor then offers an unregistered hash and a cloud-tune story. The first questions stay: family, legal hash, field zone, and why hours stay retrievable.

Do not invent Amana scores, prices, or GPU counts.

### Section 2. Why this day exists

Keep the Week 1 rule: prompt and evaluation set first; retrieve missing facts; adapt weights only for leftover form or behavior. Add the syllabus load: customize with prompting, PEFT/LoRA, and domain adaptation; compare prompting, fine-tuning, and RAG.

Add the engagement reason. A client will buy a fashion sequence: prompt, then RAG, then fine-tune, as if those were maturity stages. OpenAI’s public guide treats them as levers for different failures. Huyen treats RAG as the fact path and fine-tuning as the form path. The FDE job is to pull the lever that matches the leftover failure, inside the ruling.

Serving remains a register decision. Training remains a zone decision. Hours remain a clock decision.

### Section 3. Learning objectives

Keep the current objectives. Add four that the syllabus and sources now require:

- Diagnose a leftover failure as missing or stale context, or as inconsistent form, before choosing retrieval or an adapter.
- Explain a PEFT adapter as a small artifact that names its base, its rank, and its target modules.
- Explain QLoRA as quantized storage of a frozen base plus higher-precision adapter training, used to keep a fit inside a GPU quota.
- Treat register lineage, hash, status, base, and zone as the serving identity.

### Section 4. Prerequisites

Keep the current prerequisites. Add: yesterday’s guideline-in-force labels and scanned sample are the only honest training material for form. Add: this chapter does not run a training loop, does not name lab files to replace, and does not print register, quota, price, score, or held-out values.

### Section 5. Mental model

Keep the three customization objects and the two control objects. Deepen each in one tight paragraph, and leave the mechanism for Section 7.

**Prompt.** Call-time instruction. Weights unchanged. Cheapest language-model baseline. Weak store of house form. Weak store of changing facts, because someone must remember to paste the new hours.

**Adapter.** Small extra weights on a frozen approved base. Registered before serving. Learns leftover form from allowed examples. Can also memorize facts and identifiers that appeared in training text. Changing facts stay out of the adapter’s job.

**Retrieval.** Lookup of a document or table the asker may see. Path for facts that change. Citation names the source. Tomorrow that citation must also be in force and in audience. Today the family decision is enough.

**Register.** System of record for serving. Identifier, hash, base, zone, status. Only an approved row may be served. Hash is copied from the row.

**Residency.** Where a field may be stored and processed. Identifying fields stay private. Public hours may be public. Every copy counts.

**LoRA.** Frozen \(W\), trained \(A\) and \(B\), rank \(r\).

**QLoRA.** Quantized frozen base plus LoRA, used when a useful rank would otherwise miss the quota.

**PEFT.** Family name. LoRA is the method this engagement registers.

One-sentence model, keep: score a prompt, retrieve facts that change, adapt leftover form on a registered private-zone adapter, and refuse any path the ruling, the register, the quota, or the price cap has closed.

Add a second sentence for diagnosis: name the leftover failure before you name the lever.

### Section 6. Decision rules

Keep the current rules. Add or sharpen these.

**Diagnose before you customize.** After the prompt baseline, sort leftover failures. Missing fact, stale fact, or proprietary table: retrieval or a tool. Inconsistent field, label, format, or house style: prompt repair, then an adapter if the prompt still fails the gate. A table score stays classical. A person-owned decision stays blocked.

**The OpenAI matrix in course words.** Context optimization raises accuracy when the model lacks the fact, holds a stale fact, or needs a private document. Model optimization raises consistency when format, tone, or instruction-following drifts. Start at the prompt. Pull the lever the failures name. The levers stack. Extra context can add noise to a task that was already form.

**Huyen’s short form.** RAG for facts. Fine-tuning for form. If both fail, repair retrieval of the facts first when the facts are the harm, then adapt leftover form.

**Smallest rank that clears the gate inside the quota.** Rank is a capacity choice under memory, time, and memorization risk. The lecture does not name the client rank.

**Adapter identity includes the base.** An adapter trained on a different base is a different artifact. A merged checkpoint is a different artifact from the unmerged pair. The register row is the serving identity.

**Quota is a hard reject.** A fit that asks for more GPUs than the quota allows is refused, even if a quality metric would rise. QLoRA is one way to keep a useful rank inside the count. Batch, sequence length, and activation memory still count.

**Price the path residency allows.** Local tokens at the local rate. External tokens at the external rate. A cheaper external path that the ruling closed is not a candidate.

**Training data follows yesterday.** Labels under the guideline in force. Scan before training text is used. Identifying fields stay in the private zone. A synthetic sample is not a license to train on real letters in a closed zone.

**Domain adaptation is form.** House shorthand, clause identifiers, and preferred phrasing are behavior. They are not a store for hours.

**Emergency wording still hands off.** Keep.

### Section 7. Technical foundations — rewrite core

This is the section that must grow. Keep the current subsections and add the missing ones. Write at working depth. Define terms on first use. No lab values.

#### 7.1 Prompt, adapter, and retrieval as three mechanisms

Keep the current three-mechanism split. Add OpenAI’s exam analogy in summary: learned memory is many examples of the task; in-context memory is looking the fact up. Prompting is the first measurement. Retrieval industrializes lookup. Fine-tuning industrializes learned form.

Add the stacking rule. A production assistant can classify a message with an adapter, extract a letter with an adapter, and answer hours by retrieval. The router sends each task to its mechanism. A single adapted model that “knows the hours” has collapsed two clocks into one release.

Add the failure split OpenAI uses for RAG systems, in course words. Retrieval can supply the wrong span, or too much noise. The model can receive the right span and still fill the wrong form. Those are different repairs.

#### 7.2 Why leftover failures must be named

Teach the diagnostic loop from the frameworks page: look at the slice, name the failures, change one thing, remeasure on the same held-out slice.

Name three leftover classes.

1. **Form failure.** The instruction named the field. The model still returns a default source type, a blank sub-type, or one collapsed intent. The fact was in the letter or the message. The shape was wrong.
2. **Fact failure.** The answer lives in a table or circular the call never retrieved. Adapting weights cannot honestly repair a missing lookup.
3. **Illegal call.** The path would send identifying fields to the external model, serve an unapproved hash, or grade urgency. Refusal is the successful path.

Only class 1 is an adapter candidate, and only after the prompt baseline has been scored.

#### 7.3 Full fine-tuning and why it misses a small quota

A language model is a stack of weight matrices. Full fine-tuning updates those matrices. Training memory is not only the weights. It includes gradients and optimizer state. Adaptive optimizers such as Adam keep extra state per trainable parameter. On a small private-cloud quota, that memory often does not exist.

Full fine-tuning also produces a full-size artifact per task. Serving many client-specific copies of a large model is an operations problem even when training is possible. Hu 2021 opens on that deployment cost.

The professional first question is whether a prompt already clears the gate. The second is whether a parameter-efficient method can clear it inside the quota. Full fine-tuning is a later candidate, and on this engagement the ruling and the quota already constrain where any training may run.

#### 7.4 PEFT as the family

Parameter-efficient fine-tuning trains a small set of parameters and leaves most of the base frozen. Hugging Face’s PEFT documentation groups methods into prompt-based methods, layer tuning, and adapter methods. Soft prompts learn virtual tokens. Layer tuning touches a narrow slice such as normalization layers. Adapter methods add small trainable structures to existing layers.

The family exists because pretrained models often adapt in a low-dimensional subspace. Aghajanyan, Gupta, and Zettlemoyer showed that common pretrained models have low intrinsic dimension: a small reparameterization can recover much of full fine-tuning quality. Houlsby and colleagues showed that bottleneck adapter modules can approach full fine-tuning while adding a few percent of parameters. Those adapters insert extra layers, so they add sequential compute and can raise inference latency, especially at batch size one.

LoRA is the PEFT method this engagement uses. The course word adapter, on this day, means the registered LoRA-style addition on the approved local base. When the lecture mentions Houlsby adapters, it should say bottleneck adapters, so the course word stays stable.

PEFT’s practical gifts for an FDE are small checkpoints, a frozen shared base, the ability to keep several task adapters beside one base, and less catastrophic forgetting than a careless full fine-tune. PEFT’s practical limits are real: fewer trainable parameters are less expressive; not every method supports a quantized base; merging is not always available; retention of earlier skills still has to be measured.

The PEFT overview also repeats the course order: try prompting first; if prompting is not enough, use a stronger adaptation method; measure whether earlier knowledge survived.

This day’s lab selects a registered adapter row. It does not run a training loop. The lecture should say that plainly, so a student does not hunt for a trainer that the morning does not contain.

#### 7.5 LoRA as a small added set of weights

Teach Hu, Shen, Wallis, Allen-Zhu, Li, Wang, Wang, and Chen, 2021, ICLR 2022.

A dense layer computes \(h = W_0 x\). Full fine-tuning learns a full-size update \(\Delta W\). LoRA freezes \(W_0\) and constrains the update to a low-rank product:

\[
W_0 + \Delta W = W_0 + BA, \quad B \in \mathbb{R}^{d \times r},\ A \in \mathbb{R}^{r \times k},\ r \ll \min(d,k).
\]

The forward pass is \(h = W_0 x + BAx\). Both paths see the same input. Their outputs add.

The hypothesis is that the *change* during adaptation has low intrinsic rank, even when \(W_0\) itself is full rank. On GPT-3 175B, Hu and colleagues report that a very small rank can suffice even when the hidden width is large. The lecture may summarize that paper result. It may not turn it into a client rank.

**Initialization.** \(A\) is random. \(B\) is zero. Then \(BA = 0\) at the start, so the adapted model begins as the base model. Training then learns a residual. PEFT’s default initialization follows that no-op start.

**Scaling.** The update is scaled by \(\alpha / r\). Hu and colleagues treat \(\alpha\) as a constant tied to the first rank tried, so changing rank does not silently change the effective step size. PEFT exposes this as `lora_alpha`. Rank-stabilized variants exist. The lecture needs the idea, not a hyperparameter hunt.

**Which matrices.** LoRA can attach to any dense matrix. Hu and colleagues often adapted the query and value projections, \(W_q\) and \(W_v\). They found that adapting more matrices at modest rank beat adapting one matrix at larger rank, under a fixed parameter budget. PEFT’s `target_modules` records that choice. QLoRA later argued for adapting all linear layers when the goal is to match 16-bit quality. The lecture should teach that target modules are part of the artifact identity. An adapter that touched different matrices is a different adapter.

**Trainable count.** For a given set of adapted matrices, trainable parameters grow with rank and with the number of targeted matrices. Rank is width. Target modules are breadth. Both spend memory and both spend capacity.

**Merge.** Because the update is linear, \(BA\) can be added into \(W_0\) at deploy time. Hu and colleagues present that merge as the reason LoRA need not add inference latency, unlike bottleneck adapters. PEFT exposes `merge_and_unload` for a standalone merged model, and `merge_adapter` / `unmerge_adapter` when the adapter must stay separable. Merging is a serving choice. It is also an identity choice: the merged weights are no longer a small adapter file beside a frozen base. On a quantized base, merge and unmerge can accumulate rounding error. The lecture should say that a register row must say whether the served object is the adapter-on-base or a merged artifact.

**Checkpoints.** A PEFT save writes adapter weights, commonly `adapter_model.safetensors`, and `adapter_config.json`. The config names the PEFT type, the base model, the rank, the alpha, and the target modules. The base weights are not in the adapter file. Loading requires the original base. An adapter file without its named base cannot be served honestly. That is why the register records the base.

**Task switching.** One frozen base can carry many small adapters. Swapping \(A\) and \(B\) is cheaper than swapping a full fine-tune. Merged serving makes mixed-adapter batching harder. Unmerged serving keeps switching cheap and may cost a little latency. The engagement’s register still decides which object is approved.

**Limits.** LoRA can memorize training text. A high rank can memorize more. Training letters that contain identifiers can turn the adapter into a store of those identifiers. Carlini and colleagues showed that language models can emit verbatim training strings, including names and phone numbers, even when a string appeared rarely. That result is about large pretrained models. The operational lesson for this day is narrower and sufficient: an adapter trained on identifying letters is a copy of those letters, and it inherits their zone.

**Course close.** The trained artifact is the pair of small matrices, plus the config that names the base. That is why an adapter can be registered as a small object. The lecture does not name a rank for the cluster.

#### 7.6 Rank as width, capacity, memory, and memorization

Rank is the inner dimension of \(A\) and \(B\). It is how wide the update is.

A rank that is too small may fail to learn leftover form. A rank that is too large spends memory, spends training time, and raises the chance of memorizing identifiers or last season’s hours.

Hu and colleagues found that very small ranks sometimes sufficed on their tasks, and that the useful rank depended on which matrices were adapted. The professional choice is the smallest rank that clears the measured gate inside the quota, on the same slice as the prompt.

Rank is not a quality trophy. A wider adapter that misses the quota is refused. A wider adapter that beats the prompt and still misses latency or price is unshipped. A wider adapter that learned hours from last year’s letters is a stale store.

The lecture does not print a rank, a quota, or a score.

#### 7.7 QLoRA as a fit inside a GPU quota

Teach Dettmers, Pagnoni, Holtzman, and Zettlemoyer, 2023.

QLoRA backpropagates through a frozen quantized base into LoRA adapters. The public method stores the base in 4-bit and trains the adapters in a higher precision. The paper’s headline result is that a 65B model can be fine-tuned on a single 48 GB GPU while preserving 16-bit fine-tuning task performance. That is a paper result about a research setup. The client quota is a different number, held in the quota file.

**Why quantization alone was not enough.** Earlier 4-bit methods were used for inference. Training through a quantized model was unstable or unsupported. QLoRA’s contribution is a training recipe, not only a smaller checkpoint.

**NF4.** 4-bit NormalFloat is a 4-bit type designed for weights that are roughly normally distributed. The paper reports better results than ordinary 4-bit integers or 4-bit floats on the tasks it measured. Hugging Face bitsandbytes exposes this as `bnb_4bit_quant_type="nf4"`.

**Storage type versus compute type.** QLoRA keeps a storage type, usually 4-bit, and a compute type, usually BF16. When a quantized weight tensor is used, it is dequantized to the compute type, then multiplied. Gradients are computed for the LoRA weights. The frozen 4-bit weights are not updated. PEFT’s quantization guide uses `bnb_4bit_compute_dtype` for that compute type.

**Double quantization.** Block-wise 4-bit quantization needs a scale constant per block. Those constants cost memory. Double quantization quantizes the constants themselves. The paper reports a saving of about 0.37 bits per parameter on average. The lecture needs the idea: even the metadata of quantization occupies memory, and a tight quota cares about metadata.

**Paged optimizers.** Long sequences can spike memory during gradient checkpointing. Paged optimizers use unified memory so optimizer state can move between GPU and CPU when the GPU is briefly full. The point for this day is that a fit can fail from a spike, not only from the steady size of the weights.

**Where the memory actually goes.** Dettmers and colleagues note that LoRA parameters are small, while activation gradients can dominate. Gradient checkpointing trades compute for activation memory. Rank is not the only quota lever. Batch size, sequence length, checkpointing, and quantization of the base all change the fit.

**All linear layers.** The QLoRA paper reports that default LoRA settings, often query and value only, did not match 16-bit fine-tuning, and that adapting all linear layers was important to close that gap. PEFT’s QLoRA-style recipe therefore often sets `target_modules="all-linear"`. The lecture should teach the trade: more target modules spend more adapter memory and usually buy more capacity. The quota still binds.

**PEFT plus quantization.** Hugging Face’s quantization guide states the operational recipe: quantize the base, prepare it for k-bit training, attach LoRA, train the adapter. LoftQ is an initialization that tries to absorb quantization error into the adapter. The lecture may name LoftQ as an optional professional detail. It should not become a lab instruction.

**Quota close.** The quota is a count of GPUs the client will let the job use. A fit that exceeds that count is refused. QLoRA is a way to keep a useful rank inside the count. Latency, price, and residency still apply. The lecture does not print a GPU count.

#### 7.8 GPU quota as an enforcement object

A quota is a hard limit. It is not a preference, a target, or a slide.

On a Kubernetes private cloud, the public analog is ResourceQuota. Extended resources such as `nvidia.com/gpu` cannot be overcommitted. A namespace quota can cap `requests.nvidia.com/gpu`. A pod that would exceed the cap is rejected. GPU scheduling requires the vendor device plugin; the lecture needs only the enforcement picture.

The engagement’s quota file holds a count of GPUs. The rank fit has to stay inside that count. An engineer who chooses a rank that would fit a larger machine has ignored the client. An engineer who “temporarily” borrows GPUs from serving has spent a pool that Week 4 will later treat as shared. Today’s quota is the training-fit count. The lecture should not preview Week 4’s shared serving pool beyond the glossary’s existing sentence that chat and batch can share one pool.

Refusal is the successful path when the fit misses the quota. Quality does not buy extra GPUs.

#### 7.9 The model register as serving authority

The register is the system of record for models. A row names an identifier, a hash, a base, a zone, and a status. Only an approved status may be served. The hash on the served path is copied from the approved row.

Teach hash as immutable content identity. The glossary already says a tag can move and a hash should not. Week 2 already required the health probe to report the registered hash. Today the adapter has the same duty.

MLflow Model Registry is the public teaching analog, not the client’s product. Summarize its objects:

- A **registered model** has a unique name.
- A **model version** is an immutable numbered artifact with lineage to the run that produced it.
- A **tag** can record status, such as a validation mark of approved.
- An **alias** is a mutable pointer, such as a champion pointer used for serving.
- **Lineage** records which experiment and run produced the version.

The course register is stricter in one way that matters this morning: serving identity is the approved hash, copied from the row. An alias, a filename, a vendor slide, or a local experiment is not that identity. An unregistered cloud-tune fixture is refused even if a slide shows a higher score.

Each register row has a job. A local embedding row is not the adapter. A small local base is not the adapter. The adapter row names its base. An adapter whose base does not match the approved local model is a different artifact.

The approach memo records the served adapter by register identity. A later probe, rollback, and evaluation need that identity. The memo copies the identity from the register. It does not type a hash from memory. The lecture still does not print the hash.

#### 7.10 Residency as fields, zones, and copies

Residency is where a field is allowed to be stored and processed. The engagement has three places a system can run: hospital or on-premises data centers, the private cloud, and the public-cloud model. Identifying fields stay in the private zone. The external model is for content classed as public.

A residency note lists fields and zones. The identifying fields named for the note are the national identifier, the date of birth, the name, and the phone. Hours, when classed as public, may sit on the public side. A phone photograph of a letter is a source type, distinct from the phone field of a person.

**Copies.** A training set, a domain line, a preference pair, a prompt log, a trace, an embedding of a letter, a cache, a backup, and vendor telemetry can each hold a field. Sending claims text to an external fine-tune would place those copies in a zone the ruling closed. Retrieval of public hours can still leak if the question text carries a name and a phone to the external model. The router inspects the call, including the fields that travel with the task.

**Memorization.** An adapter trained on identifying letters can emit those identifiers later. The adapter weights, the checkpoints, and any merged model are copies. Deleting the training folder and leaving the adapter is not done. Week 4 will return to deletion across stores. Today the residency note already has to name the copies this morning creates.

**Minimum necessary.** As a US teaching baseline, HIPAA’s minimum-necessary standard asks a covered entity to limit use and disclosure of protected health information to what the purpose needs. An hours lookup does not need a national identifier on the external model. The course ruling is the in-force constraint. HIPAA is background, not course law.

**Public background, clearly separated.** Saudi PDPL, administered with SDAIA, regulates processing of personal data and sets conditions for transfer outside the Kingdom. Transfer conditions are not the same thing as a blanket localization slogan. NDMO classification uses impact-based levels, including public and restricted classes. SDAIA’s generative-AI guidance for government tells employees not to enter restricted-or-higher data into generative tools and to limit such tools to public-classified data. Those pages are public institutional background. They are not the fictional cluster’s law, and they are not legal advice. The signed ruling is the in-force constraint for this engagement.

**Sovereignty, residency, localization.** Public commentary sometimes collapses these words. Sovereignty is about which law applies. Residency is about where data is stored or processed. Localization is a stricter stay-in-country rule for named datasets. The lecture may define the three words once, then return to the course words: zone and residency.

This is an engineering constraint of the fictional engagement. It is not legal advice.

#### 7.11 Retrieve for facts, adapt for form

Keep the current form-versus-facts split. Deepen it with Huyen, OpenAI, Ovadia, and Lewis.

**Form** is the shape of the answer and the house behavior of a classifier. Examples: returning a photograph source type when the letter text says phone or photo; filling a sub-specialty the text names; labeling a message intent; expanding a house shorthand in a draft; keeping a clause identifier while rewriting a sentence. These behaviors are stable enough to learn from a labeled set under the guideline in force.

**Facts** are values a system of record currently holds. Examples: today’s branch hours, this season’s hours, the documents a circular currently requires, the status of a live claim. These values change without a change in house form.

Huyen’s *AI Engineering* states the same split in book language: fine-tuning is for form; RAG is for facts. Information-based failures happen when outputs are factually wrong or outdated. Behavior-based failures happen when the model ignores format, style, or the task. Huyen also notes that fine-tuning can worsen hallucinations if the data are poor, and that RAG and fine-tuning can combine.

OpenAI’s matrix is the operational twin. Context optimization for missing, stale, or proprietary knowledge. Model optimization for inconsistent format, tone, or reasoning. Start with a prompt and an evaluation set. Diagnose. Pull the matching lever.

Ovadia, Brief, Mishaeli, and Elisha compared unsupervised fine-tuning with retrieval for knowledge injection. Retrieval consistently outperformed fine-tuning on the knowledge-intensive tasks they measured, including knowledge the fine-tune had seen. Fine-tuning sometimes helped the base model and still lost to retrieval. That paper is about knowledge injection. It is evidence against baking hours into weights. It is not evidence against adapting leftover form.

Lewis and colleagues introduced RAG as a generator plus a retriever over a non-parametric store. The design goals included factual generation and provenance. Hours need provenance. A generated sentence about hours has no circular a coordinator can open.

**Leftover-failure test.** If the prompt already fills the form fields, adaptation is unnecessary weight. If the prompt fails form and the facts are already available by lookup, adaptation is the candidate. If the prompt fails because the fact was never retrieved, the repair is retrieval. If extra retrieved examples add noise to a form task the adapter already learned, OpenAI’s own Icelandic example showed accuracy can fall. Use the lever the failure names.

#### 7.12 Why hours-like knowledge stays retrievable

Keep the five properties. They are the heart of the day’s public fact. Teach them as a clock argument, not as a lab answer.

**Published.** A table or circular is the system of record. A sentence in weights is a copy.

**Scoped.** One branch can differ from another. One season can differ from the rest of the year. A single adapted model tends to average or to memorize the majority site.

**Dated.** Hours have an in-force window. A circular can supersede yesterday’s table. Retrieval can filter to the document that is in force. Tomorrow’s chapter will make that filter precise. Today the family decision is enough.

**Auditable.** A claimant or coordinator can be shown the cited hours. An adapted model can be shown only a sentence it generated.

**Cheap to change.** Updating a table is an operations act. Retraining, registering, evaluating, and rolling out an adapter is a release. Hours change more often than house form.

Add the calendar already in the case: Ramadan will change clinic hours after the four weeks. A fact that will change on a published calendar stays on the lookup path.

Add the memorization hazard. If last year’s letters contained last year’s hours, an adapter can memorize those hours. Fluency after a circular is then a stale copy. Retrieval cites the current table the morning after the circular.

The case already states that hours stay on retrieval. The lecture’s job is the why.

#### 7.13 Domain adaptation and preference form

The syllabus names domain adaptation. Teach it as leftover house behavior.

A domain line is client language: a shorthand a clerk uses, a specialty nickname, a draft that must keep a clause identifier. A preference pair is a draft and an edited form the house prefers. These are form and behavior. They can justify a prompt repair, a domain filter, or an adapter. They do not justify storing hours in weights.

A domain line used for training is not a scored slice. A scored slice has identifiers the evaluation can join. Mixing the two is an evaluation error.

Preference form still obeys residency. A draft that contains a name is identifying text. House style is not a reason to send that draft to the external model.

The lecture does not print the lab’s shorthand strings, clause identifiers, or preference edits.

#### 7.14 Evaluation gates for a customization day

Keep the eval loop. Add the OpenAI start: a prompt plus an evaluation set is the output of the first stage.

The prompt baseline is measured on the same slice the adapter will face. The adapter ships only if it beats that baseline and still meets cost, latency, privacy, and ownership gates. An average that hides a slice is not a ship decision.

On this day the course uses a field-match score for extraction and intent. The lecture does not print a score, a floor, or a held-out label. The price-cap file holds the floor. The slices hold the items. The engineer reads those files in the lab.

Latency and price sit beside quality. A more accurate adapter that misses the latency budget stays unshipped. A local path priced at the external rate is a quoting error.

OpenAI’s “good enough” discussion is useful as a business frame: name the cost of a failure, name the cost of a success, and decide where a human still owns the high-harm path. Do not import that guide’s example dollars into Amana or Al-Waha.

Training-set quality beats training-set size. QLoRA’s instruction-tuning study and OpenAI’s fine-tuning guidance both say this. Yesterday’s guideline-in-force labels are the quality gate. Last year’s guideline is the wrong teacher.

Keep a hold-out. Do not score the adapter on the letters it trained on. If the same person can appear in more than one letter, a person split is the honest split, as Week 1 already taught.

#### 7.15 Router and refusal

Keep the current router rules. Add the copy rule: the router inspects fields that travel with the task, not only the task name.

A router that allows identifying fields onto the external model has failed the ruling. A router that serves an unapproved hash has failed the register. A router that sends an hours question to a language model has failed the family. A router that sends a tabular score to a language model has failed the family.

Refusal is a successful path when the call is illegal. The residency note and the router have to agree.

Retrieved text, letter text, and user text remain untrusted. Today’s security lesson is disclosure and zone, not payload construction. OWASP LLM02:2025 is the public page for sensitive-information disclosure. NIST AI 600-1 treats memorization and leakage as privacy risks to measure. Cite 2025 for OWASP, as `sources.md` requires.

#### 7.16 What this day does not train

Say plainly: the morning serves a registered adapter. It does not ask the student to stand up a trainer, choose a public base from a hub, or send letters to a vendor fine-tune API. Rank fit, if present in the lab, is a quota check. Domain lines and preference edits, if present, are form. Hours stay on retrieval.

### Section 8. Worked example on the parallel case

Keep Amana Mutual. Walk the leftover-failure diagnosis instead of restating every rule.

The director wants one cloud fine-tune. The privacy office has closed that path. The team writes jobs and constraints before any model is called.

Split the jobs. Letter fields are extraction form. Message intent is classification form. Emergency wording hands off. Hours are retrieval. A later missed-inspection score is classical machine learning.

Score the weak prompt on the small local model. The prompt stays local. Identifying fields stay off the external model. The prompt is measured and left unserved. On letters it tends to return a default source type and a blank sub-type. On messages it tends to return a default intent. Those leftover form failures justify trying an adapter. Hours failures are fact failures. They leave retrieval in place. The cloud path stays closed.

Serve only the approved adapter row after confirming status, base, and zone. Copy the hash from the register. Refuse the unregistered cloud-tune fixture. Record that the cloud fine-tune is closed.

Read the quota from the finance file. A QLoRA-style fit is the candidate when a useful rank would otherwise miss the quota. The professional check is whether the fit stays inside the count. Do not invent Amana’s count.

Score the adapter on the same letter and message slices. Ship only if it beats the prompt and still meets price and latency. Price local tokens at the local rate.

Keep hours on retrieval. When Amana later publishes seasonal hours, operations updates the table. The next lookup cites the new hours. An adapter trained on last year’s letters would still carry last year’s hours until a new release replaced it.

Walk one leak: a claimant asks for hours and includes a name and a phone. Hours may be public. The name and phone remain identifying fields. The router refuses that payload on the external model.

Close with the revised memo and the residency note. The director still wants the vendor story. The team answers with the ruling, the register, the quota, the baseline, and the hours argument.

### Section 9. Judgment under client constraints

Keep the current constraint dialogues. Add three.

If a data scientist wants QLoRA because the paper fitted a large model on one GPU, the engineer separates the paper result from the client quota. The quota file is the constraint. The paper is a method.

If a vendor says the cloud-tune will delete the letters after training, the engineer still treats deletion promises as claims. The ruling closed the path. Copies in vendor telemetry, logs, and checkpoints are part of the residency map.

If a product manager wants hours inside the adapter “until RAG is ready,” the engineer refuses the temporary bake. A temporary store of a changing fact becomes the production store. Retrieval can start as a table lookup. It does not need a vector fashion project on this morning. Tomorrow will deepen citation. Today the family is already retrieval.

Keep the evidence-that-would-change-the-decision paragraph. A new ruling, a prompt that already cleared the form gate, or a catalog change can move the decision. Until then, the signed constraints stand.

### Section 10. How this appears in Al-Waha

Keep questions. Do not answer them. Use only already-released facts.

Keep the current questions. Add two that match the deepened lecture, still without lab answers:

- After the prompt is scored, how would you tell a leftover form failure from a missing-fact failure?
- Why must the served adapter’s base, zone, and status be read from the register before any hash is copied?

Keep the closing instruction: discover values in the lab files. Leave hashes, GPU counts, prices, scores, and held-out labels in those files.

Do not name problem identifiers, register identifiers, or family codes in this section. Those belong to the student copy after the lecture.

### Section 11. Failure modes

Keep the current list. Add:

**Treating PEFT as a fashion.** The engineer serves an adapter because the week says LoRA, without a leftover form failure.

**Merging without recording identity.** The engineer merges the adapter into the base and then cannot say which register row is serving.

**Loading an adapter onto the wrong base.** The engineer treats any LoRA file as portable. The config names a base. The register names a base. They have to match.

**Choosing rank for a larger machine.** The engineer copies a public tutorial rank. The quota cannot hold the fit.

**Training on last year’s guideline.** The engineer adapts form to labels yesterday already retired.

**Using domain lines as a scored slice.** The engineer reports a training-text match as an evaluation.

**Treating a vendor deletion promise as residency.** The engineer sends identifying letters to a closed zone because a contract sentence sounded final.

**Baking hours “temporarily.”** The engineer stores the current table in weights until retrieval is built. The circular arrives first.

Do not name the day’s hidden trap in facilitator language. The generic patterns above are enough.

### Section 12. Field checklist

Keep the current checklist. Add:

- Leftover failures were sorted into form, missing facts, or illegal calls before a lever was chosen.
- The adapter’s base, rank, target modules, zone, and status were read from the register and the adapter config, not from a slide.
- The fit stayed inside the quota after rank, batch, and quantization were chosen.
- Training text followed the guideline in force and stayed in the allowed zone.
- Domain adaptation, if used, changed house form and did not store hours.
- Every copy of an identifying field was named on the residency note.

Keep the last line: no hash, GPU count, price, score, held-out label, or marker string is pasted into a prompt, a ticket, or a shared note.

### Section 13. Artifact standard

Keep the revised approach memo and the residency note.

On the memo, add: the customization table names prompt, adapter, or retrieval; the served adapter is named by register identity; hours stay retrieval; domain adaptation, if claimed, is form; refused options include cloud fine-tune, unregistered hash, prompt left in service, and hours stored in weights.

On the residency note, add: copies include training sets, domain lines, preference pairs, prompts, traces, embeddings, adapter checkpoints, backups, and vendor telemetry. A public hours table is not a reason to treat a co-submitted name as public.

Keep the five catalog habits.

### Section 14. Bridge into the Student_Copy

Keep the current bridge. Do not add commands. Do not name packet hashes or quota values. Repeat: say which problem stays on retrieval, and why hours-like facts stay retrievable when they change. Say which hash is legal to serve, after reading the register. Leave values in the files that hold them.

### Section 15. Review, transfer, further reading

Keep the current review questions. Add:

10. What is the difference between a Houlsby bottleneck adapter and the course adapter on this day?
11. Why does a PEFT checkpoint need its named base?
12. Why can QLoRA keep a useful rank inside a quota that a full-precision fit would miss?
13. What does the OpenAI accuracy matrix ask you to diagnose before you fine-tune?
14. Why is an alias or a vendor slide not a serving identity?
15. Why can a public hours question still leak identifying fields?

Keep the transfer prompt. It already asks for a form task, an hours-like fact, a register rule, and a residency rule. Add: name the leftover failure that would justify the adapter.

Rewrite further reading with URLs and one-sentence summaries. Include Hu 2021, Dettmers 2023, PEFT docs, OpenAI accuracy matrix, Huyen, Ovadia, Lewis RAG, MLflow registry, Kubernetes ResourceQuota, Carlini, OWASP LLM02:2025, NIST AI 600-1, SDAIA generative-AI guidance as background, and the course frameworks page.

Keep the bridge to tomorrow: the index has to cite an in-force document the asker may see. Hours stay on retrieval. Today’s residency note is the map that retrieval still has to obey.

---

## 7. What to keep from the current chapter

The current chapter is not a failed draft. Keep these strengths.

The Amana Mutual vignette is the right parallel case: regulated intake, public brochure model, closed cloud tune, hours as a published table.

The decision rules already match the frameworks page. Start with family. Score the prompt. Adapt for form. Retrieve for facts. Train only where the ruling allows. Serve only an approved row. Fit the quota. Price the path you will call. Refuse identifying fields on the external model. Keep Week 1 families. Record residency as fields and zones. Hand emergency wording to a human.

The five hours properties are already the right teaching. Deepen them. Do not replace them.

The spoiler fence is already in the chapter’s own sentences. Keep those sentences.

The artifact standard is already at catalog bar. Add copies and register identity. Do not rewrite the catalog.

The Al-Waha section already asks and does not answer. Keep that discipline when adding questions.

---

## 8. Word budget for the rewrite

Current chapter: 6,210 words. Ceiling: 6,500. Room: about 290 words if nothing is cut. That is not enough for the missing mechanisms.

Recommended cuts, in order:

1. Shorten Section 8 where it restates Section 6.
2. Shorten Section 2 where it restates Week 1 Day 2.
3. Shorten Section 11 where a failure mode repeats a decision rule.

Recommended growth:

- Section 7 grows by roughly 1,200 to 1,600 words of mechanism.
- Sections 5, 6, 9, 11, and 15 grow modestly.
- Net target: 6,400 to 6,500 words.

If the instructor later allows this technical day to exceed 6,500, the first extra words should go to LoRA identity, QLoRA memory, and the accuracy matrix. They should not go to a longer vignette.

The 8,000 to 11,000 word request for this plan is the research document. The lecture chapter itself stays inside the book’s chapter band.

---

## 9. Instructor notes

Lecture from the spine. Spend the extra minutes on Section 7: leftover-failure diagnosis, LoRA identity, QLoRA as a quota fit, register hash, residency copies, and the hours clock.

Do not walk the lab. Do not open the register on the board. Do not write the two knowledge answers. Do not fill the nine Al-Waha families.

A useful board picture is three columns: prompt, adapter, retrieval. Beside them, two stamps: register and residency. Under the picture, one question: what failed on the prompt, form or fact?

A second board picture is the OpenAI matrix in course words: context lever versus model lever. Hours sit on the context lever. Source type sits on the model lever after the prompt fails.

After the lab, a short debrief can ask what the ruling closed, what the register allowed, and why hours stayed on retrieval. The lecture book does not script that debrief.

---

## 10. Source notes the rewriter should keep honest

**Hu 2021.** Frozen base, low-rank update, merge without extra latency, small checkpoints, rank as a capacity choice. Paper figures about GPT-3 are paper figures.

**Dettmers 2023.** 4-bit frozen base, LoRA in higher precision, NF4, double quantization, paged optimizers, all-linear adapters for 16-bit parity. Paper GPU-memory figures are paper figures.

**PEFT docs.** Family of methods; LoRA config fields; checkpoint files; merge versus swappable adapters; quantization plus LoRA. Tutorial ranks in the docs are examples, not client ranks.

**OpenAI accuracy matrix.** Prompt and evals first. Context lever versus model lever. Levers stack. Extra RAG can hurt a form task. Fine-tune data must match production form. Hosted fine-tune product status can change; the matrix remains the teaching object.

**Huyen.** RAG for facts, fine-tuning for form. Prompt first. Fine-tuning is an investment. PEFT, quantization, and checkpointing are memory levers. Summarize. Do not paste the book.

**Ovadia 2023/2024.** Retrieval beat unsupervised fine-tuning for knowledge injection on the tasks measured. Use as evidence for hours-on-retrieval, not as a ban on form adaptation.

**Lewis 2020.** Parametric plus non-parametric memory; provenance. Tomorrow owns citation mechanics.

**MLflow.** Name, version, lineage, tag, alias. Course serving identity remains the approved hash.

**Kubernetes quota.** Hard cap, extended GPU resource, reject on exceed. Public analog, not the client’s cluster diagram.

**Carlini 2021.** Verbatim training-data extraction, including names and phones. Reason to scan training text and to treat adapter weights as copies.

**OWASP LLM02:2025 and NIST AI 600-1.** Disclosure and memorization as measurable risks.

**SDAIA / NDMO / PDPL.** Public background. Classification, public-only generative-tool use, transfer conditions. Not course law. Not legal advice.

**HIPAA minimum necessary and GDPR transfers.** US and EU teaching baselines. Background only.

---

## 11. Continuity map

| Earlier or later page | What Day 02 must carry | What Day 02 must not steal |
| --- | --- | --- |
| Week 1 Day 02 | Families, baseline, fine-tune versus retrieval | The nine Al-Waha family answers |
| Week 2 Day 04 | Probe reports registered hash | Deploy commands |
| Week 3 Day 01 | Person-level data, guideline in force, scan, classification | Identity-rule answers |
| Week 3 Day 02 lab | Decision, not steps | Hashes, GPU counts, prices, scores, gold labels |
| Week 3 Day 03 | Hours stay retrieval; residency still binds | Citation, audience, in-force filters |
| Week 3 Day 04 | Same-slice remeasure | Benchmark report |
| Week 4 Day 01 | Copies and deletion | DPIA answers |
| Week 4 Day 03 | Quota as a hard limit | Shared serving-pool numbers |

---

## 12. Acceptance test for a later rewrite

A rewrite of `Day 02.md` is ready when all of the following are true.

1. The fifteen-part spine is intact.
2. Amana Mutual remains the worked example. Al-Waha remains questions.
3. LoRA is taught as frozen base, low-rank update, init, scaling, target modules, merge, and named base.
4. QLoRA is taught as NF4-style storage, higher-precision compute, LoRA training, and a quota fit.
5. PEFT is taught as the family, and the course adapter word stays stable.
6. The OpenAI matrix and Huyen’s facts-versus-form split are summarized in course words.
7. The register is taught as serving authority, with hash, base, zone, and status.
8. Residency names fields, zones, and copies.
9. GPU quota is taught as a hard reject. No client count appears.
10. Hours staying on retrieval is taught with the five properties and the change clock.
11. No hash, GPU count, price, score, F1, gold label, check string, or lab command appears.
12. Further reading includes the primary URLs in Section 4.
13. Length stays inside 4,000 to 6,500 words unless the writing standard is explicitly changed.
14. The chapter still says the lab selects a registered row and does not run a training loop.

---

## 13. Bottom line for the rewrite

The current chapter already knows the day’s decision: adapt form, retrieve facts, keep the ruling. The missing work is professional mechanism. A student who finishes the rewritten chapter should be able to explain LoRA as a named, mergeable, base-bound artifact; QLoRA as a quantized fit under a hard GPU quota; PEFT as the family; the accuracy matrix as the diagnostic; the register as serving authority; residency as fields, zones, and copies; and hours as a published, dated, citable fact. The student should still have to open the lab files to learn the hash, the quota, the price, the score, and the held-out labels.
