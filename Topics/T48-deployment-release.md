# T48 — Deployment, serving, and release

This topic is about **shipping a named, probed, hashed service that an operator can undo**. The decision it trains is: what is shipping, how to undo it, what the probe must report, and what evidence would change a go or a no-go on the release.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **deployment** is the act of placing a named program where users can reach it. A **release** is that program plus the config, secrets, and identities of one environment. **Serving** is the production path that accepts a request and returns an answer. Those three words are often collapsed into "we deployed." The collapse hides the questions an operator will ask at 02:00.

A release has six named objects.

1. **Artifact identity.** The bytes that will run: an image digest, a model hash, or both. A friendly display name is a pointer. The register and the probe speak about the bytes.
2. **Hash.** The content identity of the model or adapter the process has loaded. A model identifier and a model hash are two different facts. The identifier names a row. The hash names the weights that row approved.
3. **Probe.** The health check on the deployed service. A port that accepts a connection reports that a process is listening. A serving probe reports readiness, liveness, and the registered identity of what is actually loaded.
4. **Environment split.** Development, staging, and production each carry their own config, secrets, and identities. Production reads production values.
5. **Secrets.** Confidential values the process needs: a database password, a partner token, a pull credential. They arrive from a manager. They stay out of the image, the note, and the log.
6. **Rollback target.** The previous approved artifact, the config that belongs with it, and the statement that client records stay as they are.

The decision this topic trains has four parts.

1. **What to do.** Pin the digest or hash. Expose a probe that reports health and the loaded hash. Split secrets by environment. Run as a non-root account. Smoke the path after promotion. Name the rollback target before the go. Leave operator steps a stranger can follow.
2. **What to refuse.** "Deployed successfully" with no version. A tag treated as the artifact. A probe that only opens a socket. A production process that opened the development credential. A container running as root. A log line that carries a client identifier. A rollback that depends on a movable name. A public model used as the deploy zone for private data.
3. **What evidence would change the decision.** A probe body that matches the register. A digest the tests ran against. A secret-store listing that shows the production identity and hides the value. A passed smoke. A previous digest still on the register. A written residency rule that names the allowed zone.
4. **What weak work looks like.** A green URL treated as the end of the work. A restart that answers while weights are still loading. A note that says "the latest image." An operator who must call the builder to learn which artifact is live.

[T11](T11-cloud-containers-cicd.md) placed the program: account, network, identity, image, registry, pipeline, config, and secrets. This topic takes the next operating question. After the pipeline has promoted a digest, which artifact is serving, how does a caller know it is ready, and how does an operator return to the previous approved hash without rewriting the client's records.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a system the client can run after the engineer leaves. Palantir's public descriptions of the role treat that operating test as the measure: one customer, many capabilities, and a path the client can keep running. See https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87. Operations can run a URL, a probe, a credential path, a namespace, and a written note. A laptop process that answers a demo question is a demonstration.

The deployment gap, in this topic, is the distance between a process that is up and a replica that is serving the approved artifact. A coordinator asks whether a permit has been received. The reply uses last week's routing phrase. The weights in memory are yesterday's weights. The health line asked whether a socket accepted a connection. Nobody asked which registered artifact was loaded.

Four pressures make the topic load-bearing.

**Identity of what is live.** A tag can move. A display name can resemble a registered adapter. A restart on a warm node can start a cached bundle while the note still names the friendly label. The operator needs a hash the probe reports and a register row that names the same hash.

**Undo.** A release that cannot be reversed is a one-way door. Platform revision history is finite. The previous approved row still has to sit on the register, with the config that belongs to it. Rollback changes the served hash. Client records stay as they are.

**Operating safety.** A container running as root, a production process holding a development credential, or a log line that prints an identifier is a failed release even when the URL answers. Those defects survive the demo and appear in the first incident.

**Zone.** The private-cloud URL is the target when the client's rule keeps private fields in that zone. A public model is not the deploy zone for private data. A healthy endpoint on a private hostname still fails the rule if the serving path still calls a public model with a private field.

Week 2 asks the cohort to deploy. Week 4 asks the cohort to hold a live desk while a batch runs. Both mornings need a named, probed, hashed service. The day's chapters carry that day's procedure. This topic carries the transferable release decision.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define deployment, release, serving, artifact identity, hash, probe, environment split, secret, and rollback target, and state what to ship, what to refuse, and what evidence would change a go.
2. Distinguish a process that is up from a replica that is serving the approved artifact.
3. Distinguish three identities: an image digest, a registry revision or tag, and a registered model hash.
4. Explain why a probe reports the hash, and why a platform probe that grades an HTTP status still leaves the identity check unfinished.
5. Keep readiness failed while weights are still loading, and keep a startup probe from being treated as a liveness failure.
6. Separate development secrets from production secrets, keep the process non-root, keep identifiers off log lines, and place the workload in a team namespace.
7. Treat an SBOM, a signature, and provenance as three claims about the packaged program, none of which reports the loaded weights.
8. Use a launch checklist and a production readiness review as a go or no-go, and treat platform rollback history as finite.
9. Write a deployment note: identity, scope, evidence, go or no-go, monitoring, rollback, and operator steps.
10. Refuse a public model as the deploy zone for private data, and refuse a go when artifact, probe, secret path, or rollback target is unnamed.

## 4. Prerequisites

Read these topics first.

- [T11 — Cloud, containers, and CI/CD](T11-cloud-containers-cicd.md). Place, identity, digest, pipeline, config, and secrets. A later probe cannot rescue an image built with the wrong account, a crossed secret, or a placement outside the allowed zone.
- [T08 — HTTP, REST, JSON, and API contracts](T08-http-api-contracts.md). The service the container will expose. A probe is an HTTP call with a contract. A smoke is a named request against that contract.

Helpful neighbors: [T10](T10-linux-networking.md) for processes, ports, and the environment the client actually runs; [T12](T12-coding-assistants.md) for keeping secrets out of a prompt; [T34](T34-lora-model-register.md) for the register as the system of record for which model artifact may be served; [T43](T43-hybrid-environments.md) for the zone map; [T66](T66-model-serving.md) for quota, batching, and cold start after the release is named.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold eight objects. They answer different questions.

The **build** is the packaged program: image, dependencies, process account, and the model files or the path that will load them. Twelve-factor practice treats build, release, and run as three stages. See https://12factor.net/build-release-run.

The **release** is that build plus one environment's config and secrets. Staging and production can share a digest and still be different releases, because the hostnames, secret names, and identities differ.

The **run** is the live process. A restart is a new run of a named release. A run that loaded yesterday's cached image is a different run from the one the note described.

The **image digest** is the content identity of the packaged program. Kubernetes treats tags as movable and digests as fixed. See https://kubernetes.io/docs/concepts/containers/images/. This topic prints no digest hex.

The **model hash** is the content identity of the weights or adapter the process loaded. A display name, a Hub revision, and a register row can all point at a hash. The probe reports the hash the process actually holds.

The **register** is the system of record for which model artifact may be served. A candidate whose display name resembles the registered adapter is a lookalike until the hash matches the register row.

The **probe** is the health check. Kubernetes documents three probe kinds. A **startup probe** covers a slow start. A **readiness probe** decides whether the replica may receive traffic. A **liveness probe** decides whether the replica should be restarted. See https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/. A serving probe that reports the loaded hash lets an operator compare the health body with the register.

The **rollback target** is the previous approved release: digest, hash, matching config, and the record-preservation statement. Rollback selects a previous release. It does not rewrite the client's system of record.

The chain runs from a tested digest, through a stage gate, to a production release, a probe that reports the hash, a smoke against the live contract, and a named previous hash. A missing link leaves a green URL answering a weaker question.

## 6. Decision rules

**Pin the digest or hash.** Production refers to the content identity the tests ran against. A tag is a pointer. A later restart that follows a movable name can start different bytes.

**Probe readiness and liveness, and report the hash.** Readiness stays failed while the process is still loading. Liveness restarts a stuck process. The health body names the loaded hash so an operator can compare it with the register. A TCP check that only opens the port is a weaker probe.

**Keep startup separate from liveness.** A model that needs minutes to load is not a hung process. A liveness probe that fires during load restarts the replica before it can serve. A startup probe, or a readiness gate that waits for load, keeps that restart from happening.

**Readiness does not check a partner.** A replica that cannot yet answer is unready. A partner that is slow is a different failure. [T50](T50-reliability-failover.md) carries the circuit breaker. A readiness probe that fails because a partner timed out takes healthy replicas out of the pool and turns a partner event into a site event.

**Secrets from a manager, not the image.** Production reads production secrets. Development reads development secrets. The note names each secret by role. Values stay off the image, the repository, the log, and the prompt.

**Non-root.** The process account is part of the release. A laptop demo often still uses root. Production usually requires a non-root user. Image, runtime security context, and admission have to agree.

**Clean logs.** A fixture identifier, a secret, or a client identifier on a log line is a failed release. The pipeline retains what the process prints.

**Team namespace.** The workload sits in the namespace the platform team named. A default namespace is a convenience of the demo.

**Smoke first.** After promotion, run a named request against the live contract: the probe body, one read the desk actually makes, and a check that the hash matches the register. A green pipeline is not a smoke.

**Rollback target named before the go.** The target is the previous digest and hash, the config that belongs with them, and the statement that client records stay as they are. Platform revision history is finite. The register keeps the previous approved row.

**Private data stays in the allowed zone.** The private-cloud URL is the target when the rule says so. A public model is not the deploy zone for private fields. A temporary copy "until the backlog clears" is still a residency incident.

**Refuse a go when a required name is missing.** Missing digest, hash, probe, secret path, smoke, or rollback target is a no-go. "The URL answers" remains a claim until those names can be pointed at.

## 7. Foundations at working depth

Vendor pages and console layouts date quickly. Confirm the client's product names. The decisions stay.

### 7.1 Build, release, and run

Twelve-factor practice separates three stages. **Build** converts a code revision into an executable bundle. **Release** combines that bundle with the config of one environment. **Run** launches the release in the execution environment. See https://12factor.net/build-release-run. A change to config creates a new release of the same build. A change to code creates a new build.

The FDE uses that split to keep undo honest. Rolling back a config change is a different act from rolling back a model hash. Both acts name the previous release. Neither act edits the client's records.

Config is everything likely to vary between deploys. See https://12factor.net/config. Hostnames, log level, the digest to run, the register row to load, and the name of the secret to read belong to the release. Credentials stay out of the image in every environment.

### 7.2 Digests, tags, and three identities

A **digest** is a recomputable content identifier. An image digest names the packaged program. A model hash names the weights. A **tag** is a movable pointer. A **display name** is a human label. Kubernetes documents that tags are mutable and that production guidance is to pin by digest. See https://kubernetes.io/docs/concepts/containers/images/.

Three identities are easy to collapse.

| Identity | What it names | What it does not prove |
| --- | --- | --- |
| Image digest | The bytes of the packaged program | Which weights the process loaded |
| Registry revision or tag | A pointer in the registry | That the pointer still names the tested bytes |
| Model hash | The weights or adapter in memory | That the image around those weights is the approved image |

A serving release names both the image digest and the model hash when a model is on the path. The probe reports the hash. The deployment note records both. A lookalike display name is refused until the hash matches the register.

A pull policy decides whether a node reuses a local copy or asks the registry. A tag with a local cache can start yesterday's bundle after the registry moved the name. A digest with a policy that still honors the digest keeps the bytes still.

### 7.3 Probes: startup, readiness, liveness, and identity

Kubernetes documents probes as diagnostics the kubelet performs on a container. See https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/.

**Startup** asks whether the application has finished starting. While startup is failing, liveness and readiness are not yet the question. A serving process that loads weights needs this window.

**Readiness** asks whether the replica may receive traffic. A replica that is loading, that has lost its system of record, or that has not yet loaded the registered hash stays unready. The load balancer stops sending new requests. The process may still be alive.

**Liveness** asks whether the replica should be restarted. A deadlock, a hung event loop, or a process that cannot recover is a liveness failure. A slow partner is not.

**Identity** is the extra serving duty this topic adds. The health body reports the loaded hash. An operator, a smoke, or a later board compares that hash with the register. A platform probe that only grades HTTP 200 leaves the identity check unfinished. The URL answered. The approved artifact may or may not be the one that answered.

Load-then-answer is the serving habit. The process loads the registered artifact, confirms the hash, then opens readiness. A runtime that splits "live" from "ready" can still stop short of a registered-hash comparison. The FDE writes that comparison into the probe contract and into the smoke.

Readiness does not check a partner. If readiness fails whenever an insurer, a payment rail, or a records API is slow, every replica leaves the pool together. The desk then sees a site failure that was a partner timeout. Partner failure is handled by a circuit breaker and a degradation matrix. [T50](T50-reliability-failover.md) carries that split.

### 7.4 Process account, namespace, and resources

The **process account** is the user the container runs as. NIST SP 800-190 treats container configuration as an operational concern. See https://csrc.nist.gov/pubs/sp/800/190/final. A root process that is compromised has a wider reach on the node. Production guidance is a non-root user, a read-only root filesystem where the runtime allows it, and dropped capabilities the process does not need.

A **namespace** is the Kubernetes ownership boundary for a team's workloads. See https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/. The release names the team namespace. A default namespace mixes demo leftovers with production.

**Resource requests and limits** decide scheduling and the ceiling. A request is what the scheduler reserves. A limit is the ceiling the runtime enforces. A GPU is an extended resource. A serving replica that requests no GPU can land on a node that cannot load the model. A replica that requests a GPU the quota cannot grant stays pending. [T51](T51-cost-capacity.md) and [T66](T66-model-serving.md) carry quota and cold start. This topic asks that the release name the request, the limit, and the extended resource.

### 7.5 Secrets at release time

[T11](T11-cloud-containers-cicd.md) already placed secrets in a manager and split production from development. Release time is when that split is tested.

The production process reads the production secret through the production runtime identity. Staging reads the staging secret. A folder that still holds both files, and a process that opens the first file it finds, is a crossed path. The URL can still answer.

OWASP asks for centralized storage, least privilege, separate production and development secrets, delivery to the workload, rotation, and logs without secret values. See https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html. A Kubernetes Secret is encoded, which is a representation. Confidentiality depends on access control. See https://kubernetes.io/docs/concepts/security/secrets-good-practices/.

The deployment note names each secret by role, store, and reader identity. Operator steps say how to confirm the secret role. They do not paste the value.

### 7.6 Supply-chain claims and what they do not report

An **SBOM**, or software bill of materials, lists components in the packaged program. A **signature** is a claim that a named identity signed those bytes. **Provenance**, including SLSA-style attestations, is a claim about how the bytes were built. See https://slsa.dev/. Those three claims speak about the package. They do not report which weights the process loaded after start. The probe and the register still carry that duty.

A scan that finds a vulnerable library is a stage-gate input. A passed scan is not a smoke of the live path. The FDE records which claims the client's standard requires, and still pins the digest and reports the hash.

### 7.7 Smoke, launch checklist, and production readiness

A **smoke** is a short live check after promotion. It confirms the probe body, the hash against the register, one read the desk actually makes, and the absence of a secret or identifier on the emitted log line. A smoke that only curls the homepage leaves the serving identity unchecked.

A **launch checklist** is a named list of gates: artifact, probe, secrets, account, namespace, smoke, rollback, operator steps, monitoring. Google's SRE practice treats a production readiness review as a structured go or no-go before a service is handed to operators. See https://sre.google/sre-book/evolving-sre-engagement-model/. The FDE uses the same shape: evidence, open risks, and a named approver. A meeting that ends with "looks good" is not a gate.

**Change windows** belong to the client. A release that lands outside the window is a refused promotion even when the digest is correct.

### 7.8 Rollback

Rollback selects a previous release. The previous image digest and model hash return. The config that belongs with that release returns. Client records stay as they are. A rollback that rewrites permit rows, claim rows, or booking rows is a data repair, which is a different procedure with a different owner.

Platform revision history is finite. A cluster that keeps three revisions cannot roll back to a fourth. The register and the registry retention keep the previous approved digest available. The deployment note names that digest as the rollback target before the go.

A rollback is also a serving event. After the previous hash is loaded, the probe reports that hash, readiness opens, and a smoke confirms the desk path. An operator who "rolled back" by moving a tag has not yet shown which bytes are live.

### 7.9 Observability attributes at release

OpenTelemetry names resource attributes for a service: service name, service version, deployment environment, and, where the runtime supplies them, container image and digest. See https://opentelemetry.io/docs/specs/semconv/resource/. A release that emits no service version leaves the next incident unable to say which artifact was live. [T49](T49-observability.md) carries the board. This topic asks that the release stamp the identity the board will later need.

### 7.10 Neighboring topics

[T11](T11-cloud-containers-cicd.md) carries the shipping path. [T34](T34-lora-model-register.md) carries the register. [T43](T43-hybrid-environments.md) carries the zone. [T49](T49-observability.md) carries telemetry. [T50](T50-reliability-failover.md) carries failover. [T51](T51-cost-capacity.md) and [T66](T66-model-serving.md) carry capacity and serving machinery. [T52](T52-incidents-runbooks.md) carries the operator path after a break. This topic supplies the named, probed, hashed release those later decisions sit on.

## 8. Worked example on a parallel case

**Rimal Municipality** is an invented city government. The permit desk answers applicants who ask whether a renovation permit has been received, which office holds it, and which published hours apply this week. The city asked for a status assistant on the city's private cloud. Booking of an inspection slot stays with the desk. The facts below are invented for Rimal.

### 8.1 Claims, requests, and facts

The sponsor said, "The status service is deployed." That is a claim. It names no digest, no hash, no probe, and no rollback target.

The platform lead said the city already runs a private cloud at Site Harbour, that applicant files stay on the city's network, and that a public model may answer only from public leaflets. Confirmed against the zone note, those sentences become facts about zone.

The desk clerk said a coordinator asked on Thursday whether a permit had been received, and the reply used Wednesday's older routing phrase. Once the serving log and the register are compared, that sentence can become a fact about yesterday's weights.

The contractor said a laptop demo already answers, using a development password, an image tagged `latest`, and a process running as root. Once those objects are seen, they become facts about a weak path.

The FDE's request: promote a named image digest and a registered model hash to Site Harbour production, expose a probe that reports the hash, attach production secrets, run as non-root, smoke the desk path, and name the previous hash as the rollback target.

### 8.2 Artifact and register

The pipeline had already built one image and recorded the digest. This topic prints no digest hex. The model register listed one approved adapter row for permit-status replies, with a content hash. A candidate whose display name resembled that row sat in a vendor pack. The FDE compared hashes. The lookalike stayed off production.

Staging received the digest and the registered hash. The stage gate asked for the digest, the hash, a green test record, a placement note naming Site Harbour, and the previous production hash as the rollback target. The permit operations lead approved. Production received the same digest and the same hash.

### 8.3 Probe and load-then-answer

The first production start opened the port while weights were still loading. A coordinator question arrived during that load and received an error the desk could not explain. The FDE kept readiness failed until the process had loaded the registered hash and the probe body reported that hash. A startup window covered the load. Liveness did not restart the replica during the load.

The probe contract named three duties: the process is alive, the replica is ready to take desk traffic, and the loaded hash matches the register. A TCP check that only opened the port stayed as a weaker host signal. It was not the serving probe.

Readiness did not call the inspection-booking partner. That partner can be slow without making the status replica unready. Status reads continue when booking waits. [T50](T50-reliability-failover.md) carries the partner path.

### 8.4 Secrets, account, namespace, and logs

Production config named the production hostname, the production permit-store handle, and the production secret name. Staging named the staging equivalents. The image carried neither password.

A first staging deploy had opened a default file that still held the demo password. That was a crossed path. The default file left the image. The environment selected the secret by name.

The process ran as a non-root user. The workload sat in the permit-services namespace. A test fixture identifier that had appeared on an admission log line was removed. The pipeline had retained that line. The smoke now included a check that the emitted line carried no applicant identifier and no secret value.

### 8.5 Smoke, go, and rollback

After promotion, the smoke read the probe body, compared the hash with the register, asked one status question the desk actually asks, and confirmed the log line. The go named Site Harbour, the digest, the hash, the probe, the production secret role, the non-root account, the namespace, the smoke, and the previous hash as the rollback target. Permit records stayed as they were.

A later defect in a new adapter was contained by rolling back to the previous hash. The probe then reported the previous hash. The desk asked the same status question and received the routing phrase that belonged to that approved adapter. The new adapter stayed on the register as a retired candidate, not as a live hash.

Three earlier requests were refused: ship the laptop image tonight; use a public model for applicant letters "for a week"; treat the green TCP line as the serving probe. After the go, a desk clerk queried a permit identifier. The assistant answered from the system of record. The operations lead could confirm the hash, confirm the secret role, and roll back without the FDE.

## 9. Judgment under client constraints

"Give us a URL." "The health check is green." "Use the public model until we buy GPUs." Each sentence is a claim or a wish. The register, the zone map, the secret store, and the change window bind.

**Time pressure.** A demo tonight can remain a demo. Sequence the named release before the readout. A URL that answers during a steering meeting is not a go.

**Convenience.** The tag `latest`, the shared password, and the root account already work on the laptop. Record convenience as a known limit of the demo, with a date for the named release. The client's standard is in force.

**Lookalike artifacts.** A vendor pack will offer a display name that resembles the registered adapter. Compare hashes. A familiar name is not a register row.

**Partner coupling.** A platform team may ask readiness to "check everything." Keep readiness about this replica. A partner timeout is a different failure.

**Finite rollback history.** If the cluster keeps few revisions, confirm the previous digest still sits in the registry and on the register. A rollback target that exists only in a chat message is a missing target.

**Restricted environments.** If public runners, public registries, or outbound downloads are forbidden, build inside the allowed zone and vendor the dependencies. See [T43](T43-hybrid-environments.md).

**Public enrichment.** Sending applicant letters to a public model moves a field. The zone map decides. A wait or a local model is an honest degraded mode. The public model remains available for public leaflets.

**Healthcare clients.** When the client is a clinic or a public health body, a clinician assigns urgency, and an assistant hands emergency wording to a human. The assistant does not triage, diagnose, or advise on care. This worked case is a permit desk so the release path can be worked in full. Course laws stay fictional. Public institutions stay background, never legal advice.

Refuse "deployed successfully" when the hash is unnamed. Refuse "the probe is green" when the body does not report the hash. Refuse operator steps that ask the builder for the password. Refuse a rollback that depends on a movable tag. Refuse a public model as the deploy zone for private data.

## 10. Where this appears in an FDE engagement

The release decision appears as soon as a proof must become a service the client can operate.

**Discovery.** Ask which register names the approved model, which probe the platform already runs, which secret store the runtime can read, and which zone may hold private fields. "We have a health check" is a claim.

**Scoping.** Name environments, the serving identity, the rollback duty, and the non-goal of a public model for private data unless the statement of work and the zone ruling say otherwise.

**Build.** Load then answer. Keep the process account in the image definition. Keep identifiers off log lines. Stamp service version on telemetry.

**Integration.** The production path still needs the system of record on the allowed network. A healthy probe does not prove the store is reachable. Readiness may check this replica's store. It does not check every partner.

**Deploy.** Promote digest and hash, attach environment config and secrets, smoke, record the release, leave operator steps.

**Change.** A new adapter is a new hash. The stage gate compares the candidate with the register. Rollback remains the previous approved hash.

**Handover.** The platform team can confirm the hash, rotate a secret, roll back, and stop the service, with the FDE absent.

**Reuse.** Probe contract, identity split, and deployment note are field patterns. The next engagement starts with the questions, then fills in the client's nouns.

On the running rehearsal, the same questions appear when a proof must become an operable service. The day's files hold the client's facts. This topic answers none of those questions. Later operations topics carry telemetry, failover, capacity, and runbooks.

## 11. Failure modes

**The green URL.** The port answers. The note says deployed. No digest, no hash, no rollback target.

**The movable tag.** Production refers to `latest`. The registry moves the name. A later restart starts different bytes while the note still names the tag.

**The lookalike.** A display name resembles the registered adapter. The process loads unregistered weights. The desk hears a fluent reply from an artifact the register never approved.

**The socket probe.** The health line opens a TCP connection. Weights can be yesterday's weights. The line stays green.

**The load race.** Readiness opens while the process is still loading. The first desk question arrives during the load.

**The liveness restart.** A slow load is treated as a hung process. The replica restarts before it can serve. The desk sees a crash loop that was a missing startup window.

**The partner in readiness.** Readiness fails because a partner timed out. Healthy replicas leave the pool. A partner event becomes a site event.

**The crossed secret.** Production opens the development credential because a default path still pointed at the proof.

**The secret in the note.** The token copied "for the operator" now lives in every store that retained the note.

**The root process.** The laptop account reached production. A later compromise has a wider reach than the task required.

**The identifier on the log line.** A fixture or a live applicant identifier is printed. The pipeline retains the line. The incident now has a second copy of a private field.

**The default namespace.** Demo leftovers and production share a boundary the platform team cannot audit.

**The skipped smoke.** The pipeline was green. Nobody asked the live path which hash was loaded.

**The missing rollback.** The go named no previous hash. The defect stays live while someone searches chat for yesterday's tag.

**The data-rewriting rollback.** An operator "rolls back" by editing permit rows. The served hash stays wrong. The records are now a second incident.

**The public model for private data.** Applicant letters leave the allowed zone because a public endpoint was faster. The private hostname did not keep the field private.

**The finite history surprise.** The cluster no longer holds the previous revision. The registry had already deleted the digest. Rollback has no target.

A weak engineer treats a green URL as the end of the work. A careful engineer writes digest, hash, probe, secret path, account, smoke, and rollback target.

## 12. Field checklist

1. Name the image digest the tests ran against.
2. Name the model hash the register approved, when a model is on the path.
3. Confirm production will run that digest and that hash.
4. Confirm the probe reports readiness, liveness, and the loaded hash.
5. Confirm readiness stays failed while weights are loading.
6. Confirm a startup window covers a slow load, so liveness does not restart the replica during load.
7. Confirm readiness does not fail solely because a partner timed out.
8. Name config that varies by environment, and confirm it sits outside the image.
9. Name each secret by role, store, and reader identity.
10. Confirm production secrets stay out of development, image, repository, note, and logs.
11. Confirm the process runs as a non-root account.
12. Confirm the workload sits in the named team namespace.
13. Confirm log lines carry no secret and no client identifier.
14. Name resource requests, limits, and any GPU extended resource.
15. Run the smoke: probe body, hash against the register, one desk read, clean log line.
16. Name the rollback digest and hash, with client records left as they are.
17. Confirm the previous digest still sits in the registry and on the register.
18. Write operator steps a stranger can follow: confirm the hash, confirm the secret role, roll back, stop.
19. Confirm private fields stay in the allowed zone, including any model call the release makes.
20. Record known limits: a deferred scan, a temporary key with a retirement date, a change window still to be booked.

## 13. Artifact or evidence

Produce a **deployment note** a later reader can act from.

- **Purpose.** Name the service, the users, and the system of record.
- **Identity.** Name the repository, commit, image digest, model hash, and register row. Teaching examples print no hex.
- **Scope.** Name the environment, site or region, namespace, and zone rule.
- **Probe.** Name the startup, readiness, and liveness duties, and the hash the body reports.
- **Secrets.** Name each secret by role, with store, reader identity, and rotation owner. Values stay out.
- **Account and resources.** Name the process user, the requests and limits, and the extended resource if any.
- **Evidence.** Record the stage gate, the smoke, and the comparison of probe hash with the register.
- **Go or no-go.** Name the approver, the time, and any open risk.
- **Monitoring.** Name the board that will show the service version, the hash, and the desk path. [T49](T49-observability.md) carries the board design.
- **Rollback.** Name the previous digest and hash, the matching config, and the record-preservation statement.
- **Operator steps.** Say how to confirm the hash, confirm the secret role, roll back, and stop.
- **Known limits** and **non-goals**, each with a reason.

Supporting evidence includes a pipeline record, a probe body captured at smoke, a register listing, and a secret-store access listing that shows the runtime identity and hides the value. A green URL is supporting color. The note stands on the names.

## 14. Course lookup

Open this topic when a morning uses deployment, serving identity, probes, secrets at release, or rollback.

| Day | Why this topic is on the map |
| --- | --- |
| Week 2 Day 04 | The morning asks for a named, probed, hashed service the client can operate. The day's chapters carry that day's deploy procedure. This topic carries the transferable release decision: artifact, hash, probe, secrets, smoke, and rollback. |
| Week 4 Day 03 | The morning asks the live desk to hold while a batch runs. That question assumes a named serving identity and a probe that already reports the hash. Capacity and quota sit in [T51](T51-cost-capacity.md) and [T66](T66-model-serving.md). |

The [course map](course-map.md) lists the other topics those mornings typically need. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need the floor should open [T11](T11-cloud-containers-cicd.md). Later operations reading is [T49](T49-observability.md), [T50](T50-reliability-failover.md), and [T52](T52-incidents-runbooks.md).

## 15. Review, transfer, and further reading

### Review questions

1. A sponsor says the status service is "deployed." Which names turn that claim into a fact?
2. Why does a TCP health line leave the serving decision unfinished?
3. A display name resembles the registered adapter. Which comparison do you make before a go?
4. Readiness opened while weights were still loading. Which probe duties failed, and what would you change?
5. Readiness fails whenever the booking partner is slow. Which failure has been misnamed, and what should readiness check?
6. Production answered queries and opened the staging password. Which rule failed, and what evidence would you collect before a go?
7. What belongs in a rollback target for a serving release, and what stays unchanged?
8. An SBOM and a signature are present. Which serving fact do they still leave unreported?
9. A deployment note includes the production token. Which stores now hold the secret, and what should the note have named?
10. Which evidence would change a no-go caused by a missing hash on the probe body?

### Transfer prompt

Invent a factory spare-parts catalog that must run a status service on the group's private cloud, with staging and production, a registered model hash, and a probe that reports that hash. Write a one-page deployment note from section 13. Keep inventory identifiers on the group's allowed network. Use a fresh case. Complete the note from this topic, and leave the course lab closed.

### Further reading

- Twelve-Factor App, build, release, run. https://12factor.net/build-release-run
- Twelve-Factor App, config. https://12factor.net/config
- Kubernetes images. https://kubernetes.io/docs/concepts/containers/images/
- Kubernetes probes. https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/
- Kubernetes namespaces. https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/
- Kubernetes Secrets good practices. https://kubernetes.io/docs/concepts/security/secrets-good-practices/
- NIST SP 800-190. https://csrc.nist.gov/pubs/sp/800/190/final
- OWASP Secrets Management. https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- Google SRE, evolving SRE engagement and production readiness. https://sre.google/sre-book/evolving-sre-engagement-model/
- SLSA provenance. https://slsa.dev/
- OpenTelemetry resource semantic conventions. https://opentelemetry.io/docs/specs/semconv/resource/
- Course anchors: [T11](T11-cloud-containers-cicd.md), [T34](T34-lora-model-register.md), [T49](T49-observability.md), [T66](T66-model-serving.md)

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** What is shipping, how to undo it, what the probe must report.
2. **Six objects.** Artifact, hash, probe, environment split, secrets, rollback target.
3. **Three identities.** Image digest, tag, model hash. The register names the approved hash.
4. **Probes.** Startup, readiness, liveness. Load then answer. Report the hash.
5. **Readiness is local.** A partner timeout is not unreadiness.
6. **Secrets and account.** Production reads production. Non-root. Clean logs. Team namespace.
7. **Smoke and gate.** Probe body, hash against the register, one desk read.
8. **Rollback.** Previous hash and matching config. Records stay. History is finite.
9. **Zone.** Private-cloud URL for private data. Public model for public leaflets.
10. **Rimal Municipality.** Named digest and hash. Probe reports the hash. Rollback returns the previous hash.
11. **Failure modes.** Movable tag, socket probe, crossed secret, missing rollback.
12. **Artifact.** Deployment note a stranger can follow.
13. **Refuse the go.** Missing digest, hash, probe, secret path, smoke, or rollback target.
14. **Neighbors.** T11 shipping path. T49 board. T50 failover. T66 serving machinery.
