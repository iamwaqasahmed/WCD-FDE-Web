# T66 — Production model serving

This topic is about **serving a registered model under quota, latency, and cold start**. The decision it trains is: how chat and batch share a pool, and which hash is live.

## 1. What this topic is, and the decision it trains

**Serving** is the production path that turns a request into tokens. Batching, prefill and decode, quota, and cold start decide whether the live desk holds its latency.

## 2. Why an FDE needs it

A campaign batch can starve chat. A cold start can miss the first requests of a peak.

## 3. Learning objectives

- Explain batching and cold start.
- Reserve capacity for chat.
- Serve only a registered hash.
- Record tokens per second and cost.

## 4. Prerequisites

[T48 Deployment](T48-deployment-release.md), [T51 Cost and capacity](T51-cost-capacity.md), [T34 Model register](T34-lora-model-register.md).

## 5. Mental model

The serving pool is shared. Chat keeps a reserve. The probe reports the hash.

## 6. Decision rules

1. Serve the registered hash only.
2. Reserve chat capacity.
3. Pre-scale if cold start would miss the budget.
4. Keep private work in the private zone.
5. Record today's price.

## 7. Foundations at working depth

Prefill versus decode. Continuous batching. vLLM and similar engines as production machinery, not as a certification track. Paged attention as a serving idea.

## 8. Worked example on a parallel case

Chat and a nightly batch share GPUs. Chat keeps a reserve. The batch does not go to a public model because it is faster today.

## 9. Judgment under client constraints

Residency beats a faster public endpoint.

## 10. Where this appears in an FDE engagement

Surge day.

## 11. Failure modes

- Unregistered hash.
- No chat reserve.
- Public model for private batch.

## 12. Field checklist

- Hash.
- Reserve.
- Cold start plan.
- Zone.
- Capacity table.

## 13. Artifact or evidence

Capacity and serving note.

## 14. Course lookup

Week 4 Day 03.

## 15. Review, transfer, and further reading

1. Why keep a chat reserve?
2. What must the probe report?

Transfer: name the live path and the batch path of one model at work.

Further reading: vLLM public docs as background; client quota note.

## 16. Instructor slide spine

1. Serving is production.
2. Registered hash.
3. Batching and cold start.
4. Chat reserve.
5. Zone.
6. Capacity note.
