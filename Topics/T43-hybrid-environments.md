# T43 — Hybrid, private, and restricted environments

This topic is about **where a system may run, and where a field may be processed**. The decision it trains is: which zone holds the work, which copies count, and which model or vendor path a classified field may touch.

Read [How to use this library](00-how-to-use.md) if this is your first topic. Prerequisites are named in section 4.

## 1. What this topic is, and the decision it trains

A **zone** is a place a system can run. A public cloud region, a private cloud tenancy, an on-premises hall, a partner network, and an air-gapped site are zones. **Residency** is where a field is allowed to be stored and processed. A **hybrid** design uses more than one place under a stated rule. A **trust boundary** is the line a field may not cross without a named control.

The prompt is not the only copy. Logs, traces, embeddings, indexes, caches, backups, support bundles, screenshots, and vendor telemetry are copies. A residency map that lists only the application database is unfinished.

The decision this topic trains has four parts.

1. **What to do.** Classify the field. Name the allowed zone. Draw the zones and the trust boundaries. Follow every copy: prompt, log, index, embedding, cache, backup, vendor. Keep sensitive identifiers in the allowed zone. Use a public model only for content classed as public. Design private-by-default networking. Design restricted environments without assuming open egress. Stop and ask for a ruling when a vendor default region sits outside the allowed zone.
2. **What to refuse.** A public model for private letters. Prompt-only residency. Embeddings forgotten. A design that assumes open internet from an air-gapped site. A vendor telemetry default left on. A backup copied to a convenient region the ruling forbids. A "temporary" export to a laptop that leaves the zone.
3. **What evidence would change the decision.** A written residency ruling. A confirmed private endpoint. A local model the client has approved for private fields. A network path that now allows a named egress. A classification that moves a leaflet from internal to public.
4. **What weak work looks like.** "The data stays in country" while embeddings were built by a public API in another region. An air-gap design that downloads packages at runtime. A log line that prints a claimant identifier into a shared observability tenant.

[T11](T11-cloud-containers-cicd.md) named cloud models, images, and secrets. [T10](T10-linux-networking.md) named paths, proxies, and name resolution. This topic is the placement and residency decision those floors serve when the client restricts where work may run.

This library is not legal advice. Real public residency regimes may be mentioned only as background, clearly separated from any case. The client's written ruling remains the rule in force.

## 2. Why an FDE needs it

Government and regulated clients often keep sensitive data in a private cloud or on-premises, and allow a public model only for public content. Air-gapped sites have no open internet path. A two-site private cloud may replicate inside a named geography and still forbid a public region. A vendor's default region may be outside the allowed zone.

The deployment gap is the distance between a laptop demo that called a public model and a path the residency officer will sign. Week 1 arrival already asks where the work may run. Adaptation and embedding later create new copies. Deploy publishes a URL that must sit in the allowed zone. Deletion later must clear every copy, not only the primary row. [T54](T54-privacy-deletion.md) carries deletion. This topic makes the copies visible before deletion is asked to find them.

The harm is concrete. Claimant letters leave the private zone inside an embedding request. A backup lands in a vendor region the ruling never named. An air-gapped operator cannot install the image because the design assumed a public registry. A support engineer downloads a trace bundle to a personal machine. A public model is asked to summarize a private file for a single exception.

Clients will offer shortcuts. A vendor will say the public API "does not train on your data" and treat that as residency. A developer will embed in the public region because the private endpoint is slower to approve. A sponsor will ask for one architecture for all sites, including the air-gapped hall. A log vendor will default to a multi-tenant region.

Later topics reuse the map. Retrieval indexes are copies. Model serving must sit in a zone. Cost and capacity follow the zone's constraints. Incidents ask where a leaked field went. Handover leaves the residency map with the operator.

## 3. Learning objectives

After this topic you should be able to do the following.

1. Define zone, residency, hybrid, trust boundary, and copy.
2. Draw zones and trust boundaries for one client path.
3. Classify fields and name the allowed zone for each class.
4. Map every copy of a sensitive field, including embeddings, logs, backups, and telemetry.
5. Design private-by-default networking: private endpoints, egress control, no public subnet for internal inventory.
6. Design for restricted and air-gapped networks: offline install, local models, no phone-home.
7. Refuse a public model for private fields.
8. Stop and ask for a ruling when a vendor default region is outside the allowed zone.
9. Separate public content paths from private content paths.
10. Write a zone and residency map a later reader can follow.

## 4. Prerequisites

Read these topics first.

- [T11 Cloud, containers, and CI/CD](T11-cloud-containers-cicd.md). Public, private, and hybrid cloud, images, registries, and secrets are assumed here.
- [T10 Linux, networking, and the customer environment](T10-linux-networking.md). Reachability, proxies, DNS, and inbound versus outbound paths are assumed here.

Useful neighbors: [T19](T19-systems-of-record.md), [T32](T32-rag.md), [T34](T34-lora-model-register.md), [T42](T42-identity-sso.md), [T51](T51-cost-capacity.md), [T54](T54-privacy-deletion.md), [T67](T67-vector-stores.md). You should already be able to name a system of record, place a container, and keep secrets out of an image.

## 5. Mental model

Hold five objects in mind, and keep them separate.

The **field** is a named piece of data: a claimant identifier, a letter body, a public leaflet paragraph, a staff note. Classification is a client act. The FDE records the class the ruling names. The FDE does not invent a milder class to make a vendor path legal.

The **zone** is where compute, storage, and processing may occur. A zone has a geography, an owner, a network boundary, and a list of allowed services. "The cloud" is not a zone. A named private tenancy in a named geography is a zone.

The **trust boundary** is the line between zones, or between a zone and a vendor. Crossing the boundary requires a named control: a private endpoint, an egress proxy, a data-loss rule, a human export approval. An unlisted crossing is a defect.

The **copy** is any store or transmission that holds the field or a derivative that can reconstruct it. An embedding of a letter is a copy of the letter for residency purposes. A log line that prints the identifier is a copy. A backup is a copy. A vendor support ticket with a screenshot is a copy. A prompt is a copy.

The **path** is the sequence of zones a request uses. A public leaflet question may go to a public model. A claimant letter question stays in the private zone, including retrieval, generation, logging, and embedding. Hybrid means both paths exist, with a classifier or a route that keeps them apart.

A useful picture is a records office with a public reading room and a locked stack. Public leaflets sit in the reading room. Claimant files sit in the stack. A photocopy of a claimant file is still a claimant file. A catalog card that quotes the file is still a copy. Carrying a file into the reading room "because the copier is better there" is a boundary break.

The path runs in order. Classify the field. Name the allowed zone. Draw boundaries. List copies. Place compute and stores. Place models. Place logs and backups. Design the restricted network. Write the map. Stop when a default would cross a boundary.

## 6. Decision rules

**Classify the field before choosing the model.** Public, internal, confidential, restricted: use the client's classes. An unclassified field is treated as the stricter class until the owner rules.

**Sensitive identifiers stay in the allowed zone.** Storage, processing, logs, backups, and support copies follow the same zone unless the ruling names an exception.

**A public model is for content classed as public.** Private letters, staff notes, and identifiers do not enter a public model path. A vendor promise about training is not a residency ruling.

**Follow every copy.** Prompt, completion, embedding, index, cache, log, trace, metric label, backup, replica, export, telemetry, screenshot. If a copy cannot be named, the map is unfinished.

**Private-by-default networking.** Internal services sit on private networks. Public endpoints exist only where the ruling allows a public door. Egress is denied unless a named destination is allowed.

**Restricted environments cannot assume open egress.** Package install, model download, license check, and telemetry must work offline or through a named proxy. Phone-home defaults are turned off or blocked.

**Stop and ask for a ruling when a vendor default sits outside the allowed zone.** Do not accept the default. Do not silently pick a nearby region.

**Keep public and private paths separate.** A shared index that mixes public leaflets and claimant letters will leak through retrieval unless permission and zone controls both hold. Prefer separate stores when the ruling is strict.

**Deletion and residency share the map.** A field that was copied must be findable later. [T54](T54-privacy-deletion.md) clears copies. This topic names them.

**A laptop is a zone.** An export to a laptop leaves the controlled zone unless the ruling allows that device class.

What would change the decision: a written ruling; a private endpoint; an approved local model; a named egress; a reclassification of the content.

## 7. Foundations at working depth

### 7.1 NIST cloud models as teaching background

NIST Special Publication 800-145 defines cloud deployment models. A **public cloud** is provisioned for open use by the general public. A **private cloud** is provisioned for exclusive use by a single organization. A **community cloud** is provisioned for a specific community. A **hybrid cloud** combines two or more distinct infrastructures that remain unique and are bound by technology that enables data and application portability. See https://csrc.nist.gov/pubs/sp/800/145/final.

Those definitions are teaching background. The client's zone map remains the rule. A "private cloud" product name does not prove exclusive use. A "hybrid" slide does not prove a residency ruling. The FDE asks: exclusive to whom, in which geography, under which operator, with which copies.

On-premises halls and air-gapped sites sit beside those models. They are zones even when no cloud label applies.

### 7.2 Classification and the allowed zone

Classification is a table: field or document class, examples, allowed zones, allowed processors, retention, and export rule. The FDE obtains the table from the client. If the table is missing, the FDE records the gap and treats sensitive operational fields as restricted until a ruling arrives.

Identifiers and content can have different classes. A public leaflet has public content. A claimant letter has private content. A case identifier may be restricted even when a status word is internal. The map lists fields, not only systems.

Derived data inherits class unless the ruling says otherwise. An embedding, a summary, a translation, and a search copy of a private letter remain private. [T25](T25-documents-bilingual.md) named search copies. Those copies still sit in a zone.

### 7.3 Copies, including model-path copies

A retrieval-augmented path creates many copies. Ingestion reads the store. Chunks land in an index. Embeddings land in a vector store. Query logs may hold the question. Retrieved spans enter a prompt. The completion may be logged. Caches may hold answers. [T32](T32-rag.md) and [T67](T67-vector-stores.md) carry the retrieval machinery. This topic requires that each of those stores appear on the residency map.

A public embedding API is a processor. If the letter is private, the embedding call stays in the allowed zone, or the design uses a local embedding model the client approved. "The vector is not the text" is a weak argument. Embeddings can leak membership and, in some published attacks, reconstruct aspects of source text. Treat the vector as a copy.

Fine-tuning and adapters create further copies: training files, checkpoints, evaluation sets. [T34](T34-lora-model-register.md) carries the model register. Training a private corpus in a public region is a residency event.

Evaluation traces are copies. A golden set built from real claimant letters stays in the allowed zone. Synthetic or public fixtures are the usual path when the ruling forbids real letters in a shared eval tool. [T24](T24-synthetic-data.md) carries synthetic data. [T45](T45-llm-evaluation.md) carries evaluation.

### 7.4 Networking: VPC, private endpoints, egress

A **virtual private cloud** or equivalent private network holds internal services. Subnets separate public doors from private workloads. A database of claimant files does not sit on a public subnet.

A **private endpoint** lets a workload call a managed service without traversing the public internet. The FDE confirms the endpoint exists, DNS resolves privately, and the service policy allows only the named network.

**Egress** is outbound traffic. Private-by-default means deny by default, then allow named destinations: the identity provider, the package mirror, the model endpoint in the allowed zone. An egress proxy can log and filter. Open egress from a private zone is a boundary hole.

Inbound paths follow [T39](T39-enterprise-integration.md). A webhook that requires a public door may be refused. A poll from inside the zone may be allowed.

Name resolution matters. A hostname that resolves to a public address bypasses a private endpoint. The map records DNS.

### 7.5 Hybrid paths and split processing

A hybrid design can keep private files in a private zone and use a public model for public leaflets. The split must be mechanical. A router that sends "anything the user typed" to the public model will eventually send a letter. Classification of the content, or a separate public assistant, keeps the paths apart.

Cross-zone calls need a contract: which fields may cross, in which direction, with which redaction. A status word may be allowed to cross. A letter body may not. The map lists the allowed crossing fields.

Replication between two private sites is a hybrid or multi-site private design. The ruling names whether site B may hold site A's claimant files. A two-site private cloud is still two zones if the ruling treats them as separate.

### 7.6 On-premises and air-gapped sites

An **air-gapped** site has no open internet path. Some restricted sites allow a filtered diode or a scheduled transfer. The FDE asks which of those is true. The design does not assume a runtime package download, a public container registry, or a license server on the internet.

Offline install means: images carried in, packages mirrored inside, models stored inside, documentation stored inside. Updates are a planned transfer, not a background pull.

Local models may be required. Serving stays inside the hall. [T66](T66-model-serving.md) carries serving. Capacity and hardware become constraints. [T51](T51-cost-capacity.md) carries capacity. A public model fallback is a refused path if the hall cannot call it and the content is private.

Phone-home defaults appear in libraries, agents, and vendor tools: crash reports, usage analytics, update checks. Restricted environments disable or block them. The map lists telemetry.

Time sync, certificate revocation checks, and identity federation can also assume egress. Each is a named dependency. If the hall cannot reach the identity provider, staff sign-in needs a local path the identity office approves. [T42](T42-identity-sso.md) carries sign-in.

### 7.7 Logs, traces, metrics, and support bundles

Observability stores are copies. A trace that records prompt text holds the prompt. A metric label that includes a claimant identifier holds the identifier. A log drain to a vendor tenant is a processor.

The design redacts identifiers, keeps prompt logging off or inside the zone, and places the observability tenant in the allowed zone. [T49](T49-observability.md) carries observability. This topic places those stores.

Support bundles and screenshots are copies. A ticket to a vendor that includes a letter body is an export. The runbook forbids that export unless the ruling allows it.

### 7.8 Backups, replicas, and disaster recovery

Backups follow residency. A backup region outside the allowed geography is a refused default. Replica lag does not change class. A disaster-recovery site is a zone on the map, with the same field rules unless the ruling names a difference.

Restore drills create temporary copies. Those copies have a lifetime and a zone. A restore onto a laptop is an export.

### 7.9 Vendor defaults and shared responsibility

Vendors publish default regions, default telemetry, and default subprocessors. Shared responsibility means the client still chooses region, encryption keys, network path, and logging. The FDE reads the default and compares it with the ruling.

A data-processing agreement is a legal artifact the client's counsel owns. This library is not legal advice. The FDE still stops when the technical default disagrees with the written ruling, and asks the owner for the decision.

Encryption at rest and in transit is necessary and incomplete. A correctly encrypted object in the wrong region is still in the wrong zone. Customer-managed keys help control. They do not move the object.

### 7.10 Identity and zone

Workloads in a private zone use identities that the zone's identity system recognizes. A public-cloud role cannot be assumed to work in an on-prem hall. Secrets stay in the zone's secret store. [T42](T42-identity-sso.md) and [T11](T11-cloud-containers-cicd.md) carry identity and secrets. The residency map lists where secrets and session stores live. A session store is a copy of subject identifiers.

### 7.11 Development, test, and production zones

Development often sits in a weaker zone. Production data does not follow developers into that weaker zone unless the ruling allows it. Fixtures are synthetic or public. A "quick debug" copy of production letters into a public notebook is a boundary break.

Promotion of artifacts can cross zones: an image built in a connected build zone may be transferred into an air-gapped hall. The image is not a data copy if it holds no client fields. The transfer path is still on the map. [T48](T48-deployment-release.md) carries release.

### 7.12 Asking for a ruling

When the map hits a default the ruling does not cover, the FDE writes a decision request: field, proposed zone, vendor default, alternatives, and the operational effect of waiting. The FDE does not invent the ruling. Waiting may mean a public-leaflet path ships while the private-letter path stays closed. Say what still works.

## 8. Worked example on a parallel case

The invented **Naseem Benefits Authority** runs a private cloud for claimant files and allows a public model only for public leaflets. Claimant letters, identifiers, and staff notes are classed confidential. Leaflets on the public website are classed public. The authority's ruling names the private tenancy in a named geography as the allowed zone for confidential fields. A second site, an air-gapped appeals hall, holds appeal bundles and has no open internet.

A weak design sends every assistant question to the public model, including questions that paste a claimant letter. Embeddings of claimant letters are built with a public embedding API because "vectors are not text." Logs drain to the vendor's default region. The appeals hall design assumes the hall can pull images from a public registry.

The FDE draws the map.

**Zones.** Private tenancy for claimant operations. Public website zone for leaflets. Air-gapped appeals hall. Vendor public model zone, allowed only for public leaflet text. Developer laptops, classed as uncontrolled unless the ruling names managed devices.

**Public path.** A citizen asks what a leaflet says. Retrieval reads the public leaflet index. The public model may generate, with citation to the leaflet. Logs of this path still avoid unnecessary identifiers. The public index holds no claimant letters.

**Private path.** A claimant asks about a letter on their file. Sign-in happens first. Retrieval reads a private index in the private tenancy. Embeddings were built by a model endpoint inside that tenancy. Generation uses a model endpoint the ruling allows for confidential text, inside the allowed zone. Logs stay in the private observability tenant, with identifiers redacted. The public model never sees those letters.

**Copies listed.** Primary file store, private index, embeddings, prompt traces, answer cache, backups, restore workspace, evaluation fixtures. Real letters stay out of the shared eval tool. Synthetic letters are used there.

**Appeals hall.** Images and models are transferred in. No phone-home. No public model fallback. Staff sign-in uses the path the identity office approved for that hall. Appeal bundles never leave on a laptop.

**Vendor default.** The observability vendor's default region sits outside the named geography. The FDE stops and asks for a ruling. Until the ruling arrives, traces stay on the in-zone store the authority already runs. The public leaflet path can still ship. The private path does not drain logs to the default region.

**Crossing.** A status word may be shown to a signed-in claimant. A letter body does not cross to the public model. A screenshot of a letter does not enter a vendor ticket.

The map that leaves the room has zones, classes, copies, allowed models, refused crossings, the open ruling, and what still works. Steering can still want one model for everything. The FDE keeps two paths.

The zones and classes are invented for Naseem Benefits Authority. They are not a ruling from any other client. This example is not legal advice.

## 9. Judgment under client constraints

A vendor default region may be outside the allowed zone. The FDE stops and asks for the ruling. Convenience is a poor reason to accept the default.

A private endpoint may take weeks to approve. The private path waits, or uses an already approved in-zone service. A temporary public path for confidential letters is a refused shortcut.

The appeals hall may refuse all vendor tools. The design uses what the hall can run. A connected-site architecture pasted into the hall will fail on the first install.

Sponsors may ask for production letters in a public eval dashboard. The FDE offers synthetic fixtures and an in-zone eval run. Real letters stay in the allowed zone.

Cost may push toward a public model. Cost does not reclassify a field. [T51](T51-cost-capacity.md) records cost beside the allowed path.

Security may require customer-managed keys. The FDE places keys in the allowed zone and records who can use them. Keys in a public region while data sits private is a split the ruling must accept or refuse.

When evidence is missing, close the crossing in public. Say what still works. A public leaflet assistant can ship while claimant-letter generation waits for an in-zone model.

## 10. Where this appears in an FDE engagement

Arrival asks which zones exist. Discovery finds where files actually sit, including the night operator's share and the vendor mailbox. Adaptation and embedding create copies. Deploy publishes a URL in a zone. Deletion later needs the copy list. Handover leaves the map with the operator who will be asked where a field went.

The rehearsal client in this program is the fictional Al-Waha Health Cluster. This topic leaves Al-Waha questions for the course. It names no Al-Waha zones, counts, or measurements. When a course morning needs this idea, open the course map. Open this topic when a rehearsal morning uses the idea. The day's files stay the lab.

On a later real-client project the nouns change. The duties stay: classify the field, name the zone, follow every copy, refuse a public model for private text, and stop when a default would cross a boundary.

## 11. Failure modes

**Prompt-only residency.** The database is in zone. The prompt, the log, and the embedding are not.

**Embeddings forgotten.** A public embedding API sees private letters. The map never listed the vector store.

**Public model for private text.** A letter is summarized "once" on a public endpoint.

**Design that assumes open internet.** The air-gapped hall cannot install, update, or sign in.

**Vendor telemetry left on.** Usage data and crash dumps leave the zone.

**Backup in a convenient region.** Disaster recovery quietly breaks residency.

**Shared index of public and private documents.** Retrieval leaks a letter into a public answer path.

**Laptop export.** A debug copy leaves on an unmanaged device.

**DNS bypass of a private endpoint.** Traffic takes the public path while the diagram shows private.

**Development zone fed with production letters.** Fixtures were "more realistic."

**Metric labels with identifiers.** The metrics tenant becomes a copy of the identifier list.

**Support ticket with a screenshot.** A vendor sees a claimant letter.

**One architecture for all sites.** The connected private cloud design is pasted onto the air-gapped hall.

**Training as a residency promise.** "We do not train on your data" is treated as permission to leave the zone.

**Ruling invented by the engineer.** The map records a geography the client never approved.

**Deletion of the primary row only.** Copies remain. [T54](T54-privacy-deletion.md) will later fail the deletion test.

## 12. Field checklist

1. Obtain the client's classification table and residency ruling. Mark gaps as claims.
2. Draw zones: public, private, on-prem, air-gap, vendor, laptop.
3. Draw trust boundaries and allowed crossings.
4. Classify each field the path touches.
5. List copies: store, index, embedding, cache, prompt, log, trace, metric, backup, replica, export, telemetry.
6. Place each copy in a zone.
7. Separate public-content paths from private-content paths.
8. Confirm private networking, private endpoints, DNS, and egress allow-lists.
9. Confirm restricted sites can install, update, and sign in without open internet.
10. Turn off or block phone-home defaults.
11. Place backups and disaster-recovery sites.
12. Keep production fields out of weaker development zones.
13. Stop on vendor defaults that disagree with the ruling. Write the decision request.
14. Record what still works while a ruling is open.
15. Align the copy list with later deletion.
16. Leave the zone and residency map where an operator can answer where a field went.

If any line is unanswered, the placement is unfinished.

## 13. Artifact or evidence

The learner should produce a **zone and residency map**.

The map names zones, owners, geographies, and networks. It names field classes and allowed zones. It lists copies and their zones. It names allowed models and refused models per class. It names egress destinations. It names restricted-site install and sign-in paths. It records open rulings and what still works. It records refused crossings.

A architecture diagram that shows only the application and the database is incomplete. A vendor slide that says private is a claim until the tenancy, geography, and copies can be pointed at.

A second, smaller piece of evidence is a **copy card** for one confidential field: every store and transmission that holds it, the zone of each, and the retention.

## 14. Course lookup

Open this topic when a morning uses zones, residency, private cloud, air-gap, embeddings as copies, or a public model beside private files.

The [course map](course-map.md) lists **Week 1 Day 01** as a morning that typically needs this topic, beside arrival and regulation, and **Week 3 Day 02** beside adaptation residency and cost. Deploy and deletion later reuse the map. Open this topic when the morning uses the idea. The day's files stay the lab. This topic leaves that day's answers in the day's files.

Return here when a vendor default, a new copy, or a restricted site is the thing to get right.

## 15. Review, transfer, and further reading

### Review questions

1. What decision does this topic train, and which four parts does that decision have?
2. What is a zone, and why is "the cloud" not a zone?
3. Why is the prompt not the only copy?
4. Why is an embedding treated as a copy?
5. When may a public model be used?
6. What does private-by-default networking require?
7. What changes in an air-gapped site?
8. Why must a vendor default region trigger a stop?
9. Why do public and private assistant paths stay separate?
10. Why do logs and backups belong on the residency map?
11. Why does encryption in the wrong region fail the residency test?
12. On Naseem Benefits Authority, why did claimant letters stay off the public model?
13. What evidence would let the private path use a new model endpoint?
14. Why is this topic not legal advice?

### Transfer prompt

Choose a real system you know: a factory catalog, an insurer's claims intake, a municipal permit counter, a port gate, a benefits portal, or a two-site private cloud. Keep Al-Waha names off the page. Draw the zones of one system at work. Name one confidential field and every copy you can point at. Name one copy you cannot yet place, and mark it as a claim. Write whether a public model may see that field.

### Further reading

Public sources are summarized here. Read the primary pages when you need the detail.

- NIST SP 800-145, The NIST Definition of Cloud Computing: https://csrc.nist.gov/pubs/sp/800/145/final
- NIST SP 800-207, Zero Trust Architecture, as background on trust boundaries: https://csrc.nist.gov/pubs/sp/800/207/final
- Course anchors: [T11](T11-cloud-containers-cicd.md), [T10](T10-linux-networking.md), [T32](T32-rag.md), [T34](T34-lora-model-register.md), [T54](T54-privacy-deletion.md), [T67](T67-vector-stores.md)
- The client's residency ruling, as the rule in force on a real engagement

Vendor region lists and telemetry defaults date quickly. Confirm them against the documentation in force. This topic is not legal advice.

## 16. Instructor slide spine

Lean slides. One idea each. Do not paste the topic onto the slides.

1. **The decision.** Which zone holds the work. Which copies count.
2. **Zone and residency.** A named place. A named rule for a field.
3. **Copies count.** Prompt, log, embedding, index, backup, telemetry.
4. **Public model for public content.** Private letters stay on the private path.
5. **Private-by-default networking.** Private endpoints. Deny egress by default.
6. **Restricted networks.** Offline install. Local models. No phone-home.
7. **Stop on defaults.** Vendor region outside the ruling. Ask.
8. **Naseem Benefits Authority.** Two paths. Appeals hall air-gapped. Logs stay in zone.
9. **Constraint.** Missing ruling closes the crossing. Say what still works.
10. **Failure.** Prompt-only residency. Forgotten embeddings. Open internet assumed.
11. **Artifact.** Zone and residency map. Copy card.
12. **Neighbors.** T11, T32, T34, T54.
13. **Course lookup.** Week 1 Day 01. Week 3 Day 02.
14. **Transfer.** Draw the zones of one system at work.
