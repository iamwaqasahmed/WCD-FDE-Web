# Week 2 Day 04 — Deploy a named, probed, hashed service

Read this chapter before you open that day's `Student_Copy`. It teaches the professional idea of a private-cloud deployment. The lab chapters carry the procedure. Today's professional frame is a named, probed, hashed, secret-separated private-cloud service. The public vocabulary is the Twelve-Factor App, Kubernetes probes, admission, and resource controls, image digests, pull policy, environment-separated secrets, and a go or no-go launch.

## 1. Field vignette

Qamar Specialty Clinics is a fictional private clinic group with two outpatient sites and a small referral desk. The group asked a forward-deployed team to put a status assistant on the group's own private cloud. The assistant answers a coordinator's question about whether a referral has been received. Booking stays with the desk. A clinician owns clinical decisions, including urgency.

On Thursday afternoon the platform page showed a green health line. The check behind that line was a TCP probe. The port was open. The URL answered. The process was up. A coordinator then asked a status question that the desk had already answered on Wednesday with a newer routing phrase. The reply used Wednesday's older phrase. The weights in memory were yesterday's weights. The health line had asked whether a socket accepted a connection. Nobody had asked which registered artifact was loaded.

The same afternoon produced further facts. A restart had opened the port while the process was still loading weights, and the first coordinator question arrived during that load. The production process was authenticating with the development credential, because the two files sat in one folder and the process opened the first one it found. An admission log line carried a patient identifier that a test fixture had printed during admission, and the pipeline retained that line. The container account was the root account, because the image had been built for a laptop demo. The image was still referred to by a movable friendly name. After the registry moved that name, a later restart on a warm node started yesterday's cached bundle while the note still named the friendly label. The serving runtime's own health path reported that a model was ready. Nobody had compared the loaded artifact with the group's register.

The on-call engineer could restart the process. The health line stayed silent on which registered artifact was serving, which credential the process held, which image digest had actually started, and how to return to the previous approved weights while clinic records stayed as they were. Platform revision history was already a short list. The previous approved row still sat on the register.

That is the field problem this chapter trains. A URL that answers is a start. A deployment is a named artifact, a probe that reports the registered identity of what is serving, secrets that belong to the running environment, a non-root process, clean logs, a team namespace, operator steps a stranger can follow, and a rollback target already on the register.

## 2. Why this day exists in an FDE engagement

Week 1 left a working proof, an architecture picture, and a design note. Week 2 has already signed a patient and a coordinator in, connected the feeds the client actually runs, and built a suite that can go red. Those movements still live on a development path. A proof that has never been released as a named artifact on the client's private cloud is still a laptop process.

A forward deployed engineer is judged by a system the client can run after the engineer leaves. Operations can run a URL, a probe, a credential path, a namespace, and a written note. Palantir's public descriptions of forward-deployed work treat that operating test as the measure of the role: one customer, many capabilities, and a system the client can keep running. See https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87 and https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1. The competency under load today is deploy, observe, and operate: ship a named, hashed, probed, secret-separated service, then leave steps an on-call engineer can follow.

The day also sits on two earlier frames. Zone and residency say where patient data may be processed. The private cloud is the place the client has allowed for that processing. NIST Special Publication 800-145 defines a private cloud as infrastructure provisioned for exclusive use by a single organization. That public definition is teaching background. The course zone map remains the case. A router that still points at a public-cloud model for patient content breaks the residency map even when the URL itself sits on a private hostname. "The endpoint is healthy" remains a claim until the probe reports the registered hash of the artifact that is actually serving, and until an operator has compared that hash with the register.

The engagement lifecycle names this movement as test and deploy. Tests that can fail came first. Today the suite, the image, the probe, and the note become one shipping story. A launch checklist and a production readiness review are the public forms of the go or no-go. Booking from chat, where the client has yet to release it, remains a named wait.

## 3. Learning objectives

After this chapter you should be able to do the following.

- Distinguish a process that is up from a replica that is serving the approved artifact, and keep readiness failed while weights are still loading.
- Explain why a model identifier and a model hash are two different facts, and why the probe reports the hash.
- Distinguish three identities: an image digest, a Hub or registry revision, and a registered model hash.
- Distinguish a platform probe that grades an HTTP status from an identity check that compares the health body with the register.
- Explain load-then-answer, and say why a serving runtime that splits live from ready can still stop short of a registered-hash comparison.
- State what a pull policy, a resource request, a resource limit, and a GPU extended resource each decide.
- Keep development secrets and production secrets on separate paths, keep the container non-root, keep identifiers off log lines, and place the workload in a team namespace.
- Treat an SBOM, a signature, and SLSA provenance as three claims, none of which reports the loaded weights.
- Use a launch checklist and a production readiness review as a go or no-go, and treat platform rollback history as finite.
- Write operator steps a stranger can follow, describe rollback as a change of served hash, and name the OpenTelemetry resource attributes for service, environment, namespace, and image digest.
- Read a deployment note against the professional bar: identity, scope, evidence, go or no-go, rollout, monitoring, rollback, operator steps, and known limits.

## 4. Prerequisites, and what this chapter does not cover

You should already hold the Week 1 proof: intake that stops for a coordinator, a self-service path that can ask for status, a return that cannot leave without a person, and a design that named non-goals. You should already hold the Week 2 path so far: sign-in, feeds, and a suite that can fail. You should already know the three zones: hospital data centers, the client's private cloud, and the public-cloud model. Patient identifiers stay in the private zone. The external model is for content the client has classed as public. A claim stays a claim until a file, a log, or a measurement supports it. A clinician assigns urgency. The assistant hands emergency wording to a human.

This chapter does not cover the lab steps. It does not give commands, paste blocks, file replacements, check strings, or the day's solution. It does not start a cluster, apply a manifest, or print a digest. It does not print a hash, a token, a quota figure, or a national identifier. Those values, when the client has issued them, live in the day's files. Read this chapter for the decision. Open the student copy for the procedure.

## 5. Mental model

Hold eight objects in mind. They are related, and they answer different questions.

The **image** is the packaged program: the application, its runtime, and the account the process will use. A **container** is one running copy of that image. An image digest is the content identity of that packaged program. A friendly tag, and a Hub or registry revision that can still move, are pointers. A **pull policy** decides whether a restart re-resolves that pointer or reuses a bundle already cached on the node. An image that still uses the root account will start a container that still uses the root account, unless the pod security context or admission refuses it.

The **register** is the system of record for which model artifact may be served. A row carries an identifier, a status, a zone, and a hash. The identifier is a name people speak. The hash is the content identity of the weights. An approved row is the row the probe is allowed to report. A previous row is the rollback target. An unregistered near-name is a candidate.

The **probe** has two layers. The **platform probe** is the periodic diagnostic the kubelet, or a similar runtime, runs against the container. For an HTTP probe, success is a status code in the success range. The **identity check** compares the health body with the register. A useful health path fails closed when the loaded hash differs from the approved row, so a platform probe that grades status still withholds traffic. Readiness withholds traffic. Liveness asks whether the process should be restarted. A startup probe holds the other probes until a process that must load weights has finished that load. **Load, then answer** is the serving rule: an inference endpoint loads weights, then answers. Readiness stays failed during that load.

The **credential path** is how the process authenticates. Production reads the production credential. Config that varies by environment stays out of the image.

The **release** is a build plus the config of one environment. Rollback selects a previous release from an append-only ledger. Platform revision history is finite. The register's previous row is the durable model target.

The **resources** of the replica are reservations and caps. A request reserves capacity so the scheduler can place the replica. A limit caps what the running process may consume. A GPU is an extended resource named in limits.

The **zone map** places every surface the release creates: the URL, the model endpoint, the register, the credential path, the log store, and the monitoring store. NIST SP 800-145's private-cloud definition is the public name for exclusive organizational use. The case map still decides where patient content may go.

The **deployment note** is the written piece operations will hold. A launch checklist and a production readiness review turn that note into a go or no-go. A sentence that says the service was deployed, with no version and no hash, is a claim.

A useful picture is a chain. The register names the approved hash. The process loads that artifact, and readiness stays failed until the load finishes. The health path reports the hash that is loaded, and it fails the status when that hash differs from the approved row. The platform probe, grading that status, withholds traffic until the status succeeds. Production uses the production credential. Admission refuses a root account and a log line that still carries an identifier. The namespace holds the workload. The pull policy and the digest decide which packaged program a restart starts. The operator reads the probe with the production credential and compares the reported hash with the register. Rollback points the served hash at the previous registered row. If any link is missing, the green health line is answering a weaker question than the one the client thinks it answered.

## 6. Decision rules and heuristics

**A URL is a location. A deployment is an identity.** Name the artifact, the registered hash, the zone, and the environment. When the platform has recorded an image digest, name that digest. When a Hub or registry revision was used, name that revision as the pointer it is.

**Three identities answer three questions.** An image digest names the packaged program. A Hub or registry revision names the pointer that was resolved. A registered model hash names the weights the probe reports. Only a full content pin stays still when a spoken name moves.

**Load, then answer.** Readiness stays failed while weights are loading. Traffic that arrives during that load is traffic served by an unconfirmed replica.

**The probe reports what is serving.** When the hash differs from the approved register row, the replica is unready. The application fails the health status on a mismatch, so a status-only platform probe still withholds traffic.

**A platform probe grades status. An operator grades identity.** Kubernetes HTTP probes succeed on a status code in the success range. A serving runtime that reports live or ready has answered a process question. The register comparison remains.

**A tag is a pointer. A digest is content. A cache can keep yesterday.** Pull policy and the node cache decide whether a restart re-resolves a moved tag or starts the bundle already present.

**The register beats a nearby name.** A candidate whose spelling sits close to the approved identifier remains unregistered. Another approved model on the same register is a different job.

**A request reserves. A limit caps.** The scheduler places a replica from its requests. The kubelet enforces limits. A GPU is named in limits as an extended resource. This chapter invents no resource figure.

**Production reads production secrets.** Parity of tools is a twelve-factor habit. Sharing of secrets is a crossed environment.

**The container account is part of the artifact.** Admission in enforce mode is what makes non-root real. Audit or warn still accepts a root process.

**A log is a store.** Strip a patient identifier, a national identifier, a token, or a letter before the line is emitted. Leave the fixture in the pack.

**The namespace is ownership.** Kubernetes documentation advises a production cluster to live outside the default shared namespace. See https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/.

**SBOM, signature, and SLSA are three claims.** An inventory lists ingredients. A signature binds a signer to a digest. Provenance says how the artifact was built. None of the three reports which weights the replica loaded.

**Go or no-go uses a launch checklist and a production readiness review.** Named checks, a named rollback target, and a named operator path are the evidence.

**Operator steps are written for a stranger.** The steps say how to read the health probe with the production credential, what a matching hash looks like, and when to stop.

**Roll back first to a named target.** The target is the previous registered hash and the prompt that belongs with that row. Clinic records stay as they are. Platform revision history is finite. See https://sre.google/sre-book/service-best-practices/.

**The readout waits for the deploy.** Book the readout after the probe, the credential path, and the note exist.

**A quota is a wait.** Spill onto the external model is a residency defect. This chapter does not print a quota figure.

**Known limits stay named.** Starter monitoring of request rate, error rate, and model latency is honest. Telemetry resource attributes name the service, the environment, the namespace, and the image digest. They leave the registered hash on the probe.

## 7. Technical foundations

This section is the working professional depth for the morning. Terms are defined on first use. The lab remains the procedure.

### 7.1 Twelve-factor frame for this deploy

The Twelve-Factor App is a methodology for services that keep a clean contract with the operating system, keep development and production close in tools, and store config outside code. The introduction is at https://12factor.net/. Seven factors bind this morning. The others can stay brief: the image vendors the dependencies it needs, and a one-off debug process is a different object from the serving release.

**Config** is everything that varies between deploys: credentials, resource handles, and per-deploy hostnames. The litmus test is whether the codebase could be published without compromising credentials. Config files that sit beside code are an improvement over constants in code, and they still leak easily. See https://12factor.net/config. This morning the client issued credential files and a register. Those files are the procedure. The professional rule still holds: production reads production config, and the image contains neither the secret nor the environment's handle.

**Backing services** are attached resources the process consumes over the network. A model endpoint, a register, and a credential store are backing services for this assistant. The code should treat each environment's handle as config. See https://12factor.net/backing-services. A starter that hard-wires one environment's endpoint into the image has coupled the build to a single deploy.

**Build, release, and run** are three stages. Build produces an executable bundle, which on this morning is the image. Release combines that bundle with the deploy's config. Run executes a selected release. Every release has a unique identity. Releases are an append-only ledger. Rollback selects a previous release. See https://12factor.net/build-release-run. Runtime stays simple because a restart can happen at night. A change made only inside a running process has no path back to the build.

**Processes** are stateless and share-nothing. Loaded weights in memory are a cache of the artifact the process was told to load. A restart can wipe them. The register, and the files the process loads, remain the durable identity. See https://12factor.net/processes. An operator who treats process memory as the system of record will lose the served identity on the next restart.

**Disposability** means fast start and graceful shutdown. A model server that must load weights before it can answer needs a startup or readiness story. Traffic that arrives while weights are still loading is traffic served by an unconfirmed replica. See https://12factor.net/disposability. Week 4 later teaches the cold-start operations story. Today it is enough to name the wait and to keep readiness failed until the replica can serve the approved artifact.

**Dev/prod parity** keeps the tools and the backing-service types similar across environments. See https://12factor.net/dev-prod-parity. Parity of stack is a different fact from sharing of secrets. Production credentials stay out of development.

**Logs** are an event stream. The process writes the stream. The execution environment routes, retains, and indexes it. The application does not own the archive. See https://12factor.net/logs. Anything emitted can be retained. That is why an identifier on a line becomes a store.

### 7.2 Images, digests, revisions, pull policy, and containers

A container image is an executable bundle. Kubernetes treats tags as movable pointers and digests as hashes of image content that stay fixed. If a tag is omitted, Kubernetes assumes `latest`. Production guidance is to avoid `latest` and to pin by digest so a registry-side tag move cannot produce a mix of old and new replicas. See https://kubernetes.io/docs/concepts/containers/images/. The OCI descriptor model treats a digest as a content identifier, verifiable by recomputation. See https://github.com/opencontainers/image-spec/blob/main/descriptor.md. GKE's digest documentation adds that scans and attestations bind to the image that was actually scanned. See https://cloud.google.com/kubernetes-engine/docs/concepts/about-container-images. This lecture prints no digest hex, including the example values that public pages use for illustration.

A **Hub or registry revision** is a third identity. Hugging Face documentation states that a download uses the latest `main` revision unless a revision is given, and that a revision may be a branch, a tag, a pull request ref, or a commit hash. Only the full commit hash is a stable pin. See https://huggingface.co/docs/huggingface_hub/guides/download. A model card is documentation. See https://huggingface.co/docs/hub/model-cards. MLflow's registry organizes models by name, version, aliases, and tags. Those are handles until the register stores a content fingerprint beside the human name. See https://mlflow.org/docs/latest/ml/model-registry/workflow/. This lecture copies none of the example hashes those pages print.

A **model hash** fingerprints the weights, or the registered artifact the probe is required to report. Two replicas can run the same image digest and still load different weights from a volume, a cache, or a nearby candidate. Two replicas can load the same weights and still run different images. Two replicas can resolve the same Hub revision string and still load different bytes if that revision was a branch that later moved. A deployment note that names one of the three identities cannot answer "what is live."

**Pull policy** decides when the kubelet asks the runtime to fetch the image. `IfNotPresent` pulls only when the image is absent on the node. `Always` asks the runtime to resolve the name on every container start, then reuses cached layers when the resolved digest is already present. `Never` starts only from a bundle already on the node. When the policy is omitted, Kubernetes defaults a non-`latest` tag, and a digest, to `IfNotPresent`. The default is written when the object is created. See https://kubernetes.io/docs/concepts/containers/images/. After a tag move, a warm node whose policy is `IfNotPresent` can start yesterday's cached bundle under today's friendly name. A digest pin makes the cached identity match the content identity. The lecture gives no pull command.

Serving identity is a tuple: weights hash, prompt or template version, tokenizer or preprocessing the client records, image digest, resolved Hub or registry revision, credential environment, and zone. This morning the health contract is the registered hash, the prompt version, and the endpoint dependency. Today's graded identity is that registered model hash. The lecture still teaches the image digest and the Hub revision, because a later restart that follows a movable name can change the packaged program or the fetched weights while the note still recites yesterday's friendly label.

A container is a running instance of an image. The process account is decided at build and checked again by the pod security context and by admission. SLSA provenance identifies artifacts by digest. See https://slsa.dev/spec/v1.2/provenance. A label says what was packaged. The probe says what the replica loaded.

### 7.3 Probes, load-then-answer, and serving-runtime health

A probe is a diagnostic performed periodically by the kubelet on a container. Kubernetes documents three kinds and four mechanisms. See https://kubernetes.io/docs/concepts/workloads/pods/probes/. The lab does not ask you to operate a live cluster. The lecture still needs the platform fact, because a green health line on a client cluster is often a platform probe.

**Startup** verifies that the application has started. When configured, Kubernetes holds liveness and readiness until startup succeeds, which gives a process time to load weights. **Liveness** decides when to restart a container. A careless liveness probe can cause cascading restarts under load. Liveness that only checks an open port stays green while the model inside is the wrong artifact. **Readiness** decides when a container should receive traffic. If readiness fails, the platform removes the Pod from matching Service endpoints.

The four mechanisms are exec, HTTP, TCP, and gRPC. A TCP probe succeeds when the port is open. An HTTP probe succeeds when the status code is at least 200 and less than 400. The kubelet stops reading the response body after 10 KiB. Probe success is determined by the status code. If a container provides no probe of a given kind, the kubelet treats that result as success. A missing readiness probe therefore looks healthy to the platform.

The **platform probe** asks a small question on a timer. Qamar's Thursday green line was a TCP check of this class. The **identity check** reads the health body. If the client's standard requires the registered hash, the application must fail the health status when the loaded hash differs from the approved row. A body that says only "ok" cannot be compared with the register.

**Load, then answer** is the serving rule for a model process. The endpoint loads weights, then answers. Readiness stays failed during that load. A TCP probe that sees an open port during the load will look healthy. A coordinator question that arrives during the load is answered by an unconfirmed replica, or it fails because the weights are still absent. Week 4 Day 03 later teaches cold start and readiness after adapter load. Day 04 names the wait so that liveness is kept from restarting a process that is still initializing.

Public serving runtimes often split live from ready, and they still often stop short of a registered-hash comparison. NVIDIA Triton documents separate live and ready health paths: live means the server can receive requests, and ready means the server can handle inference, by default after models have loaded. See https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/getting_started/quickstart.html and https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/architecture.html. Hugging Face Text Generation Inference documents a health path that succeeds when the model is loaded and ready to serve. See https://github.com/huggingface/text-generation-inference. vLLM documents a health path that checks the API server and engine are alive, and a generation-readiness path that checks the engine can run the model. See https://docs.vllm.ai/en/latest/serving/online_serving/openai_compatible_server/. Those checks answer process and load questions. They do not, by themselves, compare the loaded artifact with the client's register. A replica can be live, ready, and still serving yesterday's weights or an unregistered candidate. The lecture gives no probe command.

Google SRE writing on monitoring says a health signal must answer the question operators actually have. See https://sre.google/sre-book/monitoring-distributed-systems/. For this assistant, artifact identity is part of "working." Today's starter board watches request rate, error rate, and model latency. Saturation remains unwatched. A board that never asks which hash is serving is still a weak board.

### 7.4 Registered model hash

A model identifier is a name. A near-name or an unapproved candidate can sit one character away from the approved identifier. A hash is a fingerprint of content. If the weights change, the hash changes. If the hash on the probe matches the approved register row, an operator can say that this replica is serving that registered artifact.

The register is the system of record. Each row carries the identifier, the status, the zone, and the hash. An approved row may be served. A previous row is kept so rollback has a target. An unregistered candidate is refused. Another approved model on the same register is a different job.

Public hubs and registries make the same split between a spoken name and an immutable revision. The client's register remains the system of record. A Hub revision that is a branch or a tag can move after the download. An operator who records only the Hub name has recorded a pointer.

Yesterday's weights are a concrete failure of the comparison. The process can load a file that was correct on the previous deploy. The identifier can still match. Only the hash comparison shows that the replica is serving the previous artifact after a newer approved row was registered.

Prompt or configuration version belongs beside the hash when the register records it. Two replicas can load the same weights and still answer differently if one replica still holds an older prompt. Rollback moves both the served hash and the prompt that belongs to the previous row.

### 7.5 Secrets and config

A credential is a secret the process uses to reach an endpoint or a register. Config that is not secret, such as a public hostname, still varies by environment and still stays out of the image. A secret is selected by the running environment. Development has a development credential. Production has a production credential.

OWASP's secrets guidance asks for separate production and development stores or paths, least privilege, secrets kept out of code, delivery to the workload, and logs that never carry secret values. Environment variables can leak through process lists, crash dumps, and diagnostic logs, so a secret that reaches the process still stays off the emitted line. See https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html. OWASP SAMM asks that developers avoid holding production secrets, and that production secrets stay out of non-production environments. See https://owaspsamm.org/model/implementation/secure-deployment/stream-b/. OWASP's non-human identity guidance on environment isolation treats a development identity that can reach production as a cross-environment compromise path. See https://owasp.github.io/www-project-non-human-identities-top-10/2025/8-environment-isolation/.

The failure is ordinary. Two files sit in one directory. A default path points at the development file because that was the file used during the proof. Production starts, opens the default, and authenticates as development. The URL may still be private. Secret separation is already broken. A later incident review cannot tell which environment's credential was used. A private hostname leaves a crossed credential in place.

When the client uses Kubernetes, a Secret object holds confidential data and a ConfigMap holds non-confidential data. See https://kubernetes.io/docs/concepts/configuration/secret/ and https://kubernetes.io/docs/concepts/configuration/configmap/. Secrets are base64-encoded. Base64 is an encoding. It provides no confidentiality over plain text. By default, Secret objects are stored unencrypted in the cluster store unless encryption at rest is configured. Anyone who can create a Pod in a namespace can often use that namespace's Secrets. See https://kubernetes.io/docs/concepts/security/secrets-good-practices/. This lecture does not ask you to create those objects. It asks you to know that a Secret manifest in a repository is a leaked secret, and that a ConfigMap is the wrong home for a token.

Secrets baked into image layers remain retrievable from those layers. NIST SP 800-190 and OWASP Docker guidance both treat that as a defect. See https://csrc.nist.gov/pubs/sp/800/190/final and https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html. Secrets stay out of the image, the deployment note, the operator steps, the log line, and a coding-assistant prompt. The note names the credential by role: production reads the production credential. Operator steps say to use the production credential. They leave the token in the credential store the client issued.

### 7.6 Non-root, Pod Security Standards, and admission

Root is the unrestricted account on a Unix-like host. A process that runs as root can write where a normal account cannot, and a fault in that process has a wider reach. By default, a container process runs as root unless the image or the runtime sets another user. A laptop demo often still carries root because the laptop user wanted fewer permission errors. A private-cloud standard usually rejects that account.

Non-root is three properties that must agree.

The **image** names the user the process will use. OWASP's Docker guidance says to set a user at build time or at run time. NIST SP 800-190 section 3.1.2 names a missing run-as user as an image configuration defect, and section 4.1.2 recommends non-privileged users plus tools that can block non-compliant images from running. The PDF is at https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf.

The **pod security context** can require a non-root user even when an image is silent. Kubernetes documents `runAsNonRoot` and `runAsUser` as pod and container controls. See https://kubernetes.io/docs/tasks/configure-pod-container/security-context/. When non-root is required, the kubelet refuses to start a container that would run as the root user. This lecture prints no numeric user. The day's files carry the client's value.

**Admission** is what makes the standard real. Kubernetes Pod Security Standards define three cumulative levels. Privileged is unrestricted. Baseline prevents known privilege escalations. Restricted follows current hardening practice: it requires a non-root user, forbids the root user, drops capabilities, forbids privilege escalation, and requires a seccomp profile. See https://kubernetes.io/docs/concepts/security/pod-security-standards/. Pod Security Admission applies those levels at namespace scope, in enforce, audit, or warn mode. Enforce rejects the Pod. Audit and warn record the violation and still allow it. See https://kubernetes.io/docs/concepts/security/pod-security-admission/. Audit or warn without enforce is a monitoring claim. The deploy control is enforce.

The application security checklist asks teams to require non-root and to deploy into a namespace that enforces an appropriate standard. See https://kubernetes.io/docs/concepts/security/application-security-checklist/. Capabilities, a read-only root filesystem, and seccomp are later hardening. Name them as known limits of today's bar. A note that claims non-root while admission still accepts root is a claim the platform has not enforced.

### 7.7 Identifiers in logs

A deploy log is written so that admission, a pipeline, or an operator can see what happened. Twelve-factor logs are a stream the platform retains. Logs travel. They are copied into tickets, retained by the platform, and sometimes shipped to a monitoring store. The frameworks page already places logs, traces, embeddings, backups, and vendor telemetry on the residency map. A patient identifier on a log line is patient data in a store the residency map must name. A national identifier is the same class of problem. A token and a letter are the same class of problem.

OWASP's logging guidance says to keep access tokens, session values, passwords, government identifiers, health data, and other sensitive personal data off the recorded event, and to give logs that contain personal data access control comparable to the primary store. See https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html. OWASP LLM02:2025 Sensitive Information Disclosure includes health records, credentials, and personal data leaving through answers, tool results, and logs. See https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/. This book cites the 2025 LLM list. Rankings can move. HHS de-identification guidance is a United States teaching baseline only: identifiers associated with health information are protected health information. See https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html. Course laws stay fictional. The case classification of patient data remains the client's rule.

The engineering rule is to keep identifiers off the emitted line. Redaction happens before emit, in the path that writes the line. The emitted line is what admission, the pipeline, tickets, and the monitoring store will keep. A debug copy of a fixture in the work folder is a second store.

Fixtures used in tests can contain identifiers, because a test must prove that the admission path removes them. The fixture stays in the pack. The work folder keeps the emitted line clean. This chapter leaves the fixture unopened, leaves an identifier's shape undescribed, and prints no marker.

Planted markers follow the habit from the first morning: a marker stays out of a prompt, a repository, a log, and a shared note. Deploy-log fixtures and watermarks stay out of coding-assistant prompts. A later privacy week will treat deletion across stores. Day 04 needs the emit rule.

### 7.8 Namespace

A namespace is a named boundary on the cluster. It scopes names, and it is the unit operators use when they ask who owns a deployment. Names of resources need to be unique within a namespace. Kubernetes documentation says a production cluster should consider living outside the default namespace, and should use namespaces made for the teams that own the work. See https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/.

A manifest that omits the namespace, or that lands in a default shared space, leaves the workload without a clear owner. A manifest that names another team's namespace places the assistant where that team can change it, and where this team may lack the right to restore it. This lecture names no lab namespace. The day's files carry the team name.

The namespace also scopes the probe. Readiness is a call the platform makes inside that namespace, to the health path, before traffic arrives. Pod Security Admission is also namespace-scoped, so the ownership boundary and the privilege boundary often sit on the same name. Secrets in a namespace are usable by Pods in that namespace. A LimitRange, when the cluster uses one, is also namespace-scoped: it can inject default requests and limits, and it can refuse a Pod whose request or limit sits outside the namespace's allowed range. See https://kubernetes.io/docs/concepts/policy/limit-range/.

### 7.9 Requests, limits, and GPU extended resources

A **request** is the amount of a resource the scheduler uses to place a Pod, and the amount the kubelet reserves. A **limit** is the cap enforced on the running container. CPU limits throttle. Memory limits can end in an out-of-memory kill. See https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/. This lecture invents no CPU, memory, or GPU figure.

If a limit is set and a request is omitted, Kubernetes copies the limit into the request, unless admission has already applied a default. Kubernetes assigns each Pod a Quality of Service class from those requests and limits: Guaranteed, Burstable, or BestEffort. See https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/. The expert companion carries QoS and LimitRange in more detail.

A GPU is an **extended resource**. Extended resources are whole numbers, they cannot be overcommitted, and a device is not shared between containers. Kubernetes documentation says GPUs are specified in the limits section. A GPU limit without a GPU request is copied into the request. A GPU request without a GPU limit is refused. If both are present, they must be equal. See https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/. A serving replica that needs an accelerator and names none may land on a node that cannot load the weights. ResourceQuota caps how much a namespace may request in total. See https://kubernetes.io/docs/concepts/policy/resource-quotas/. That ceiling is a different object from the private-model request quota this morning treats as a wait. This chapter prints neither figure.

### 7.10 Router, zone, quota, private cloud, and the private endpoint

On a private-cloud deployment that handles patient content, the router returns the private endpoint, the approved local model, and the private zone. Patient data stays off the external model. A clinician assigns urgency.

NIST SP 800-145 defines a **private cloud** as infrastructure provisioned for exclusive use by a single organization comprising multiple consumers. It may be owned, managed, and operated by the organization, a third party, or some combination, and it may exist on or off premises. A public cloud is provisioned for open use by the general public. See https://csrc.nist.gov/pubs/sp/800/145/final and https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf. The public definition helps a practitioner hear the client's phrase. The course zone map remains the rule. Exclusive organizational use does not, by itself, place logs, the router, or the credential path.

A private hostname is incomplete proof that patient content stayed in the private zone. Map every surface the deploy creates: the URL, the model endpoint, the register, the credential path, the log store, and the monitoring store. The case already released two private-cloud sites. Day 04 places one URL. Week 4 Day 04 later teaches failover. A published request quota on the private model is a wait. Spill onto the external model is a residency defect. This chapter prints no quota figure.

Public Saudi pages are background, separated from the case, and never legal advice. See https://sdaia.gov.sa/en/SDAIA/about/Pages/RegulationsAndPolicies.aspx, https://sdaia.gov.sa/ndmo/Files/PoliciesEn001.pdf, and https://dga.gov.sa/sites/default/files/2023-09/Guideline%20for%20Cloud%20Computing%20Adoption%20by%20Government%20Agencies%20%E2%80%93%20V1.0.pdf.

### 7.11 SBOM, signature, and SLSA as three claims

An **SBOM** is a nested inventory of the components that make up a software artifact. CISA describes it as a list of ingredients. See https://www.cisa.gov/sbom. An inventory answers which packages were present in the packaged program. It leaves the loaded weights unnamed.

A **signature** is a cryptographic claim that a named signer produced or approved a specific artifact, and that the bytes have stayed intact. Sigstore documents signing of container images, with the signature bound to the artifact digest. See https://docs.sigstore.dev/. A signature on a moving tag cannot guarantee that a later restart starts the bytes that were signed. This lecture prints no signature material and no digest hex.

**SLSA provenance** is verifiable information about where, when, and how an artifact was produced. Provenance identifies artifacts by digest. See https://slsa.dev/spec/v1.2/provenance.

The three claims are useful, and they are incomplete for this morning's serving question. A signed, inventoried, provenance-bearing image can still start a process that loads yesterday's weights from a volume or a cache. The probe still reports the registered hash. Today's graded pages leave a provenance note ungraded.

### 7.12 Launch checklist, production readiness review, operator steps, rollback, and pipeline

A **launch checklist** is a named list of checks a service must pass before it is treated as launched. Google's published checklist covers architecture, capacity, reliability, monitoring, security, release process, dependencies, and rollout planning. See https://sre.google/sre-book/launch-checklist/. A **production readiness review**, or PRR, asks whether a service meets accepted standards of production setup and operational readiness before an operations team accepts it. See https://sre.google/sre-book/evolving-sre-engagement-model/. On this morning the client's deploy standard is the checklist in force. A green URL with an unnamed hash, a missing readiness call, or an unnamed rollback target is a no-go.

Operator steps name the symptom, the credential environment, the health call, the hash comparison, and the stop condition. They leave secrets in the credential store. They work without the author.

Rollback is a planned return of served identity. Three returns stay distinct.

A **platform rollback** restores a previous Deployment revision, including the image reference. See https://kubernetes.io/docs/concepts/workloads/controllers/deployment/. That return leaves clinic records as they are. It also leaves open which weights the restarted process will load.

Platform revision history is **finite**. Kubernetes keeps a limited number of old ReplicaSets. The documented default retains a small fixed count. When an old ReplicaSet is deleted, rollback to that Deployment revision is gone. A rollback plan that depends only on platform history can expire. The register's previous row is the durable model target.

A **model rollback** changes the served hash to the previous registered hash and restores the prompt that belongs with that row. The newer approved row stays on the register. A **record rewrite** is a different act. Rollback leaves patient records, referral rows, and the register's history as they are.

Google SRE practice is to roll back first when a rollout misbehaves, and to diagnose afterward. See https://sre.google/sre-book/service-best-practices/. Today's lab requires a named rollback target. Continuous integration runs the suite so admission, the probe, the router, or the credential path can turn the workflow red.

### 7.13 OpenTelemetry resource attributes, monitoring, and known limits

OpenTelemetry is the public telemetry vocabulary many platforms share. A **resource** is the entity that emits telemetry. Resource attributes name that entity. See https://opentelemetry.io/docs/specs/semconv/resource/. Four attributes carry the operating names. `service.name` is the logical name of the service. See https://opentelemetry.io/docs/specs/semconv/resource/service/. `deployment.environment.name` is the deployment environment. See https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/. `k8s.namespace.name` is the namespace the Pod is running in. See https://opentelemetry.io/docs/specs/semconv/resource/k8s/. `oci.manifest.digest` is the digest of the OCI image manifest. See https://opentelemetry.io/docs/specs/semconv/resource/container/. This lecture prints no digest hex and no client service name.

Those attributes name the packaged program, the environment, the owner boundary, and the service. They leave the registered model hash on the probe. Week 4 Day 02 later teaches traces and generative-AI conventions. Default generative-AI capture is metadata. Prompt text and patient content stay off the shared record.

Starter monitoring of request rate, error rate, and model latency is the board this morning names. Saturation remains unwatched. A green request-rate line can coexist with the wrong hash. A longer client checklist may also ask for resource limits, an SBOM, a signature, and a provenance label. Today's handover still stands or falls on identity, probe, secrets, non-root, clean logs, namespace, operator steps, and rollback. Booking from chat still waits. Clinical urgency stays with a clinician.

## 8. Worked example on the parallel case

Return to Qamar Specialty Clinics. The facts below are invented for this parallel case.

The group runs a private cloud with two sites. Coordinator questions that contain referral identifiers stay on the private cloud. The register holds three relevant rows: the approved status model, the previous status model kept for rollback, and a nearby candidate that was never registered. The Thursday health line was a TCP probe. The port was open. A restart that afternoon opened the port while weights were still loading, and the first coordinator question arrived during that load. The health body, when an engineer later opened it, reported success and the model identifier. The hash field was empty. The loaded weights matched the previous row. The serving runtime's own ready path had reported that a model was loaded. Nobody had compared that model with the register.

The image was still referred to by a movable friendly name. After the registry moved that name, a restart on a warm node started the cached bundle from the previous pull, because the pull policy reused a name already present. The team recorded three identities: the image digest from the registry, the Hub or registry revision that had been resolved, and the register hash of the serving weights. This chapter prints none of those values. An SBOM, a signature, and a provenance statement, had they existed, would have spoken about the packaged program. The probe still had to report the loaded hash.

The team wrote the incident as claims, requests, and facts. The platform owner said the endpoint was healthy. The TCP probe had seen an open port. The health body contained no hash. The coordinator reply used the previous prompt's routing phrase. The request was to make the health path report the approved hash, to fail the health status on a mismatch, to keep readiness failed during weight load, and to withhold readiness until the platform probe sees success from that path.

Production had opened the development credential file. The request was environment selection. The container account was root, and admission had accepted the image. An admission log line retained a patient identifier from a fixture. The manifest named no team namespace, and readiness was absent. The replica named no resource request and no GPU limit. This chapter prints no figure.

The team sequenced the work. First they made the health path read the approved register row and report that row's hash and prompt, fail closed on a mismatch, and stay unready until the load finished. They refused the candidate, even though a starter path had been reporting the candidate's hash because the candidate file was easier to find. Second they changed the image account, required non-root in the security context, moved admission to enforce, and cleaned the emitted log line. Third they split the credential path, pointed the router at the private endpoint, named the namespace, added the readiness call, pinned the image by digest, named a resource request and a GPU limit without putting a figure in the lecture, and named the pull policy so a warm node could not silently start yesterday's bundle after a tag move. They recorded the image digest, the resolved revision, and the registered model hash as three identities. Fourth they ran the suite in the work pipeline. Fifth they wrote the deployment note, the operator steps, and a launch checklist whose no-go lines included a hash mismatch, a load that still received traffic, a cached tag after a move, and a missing rollback target. The readout with the clinic operations lead was booked after those steps, because a readout before the probe would have reviewed a green line that still hid yesterday's weights.

The deployment note named the private-cloud URL, the approved hash and prompt, the image digest, the resolved revision, and the registered model hash as three identities. Production used the production credential. Monitoring watched request rate, error rate, and model latency. Telemetry resource attributes named the service, the production environment, the team namespace, and the image digest. Rollback named the previous register row, the prompt that belongs with that row, and the fact that clinic records would stay as they are. Platform revision history was recorded as a finite related mechanism.

The go decision used evidence. The probe hash matched the approved row. Readiness stayed failed during the load. Admission in enforce mode rejected a root image. The production process opened the production credential. The emitted log line carried no identifier. A green TCP line, by itself, was a start. A runtime ready line, by itself, was a start. The go used the hash comparison.

After the deploy, a coordinator asked the same status question. The reply used the approved prompt's phrase. The health body reported the approved hash. The operations lead could follow the operator steps without the builder.

## 9. Judgment under client constraints

Clients often compress the request. "Give us a URL." "Health is already green." Each sentence is a claim or a wish. The constraint that binds is the deploy standard, the register, the zone map, and the credential files the client has issued.

Time pressure is real. Sequence the deploy before the readout. Moving the readout earlier leaves yesterday's weights in place.

Convenience is the second pressure. The development credential is already on the laptop. The root account already starts. The node already holds yesterday's image under the friendly name. The standard is the document in force.

Helpfulness toward the public-cloud model is the third pressure. Spill of patient content to keep the URL fast breaks residency. A wait is an honest degraded mode. This chapter invents no latency figure and no quota figure.

The identifier in the log is the fourth pressure. Debugging that retains patient data in a deploy log creates a second store.

Platform green as social proof is the fifth pressure. A TCP probe, a missing readiness call, or a serving runtime that reports ready can all look healthy. The standard still requires readiness that can fail, including during weight load, and a hash comparison against the register.

Parity misunderstood as sharing is the sixth pressure. Twelve-factor parity asks for similar tools. It asks production to keep production secrets.

Supply-chain paperwork as a substitute for the probe is the seventh pressure. A signed image, an SBOM, and a provenance statement can all be present while the replica still loads yesterday's weights.

Judgment also includes the claims you refuse. You refuse "deployed successfully" when the hash is unnamed. You refuse a rollback story that rewrites records, or that depends only on platform history with no named register row. You refuse operator steps that say to ask the builder. You refuse a note that names a friendly image tag and stays silent on the digest, the resolved revision, and the registered hash.

Clinical safety stays where it has occupied since Week 1. The assistant leaves urgency with a clinician. A red-flag phrase is handed to a human.

## 10. How this appears in Al-Waha

Al-Waha is the running engagement. This section uses only facts already released by this morning. It asks questions. It prints no hash, no token, no quota figure, and no national identifier.

The case has already said that the private cloud is the Week 2 deployment target, and that patient data may be processed there. The public-cloud model is for content the cluster has classed as public. Earlier Week 2 mornings signed users in, connected feeds, and left a suite that can go red. Booking from chat waited. This morning the deployment standard and the production credentials arrive. The day's background says you leave with a private-cloud URL, a health probe that reports the registered hash, and a deployment note. Booking from chat still waits.

Hold those sentences as the morning's starting facts. Then take the questions to the day's files.

- The cluster has named a private-cloud URL. Which zone does that URL belong to, and which kickoff page is the source for the zone map?
- The health probe is the call the platform will use before traffic. What must the probe body report so that an operator can compare the replica with the register?
- The platform can report a replica Ready from an HTTP status. What further comparison must an operator still make against the register?
- A model process loads weights before it can answer. What should readiness do during that load?
- The packaged program, a Hub or registry revision, and the loaded weights are three identities. Which identity does today's probe report, which identity would an image digest name, and which identity is a movable revision?
- After a tag move, what can a node cache start if the pull policy reuses a name already present?
- The register keeps an identifier and a hash as separate fields. Why is the identifier alone a weak health report?
- Which status marks the row the probe is allowed to report today?
- A previous row can remain on the register. What would a rollback change, and what would a rollback leave untouched? What happens to a platform rollback after old revision history is gone?
- Production credentials and development credentials arrived as separate files. Which file may the production process read?
- What does a non-root image change for admission, and why does a laptop demo often still carry the root account?
- Which class of identifier must stay off a deploy log line, and where does the fixture that carries such an identifier stay?
- Which zone must log and monitoring stores occupy if a line could ever carry patient content?
- The starter router may still point at the external model. Which zone must patient content stay in, and what does the router have to return for the private endpoint?
- A request reserves capacity. A limit caps consumption. A GPU is named in limits. Which of those facts does a serving replica need before it can load weights on the client's pool?
- An SBOM, a signature, and a provenance statement can all be present. Which serving fact do those three claims still leave unnamed?
- Telemetry resource attributes can name the service, the environment, the namespace, and the image digest. Which identity still belongs on the probe?
- The manifest needs a team namespace and a readiness call. What does each of those two facts give an operator?
- The sprint has a deploy and a readout. Which one comes first, and what would a readout before the probe be reviewing?
- Which facts must the deployment note carry so that a later reader can act without the author?
- Which three monitoring signals does the day already name, and which later week holds the rest of the operations stack?
- Does today's deploy release booking from chat, or does the wait remain a named limit?

Write your private answers only after you have read the day's files. Copy no hash, no token, no quota figure, and no national identifier into a lecture note, a prompt, or a shared channel.

## 11. Failure modes of weak FDE work

These modes are generic. They are the habits a later client will also punish.

**The demo URL is treated as the production system.** Artifact identity stays unnamed.

**The client's standard is treated as advice.** The note still claims the checklist was met.

**Secrets follow the laptop.** Production inherits a development default.

**Logs are treated as a private scratchpad.** Identifiers, tokens, or letter text stay on the line.

**Ownership is left implicit.** The workload has no team namespace.

**The note is written for the author.** Rollback names no target.

**The readout is used as the deploy.** Steering sees a tour of the URL while the probe is unfinished.

**A later capability is promised because the URL exists.** Booking is described as available because the assistant now has a hostname.

**The author remains the operating model.** The restore path is a message to the original builder.

**Status-only health is treated as identity.** The platform is Ready. The hash comparison is still waiting.

**A runtime ready line is treated as the register.** The serving process reports that a model is loaded. Nobody compared the loaded hash with the approved row.

**Traffic arrives during weight load.** The port is open. Readiness never failed.

**A moving tag is treated as a version.** A warm node starts yesterday's cached bundle after the tag moved. The note still names the friendly name.

**Audit-only admission is treated as enforcement.** Root still runs.

**Config is baked into the image.** The next environment inherits the previous environment's handle.

**A request is omitted, or a GPU is named only as a hope.** The replica lands where the weights cannot load.

**Supply-chain paperwork is treated as the serving proof.** An SBOM, a signature, or a provenance statement is present. The probe still reports no registered hash.

**Platform revision history is treated as a permanent rollback store.** Old ReplicaSets age out. The previous registered hash was never named.

## 12. Field checklist

Use this list on a client deploy. The day's lab remains the procedure for Al-Waha.

- Name the identifier, registered hash, prompt version, environment, and zone.
- Name the image digest, the Hub or registry revision, and the registered model hash.
- Serve the approved row. Keep the previous row as the rollback target. Refuse an unregistered candidate.
- Keep readiness failed while weights are loading. Fail the health status on a hash mismatch.
- Treat a serving runtime's live or ready check as a process question. Still compare the hash with the register.
- Pin the image by digest when the platform has recorded one. Name the pull policy so a warm node cannot start yesterday's bundle after a tag move.
- Name resource requests and limits. Name a GPU in limits when the serving process needs an accelerator.
- Run as non-root. Let admission in enforce mode reject root.
- Keep identifiers off emitted deploy log lines. Leave fixtures in the pack.
- Point production at the production credential. Keep tokens out of notes, logs, images, and prompts.
- Point the router at the private endpoint for patient content. Treat a quota overage as a wait.
- Place the workload in the team namespace. Call the health path for readiness before traffic.
- Treat an SBOM, a signature, and SLSA provenance as three claims. Still require the hash comparison.
- Run the suite in the work pipeline.
- Use the launch checklist and the production readiness review as the go or no-go.
- Write operator steps a stranger can follow with the production credential.
- Name rollback as a change of served hash to the previous registered hash and its prompt. Treat platform revision history as finite.
- Name telemetry resource attributes for service, environment, namespace, and image digest.
- Sequence the deploy before the readout.
- State known limits, including starter monitoring and saturation still unwatched.
- Keep clinical urgency with a clinician.

## 13. Artifact standard

The written piece this day produces is the **deployment note**. An on-call engineer must be able to see what is shipping and how to undo it.

The note must contain artifact identity; scope of change; pre-deploy evidence; go or no-go; rollout shape; monitoring; rollback target; operator steps; and known limits.

**Artifact identity** names the URL, the zone, the model identifier, the registered hash the probe reports, the prompt version, and the credential environment. When the platform has recorded an image digest, the note names that digest. When a Hub or registry revision was resolved, the note names that revision as the pointer it is. This chapter prints neither hash nor digest.

**Scope of change** says what this deploy places on the private cloud, and what it leaves waiting. Booking from chat is a named limit.

**Pre-deploy evidence** points at the probe body, the admission result, the credential path, the namespace, the pull identity, and the suite. Readiness that stayed failed during weight load is stronger evidence than a port that opened.

**Go or no-go** is taken against the launch checklist and the production readiness review. No-go includes a hash mismatch, a root account, a production process on a development credential, an identifier on a log line, a router that leaves the private endpoint, a missing readiness call, traffic accepted during weight load, status-only health with no hash comparison, a moving tag with no digest recorded, a warm-node cache that can start yesterday's bundle after a tag move, and admission that warns and still accepts root.

**Rollout shape** says how traffic arrives: load, then readiness, then the URL.

**Monitoring** names request rate, error rate, and model latency. Saturation stays unwatched. Resource attributes name the service, the environment, the namespace, and the image digest.

**Rollback target** names the previous registered hash and its prompt, and states that patient records stay as they are. Platform revision history is recorded as finite.

**Operator steps** tell a stranger how to read the health probe with the production credential, what comparison to make, and when to stop.

**Known limits** include starter monitoring, saturation unwatched, provenance, SBOM, signature, and resource limits if the longer checklist names them and today's pages leave them ungraded, booking waiting, and the clinical boundary.

The note refuses "deployed successfully" when version and hash are unnamed. The probe, the register, and the zone map must agree.

## 14. Bridge into the student copy

Open `Version 02/Week 02/Day 04/Student_Copy`. Read `00-background.md` first, then follow the numbered chapters in order. This lecture has taught the idea: twelve-factor config and releases, image digests beside Hub revisions and model hashes, pull policy and node cache, platform probes that grade status, load-then-answer, identity checks that read the body, requests and limits, secret separation, Pod Security Standards, clean logs, namespaces, SBOM, signature, and SLSA as three claims, launch and production readiness, operator steps, finite rollback history, NIST SP 800-145 as public private-cloud background, and OpenTelemetry resource attributes. The student copy carries the files, the values, and the procedure.

Stay inside today's folder. Leave `Solution_Copy` closed until the finish chapter says the day is done. Leave the grader's private build folder closed. Paste no hash, no token, no quota figure, no national identifier, no deploy-log fixture, and no watermark into a prompt.

When the checks have passed, return to this chapter's review questions and the transfer prompt. The expert companion, `Lecture Notes/Week 02/Day 04-expert.md`, holds the remaining mechanisms, including serving-runtime health, QoS, LimitRange, and the longer source list. The companion does not do the lab.

## 15. Chapter review, transfer prompt, and further reading

### Review

1. A health path returns success and a model identifier. Which further fact must the body report before an operator can say that the approved artifact is serving?
2. A platform marks a replica Ready because the health path returned HTTP success. Which further comparison must an operator still make?
3. Why can a replica be live and still unready? What should readiness do while weights are still loading?
4. What are the three identities of image digest, Hub or registry revision, and registered model hash?
5. What is the difference between a model identifier and a model hash, and which of the two belongs on the probe?
6. After a tag move, how can a warm node start yesterday's bundle?
7. What does a request reserve, and what does a limit cap? Where is a GPU named?
8. Why can vLLM, TGI, or Triton report ready and still leave the registered hash uncompared?
9. Production starts and opens the development credential because that file was the proof's default. Which rule has been broken, and what should the process have opened?
10. What does enforce-mode admission add beyond a note that claims non-root?
11. Where may a test fixture that contains a patient identifier remain, and what must the emitted log line contain?
12. What does a team namespace give operations that a default shared space leaves unnamed?
13. What do an SBOM, a signature, and SLSA provenance each claim, and which serving fact do they leave unnamed?
14. Write, in four sentences, operator steps for reading a health probe. Include no token.
15. What does rollback change, and what does rollback leave untouched? Why is platform revision history a weak sole target?
16. Which four OpenTelemetry resource attributes name service, environment, namespace, and image digest?
17. Why is the readout booked after the deploy?
18. Which sentence is a claim, and which sentence is a fact: "the endpoint is healthy"; "the probe reports the approved register hash"?
19. Name three known limits a deployment note should carry on a first private-cloud deploy of this kind.

### Transfer prompt

Think of a service your own organization already exposes on an internal URL. Copy no secrets and no personal data into your notes. Who can say which artifact hash is serving? Does the health check report an artifact identity, or only a success flag? Does readiness stay failed while a model loads? After a tag move, can a restart start a cached bundle? Are development and production credentials separated? Does admission enforce a non-root account? Could a log line retain a personal identifier? Who can follow the restore steps if the original builder is absent? What would rollback change, and what would it leave untouched? Do telemetry records name the service, the environment, the namespace, and the image digest?

### Further reading

Public sources are summarized here. Read the primary pages when you need the full argument. Course laws in this rehearsal are fictional. Nothing in this chapter is legal advice.

- Twelve-Factor App: config, backing services, build/release/run, processes, disposability, dev/prod parity, and logs. https://12factor.net/ https://12factor.net/config https://12factor.net/backing-services https://12factor.net/build-release-run https://12factor.net/processes https://12factor.net/disposability https://12factor.net/dev-prod-parity https://12factor.net/logs
- Kubernetes probes, images, pull policy, namespaces, Secrets, ConfigMaps, Pod Security, requests and limits, GPU scheduling, LimitRange, and Deployments. https://kubernetes.io/docs/concepts/workloads/pods/probes/ https://kubernetes.io/docs/concepts/containers/images/ https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/ https://kubernetes.io/docs/concepts/configuration/secret/ https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/ https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/ https://kubernetes.io/docs/concepts/policy/limit-range/ https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ https://kubernetes.io/docs/concepts/security/pod-security-admission/
- OCI digests and GKE digest documentation. https://github.com/opencontainers/image-spec/blob/main/descriptor.md https://cloud.google.com/kubernetes-engine/docs/concepts/about-container-images
- NIST SP 800-145 private cloud; NIST SP 800-190; OWASP Docker, secrets, and logging; OWASP LLM02:2025. https://csrc.nist.gov/pubs/sp/800/145/final https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf https://csrc.nist.gov/pubs/sp/800/190/final https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/
- Google SRE monitoring, production-service practice, launch checklist, and production readiness reviews. https://sre.google/sre-book/monitoring-distributed-systems/ https://sre.google/sre-book/service-best-practices/ https://sre.google/sre-book/launch-checklist/ https://sre.google/sre-book/evolving-sre-engagement-model/
- CISA SBOM, Sigstore, and SLSA provenance. https://www.cisa.gov/sbom https://docs.sigstore.dev/ https://slsa.dev/spec/v1.2/provenance
- Triton, Text Generation Inference, and vLLM health paths. Live and ready are process questions. https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/getting_started/quickstart.html https://github.com/huggingface/text-generation-inference https://docs.vllm.ai/en/latest/serving/online_serving/openai_compatible_server/
- OpenTelemetry resource attributes. https://opentelemetry.io/docs/specs/semconv/resource/ https://opentelemetry.io/docs/specs/semconv/resource/service/ https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/ https://opentelemetry.io/docs/specs/semconv/resource/k8s/ https://opentelemetry.io/docs/specs/semconv/resource/container/
- NIST AI RMF; Palantir FDE descriptions; Hugging Face and MLflow registry documentation. https://airc.nist.gov/airmf-resources/airmf/ https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87 https://huggingface.co/docs/huggingface_hub/guides/download https://mlflow.org/docs/latest/ml/model-registry/workflow/

When you have finished this chapter, open the Day 4 student copy and begin with the background page.
