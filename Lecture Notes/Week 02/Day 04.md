# Week 2 Day 04 — Deploy a named, probed, hashed service

Read this chapter before you open that day's `Student_Copy`. It teaches the professional idea of a private-cloud deployment. The lab chapters carry the procedure. Today's professional frame is a named, probed, hashed, secret-separated private-cloud service. The public vocabulary for that frame is the Twelve-Factor App, Kubernetes probes and admission, image digests, and environment-separated secrets.

## 1. Field vignette

Qamar Specialty Clinics is a fictional private clinic group with two outpatient sites and a small referral desk. The group asked a forward-deployed team to put a status assistant on the group's own private cloud. The assistant answers a coordinator's question about whether a referral has been received. Booking stays with the desk. A clinician owns clinical decisions, including urgency.

On Thursday afternoon the platform page showed a green health line. The check behind that line was a TCP probe. The port was open. The URL answered. The process was up. A coordinator then asked a status question that the desk had already answered on Wednesday with a newer routing phrase. The reply used Wednesday's older phrase. The weights in memory were yesterday's weights. The health line had asked whether a socket accepted a connection. Nobody had asked which registered artifact was loaded.

The same afternoon produced four further facts. The production process was authenticating with the development credential, because the two files sat in one folder and the process opened the first one it found. An admission log line carried a patient identifier that a test fixture had printed during admission, and the pipeline retained that line. The container account was the root account, because the image had been built for a laptop demo and nobody had changed the user before the private-cloud push. The image itself was still referred to by a movable friendly name, so a later restart could have pulled a different bundle while the note still named yesterday's label.

The on-call engineer could restart the process. The health line stayed silent on which registered artifact was serving, which credential the process held, which image digest had actually started, and how to return to the previous approved weights while clinic records stayed as they were.

That is the field problem this chapter trains. A URL that answers is a start. A deployment is a named artifact, a probe that reports the registered identity of what is serving, secrets that belong to the running environment, a non-root process, clean logs, a team namespace, operator steps a stranger can follow, and a rollback target already on the register.

## 2. Why this day exists in an FDE engagement

Week 1 left a working proof, an architecture picture, and a design note. Week 2 has already signed a patient and a coordinator in, connected the feeds the client actually runs, and built a suite that can go red. Those movements still live on a development path. A proof that has never been released as a named artifact on the client's private cloud is still a laptop process.

A forward deployed engineer is judged by a system the client can run after the engineer leaves. Operations can run a URL, a probe, a credential path, a namespace, and a written note. Palantir's public descriptions of forward-deployed work treat that operating test as the measure of the role: one customer, many capabilities, and a system the client can keep running. See https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87 and https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1. The competency under load today is deploy, observe, and operate: ship a named, hashed, probed, secret-separated service, then leave steps an on-call engineer can follow.

The day also sits on two earlier frames. Zone and residency say where patient data may be processed. The private cloud is the place the client has allowed for that processing. A router that still points at a public-cloud model for patient content breaks the residency map even when the URL itself sits on a private hostname. "The endpoint is healthy" remains a claim until the probe reports the registered hash of the artifact that is actually serving, and until an operator has compared that hash with the register.

The engagement lifecycle names this movement as test and deploy. Tests that can fail came first. Today the suite, the image, the probe, and the note become one shipping story. Booking from chat, where the client has yet to release it, remains a named wait.

## 3. Learning objectives

After this chapter you should be able to do the following.

- Distinguish a process that is up from a replica that is serving the approved artifact.
- Explain why a model identifier and a model hash are two different facts, and why the probe reports the hash.
- Distinguish an image digest from a registered model hash, and say why a deployment note needs both identities when both exist.
- Distinguish a platform probe that grades an HTTP status from an identity check that compares the health body with the register.
- State what an image, a container, a non-root account, a pod security context, and admission each decide.
- Keep development secrets and production secrets on separate paths, and keep both out of notes, logs, and coding-assistant prompts.
- Treat a deploy log as a retained store on the residency map, and keep a patient identifier off the emitted line.
- Place a workload in a named namespace and say why an unnamed or shared namespace is an ownership failure.
- Place logs, the router, and the credential path on the zone map, and refuse a quota spill onto the external model.
- Write operator steps that a person who did not build the system can follow with the production credential.
- Describe rollback as a change of served hash back to the previous registered hash, and say what rollback leaves untouched.
- Read a deployment note against the professional bar: identity, scope, evidence, go or no-go, rollout, monitoring, rollback, operator steps, and known limits.

## 4. Prerequisites, and what this chapter does not cover

You should already hold the Week 1 proof: intake that stops for a coordinator, a self-service path that can ask for status, a return that cannot leave without a person, and a design that named non-goals. You should already hold the Week 2 path so far: sign-in, feeds, and a suite that can fail. You should already know the three zones: hospital data centers, the client's private cloud, and the public-cloud model. Patient identifiers stay in the private zone. The external model is for content the client has classed as public. A claim stays a claim until a file, a log, or a measurement supports it. A clinician assigns urgency. The assistant hands emergency wording to a human.

This chapter does not cover the lab steps. It does not give commands, paste blocks, file replacements, check strings, or the day's solution. It does not start a cluster, apply a manifest, or print a digest. It does not print a hash, a token, a quota figure, or a national identifier. Those values, when the client has issued them, live in the day's files. Read this chapter for the decision. Open the student copy for the procedure.

## 5. Mental model

Hold seven objects in mind. They are related, and they answer different questions.

The **image** is the packaged program: the application, its runtime, and the account the process will use. A **container** is one running copy of that image. An image digest is the content identity of that packaged program. A friendly tag is a pointer that a registry can move. An image that still uses the root account will start a container that still uses the root account, unless the pod security context or admission refuses it.

The **register** is the system of record for which model artifact may be served. A row carries an identifier, a status, a zone, and a hash. The identifier is a name people speak. The hash is the content identity of the weights. A name can be reused. A hash should stay still when the weights stay still. An approved row is the row the probe is allowed to report. A previous row is the rollback target. An unregistered near-name is a candidate, even when the spelling looks close.

The **probe** has two layers. The **platform probe** is the periodic diagnostic the kubelet, or a similar runtime, runs against the container. For an HTTP probe, success is a status code in the success range. The platform uses that result to withhold traffic or to restart. The **identity check** is the comparison an operator, a suite, or an application-level health path makes between the health body and the register. A useful health path fails closed when the loaded hash differs from the approved row, so a platform probe that grades status still withholds traffic from an unconfirmed replica. Readiness withholds traffic. Liveness, if the platform uses it, asks whether the process should be restarted. A green liveness line can coexist with yesterday's weights. A startup probe, when configured, holds the other probes until a process that must load weights has finished that load.

The **credential path** is how the process authenticates to the endpoint and the register. Development and production each have their own credential. Production reads the production credential. Config that varies by environment, including hostnames and resource handles, stays out of the image.

The **release** is a build plus the config of one environment. Production release uses production config. A later change creates a new release. Rollback selects a previous release from an append-only ledger.

The **zone map** places every surface the release creates: the URL, the model endpoint, the register, the credential path, the log store, and the monitoring store. A private hostname is one surface. The router, the logs, and the telemetry store are further surfaces.

The **deployment note** is the written piece operations will hold. It names the artifact, the zone, the probe, the credentials by environment, the monitoring that exists today, the boundary the assistant still keeps, the rollback target, and the operator steps. A sentence that says the service was deployed, with no version and no hash, is a claim.

A useful picture is a chain. The register names the approved hash. The process loads that artifact. The health path reports the hash that is loaded, and it fails the status when that hash differs from the approved row. The platform probe, grading that status, withholds traffic until the status succeeds. Production uses the production credential. Admission refuses a root account and a log line that still carries an identifier. The namespace holds the workload. The operator reads the probe with the production credential and compares the reported hash with the register. Rollback points the served hash at the previous registered row. If any link is missing, the green health line is answering a weaker question than the one the client thinks it answered.

## 6. Decision rules and heuristics

Use these rules when a client asks you to put the service live.

**A URL is a location. A deployment is an identity.** Name the artifact, the registered hash, the zone, and the environment. When the platform has recorded an image digest, name that digest as well. A process that answered is a start.

**A tag is a pointer. A digest is content.** The honest answer to "what is live" names the image digest when the platform has one, and it always names the registered model hash the probe reports. Those two identities answer two questions. A note that names one of them leaves the other unanswered.

**The probe reports what is serving.** A health line that names the model and stays silent on the hash is incomplete. When the hash differs from the approved register row, the replica is unready, even when the HTTP status would otherwise succeed. The application therefore fails the health status on a mismatch, so a status-only platform probe still withholds traffic.

**A platform probe grades status. An operator grades identity.** Kubernetes HTTP probes succeed on a status code in the success range. The platform leaves the body unread as a grade. The operator, the suite, and any check that actually reads the body still compare the reported hash with the register.

**The register beats a nearby name.** A candidate whose spelling sits close to the approved identifier remains unregistered. Another approved model on the same register is a different job. The probe reports the row for the model this assistant is allowed to serve.

**Production reads production secrets.** A shared folder is a laptop convenience. On a private-cloud production process it is a defect. Parity of tools is a twelve-factor habit. Sharing of secrets is a crossed environment.

**The container account is part of the artifact.** The image names the user. The pod security context can require a non-root user. Admission in enforce mode is what makes the standard real. A namespace that only audits or warns still accepts a root process.

**A log is a store.** Strip a patient identifier, a national identifier, a token, or a letter before the line is emitted. Leave the fixture in the pack. Place the log store and the monitoring store on the zone map.

**The namespace is ownership.** A manifest with no team namespace, or a namespace that belongs to another team, leaves operations unable to say who may change the workload. Kubernetes documentation advises a production cluster to live outside the default shared namespace. See https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/.

**Operator steps are written for a stranger.** The steps say how to read the health probe with the production credential, what a matching hash looks like, and when to stop.

**Roll back first to a named target.** The target is the previous registered hash and the prompt that belongs with that row. Clinic records stay as they are. Google SRE production-service practice is to roll back first when a rollout misbehaves, and to diagnose afterward. See https://sre.google/sre-book/service-best-practices/.

**The readout waits for the deploy.** Sequence the deploy first. Book the readout after the probe, the credential path, and the note exist.

**A quota is a wait.** When the client has published a request quota for the private model, a request over that count waits. Spill onto the external model is a residency defect. This chapter does not print a quota figure.

**Known limits stay named.** Starter monitoring of request rate, error rate, and model latency is honest. The note says what is watched now and what is still unwatched, including saturation.

## 7. Technical foundations

This section is the working professional depth for the morning. Terms are defined on first use. The lab remains the procedure. The lecture teaches the mechanisms a practitioner must be able to defend from primary sources.

### 7.1 Twelve-factor frame for this deploy

The Twelve-Factor App is a methodology for services that keep a clean contract with the operating system, keep development and production close in tools, and store config outside code. The introduction is at https://12factor.net/. Seven factors bind this morning. The others can stay brief: the image vendors the dependencies it needs, and a one-off debug process is a different object from the serving release.

**Config** is everything that varies between deploys: credentials, resource handles, and per-deploy hostnames. The litmus test is whether the codebase could be published without compromising credentials. Config files that sit beside code are an improvement over constants in code, and they still leak easily. The methodology prefers environment variables as granular per-deploy controls. See https://12factor.net/config. This morning the client issued credential files and a register. Those files are the procedure. The professional rule still holds: production reads production config, and the image contains neither the secret nor the environment's handle.

**Backing services** are attached resources the process consumes over the network. A model endpoint, a register, and a credential store are backing services for this assistant. The code should treat each environment's handle as config. See https://12factor.net/backing-services. A starter that hard-wires one environment's endpoint into the image has coupled the build to a single deploy.

**Build, release, and run** are three stages. Build produces an executable bundle, which on this morning is the image. Release combines that bundle with the deploy's config. Run executes a selected release. Every release has a unique identity. Releases are an append-only ledger. Rollback selects a previous release. See https://12factor.net/build-release-run. Runtime stays simple because a restart can happen at night. The register and the image are the durable identities. A change made only inside a running process has no path back to the build.

**Processes** are stateless and share-nothing. Loaded weights in memory are a cache of the artifact the process was told to load. A restart can wipe them. The register, and the files the process loads, remain the durable identity. See https://12factor.net/processes. An operator who treats process memory as the system of record will lose the served identity on the next restart.

**Disposability** means fast start and graceful shutdown. A model server that must load weights before it can answer needs a startup or readiness story. Traffic that arrives while weights are still loading is traffic served by an unconfirmed replica. See https://12factor.net/disposability. Week 4 later teaches the cold-start operations story. Today it is enough to name the wait and to keep readiness failed until the replica can serve the approved artifact.

**Dev/prod parity** keeps the tools and the backing-service types similar across environments. See https://12factor.net/dev-prod-parity. Parity of stack is a different fact from sharing of secrets. Production credentials stay out of development. A wish to use the same credential so the demo matches production collapses the environments the client issued.

**Logs** are an event stream. The process writes the stream. The execution environment routes, retains, and indexes it. The application does not own the archive. See https://12factor.net/logs. Anything emitted can be retained. That is why an identifier on a line becomes a store.

### 7.2 Images, digests, and containers

A container image is an executable bundle: application code, dependencies, and the assumptions the runtime will make about how the process starts. Kubernetes documentation treats tags as movable pointers and digests as hashes of image content that stay fixed. If a tag is omitted, Kubernetes assumes the `latest` tag. Production guidance is to avoid `latest`, to prefer a meaningful tag, and to pin by digest so a registry-side tag move cannot produce a mix of old and new replicas. See https://kubernetes.io/docs/concepts/containers/images/.

The OCI descriptor model treats a digest as a content identifier: a collision-resistant hash of the bytes, verifiable by recomputation. See https://github.com/opencontainers/image-spec/blob/main/descriptor.md and https://github.com/opencontainers/image-spec/blob/main/manifest.md. GKE's digest documentation adds that scan results and attestations bind to the image that was actually scanned. A moving tag cannot guarantee that binding. See https://cloud.google.com/kubernetes-engine/docs/concepts/about-container-images. This lecture prints no digest hex, including the example values that public pages use for illustration.

A **model hash** is a different object. It fingerprints the weights, or the registered artifact the probe is required to report. Two replicas can run the same image digest and still load different weights if the process reads a file from a volume, a cache, or a nearby candidate. Two replicas can load the same weights and still run different images if the application code, the runtime, or the process user changed. A deployment note that names one of the two identities cannot answer "what is live."

Serving identity, in professional practice, is a tuple. The tuple includes the weights hash, the prompt or template version, any tokenizer or preprocessing the client records, the image digest, the credential environment, and the zone. This morning the health contract the probe must satisfy is the registered hash, the prompt version, and the endpoint dependency. Today's graded identity is that registered model hash. The lecture still teaches the image digest, because a later restart that follows a movable name can change the packaged program while the note still recites yesterday's friendly label.

A container is a running instance of an image. The account that process uses is decided when the image is built, and it can be checked again by the pod security context and by admission. Provenance, when a later week adds it, says who built the image and from which source. SLSA provenance identifies artifacts by digest. See https://slsa.dev/spec/v1.2/provenance. A label says what was packaged. The probe says what the replica loaded. Today's graded pages stand on identity, probe, secrets, non-root, clean logs, namespace, operator steps, and rollback. A longer client checklist may also ask for a provenance label.

### 7.3 Probes

A probe is a diagnostic performed periodically by the kubelet on a container. Kubernetes documents three kinds and four mechanisms. See https://kubernetes.io/docs/concepts/workloads/pods/probes/. The lab does not ask you to operate a live cluster. The lecture still needs the platform fact, because a green health line on a client cluster is often a platform probe.

**Startup** verifies that the application inside the container has started. When a startup probe is configured, Kubernetes holds liveness and readiness until startup succeeds. That hold gives a process time to load weights, open files, or warm a cache. If startup fails past its tolerance, the kubelet kills the container and the restart policy applies.

**Liveness** decides when to restart a container. It can catch a deadlock in which the process is running and unable to make progress. Kubernetes warns that a careless liveness probe can cause cascading restarts under load: containers restart, remaining replicas take more work, and client requests fail. Liveness that only checks that a port is open will stay green while the model inside the process is the wrong artifact.

**Readiness** decides when a container should receive traffic. If readiness fails, the platform removes the Pod from the endpoints of matching Services. Readiness is the probe that withholds traffic from a replica that cannot yet serve. Traffic that arrives before readiness is true is traffic served by an unconfirmed replica.

The four mechanisms are exec, HTTP, TCP, and gRPC. An exec probe succeeds when the command exits with status zero. A TCP probe succeeds when the port is open. A gRPC probe succeeds when the health status is serving. An HTTP probe succeeds when the response status code is greater than or equal to 200 and less than 400. When the kubelet processes an HTTP probe, it stops reading the response body after 10 KiB. Probe success is determined by the status code. The kubelet grades that status. The body stays unread as a platform grade. If a container provides no probe of a given kind, the kubelet treats that result as success. A missing readiness probe therefore looks healthy to the platform.

Those facts create two layers, and a practitioner must keep them apart.

The **platform probe** asks a small question on a timer. For HTTP, the platform grades the status code. The platform uses that result to withhold traffic or to restart. A TCP probe that only sees an open port is a weak check of serving identity. Qamar's Thursday green line was this class of check.

The **identity check** reads the health body. The body is evidence for an operator, a suite, and any admission or application check that actually inspects it. If the client's standard requires the registered hash, the application must fail the health status when the loaded hash differs from the approved row. Otherwise the platform will send traffic to an unconfirmed replica whose body an operator has yet to read. A body that says only "ok" cannot be compared with the register. A body that reports a hash from an unregistered candidate cannot be treated as ready, even when the process is lively.

Google SRE writing on monitoring says a health signal must answer the question operators actually have. See https://sre.google/sre-book/monitoring-distributed-systems/. Black-box monitoring asks whether the service is working now, as a user would see it. White-box monitoring inspects internals. For this assistant, artifact identity is part of "working." The four golden signals are latency, traffic, errors, and saturation. Today's starter board watches request rate, error rate, and model latency. Saturation remains unwatched. A board that never asks which hash is serving is still a weak board, even after the three starter signals exist.

A startup probe covers a process that must load weights before it can answer. Week 4 Day 03 later teaches cold start and readiness after adapter load. Day 04 names the startup probe so that a slow load is treated as a readiness problem with a designed wait, and so that liveness is kept from restarting a process that is still initializing.

### 7.4 Registered model hash

A model identifier is a name. Teams use names in conversation: the small local model, the embedding model, the external model. A near-name or an unapproved candidate can sit one character away from the approved identifier.

A hash is a fingerprint of content. If the weights change, the hash changes. If the hash on the probe matches the hash on the approved register row, an operator can say that this replica is serving that registered artifact. If the hashes differ, the replica is serving something else, even when the identifier string matches.

The register is the system of record for that comparison. Each row carries the identifier, the status, the zone, and the hash. An approved row may be served. A previous row is kept so rollback has a target. An unregistered row, or a candidate file that never entered the register, is refused. The probe reads the approved row for the model the assistant is allowed to serve. It selects that row. Another approved model on the same register is a different job.

Public hubs and registries make the same split between a spoken name and an immutable revision. Hugging Face documentation states that a download uses the latest `main` revision unless a revision is given, and that a revision may be a branch, a tag, a pull request ref, or a commit hash. Only the full commit hash is a stable pin. See https://huggingface.co/docs/huggingface_hub/guides/download. A model card is documentation. See https://huggingface.co/docs/hub/model-cards. MLflow's registry organizes models by name, version, aliases, and tags. Those are handles. They become a content fingerprint when the register stores one beside the human name. See https://mlflow.org/docs/latest/ml/model-registry/workflow/. This lecture copies none of the example hashes those pages print. The client's register remains the system of record for this engagement.

Yesterday's weights are a concrete failure of the comparison. The process can load a file that was correct on the previous deploy. The identifier can still be the identifier people expect. The health path can still return success if the application never compares the hash. Only the hash comparison shows that the replica is serving the previous artifact after a newer approved row was registered. A deployment note that says "the small model" without a hash cannot support a go decision.

Prompt or configuration version belongs beside the hash when the register records it. Two replicas can load the same weights and still answer differently if one replica still holds an older prompt. The probe reports the approved prompt with the approved hash. Rollback, when it is later required, moves both the served hash and the prompt that belongs to the previous row.

### 7.5 Secrets and config

A credential is a secret the process uses to reach an endpoint or a register. Config that is not secret, such as a public hostname, still varies by environment and still stays out of the image. A secret is selected by the running environment. Development has a development credential. Production has a production credential.

OWASP's secrets guidance asks for separate production and development stores or paths, least privilege, secrets kept out of code, delivery to the workload, and logs that never carry secret values. Environment variables can leak through process lists, crash dumps, and diagnostic logs, so a secret that reaches the process still stays off the emitted line. See https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html. OWASP SAMM asks that developers avoid holding production secrets, and that production secrets stay out of non-production environments. See https://owaspsamm.org/model/implementation/secure-deployment/stream-b/. OWASP's non-human identity guidance on environment isolation treats a development identity that can reach production as a cross-environment compromise path. See https://owasp.github.io/www-project-non-human-identities-top-10/2025/8-environment-isolation/.

The failure is ordinary. Two files sit in one directory. A default path points at the development file because that was the file used during the proof. Production starts, opens the default, and authenticates as development. The URL may still be private. Secret separation is already broken. A later incident review cannot tell which environment's credential was used. A private hostname leaves a crossed credential in place.

When the client uses Kubernetes, a Secret object holds confidential data and a ConfigMap holds non-confidential data. See https://kubernetes.io/docs/concepts/configuration/secret/ and https://kubernetes.io/docs/concepts/configuration/configmap/. Secrets are base64-encoded. Base64 is an encoding. It provides no confidentiality over plain text. By default, Secret objects are stored unencrypted in the cluster store unless encryption at rest is configured. Anyone who can create a Pod in a namespace can often use that namespace's Secrets. See https://kubernetes.io/docs/concepts/security/secrets-good-practices/. This lecture does not ask you to create those objects. It asks you to know that a Secret manifest in a repository is a leaked secret, and that a ConfigMap is the wrong home for a token.

Secrets baked into image layers remain retrievable from those layers. NIST SP 800-190 and OWASP Docker guidance both treat that as a defect. See https://csrc.nist.gov/pubs/sp/800/190/final and https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html. Secrets stay out of the image, the deployment note, the operator steps, the log line, and a coding-assistant prompt. The note names the credential by role: production reads the production credential. Operator steps say to use the production credential. They leave the token in the credential store the client issued.

### 7.6 Non-root, Pod Security Standards, and admission

Root is the unrestricted account on a Unix-like host. A process that runs as root can write where a normal account cannot, and a fault in that process has a wider reach. By default, a container process runs as root unless the image or the runtime sets another user. A laptop demo often still carries root because the laptop user wanted fewer permission errors. A private-cloud standard usually rejects that account, because a compromised root process has a wider path through the host.

Non-root is three properties that must agree.

The **image** names the user the process will use. OWASP's Docker guidance says to set a user at build time or at run time. NIST SP 800-190 section 3.1.2 names a missing run-as user as an image configuration defect, and section 4.1.2 recommends non-privileged users plus tools that can block non-compliant images from running. The PDF is at https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf.

The **pod security context** can require a non-root user even when an image is silent. Kubernetes documents `runAsNonRoot` and `runAsUser` as pod and container controls. See https://kubernetes.io/docs/tasks/configure-pod-container/security-context/. When non-root is required, the kubelet refuses to start a container that would run as the root user. This lecture prints no numeric user. The day's files carry the client's value.

**Admission** is what makes the standard real. Kubernetes Pod Security Standards define three cumulative levels. Privileged is unrestricted. Baseline prevents known privilege escalations, including privileged containers and host namespaces. Restricted follows current hardening practice: it requires a non-root user, forbids the root user, drops capabilities, forbids privilege escalation, and requires a seccomp profile. See https://kubernetes.io/docs/concepts/security/pod-security-standards/. Pod Security Admission applies those levels at namespace scope, in enforce, audit, or warn mode. Enforce rejects the Pod. Audit and warn record the violation and still allow it. See https://kubernetes.io/docs/concepts/security/pod-security-admission/. Audit or warn without enforce is a monitoring claim. The deploy control is enforce.

The application security checklist asks teams to require non-root and to deploy into a namespace that enforces an appropriate standard. See https://kubernetes.io/docs/concepts/security/application-security-checklist/ and https://kubernetes.io/docs/concepts/security/linux-kernel-security-constraints/. Capabilities, a read-only root filesystem, and seccomp are later hardening. Name them as known limits of today's bar. Day 04's handover still stands on a non-root process that admission actually refuses to run as root.

A note that claims non-root while admission still accepts root is a claim the platform has not enforced. An operator who inherits a root container inherits a privilege the status assistant never needed. Shipping the root account because the demo worked is a choice the standard has already refused.

### 7.7 Identifiers in logs

A deploy log is written so that admission, a pipeline, or an operator can see what happened. Twelve-factor logs are a stream the platform retains. Logs travel. They are copied into tickets, retained by the platform, and sometimes shipped to a monitoring store. The frameworks page already places logs, traces, embeddings, backups, and vendor telemetry on the residency map. A patient identifier on a log line is patient data in a store the residency map must name. A national identifier is the same class of problem. A token and a letter are the same class of problem.

OWASP's logging guidance says to keep access tokens, session values, passwords, government identifiers, health data, and other sensitive personal data off the recorded event, and to give logs that contain personal data access control comparable to the primary store. See https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html. OWASP LLM02:2025 Sensitive Information Disclosure includes health records, credentials, and personal data leaving through answers, tool results, and logs. See https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/. This book cites the 2025 LLM list. Rankings can move. HHS de-identification guidance is a United States teaching baseline only: identifiers associated with health information are protected health information. See https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html and https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514. Course laws stay fictional. The case classification of patient data remains the client's rule.

The engineering rule is to keep identifiers off the emitted line. Redaction happens before emit, in the path that writes the line. The emitted line is what admission, the pipeline, tickets, and the monitoring store will keep. A debug copy of a fixture in the work folder is a second store.

Fixtures used in tests can contain identifiers, because a test must prove that the admission path removes them. The fixture stays in the pack. The work folder keeps the emitted line clean. This chapter leaves the fixture unopened, leaves an identifier's shape undescribed, and prints no marker.

Planted markers follow the habit from the first morning: a marker stays out of a prompt, a repository, a log, and a shared note. Deploy-log fixtures and watermarks stay out of coding-assistant prompts. A later privacy week will treat deletion across stores. Day 04 needs the emit rule.

### 7.8 Namespace

A namespace is a named boundary on the cluster. It scopes names, and it is the unit operators use when they ask who owns a deployment. Names of resources need to be unique within a namespace. Kubernetes documentation says a production cluster should consider living outside the default namespace, and should use namespaces made for the teams that own the work. See https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/.

A manifest that omits the namespace, or that lands in a default shared space, leaves the workload without a clear owner. A manifest that names another team's namespace places the assistant where that team can change it, and where this team may lack the right to restore it. This lecture names no lab namespace. The day's files carry the team name.

The namespace also scopes the probe. Readiness is a call the platform makes inside that namespace, to the health path, before traffic arrives. A namespace with no readiness call can send traffic to a replica whose hash has never been checked. Pod Security Admission is also namespace-scoped, so the ownership boundary and the privilege boundary often sit on the same name. Secrets in a namespace are usable by Pods in that namespace, which is a further reason to keep the assistant in the team that is allowed to hold those credentials.

### 7.9 Router, zone, quota, and the private endpoint

The router decides which model endpoint answers. On a private-cloud deployment of an assistant that handles patient content, the router returns the private endpoint, the approved local model, and the private zone. A starter that still points at the external model is a residency defect. Patient data stays off the external model. The public-cloud model remains available for content the client has classed as public. The deployment note states that boundary in operational language: a clinician assigns urgency, and patient data stays off the external model.

The URL the client publishes is mapped onto a zone. A private hostname that the zone map places on the private cloud is a fact the architect records. A URL that the team cannot place on the zone map is a URL operations cannot defend. A private hostname, by itself, is incomplete proof that patient content stayed in the private zone. A router that still calls the external model for patient content breaks residency even when the URL sits on a private name.

Map every surface the deploy creates: the URL, the model endpoint, the register, the credential path, the log store, and the monitoring store. The case already released two private-cloud sites. Day 04 places one URL. Week 4 Day 04 later teaches failover between sites. Today's note records the URL and the zone. It leaves the two-site drill to that later morning.

A published request quota on the private model is a wait. Spill onto the external model to keep the URL fast is a residency defect. A wait is an honest degraded mode. This chapter prints no quota figure.

Public Saudi pages are background, separated from the case, and they are never legal advice. SDAIA publishes regulations and policies at https://sdaia.gov.sa/en/SDAIA/about/Pages/RegulationsAndPolicies.aspx. NDMO publishes data-management standards at https://sdaia.gov.sa/ndmo/Files/PoliciesEn001.pdf. The Digital Government Authority publishes cloud-adoption guidance at https://dga.gov.sa/sites/default/files/2023-09/Guideline%20for%20Cloud%20Computing%20Adoption%20by%20Government%20Agencies%20%E2%80%93%20V1.0.pdf. Those pages are context for residency language in the Kingdom. The course zone map remains the case.

### 7.10 Operator steps, rollback, and pipeline

Operator steps are a short recipe. They name the symptom that means the operator is in the right note, the credential environment, the health call, and the comparison: the hash on the probe against the approved register row. They name the stop condition: if the hashes differ, traffic stays withheld and the on-call path starts. They leave secrets in the credential store. They work without the author.

Rollback is a planned return of served identity. Three returns must stay distinct.

A **platform rollback** restores a previous revision of a Deployment. Kubernetes Deployments keep revision history as old ReplicaSets. A rollback restores a previous pod template, including the image reference. See https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ and https://kubernetes.io/docs/tasks/run-application/update-deployment-rolling/. That return changes which packaged program the platform starts. It leaves clinic records as they are. It also leaves open the question of which weights the restarted process will load, if the process reads weights from a volume, a cache, or a nearby file.

A **model rollback** changes the served hash to the previous registered hash, and it restores the prompt that belongs with that row. After rollback, the probe reports the hash that is now serving, which is the previous registered hash. Readiness still depends on that report. The newer approved row stays on the register. The register is an append-only ledger in the twelve-factor sense: a later row is added, and the previous row remains as the named target.

A **record rewrite** is a different act. Rollback leaves patient records, referral rows, and the register's history as they are. A plan that says "restore yesterday" without naming the previous registered hash is a wish. The deployment note names that target before anyone needs it.

Google SRE production-service practice is to roll back first when unexpected behavior appears during a rollout, and to diagnose afterward, to protect recovery time. See https://sre.google/sre-book/service-best-practices/. Canarying is optional professional context. See https://sre.google/workbook/canarying-releases/. Today's lab requires a named rollback target. It does not require a canary procedure. Release engineering and the launch checklist remain useful further reading at https://sre.google/sre-book/release-engineering/ and https://sre.google/sre-book/launch-checklist/.

Continuous integration runs the suite before a change is treated as shippable. A workflow that never runs the suite cannot turn red when admission, the probe, the router, or the credential path regresses. Week 2 Day 3 already trained the habit: a test that cannot fail is a decoration.

### 7.11 Known limits of today's professional bar

Starter monitoring of request rate, error rate, and model latency is the board this morning names. Saturation, the fourth golden signal, remains unwatched. Tool-failure spans and cost wait for Week 4. A green request-rate line can coexist with the wrong hash, so identity stays on the probe even after the three starter signals exist.

A longer client checklist may also ask for resource limits and a provenance label. Kubernetes documents CPU and memory requests and limits at https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/. This lecture invents no limit figures. Today's handover still stands or falls on identity, probe, secrets, non-root, clean logs, namespace, operator steps, and rollback.

Booking from chat still waits. The fuller operations stack waits for Week 4. Clinical urgency stays with a clinician. A deployment leaves the assistant's clinical authority unchanged.

## 8. Worked example on the parallel case

Return to Qamar Specialty Clinics. The facts below are invented for this parallel case. They are the facts a careful team would have written down after Thursday's green line and Wednesday's phrase.

The group runs a private cloud with two sites. Coordinator questions that contain referral identifiers stay on the private cloud. The register holds three relevant rows: the approved status model, the previous status model kept for rollback, and a nearby candidate that was never registered. The Thursday health line was a TCP probe. The port was open. The platform therefore treated the replica as reachable. The health body, when an engineer later opened it, reported success and the model identifier. The hash field was empty. The loaded weights matched the previous row. The coordinator's older routing phrase was the evidence that the identifier alone had hidden. The image was still referred to by a movable friendly name. The team recorded that the honest identity of the packaged program is a digest from the registry, and that the honest identity of the serving weights is the register hash. This chapter prints neither value.

The team wrote the incident as claims, requests, and facts. The platform owner said the endpoint was healthy. The TCP probe had seen an open port. The health body contained a success flag and a model identifier, and it contained no hash. The coordinator reply used the previous prompt's routing phrase. The request was to make the health path report the approved hash, to fail the health status when that hash differs from the register, and to withhold readiness until the platform probe sees a success status from that path.

Production was described as using the cluster credential. The production process had opened the development credential file. The request was environment selection: production reads the production credential, development reads the development credential, and neither token enters the note.

The image was described as the same image as the demo. The container account was root, and admission had accepted the image. The namespace treated a missing privilege policy as permission to run. The request was a non-root account, a pod security context that requires non-root, and admission in enforce mode that rejects root. An admission log line retained a patient identifier from a fixture, and the pipeline kept that line. The emitted line had to carry no identifier, and the fixture had to stay in the pack. The manifest named no team namespace, and readiness was absent. The workload had to sit in the team's namespace, with readiness calling the health path before traffic.

The team then sequenced the work. First they made the health path read the approved register row and report that row's hash and prompt, and they made the status fail closed on a mismatch. They refused the candidate, even though a starter path had been reporting the candidate's hash because the candidate file was easier to find. Second they changed the image account, required non-root in the security context, moved admission to enforce, and cleaned the emitted log line. Third they split the credential path, pointed the router at the private endpoint, named the namespace, and added the readiness call. They recorded the image digest from the registry beside the registered model hash. Fourth they ran the suite in the work pipeline. Fifth they wrote the deployment note and the operator steps. The readout with the clinic operations lead was booked after those steps, because a readout before the probe would have reviewed a green line that still hid yesterday's weights.

The deployment note, in outline, said the following. The URL sat on the private cloud. The probe reported the approved hash and the approved prompt, and it named the private endpoint as a dependency. The note named the image digest the registry had recorded, and it named the registered model hash the probe reported, as two identities. Production used the production credential. Monitoring, for this deploy, watched request rate, error rate, and model latency. Saturation stayed a named limit. The boundary stayed: a clinician assigns urgency, and patient identifiers stay off the external model. Operator steps told a stranger how to call the health path with the production credential and how to compare the reported hash with the approved register row. Rollback named the previous register row as the target, named the prompt that belongs with that row, and stated that clinic records would stay as they are. Known limits said that the fuller operations stack was outside this deploy.

The go decision used evidence. The probe hash matched the approved row. The health status failed when a candidate hash was loaded. Admission in enforce mode rejected a root image and accepted the non-root image. The production process opened the production credential. The emitted log line carried no identifier. The namespace and the readiness call were present. The note named the rollback target. A green TCP line, by itself, was a start. The go used the hash comparison.

After the deploy, a coordinator asked the same status question. The reply used the approved prompt's phrase. The health body reported the approved hash. The operations lead could follow the operator steps without the builder. That is the outcome the green line had failed to provide on Thursday.

## 9. Judgment under client constraints

Clients often compress the request. "Give us a URL." "The board wants to see it live." "Health is already green." Each sentence is a claim or a wish. The constraint that binds is the deploy standard, the register, the zone map, and the credential files the client has issued.

Time pressure is real. A readout may already be on the calendar. Sequence the deploy before the readout, and say what the readout will be able to confirm. Moving the readout earlier leaves yesterday's weights in place. The readout would then review a URL that still answers with the previous phrase.

Convenience is the second pressure. The development credential is already on the laptop. The root account already starts. The health path already returns success. The standard is the document in force for the deploy. Keeping the demo image against that standard is a failed design.

Helpfulness toward the public-cloud model is the third pressure. If a quota would make a request wait, a team can be tempted to spill patient content to the external model so the URL stays fast. That spill breaks residency. A wait is an honest degraded mode. This chapter invents no latency figure and no quota figure.

The identifier in the log is the fourth pressure. A developer may want the identifier on the line for debugging. Debugging that retains patient data in a deploy log creates a second store. The permitted path is a log that operations can retain without returning the person.

Platform green as social proof is the fifth pressure. A namespace that treats a missing probe as success will look healthy. A TCP probe that sees an open port will look healthy. The standard still requires readiness that can fail, and it still requires an identity comparison against the register.

Parity misunderstood as sharing is the sixth pressure. A wish to use the same credential so the demo matches production collapses environments. Twelve-factor parity asks for similar tools and similar backing-service types. It asks production to keep production secrets.

Judgment also includes the claims you refuse. You refuse "deployed successfully" when the hash is unnamed. You refuse a rollback story that rewrites records. You refuse operator steps that say to ask the builder. You refuse a monitoring paragraph that promises an incident board the week has yet to build. You refuse a note that names a friendly image tag and stays silent on the digest and the registered hash.

Clinical safety stays where it has occupied since Week 1. The assistant leaves urgency with a clinician. A red-flag phrase is handed to a human. A deployment leaves the assistant's clinical authority unchanged.

## 10. How this appears in Al-Waha

Al-Waha is the running engagement. This section uses only facts already released by this morning. It asks questions. It prints no hash, no token, no quota figure, and no national identifier.

The case has already said that the private cloud is the Week 2 deployment target, and that patient data may be processed there. The public-cloud model is for content the cluster has classed as public. Earlier Week 2 mornings signed users in, connected feeds, and left a suite that can go red. Booking from chat waited. This morning the deployment standard and the production credentials arrive. The day's background says you leave with a private-cloud URL, a health probe that reports the registered hash, and a deployment note. Booking from chat still waits.

Hold those sentences as the morning's starting facts. Then take the questions to the day's files.

- The cluster has named a private-cloud URL. Which zone does that URL belong to, and which kickoff page is the source for the zone map?
- The health probe is the call the platform will use before traffic. What must the probe body report so that an operator can compare the replica with the register?
- The platform can report a replica Ready from an HTTP status. What further comparison must an operator still make against the register?
- The packaged program and the loaded weights are two artifacts. Which identity does today's probe report, and which identity would an image digest name?
- The register keeps an identifier and a hash as separate fields. Why is the identifier alone a weak health report?
- The register can hold more than one row for the model that serves the assistant. Which status marks the row the probe is allowed to report today?
- A previous row can remain on the register. What would a rollback change, and what would a rollback leave untouched?
- Production credentials and development credentials arrived as separate files. Which file may the production process read?
- The deploy standard speaks about the container account. What does a non-root image change for admission, and why does a laptop demo often still carry the root account?
- A deploy log can retain whatever the process emits. Which class of identifier must stay off that line, and where does the fixture that carries such an identifier stay?
- Logs and the monitoring store will retain what the process emits. Which zone must those stores occupy if a line could ever carry patient content?
- The starter router may still point at the external model. Which zone must patient content stay in, and what does the router have to return for the private endpoint?
- The manifest needs a team namespace and a readiness call. What does each of those two facts give an operator?
- The sprint has a deploy and a readout. Which one comes first, and what would a readout before the probe be reviewing?
- The deployment note is the piece operations will keep. Which facts must it carry so that a later reader can act without the author?
- Monitoring on this deploy is a starter. Which three signals does the day already name, and which later week holds the rest of the operations stack?
- Booking from chat has waited through the earlier Week 2 mornings. Does today's deploy release that path, or does the wait remain a named limit?

Write your private answers only after you have read the day's files. Copy no hash, no token, no quota figure, and no national identifier into a lecture note, a prompt, or a shared channel.

## 11. Failure modes of weak FDE work

Weak deployment work fails in ordinary ways. These modes are generic. They are the habits a later client will also punish.

**The demo URL is treated as the production system.** The team shows a hostname, takes a screenshot, and calls the work deployed. Artifact identity stays unnamed. An operator cannot say what is serving.

**The client's standard is treated as advice.** The checklist and the running system disagree, and the note still claims the checklist was met.

**Secrets follow the laptop.** Production inherits a development default. Tokens appear in notes, chat, or prompts. The incident review cannot separate the environments.

**Logs are treated as a private scratchpad.** Identifiers, tokens, or letter text stay on the line for debugging. The platform then retains the line.

**Ownership is left implicit.** The workload has no team namespace. Two teams can restart it. Neither team has a written restore path.

**The note is written for the author.** Operator steps assume the builder will be present. Rollback says to revert and names no target. Known limits are omitted.

**The readout is used as the deploy.** Steering sees a tour of the URL while the probe, the credential path, and the rollback target are still unfinished.

**A later capability is promised because the URL exists.** Booking, a new site, or a live partner call is described as available because the assistant now has a hostname. The interface that would confirm that capability has yet to be read, or has yet to be released.

**The author remains the operating model.** After the engineer leaves, the restore path is a message to the original builder.

**Status-only health is treated as identity.** The platform is Ready. The hash comparison against the register is still waiting.

**A moving tag is treated as a version.** A restart pulls a different bundle. The note still names yesterday's friendly name.

**Audit-only admission is treated as enforcement.** The standard is logged. The root process still runs.

**Config is baked into the image.** A hostname, a credential, or a default path travels with the bundle. The next environment inherits the previous environment's handle.

## 12. Field checklist

Use this list on a client deploy. It is a habit. The day's lab remains the procedure for Al-Waha.

- Name the artifact: identifier, registered hash, prompt or configuration version, environment, and zone.
- Name both identities when both exist: image digest, and registered model hash.
- Read the register. Serve the approved row. Keep the previous row as the rollback target. Refuse an unregistered candidate.
- Make the health path report the hash of what is loaded. Fail the health status when that hash differs from the approved row. Withhold readiness until the platform probe sees success from that path.
- Run the container as a non-root account. Require non-root in the security context. Let admission in enforce mode reject root.
- Keep identifiers off emitted deploy log lines. Leave fixtures in the pack. Place log and monitoring stores on the zone map.
- Point production at the production credential and development at the development credential. Keep tokens out of notes, logs, images, and prompts.
- Point the router at the private endpoint for patient content. Keep patient data off the external model. Treat a quota overage as a wait.
- Place the workload in the team namespace. Call the health path for readiness before traffic.
- Run the suite in the work pipeline so a regression can turn the workflow red.
- Write operator steps a stranger can follow with the production credential.
- Name rollback as a change of served hash to the previous registered hash and its prompt, with clinic records left as they are.
- Sequence the deploy before the readout.
- State known limits, including capabilities that still wait, monitoring that is still a starter, and saturation that is still unwatched.
- Keep clinical urgency with a clinician. The deploy leaves that boundary in place.

## 13. Artifact standard

The written piece this day produces is the **deployment note**. An on-call engineer must be able to see what is shipping and how to undo it.

The note must contain artifact identity; scope of change; pre-deploy evidence; go or no-go; rollout shape; monitoring; rollback target; operator steps; and known limits. Reviewers also look for evidence separated from claims, refused options, named non-goals, a handover that works without the author, and a source for every number, quote, and gate.

**Artifact identity** names the URL, the zone, the model identifier, the registered hash the probe reports, the prompt version, and the credential environment. When the platform has recorded an image digest, the note names that digest as the identity of the packaged program. The hash on the probe, compared with the approved register row, is the fact of what is serving. This chapter prints neither hash nor digest. The lab note reads the values from the day's files.

**Scope of change** says what this deploy places on the private cloud, and what it leaves waiting. Booking from chat, if the client has yet to release it, is a named limit.

**Pre-deploy evidence** points at the probe body, the admission result, the credential path, the namespace, and the suite. A probe body that reports the registered hash is stronger evidence than a screenshot of a green line. A health status that fails closed on a hash mismatch is stronger evidence than a TCP success.

**Go or no-go** is a decision. No-go includes a hash mismatch, a root account, a production process on a development credential, an identifier on a log line, a router that leaves the private endpoint, a missing readiness call, status-only health with no hash comparison, a moving tag with no digest recorded, and admission that warns and still accepts root.

**Rollout shape** says how traffic arrives: readiness first, then the URL.

**Monitoring** names what is watched now: request rate, error rate, and model latency. Saturation stays named as unwatched. The rest of the operations stack waits for the later week the client has already named. A board that never asks which hash is serving remains incomplete.

**Rollback target** names the previous registered hash and the prompt that belongs with that row, and it states that patient records stay as they are. A platform rollback of a previous image revision is recorded as a related mechanism. The note still names the model identity that must be serving after the return.

**Operator steps** tell a stranger how to read the health probe with the production credential, what comparison to make, and when to stop. The steps contain no token.

**Known limits** include starter monitoring, saturation unwatched, provenance and resource limits if the longer checklist names them and today's pages leave them ungraded, booking waiting, and the clinical boundary.

The note refuses "deployed successfully" when version and hash are unnamed. It refuses a live capability the interface cannot confirm. The probe, the register, and the zone map must agree. Operator steps and a zone row for the URL accompany the note. The note remains the piece that ties identity, evidence, rollback, and limits together.

## 14. Bridge into the student copy

Open `Version 02/Week 02/Day 04/Student_Copy`. Read `00-background.md` first, then follow the numbered chapters in order. This lecture chapter has taught the idea, including the public vocabulary: twelve-factor config and releases, image digests beside model hashes, platform probes that grade status, identity checks that read the body, secret separation, Pod Security Standards, clean logs, namespaces, operator steps, and rollback. The student copy carries the files, the values, and the procedure. Look for those values in the day's files.

Stay inside today's folder. Leave `Solution_Copy` closed until the finish chapter says the day is done. Leave the grader's private build folder closed. Paste no hash, no token, no quota figure, no national identifier, no deploy-log fixture, and no watermark into a prompt.

When the checks have passed, return to this chapter's review questions and the transfer prompt. The transfer prompt is about your own organization.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. A health path returns success and a model identifier. Which further fact must the body report before an operator can say that the approved artifact is serving?
2. A platform marks a replica Ready because the health path returned HTTP success. Which further comparison must an operator still make?
3. Why can a replica be live and still unready?
4. What is the difference between an image digest and a registered model hash?
5. What is the difference between a model identifier and a model hash, and which of the two belongs on the probe?
6. Production starts and opens the development credential because that file was the proof's default. Which rule has been broken, and what should the process have opened?
7. Why does a deploy standard reject a root container for a status assistant that never needed host privilege? What does enforce-mode admission add beyond a note that claims non-root?
8. A test fixture contains a patient identifier so that admission can prove removal. Where may that fixture remain, and what must the emitted log line contain?
9. What does a team namespace give operations that a default shared space leaves unnamed?
10. Write, in four sentences, operator steps for reading a health probe. Include no token.
11. What does rollback change, and what does rollback leave untouched? How can a platform rollback of a previous image still leave the wrong weights loaded?
12. Why is the readout booked after the deploy?
13. Which sentence is a claim, and which sentence is a fact: "the endpoint is healthy"; "the probe reports the approved register hash"?
14. Name three known limits a deployment note should carry on a first private-cloud deploy of this kind.

### Transfer prompt

Think of a service your own organization already exposes on an internal URL. Copy no secrets and no personal data into your notes. Answer these questions. Who can say which artifact hash is serving? Does the health check report an artifact identity, or only a success flag? Does a platform probe grade a status code, and does anyone still compare a body with a register? Are development and production credentials separated? Does the process run as a privileged account, and does admission enforce that rule? Could a log line retain a personal identifier? Who can follow the restore steps if the original builder is absent? What would rollback change, and what would it leave untouched?

### Further reading

Public sources are summarized here. Read the primary pages when you need the full argument. Course laws in this rehearsal are fictional. Nothing in this chapter is legal advice.

- Twelve-Factor App, introduction and the pages on config, backing services, build/release/run, processes, disposability, dev/prod parity, and logs. Config and secrets stay out of the image. A release is a build plus one environment's config. Logs are a stream the platform retains. https://12factor.net/ https://12factor.net/config https://12factor.net/backing-services https://12factor.net/build-release-run https://12factor.net/processes https://12factor.net/disposability https://12factor.net/dev-prod-parity https://12factor.net/logs
- Kubernetes documentation on probes, images, namespaces, Secrets, ConfigMaps, Pod Security Standards, and Pod Security Admission. A platform HTTP probe grades status. An operator still compares identity. A tag can move. A digest should stay fixed. Restricted admission refuses a root process. Enforce rejects. Audit and warn still allow. https://kubernetes.io/docs/concepts/workloads/pods/probes/ https://kubernetes.io/docs/concepts/containers/images/ https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/ https://kubernetes.io/docs/concepts/configuration/secret/ https://kubernetes.io/docs/concepts/configuration/configmap/ https://kubernetes.io/docs/concepts/security/secrets-good-practices/ https://kubernetes.io/docs/concepts/security/pod-security-standards/ https://kubernetes.io/docs/concepts/security/pod-security-admission/ https://kubernetes.io/docs/tasks/configure-pod-container/security-context/ https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
- OCI image-spec writing on digests and manifests, as the content-addressable form of "what image is this." GKE digest documentation on tag mutation and on scans that bind to content. https://github.com/opencontainers/image-spec/blob/main/descriptor.md https://github.com/opencontainers/image-spec/blob/main/manifest.md https://cloud.google.com/kubernetes-engine/docs/concepts/about-container-images
- NIST SP 800-190 and the OWASP Docker and secrets cheat sheets. Non-root users, secrets outside images, and environment-separated credentials are deploy properties. https://csrc.nist.gov/pubs/sp/800/190/final https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html https://owaspsamm.org/model/implementation/secure-deployment/stream-b/ https://owasp.github.io/www-project-non-human-identities-top-10/2025/8-environment-isolation/
- OWASP Logging Cheat Sheet and OWASP LLM02:2025. A log is a store. Tokens and personal identifiers stay off the emitted line. https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/
- Google SRE, monitoring, production-service practice, release engineering, and the launch checklist. A health signal answers the operator's real question. Roll back first to a named target. https://sre.google/sre-book/monitoring-distributed-systems/ https://sre.google/sre-book/service-best-practices/ https://sre.google/sre-book/release-engineering/ https://sre.google/sre-book/launch-checklist/ https://sre.google/workbook/canarying-releases/
- NIST AI Risk Management Framework. Govern, map, measure, and manage still apply to a first private-cloud deploy. Artifact identity and rollback are Measure and Manage habits. https://airc.nist.gov/airmf-resources/airmf/
- Palantir's public descriptions of forward-deployed engineering. The operating test remains a system the client can run after the engineer leaves. https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87 https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1
- Hugging Face and MLflow public registry documentation, as analogues: a spoken model name can move. A content hash or a full revision pin is what an operator can compare. https://huggingface.co/docs/huggingface_hub/guides/download https://huggingface.co/docs/hub/model-cards https://mlflow.org/docs/latest/ml/model-registry/workflow/
- SLSA provenance, as later reading: provenance identifies artifacts by digest and says how they were built. Today's graded pages leave a provenance note ungraded. https://slsa.dev/spec/v1.2/provenance
- OpenAI and Anthropic public notes on deploying applications inside a customer's constraints. They leave the client's register, zone map, and deploy standard in force.

When you have finished this chapter, open the Day 4 student copy and begin with the background page.
