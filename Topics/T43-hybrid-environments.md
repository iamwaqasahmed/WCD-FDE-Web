# T43 — Hybrid, private, and restricted environments

This topic is about **where a system may run, and where a field may be processed**. The decision it trains is: which zone holds the work, and which copies count.

## 1. What this topic is, and the decision it trains

A **zone** is a place a system can run. **Residency** is where a field is allowed to be stored and processed. A hybrid design uses more than one place. Logs, traces, embeddings, backups, and vendor telemetry are part of the residency map. The prompt is not the only copy.

## 2. Why an FDE needs it

Government and regulated clients often keep sensitive data in a private cloud or on-premises, and allow a public model only for public content. Air-gapped sites have no open internet path.

## 3. Learning objectives

- Draw zones and trust boundaries.
- Map every copy of a sensitive field.
- Design for restricted networks.
- Refuse a public model for private fields.

## 4. Prerequisites

[T11 Cloud and containers](T11-cloud-containers-cicd.md), [T10 Networking](T10-linux-networking.md).

## 5. Mental model

Classify the field. Name the allowed zone. Follow every copy: prompt, log, index, cache, backup, vendor.

## 6. Decision rules

1. Sensitive identifiers stay in the allowed zone.
2. A public model is for content classed as public.
3. Private-by-default networking.
4. Restricted environments cannot assume open egress.
5. The residency map includes secondary stores.

## 7. Foundations at working depth

NIST private cloud as exclusive organizational use. VPC, private endpoints, egress proxies. On-prem and air-gap: offline install, local models, no phone-home.

## 8. Worked example on a parallel case

A benefits authority runs a private cloud for claimant files and a public model for public leaflets. Embeddings of claimant letters stay in the private zone. The public model never sees those letters.

## 9. Judgment under client constraints

A vendor default region may be outside the allowed zone. The FDE stops and asks for the ruling.

## 10. Where this appears in an FDE engagement

Arrival zones, adaptation residency, deploy URL, and deletion.

## 11. Failure modes

- Prompt-only residency.
- Embeddings forgotten.
- Public model for private text.
- Design that assumes open internet.

## 12. Field checklist

- Zones drawn.
- Fields classified.
- Copies mapped.
- Public model limited.
- Restricted path designed.

## 13. Artifact or evidence

A zone and residency map.

## 14. Course lookup

Week 1 Day 01. Week 3 Day 02. Week 2 Day 04.

## 15. Review, transfer, and further reading

1. Why is the prompt not the only copy?
2. What changes in an air-gapped site?

Transfer: draw the zones of one system at work.

Further reading: NIST SP 800-145; the client's residency ruling.

## 16. Instructor slide spine

1. Zone and residency.
2. Copies count.
3. Public model for public content.
4. Restricted networks.
5. Benefits authority map.
6. Artifact: residency map.
