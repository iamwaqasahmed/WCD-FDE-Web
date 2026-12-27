# T34 — Model adaptation, LoRA, and the model register

This topic is about **when to change a model's behavior, and which artifact may be served**. The decision it trains is: prompt versus retrieval versus adapter, and the rule that only a registered approved hash may run.

## 1. What this topic is, and the decision it trains

**Fine-tuning** changes a model's weights on curated examples. **PEFT** is parameter-efficient fine-tuning: add a small set of weights instead of changing every weight. **LoRA** is low-rank adaptation, the common PEFT method. **QLoRA** is a quantized fit used when the GPU quota is tight.

An **adapter** is that small added set of weights. A **model register** is the system of record for what may be served. An alias, a slide, or an unapproved hash is not that row.

The decision: leave the weights alone, retrieve, or adapt; and refuse to serve anything the register does not approve.

## 2. Why an FDE needs it

Clients ask to "train it on our data" when the real failure is a missing circular or a bad prompt. Adaptation is for leftover form or behavior after a prompt baseline. It is not the default for missing facts. Serving an unregistered artifact is an operations and safety failure.

## 3. Learning objectives

- Separate prompt, retrieval, and adaptation.
- Explain LoRA and QLoRA without running a training lecture.
- Use a register, quota, price, and residency as gates.
- Refuse an unapproved hash.

## 4. Prerequisites

[T31 Prompt versus retrieval versus adaptation](T31-prompt-retrieve-adapt.md), [T29 LLM fundamentals](T29-llm-fundamentals.md), [T43 Hybrid environments](T43-hybrid-environments.md).

## 5. Mental model

Facts that change stay retrievable. Form failures that remain after a prompt baseline may justify an adapter. The register names the base model, the adapter, the hash, the approval, and the zone. Serving reads the register. It does not read a notebook path.

## 6. Decision rules

1. Measure the prompt baseline first.
2. If the failure is a missing or changed fact, retrieve.
3. If the failure is leftover form or behavior, consider an adapter.
4. Fit only inside quota, price, and residency.
5. Register the artifact. Serve only an approved hash.
6. Keep the prompt baseline as the rival the adapter must beat.
7. A public fine-tune of private data is closed when residency forbids it.

## 7. Foundations at working depth

LoRA adds low-rank matrices. Rank is how wide those matrices are. QLoRA quantizes the base so the fit can stay inside a small GPU quota. The FDE does not need to derive the papers. The FDE needs to know that rank, quota, and price are gates, and that a fit that cannot be registered is not a deployment.

The register row should carry: name, base, hash, training data class, evaluation score, approver, zone, and status. Rollback means serving the previous approved hash, not "the last file on disk."

## 8. Worked example on a parallel case

A factory spare-parts desk wants part codes written in the plant's house style. The prompt baseline already extracts the code from public catalog text. The leftover failure is style: the model writes "bearing 12" instead of the plant code form.

Hours and stock stay on retrieval and tools. The FDE considers a LoRA adapter on the local small model, inside the GPU quota and the price cap. The public cloud fine-tune is closed because the sample letters contain supplier identifiers.

The adapter is registered only after it beats the prompt baseline on the held-out slice and the hash is approved. The serving path refuses any other hash.

## 9. Judgment under client constraints

A vendor may offer to fine-tune on the client's data in a public region. Residency can close that path even if the score would rise. A team may want to serve "the latest notebook." The register wins.

## 10. Where this appears in an FDE engagement

Approach day names fine-tuning as a later family. Adaptation day applies the ruling. Serving day loads only the registered hash. Incident day reads the hash from the probe.

## 11. Failure modes

- Fine-tuning to teach facts that belong in retrieval.
- Serving an unregistered hash.
- Ignoring quota and price.
- Sending private samples to a public fine-tune.
- No prompt baseline.

## 12. Field checklist

- Prompt baseline scored.
- Failure class named: fact or form.
- Quota, price, residency checked.
- Register row approved.
- Serving pinned to the hash.
- Rollback hash named.

## 13. Artifact or evidence

A **residency and register note**: what may be adapted, where, which hash may be served, and which path is closed.

## 14. Course lookup

Week 3 Day 02. Returns on Week 4 Day 03 when adapters are served under quota.

## 15. Review, transfer, and further reading

1. When is an adapter the wrong tool?
2. What does the register own?
3. Why must the prompt baseline remain?

Transfer: name one "train it on our data" request. Classify the failure as fact or form.

Further reading: Hu et al., LoRA, 2021; Dettmers et al., QLoRA, 2023; Chip Huyen, *AI Engineering*.

## 16. Instructor slide spine

1. Prompt, retrieve, adapt.
2. Facts stay retrievable.
3. LoRA and QLoRA as gated fits.
4. Register is the system of record.
5. Only an approved hash is served.
6. Factory desk: style adapter; hours stay on retrieval.
7. Residency can close a public fine-tune.
8. Artifact: register and residency note.
