# P04 — Cloud vocabulary for non-engineers

This prep topic gives non-engineers the words needed to follow a deploy conversation. The decision it trains is: which place a system runs, who may enter, and where a secret lives.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

**Cloud** here means rented or private compute, storage, and identity. NIST Special Publication 800-145 describes cloud as a model for providing computing resources on demand. A **public cloud** is provisioned for open use. A **private cloud** is provisioned for exclusive use by one organization. A **region** is a place. **IAM**, identity and access management, is who may do what. A **VPC**, virtual private cloud, is a private network. A **secret** is a credential that must not sit in a prompt, a slide, or an image. A **container image** is a packaged application. A **pipeline** is the path from commit to deploy.

The decision this topic trains has four parts.

1. **What to ask.** Which zone. Which identity. Where secrets live. What the probe checks. How to roll back.
2. **What to refuse.** Refuse treating cloud as one public bucket. Refuse a secret on a slide. Refuse a vendor default region as automatically the right place. Refuse "deployed" with no version and no rollback.
3. **What evidence would change a review.** A named region. A named identity. A secret store. A probe result. A rollback target. A residency rule.
4. **What a weak reviewer does instead.** Nods at "it is in the cloud." Skips the secret question. Skips rollback. Treats a URL as proof of the approved artifact.

A **claim**, in this library, is their sentence, or a figure they published. A **request** is what you will do next. A **fact** is a sentence you can point at in a file, a log, or a measurement you hold. "It is secure in the cloud" is a claim until zone, identity, and secret path can be pointed at. A **zone** is a place a system can run. **Residency** is where a field is allowed to be stored and processed.

The topic is done when you can sit in a deploy review and ask the five questions without needing a certification.

## 2. Why an FDE needs it

Product managers and consultants sit in deploy reviews. They need the words, not a certification. A forward deployed engineer leaves a system the client can run. That system runs somewhere, under some identity, with secrets somewhere. A reviewer who cannot ask where data is processed cannot protect residency.

[T11](T11-cloud-containers-cicd.md) takes cloud, containers, and CI/CD to working depth. [T43](T43-hybrid-environments.md) takes zones and copies further. This prep page is the vocabulary floor.

The mixed cohort includes non-engineers. Every later deploy morning still assumes these words.

## 3. Learning objectives

By the end of this topic you should be able to do the following.

1. Define region, identity, network, image, and secret.
2. Distinguish public cloud, private cloud, and hybrid at a vocabulary level.
3. Ask where data is processed.
4. Ask which identity may deploy and which identity may read secrets.
5. Ask where secrets live.
6. Ask what the probe checks.
7. Ask how rollback works.
8. Treat a vendor default region as a claim until the residency rule is named.
9. Produce five questions for a deploy review.
10. Know when to open T11 and T43.

## 4. Prerequisites

[P01](P01-technical-english.md). You need to treat a vendor sentence as a claim until a zone and a residency rule are named.

Later: [T11](T11-cloud-containers-cicd.md), [T43](T43-hybrid-environments.md), [T48](T48-deployment-release.md).

## 5. Mental model

Hold five words: place, identity, network, artifact, secret.

**Place.** Region, site, zone. Where the process runs and where the field may be stored.

**Identity.** Who may build, push, pull, deploy, and read secrets. A human and a workload are different identities.

**Network.** VPC or equivalent private network. What may enter. What may leave.

**Artifact.** The image or package that runs. A friendly name is a pointer. The digest or hash is the bytes.

**Secret.** A credential. It lives in a manager. It does not live in a slide, a prompt, a repository, or an image layer.

```text
place     ->  which zone and region
identity  ->  who may act
network   ->  who may enter
artifact  ->  which bytes run
secret    ->  where the credential lives
probe     ->  what health and version are reported
rollback  ->  which previous artifact returns
```

Public cloud versus private cloud is a place question. A container is a packaged app. A pipeline is the path from commit to deploy. Those sentences are enough to follow a review. T11 carries the shipping path.

## 6. Decision rules

1. **Ask which zone.** Weak move: accept "the cloud" as a place.
2. **Ask which identity.** Weak move: a shared administrator account as normal.
3. **Ask where secrets live.** Weak move: a secret on a slide.
4. **Ask what the probe checks.** Weak move: a green URL with no version.
5. **Ask how to roll back.** Weak move: deploy with no previous artifact named.
6. **Ask where data is processed.** Including logs, backups, and vendor telemetry. Weak move: prompt-only residency.
7. **Treat a vendor default region as a claim.** Weak move: accept the default as the residency ruling.
8. **Keep public and private apart.** A public model is a different place from a private cloud. Weak move: one bucket for every field.
9. **Ask which bytes are running.** Weak move: a friendly name with no digest.
10. **Write the five questions.** Weak move: a review with no record.

Evidence that would change a review includes a residency ruling, a named region, a secret-store path, a probe that reports the hash, and a rollback target. A vendor brochure leaves the five questions open.

## 7. Foundations at working depth

### 7.1 Cloud as a teaching word

NIST SP 800-145 is public background. Cloud, in that definition, is on-demand network access to a shared pool of configurable resources. This page uses the word more loosely, as practitioners do, to include private organizational compute. The client's zone map remains the rule for where a given field may be stored and processed.

### 7.2 Region and zone

A **region** is a geographic place a provider names. An **availability zone** is a smaller failure boundary inside a region. A **zone**, in this library, is a place a system can run: public cloud, private cloud, on-premises, restricted site. Ask which of those words the speaker means.

### 7.3 Identity and IAM

IAM is the set of rules for who may do what. Authentication is proof of identity. Authorization is permission to do a named act. Sign-in is not authorization. Least privilege is the smallest useful grant. A pipeline identity that can also read production secrets is a refused identity. T11 carries the grants. This page asks the question.

### 7.4 Network and VPC

A VPC is a private network in a cloud. Private-by-default is a common client rule. A public subnet for internal inventory is a refused place. Restricted sites may have no open internet path. [T10](T10-linux-networking.md) and [T43](T43-hybrid-environments.md) go further.

### 7.5 Image, container, registry

An image is an executable bundle. A container is one running copy. A registry stores images. The pipeline promotes the bytes that were tested. A tag can move. A digest names the bytes.

### 7.6 Pipeline

CI builds and tests. CD keeps a named artifact ready to promote. The pipeline is the path. A laptop process copied onto a server can start a demo. A production path needs a recorded artifact, identity, and gate.

### 7.7 Secrets

A secret is a password, key, or token. It belongs in a secret manager. Production secrets stay out of development. Secret values stay off logs, notes, prompts, and slides. [T12](T12-coding-assistants.md) carries the prompt rule.

### 7.8 Probe and rollback

A **probe** is the health check on a deployed service. It should report health and, when a model is served, the model hash. **Rollback** returns the previous named artifact. Ask both questions. [T48](T48-deployment-release.md) carries release.

### 7.9 Residency and copies

Residency is where a field may be stored and processed. Logs, traces, embeddings, backups, and vendor telemetry are copies. The prompt is not the only copy. Ask where each copy sits. T43 carries the map.

### 7.10 Five review questions

1. Which zone and region?
2. Which identity deploys, and which identity reads secrets?
3. Where do secrets live?
4. What does the probe check, including version or hash?
5. How do we roll back, and to which artifact?

A sixth useful question: where is this field processed, including copies?

### 7.11 Environments

Development, test, and production are different places even inside one cloud. Production secrets stay out of development. A demo environment is not production. Ask which environment the URL belongs to. A green demo URL is not a production deploy.

### 7.12 Logs as copies

A log line can hold an identifier or a field. Ask where logs are stored and who may read them. Prompt-only residency is unfinished. [T43](T43-hybrid-environments.md) carries the map. This page asks the question.

### 7.13 What a non-engineer is not asked to do

You are not asked to write IAM policy, size a cluster, or choose a Kubernetes object. You are asked to hear whether place, identity, secret, probe, and rollback have answers a person can point at. If the answer is a slogan, the review is unfinished.

### 7.14 Words that collide

"Container" can mean a C4 container or a Docker container. Ask which. "Cloud" can mean public, private, or "somewhere not on my laptop." Ask which. "Deployed" can mean a URL answered. Ask which bytes and which environment. [T58](T58-architecture-decisions.md) carries the drawing. This page carries the vocabulary.

### 7.15 After the review

Write the five answers or the open items. Date the note. A review that lives only in memory will be retold as "they said it was fine." A non-engineer is not asked to write IAM policy. The reviewer is asked to hear whether place, identity, secret, probe, and rollback have answers a person can point at. If the answer is a slogan, the review is unfinished. Ask the five questions again when the zone, the identity, or the secret path changes.

### 7.16 Five questions in a deploy review

Ask which zone holds the work. Ask which identity the service uses. Ask where secrets live. Ask what the probe checks. Ask how to roll back. A vendor default region may be the wrong place. A secret on a slide is a failed review. [T11](T11-cloud-containers-cicd.md) and [T43](T43-hybrid-environments.md).

Public cloud, private cloud, and a restricted zone are different places. A public model is a different place from the client's private region. Ask which fields may go to which place.

### 7.17 Place, identity, network, artifact, secret

A region is a place. IAM is who may do what. A VPC is a private network. A container is a packaged app. A pipeline is the path from commit to deploy. A secret lives in a secrets manager, not in a prompt or an image. Ask how rollback works. Ask what the probe checks. [T11](T11-cloud-containers-cicd.md).

A non-engineer in a deploy review needs these words. A certification is not required. The five questions are the floor.

## 8. Worked example on a parallel case

A benefits portal deploys to a private region. The public model is a different place. The invented facts belong to this parallel case. Claimant files sit in the private cloud. Public leaflets may be answered from a public model.

A reviewer who only asks "is it in the cloud?" learns nothing. The five questions:

1. Which zone? Private region for claimant files. Public model only for leaflets.
2. Which identity? The pipeline identity deploys. A separate runtime identity reads secrets. No shared admin.
3. Where do secrets live? The client's secret manager. Not the image. Not the slide.
4. What does the probe check? Health, and the registered model hash.
5. How to roll back? The previous approved artifact, named in the deployment note.

The reviewer also asks which fields may go to the public model. The answer is leaflets classed as public. Claimant files stay. A vendor default region in another country is a claim until the residency rule is read.

## 9. Judgment under client constraints

A vendor default region may be the wrong place. Stop and ask for the ruling.

A demo in a public region can look like progress and still violate residency. Label it as a demo. Do not treat it as the deploy zone.

A non-engineer reviewer is not asked to configure IAM. The reviewer is asked to hear whether the five questions have answers.

Legal and residency rulings stay with the client's counsel and data-protection owner. This page is vocabulary, not legal advice.

## 10. Where this appears in an FDE engagement

Before Week 2 Day 04. Then [T11](T11-cloud-containers-cicd.md) and [T43](T43-hybrid-environments.md). Also in any deploy review a product manager or consultant attends.

The running rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course.

On a later client, ask the five questions.

## 11. Failure modes

**Cloud as one public bucket.** Place unnamed.

**Secrets in slides.** Credential leaked.

**No rollback question.** Deploy with no undo.

**Default region accepted.** Residency skipped.

**URL as proof.** Version unnamed.

**Shared admin identity.** Least privilege skipped.

**Prompt-only residency.** Copies forgotten.

**Public model for private fields.** Zone rule broken.

**Certification chase.** Words needed, exam not required.

**Review with no record.** The five questions never written.

A weak reviewer nods. A stronger reviewer asks place, identity, secret, probe, and rollback.

## 12. Field checklist

- Zone asked.
- Region asked.
- Identity asked.
- Secret asked.
- Probe asked.
- Rollback asked.
- Processing place asked, including copies.
- Public versus private kept apart.
- Default region treated as a claim.
- Five questions written.

## 13. Artifact or evidence

Five questions for a deploy review, with the answers the team could point at, or the open items.

**Must contain.** Zone. Identity. Secret path. Probe. Rollback. Date.

**Must not claim.** That "in the cloud" is a place. That a slide may hold a secret. That a default region is a residency ruling.

**Traceability.** A later reader can see which questions were answered and which remain open.

## 14. Course lookup

Before Week 2 Day 04. Then T11 and T43.

Open this topic when a rehearsal morning uses the idea. The day's files stay the lab. This topic does not unlock a day and does not contain lab answers.

## 15. Review, transfer, and further reading

### Review

1. What is a region?
2. Where should a secret live?
3. What are the five review questions?
4. How do public cloud and private cloud differ as places?
5. Why is a vendor default region a claim?
6. What should a probe check?
7. Why is the prompt not the only copy?
8. What is a digest?
9. Why is this page not a certification?
10. When do you open T11?

### Transfer prompt

Ask those five questions of one system at work. Write the answers you could point at, and the open items.

### Further reading

- [T11](T11-cloud-containers-cicd.md); NIST SP 800-145. https://csrc.nist.gov/pubs/sp/800/145/final
- [T43](T43-hybrid-environments.md), [T48](T48-deployment-release.md), [P01](P01-technical-english.md).

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Place, identity, secret.
2. **Place.** Region and zone. "The cloud" is not a place.
3. **Identity.** Who may act.
4. **Network.** Who may enter.
5. **Artifact.** Which bytes run.
6. **Secret.** Manager, not slide.
7. **Probe and rollback.** Version and undo.
8. **Benefits portal.** Private files. Public leaflets. Different places.
9. **Five questions.** Write them.
10. **Neighbors.** P01, T11, T43.
