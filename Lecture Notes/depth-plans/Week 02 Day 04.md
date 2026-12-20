# Day plan: Week 02 Day 04 lecture chapter

**File under review:** `Lecture Notes/Week 02/Day 04.md`  
**Action taken:** research only. No files were edited.  
**Spoiler rule in force:** this plan does not print a hash, a token, a quota figure, or a national identifier. Lab gold strings that would let a reader skip discovery stay unnamed.

The current chapter is a competent student-safe lecture. It already teaches the day’s decision: a URL that answers is a start, and a deployment is a named artifact, a probe that reports registered identity, environment-separated secrets, a non-root process, logs without identifiers, a team namespace, operator steps a stranger can follow, and a rollback target already on the register. It follows the fifteen-part spine. It uses a parallel clinic case. It asks Al-Waha questions and does not answer them. It does not print the four forbidden values.

It is not yet at extreme professional depth on the nine search topics. `Lecture Notes/sources.md` already lists 12-factor, Kubernetes probes, pod security, image digests, and secrets practice. The chapter never names 12-factor, never names Pod Security Standards, treats image digest and model hash as interchangeable in one sentence, and describes Kubernetes-style readiness as if the platform reads the health body. Kubernetes HTTP probes succeed on status code. They do not inspect the body. That is the largest technical gap.

The writing standard caps a day chapter at 4,000 to 6,500 words. The current chapter is about 6,496 words, at the ceiling. Deepening has to replace thin sentences with denser ones. Adding two thousand words of platform vocabulary would break the book contract.

---

## 1. Score

**Overall: 74 / 100** as a student-safe FDE lecture.  
**Professional-depth score against the nine search topics: 61 / 100.**

The chapter is ready to be read before the lab. It is not yet the professional reference the sources page promised.

| Dimension | Score | Why this score |
| --- | --- | --- |
| Spine and pedagogy | 9.0 / 10 | All fifteen headings are present. Voice is textbook English. Terms are defined. The chapter teaches a decision, a refusal, and the evidence that would change the decision. |
| Decision rules | 8.5 / 10 | Identity, probe, register, secrets, non-root, logs, namespace, operator steps, rollback, quota-as-wait, and known limits are all named. Several rules are still slogans rather than mechanisms. |
| Spoiler hygiene | 9.5 / 10 | The chapter does not print a hash, a token, a quota figure, or a national identifier. Al-Waha appears as questions. Lab commands and paste blocks stay out. The parallel case is close to the lab’s failure pattern, which is allowed, and still uses invented facts. |
| Parallel case | 8.0 / 10 | Qamar Specialty Clinics is a disguised clinic group, not Al-Waha. The worked example walks claims, requests, facts, sequence, go evidence, and the after-state. It does not yet show the two-layer probe, the digest-versus-hash distinction, or a named rollback target in operator language. |
| 12-factor | 3.0 / 10 | Config, build/release/run, logs as streams, backing services, and disposability are the professional frame for this morning. The chapter never names the methodology. `sources.md` already cites it. |
| Kubernetes probes | 6.0 / 10 | Liveness and readiness are distinguished. Startup probes are absent. The chapter says readiness “reads the body.” A Kubernetes HTTP probe succeeds on status code 200–399 and does not grade the body. If no probe is defined, the kubelet treats the result as success. |
| Image digests | 5.5 / 10 | One sentence says a tag can move and a digest should not. The chapter then offers “the digest or the registered model hash” as if they were the same fact. They identify two different artifacts. |
| Model registry hashes | 8.0 / 10 | Identifier versus hash, approved versus previous versus unregistered, prompt beside hash, and yesterday’s weights are well taught. Public analogues (Hub revision pins, registry aliases) are missing. Serving identity as a tuple is only partly present. |
| Non-root and Pod Security Standards | 6.0 / 10 | Root blast radius, image user, and admission are taught. Restricted PSS, `runAsNonRoot`, Pod Security Admission modes, NIST SP 800-190 image-configuration defects, and the split between Dockerfile user and pod security context are missing. |
| Secrets management | 7.0 / 10 | Environment separation, default-path failure, and keeping tokens out of notes, logs, and prompts are taught. 12-factor config, Kubernetes Secrets versus ConfigMaps, base64-is-not-encryption, secrets baked into images, and non-human identity isolation are missing. |
| No PHI in logs | 7.5 / 10 | A log is a store. Identifiers stay off the emitted line. Fixtures stay in the pack. The chapter does not yet place logs on the residency map with the force the frameworks page already uses, and it does not cite OWASP logging or LLM02:2025. |
| Rollback | 8.0 / 10 | Rollback as a change of served hash, with no rewrite of patient records, is clear. The chapter does not distinguish platform rollback of a ReplicaSet from model-hash rollback, and it does not cite 12-factor’s append-only release ledger or SRE’s “roll back first.” |
| Private cloud zones | 7.5 / 10 | Three zones, router, private endpoint, and URL-on-the-map are taught. Two sites, logs and telemetry as residency surfaces, and the quota wait as a residency control are thin. |
| Further reading | 5.0 / 10 | SRE monitoring, Kubernetes probes, NIST AI RMF, OWASP, Palantir, and vendor notes are named. 12-factor, image digests, PSS, secrets practice, NIST SP 800-190, and logging guidance are absent even though `sources.md` lists several of them. |
| Length versus writing standard | 6.5 / 10 | About 6,496 words, at the 6,500 ceiling. Depth must be gained by replacement. Neighboring Week 2 chapters sit in the same band. |

**What the score is not.** The chapter is not a vocabulary list. It is not a lab walkthrough. It does not leak the four forbidden values. A rewrite that “adds Kubernetes” by pasting YAML, commands, or Al-Waha gold strings would raise the depth score and destroy the student-safe score. The target after rewrite is about **88 / 100** overall and about **86 / 100** on professional depth, still inside 6,500 words, still student-safe.

**Length math for the rewrite.** Keep the chapter at 6,200 to 6,500 words. Section 7 is the only place that can absorb professional depth. Cut repetition in sections 6, 8, and 12. Those three currently restate the same chain. Section 7 can grow by about 700 words if sections 6, 8, and 12 shrink by about 700 words.

---

## 2. Gaps

Gaps are ordered by harm if left unfixed. Each gap names the professional fact, the current chapter’s treatment, and the rewrite move. None of these moves may print a hash, a token, a quota figure, a national identifier, a watermark, a lab command, a paste block, or an Al-Waha gold answer.

### Gap 1. Kubernetes HTTP probes do not read the health body

**Professional fact.** Kubernetes documentation on liveness, readiness, and startup probes states that an `httpGet` probe is successful when the response status code is greater than or equal to 200 and less than 400. The kubelet stops reading the response body after 10 KiB. Probe success is determined solely by the status code. The documentation also states that if a container provides no probe, the kubelet treats the result as success. Readiness failure removes the Pod from Service endpoints. Liveness failure can restart the container. A startup probe, when configured, holds liveness and readiness until initialization finishes. A TCP probe succeeds when the port is open. An exec probe succeeds when the command exits 0. Kubernetes warns that a careless liveness probe can cause cascading restarts under load.

**Current treatment.** Section 7 says readiness “calls a health path and then reads the body.” That sentence is true of an operator, a suite, or an application-level check. It is not true of a default Kubernetes HTTP probe. A replica can be Ready in the platform sense, with HTTP 200, while the body still reports yesterday’s weights or an unregistered candidate. The vignette’s green health line is exactly this class of failure. The chapter currently collapses platform readiness and artifact-identity readiness into one mechanism.

**Rewrite move.** Teach two layers, in plain language, without YAML.

1. **Platform probe.** The kubelet asks a small question on a timer. For HTTP, success is a status code in the success range. The platform uses that result to withhold traffic or to restart. A missing probe is treated as success. A TCP probe that only sees an open port is a weak liveness check.
2. **Identity check.** The health body is evidence for an operator, a suite, and any admission or application check that actually reads the body. If the client’s standard requires the registered hash, the application must fail the health status when the loaded hash does not match the approved row. Otherwise the platform will send traffic to an unconfirmed replica whose body an operator has not yet read.

Also name the three probe kinds. Startup covers a process that must load weights before it can answer. Liveness asks whether the process should be restarted. Readiness asks whether this replica should receive traffic. A green liveness line can coexist with yesterday’s weights. Week 4 Day 03 later teaches cold start and readiness after adapter load. Day 04 should name the startup probe in two or three sentences and leave the cold-start operations story to Week 4.

Do not tell students to operate a live cluster. The current further-reading sentence already says the lab does not ask that. Keep it.

### Gap 2. 12-factor is on the sources page and absent from the chapter

**Professional fact.** The Twelve-Factor App is a methodology for services that keep a clean contract with the operating system, minimize divergence between development and production, and store config outside code. The factors that bind this morning are:

- **III. Config.** Config is everything that varies between deploys: credentials, resource handles, per-deploy hostnames. The litmus test is whether the codebase could be made public without compromising credentials. Config files that sit beside code are better than constants in code, and they still leak easily.
- **IV. Backing services.** A model endpoint, a register, and a credential store are attached resources. The code should not hard-wire one environment’s handle.
- **V. Build, release, run.** Build produces an executable bundle. Release combines that bundle with the deploy’s config. Run executes a selected release. Releases are an append-only ledger. Rollback returns to a previous release.
- **VI. Processes.** Processes are stateless. Loaded weights in memory are not a system of record. A restart can wipe them. The register and the files the process loads remain the durable identity.
- **IX. Disposability.** Fast start and graceful shutdown make rollback and restart operable. A model server that takes a long time to load weights needs a startup or readiness story, not a hope that traffic will wait.
- **X. Dev/prod parity.** Keep the tools and the backing-service types similar. Parity of stack is not parity of secrets. Production credentials stay out of development.
- **XI. Logs.** The app writes an event stream. The execution environment routes, retains, and indexes that stream. The app does not own the archive. Anything emitted can be retained.

**Current treatment.** The chapter teaches secret separation, image immutability, and logs as stores, without the shared vocabulary. A mixed cohort of engineers, data people, architects, product managers, and consultants needs that vocabulary. The sources page already promises it.

**Rewrite move.** Add a short subsection in section 7, “The twelve-factor frame for this deploy,” of about 280 to 350 words. Map each binding factor onto today’s decision. State the one place the client’s issued path wins: this morning the client issued credential files and a register. The professional rule is still that config and secrets stay out of the image and out of the repository. The lab’s file layout is the procedure. The lecture teaches the decision: production reads production config, and the image does not contain the secret.

Do not dump all twelve factors. Codebase, dependencies, port binding, concurrency, and admin processes can be one sentence each or omitted. Dependencies matter only as “the image vendors what it needs.” Admin processes matter only as “a one-off debug process is not the serving release.”

### Gap 3. Image digest and model hash are two identities

**Professional fact.** Kubernetes image documentation states that tags are mutable pointers and digests are hashes of image content and are immutable. If a tag is omitted, Kubernetes assumes `latest`. Production guidance is to avoid `latest`, to prefer a meaningful tag and/or a digest, and to pin by digest so a registry-side tag move cannot produce a mix of old and new Pods. The OCI descriptor model treats a digest as a content identifier: a collision-resistant hash of the bytes, verifiable by recomputation. GKE’s digest documentation adds that scan results and attestations are valid only for the image that was actually scanned, which a moving tag cannot guarantee.

A **model hash** is a different object. It fingerprints the weights, or the registered artifact the probe is required to report. Two replicas can run the same image digest and still load different weights if the process reads a file from a volume, a cache, or a nearby candidate. Two replicas can load the same weights and still run different images if the application code, the runtime, or the process user changed. A deployment note that names only one of the two identities cannot answer “what is live.”

**Current treatment.** Section 7 says a digest or hash of the image content should not move, then says the honest answer names “the digest or the registered model hash.” The “or” is the defect. The rest of the chapter correctly insists on the model hash. The image identity is under-taught. The lab this morning grades the model hash, the process user, and admission. It does not grade an image digest. The lecture can still teach the distinction as professional depth, and it can say that today’s graded identity is the registered model hash the probe reports. It must not invent an Al-Waha image digest.

**Rewrite move.** Split the sentence. Teach:

- Image digest: identity of the packaged program.
- Model hash: identity of the weights or registered artifact loaded at run time.
- Prompt or configuration version: identity of the serving behavior that can change while weights stay still.
- Environment and zone: where that serving happens.

A later week may add provenance. Provenance says who built the image and from which source. SLSA provenance identifies artifacts by digest. A label is not a substitute for the probe.

When giving a public example of digest form, use a clearly fictional placeholder such as `sha256:` followed by a description, or omit the example hex entirely. Do not copy Kubernetes documentation example digests into the lecture if a reader could confuse them with course values. Prefer no hex at all.

### Gap 4. Model registry identity is a row, a status, and a content fingerprint

**Professional fact.** Public model hubs treat a repository name as a moving pointer. Hugging Face documentation states that a download uses the latest `main` revision unless a `revision` is given, and that a revision may be a branch, a tag, a pull request ref, or a commit hash. Only the full commit hash is a stable pin. MLflow’s registry organizes models by name, version, aliases, and tags. Those are handles. They are not, by themselves, a content hash of the served bytes. Industrial practice therefore stores a content hash beside the human name.

The course register already uses this split: identifier, status, zone, hash, and, on the serving rows, prompt. The lecture already teaches that split. The remaining professional depth is:

- A name, a tag, an alias, and a “latest” pointer can all move.
- A previous row is a rollback target, not a serving target.
- An unregistered near-name is a candidate even when a starter path finds it first.
- Another approved model on the same register is a different job. The probe does not wander to it.
- Serving identity is a tuple: weights hash, prompt or template version, tokenizer or preprocessing if the client records them, image digest, credential environment, and zone.
- The probe reports the tuple the client’s health contract names. This morning that contract is the registered hash, the prompt version, and the endpoint dependency.

**Current treatment.** Strong on identifier versus hash and on yesterday’s weights. Thin on public analogues and on the tuple. The chapter already says two replicas can share weights and still answer differently if one holds an older prompt. Keep that. Add the public analogue in two sentences, without Hub commit examples that look like course hashes.

**Rewrite move.** In the registered-hash subsection, add one paragraph: public hubs and registries also separate a spoken name from an immutable revision. Then return to the client’s register as the system of record. Do not name Al-Waha model identifiers in the lecture. The student words page will name them after the lecture.

### Gap 5. Non-root is an image property, a pod property, and an admission property

**Professional fact.** By default, a container process runs as root unless the image or the runtime sets another user. OWASP’s Docker Security Cheat Sheet Rule 2 says to set a user, at build time or at run time, and notes that Kubernetes can set `runAsUser` in a security context. Kubernetes Restricted Pod Security Standard requires `runAsNonRoot: true` and forbids `runAsUser: 0`. Restricted also requires dropping capabilities, forbidding privilege escalation, and setting a seccomp profile. Baseline forbids privileged containers and host namespaces. Privileged is unrestricted. Pod Security Admission applies those levels at namespace scope, in enforce, audit, or warn mode. Enforce rejects the Pod. Audit and warn record the violation and still allow it. NIST SP 800-190 section 3.1.2 names missing “run as” user as an image configuration defect, and section 4.1.2 recommends non-privileged users plus tools that can block non-compliant images from running. The kubelet, when `runAsNonRoot` is true, refuses to start a container that would run as UID 0.

**Current treatment.** The chapter teaches root blast radius, laptop-demo habit, image user, and admission. It does not name PSS, PSA, security context, or NIST SP 800-190. It correctly says a note that claims non-root while admission still accepts root is a claim the platform has not enforced.

**Rewrite move.** Expand the non-root subsection by about 180 words.

- The image names the user the process will use.
- The pod security context can require a non-root user even when an image is silent.
- Admission, including a Restricted namespace policy, is what makes the standard real.
- Audit or warn without enforce is a monitoring claim, not a deploy control.
- Capabilities, read-only root filesystem, and seccomp are later hardening. Name them as known limits of today’s bar if space allows. Do not turn Day 04 into a Week 4 hardening chapter.
- Do not print the lab’s numeric user, the Dockerfile line, or the manifest flag. Those are procedure.

### Gap 6. Secrets management is more than two files in two folders

**Professional fact.** OWASP Secrets Management Cheat Sheet: separate production and development stores or paths; least privilege; do not put secrets in code; prefer delivery to the workload over human handling; environment variables can leak through process lists, crash dumps, and diagnostic logs; never log secrets. OWASP SAMM: developers should not hold production secrets; production secrets must not appear in non-production environments. OWASP Non-Human Identities Top 10, environment isolation: a development identity that can reach production is a cross-environment compromise path. Kubernetes Secrets documentation: a Secret holds confidential data; a ConfigMap holds non-confidential data; Secrets are base64-encoded and stored unencrypted in etcd unless encryption at rest is configured; anyone who can create a Pod in a namespace can often use that namespace’s Secrets. Kubernetes good-practices page: base64 is not encryption; do not commit Secret manifests; do not log secret values after reading them. NIST SP 800-190 section 3.1.4 and OWASP Docker guidance: secrets baked into image layers remain retrievable. 12-factor config: credentials are config, and config stays out of the codebase.

**Current treatment.** The chapter’s failure story is the right one: two files, a development default, production authenticating as development. It correctly keeps tokens out of notes, operator steps, logs, and coding-assistant prompts. It does not teach ConfigMap versus Secret, image-baked secrets, or the fact that a private URL does not repair a crossed credential.

**Rewrite move.** Expand the secrets subsection by about 160 words.

- Config that is not secret, such as a public hostname, still varies by environment and still stays out of the image.
- A secret is a credential. It is selected by the running environment.
- A shared folder and a default path are laptop conveniences.
- Secrets do not belong in the image, the deployment note, the operator steps, the log line, or a coding-assistant prompt.
- Kubernetes, when the client uses it, stores secrets as Secret objects. Base64 encoding is not protection. The lecture does not ask students to create those objects.
- The note names the credential by role: production reads the production credential.

Do not print credential values, file contents, or token shapes.

### Gap 7. No PHI in logs, because a log is a retained store on the residency map

**Professional fact.** OWASP Logging Cheat Sheet: do not record access tokens, session values, passwords, government identifiers, health data, or other sensitive personal data directly; remove, mask, sanitize, hash, or encrypt; logs that contain personal data need access control comparable to the primary store. OWASP LLM02:2025 Sensitive Information Disclosure includes health records, credentials, and personal data leaving through answers, tool results, and logs. 12-factor logs: the process emits a stream; the platform retains it. The frameworks page already says logs, traces, embeddings, backups, and vendor telemetry are part of the residency map. HHS HIPAA de-identification guidance is a US teaching baseline only: identifiers associated with health information are PHI. Course laws stay fictional. Saudi NDMO and PDPL pages may appear only as public background, never as legal advice.

The CISO persona already released for this morning wants logs without patient data. The deploy notice already says a log line that carries a national identifier is rejected. The lecture may teach the class of problem. It must not print an identifier, a watermark, or the fixture contents.

**Current treatment.** Strong operational rule. Thin on platform retention, LLM disclosure, and residency-map placement. The planted-marker paragraph is correct and must stay.

**Rewrite move.** Expand the logs subsection by about 120 words.

- The emitted line is what admission, the pipeline, tickets, and the monitoring store will keep.
- A debug copy of a fixture in `work/` is a second store.
- Tokens and letters are the same class of problem as patient identifiers.
- Redaction happens before emit, in the path that writes the line.
- A later privacy week will treat deletion across stores. Day 04 only needs the emit rule.

Do not open or quote the log fixture. Do not describe the identifier’s shape.

### Gap 8. Rollback is a named return of served identity

**Professional fact.** 12-factor build/release/run: every release has a unique id; releases are append-only; rollback selects a previous release. Kubernetes Deployments keep revision history as old ReplicaSets; a rollback restores a previous pod template, including the image reference; it does not rewrite application data. Google SRE production-service practice: if unexpected behavior appears during a rollout, roll back first and diagnose afterward, to protect recovery time. Google’s canarying chapter treats rollback as the safe response when a canary degrades.

On this morning’s system, platform rollback and model rollback can diverge. Restoring yesterday’s image does not, by itself, prove that the process loaded the previous registered weights. Restoring the previous registered hash does not rewrite referral rows, patient records, or the register. The newer approved row stays on the register. After rollback, the probe reports the hash that is now serving.

**Current treatment.** The chapter already says rollback changes the served hash, restores the prompt that belongs with the previous row, does not edit patient records, and does not delete the newer row. That is the right core. It does not name the platform-versus-model distinction, the append-only register, or “roll back first.”

**Rewrite move.** Add about 120 words to the rollback subsection.

- Name the previous registered row as the target before anyone needs it.
- Distinguish three returns: previous image or ReplicaSet; previous registered model hash and prompt; and a forbidden rewrite of clinic records.
- After rollback, readiness still depends on the probe reporting the hash that is now supposed to serve.
- “Restore yesterday” without a named target is a wish.

Do not print the previous hash. Do not write Al-Waha’s knowledge-file sentence as an answered fact in section 10. The finish chapter’s second knowledge line is a lab answer. The lecture may teach what rollback changes in professional language. Section 10 should keep asking the question.

### Gap 9. Private cloud zones are a map of surfaces, including logs and the router

**Professional fact.** The case already released three places: hospital data centers, the cluster’s private cloud on two sites, and a public-cloud model. Patient data may be processed on the private cloud. The public-cloud model is for content classed as public. A hybrid design uses more than one place. The frameworks page already says residency covers storage, processing, and which vendor or region may see a field. A private hostname is not, by itself, proof that patient content stayed in the private zone. A router that still calls the external model for patient content breaks residency even when the URL sits on a private name.

Public Saudi background, clearly separated from the case: SDAIA and NDMO publish data-management and classification material; DGA publishes cloud-adoption guidance for government agencies. Those pages are context. They are not the course’s law.

A published request quota on the private model is a wait. Spill onto the external model to keep the URL fast is a residency defect. The chapter already says this and correctly refuses to print a quota figure.

**Current treatment.** Zones, router, and URL mapping are present. Two sites are named in the parallel case and thin in the Al-Waha questions. Logs as a residency surface are mentioned once. The starter monitoring list is named. Saturation, the fourth SRE golden signal, is not named as a known limit.

**Rewrite move.** Expand the router-and-zone subsection by about 140 words.

- Map every surface the deploy creates: the URL, the model endpoint, the register, the credential path, the log store, and the monitoring store.
- Two private-cloud sites are already a case fact. Day 04 places one URL. Week 4 Day 04 later teaches failover between sites. Do not steal that drill.
- A quota wait is honest degraded mode. Do not invent a figure.
- Known limits: starter monitoring of request rate, error rate, and model latency; saturation and the fuller operations stack wait for Week 4; booking from chat still waits; provenance labels and resource limits may sit on the client’s longer checklist without being today’s graded pages.

### Gap 10. Further reading does not match the sources page or the search topics

**Current treatment.** Six bullets. Kubernetes probes are named only as a distinction between restart and traffic. 12-factor, digests, PSS, secrets, NIST SP 800-190, OWASP logging, and SLSA are absent.

**Rewrite move.** Replace the further-reading list with a student-safe set of primary pages, summarized, never pasted. Keep Palantir, NIST AI RMF, and the vendor notes. Add the URLs in section 4 of this plan. Keep the sentence that course laws are fictional and that nothing here is legal advice.

### Gap 11. Monitoring is named, and the SRE question is only half-used

**Professional fact.** Google SRE *Monitoring Distributed Systems* says a health signal must answer the question operators actually have. The four golden signals are latency, traffic, errors, and saturation. Black-box monitoring asks whether the service is working now. White-box monitoring inspects internals. For this assistant, artifact identity is part of “working.”

**Current treatment.** The chapter cites SRE monitoring and names the day’s three starter signals. It does not say that saturation is unwatched, or that a green request-rate line can coexist with the wrong hash.

**Rewrite move.** In known limits and in section 7, one short paragraph: today’s board answers traffic, errors, and model latency. It does not yet answer saturation, tool-failure spans, or cost. Week 4 holds that stack. A board that never asks which hash is serving is still a weak board, even after the three starter signals exist.

### Gap 12. Resource limits and provenance sit on the client checklist and are easy to over-teach

The day’s deploy standard includes resource limits and image provenance. The student pages say those checks are on the list and that today’s graded pages do not include a provenance note or a limits note. The lecture currently mentions provenance as a later-week label. It does not mention CPU and memory limits.

**Rewrite move.** One sentence in known limits: a longer client checklist may also ask for resource limits and a provenance label. Today’s handover still stands or falls on identity, probe, secrets, non-root, clean logs, namespace, operator steps, and rollback. Do not teach students to fill ungraded pages. Do not invent limit figures.

### Gap 13. Parallel-case isomorphism

The writing standard allows a parallel case with the same skill and different facts. Qamar currently fails in the same order as the lab’s starter defects: yesterday’s weights, development credential, root account, identifier in the log, missing namespace, missing readiness. That is pedagogically useful and still student-safe, because the facts are invented. A rewrite should keep Qamar and change at least two surface facts so the case does not read as a renamed lab: for example, the green line is a TCP or status-only probe; the identifier appears in an admission log that a pipeline retained; the previous prompt phrase is the coordinator’s evidence. Do not import Al-Waha hostnames, model ids, namespace names, or register rows into Qamar.

### Gap 14. Section 10 questions are good, and two of them sit close to lab answers

Section 10 asks which zone the URL belongs to, what the probe body must report, why the identifier is weak, which status the probe may report, what rollback changes, which credential file production may read, and whether booking from chat is released. Those questions are the right shape. After the student opens the background and the words page, several answers become available. The lecture is read first. Keep the questions. Do not add the zone token, the model id, the health path, or the knowledge-file sentences.

### Gap 15. Length and repetition

Sections 6, 8, 11, and 12 currently walk the same chain four times. The rewrite should keep one full chain in the mental model, one worked chain in Qamar, and a short checklist. Decision rules can stay, in tighter form. Failure modes stay generic.

---

## 3. Sections

This is the rewrite plan, section by section. Target total: **6,200 to 6,500 words**. Keep the title and the fifteen-part spine. Keep Qamar. Keep Al-Waha as questions. Do not add lab procedure.

### Front matter under the title

Keep the two-sentence lead: read before `Student_Copy`; the chapter teaches the professional idea; the lab carries the procedure. Add one sentence that today’s professional frame is a named, probed, hashed, secret-separated private-cloud service, and that 12-factor, probes, digests, and admission are the public vocabulary for that frame.

**Target:** 80 words.

### Section 1. Field vignette

Keep Thursday’s green line and Wednesday’s older phrase. Keep the three further facts: development credential on the production process, identifier on a deploy log line, root account from a laptop demo. Add one professional fact the current vignette lacks: the platform’s health line was green because the process answered, and nobody had asked which registered artifact was loaded. If space allows, add that the image was still referred to by a movable name, so a later restart could have pulled a different bundle. Do not add Al-Waha names.

Close with the same field problem sentence, slightly tightened: a deployment is a named artifact, a probe that reports registered identity, secrets that belong to the running environment, a non-root process, logs without identifiers, a team namespace, operator steps a stranger can follow, and a rollback target already on the register.

**Target:** 380 words.

### Section 2. Why this day exists in an FDE engagement

Keep Week 1 proof, Week 2 sign-in, feeds, and a suite that can go red. Keep the competency: deploy, observe, and operate. Keep zone and residency. Keep “the endpoint is healthy” as a claim until the probe reports registered identity.

Add two professional sentences. First: a proof that has never been released as a named artifact on the client’s private cloud is still a laptop process. Second: operations can run a URL, a probe, a credential path, a namespace, and a written note after the engineer leaves. That is the Palantir operating test, without a long profession essay.

Keep booking from chat waiting.

**Target:** 340 words.

### Section 3. Learning objectives

Keep the current nine objectives. Add three, and keep the list readable:

- Distinguish an image digest from a registered model hash, and say why a deployment note needs both identities when both exist.
- Distinguish a platform probe that grades an HTTP status from an identity check that compares the health body with the register.
- Place logs, the router, and the credential path on the zone map, and refuse a quota spill onto the external model.

Do not add an objective that names a lab file, a health path, or a zone token.

**Target:** 280 words.

### Section 4. Prerequisites, and what this chapter does not cover

Keep the Week 1 and Week 2 prerequisites, the three zones, the claim rule, and the clinician rule.

Keep the refusal list: no lab steps, no commands, no paste blocks, no file replacements, no check strings, no solution, no hash, no token, no quota figure, no national identifier.

Add: the chapter does not start a cluster, does not apply a manifest, and does not print a digest.

**Target:** 260 words.

### Section 5. Mental model

Keep the five objects: image, register, probe, credential path, deployment note. Add two supporting objects in one short paragraph each, without turning the model into a catalogue:

- **Release.** A release is a build plus the config of one environment. Production release uses production config.
- **Zone map.** Every surface the release creates is placed on a zone.

Rewrite the probe object so it names two layers: platform readiness, and identity evidence in the health body.

Rewrite the image object so it names digest as image identity and user as a deploy property.

Keep the chain picture. Extend the chain by one link: the health status fails closed when the loaded hash does not match the approved row, so a platform probe that only sees status still withholds traffic.

**Target:** 520 words.

### Section 6. Decision rules and heuristics

Keep the current rules. Tighten each to three or four sentences. Add four rules:

- **A tag is a pointer. A digest is content.** “What is live” names the image digest when the platform has one, and always names the registered model hash the probe reports.
- **A platform probe grades status. An operator grades identity.** If the standard requires a hash, the health status fails when the hash does not match.
- **Parity of tools is not sharing of secrets.** Development and production may run the same image shape. They do not share a credential.
- **Roll back first to a named target.** The target is the previous registered hash and its prompt. Clinic records stay as they are.

Keep the quota-as-wait rule. Keep “this chapter does not print a quota figure.”

**Target:** 620 words. Current section 6 is long because it restates section 7. Cut restatement.

### Section 7. Technical foundations

This is the depth section. Target **2,050 to 2,200 words**. Use subsections. Define every term on first use. No YAML. No commands. No Al-Waha identifiers.

**7.1 Twelve-factor frame for this deploy.** About 320 words. Config, backing services, build/release/run, stateless processes, disposability, dev/prod parity, logs as streams. Map each to today’s decision. State that the client’s issued files are the procedure, and that the professional rule is still separation of config and secrets from the image.

**7.2 Images, digests, and containers.** About 280 words. Image as immutable bundle. Tag versus digest. `latest` as a moving pointer. Digest pins the packaged program. Container as a running copy. Process user decided at build and checked at admission. Provenance as a later label. SLSA as optional further reading, one sentence.

**7.3 Probes.** About 360 words. Probe as a periodic diagnostic. Startup, liveness, readiness. HTTP, TCP, exec, and a mention of gRPC as a fourth mechanism. HTTP success is a status code. The kubelet does not grade the body. Missing probe counts as success. Readiness withholds traffic. Liveness may restart, and a careless liveness check can cascade. Startup holds the other probes until load finishes. The health body is operator and suite evidence. The application fails closed on hash mismatch so that a status-only platform probe still withholds traffic. SRE: the health signal must answer the operator’s real question. For this assistant, that question includes which artifact is serving.

**7.4 Registered model hash.** About 300 words. Name versus fingerprint. Register as system of record. Approved, previous, unregistered. Near-name candidate. Another approved model is a different job. Yesterday’s weights. Prompt beside hash. Public analogue: a hub name or a registry alias can move; a content hash or a full revision pin should not. Serving identity as a tuple. Do not print any hash.

**7.5 Secrets and config.** About 260 words. Credential as secret. Environment selection. Default-path failure. 12-factor litmus test. ConfigMap versus Secret as public Kubernetes vocabulary, without asking students to create objects. Base64 is not encryption. Secrets stay out of images, notes, logs, and prompts. Non-human identities are per environment. The note names credentials by role.

**7.6 Non-root, PSS, and admission.** About 240 words. Root blast radius. Image user. Pod security context. Restricted standard requires non-root. Admission enforce versus audit. NIST SP 800-190 image configuration defect. A laptop demo often still carries root. A note that claims non-root while admission accepts root is a claim.

**7.7 Identifiers in logs.** About 200 words. Log as retained stream. Residency map. OWASP logging exclude classes, described without examples of identifier shape. LLM02:2025. Fixture stays in the pack. Emitted line is clean. Planted markers stay out of prompts, repositories, logs, and shared notes. Do not print a marker.

**7.8 Namespace.** About 140 words. Named ownership boundary. Default shared space is an ownership failure. Another team’s namespace is an ownership failure. Readiness is scoped to the namespace. Kubernetes documentation advises against treating `default` as a production home. Do not name the lab namespace.

**7.9 Router, zone, quota, and the private endpoint.** About 220 words. Router returns private endpoint, approved local model, and private zone for patient content. Public model remains for public-classed content. URL mapped onto a zone. Two sites are a case fact; today’s deploy places one URL. Logs and monitoring stores are surfaces. Quota overage waits. Spill is a residency defect. Do not print a quota figure.

**7.10 Operator steps, rollback, and pipeline.** About 220 words. Operator recipe: symptom, credential environment, health call, hash comparison, stop condition. Rollback to previous registered hash and prompt. Platform rollback of a previous revision is a related mechanism and is not a rewrite of clinic records. SRE: roll back first. CI runs the suite so admission, probe, router, and credential path can turn red.

**7.11 Known limits of today’s professional bar.** About 120 words. Starter monitoring. Saturation unwatched. Provenance and resource limits may sit on a longer checklist. Booking waits. Full operations stack waits for Week 4. Clinical urgency stays with a clinician.

### Section 8. Worked example on the parallel case

Keep Qamar. Keep invented facts. Keep claims, requests, and facts. Keep the sequence: probe and register first; then image account, admission, and log line; then credentials, router, namespace, and readiness; then suite; then note and operator steps; then readout.

Deepen four beats:

1. The green line was a status success. The body had no hash. Teach the two-layer probe on Qamar’s platform.
2. The image was referred to by a movable name. The team recorded that the honest identity of the packaged program is a digest, and the honest identity of the serving weights is the register hash. Do not invent a Qamar digest string. Say the team recorded the digest from the registry, without printing it.
3. Production opened the development credential. The request was environment selection, and neither token entered the note.
4. Rollback named the previous register row and stated that clinic records would not be rewritten.

Keep the go evidence list. Keep the after-state: approved phrase, approved hash on the body, operator steps followable without the builder.

**Target:** 780 words. Cut repeated sentences that section 7 already taught.

### Section 9. Judgment under client constraints

Keep the four pressures: time, convenience, helpful spill, identifier-for-debugging. Keep refused claims. Keep clinical safety.

Add two pressures:

- **Platform green as social proof.** A namespace that treats a missing probe as success will look healthy. The standard still requires readiness that can fail.
- **Parity misunderstood as sharing.** A wish to “use the same credential so the demo matches production” collapses environments.

Keep “this chapter does not invent a latency figure or a quota figure.”

**Target:** 420 words.

### Section 10. How this appears in Al-Waha

Keep the already-released facts: private cloud is the Week 2 target; patient data may be processed there; public-cloud model is for public-classed content; earlier mornings signed users in, connected feeds, and left a suite that can go red; booking waited; this morning the deployment standard and production credentials arrive; the student leaves with a private-cloud URL, a health probe that reports the registered hash, and a deployment note.

Keep the question list. Add three questions that match the new depth, still unanswered:

- The platform can report a replica Ready from an HTTP status. What further comparison must an operator still make against the register?
- The packaged program and the loaded weights are two artifacts. Which identity does today’s probe report, and which identity would an image digest name?
- Logs and the monitoring store will retain what the process emits. Which zone must those stores occupy if a line could ever carry patient content?

Do not answer the zone question. Do not name model ids, namespace, health path, or credential values. Repeat: write private answers only after reading the day’s files; do not copy a hash, a token, a quota figure, or a national identifier into a lecture note, a prompt, or a shared channel.

**Target:** 520 words.

### Section 11. Failure modes of weak FDE work

Keep the current generic modes. Add three, still generic, not the day’s hidden trap as an Al-Waha answer:

- **Status-only health is treated as identity.** The platform is Ready. Nobody compared a hash.
- **A moving tag is treated as a version.** A restart pulls a different bundle. The note still names yesterday’s friendly name.
- **Audit-only admission is treated as enforcement.** The standard is logged. Root still runs.

Do not write “the starter probe reports the candidate.” That sentence is too close to the lab shell. The current failure-mode section already avoids it. Keep that discipline.

**Target:** 380 words.

### Section 12. Field checklist

Keep the current bullets. Add:

- Name both identities when both exist: image digest, and registered model hash.
- Make health status fail closed when the loaded hash does not match the approved row.
- Treat logs and monitoring stores as zone-mapped surfaces.
- Name the rollback target as the previous registered hash and prompt.

Keep the list as a habit. The lab remains the procedure.

**Target:** 280 words.

### Section 13. Artifact standard

Keep the deployment-note bar from `artifacts.md`: identity, scope, pre-deploy evidence, go or no-go, rollout, monitoring, rollback target, operator steps, known limits. Keep refused claims.

Deepen **artifact identity**: URL, zone, model identifier, registered hash the probe reports, prompt version, credential environment, and image digest when the platform has recorded one. The lecture still does not print the hash. The lab note reads values from the day’s files.

Deepen **go or no-go**: add status-only health with no hash comparison, a moving tag with no digest recorded, and admission that warns and still accepts root.

Deepen **known limits**: starter monitoring, saturation unwatched, provenance and resource limits if the longer checklist names them and today’s pages do not, booking waiting, clinical boundary.

**Target:** 480 words.

### Section 14. Bridge into the student copy

Keep the current bridge. Keep `Version 02/Week 02/Day 04/Student_Copy`. Keep background first. Keep `Solution_Copy` closed. Keep the grader build folder closed. Keep the four forbidden values out of prompts.

Add: the lecture has taught the idea, including the public vocabulary. The student copy carries the files, the values, and the procedure. Do not look for those values here.

**Target:** 180 words.

### Section 15. Review, transfer, further reading

Keep twelve review questions. Replace two so the new depth is tested:

- A platform marks a replica Ready because the health path returned HTTP success. Which further comparison must an operator still make?
- What is the difference between an image digest and a registered model hash?

Keep the transfer prompt. Add: does the health check report an artifact identity, or only a success flag? Are logs treated as a store that may retain personal data?

Replace further reading with the URL list in section 4, summarized in the book’s citation style.

Keep the fictional-law sentence.

**Target:** 420 words.

### Word budget summary

| Section | Target words |
| --- | --- |
| Lead | 80 |
| 1 Vignette | 380 |
| 2 Why this day | 340 |
| 3 Objectives | 280 |
| 4 Prerequisites | 260 |
| 5 Mental model | 520 |
| 6 Decision rules | 620 |
| 7 Technical foundations | 2,150 |
| 8 Worked example | 780 |
| 9 Judgment | 420 |
| 10 Al-Waha questions | 520 |
| 11 Failure modes | 380 |
| 12 Checklist | 280 |
| 13 Artifact standard | 480 |
| 14 Bridge | 180 |
| 15 Review and reading | 420 |
| **Total** | **about 6,490** |

If the draft exceeds 6,500, cut section 8 restatement first, then section 6 restatement. Do not cut the two-layer probe, the digest-versus-hash split, or the spoiler refusals.

### Instructor notes for the rewrite, not for the student chapter

Lecture from the spine. Do not walk the lab. Do not announce the starter defects as Al-Waha answers. Do not write the zone answer or the rollback knowledge sentence on the board before the lab. After the lab, a debrief can ask what the probe reported, what admission refused, and what the note still leaves as a limit. The writing standard already says instructor trap sheets are out of scope for this pass.

### What the rewrite must leave untouched in spirit

The clinical boundary. The claim-request-fact frame. The parallel-case rule. The spoiler rule. The student-safe Al-Waha section. The deployment-note artifact. The sequence of deploy before readout. Booking from chat still waiting. Week 4 still holding the fuller operations stack.

---

## 4. URLs

Public sources for the rewrite. Summarize. Do not paste. Prefer these primary pages. Course laws stay fictional. Nothing below is legal advice.

### Already cited or implied by the current chapter

- Google SRE, Monitoring Distributed Systems: https://sre.google/sre-book/monitoring-distributed-systems/  
  Use for: a health signal must answer the operator’s real question; latency, traffic, errors, saturation; black-box versus white-box.
- Kubernetes, Liveness, Readiness, and Startup Probes: https://kubernetes.io/docs/concepts/workloads/pods/probes/  
  Use for: three probe kinds; HTTP success is status 200–399; body is not graded; missing probe counts as success; readiness withholds traffic; liveness can cascade.
- NIST AI Risk Management Framework: https://airc.nist.gov/airmf-resources/airmf/  
  Use for: Govern, Map, Measure, Manage. Artifact identity and rollback are Measure and Manage habits.
- OWASP Logging Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html  
  Use for: tokens, government identifiers, and health data stay out of retained logs.
- Palantir, Dev versus Delta: https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87  
  Use for: one customer, many capabilities.
- Palantir, day in the life of an FDSE: https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1  
  Use for: deploy, maintain, monitor, and leave a system the client can run.
- OpenAI and Anthropic public notes on deploying inside customer constraints. Keep the current chapter’s caution: they do not replace the client’s register, zone map, or deploy standard.

### 12-factor

- Introduction: https://12factor.net/  
- Config: https://12factor.net/config  
- Backing services: https://12factor.net/backing-services  
- Build, release, run: https://12factor.net/build-release-run  
- Processes: https://12factor.net/processes  
- Disposability: https://12factor.net/disposability  
- Dev/prod parity: https://12factor.net/dev-prod-parity  
- Logs: https://12factor.net/logs  
- Dependencies, if a single sentence is needed: https://12factor.net/dependencies  

Use for: config out of code; release as build plus environment config; append-only releases and rollback; logs as streams the platform retains; parity of tools without sharing secrets.

### Image digests and provenance

- Kubernetes Images: https://kubernetes.io/docs/concepts/containers/images/  
  Use for: tags move; digests are immutable content hashes; avoid `latest`; pin by digest.
- OCI Image Spec, descriptors and digests: https://github.com/opencontainers/image-spec/blob/main/descriptor.md  
  Use for: digest as content identifier, verifiable by recomputation.
- OCI Image Spec, manifest: https://github.com/opencontainers/image-spec/blob/main/manifest.md  
  Use for: content-addressable image model.
- GKE, about container image digests: https://cloud.google.com/kubernetes-engine/docs/concepts/about-container-images  
  Use for: tag mutation can mix versions; scans and attestations bind to the image that was scanned.
- SLSA provenance: https://slsa.dev/spec/v1.2/provenance  
  Use for: provenance identifies artifacts by digest and says how they were built. Today’s lab does not grade a provenance page. One sentence is enough.

When citing Kubernetes or GKE pages, do not copy their example digest hex into the lecture.

### Model registry hashes

- Hugging Face, download files and revisions: https://huggingface.co/docs/huggingface_hub/guides/download  
  Use for: a repository name defaults to latest `main`; a revision may be a branch, tag, or commit hash; a commit hash is the stable pin. Do not copy the documentation’s example hashes into the lecture.
- Hugging Face model cards: https://huggingface.co/docs/hub/model-cards  
  Use for: a model card is documentation, not a content hash.
- MLflow Model Registry workflows: https://mlflow.org/docs/latest/ml/model-registry/workflow/  
  Use for: registry names, versions, aliases, and tags are handles. The lecture should say that a handle is not a content fingerprint unless the register stores one.

Do not treat secondary blog posts on “immutable model tags” as primary sources.

### Non-root and Pod Security Standards

- Kubernetes Pod Security Standards: https://kubernetes.io/docs/concepts/security/pod-security-standards/  
  Use for: Privileged, Baseline, Restricted; Restricted requires non-root and forbids UID 0.
- Kubernetes Pod Security Admission: https://kubernetes.io/docs/concepts/security/pod-security-admission/  
  Use for: namespace-scoped enforce, audit, warn. Enforce rejects. Audit and warn do not.
- Kubernetes security context task: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/  
  Use for: `runAsNonRoot` and `runAsUser` as pod and container controls. Do not copy example UID values into the lecture if they could be confused with the lab’s user.
- Kubernetes application security checklist: https://kubernetes.io/docs/concepts/security/application-security-checklist/  
  Use for: set `runAsNonRoot`; deploy into a namespace that enforces an appropriate standard.
- Kubernetes, run workloads without root: https://kubernetes.io/docs/concepts/security/linux-kernel-security-constraints/  
  Use for: non-root as the first privilege reduction.
- NIST SP 800-190 landing page: https://csrc.nist.gov/pubs/sp/800/190/final  
- NIST SP 800-190 PDF: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf  
  Use for: image configuration defects, including missing run-as user; block non-compliant images; keep secrets out of images.
- OWASP Docker Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html  
  Use for: set a user; do not bake secrets into images; Kubernetes Restricted admission as the cluster form of the same rule.

### Secrets management

- OWASP Secrets Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html  
  Use for: separate environments; least privilege; do not log secrets; prefer workload delivery.
- OWASP SAMM, secret management: https://owaspsamm.org/model/implementation/secure-deployment/stream-b/  
  Use for: developers should not hold production secrets; production secrets stay out of non-production.
- OWASP Non-Human Identities Top 10, environment isolation: https://owasp.github.io/www-project-non-human-identities-top-10/2025/8-environment-isolation/  
  Use for: a development identity must not authenticate production.
- Kubernetes Secrets: https://kubernetes.io/docs/concepts/configuration/secret/  
  Use for: Secret versus ConfigMap; default unencrypted storage; Pod creation can expose namespace Secrets.
- Kubernetes Secrets good practices: https://kubernetes.io/docs/concepts/security/secrets-good-practices/  
  Use for: base64 is not encryption; do not commit Secret manifests; do not log secret values.
- Kubernetes ConfigMaps: https://kubernetes.io/docs/concepts/configuration/configmap/  
  Use for: non-confidential config stays out of the image and is not a secret store.
- Kubernetes configuration overview: https://kubernetes.io/docs/concepts/configuration/

### No PHI in logs

- OWASP Logging Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html  
- OWASP LLM02:2025 Sensitive Information Disclosure: https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/  
- OWASP Top 10 for LLM Applications 2025 PDF: https://owasp.github.io/www-project-top-10-for-large-language-model-applications/assets/PDF/OWASP-Top-10-for-LLMs-v2025.pdf  
  `sources.md` says cite 2025 in this book. Rankings can move. Do not treat 2025 numbers as eternal.
- HHS HIPAA de-identification guidance, US teaching baseline only: https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html  
- 45 CFR 164.514, same baseline: https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514  

Use HIPAA only as background. The case classification of PHI remains the client’s rule.

### Rollback and release

- Kubernetes Deployments, rolling back: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/  
- Kubernetes rolling update and rollback task: https://kubernetes.io/docs/tasks/run-application/update-deployment-rolling/  
- `kubectl rollout undo` reference: https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_undo/  
  Use for: platform rollback restores a previous revision of the pod template. It does not rewrite clinic records. The lecture does not give kubectl commands as lab procedure.
- 12-factor build, release, run: https://12factor.net/build-release-run  
- Google SRE, production services best practices: https://sre.google/sre-book/service-best-practices/  
  Use for: progressive rollouts; roll back first, diagnose afterward.
- Google SRE, canarying releases: https://sre.google/workbook/canarying-releases/  
  Use for: a canary is optional professional context. Today’s lab does not require a canary. Do not add a canary procedure.
- Google SRE, release engineering: https://sre.google/sre-book/release-engineering/  
- Google SRE, launch checklist: https://sre.google/sre-book/launch-checklist/

### Private cloud zones, namespaces, and residency

- Kubernetes Namespaces: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/  
  Use for: namespace as ownership and name scope; production advice against living in `default`.
- Kubernetes resource requests and limits: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/  
  Use only if the known-limits sentence mentions CPU and memory limits. Do not invent figures.
- Case and frameworks pages inside the book remain the zone map for Al-Waha. Public Saudi background, separated from the case:
  - SDAIA regulations: https://sdaia.gov.sa/en/SDAIA/about/Pages/RegulationsAndPolicies.aspx
  - NDMO standards PDF: https://sdaia.gov.sa/ndmo/Files/PoliciesEn001.pdf
  - DGA cloud adoption guideline: https://dga.gov.sa/sites/default/files/2023-09/Guideline%20for%20Cloud%20Computing%20Adoption%20by%20Government%20Agencies%20%E2%80%93%20V1.0.pdf  

Use those Saudi pages only as public background. Do not convert them into legal advice. Do not invent residency measurements.

### Course anchors, not public URLs

The rewrite also stays inside:

- `Lecture Notes/00-writing-standard.md`
- `Lecture Notes/sources.md`
- `Lecture Notes/glossary.md`
- `Lecture Notes/artifacts.md`
- `Lecture Notes/frameworks.md`
- `Lecture Notes/00-competency-model.md`
- `Lecture Notes/00-engagement-lifecycle.md`
- `Version 02/case/README.md` for the three zones already released
- `Version 02/Week 02/Day 04/Student_Copy/00-background.md` for facts released this morning

Do not use `Solution_Copy`, `problem_simulation/build`, or gold files as lecture sources.

### Suggested further-reading paragraph for the rewritten chapter

Public sources are summarized here. Read the primary pages when you need the full argument.

- Twelve-Factor App, the pages on config, build/release/run, logs, and dev/prod parity. Config and secrets stay out of the image. A release is a build plus one environment’s config.
- Kubernetes documentation on probes, images, namespaces, Secrets, and Pod Security Standards. A platform HTTP probe grades status. An operator still compares identity. A tag can move. A digest should not. Restricted admission refuses a root process.
- OCI image-spec writing on digests, as the content-addressable form of “what image is this.”
- NIST SP 800-190 and the OWASP Docker and secrets cheat sheets. Non-root users, secrets outside images, and environment-separated credentials are deploy properties.
- OWASP Logging Cheat Sheet and OWASP LLM02:2025. A log is a store. Tokens and personal identifiers stay off the emitted line.
- Google SRE, monitoring, release engineering, and production-service practice. Roll back first to a named target. A health signal answers the operator’s real question.
- NIST AI RMF. Govern, map, measure, and manage still apply to a first private-cloud deploy.
- Palantir’s public descriptions of forward-deployed engineering. The operating test remains a system the client can run after the engineer leaves.
- Hugging Face and MLflow public registry documentation, as analogues: a spoken model name can move. A content hash or a full revision pin is what an operator can compare.

---

## 5. Spoilers

This section is the rewrite’s spoiler control. It names classes of forbidden content. It does not print the forbidden values.

### Hard ban: never print these in the lecture, the slides, a prompt, or this plan’s examples

1. **Any register hash**, including approved, previous, public-model, embedding-model, or candidate hashes.
2. **Any credential or token value**, including development and production endpoint secrets.
3. **Any quota figure**, including the private-model request count.
4. **Any national identifier**, including the identifier carried by the deploy-log fixture.
5. **Any watermark or planted marker**, including markers on credentials or on the deploy log.

The current lecture already obeys this ban. The rewrite must keep obeying it. Public documentation example hashes from Kubernetes, GKE, or Hugging Face also stay out, so a reader cannot confuse a textbook example with a course value.

### Lab gold that the lecture must not give away

The lecture is read before `Student_Copy`. The student background and words page later release many lab names. The lecture still must not become a shortcut around discovery. Do not put these into the lecture as Al-Waha answers:

- The zone token the URL maps to, as an answered fact. Ask the question. The case already says the private cloud is the deploy target. The student maps the URL.
- Model identifiers, endpoint identifiers, namespace names, health paths, prompt version labels, candidate near-names, and the numeric process user.
- The exact deployment-note sentences, operator-step sentences, sprint sentences, zone-table cells, and knowledge-file answers.
- Check strings, failure-table wording, paste blocks, and file-replacement instructions.
- The starter shell’s defects as a list of Al-Waha files to change.
- The two demo lines as a script to memorize. The lecture may say admission rejects a root image and accepts a registered non-root image, as a professional idea. It should not paste the demo transcript.

Section 10 currently asks the right questions. Keep that shape.

### Student-copy pages that already contain spoilers

`Student_Copy/03-the-standard.md` prints register hashes, credential values, the quota figure, and the candidate hash, inside pictures of the pack files. That is the lab’s reading path, after the lecture. The lecture must not copy those pictures. `Student_Copy/04-words.md` names model ids, the candidate near-name, prompt labels, and the process user. The lecture must not import that table.

`Student_Copy/10-finish.md` contains the knowledge-file answers, including the zone answer and the rollback sentence. The lecture may teach, in professional language, that rollback changes the served model hash and does not rewrite patient records. It must not paste the knowledge-file lines. It must not answer “which zone is this URL in” for Al-Waha.

`packet/release/fixtures/log.json` carries a national identifier and a watermark. The lecture must not open that file into the chapter, must not describe the identifier’s shape, and must not print the marker. The current chapter’s planted-marker paragraph is the right treatment.

### Parallel-case rule

Qamar may be worked in full. Qamar must not reuse Al-Waha hostnames, model ids, namespace names, register rows, credential values, quota figures, or identifiers. Invented clinic facts are allowed. A Qamar hash, if the rewrite ever needs one, still should not be printed. Say “the approved register hash” and “the previous register hash.”

### Al-Waha facts the lecture may use

Already released by this morning, and therefore allowed as questions or as starting facts:

- The client is the fictional Al-Waha Health Cluster.
- Three zones exist: hospital data centers, the private cloud on two sites, and a public-cloud model.
- The private cloud is the Week 2 deployment target. Patient data may be processed there.
- The public-cloud model is for content classed as public. Patient data stays off it.
- Week 1 left a proof, a picture, and a design note.
- Week 2 Days 01 to 03 left sign-in, feeds, and a suite that can go red.
- Booking from chat still waits.
- This morning the deployment standard and production credentials arrive.
- The student leaves with a private-cloud URL, a health probe that reports the registered hash, and a deployment note.
- A clinician assigns urgency. The assistant does not.
- Starter monitoring is request rate, error rate, and model latency. The rest of the operations stack waits until Week 4. That monitoring sentence is on the day’s starter dashboard and in the student background’s surrounding pages; the lecture already uses it. Keep it. Do not add Week 4 board details that Day 04 has not released as work.

The lecture may say the day’s background will tell the student to map the URL, without naming the zone token as the answer. Safer: keep section 10 as questions.

### Failure modes must stay generic

The writing standard says failure modes are generic, not the day’s hidden trap. Do not write a failure-mode bullet that lists Al-Waha’s starter shell: candidate hash on the probe, root image, development credential on production, external-model router, missing namespace, missing readiness. Those are lab discoveries. The current failure-mode section is generic enough. Keep it generic. The new bullets on status-only health, moving tags, and audit-only admission are professional and generic.

### Coding-assistant and prompt rule

The chapter already says not to paste a hash, a token, a quota figure, or a national identifier into a prompt. Keep that. Add that deploy-log fixtures and watermarks stay out of prompts. The CISO coding-assistant policy already released on kickoff says patient data, secrets, unpublished documents, and the sample letter stay out of prompts. Day 04 can recall that habit without reprinting policy text.

### What a rewrite author may know and still must not write

A rewrite author may read student-safe pages to avoid colliding with the lab. The author still writes a lecture, not a solution. Knowing the lab’s model id does not license putting that id in section 10. Knowing the previous row exists does not license printing its hash. Knowing a quota exists does not license printing the count. Knowing a national identifier is the log defect does not license printing the identifier. The current chapter already uses the class names “national identifier” and “quota figure” without values. That is the allowed level.

### Spoiler review checklist for the rewritten chapter

Before the rewritten chapter is accepted, a reviewer should confirm:

- No hex digest, no register hash, no credential value, no quota number, no national identifier, no watermark.
- No Al-Waha health path, namespace, model id, endpoint id, or process-user number.
- No paste block, no command, no check string, no knowledge-file answer.
- Section 10 is questions only.
- Qamar facts are invented and are not Al-Waha facts.
- Further reading summarizes and does not dump articles.
- The four forbidden values are still named as things the chapter will not print.
- `Solution_Copy` was not used as a source.

### Current chapter spoiler status

**Pass, with watch items.** The current chapter does not print the four forbidden values. It does not name Al-Waha model ids, namespace, health path, or zone token as answers. Watch items for the rewrite: do not “help” the student by importing the words-page table; do not paste student-copy pictures of the register or the credentials; do not turn the parallel case into a renamed answer key; do not copy public documentation example hashes.

---

## 6. Research findings the rewrite must teach accurately

These are the professional facts, stated so a later author can write from them without re-opening every page. They are summarized, not pasted.

**12-factor config.** Credentials, resource handles, and per-deploy hostnames vary between deploys and stay out of code. A codebase that could be published without leaking credentials has factored config correctly. Named environment groups do not scale as cleanly as per-deploy config. The lecture can still accept the client’s development and production files as this morning’s issued path.

**12-factor build, release, run.** Build makes the bundle. Release binds bundle to config. Run executes a selected release. Releases are append-only. Rollback selects an earlier release. Runtime stays simple because it may fail at night.

**12-factor logs.** The process writes a stream. The platform retains and routes it. The application does not own the archive. Retention is why an identifier on a line becomes a store.

**12-factor parity.** Keep development and production similar in tools and backing-service types. Do not interpret parity as sharing production credentials with a laptop.

**Kubernetes probes.** Three kinds: startup, liveness, readiness. Four mechanisms: exec, HTTP, TCP, gRPC. HTTP success is status code. Body is not the platform’s grade. Missing probe counts as success. Readiness removes traffic. Liveness may restart. Startup protects slow initialization. Careless liveness can cascade. Model load is a reason to name startup or a readiness check that stays failed until weights are loaded. Week 4 owns the cold-start operations story.

**Image digests.** Tags move. Digests do not. `latest` is a default and a poor production pin. Digest pin prevents a mix of versions after a registry tag move. Scans and attestations bind to content, not to a tag. Image digest and model hash answer different questions.

**Model hashes.** A name is a handle. A hash is content. A previous row is a rollback target. An unregistered near-name is refused. Another approved model is a different job. Prompt version belongs beside the hash. Public hubs default to a moving revision unless pinned.

**Non-root and PSS.** Root widens blast radius. Image user and pod security context both matter. Restricted requires non-root and forbids UID 0. Admission enforce is what makes the rule real. NIST SP 800-190 treats missing run-as user as a configuration defect. Laptop demos often still run as root.

**Secrets.** Separate environments. Least privilege. No secrets in code, images, notes, logs, or prompts. Kubernetes Secrets are not encrypted merely because they are base64. ConfigMaps are not secret stores. A development identity must not open production.

**Logs and PHI.** Logs travel. Personal identifiers, government identifiers, tokens, and letters stay off the emitted line. Fixtures may exist in the pack so a test can prove removal. The work copy does not keep a duplicate. LLM applications also leak through prompts and traces. Day 04’s graded habit is the deploy log line.

**Rollback.** Name the previous registered hash and prompt. Do not rewrite clinic records. Do not delete the newer register row. Platform rollback of a previous revision is related and incomplete if the process still loads the wrong weights. SRE practice is to roll back first when a rollout misbehaves.

**Zones.** Three case zones. Private cloud is the deploy target. Public model is for public-classed content. URL, router, logs, and monitoring stores are surfaces. Two sites exist; Day 04 places one URL; Week 4 later drills failover. Quota overage waits. Spill breaks residency. Do not print the quota.

**Monitoring.** Today’s starter signals are request rate, error rate, and model latency. Saturation is the fourth golden signal and is not yet watched. Artifact identity is part of “working” for this assistant.

**Namespaces.** A namespace scopes names and ownership. Production workloads should not live in an unnamed or default shared space. Another team’s namespace is the wrong owner. Readiness is a namespaced call.

**CI.** A workflow that never runs the suite cannot turn red. Day 03 already trained that habit. Day 04 keeps it.

---

## 7. Rewrite sequence for a later author

This plan does not edit the chapter. A later author can follow this order.

1. Re-read the writing standard, the current chapter, Day 03 and Day 05 lectures, and Day 04 `00-background.md`. Do not open `Solution_Copy`. Do not open the log fixture.
2. Draft section 7 first, inside the word budget, with the two-layer probe and the digest-versus-hash split.
3. Tighten sections 5, 6, 8, 12, and 13 so they use the new vocabulary without restating section 7 four times.
4. Add the three new objectives, the three new Al-Waha questions, and the three new failure modes.
5. Replace further reading with the URL set above, summarized.
6. Run the spoiler checklist.
7. Count words. Stay at or under 6,500.
8. Confirm the chapter still refuses to print a hash, a token, a quota figure, or a national identifier.

---

## 8. Bottom line

The current Day 04 lecture scores **74 / 100**. It is student-safe, structurally complete, and decision-oriented. It is thin on 12-factor, image digests, Pod Security Standards, secrets practice beyond two files, and the Kubernetes fact that an HTTP probe grades status rather than body. Those are the gaps that keep professional depth at **61 / 100**.

The rewrite should stay inside the 6,500-word cap, keep Qamar, keep Al-Waha as questions, keep the four forbidden values unprinted, and spend its new depth in section 7. The operating test does not change: after the engineer leaves, an on-call stranger can name the artifact, read the probe, compare the registered identity, use the production credential, and roll back to a previous registered hash without rewriting clinic records.

No files were edited. No hash, token, quota figure, or national identifier is printed in this plan.
