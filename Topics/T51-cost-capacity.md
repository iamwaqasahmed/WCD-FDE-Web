# T51 — Cost, capacity, and procurement timing

This topic is about **estimating cost before build, measuring it with quality, and buying against a real date**. The decision it trains is: which capacity plan and which rent-or-buy choice the deadline allows.

## 1. What this topic is, and the decision it trains

Token and inference cost is estimated in design, measured with quality, and tracked against budget. Chat keeps a reserve when a batch runs. A purchase that cannot arrive in time loses to a rental that can.

## 2. Why an FDE needs it

A campaign surge and a price change can break a design that was cheap yesterday.

## 3. Learning objectives

- Estimate cost per completed task.
- Plan quota and cold start.
- Keep a reserve for the live path.
- Choose rent versus buy against a date.

## 4. Prerequisites

[T04 Metrics](T04-outcome-metrics.md), [T29 LLM fundamentals](T29-llm-fundamentals.md).

## 5. Mental model

Capacity is a shared pool. Today's price is not yesterday's price. Lead time is a constraint.

## 6. Decision rules

1. Estimate before build.
2. Measure cost with quality.
3. Reserve capacity for the live desk.
4. Pre-scale before the peak if cold start would miss the budget.
5. Rent if buy cannot arrive in time.

## 7. Foundations at working depth

Batching, quota, tokens per second, SAR or the client's currency. Procurement lead time.

## 8. Worked example on a parallel case

A campaign backlog and a live desk share a GPU pool. Chat keeps a reserve. A hardware purchase with a sixteen-week lead time loses to a rental before the deadline.

## 9. Judgment under client constraints

Finance owns the date. The FDE writes the trade-off.

## 10. Where this appears in an FDE engagement

Adaptation price caps, surge day, and the rent-versus-buy note.

## 11. Failure modes

- No reserve for chat.
- Yesterday's price.
- Buy that misses the date.

## 12. Field checklist

- Estimate written.
- Reserve named.
- Today's price used.
- Lead time checked.

## 13. Artifact or evidence

A capacity table and a rent-versus-buy note.

## 14. Course lookup

Week 3 Day 02. Week 4 Day 03 and Day 04.

## 15. Review, transfer, and further reading

1. Why must chat keep a reserve?
2. When does rent beat buy?

Transfer: name one deadline at work and the lead time of the preferred purchase.

Further reading: FDE Council framework notes on token cost; client finance calendar.

## 16. Instructor slide spine

1. Estimate, measure, track.
2. Shared quota.
3. Chat reserve.
4. Today's price.
5. Rent versus buy.
6. Capacity table.
