# T11 — Cloud, containers, and CI/CD

This topic is about **placing a named program where the client allows it to run, under identities the client can audit, with config and secrets that belong to that environment**. The decision it trains is: where a service may run, who may act on it, which packaged artifact may start, how environment config and secrets attach, and what evidence would change a go or a no-go on the pipeline.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **cloud** is a model for providing computing resources on demand over a network. NIST Special Publication 800-145 describes a shared pool of configurable resources that can be provisioned and released with limited management effort. See https://csrc.nist.gov/pubs/sp/800/145/final. A **public cloud** is provisioned for open use. A **private cloud** is provisioned for exclusive use by a single organization. A **hybrid cloud** combines models so that data and applications can move under a stated rule. Those definitions are teaching background. The client's zone map remains the rule for where a given field may be stored and processed.

A **container image** is an executable bundle: the application, its runtime, its dependencies, and the account the process will use. A **container** is one running copy of that image. A **registry** stores images so a runtime can pull them. **Continuous integration** (CI) builds and tests a change as soon as it lands. **Continuous delivery** (CD) keeps a named artifact ready to promote. **Continuous deployment** promotes that artifact automatically after named gates pass. A **pipeline** is the automated path that builds, tests, stores, and promotes the artifact.

The decision has five parts.

1. **Place.** Name the region or site, the network, and the zone. A convenient region that the residency rule forbids is a refused place.
2. **Authorize.** Name the human and workload identities that may build, push, pull, deploy, and read secrets. A shared administrator account that can do all of those acts is a refused identity.
3. **Package.** Name the image by content identity. A movable friendly name is a pointer. The pipeline promotes the bytes that were tested.
4. **Configure.** Attach the config and secrets of the running environment. Production reads production values. The image names keys. The runtime resolves values.
5. **Promote.** Move a named artifact through named gates. A laptop process copied onto a server can start a demo. A production path needs a recorded artifact, identity, and gate.

You refuse a URL that answers as proof that the approved artifact is running. You refuse a public subnet for inventory the client has classed as internal. You refuse a pipeline identity that can also read production secrets. You refuse a secret baked into an image layer, committed to a repository, or printed on a log line. You refuse a promotion that rebuilds the program in each environment.

Evidence that would change the decision includes a written residency rule, a confirmed path from the runtime to the registry, a passed stage gate, a secret store the runtime can read, and a digest the registry holds. "It is in the cloud" remains a claim until region, network, identity, image identity, and credential path can be pointed at.

This topic stays at the shipping-path layer. Serving probes and release operations sit in later topics. A later probe cannot rescue an image built with the wrong account, a crossed secret, or a placement outside the allowed zone.

## 2. Why an FDE needs it

A forward deployed engineer is judged by a system the client can run after the engineer leaves. Palantir's public descriptions of the role treat that operating test as the measure: one customer, many capabilities, and a path the client can keep running. See https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87. Operations can run a named image, identity, network, secret path, and written note. A laptop proof is a demonstration.

The deployment gap is the distance between a capable development process and a working path inside the client's constraints. The client already has a directory, a network, a registry or a wish for one, a change window, and a residency rule. An engineer who can translate the same decision across AWS, Azure, Google Cloud, and a private cloud can ask the platform team for the objects that already exist.

**Shadow placement** is a demo in a public region, a personal account, or a default network while the rule required a private site. **Shadow identity** is a long-lived key, a shared pipeline password, or a production credential copied into a development file. Both can look like progress. Both leave a system the client cannot audit.

Week 2 asks the cohort to deploy. The day's chapters carry that day's procedure. This topic carries the transferable shipping path. Product names change. The questions stay: where, who, which bytes, which config, which secret, which gate.

## 3. Learning objectives

After this topic you should be able to do the following.

- Define cloud, region, availability zone, virtual private network, image, container, registry, pipeline, environment config, and secret.
- Translate IAM, region, VPC, registry, secret store, and pipeline across AWS, Azure, Google Cloud, and a private cloud.
- Place every surface the release creates on the client's zone map.
- Apply least privilege to build, push, pull, deploy, and secret-read, using workload identities for pipelines and runtimes.
- Distinguish a tag from a digest, and promote the digest the tests ran against.
- Keep config and secrets out of the image, production secrets out of development, and secret values off logs, notes, and prompts.
- Design a pipeline that builds once, tests, stores, and promotes through a stage gate, with a named rollback target.
- Write a placement-and-release note a platform operator can follow without the author.
- Refuse a go when place, identity, artifact, config, secret, or gate is unnamed, and name the evidence that would change that refusal.

## 4. Prerequisites

- [T10 — Linux, networking, and the customer environment](T10-linux-networking.md). Processes, users, ports, DNS, TLS, and the habit of reading the environment the client actually runs. A container is a process with a packaged filesystem. A VPC is a network. A failed pull is often a name, a route, or a certificate.
- [P04 — Cloud vocabulary for non-engineers](P04-cloud-vocabulary.md). Account, region, virtual machine, storage, identity, and the difference between a console click and a recorded fact.

Helpful neighbors: [T05](T05-terminal-git.md) for the repository the pipeline reads; [T08](T08-http-api-contracts.md) for the service the container will expose; [T12](T12-coding-assistants.md) for keeping secrets out of a prompt.

Course lookup is in section 14. The lab carries its own procedure. This topic teaches the transferable decision.

## 5. Mental model

Hold nine objects. They answer different questions.

The **account or project** is the ownership boundary: an AWS account, an Azure subscription and resource group, a Google Cloud project, or a private-cloud tenant, cluster, or site.

The **region or site** is the place. A public-cloud region contains isolated availability zones. A private cloud uses a site or cluster. **Residency** is where a field may be stored and processed. A region choice is a residency choice when the field is in scope.

The **network** is the isolated address space: AWS VPC, Azure virtual network, Google Cloud VPC, or a private VLAN or tenant fabric. Subnets, routes, and firewall rules decide who can reach the process, the registry, the secret store, and the systems of record.

The **identity** is who may act. **IAM** binds a principal to allowed actions on named resources. Least privilege grants the actions the task requires, on the resources the task names.

The **image** is the packaged program. The **digest** is its content identity. A **tag** is a movable pointer. The **registry** stores the package and enforces push and pull.

The **pipeline** builds, tests, stores, and promotes. A **stage gate** is a required approval on that path. The **environment** is a named running context with its own config, secrets, identities, and often its own network.

**Config** varies between deploys: hostnames, handles, switches. A **secret** is a confidential value: a password, token, or private key. The **release** is a build plus one environment's config. Twelve-factor practice treats build, release, and run as three stages. See https://12factor.net/build-release-run. Rollback selects a previous release.

The chain runs from a commit to one image, a recorded digest, tests, the registry, a stage gate, a runtime identity, the allowed network and region, that environment's config and secrets, and clean logs. A missing link leaves a green URL answering a weaker question.

## 6. Decision rules

**Place the service where the client's rule allows.** Name region or site, network, and zone. Latency yields to residency. A default network yields to the planned network.

**Map every surface the release creates.** URL, registry, secret store, log store, runners, and systems of record each have a place. A private hostname leaves a public log store in place.

**Separate human identity from workload identity.** People sign in. Pipelines and processes use workload identities. A person's long-lived key on a build agent is a refused pattern.

**Grant the action the task needs.** Build may push. Production runtime may pull and read production secrets. One identity that can push, pull, deploy, and read every secret is a refused grant.

**Build once. Promote the digest.** Environments receive the same bytes. Config and secrets change. A production rebuild is a new artifact the staging tests did not grade.

**A tag is a pointer. A digest stays with the bytes.** Record and promote the digest the tests ran against.

**Production reads production config and production secrets.** Tool parity is a twelve-factor habit. Shared secrets are a crossed path. See https://12factor.net/config and https://12factor.net/dev-prod-parity.

**Keep secrets out of the image, repository, note, log, and prompt.** The note names the secret by role.

**A pipeline gate is evidence.** A test that can fail, a required scan, and a named approval are gates. An always-green pipeline is a conveyor.

**Refuse a go when a required name is missing.** Missing place, identity, digest, secret path, or an open stage gate is a no-go.

**Write the rollback target before promotion.** The target is the previous digest, the config that belongs with that digest, and the statement that client records stay as they are.

**Translate vendor names. Keep the decision.** Map "resource group," "project," or "tenant" to the ownership boundary, then ask the same five questions.

## 7. Foundations at working depth

Vendor pages are summarized. Prices and console layouts date quickly.

### 7.1 Cloud models and what the FDE receives

NIST SP 800-145 names **IaaS** (the consumer deploys operating systems and applications on provider infrastructure), **PaaS** (the consumer deploys applications on a managed platform), and **SaaS** (the consumer uses the provider's application). See https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf.

An FDE usually receives a hardened virtual machine, a managed container runtime, a PaaS slot, or a private cloud. The nouns change. Someone still owns the account boundary, places the process on a network, pulls the artifact, and holds the secret. Shared responsibility splits duties between provider and consumer. On IaaS the consumer owns more of the guest, the image, the identities, and the data. A private cloud moves more provider duties onto the organization. Ask, in writing, which duties the platform team already holds.

### 7.2 Regions, availability zones, and residency

A **region** is a named geography. An **availability zone** is an isolated location inside a region. AWS documents regions as clusters of Availability Zones. See https://docs.aws.amazon.com/vpc/latest/userguide/vpc-getting-started.html. Azure documents a virtual network as region-scoped and zone-spanning. See https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq. Google Cloud documents regional subnets. See https://cloud.google.com/vpc/docs/subnets.

Ask three questions. **Latency:** can users and dependent systems reach the place on an acceptable path? **Residency:** may this field be stored and processed here? The course word **zone** is a place a system can run. A well-built service in a forbidden geography still fails the rule. **Resilience:** production guidance often asks for more than one availability zone. This topic invents no availability figure. The client's standard, when it exists, is in force.

A private cloud uses Site A and Site B, halls, and cross-site copies. Name the place of the release, and name any replica, backup, log export, or model call that would put the same field in a second region. A silent second region is a residency defect.

### 7.3 Networks: VPC, virtual network, and private fabric

A **VPC** is a logically isolated virtual network. AWS describes Amazon VPC as resembling a data-center network. **Subnets** are IP ranges; each AWS subnet sits in one availability zone. A public subnet routes to an internet gateway. A private subnet has no direct route to an internet gateway. See https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html. Azure Virtual Network, network security groups, and Private Link play the same role. See https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview. Google Cloud VPC networks are global, with regional subnets and firewall rules. See https://cloud.google.com/vpc/docs/vpc. A private cloud uses VLANs, tenant networks, or a software-defined fabric.

Ask: which address space, and does it collide with a plant or partner network? Which subnet holds the runtime? Which path reaches registry, secret store, system of record, and logs? Which firewall rule allows that path? Which operator path exists: bastion, VPN, or private link?

Default networks help a first experiment. Production usually wants the planned network, named. A runtime on a private subnet needs an approved path to the registry: private endpoint, private DNS, internal cache, or approved egress. Azure documents private endpoints for Container Registry. See https://learn.microsoft.com/en-us/azure/container-registry/container-registry-private-endpoints. Google Cloud documents VPC Service Controls around Artifact Registry and Secret Manager. See https://cloud.google.com/artifact-registry/docs/protect-artifacts.

Hybrid links — VPN, interconnect, or a plant circuit — join a cloud network to a factory floor. A catalog that must read a plant maintenance system needs that link named, owned, and tested.

### 7.4 IAM: people, workloads, and least privilege

IAM asks who, which action, on which resource, under which condition. AWS documents least privilege as only the permissions a task requires. See https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html. Google Cloud grants a role on a resource to a principal. See https://cloud.google.com/iam/docs/overview. Azure uses Microsoft Entra ID and role-based access control.

**Human identities** sign in through the client's directory, often with multi-factor authentication and time-bounded elevation. Standing production administrator rights are a refused daily grant. **Workload identities** — runner, virtual machine, Kubernetes service account, managed identity — receive a role that matches the job. Azure managed identities can pull from a registry without a stored password. See https://learn.microsoft.com/en-us/azure/container-registry/container-registry-authentication-managed-identity. Prefer short-lived credentials issued to the workload. **Long-lived keys** copy easily and survive on laptops. OWASP treats a development identity that can reach production as a cross-environment path. See https://owasp.org/www-project-non-human-identities-top-10/. If a key is unavoidable, scope it, store it as a secret, rotate it, and record the owner.

| Job | Typical allow | Typical refuse |
| --- | --- | --- |
| Developer | Read source, deploy to development | Production secret read, production deploy |
| Pipeline build | Read source, push to the named repository | Production secret read |
| Staging runtime | Pull staging digest, read staging secrets | Push, read production secrets |
| Production runtime | Pull approved digest, read production secrets | Push, change IAM, read staging secrets |
| Production deployer | Promote a named digest after the stage gate | Rewrite unrelated IAM, paste secret values into a ticket |
| Break-glass | Time-bounded, audited elevation | Daily use |

Amazon ECR requires authentication and then push or pull permission. See https://docs.aws.amazon.com/AmazonECR/latest/userguide/security_iam_service-with-iam.html. Azure Container Registry and Artifact Registry document pull and push roles. See https://learn.microsoft.com/en-us/azure/container-registry/container-registry-rbac-built-in-roles-overview and https://cloud.google.com/artifact-registry/docs/access-control. Harbor uses robot accounts. Push and pull are different acts. Secret Manager can grant accessor on a single secret. See https://cloud.google.com/secret-manager/docs/access-control. Key Vault, Secrets Manager, and Vault offer equivalent scoping. Cross-account registry access needs an explicit grant on both sides.

### 7.5 Images and containers

Kubernetes describes images as executable software bundles. See https://kubernetes.io/docs/concepts/containers/images/. OCI publishes the shared image specification. A digest is a recomputable content identifier. See https://github.com/opencontainers/image-spec.

Images are built in **layers**. A secret copied into a layer remains there even if a later layer deletes the file. NIST SP 800-190 treats image configuration and secret handling as operational concerns. See https://csrc.nist.gov/pubs/sp/800/190/final. Keep secrets out of the build context and every layer.

A useful image also vendors the dependencies the process needs, so a restart uses the packages already in the bundle. That matters when the client's network rule keeps public package indexes closed. The pipeline rebuilds when a dependency or base image must move.

The **process account** is part of the image. A laptop demo often still uses root. Production usually requires a non-root user. Image, runtime security context, and admission have to agree. Pin the **base image** by digest when the supply-chain rule asks for a still target, and rebuild when the base moves.

A container is disposable. State that must survive a restart lives in a system of record or a named volume. See https://12factor.net/processes. Virtual-machine images — AMI, Azure managed image, Compute Engine image — follow the same decisions: content identity, who may publish, who may launch, guest account, and launch config.

### 7.6 Registries

A production path usually uses a private registry: Amazon ECR, Azure Container Registry, Artifact Registry, or Harbor and equivalents on a private cloud. The registry has a hostname, a repository, and a tag or digest. Kubernetes treats tags as movable and digests as fixed. An omitted tag becomes `latest`. Production guidance is to pin by digest. See https://kubernetes.io/docs/concepts/containers/images/. This topic prints no digest hex.

Registry duties are authentication, reachability, immutability, retention for rollback, scanning when required, and replication when two sites must pull the same digest on an allowed path. A scan, a signature, and provenance speak about the packaged program. The runtime still pulls the digest the pipeline recorded, from a registry it may reach, under an identity that may pull. A pull-through cache is a second store and belongs on the same map.

### 7.7 Pipelines

A typical path reads a commit, builds one image, records the digest, tests and scans that build, publishes the digest, deploys it to staging with staging config and secrets, waits for a stage gate, deploys the same digest to production with production config and secrets, verifies, and records commit, digest, environment, identities, and rollback target.

CI without CD still tests every change. Production paths that touch a system of record usually keep a human stage gate, a change window, or both. **Build once:** a second build in production can pick up a moved base image or dependency. Promote the digest.

The build runner holds no production secrets. The production deployer receives a short-lived identity after the gate. OWASP's GitHub Actions guidance treats permissions, secret exposure, and runner isolation as pipeline concerns. See https://cheatsheetseries.owasp.org/cheatsheets/GitHub_Actions_Security_Cheat_Sheet.html. The same concerns apply to Azure Pipelines, Cloud Build, GitLab CI, Jenkins, and a private runner.

A hosted runner sits in the vendor's cloud. A self-hosted runner sits on a client network. Restricted engagements often require the second, so source and deploy credentials stay in the allowed zone. Infrastructure-as-code files may name a secret. The value stays in the store. A pipeline log retains what steps print. Keep secret values and client identifiers off that line.

### 7.8 Environment config

Twelve-factor config is everything likely to vary between deploys. The litmus test is whether the codebase could be made public without compromising credentials. See https://12factor.net/config. Non-secret settings and secrets both vary by environment, and they use different stores and IAM. A hostname can sit in a ConfigMap. A password sits in a secret store. The process reads both at start, selected by the environment name the release carries.

Varying config includes service hostname, system-of-record hostname, digest to run, log level, approved switches, and the name of the secret to read. Those values stay out of the image when they differ by environment. Credentials stay out in every environment. Delivery uses environment variables, mounted files, a Kubernetes ConfigMap, or a parameter store. A ConfigMap holds non-confidential data. See https://kubernetes.io/docs/concepts/configuration/configmap/.

Dev/prod parity asks for the same kinds of backing services and the same packaging path. See https://12factor.net/dev-prod-parity. Parity of stack leaves secret values separate. Name the environment in the release. A process that opens the first config file in a folder will eventually open the wrong file.

### 7.9 Secrets

A secret is a password, token, private key, or pull credential. OWASP asks for centralized storage, least privilege, separate production and development secrets, delivery to the workload, rotation, and logs without secret values. See https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html.

Typical stores are AWS Secrets Manager, Azure Key Vault, Google Secret Manager, and Vault or a platform store on a private cloud. A Kubernetes Secret is encoded, which is a representation. Confidentiality depends on access control and encryption at rest. A Secret manifest in a repository is a leaked secret. See https://kubernetes.io/docs/concepts/security/secrets-good-practices/.

Prefer a short-lived credential from a workload identity. If a value must reach the process, mount or fetch it, keep it off the image, and keep it off the log. Environment variables can leak through process lists and crash dumps.

Rotation belongs to the secret's life. A baked-in password rotates only by rebuild. A store-backed process can pick up a new version on restart. Record owner and rotation path. Break-glass access is named, audited, and time-bounded. A coding-assistant prompt that contains a token has copied the secret into another store.

### 7.10 Transfer map

Confirm the client's product names. Offerings change.

| Decision object | AWS | Azure | Google Cloud | Private cloud |
| --- | --- | --- | --- | --- |
| Ownership | Account | Subscription, resource group | Project | Tenant, cluster, site |
| Place | Region, Availability Zone | Region, availability zone | Region, zone | Site, hall, cluster |
| Network | VPC, subnet, security group | Virtual network, NSG | VPC, subnet, firewall | VLAN, tenant network |
| Human identity | IAM or federation | Microsoft Entra ID | Cloud Identity or federation | Directory or cluster login |
| Workload identity | IAM role | Managed identity | Service account | Robot or service account |
| Registry | Amazon ECR | Azure Container Registry | Artifact Registry | Harbor or equivalent |
| Secrets | Secrets Manager | Key Vault | Secret Manager | Vault or platform store |
| Pipeline | CodePipeline or client CI | Azure Pipelines or client CI | Cloud Build or client CI | Jenkins, GitLab, Tekton |
| Runtime | ECS, EKS, EC2 | AKS, Container Apps | GKE, Cloud Run | Kubernetes, OpenShift, VMs |

Place this service on the client's row, with least privilege, a named digest, environment config, and separated secrets.

### 7.11 Neighboring topics

[T10](T10-linux-networking.md) carries host networking. [T42](T42-identity-sso.md) carries human sign-in. [T43](T43-hybrid-environments.md) carries restricted environments. [T48](T48-deployment-release.md) carries serving and release. [T49](T49-observability.md) carries telemetry. This topic supplies the shipping path those decisions sit on.

## 8. Worked example on a parallel case

**Dune Factory Group** is an invented two-plant manufacturer. Plant North and Plant South keep spare parts for packaging lines. Supervisors ask a stores clerk whether a bearing, belt, or sensor is on the shelf. The group asked for a spare-parts catalog that supervisors can query from the plant floor. The facts below are invented for Dune.

### 8.1 Claims, requests, and facts

The sponsor said, "Put the catalog in the cloud so both plants can use it." That is a claim about place. It names no region, network, or residency rule.

The platform lead said the group already runs a private cloud and a staging cluster at Site East, and that inventory quantities stay on the group's network. A public demo in another region is out of scope. Confirmed against the platform note, those sentences become facts about zone and non-goal.

The stores clerk said the catalog must read the maintenance system of record on the plant network. That is a request until the interface and the hybrid link are shown.

The contractor said a laptop demo already answers queries, using a shared maintenance password and an image tagged `latest` on a public registry. Once the password and the public registry are seen, they become facts about a weak path.

The FDE's request: place a named catalog image on the Site East production cluster, in the plant-services network, under named identities, with production config and secrets, promoted by the group's pipeline after a stage gate.

### 8.2 Placement

Site East private cloud may hold inventory quantities, part identifiers, and supervisor queries. Staging may hold synthetic or masked rows the data owner approved. Public regions may hold brochures. The zone map in force keeps inventory quantities off those public regions.

URL, registry, secret store, runners, and logs sat on Site East for production. The group already ran self-hosted runners there. The production runtime sat on a private subnet of the plant-services network. Supervisors used an internal load balancer. The maintenance system sat on the plant network, reached through the existing hybrid link. Registry and secret store had private names on the same fabric. A pull that needed public egress waited for a confirmed private path.

Staging used a separate network segment and secret path. Production inventory and the production password stayed off staging.

### 8.3 Identities

Five identities were requested. A developer group could use the repository and a development namespace. The pipeline build identity could push to the Site East repository `parts-catalog`. The staging runtime could pull and read staging secrets. The production runtime could pull and read the production maintenance secret. The production deployer was assumed only after the stage gate. The contractor's shared administrator account, which could push, pull, read every secret, and change the network, was refused.

Approvers signed in through the group directory. The plant operations lead held the stage gate. The platform lead held network and IAM changes. Daily FDE work used neither production secret values nor standing production administrator rights.

### 8.4 Image, registry, and pipeline

The pipeline read a named commit, built one image, and recorded the digest. This topic prints no digest hex. Tests covered the catalog response shape, the non-root process user, and a fixture identifier kept off the emitted log line. The digest went to the Site East registry. Staging received that digest.

The stage gate asked for the digest, a green test record for that digest, a placement note naming Site East and the plant-services network, and a rollback digest from the previous production release. The operations lead approved. Production received the same digest. The laptop `latest` image stayed a historical demo. A later production restart pulled the recorded digest.

### 8.5 Config and secrets

Staging config named the staging hostname, the staging maintenance stub, and the staging secret name. Production config named the production hostname, the live maintenance handle, and the production secret name. The image carried neither password.

Production read the production secret through the production runtime identity. Staging read the staging secret. The shared password was rotated and retired. The note named each secret by role. Note, operator steps, pipeline log, and coding-assistant session held no secret values.

A first staging deploy opened a default file that still held the demo password. That was a crossed path. The default file left the image. The environment selected the secret by name. The URL had answered. The go waited.

### 8.6 Go, refusal, and rollback

The go named Site East, the plant-services network, the production runtime identity, the digest, production config, and the production secret role. The stage gate had passed. The previous digest remained the rollback target. Maintenance records stayed as they were.

Three earlier requests were refused: ship the laptop image tonight; use a public demo region for a week; give the pipeline the administrator account. After promotion, a Plant North supervisor queried a belt identifier. The catalog answered from the system of record. The operations lead could confirm the digest, confirm the secret role, and roll back without the FDE.

## 9. Judgment under client constraints

"Give us a URL." "Put it in the cloud." "Use the hackathon account." Each sentence is a claim or a wish. The zone map, issued network, directory, registry, and secret store bind.

**Time pressure.** A demo tonight can remain a demo. Sequence the named path before the readout.

**Convenience.** The default network, shared password, and public base image already work. Record convenience as a known limit of the demo, with a date for the named path. The client's standard is in force.

**Vendor familiarity.** Place the service on the client's row of the transfer map. A second cloud for a catalog is a commercial decision.

**Hybrid reach.** A catalog that cannot reach the plant maintenance system is a catalog of yesterday's extract. Name the link, the owner, and the failure mode. A forbidden public copy of that API stays refused.

**Shared accounts.** A single administrator identity "for now" is a claim about speed. Ask for the five identities, or for the smallest split this week can issue: build and runtime, staging and production.

**Restricted environments.** If public runners, public registries, or outbound downloads are forbidden, vendor dependencies, use an internal mirror, and build inside the allowed zone. See [T43](T43-hybrid-environments.md).

**Public enrichment.** Sending inventory rows to a public endpoint moves a field. The zone map decides. A wait or a local enrichment is an honest degraded mode.

Refuse "deployed successfully" when the digest is unnamed. Refuse "it is private" when the log store or runner sits in a forbidden place. Refuse operator steps that ask the builder for the password. Refuse a rollback that depends on a movable tag.

When the client is a clinic or a public body, a clinician assigns urgency, and an assistant hands emergency wording to a human. Course laws stay fictional. Public institutions stay background, never legal advice. This worked case is a factory so the shipping path can be worked in full.

## 10. Where this appears in an FDE engagement

The shipping path appears as soon as a proof must leave the author's machine.

**Discovery.** Ask where systems run, which directory is in force, which networks a plant or desk can reach, and which data classes have a residency rule. "Cloud-ready" on a slide is a claim.

**Scoping.** Name environments, non-goals, and stage gates. A public demo region or a rewrite of the client's directory is a typical non-goal unless the statement of work says otherwise.

**Build.** Attach config and secrets at run. Keep the process account and dependency pins in the image definition. Keep client identifiers off log lines.

**Integration.** Place the runtime where it can reach systems of record on the paths the client operates. The production path still needs the hybrid link or private endpoint.

**Deploy.** Promote a digest, attach environment config and secrets, record the release, leave operator steps.

**Handover.** The platform team can rotate a secret, roll back a digest, and explain who can push to the registry, with the FDE absent.

**Reuse.** Transfer map, identity split, and placement note are field patterns. The next engagement starts with the questions, then fills in the client's nouns.

On the running rehearsal, the same questions appear when a proof must become an operable service. The day's files hold the client's facts. Later operations topics carry serving identity, probes, and release.

## 11. Failure modes

**The default place.** The service lands in a default VPC or a convenient public region. The URL answers. A restricted field now sits where the client disallowed.

**The unnamed surface.** The URL is private. Registry, runner, log export, or backup sits in another geography.

**The shared identity.** One administrator account builds, deploys, and reads production secrets. A leaked laptop holds production reach.

**The long-lived key.** A personal access key with no expiry appears in repository history, chat, or a runner log.

**The movable tag.** Production refers to `latest`. The registry moves the name. Sibling replicas start different bytes.

**The rebuild per environment.** Staging tested one build. Production built again. Staging evidence no longer describes production.

**The secret in the layer.** Anyone who can pull the image can recover a password from layer history.

**The crossed secret.** Production opens the development credential because a default path still pointed at the proof.

**The secret in the note.** The token copied "for the operator" now lives in every store that retained the note.

**The unreachable registry.** A private-subnet runtime cannot pull. Someone opens broad egress to make the pull succeed.

**The always-green pipeline.** Skipped tests and an unrecorded approval send a defect to production with a green badge.

**The runner in the wrong zone.** A hosted runner outside the allowed geography holds source and deploy credentials.

**The laptop promotion.** Files copied onto a server have no digest, no pipeline record, and no rollback target.

**The parity mistake.** Production secrets copied into staging give staging production reach. Parity asked for similar tools, and asked production to keep production secrets.

**The vendor argument.** A week of AWS-versus-Azure debate while the client already runs a private cloud leaves the decision objects unmapped.

A weak engineer treats a green URL as the end of the work. A careful engineer writes place, identity, digest, config, secret path, gate, and rollback target.

## 12. Field checklist

1. Name the ownership boundary: account, subscription, project, tenant, or site.
2. Name the region or site, and the residency rule for each data class in scope.
3. Name the network, subnet, and paths to registry, secret store, system of record, and logs.
4. Name human and workload identities, and the acts each may perform.
5. Confirm the production runtime can pull and read production secrets, with push and IAM rewrite held by other identities.
6. Confirm the build identity holds no production secrets, unless a written exception exists.
7. Name the registry, repository, and digest the tests ran against.
8. Confirm production will run that digest.
9. Name config that varies by environment, and confirm it sits outside the image.
10. Name each secret by role, store, and reader identity.
11. Confirm production secrets stay out of development, image, repository, note, and logs.
12. Name pipeline stages, tests that can fail, and the stage-gate approver.
13. Name the runner's place.
14. Name the rollback digest, with client records left as they are.
15. Write operator steps a stranger can follow.
16. Record known limits: a missing private endpoint, a temporary key with a retirement date, a deferred scan.

## 13. Artifact or evidence

Produce a **placement-and-release note** a later reader can act from.

- **Purpose.** Name the service, the users, and the system of record.
- **Place.** Name the ownership boundary, region or site, network, subnet, and zone rule, and list every surface: URL, registry, secret store, runner, logs, and backup.
- **Identities.** Name human groups, workload identities, allowed acts, and break-glass if it exists.
- **Artifact.** Name the repository, commit, image repository, and digest. Teaching examples print no hex.
- **Config.** Name the environments and the keys that vary. Secret values stay out.
- **Secrets.** Name each secret by role, with store, reader identity, and rotation owner.
- **Pipeline.** Name the stages, gates, approver, and runner place.
- **Release.** Record environment, time, digest, and verification evidence.
- **Rollback.** Name the previous digest, the matching config, and the record-preservation statement.
- **Operator steps.** Say how to confirm the digest, confirm the secret role, roll back, and stop.
- **Known limits** and **non-goals**, each with a reason.

Supporting evidence includes a pipeline record, an IAM listing, a network-path confirmation, and a secret-store access listing that shows the runtime identity and hides the value. A green URL is supporting color. The note stands on the names.

## 14. Course lookup

Open this topic when a morning uses cloud placement, containers, registries, pipelines, environment config, or secrets.

| Day | Why this topic is on the map |
| --- | --- |
| Week 2 Day 04 | The morning asks for a service the client can operate. The day's chapters carry that day's deploy procedure. This topic carries the transferable shipping path: place, identity, image, registry, pipeline, config, and secrets. |

The [course map](course-map.md) lists the other topics that morning typically needs. Open this topic when the morning uses the idea. The day's files stay the lab. The day's files hold the day's answers.

Readers who need the floor should open [P04](P04-cloud-vocabulary.md) and [T10](T10-linux-networking.md). Later operations reading is [T48](T48-deployment-release.md) and [T49](T49-observability.md).

## 15. Review, transfer, and further reading

### Review questions

1. A sponsor says the catalog is "in the cloud." Which five names turn that claim into a fact?
2. Why does a private hostname leave the placement decision unfinished?
3. A pipeline identity can push images and read production secrets. Which job split would you ask for?
4. Staging tested a tag. Production will rebuild from the same commit. What can change, and which rule prevents that change?
5. Production answered queries and opened the staging password. Which rule failed, and what evidence would you collect before a go?
6. A private-subnet runtime cannot pull. Which two facts do you establish before anyone opens broad egress?
7. Translate "resource group," "project," and "tenant" into the ownership-boundary question.
8. A deployment note includes the production token. Which stores now hold the secret, and what should the note have named?
9. What belongs in a rollback target for a container release?
10. Which evidence would change a no-go caused by a missing stage gate?

### Transfer prompt

Invent a municipal permit desk that must run a status service on the city's private cloud, with staging and production. Write a one-page placement-and-release note from section 13. Keep permit-holder identifiers on the city's allowed network. Use a fresh case. Complete the note from this topic, and leave the course lab closed.

### Further reading

- NIST SP 800-145. https://csrc.nist.gov/pubs/sp/800/145/final
- NIST SP 800-190. https://csrc.nist.gov/pubs/sp/800/190/final
- Twelve-Factor App. https://12factor.net/
- AWS IAM best practices. https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- Amazon VPC. https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
- Amazon ECR and IAM. https://docs.aws.amazon.com/AmazonECR/latest/userguide/security_iam_service-with-iam.html
- Azure Virtual Network. https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview
- Azure Container Registry managed identity. https://learn.microsoft.com/en-us/azure/container-registry/container-registry-authentication-managed-identity
- Google Cloud IAM. https://cloud.google.com/iam/docs/overview
- Google Cloud VPC. https://cloud.google.com/vpc/docs/vpc
- Artifact Registry access control. https://cloud.google.com/artifact-registry/docs/access-control
- Secret Manager access control. https://cloud.google.com/secret-manager/docs/access-control
- Kubernetes images. https://kubernetes.io/docs/concepts/containers/images/
- Kubernetes Secrets good practices. https://kubernetes.io/docs/concepts/security/secrets-good-practices/
- OCI image specification. https://github.com/opencontainers/image-spec
- OWASP Secrets Management. https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- OWASP GitHub Actions Security. https://cheatsheetseries.owasp.org/cheatsheets/GitHub_Actions_Security_Cheat_Sheet.html

## 16. Instructor slide spine

Eight to fourteen lean slides. One idea each. The topic remains the after-class reference.

1. **The decision.** Place, authorize, package, configure, promote.
2. **Cloud nouns.** Public, private, hybrid. IaaS, PaaS, SaaS. Zone map binds.
3. **Place.** Region or site, residency, every surface the release creates.
4. **Network.** VPC or equivalent. Path to registry, secrets, system of record.
5. **IAM.** Human and workload identities. Separate build, push, pull, deploy, secret-read.
6. **Image and digest.** Tag as pointer. Digest as bytes. Non-root at build. Secrets out of layers.
7. **Registry.** Who may push. Who may pull. Retention keeps rollback.
8. **Pipeline.** Build once. Stage gate. Promote the same digest.
9. **Config and secrets.** Production reads production. Values off image, note, log, prompt.
10. **Transfer map.** AWS, Azure, Google Cloud, private cloud. Same questions.
11. **Dune Factory Group.** Site East. Five identities. Digest promotion.
12. **Failure modes.** Default place, shared identity, movable tag, secret in the layer.
13. **Artifact.** Placement-and-release note a stranger can follow.
14. **Refuse the go.** Missing place, identity, digest, secret path, or open gate.
