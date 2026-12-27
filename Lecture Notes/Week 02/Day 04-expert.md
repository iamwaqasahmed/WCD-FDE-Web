# Week 2 Day 04 — Expert companion: Deploy a named, probed, hashed service

This companion is the optional companion for Week 2 Day 04. Read the morning chapter first. The morning chapter teaches the deploy decision. This companion carries the remaining mechanisms: load-then-answer and serving-runtime health, four serving identities, requests, limits, Quality of Service, LimitRange, and GPU extended resources, pull policy and node cache, SBOM, signature, and SLSA as three claims, launch checklists and production readiness reviews, finite rollback history, NIST SP 800-145 private cloud, and OpenTelemetry resource attributes.

The companion stays student-safe. It does not solve the simulation. It prints no hash, no credential, no quota figure, no national identifier, no public example hex, and no lab command. Al-Waha stays in the day's files. The parallel case remains Qamar Specialty Clinics, a fictional private clinic group. Course laws stay fictional. Nothing here is legal advice.

## 1. How to use this companion

Use this file after the morning lecture, or after you have finished the chapter, when you want to defend the day's professional claims from primary sources. The morning chapter already named the operating test: after the engineer leaves, an on-call stranger can name the artifact, read the probe, compare the registered identity, use the production credential, and roll back to a previous registered hash without rewriting clinic records.

The companion adds the mechanisms a later client will also ask about. A serving runtime can report live or ready and still leave the register unread. A Hub revision can move after a download. A warm node can start yesterday's bundle after a tag move. A GPU named only as a hope can leave weights unloadable. An SBOM can list ingredients while the replica still serves the previous row. A platform rollback can expire when old ReplicaSets are deleted. A telemetry record can omit the environment and the image digest.

Hold one picture while you read. Four identities name what was packaged, what pointer was resolved, what weights were loaded, and what prompt shaped the answer. Readiness stays failed until the load finishes and the hash matches. A request reserves. A limit caps. A GPU is named in limits. Pull policy decides whether a restart re-resolves a name. Three supply-chain claims speak about the packaged program. The probe still reports the registered hash.

## 2. Load-then-answer and serving-runtime health

An inference endpoint **loads, then answers**. The process starts, reads weights into memory, and only then can serve a coordinator question. **Readiness** is the platform decision that withholds traffic until the replica can serve. During the load, readiness stays failed. A TCP probe that sees an open port during that load is answering a weaker question. Qamar's Thursday restart opened the port while weights were still loading. The first coordinator question arrived during that load.

Kubernetes documents three probe kinds. A **startup** probe, when configured, holds liveness and readiness until initialization finishes. That hold is the designed wait for a slow load. **Liveness** asks whether the process should be restarted. A liveness check that fires during a legitimate load can kill a process that was still initializing. **Readiness** asks whether this replica should receive traffic. See https://kubernetes.io/docs/concepts/workloads/pods/probes/. Week 4 Day 03 later teaches cold start as an operations story: pre-scale from a forecast so the load finishes before the peak. Day 04 needs the wait itself. Name it. Keep readiness failed until the replica can serve the approved artifact.

A platform HTTP probe grades a status code. Success is a status at least 200 and less than 400. The kubelet does not grade the body. The identity check is a separate act: an operator, a suite, or an application health path reads the body and compares the reported hash with the register. If the standard requires that comparison, the application fails the health status on a mismatch, so a status-only platform probe still withholds traffic.

Public serving runtimes often split **live** from **ready**. The split is useful. It is also incomplete for this engagement.

NVIDIA Triton documents separate live and ready health paths. Live means the server can receive requests. Ready means the server can handle inference. By default, ready succeeds after models have loaded. Triton also documents per-model ready checks. A ready success still reports that a named model in Triton's repository is loaded. It does not, by itself, compare that loaded artifact with the client's register. See https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/getting_started/quickstart.html, https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/architecture.html, and the protocol notes at https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/protocol/README.html.

Hugging Face Text Generation Inference documents a health path that succeeds when the model is loaded and ready to serve, and that fails while the model is still loading. The launcher also accepts a Hub revision, which may be a branch or a commit. A ready success after load still leaves two questions open: which revision was resolved, and whether the loaded bytes match the approved register hash. See https://github.com/huggingface/text-generation-inference and the launcher notes at https://huggingface.co/docs/text-generation-inference/basic_tutorials/launcher.

vLLM documents a health path that checks the API server and engine processes are alive, and a generation-readiness path that checks every engine rank can run the model. The public serving notes recommend the generation-readiness path for readiness and the health path for liveness, so a sleeping or temporarily slow server is taken out of rotation rather than restarted. Neither path, by itself, compares the loaded artifact with the client's register. See https://docs.vllm.ai/en/latest/serving/online_serving/openai_compatible_server/.

The professional reading is the same across the three runtimes. Live answers a process question. Ready answers a load question. The register comparison answers the serving question this morning grades. A replica can be live, ready, and still serving yesterday's weights or an unregistered candidate. Qamar's serving runtime reported ready after the load. Nobody had compared the loaded artifact with the group's register. The coordinator's older routing phrase was the evidence that ready had hidden.

A careless mapping of probes onto those runtime paths creates two further failures. A liveness check pointed at a path that stays failed during load can restart a process that was still initializing. A readiness check pointed at a path that succeeds as soon as the process is alive can send traffic during the load. The morning rule still holds: load, then answer. Readiness stays failed during the load. After the load, the health status still fails when the loaded hash differs from the approved row.

The load itself has phases a practitioner should be able to name. The container starts. The runtime opens, or prepares to open, a port. Weights move from disk or from a fetched snapshot into host memory and then onto the accelerator. The engine warms. Only then can a coordinator question be answered from the approved artifact. A health path that succeeds at the first of those phases is a live check. A health path that succeeds after the weights are resident is a ready check. Neither phase, by itself, hashes the resident weights and compares them with the approved register row.

Triton's default ready check succeeds when the models in its repository have loaded. A deployment can relax that check so ready succeeds even when some models are unavailable. That relaxation is a serving choice. It is a weaker ready check. It still leaves the register unread. Text Generation Inference can fetch a Hub revision at start. If that revision is a branch, the bytes that become ready are the bytes that branch pointed at during the fetch. vLLM's generation-readiness path asks whether the engine can run the model now, including after a sleep or a pause. A successful answer means the engine can generate. It does not mean the resident weights are the approved row.

An application health path that the client's standard actually grades can sit in front of the runtime. That path loads the approved register row, reports the hash of what the process loaded, reports the prompt that belongs with that row, and fails the status on a mismatch. The platform probe then grades that status. The runtime's own live and ready paths remain useful for process supervision. They remain incomplete as the identity check.

This companion gives no probe command and no health-path string from the lab. The day's files carry the path the client issued.

## 3. Four identities of a serving replica

The morning chapter taught three identities: an image digest, a Hub or registry revision, and a registered model hash. The companion adds the fourth identity that can change while the other three stay still: the **prompt or configuration version**.

**Identity 1: image digest.** The digest is the content identity of the packaged program: application code, runtime, dependencies, and the process user the image names. Kubernetes treats tags as movable pointers and digests as hashes of image content that stay fixed. Pinning by digest prevents a registry-side tag move from producing a mix of old and new replicas. See https://kubernetes.io/docs/concepts/containers/images/. The OCI descriptor model treats a digest as a content identifier, verifiable by recomputation. See https://github.com/opencontainers/image-spec/blob/main/descriptor.md and https://github.com/opencontainers/image-spec/blob/main/manifest.md. Scans and attestations bind to the image that was actually scanned. See https://cloud.google.com/kubernetes-engine/docs/concepts/about-container-images. This companion prints no digest hex.

**Identity 2: Hub or registry revision.** A Hub name, a registry tag, an MLflow alias, and a branch are pointers. Hugging Face documentation states that a download uses the latest `main` revision unless a revision is given, and that a revision may be a branch, a tag, a pull request ref, or a commit hash. Only the full commit hash is a stable pin. See https://huggingface.co/docs/huggingface_hub/guides/download. A model card is documentation. See https://huggingface.co/docs/hub/model-cards. MLflow organizes models by name, version, aliases, and tags. Those handles become a content fingerprint when the register stores one beside the human name. See https://mlflow.org/docs/latest/ml/model-registry/workflow/. This companion copies none of the example hashes those pages print.

A revision answers "which pointer was resolved at fetch time." It does not, by itself, answer "which bytes are loaded now." A branch resolved on Wednesday can point at different bytes on Thursday. A tag resolved on one node can differ from the same tag resolved later on another node. Record the revision as the pointer it is. When the revision is a full commit pin, record that pin. Still compare the loaded weights with the register.

**Identity 3: registered model hash.** The hash is the content identity of the weights, or of the registered artifact the probe is required to report. The register is the system of record. An approved row may be served. A previous row is the rollback target. An unregistered near-name is a candidate. The probe reports the hash of what is loaded. An operator compares that hash with the approved row. Today's graded identity is this registered model hash.

**Identity 4: prompt or configuration version.** Two replicas can load the same weights and still answer differently if one replica still holds an older prompt, template, tokenizer setting, or routing phrase. Qamar's coordinator evidence was a phrase: Wednesday's newer routing phrase had already been used at the desk, and Thursday's reply used the older phrase. The weights and the prompt travel together on the register row when the client records both. Rollback restores both.

The four identities answer four questions.

| Identity | Question it answers | What can still be wrong |
| --- | --- | --- |
| Image digest | Which packaged program started? | The process can still load the wrong weights from a volume or cache |
| Hub or registry revision | Which pointer was resolved? | A branch or tag can move after the fetch |
| Registered model hash | Which weights is this replica serving? | The prompt can still be yesterday's prompt |
| Prompt or configuration version | Which serving behavior belongs with those weights? | The image or the credential environment can still be wrong |

A deployment note that names one identity leaves the others unanswered. Serving identity in professional practice is a tuple. The tuple includes the four identities above, the credential environment, and the zone. This morning the health contract the probe must satisfy is the registered hash, the prompt version, and the endpoint dependency.

Two replicas can share an image digest and still load different weights. Two replicas can share weights and still run different images. Two replicas can share a Hub name and still load different bytes after a branch move. Two replicas can share weights and a hash and still answer differently if the prompt drifted. The go decision needs the tuple, and it needs the probe comparison.

## 4. Requests, limits, Quality of Service, LimitRange, and GPU

A **request** is the amount of a resource the scheduler uses to place a Pod, and the amount the kubelet reserves for that Pod. A **limit** is the cap the kubelet and the kernel enforce on the running container. CPU limits throttle. Memory limits can end in an out-of-memory kill. A container may use more than its request when the node has spare capacity. See https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/. This companion invents no CPU, memory, or GPU figure.

If a limit is set and a request is omitted, Kubernetes copies the limit into the request, unless admission has already applied a default. A replica with neither request nor limit can consume whatever the node still has. On a shared private-cloud pool, that replica can starve a neighbour. The morning rule is short: a request reserves, and a limit caps.

Kubernetes assigns each Pod a **Quality of Service** class from those requests and limits. **Guaranteed** requires CPU and memory requests and limits, with request equal to limit, for every container. **Burstable** has some request or limit and does not meet Guaranteed. **BestEffort** has no CPU or memory request or limit. Under node pressure, Kubernetes prefers to evict BestEffort Pods, then Burstable, then Guaranteed. See https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/. A status assistant that shares a node with other clinic workloads and names no request is a BestEffort neighbour. The companion names the class so a practitioner can hear an operations lead say "this Pod is BestEffort" and know what that sentence means. The day's graded pages do not ask for a QoS essay.

A **LimitRange** is a namespace policy on the requests and limits a Pod may declare. It can enforce minima and maxima, enforce a request-to-limit ratio, and inject default requests and limits into containers that omitted them. A Pod that violates a LimitRange is refused at admission. LimitRange checks happen at admission. Pods already running continue unchanged if the LimitRange later changes. See https://kubernetes.io/docs/concepts/policy/limit-range/. A LimitRange default can make a silent manifest look specified. The honest note still names the request and the limit the replica actually runs with.

A **ResourceQuota** caps how much a namespace may consume in total. See https://kubernetes.io/docs/concepts/policy/resource-quotas/. That namespace ceiling is a different object from the private-model request quota the morning chapter treats as a wait. This companion prints neither figure.

A GPU is an **extended resource**. Device plugins advertise vendor names. Extended resources are whole numbers. They cannot be overcommitted. A device is not shared between containers. Kubernetes documentation says GPUs are specified in the limits section. A GPU limit without a GPU request is copied into the request. A GPU request without a GPU limit is refused. If both are present, they must be equal. See https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/ and https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/device-plugins/. For quota, extended resources are counted as requests. See https://kubernetes.io/docs/concepts/policy/resource-quotas/.

A serving replica that needs an accelerator and names none may land on a node that cannot load the weights. The process then fails the load, or it falls back to a slower path the note never named. A replica that names a GPU still has to load, then answer, and still has to report the registered hash. Hardware placement is a precondition. Identity remains the serving fact.

Qamar's Thursday replica named no resource request and no GPU limit. The lecture prints no figure. The professional repair is a named reservation, a named cap, and a GPU limit when the serving process needs an accelerator. The day's files carry any value the client issued.

Requests and limits also interact with eviction. A BestEffort replica is the first candidate under node pressure. A Guaranteed replica is the last. A status assistant that must stay available during a busy clinic morning is a poor BestEffort neighbour.

A LimitRange that injects a default limit smaller than a request the client already wrote can leave a Pod unschedulable. The repair is to name both the request and the limit. A replica that names a CPU and memory request and omits the GPU can schedule onto a node with no accelerator, then fail when the runtime tries to load. The note records whether the serving process needs an accelerator. The day's files carry the client's value.

## 5. Pull policy, node cache, and yesterday's bundle

**Pull policy** decides when the kubelet asks the runtime to fetch the image. `IfNotPresent` pulls only when the image is absent on the node. `Always` asks the runtime to resolve the name on every container start, then reuses cached layers when the resolved digest is already present. `Never` starts only from a bundle already on the node. See https://kubernetes.io/docs/concepts/containers/images/.

When the policy is omitted, Kubernetes writes a default at object creation. A digest, and a tag other than `latest`, default to `IfNotPresent`. The `latest` tag, and an omitted tag, default to `Always`. The written default does not change if the image reference later changes. A practitioner who later moves a Deployment from a version tag to `latest` and leaves the policy untouched can keep `IfNotPresent` on a moving name.

The node cache is part of runtime behaviour. After a tag move, a warm node whose policy is `IfNotPresent` can start yesterday's cached bundle under today's friendly name. Two nodes can hold different bytes under the same tag. A rescheduled replica can then start a different bundle even though the Pod template still names the same friendly label. Qamar's later restart on a warm node started yesterday's cached bundle after the registry moved the name. The note still named the friendly label.

`Always` re-resolves the tag with the registry on each start. If the tag moved, the runtime can fetch the new digest. Cached layers that already match that digest need not be downloaded again. `Always` still depends on registry reachability for name resolution. It does not freeze the bytes behind a tag.

A digest pin changes the question. The name the kubelet starts is the content identity. A cache hit on that digest is a hit on the same bytes. A tag move at the registry cannot change what a digest-pinned replica starts. The morning rule is to pin by digest when the platform has recorded one, and to name the pull policy so a warm node cannot silently start yesterday's bundle after a tag move.

Pull policy decides which packaged program starts. It leaves the loaded weights unnamed. A replica can start today's image digest and still load yesterday's weights from a volume. The probe still reports the registered hash.

This companion gives no pull command. The day's files carry the client's image reference.

## 6. SBOM, signature, and SLSA as three claims

An **SBOM**, a software bill of materials, is a nested inventory of the components that make up a software artifact. CISA describes it as a list of ingredients and treats SBOM as a transparency tool for supply-chain risk. See https://www.cisa.gov/sbom. An inventory answers which packages and versions were present in the packaged program. A later vulnerability notice can then be matched to that inventory. The inventory leaves the loaded weights unnamed. It also leaves the prompt unnamed.

A **signature** is a cryptographic claim that a named signer produced or approved a specific artifact, and that the bytes have stayed intact since that signing. Sigstore documents signing of container images, SBOMs, and other artifacts. Verification binds the signature to the artifact digest, checks the signer identity, and can check inclusion in a transparency log. See https://docs.sigstore.dev/. A signature answers who vouched for this digest. A signature on a moving tag cannot guarantee that the bytes a later restart starts are the bytes that were signed. Digest binding is the professional habit. This companion prints no signature material and no digest hex.

**SLSA provenance** is verifiable information about where, when, and how an artifact was produced. Build provenance tracks the output of a build back to the source used to produce it. Provenance identifies artifacts by digest. See https://slsa.dev/spec/v1.2/provenance. Provenance answers how this digest was built. It leaves the replica's loaded weights unnamed.

The three claims are independent. An SBOM can exist without a signature. A signature can exist without provenance. Provenance can exist without an inventory a reviewer can read. A longer client checklist may ask for all three. Today's graded pages leave a provenance note ungraded. The morning handover still stands on identity, probe, secrets, non-root, clean logs, namespace, operator steps, and rollback.

The serving failure remains possible after all three claims succeed. A signed, inventoried, provenance-bearing image can start a process that loads yesterday's weights from a volume or a cache. Qamar's team recorded that those three claims, had they existed, would have spoken about the packaged program. The probe still had to report the loaded hash. Treat the three claims as supply-chain evidence. Keep the hash comparison on the go decision.

Admission can later refuse an unsigned image or an image whose provenance fails a policy. That refusal is a deploy control for the packaged program. It is still a different control from readiness that fails closed on a hash mismatch.

## 7. Launch checklist and production readiness review

A **launch checklist** is a named list of checks a service must pass before it is treated as launched. Google's published Launch Coordination Checklist covers architecture, machines and datacenters, capacity, reliability and failover, monitoring, security, release process, growth, external dependencies, and rollout planning. See https://sre.google/sre-book/launch-checklist/. The useful habit is the named check. A URL that answers is a start. A checklist item that cannot be evidenced is unfinished.

A **production readiness review**, or PRR, asks whether a service meets accepted standards of production setup and operational readiness before an operations team accepts responsibility. Google SRE treats a PRR as a prerequisite for taking production management of a service. The review looks at monitoring, dependencies, error reporting, update safety, and the operator path. See https://sre.google/sre-book/evolving-sre-engagement-model/. The SRE workbook continues that engagement model after the review. See https://sre.google/workbook/engagement-model/.

On this morning the client's deploy standard is the checklist in force. The launch checklist and the PRR are the public forms of go or no-go. The deployment note is the written piece that carries the decision. No-go includes a hash mismatch, traffic accepted during weight load, a warm-node cache that can start yesterday's bundle after a tag move, a production process on a development credential, a root account, an identifier on a log line, a missing readiness call, and an unnamed rollback target.

Qamar's launch checklist, written after the repair, named those no-go lines. The readout waited until the probe, the credential path, and the note existed. A readout before the probe would have reviewed a green line that still hid yesterday's weights.

A PRR also asks whether operations can run the service without the author. Operator steps that say to ask the builder fail that review. A rollback target that exists only in the builder's memory fails that review. Platform revision history that has already aged out fails that review unless the register still names the previous row.

Canarying is optional professional context. See https://sre.google/workbook/canarying-releases/. Today's lab requires a named rollback target. It does not require a canary procedure. Release engineering remains further reading at https://sre.google/sre-book/release-engineering/.

## 8. Finite rollback history

Rollback is a planned return of served identity. Three returns stay distinct.

A **platform rollback** restores a previous Deployment revision. Kubernetes keeps revision history as old ReplicaSets. A rollback restores a previous pod template, including the image reference. See https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ and https://kubernetes.io/docs/tasks/run-application/update-deployment-rolling/. That return changes which packaged program the platform starts. It leaves clinic records as they are. It also leaves open which weights the restarted process will load, if the process reads weights from a volume, a cache, or a nearby file.

Platform revision history is **finite**. A Deployment can keep a limited number of old ReplicaSets so that rollback remains possible. The documented default retains a small fixed count of old revisions. When an old ReplicaSet is deleted, the configuration of that revision is gone, and rollback to that Deployment revision is gone. Cleanup starts after a Deployment reaches a complete state. A history limit of zero means a new rollout cannot be undone from platform history. See https://kubernetes.io/docs/concepts/workloads/controllers/deployment/. This companion treats the public default as a platform fact. It invents no client history figure.

A rollback plan that depends only on platform history can expire. Frequent rollouts, crash loops, and a short history limit all shrink the window. The register's previous row is the durable model target. The deployment note names that row even when platform history still holds yesterday's ReplicaSet. After rollback, readiness still depends on the probe reporting the hash that is now supposed to serve.

A **model rollback** changes the served hash to the previous registered hash and restores the prompt that belongs with that row. The newer approved row stays on the register. The register is an append-only ledger. A **record rewrite** is a different act. Rollback leaves patient records, referral rows, and the register's history as they are.

Google SRE practice is to roll back first when a rollout misbehaves, and to diagnose afterward, to protect recovery time. See https://sre.google/sre-book/service-best-practices/. "Restore yesterday" without a named previous registered hash is a wish. Qamar's note named the previous register row, the prompt that belongs with that row, and the fact that clinic records would stay as they are. Platform revision history was recorded as a finite related mechanism.

Pull policy meets rollback at the restart. A platform rollback that restores a tag, on a warm node with `IfNotPresent`, can start whatever bundle that node still holds under the tag. A digest-pinned previous revision starts the previous packaged program. The probe still has to report the previous registered hash.

## 9. NIST SP 800-145 and the private-cloud claim

NIST Special Publication 800-145 defines cloud computing as a model for on-demand network access to a shared pool of configurable resources. The definition names five essential characteristics, three service models, and four deployment models. See https://csrc.nist.gov/pubs/sp/800/145/final and the PDF at https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf.

A **private cloud** is infrastructure provisioned for exclusive use by a single organization comprising multiple consumers, such as business units. It may be owned, managed, and operated by the organization, a third party, or some combination of them. It may exist on or off premises. A **community cloud** is exclusive to a community of organizations with shared concerns. A **public cloud** is provisioned for open use by the general public and exists on the provider's premises. A **hybrid cloud** composes two or more distinct infrastructures that remain unique entities.

The public definition helps a practitioner hear the client's phrase "private cloud." Exclusive organizational use is a deployment-model claim. It is teaching background. The course zone map remains the rule for this engagement: hospital data centers, the client's private cloud, and the public-cloud model. Patient identifiers stay in the private zone. The external model is for content the client has classed as public.

Exclusive organizational use does not, by itself, place every surface the deploy creates. The URL, the model endpoint, the register, the credential path, the log store, and the monitoring store still need zone rows. A private hostname is incomplete proof that patient content stayed in the private zone. A router that still calls the external model for patient content breaks residency even when the URL sits on a private name. Logs that retain a patient identifier are a further surface. Telemetry that carries prompt text is a further surface.

NIST SP 800-145 also names resource pooling and measured service as cloud characteristics. Those characteristics do not override the client's residency map. A private cloud can still pool accelerators across business units. A request still reserves a slice of that pool. A published request quota on the private model is still a wait. Spill onto the external model to keep the URL fast is still a residency defect. This companion prints no quota figure.

The case already released two private-cloud sites. Day 04 places one URL. Week 4 Day 04 later teaches failover between sites. Today's note records the URL and the zone.

Public Saudi pages remain background, separated from the case, and never legal advice. SDAIA, NDMO, and the Digital Government Authority publish residency and cloud-adoption context for the Kingdom. The course zone map remains the case.

Qamar runs a private cloud with two sites. Coordinator questions that contain referral identifiers stay on that private cloud. The group's phrase "our private cloud" matched the NIST deployment model. The team still mapped the URL, the router, the logs, and the credential path.

## 10. OpenTelemetry resource attributes

OpenTelemetry is the public telemetry vocabulary many platforms share. A **resource** is the entity that emits telemetry: a service instance, a container, a process. Resource attributes name that entity so a later reader can group records. See https://opentelemetry.io/docs/specs/semconv/resource/.

Four attributes carry the operating names for this deploy.

`service.name` is the logical name of the service. It stays the same for every instance of a horizontally scaled service. If it is omitted, an SDK falls back to an unknown-service name. See https://opentelemetry.io/docs/specs/semconv/resource/service/.

`deployment.environment.name` is the deployment environment, such as production or development. The conventions note that environment does not, by itself, split service identity. A production process and a development process can share a service name and still be different environments. The environment attribute is how a later reader tells them apart. See https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/.

`k8s.namespace.name` is the namespace the Pod is running in. See https://opentelemetry.io/docs/specs/semconv/resource/k8s/. The namespace is the ownership boundary the morning chapter already named. A telemetry record that omits it leaves the owner unnamed.

`oci.manifest.digest` is the digest of the OCI image manifest, the digest by which the container image is known. See https://opentelemetry.io/docs/specs/semconv/resource/container/. Older platforms may still emit a different image-identity attribute. The operating habit is to record the image digest the platform actually started.

This companion prints no digest hex and no client service name. The day's files carry any name the client issued.

Those attributes name the packaged program, the environment, the owner boundary, and the service. They leave the registered model hash on the probe. A telemetry record that names yesterday's image digest, or that omits the environment, is a weak incident record even when the request-rate line is green. A record that names the image digest and still omits the hash has answered the packaged-program question. The serving question remains.

Week 4 Day 02 later teaches traces, spans, and generative-AI conventions. Default generative-AI capture is metadata. Prompt text and patient content stay off the shared record. Day 04 needs the resource names so that starter monitoring and later traces can still say which service, which environment, which namespace, and which image digest emitted the record.

Qamar's repaired note named those four attributes on the telemetry the deploy would emit. Starter monitoring still watched request rate, error rate, and model latency. Saturation stayed unwatched. Identity stayed on the probe.

Resource attributes travel with every signal the process emits: metrics, logs, and later traces. A request-rate line that cannot be filtered by environment will mix a development replica with a production replica. An incident record that cannot name the image digest will leave the packaged program unnamed after a tag move. `service.name` stays stable across replicas of the same service. `deployment.environment.name` matches the credential environment the process actually opened. `k8s.namespace.name` matches the team namespace. `oci.manifest.digest` matches the digest the note recorded. None of those agreements replaces the probe. A record can name the correct digest and still have been emitted by a replica that loaded yesterday's weights.

## 11. Qamar as a defense walk

Return to Qamar Specialty Clinics. The facts are invented for this parallel case. Use them to defend the mechanisms without opening the lab.

Thursday's green line was a TCP probe. The port was open. A restart opened the port while weights were still loading. The serving runtime reported ready after a model loaded. The health body named the model identifier and left the hash empty. The loaded weights matched the previous register row. The coordinator reply used the older routing phrase. The image was referred to by a movable friendly name. After the registry moved that name, a warm node started yesterday's cached bundle. Production opened the development credential. The container ran as root. An admission log line retained a patient identifier from a fixture. The manifest named no team namespace. Readiness was absent. The replica named no resource request and no GPU limit.

A practitioner defending the repair can walk the chain. Readiness stays failed during the load. The health path reports the approved hash and prompt, and the status fails closed on a mismatch. A runtime ready line is treated as a process question. The three morning identities, plus the prompt version, are named without printing values. The image is pinned by digest. The pull policy is named so a warm node cannot start yesterday's bundle after a tag move. Production reads the production credential. Admission in enforce mode rejects root. The emitted log line carries no identifier. The workload sits in the team namespace. A request, a limit, and a GPU limit are named when the process needs them. An SBOM, a signature, and provenance, if the longer checklist asks for them, stay supply-chain claims. The launch checklist and the production readiness review carry the go or no-go. Rollback names the previous register row. Platform history is recorded as finite. Telemetry resource attributes name the service, the environment, the namespace, and the image digest. The readout waits for the deploy.

The go uses the hash comparison. A green TCP line is a start. A runtime ready line is a start. After the deploy, the coordinator reply uses the approved prompt's phrase, and the operations lead can follow the operator steps without the builder.

A later incident on the same parallel case can reuse the same walk. Suppose a coordinator again reports the older phrase. The operations lead reads the probe with the production credential and compares the reported hash with the approved row. If the hashes differ, traffic stays withheld. The lead then asks which of the four identities moved, rolls back to the previous register row and its prompt, leaves clinic records as they are, and confirms that the probe now reports the previous registered hash. That walk is the operating test the green line failed on Thursday.

## 12. Self-paced defense questions

Answer these without opening the simulation files. Copy no hash, no token, no quota figure, and no national identifier into a note or a prompt.

1. What does load-then-answer require of readiness, and why can a TCP probe look healthy during the load?
2. How do Triton, Text Generation Inference, and vLLM split live from ready, and which comparison do those checks still leave undone?
3. Why can a liveness check pointed at a load-sensitive path restart a process that was still initializing?
4. Name the four serving identities, and give one failure that each identity alone cannot catch.
5. A Hub revision is a branch. What can change after the download, and what should the note still record?
6. What does a request reserve, and what does a limit cap? What happens if a limit is set and a request is omitted?
7. What do Guaranteed, Burstable, and BestEffort mean under node pressure?
8. What can a LimitRange inject or refuse, and when does that check happen?
9. Why is a GPU named in limits, and what must still be equal if both a GPU request and a GPU limit are present?
10. After a tag move, how can `IfNotPresent` on a warm node start yesterday's bundle? What does a digest pin change?
11. What do an SBOM, a signature, and SLSA provenance each claim, and which serving fact do they leave unnamed?
12. How do a launch checklist and a production readiness review turn a deployment note into a go or no-go?
13. Why is platform revision history a weak sole rollback target? What remains the durable model target?
14. What does NIST SP 800-145 mean by private cloud, and which surfaces still need zone rows after that phrase is accepted?
15. Which four OpenTelemetry resource attributes name service, environment, namespace, and image digest? Which identity still belongs on the probe?
16. Qamar's runtime reported ready. Which further comparison was still missing, and which coordinator evidence showed that ready had hidden yesterday's weights?

## 13. Primary sources

Public sources are summarized here. Read the primary pages when you need the full argument. This companion prints no example hex from those pages.

- Morning chapter for this day: `Lecture Notes/Week 02/Day 04.md`. The matching simulation morning is optional practice.
- Kubernetes probes, images and pull policy, requests and limits, QoS, LimitRange, ResourceQuota, GPU scheduling, device plugins, and Deployments. https://kubernetes.io/docs/concepts/workloads/pods/probes/ https://kubernetes.io/docs/concepts/containers/images/ https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/ https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/ https://kubernetes.io/docs/concepts/policy/limit-range/ https://kubernetes.io/docs/concepts/policy/resource-quotas/ https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/ https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/device-plugins/ https://kubernetes.io/docs/concepts/workloads/controllers/deployment/
- OCI digests and GKE digest binding for scans and attestations. https://github.com/opencontainers/image-spec/blob/main/descriptor.md https://github.com/opencontainers/image-spec/blob/main/manifest.md https://cloud.google.com/kubernetes-engine/docs/concepts/about-container-images
- Hugging Face revisions and model cards; MLflow registry handles. https://huggingface.co/docs/huggingface_hub/guides/download https://huggingface.co/docs/hub/model-cards https://mlflow.org/docs/latest/ml/model-registry/workflow/
- Triton live and ready health; Text Generation Inference health and revision; vLLM health and generation readiness. https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/getting_started/quickstart.html https://docs.nvidia.com/deeplearning/triton-inference-server/user-guide/docs/user_guide/architecture.html https://github.com/huggingface/text-generation-inference https://huggingface.co/docs/text-generation-inference/basic_tutorials/launcher https://docs.vllm.ai/en/latest/serving/online_serving/openai_compatible_server/
- CISA SBOM, Sigstore signatures, SLSA provenance. https://www.cisa.gov/sbom https://docs.sigstore.dev/ https://slsa.dev/spec/v1.2/provenance
- Google SRE launch checklist, production readiness reviews, production-service practice, and release engineering. https://sre.google/sre-book/launch-checklist/ https://sre.google/sre-book/evolving-sre-engagement-model/ https://sre.google/workbook/engagement-model/ https://sre.google/sre-book/service-best-practices/ https://sre.google/sre-book/release-engineering/
- NIST SP 800-145 cloud definition, including private cloud as exclusive organizational use. https://csrc.nist.gov/pubs/sp/800/145/final https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf
- OpenTelemetry resource attributes for service, deployment environment, Kubernetes namespace, and OCI manifest digest. https://opentelemetry.io/docs/specs/semconv/resource/ https://opentelemetry.io/docs/specs/semconv/resource/service/ https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/ https://opentelemetry.io/docs/specs/semconv/resource/k8s/ https://opentelemetry.io/docs/specs/semconv/resource/container/
- Twelve-Factor App, as the morning frame for config, releases, and logs. https://12factor.net/

When you have finished this companion, return to the morning review questions if you have not already done so. The lab remains the procedure. Al-Waha answers stay in the day's files.
