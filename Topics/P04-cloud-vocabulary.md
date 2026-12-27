# P04 — Cloud vocabulary for non-engineers

This prep topic gives non-engineers the words needed to follow a deploy conversation. The decision it trains is: which place a system runs, who may enter, and where a secret lives.

## 1. What this topic is, and the decision it trains

**Cloud** here means rented or private compute, storage, and identity. A **region** is a place. **IAM** is who may do what. A **VPC** is a private network. A **secret** is a credential that must not sit in a prompt or an image.

## 2. Why an FDE needs it

Product managers and consultants sit in deploy reviews. They need the words, not a certification.

## 3. Learning objectives

- Define region, identity, network, image, and secret.
- Ask where data is processed.
- Ask how rollback works.

## 4. Prerequisites

[P01](P01-technical-english.md).

## 5. Mental model

Place, identity, network, artifact, secret.

## 6. Decision rules

1. Ask which zone.
2. Ask which identity.
3. Ask where secrets live.
4. Ask what the probe checks.
5. Ask how to roll back.

## 7. Foundations at working depth

Public cloud versus private cloud. Container as a packaged app. Pipeline as the path from commit to deploy.

## 8. Worked example on a parallel case

A benefits portal deploys to a private region. The public model is a different place. The reviewer asks which fields may go there.

## 9. Judgment under client constraints

A vendor default region may be the wrong place.

## 10. Where this appears in an FDE engagement

Before Week 2 Day 04. Then [T11](T11-cloud-containers-cicd.md) and [T43](T43-hybrid-environments.md).

## 11. Failure modes

- Treating cloud as one public bucket.
- Secrets in slides.
- No rollback question.

## 12. Field checklist

- Zone asked.
- Identity asked.
- Secret asked.
- Rollback asked.

## 13. Artifact or evidence

Five questions for a deploy review.

## 14. Course lookup

Before Week 2 Day 04.

## 15. Review, transfer, and further reading

1. What is a region?
2. Where should a secret live?

Transfer: ask those five questions of one system at work.

Further reading: [T11](T11-cloud-containers-cicd.md); NIST SP 800-145.

## 16. Instructor slide spine

1. Place.
2. Identity.
3. Network.
4. Artifact.
5. Secret.
6. Five review questions.
