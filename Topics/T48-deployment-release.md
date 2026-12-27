# T48 — Deployment, serving, and release

This topic is about **shipping a named, probed, hashed service**. The decision it trains is: what is shipping, how to undo it, and what the probe must report.

## 1. What this topic is, and the decision it trains

A release has an artifact identity, a hash, a probe, an environment split, secrets, and a rollback target. "Deployed successfully" with no version is not a deployment note.

## 2. Why an FDE needs it

Operators need steps and a rollback. A container running as root, or a log line with an identifier, is a failed release.

## 3. Learning objectives

- Name the artifact and hash.
- Expose a health probe.
- Separate dev and prod secrets.
- Write rollback steps.

## 4. Prerequisites

[T11 Cloud, containers, and CI/CD](T11-cloud-containers-cicd.md).

## 5. Mental model

Build, release, run. Config is not the image. The probe reports health and the model hash.

## 6. Decision rules

1. Pin the digest or hash.
2. Probe readiness and liveness.
3. Secrets from a manager, not the image.
4. Non-root.
5. Rollback target named.
6. Smoke first.

## 7. Foundations at working depth

12-factor config. Image digests. Kubernetes probes. Production readiness review.

## 8. Worked example on a parallel case

A permit service ships with a probe that reports the model hash. Rollback returns the previous hash.

## 9. Judgment under client constraints

The private-cloud URL is the target. The public model is not the deploy zone for private data.

## 10. Where this appears in an FDE engagement

Deploy day, change day, and serving day.

## 11. Failure modes

- Tag instead of digest.
- No probe.
- Secrets in the image.
- No rollback.

## 12. Field checklist

- Hash named.
- Probe live.
- Secrets split.
- Rollback written.
- Smoke passed.

## 13. Artifact or evidence

A deployment note: identity, scope, evidence, go/no-go, monitoring, rollback, operator steps.

## 14. Course lookup

Week 2 Day 04. Week 4 Day 03.

## 15. Review, transfer, and further reading

1. What must the probe report?
2. What does rollback change?

Transfer: write the rollback target of one service at work.

Further reading: 12-factor app; Kubernetes probes; Google SRE launch checklist.

## 16. Instructor slide spine

1. Named artifact.
2. Hash and probe.
3. Secrets split.
4. Rollback.
5. Deployment note.
